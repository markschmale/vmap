@TestOn('vm')
library;

import 'dart:async';
import 'dart:io';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:vmap/src/camera/camera.dart';
import 'package:vmap/src/camera/view.dart';
import 'package:vmap/src/render/map_renderer.dart';
import 'package:vmap/src/style/style_model.dart';
import 'package:vmap/src/tiles/built_tile.dart';
import 'package:vmap/src/tiles/tile_id.dart';
import 'package:vmap/src/tiles/tile_layout.dart';
import 'package:vmap/src/tiles/tiles.dart';
import 'package:vmap/src/tiles/worker.dart';
import 'package:vmap/vmap.dart';

void main() {
  // The archive has a full-tile polygon in each of 0/0/0 and 1/0/0,
  // an explicitly empty tile at 2/1/0, and no other tiles.
  final archive = File('test/fixtures/sparse-basemap.pmtiles').absolute.path;

  (TileSource, Future<BuiltTile>) render(
    TileId id, {
    bool useCoverage = true,
    int maxZoom = 2,
  }) {
    final style = <String, Object?>{
      'version': 8,
      'sources': {
        'basemap': {
          'type': 'vector',
          'url': 'pmtiles://$archive',
          'maxzoom': maxZoom,
          if (useCoverage)
            'parentTileCoverage': {
              'zoom': 2,
              'rows': [
                [0, 0, 1],
              ],
            },
        },
      },
      'layers': [
        for (final layer in ['root', 'land'])
          {
            'id': layer,
            'type': 'fill',
            'source': 'basemap',
            'source-layer': layer,
          },
      ],
    };
    final tile = Completer<BuiltTile>();
    final sheet = StyleSheet.compile(style);
    final pool = TilePool(
      const VmapNetworkOptions(workers: 1),
      style: style,
      nameKeys: null,
      sheet: sheet,
      source: 0,
      onLoaded: (_, result) => tile.complete(result),
      onFailed: (id, failure) =>
          tile.completeError(StateError('$id: $failure')),
      onStartFailed: tile.completeError,
      shared: (_) async => null,
    );
    final source = TileSource(sheet.sources.single, pool);
    addTearDown(source.dispose);
    pool.want([id]);
    return (source, tile.future.timeout(const Duration(seconds: 5)));
  }

  test('cold overzoom uses the nearest available parent', () async {
    final tile = await render(const TileId(3, 0, 0)).$2;
    expect(tile.meshes.map((mesh) => mesh.bucket).toSet(), {1});
  });

  test('an explicitly empty tile stops fallback', () async {
    final tile = await render(const TileId(2, 1, 0)).$2;
    expect(tile.meshes, isEmpty);
  });

  test(
    'a tile outside the footprint does not use an available parent',
    () async {
      final tile = await render(const TileId(2, 0, 1)).$2;
      expect(tile.meshes, isEmpty);
    },
  );

  test('overzoom preserves a footprint finer than the archive', () async {
    final tile = await render(const TileId(2, 0, 1), maxZoom: 1).$2;
    expect(tile.meshes, isEmpty);
  });

  test('a warm parent only stands in for the pending covered child', () async {
    const parent = TileId(1, 0, 0);
    const empty = TileId(2, 1, 0);
    final (source, loaded) = render(parent);
    final sheet = source.pool.sheet;
    final renderer = _ReadyRenderer();
    void prepare(LoadedTile tile, double scale) =>
        tile.prepare(scale, Stopwatch(), 1, renderer: renderer);

    final cachedParent = source.tiles[parent] = LoadedTile(
      parent,
      await loaded,
      sheet,
    );
    final cachedEmpty = source.tiles[empty] = LoadedTile(
      empty,
      BuiltTile([], []),
      sheet,
    );
    prepare(cachedParent, 1);
    prepare(cachedEmpty, 1);

    final picture = TilePicture();
    TileLayout(
      source,
      picture,
      newest: null,
      frame: 1,
      nowMs: 0,
      prepare: prepare,
    ).lay(
      MapFrame(
        zoom: 2,
        origin: Offset.zero,
        size: const Size(1024, 1024),
        rotation: 0,
        devicePixelRatio: 1,
        view: MapView(
          centerX: 512,
          centerY: 512,
          zoom: 2,
          width: 1024,
          height: 1024,
        ),
      ),
      const [
        (z: 2, x: 0, y: 0, over: 2, distance: 0.0),
        (z: 2, x: 1, y: 0, over: 2, distance: 0.0),
        (z: 2, x: 0, y: 1, over: 2, distance: 0.0),
      ],
    );

    expect(picture.ideal.map((draw) => draw.tile.id), [empty]);
    expect(picture.fallback.single.showLabels, isFalse);
    expect(picture.fallback.single.clips, [
      const Rect.fromLTWH(0, 0, 512, 512),
    ]);
  });

  test(
    'a source without configured coverage retains its missing-tile behavior',
    () async {
      final tile = await render(const TileId(2, 0, 0), useCoverage: false).$2;
      expect(tile.meshes, isEmpty);
    },
  );
}

class _ReadyRenderer extends Fake implements MapRenderer {
  @override
  bool makeReady(
    LoadedTile tile,
    double scale,
    Stopwatch clock,
    int deadline,
  ) => true;
}
