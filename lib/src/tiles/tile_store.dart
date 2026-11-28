import 'dart:async';
import 'dart:typed_data';

import '../net/net.dart';
import '../platform.dart';
import 'pmtiles.dart';
import '../options.dart';
import '../style/style_model.dart' show TileCover;

/// What [make] makes of the bytes [read] gives, or null for bytes it
/// cannot read. Those are not kept: a file cut short, or a network's sign
/// in page answered in a tile's place. The copy kept may be the bad one,
/// so after [forget] the tile is read once more, `fresh`, past the copy,
/// before a [FormatException] gives it up.
Future<T> readReadable<B, T extends Object>({
  required Future<B> Function(bool fresh) read,
  required FutureOr<T?> Function(B bytes) make,
  required Future<void> Function() forget,
}) async {
  for (final fresh in const [false, true]) {
    final made = await make(await read(fresh));
    if (made != null) return made;
    await forget();
  }
  throw const FormatException('The tile cannot be read');
}

/// Where the tiles of one tile set come from: the cache directory first,
/// then the archive or the server, and kept on disk once fetched.
class TileStore {
  TileStore._(
    String template, {
    String? fallbackPmtiles,
    required TileCover cover,
    required String folder,
    required String extension,
    required VmapNetworkOptions config,
    required int perHost,
  }) : this._connected(
         template,
         fallbackPmtiles: fallbackPmtiles,
         cover: cover,
         folder: folder,
         extension: extension,
         directory: config.cacheDirectory,
         headers: config.headers,
         client: Net(userAgent: config.userAgent, perHost: perHost),
       );

  TileStore._connected(
    this.template, {
    String? fallbackPmtiles,
    required this.cover,
    required this.folder,
    required this.extension,
    required this.directory,
    required this.headers,
    required this.client,
  }) : archive = PmTiles.handles(template)
           ? PmTiles(template, client: client, headers: headers)
           : null,
       _fallbackArchive = fallbackPmtiles == null
           ? null
           : PmTiles(fallbackPmtiles, client: client, headers: headers);

  /// Vector tiles, kept as `.pbf` files.
  TileStore.vector(
    String template, {
    String? fallbackPmtiles,
    required TileCover cover,
    required VmapNetworkOptions config,
    int perHost = 4,
  }) : this._(
         template,
         fallbackPmtiles: fallbackPmtiles,
         cover: cover,
         folder: vectorFolder(template, fallbackPmtiles),
         extension: '.pbf',
         config: config,
         perHost: perHost,
       );

  /// Picture tiles, kept as the server sent them.
  TileStore.raster(
    String template, {
    required TileCover cover,
    required VmapNetworkOptions config,
  }) : this._(
         template,
         cover: cover,
         folder: 'raster-${cacheKey(template)}',
         extension: '',
         config: config,
         perHost: 4,
       );

  /// The folder in the cache directory holding the vector tiles of
  /// [template].
  static String vectorFolder(String template, [String? fallbackPmtiles]) =>
      'tiles-${cacheKey(fallbackPmtiles == null ? template : '$template\n$fallbackPmtiles')}';

  /// The addresses of the tiles, or a `pmtiles://` archive.
  final String template;
  final TileCover cover;

  /// The folder in the cache directory holding the tiles.
  final String folder;

  /// The store's own connection, closed with it.
  final Net client;

  /// Ends the name of a tile's file.
  final String extension;
  final Map<String, String> headers;

  /// The archive the tiles are read from, when they are in one.
  final PmTiles? archive;
  final PmTiles? _fallbackArchive;

  /// The cache directory, or null when tiles are not kept.
  final String? directory;

  /// Where tile [z]/[x]/[y] is kept, or null when nothing is: there is no
  /// cache directory, or the tiles are in an archive on this device already.
  String? fileOf(int z, int x, int y) {
    final directory = this.directory;
    final localArchives =
        archive?.local == true && (_fallbackArchive?.local ?? true);
    if (directory == null || localArchives) return null;
    return '$directory/$folder/$z/$x/$y$extension';
  }

  bool onDisk(int z, int x, int y) {
    final file = fileOf(z, x, y);
    return file != null && fileExists(file);
  }

  /// Tiles on their way to disk, by file.
  final Map<String, Future<void>> _writing = {};

  /// The bytes of tile [z]/[x]/[y]: empty for a tile with nothing in it,
  /// or outside the tile set's bounds, and null where the server has no
  /// such tile. [fresh] passes over the copy on disk and replaces it.
  /// [cancel] aborts the download.
  Future<Uint8List?> read(
    int z,
    int x,
    int y, {
    Cancel? cancel,
    bool fresh = false,
  }) async {
    if (!cover.has(z, x, y)) return Uint8List(0);
    final file = fileOf(z, x, y);
    if (!fresh && file != null && fileExists(file)) return readFile(file);
    final (bytes: bytes, :cacheable) = await _fetch(z, x, y, cancel: cancel);
    if (cacheable && file != null && bytes != null && bytes.isNotEmpty) {
      late final Future<void> written;
      written = _writing[file] = writeFile(file, bytes)
          .then<void>((_) {}, onError: (_) {})
          .whenComplete(() {
            if (identical(_writing[file], written)) _writing.remove(file);
          });
    }
    return bytes;
  }

  /// Deletes the copy of tile [z]/[x]/[y] on disk, which could not be
  /// read as a tile, so the next [read] asks the server again.
  Future<void> forget(int z, int x, int y) async {
    final file = fileOf(z, x, y);
    if (file == null) return;
    await _writing[file];
    await deleteFile(file);
  }

  /// Fetches tile [z]/[x]/[y] into the cache directory unless it is there
  /// already, and returns whether it had to.
  Future<bool> keep(int z, int x, int y) async {
    final file = fileOf(z, x, y);
    if (file == null || !cover.has(z, x, y) || fileExists(file)) return false;
    final (bytes: bytes, :cacheable) = await _fetch(z, x, y);
    if (!cacheable || bytes == null || bytes.isEmpty) return false;
    await writeFile(file, bytes);
    return true;
  }

  Future<({Uint8List? bytes, bool cacheable})> _fetch(
    int z,
    int x,
    int y, {
    Cancel? cancel,
  }) async {
    if (archive case final archive?) {
      final useParents = cover.parentTileCoverage != null;
      Future<Uint8List?> readArchive(PmTiles source) =>
          useParents ? source.tileOrNull(z, x, y) : source.tile(z, x, y);
      bool hasTile(Uint8List? bytes) =>
          bytes != null && (useParents || bytes.isNotEmpty);
      final fallback = _fallbackArchive;
      if (fallback == null) {
        return (bytes: await readArchive(archive), cacheable: true);
      }
      try {
        final bytes = await readArchive(archive);
        if (hasTile(bytes)) return (bytes: bytes, cacheable: true);
      } on Exception {
        final bytes = await readArchive(fallback);
        if (hasTile(bytes)) return (bytes: bytes, cacheable: false);
        // An outage may hide a tile that only the primary archive has.
        rethrow;
      }
      return (bytes: await readArchive(fallback), cacheable: true);
    }
    final (url, reply) = await getTile(
      client,
      template,
      z,
      x,
      cover.row(z, y),
      headers,
      cancel: cancel,
    );
    if (reply.status == 204) return (bytes: Uint8List(0), cacheable: false);
    if (reply.status == 404) return (bytes: null, cacheable: false);
    if (reply.status != 200) throw HttpFailure(reply.status, url);
    return (bytes: reply.bytes, cacheable: true);
  }

  void close() {
    archive?.close();
    _fallbackArchive?.close();
    client.close();
  }
}
