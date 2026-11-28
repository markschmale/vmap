// vmap web worker, built from lib 65b042ca
(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.z3(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.pN(b)
return new s(c,this)}:function(){if(s===null)s=A.pN(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.pN(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
pV(a,b,c,d){return{i:a,p:b,e:c,x:d}},
oc(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.pR==null){A.yh()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.rh("Return interceptor for "+A.u(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lr
if(o==null)o=$.lr=A.ob(n)
p=q[o]}if(p!=null)return p
p=A.ys(a)
if(p!=null)return p
if(typeof a=="function")return B.bB
s=Object.getPrototypeOf(a)
if(s==null)return B.aR
if(s===Object.prototype)return B.aR
if(typeof q=="function"){o=$.lr
if(o==null)o=$.lr=A.ob(n)
Object.defineProperty(q,o,{value:B.at,enumerable:false,writable:true,configurable:true})
return B.at}return B.at},
qH(a,b){if(a<0||a>4294967295)throw A.f(A.ah(a,0,4294967295,"length",null))
return J.uM(new Array(a),b)},
qI(a,b){if(a<0)throw A.f(A.aP("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("p<0>"))},
qG(a,b){if(a<0)throw A.f(A.aP("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("p<0>"))},
uM(a,b){var s=A.b(a,b.i("p<0>"))
s.$flags=1
return s},
uN(a,b){var s=t.bP
return J.u0(s.a(a),s.a(b))},
qJ(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
qK(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.qJ(r))break;++b}return b},
qL(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.qJ(q))break}return b},
at(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ed.prototype
return J.fU.prototype}if(typeof a=="string")return J.ch.prototype
if(a==null)return J.ee.prototype
if(typeof a=="boolean")return J.ec.prototype
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bK.prototype
if(typeof a=="symbol")return J.dt.prototype
if(typeof a=="bigint")return J.ds.prototype
return a}if(a instanceof A.m)return a
return J.oc(a)},
n(a){if(typeof a=="string")return J.ch.prototype
if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bK.prototype
if(typeof a=="symbol")return J.dt.prototype
if(typeof a=="bigint")return J.ds.prototype
return a}if(a instanceof A.m)return a
return J.oc(a)},
R(a){if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bK.prototype
if(typeof a=="symbol")return J.dt.prototype
if(typeof a=="bigint")return J.ds.prototype
return a}if(a instanceof A.m)return a
return J.oc(a)},
y6(a){if(typeof a=="number")return J.cL.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.ct.prototype
return a},
y7(a){if(typeof a=="number")return J.cL.prototype
if(typeof a=="string")return J.ch.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.ct.prototype
return a},
y8(a){if(typeof a=="string")return J.ch.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.ct.prototype
return a},
dS(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bK.prototype
if(typeof a=="symbol")return J.dt.prototype
if(typeof a=="bigint")return J.ds.prototype
return a}if(a instanceof A.m)return a
return J.oc(a)},
l(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.at(a).C(a,b)},
S(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.yl(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.n(a).h(a,b)},
ib(a,b,c){return J.R(a).m(a,b,c)},
fm(a,b){return J.R(a).j(a,b)},
q5(a,b){return J.y8(a).cs(a,b)},
p3(a,b){return J.R(a).aj(a,b)},
tX(a,b,c){return J.dS(a).e0(a,b,c)},
p4(a,b,c){return J.dS(a).e1(a,b,c)},
tY(a,b,c){return J.dS(a).e2(a,b,c)},
tZ(a,b,c){return J.dS(a).e3(a,b,c)},
u_(a,b,c){return J.dS(a).e4(a,b,c)},
bB(a,b){return J.R(a).bG(a,b)},
u0(a,b){return J.y7(a).a6(a,b)},
q6(a,b){return J.n(a).u(a,b)},
dV(a,b){return J.R(a).O(a,b)},
q7(a,b){return J.R(a).a5(a,b)},
p5(a,b){return J.R(a).Z(a,b)},
q8(a){return J.dS(a).gaA(a)},
ic(a){return J.R(a).gt(a)},
a9(a){return J.at(a).gS(a)},
db(a){return J.n(a).gB(a)},
id(a){return J.n(a).gK(a)},
B(a){return J.R(a).gp(a)},
p6(a){return J.R(a).gD(a)},
T(a){return J.n(a).gk(a)},
u1(a){return J.dS(a).gem(a)},
q9(a){return J.at(a).gV(a)},
u2(a,b,c){return J.R(a).bm(a,b,c)},
u3(a,b){return J.R(a).ab(a,b)},
ie(a,b,c){return J.R(a).aL(a,b,c)},
u4(a,b){return J.n(a).sk(a,b)},
u5(a,b,c,d,e){return J.R(a).Y(a,b,c,d,e)},
dc(a,b){return J.R(a).T(a,b)},
u6(a,b){return J.R(a).W(a,b)},
ig(a,b){return J.R(a).an(a,b)},
qa(a){return J.y6(a).N(a)},
qb(a){return J.R(a).ex(a)},
qc(a){return J.R(a).ey(a)},
bn(a){return J.at(a).q(a)},
qd(a,b){return J.R(a).cR(a,b)},
fR:function fR(){},
ec:function ec(){},
ee:function ee(){},
ef:function ef(){},
cj:function cj(){},
h9:function h9(){},
ct:function ct(){},
bK:function bK(){},
ds:function ds(){},
dt:function dt(){},
p:function p(a){this.$ti=a},
fT:function fT(){},
j6:function j6(a){this.$ti=a},
ba:function ba(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cL:function cL(){},
ed:function ed(){},
fU:function fU(){},
ch:function ch(){}},A={pe:function pe(){},
cF(a,b,c){if(t.Q.b(a))return new A.eM(a,b.i("@<0>").H(c).i("eM<1,2>"))
return new A.cE(a,b.i("@<0>").H(c).i("cE<1,2>"))},
qO(a){return new A.ci("Field '"+a+"' has been assigned during initialization.")},
uQ(a){return new A.ci("Field '"+a+"' has not been initialized.")},
uP(a){return new A.ci("Field '"+a+"' has already been initialized.")},
ao(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
eA(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
rc(a,b,c){return A.eA(A.ao(A.ao(c,a),b))},
bz(a,b,c){return a},
pT(a){var s,r
for(s=$.b1.length,r=0;r<s;++r)if(a===$.b1[r])return!0
return!1},
aY(a,b,c,d){A.ai(b,"start")
if(c!=null){A.ai(c,"end")
if(b>c)A.au(A.ah(b,0,c,"start",null))}return new A.bQ(a,b,c,d.i("bQ<0>"))},
pj(a,b,c,d){if(t.Q.b(a))return new A.e3(a,b,c.i("@<0>").H(d).i("e3<1,2>"))
return new A.cO(a,b,c.i("@<0>").H(d).i("cO<1,2>"))},
rd(a,b,c){var s="takeCount"
A.c9(b,s,t.S)
A.ai(b,s)
if(t.Q.b(a))return new A.e4(a,b,c.i("e4<0>"))
return new A.cV(a,b,c.i("cV<0>"))},
ra(a,b,c){var s="count"
if(t.Q.b(a)){A.c9(b,s,t.S)
A.ai(b,s)
return new A.dm(a,b,c.i("dm<0>"))}A.c9(b,s,t.S)
A.ai(b,s)
return new A.bP(a,b,c.i("bP<0>"))},
pb(a,b,c){return new A.cI(a,b,c.i("cI<0>"))},
an(){return new A.cp("No element")},
qF(){return new A.cp("Too few elements")},
cu:function cu(){},
dZ:function dZ(a,b){this.a=a
this.$ti=b},
cE:function cE(a,b){this.a=a
this.$ti=b},
eM:function eM(a,b){this.a=a
this.$ti=b},
eJ:function eJ(){},
bD:function bD(a,b){this.a=a
this.$ti=b},
cG:function cG(a,b){this.a=a
this.$ti=b},
im:function im(a,b){this.a=a
this.b=b},
il:function il(a){this.a=a},
ci:function ci(a){this.a=a},
e0:function e0(a){this.a=a},
or:function or(){},
k5:function k5(){},
x:function x(){},
X:function X(){},
bQ:function bQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a8:function a8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cO:function cO(a,b,c){this.a=a
this.b=b
this.$ti=c},
e3:function e3(a,b,c){this.a=a
this.b=b
this.$ti=c},
ei:function ei(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
aZ:function aZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
eG:function eG(a,b,c){this.a=a
this.b=b
this.$ti=c},
cV:function cV(a,b,c){this.a=a
this.b=b
this.$ti=c},
e4:function e4(a,b,c){this.a=a
this.b=b
this.$ti=c},
eB:function eB(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
dm:function dm(a,b,c){this.a=a
this.b=b
this.$ti=c},
ex:function ex(a,b,c){this.a=a
this.b=b
this.$ti=c},
e5:function e5(a){this.$ti=a},
e6:function e6(a){this.$ti=a},
bW:function bW(a,b){this.a=a
this.$ti=b},
cX:function cX(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
cI:function cI(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aa:function aa(){},
bV:function bV(){},
dB:function dB(){},
aN:function aN(a,b){this.a=a
this.$ti=b},
fb:function fb(){},
uh(){throw A.f(A.aG("Cannot modify unmodifiable Map"))},
ui(){throw A.f(A.aG("Cannot modify constant Set"))},
tA(a){var s=A.tz(a)
if(s!=null)return s
return"minified:"+a},
yl(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
u(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bn(a)
return s},
dA(a){var s,r=$.r0
if(r==null)r=$.r0=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
vh(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b<2||b>36)throw A.f(A.ah(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
M(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.d.bl(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
ha(a){var s,r,q,p
if(a instanceof A.m)return A.b0(A.ae(a),null)
s=J.at(a)
if(s===B.bA||s===B.bC||t.cx.b(a)){r=B.az(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.b0(A.ae(a),null)},
r1(a){var s,r,q
if(a==null||typeof a=="number"||A.G(a))return J.bn(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.cc)return a.q(0)
if(a instanceof A.ap)return a.dT(!0)
s=$.tV()
for(r=0;r<1;++r){q=s[r].iT(a)
if(q!=null)return q}return"Instance of '"+A.ha(a)+"'"},
r_(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
vi(a){var s,r,q,p=A.b([],t.X)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.j)(a),++r){q=a[r]
if(!A.by(q))throw A.f(A.c6(q))
if(q<=65535)B.a.j(p,q)
else if(q<=1114111){B.a.j(p,55296+(B.b.I(q-65536,10)&1023))
B.a.j(p,56320+(q&1023))}else throw A.f(A.c6(q))}return A.r_(p)},
r2(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.by(q))throw A.f(A.c6(q))
if(q<0)throw A.f(A.c6(q))
if(q>65535)return A.vi(a)}return A.r_(a)},
vj(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
P(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.I(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.ah(a,0,1114111,null,null))},
vg(a){var s=a.$thrownJsError
if(s==null)return null
return A.cA(s)},
r3(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ak(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
ac(a){throw A.f(A.c6(a))},
a(a,b){if(a==null)J.T(a)
throw A.f(A.o3(a,b))},
o3(a,b){var s,r="index"
if(!A.by(b))return new A.b9(!0,b,r,null)
s=A.w(J.T(a))
if(b<0||b>=s)return A.j1(b,s,a,r)
return A.r4(b,r)},
xX(a,b,c){if(a<0||a>c)return A.ah(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ah(b,a,c,"end",null)
return new A.b9(!0,b,"end",null)},
c6(a){return new A.b9(!0,a,null,null)},
xJ(a){return a},
f(a){return A.ak(a,new Error())},
ak(a,b){var s
if(a==null)a=new A.bS()
b.dartException=a
s=A.z6
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
z6(){return J.bn(this.dartException)},
au(a,b){throw A.ak(a,b==null?new Error():b)},
r(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.au(A.wu(a,b,c),s)},
wu(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.eD("'"+s+"': Cannot "+o+" "+l+k+n)},
j(a){throw A.f(A.a7(a))},
bT(a){var s,r,q,p,o,n
a=A.ts(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kR(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kS(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
rf(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
pf(a,b){var s=b==null,r=s?null:b.method
return new A.fV(a,r,s?null:b.receiver)},
aD(a){var s
if(a==null)return new A.h3(a)
if(a instanceof A.e7){s=a.a
return A.cC(a,s==null?A.b6(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cC(a,a.dartException)
return A.xy(a)},
cC(a,b){if(t.Z.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
xy(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.I(r,16)&8191)===10)switch(q){case 438:return A.cC(a,A.pf(A.u(s)+" (Error "+q+")",null))
case 445:case 5007:A.u(s)
return A.cC(a,new A.eq())}}if(a instanceof TypeError){p=$.tF()
o=$.tG()
n=$.tH()
m=$.tI()
l=$.tL()
k=$.tM()
j=$.tK()
$.tJ()
i=$.tO()
h=$.tN()
g=p.am(s)
if(g!=null)return A.cC(a,A.pf(A.Q(s),g))
else{g=o.am(s)
if(g!=null){g.method="call"
return A.cC(a,A.pf(A.Q(s),g))}else if(n.am(s)!=null||m.am(s)!=null||l.am(s)!=null||k.am(s)!=null||j.am(s)!=null||m.am(s)!=null||i.am(s)!=null||h.am(s)!=null){A.Q(s)
return A.cC(a,new A.eq())}}return A.cC(a,new A.hu(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ey()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cC(a,new A.b9(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ey()
return a},
cA(a){var s
if(a instanceof A.e7)return a.b
if(a==null)return new A.f0(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.f0(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
os(a){if(a==null)return J.a9(a)
if(typeof a=="object")return A.dA(a)
return J.a9(a)},
xO(a){if(typeof a=="number")return B.c.gS(a)
if(a instanceof A.i0)return A.dA(a)
if(a instanceof A.ap)return a.gS(a)
return A.os(a)},
tg(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
wM(a,b,c,d,e,f){t.gY.a(a)
switch(A.w(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.hG("Unsupported number of arguments for wrapped closure"))},
dR(a,b){var s=a.$identity
if(!!s)return s
s=A.xP(a,b)
a.$identity=s
return s},
xP(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.wM)},
ug(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.he().constructor.prototype):Object.create(new A.dd(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.qn(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.uc(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.qn(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
uc(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ua)}throw A.f("Error in functionType of tearoff")},
ud(a,b,c,d){var s=A.qi
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
qn(a,b,c,d){if(c)return A.uf(a,b,d)
return A.ud(b.length,d,a,b)},
ue(a,b,c,d){var s=A.qi,r=A.ub
switch(b?-1:a){case 0:throw A.f(new A.hc("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
uf(a,b,c){var s,r
if($.qg==null)$.qg=A.qf("interceptor")
if($.qh==null)$.qh=A.qf("receiver")
s=b.length
r=A.ue(s,c,a,b)
return r},
pN(a){return A.ug(a)},
ua(a,b){return A.f8(v.typeUniverse,A.ae(a.a),b)},
qi(a){return a.a},
ub(a){return a.b},
qf(a){var s,r,q,p=new A.dd("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.aP("Field name "+a+" not found.",null))},
ob(a){return v.getIsolateTag(a)},
zA(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
ys(a){var s,r,q,p,o,n=A.Q($.ti.$1(a)),m=$.o4[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.oi[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.dM($.t7.$2(a,n))
if(q!=null){m=$.o4[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.oi[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.op(s)
$.o4[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.oi[n]=s
return s}if(p==="-"){o=A.op(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.tq(a,s)
if(p==="*")throw A.f(A.rh(n))
if(v.leafTags[n]===true){o=A.op(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.tq(a,s)},
tq(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.pV(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
op(a){return J.pV(a,!1,null,!!a.$iaS)},
yu(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.op(s)
else return J.pV(s,c,null,null)},
yh(){if(!0===$.pR)return
$.pR=!0
A.yi()},
yi(){var s,r,q,p,o,n,m,l
$.o4=Object.create(null)
$.oi=Object.create(null)
A.yg()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.tr.$1(o)
if(n!=null){m=A.yu(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
yg(){var s,r,q,p,o,n,m=B.aY()
m=A.dQ(B.aZ,A.dQ(B.b_,A.dQ(B.aA,A.dQ(B.aA,A.dQ(B.b0,A.dQ(B.b1,A.dQ(B.b2(B.az),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.ti=new A.of(p)
$.t7=new A.og(o)
$.tr=new A.oh(n)},
dQ(a,b){return a(b)||b},
vZ(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.l(r,b[s]))return!1}return!0},
xS(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
qM(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.dp("Illegal RegExp pattern ("+String(o)+")",a,null))},
yY(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.dr){s=B.d.ao(a,c)
return b.b.test(s)}else return!J.q5(b,B.d.ao(a,c)).gB(0)},
xZ(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
ts(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
pZ(a,b,c){var s=A.yZ(a,b,c)
return s},
yZ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ts(b),"g"),A.xZ(c))},
oG(a,b,c,d){var s=a.indexOf(b,d)
if(s<0)return a
return A.z_(a,s,s+b.length,c)},
z_(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
d7:function d7(a){this.a=a},
e:function e(a,b){this.a=a
this.b=b},
bl:function bl(a,b){this.a=a
this.b=b},
J:function J(a,b,c){this.a=a
this.b=b
this.c=c},
eW:function eW(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
eX:function eX(a,b,c){this.a=a
this.b=b
this.c=c},
bx:function bx(a){this.a=a},
eY:function eY(a){this.a=a},
eZ:function eZ(a){this.a=a},
dj:function dj(){},
am:function am(a,b,c){this.a=a
this.b=b
this.$ti=c},
d3:function d3(a,b){this.a=a
this.$ti=b},
c_:function c_(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cf:function cf(a,b){this.a=a
this.$ti=b},
dk:function dk(){},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
dq:function dq(a,b){this.a=a
this.$ti=b},
ev:function ev(){},
kR:function kR(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eq:function eq(){},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
hu:function hu(a){this.a=a},
h3:function h3(a){this.a=a},
e7:function e7(a,b){this.a=a
this.b=b},
f0:function f0(a){this.a=a
this.b=null},
cc:function cc(){},
ft:function ft(){},
fu:function fu(){},
hj:function hj(){},
he:function he(){},
dd:function dd(a,b){this.a=a
this.b=b},
hc:function hc(a){this.a=a},
bf:function bf(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
j7:function j7(a){this.a=a},
jh:function jh(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
eh:function eh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bg:function bg(a,b){this.a=a
this.$ti=b},
bM:function bM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bL:function bL(a,b){this.a=a
this.$ti=b},
eg:function eg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cM:function cM(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
of:function of(a){this.a=a},
og:function og(a){this.a=a},
oh:function oh(a){this.a=a},
ap:function ap(){},
d6:function d6(){},
dJ:function dJ(){},
c2:function c2(){},
cw:function cw(){},
dr:function dr(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
hP:function hP(a){this.b=a},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
eH:function eH(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
ez:function ez(a,b){this.a=a
this.c=b},
hX:function hX(a,b,c){this.a=a
this.b=b
this.c=c},
hY:function hY(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
z3(a){throw A.ak(A.qO(a),new Error())},
h(){throw A.ak(A.uQ(""),new Error())},
av(){throw A.ak(A.uP(""),new Error())},
tx(){throw A.ak(A.qO(""),new Error())},
vJ(){var s=new A.le()
return s.b=s},
le:function le(){this.b=null},
c5(a,b,c){},
N(a){return a},
v2(a,b,c){var s
A.c5(a,b,c)
s=new DataView(a,b,c)
return s},
v3(a,b,c){A.c5(a,b,c)
return new Float32Array(a,b,c)},
v4(a,b,c){A.c5(a,b,c)
return new Float64Array(a,b,c)},
v5(a,b,c){A.c5(a,b,c)
return new Uint16Array(a,b,c)},
v6(a){return new Uint8Array(a)},
pk(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
c4(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.o3(b,a))},
bm(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.xX(a,b,c))
if(b==null)return c
return b},
ck:function ck(){},
dz:function dz(){},
en:function en(){},
lP:function lP(a){this.a=a},
fZ:function fZ(){},
ax:function ax(){},
cl:function cl(){},
aU:function aU(){},
cQ:function cQ(){},
cR:function cR(){},
h_:function h_(){},
cS:function cS(){},
h0:function h0(){},
cT:function cT(){},
eo:function eo(){},
ep:function ep(){},
cm:function cm(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
eU:function eU(){},
pm(a,b){var s=b.c
return s==null?b.c=A.f6(a,"O",[b.x]):s},
r8(a){var s=a.w
if(s===6||s===7)return A.r8(a.x)
return s===11||s===12},
vo(a){return a.as},
pX(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aB(a){return A.lO(v.typeUniverse,a,!1)},
d9(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.d9(a1,s,a3,a4)
if(r===s)return a2
return A.rz(a1,r,!0)
case 7:s=a2.x
r=A.d9(a1,s,a3,a4)
if(r===s)return a2
return A.ry(a1,r,!0)
case 8:q=a2.y
p=A.dP(a1,q,a3,a4)
if(p===q)return a2
return A.f6(a1,a2.x,p)
case 9:o=a2.x
n=A.d9(a1,o,a3,a4)
m=a2.y
l=A.dP(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.pt(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dP(a1,j,a3,a4)
if(i===j)return a2
return A.rA(a1,k,i)
case 11:h=a2.x
g=A.d9(a1,h,a3,a4)
f=a2.y
e=A.xu(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.rx(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dP(a1,d,a3,a4)
o=a2.x
n=A.d9(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.pu(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.fo("Attempted to substitute unexpected RTI kind "+a0))}},
dP(a,b,c,d){var s,r,q,p,o=b.length,n=A.lT(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.d9(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
xv(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.lT(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.d9(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
xu(a,b,c,d){var s,r=b.a,q=A.dP(a,r,c,d),p=b.b,o=A.dP(a,p,c,d),n=b.c,m=A.xv(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.hK()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
pO(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.yb(s)
return a.$S()}return null},
yj(a,b){var s
if(A.r8(b))if(a instanceof A.cc){s=A.pO(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.m)return A.q(a)
if(Array.isArray(a))return A.F(a)
return A.pw(J.at(a))},
F(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.pw(a)},
pw(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.wI(a,s)},
wI(a,b){var s=a instanceof A.cc?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.w8(v.typeUniverse,s.name)
b.$ccache=r
return r},
yb(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.lO(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
y9(a){return A.bA(A.q(a))},
pJ(a){var s
if(a instanceof A.ap)return a.dg()
s=a instanceof A.cc?A.pO(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.q9(a).a
if(Array.isArray(a))return A.F(a)
return A.ae(a)},
bA(a){var s=a.r
return s==null?a.r=new A.i0(a):s},
y_(a,b){var s,r,q=b,p=q.length
if(p===0)return t.aK
if(0>=p)return A.a(q,0)
s=A.f8(v.typeUniverse,A.pJ(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.rC(v.typeUniverse,s,A.pJ(q[r]))}return A.f8(v.typeUniverse,s,a)},
b8(a){return A.bA(A.lO(v.typeUniverse,a,!1))},
wH(a){var s=this
s.b=A.xp(s)
return s.b(a)},
xp(a){var s,r,q,p,o
if(a===t.K)return A.wT
if(A.da(a))return A.wX
s=a.w
if(s===6)return A.wB
if(s===1)return A.rT
if(s===7)return A.wO
r=A.xo(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.da)){a.f="$i"+q
if(q==="k")return A.wR
if(a===t.m)return A.wQ
return A.wW}}else if(s===10){p=A.xS(a.x,a.y)
o=p==null?A.rT:p
return o==null?A.b6(o):o}return A.wz},
xo(a){if(a.w===8){if(a===t.S)return A.by
if(a===t.i||a===t.cZ)return A.wS
if(a===t.N)return A.wV
if(a===t.y)return A.G}return null},
wG(a){var s=this,r=A.wy
if(A.da(s))r=A.wj
else if(s===t.K)r=A.b6
else if(A.dT(s)){r=A.wA
if(s===t.aV)r=A.wh
else if(s===t.bl)r=A.dM
else if(s===t.fU)r=A.wf
else if(s===t.jh)r=A.fc
else if(s===t.jX)r=A.wg
else if(s===t.mU)r=A.wi}else if(s===t.S)r=A.w
else if(s===t.N)r=A.Q
else if(s===t.y)r=A.lU
else if(s===t.cZ)r=A.aj
else if(s===t.i)r=A.cz
else if(s===t.m)r=A.aH
s.a=r
return s.a(a)},
wz(a){var s=this
if(a==null)return A.dT(s)
return A.yn(v.typeUniverse,A.yj(a,s),s)},
wB(a){if(a==null)return!0
return this.x.b(a)},
wW(a){var s,r=this
if(a==null)return A.dT(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.at(a)[s]},
wR(a){var s,r=this
if(a==null)return A.dT(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.at(a)[s]},
wQ(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
rS(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
wy(a){var s=this
if(a==null){if(A.dT(s))return a}else if(s.b(a))return a
throw A.ak(A.rO(a,s),new Error())},
wA(a){var s=this
if(a==null||s.b(a))return a
throw A.ak(A.rO(a,s),new Error())},
rO(a,b){return new A.f4("TypeError: "+A.rm(a,A.b0(b,null)))},
rm(a,b){return A.fE(a)+": type '"+A.b0(A.pJ(a),null)+"' is not a subtype of type '"+b+"'"},
b5(a,b){return new A.f4("TypeError: "+A.rm(a,b))},
wO(a){var s=this
return s.x.b(a)||A.pm(v.typeUniverse,s).b(a)},
wT(a){return a!=null},
b6(a){if(a!=null)return a
throw A.ak(A.b5(a,"Object"),new Error())},
wX(a){return!0},
wj(a){return a},
rT(a){return!1},
G(a){return!0===a||!1===a},
lU(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ak(A.b5(a,"bool"),new Error())},
wf(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ak(A.b5(a,"bool?"),new Error())},
cz(a){if(typeof a=="number")return a
throw A.ak(A.b5(a,"double"),new Error())},
wg(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ak(A.b5(a,"double?"),new Error())},
by(a){return typeof a=="number"&&Math.floor(a)===a},
w(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ak(A.b5(a,"int"),new Error())},
wh(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ak(A.b5(a,"int?"),new Error())},
wS(a){return typeof a=="number"},
aj(a){if(typeof a=="number")return a
throw A.ak(A.b5(a,"num"),new Error())},
fc(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ak(A.b5(a,"num?"),new Error())},
wV(a){return typeof a=="string"},
Q(a){if(typeof a=="string")return a
throw A.ak(A.b5(a,"String"),new Error())},
dM(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ak(A.b5(a,"String?"),new Error())},
aH(a){if(A.rS(a))return a
throw A.ak(A.b5(a,"JSObject"),new Error())},
wi(a){if(a==null)return a
if(A.rS(a))return a
throw A.ak(A.b5(a,"JSObject?"),new Error())},
t1(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.b0(a[q],b)
return s},
xf(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.t1(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.b0(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
rQ(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.b([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.j(a4,"T"+(r+q))
for(p=t.O,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.b0(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.b0(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.b0(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.b0(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.b0(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
b0(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.b0(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.b0(a.x,b)+">"
if(l===8){p=A.xx(a.x)
o=a.y
return o.length>0?p+("<"+A.t1(o,b)+">"):p}if(l===10)return A.xf(a,b)
if(l===11)return A.rQ(a,b,null)
if(l===12)return A.rQ(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
xx(a){var s=A.tz(a)
if(s!=null)return s
return"minified:"+a},
w9(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
w8(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.lO(a,b,!1)
else if(typeof m=="number"){s=m
r=A.f7(a,5,"#")
q=A.lT(s)
for(p=0;p<s;++p)q[p]=r
o=A.f6(a,b,q)
n[b]=o
return o}else return m},
w7(a,b){return A.rE(a.tR,b)},
w6(a,b){return A.rE(a.eT,b)},
lO(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.rB(a,null,b,!1)
r.set(b,s)
return s},
f8(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.rB(a,b,c,!0)
q.set(c,r)
return r},
rC(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.pt(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
rB(a,b,c,d){return A.vW(A.vQ(a,b,c,d))},
cy(a,b){b.a=A.wG
b.b=A.wH
return b},
f7(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bi(null,null)
s.w=b
s.as=c
r=A.cy(a,s)
a.eC.set(c,r)
return r},
rz(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.w4(a,b,r,c)
a.eC.set(r,s)
return s},
w4(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.da(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.dT(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.bi(null,null)
q.w=6
q.x=b
q.as=c
return A.cy(a,q)},
ry(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.w2(a,b,r,c)
a.eC.set(r,s)
return s},
w2(a,b,c,d){var s,r
if(d){s=b.w
if(A.da(b)||b===t.K)return b
else if(s===1)return A.f6(a,"O",[b])
else if(b===t.a||b===t.T)return t.gK}r=new A.bi(null,null)
r.w=7
r.x=b
r.as=c
return A.cy(a,r)},
w5(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bi(null,null)
s.w=13
s.x=b
s.as=q
r=A.cy(a,s)
a.eC.set(q,r)
return r},
f5(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
w1(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
f6(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.f5(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bi(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cy(a,r)
a.eC.set(p,q)
return q},
pt(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.f5(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bi(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cy(a,o)
a.eC.set(q,n)
return n},
rA(a,b,c){var s,r,q="+"+(b+"("+A.f5(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bi(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cy(a,s)
a.eC.set(q,r)
return r},
rx(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.f5(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.f5(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.w1(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bi(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cy(a,p)
a.eC.set(r,o)
return o},
pu(a,b,c,d){var s,r=b.as+("<"+A.f5(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.w3(a,b,c,r,d)
a.eC.set(r,s)
return s},
w3(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.lT(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.d9(a,b,r,0)
m=A.dP(a,c,r,0)
return A.pu(a,n,m,c!==m)}}l=new A.bi(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cy(a,l)},
vQ(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
vW(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.vS(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.rr(a,r,l,k,!1)
else if(q===46)r=A.rr(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.d5(a.u,a.e,k.pop()))
break
case 94:k.push(A.w5(a.u,k.pop()))
break
case 35:k.push(A.f7(a.u,5,"#"))
break
case 64:k.push(A.f7(a.u,2,"@"))
break
case 126:k.push(A.f7(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.vU(a,k)
break
case 38:A.vT(a,k)
break
case 63:p=a.u
k.push(A.rz(p,A.d5(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ry(p,A.d5(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.vR(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.rs(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.vX(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.d5(a.u,a.e,m)},
vS(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
rr(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.w9(s,o.x)[p]
if(n==null)A.au('No "'+p+'" in "'+A.vo(o)+'"')
d.push(A.f8(s,o,n))}else d.push(p)
return m},
vU(a,b){var s,r=a.u,q=A.rq(a,b),p=b.pop()
if(typeof p=="string")b.push(A.f6(r,p,q))
else{s=A.d5(r,a.e,p)
switch(s.w){case 11:b.push(A.pu(r,s,q,a.n))
break
default:b.push(A.pt(r,s,q))
break}}},
vR(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.rq(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.d5(p,a.e,o)
q=new A.hK()
q.a=s
q.b=n
q.c=m
b.push(A.rx(p,r,q))
return
case-4:b.push(A.rA(p,b.pop(),s))
return
default:throw A.f(A.fo("Unexpected state under `()`: "+A.u(o)))}},
vT(a,b){var s=b.pop()
if(0===s){b.push(A.f7(a.u,1,"0&"))
return}if(1===s){b.push(A.f7(a.u,4,"1&"))
return}throw A.f(A.fo("Unexpected extended operation "+A.u(s)))},
rq(a,b){var s=b.splice(a.p)
A.rs(a.u,a.e,s)
a.p=b.pop()
return s},
d5(a,b,c){if(typeof c=="string")return A.f6(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.vV(a,b,c)}else return c},
rs(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.d5(a,b,c[s])},
vX(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.d5(a,b,c[s])},
vV(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.fo("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.fo("Bad index "+c+" for "+b.q(0)))},
yn(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aq(a,b,null,c,null)
r.set(c,s)}return s},
aq(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.da(d))return!0
s=b.w
if(s===4)return!0
if(A.da(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aq(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.aq(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.aq(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aq(a,b.x,c,d,e))return!1
return A.aq(a,A.pm(a,b),c,d,e)}if(s===6)return A.aq(a,p,c,d,e)&&A.aq(a,b.x,c,d,e)
if(q===7){if(A.aq(a,b,c,d.x,e))return!0
return A.aq(a,b,c,A.pm(a,d),e)}if(q===6)return A.aq(a,b,c,p,e)||A.aq(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.gY)return!0
o=s===10
if(o&&d===t.lZ)return!0
if(q===12){if(b===t.et)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.aq(a,j,c,i,e)||!A.aq(a,i,e,j,c))return!1}return A.rR(a,b.x,c,d.x,e)}if(q===11){if(b===t.et)return!0
if(p)return!1
return A.rR(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.wP(a,b,c,d,e)}if(o&&q===10)return A.wU(a,b,c,d,e)
return!1},
rR(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aq(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.aq(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aq(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aq(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.aq(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
wP(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.f8(a,b,r[o])
return A.rF(a,p,null,c,d.y,e)}return A.rF(a,b.y,null,c,d.y,e)},
rF(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aq(a,b[s],d,e[s],f))return!1
return!0},
wU(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aq(a,r[s],c,q[s],e))return!1
return!0},
dT(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.da(a))if(s!==6)r=s===7&&A.dT(a.x)
return r},
da(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.O},
rE(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
lT(a){return a>0?new Array(a):v.typeUniverse.sEA},
bi:function bi(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
hK:function hK(){this.c=this.b=this.a=null},
i0:function i0(a){this.a=a},
hF:function hF(){},
f4:function f4(a){this.a=a},
vC(){var s,r,q
if(self.scheduleImmediate!=null)return A.xD()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.dR(new A.l8(s),1)).observe(r,{childList:true})
return new A.l7(s,r,q)}else if(self.setImmediate!=null)return A.xE()
return A.xF()},
vD(a){self.scheduleImmediate(A.dR(new A.l9(t.M.a(a)),0))},
vE(a){self.setImmediate(A.dR(new A.la(t.M.a(a)),0))},
vF(a){A.pp(B.bb,t.M.a(a))},
pp(a,b){return A.w0(a.a/1000|0,b)},
w0(a,b){var s=new A.lM()
s.eW(a,b)
return s},
a5(a){return new A.eI(new A.E($.I,a.i("E<0>")),a.i("eI<0>"))},
a4(a,b){a.$2(0,null)
b.b=!0
return b.a},
C(a,b){A.wk(a,b)},
a3(a,b){b.bg(a)},
a2(a,b){b.cv(A.aD(a),A.cA(a))},
wk(a,b){var s,r,q=new A.lV(b),p=new A.lW(b)
if(a instanceof A.E)a.dS(q,p,t.z)
else{s=t.z
if(a instanceof A.E)a.b_(q,p,s)
else{r=new A.E($.I,t._)
r.a=8
r.c=a
r.dS(q,p,s)}}},
a6(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(r){e=r
d=c}}}}(a,1)
return $.I.cL(new A.mE(s),t.H,t.S,t.z)},
rw(a,b,c){return 0},
p7(a){var s
if(t.Z.b(a)){s=a.gb5()
if(s!=null)return s}return B.a0},
uC(a,b){var s
if(!b.b(null))throw A.f(A.ih(null,"computation","The type parameter is not nullable"))
s=new A.E($.I,b.i("E<0>"))
A.re(a,new A.iD(null,s,b))
return s},
wJ(a,b){if($.I===B.i)return null
return null},
wK(a,b){if($.I!==B.i)A.wJ(a,b)
if(b==null)if(t.Z.b(a)){b=a.gb5()
if(b==null){A.r3(a,B.a0)
b=B.a0}}else b=B.a0
else if(t.Z.b(a))A.r3(a,b)
return new A.aE(a,b)},
vM(a,b,c){var s=new A.E(b,c.i("E<0>"))
c.a(a)
s.a=8
s.c=a
return s},
ro(a,b){var s=new A.E($.I,b.i("E<0>"))
b.a(a)
s.a=8
s.c=a
return s},
pq(a,b,c){var s,r,q,p,o={},n=o.a=a
for(s=t._;r=n.a,(r&4)!==0;n=a){a=s.a(n.c)
o.a=a}if(n===b){s=A.vr()
b.b6(new A.aE(new A.b9(!0,n,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=n.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=n
n.dF(p)
return}if(!c)if(b.c==null)n=(s&16)===0||q!==0
else n=!1
else n=!0
if(n){p=b.ba()
b.bw(o.a)
A.d2(b,p)
return}b.a^=2
A.dO(null,null,b.b,t.M.a(new A.lj(o,b)))},
d2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=d.a=a
for(s=t.v,r=t.F;;){q={}
p=c.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(c.c)
A.i3(m.a,m.b)}return}q.a=b
l=b.a
for(c=b;l!=null;c=l,l=k){c.a=null
A.d2(d.a,c)
q.a=l
k=l.a}p=d.a
j=p.c
q.b=n
q.c=j
if(o){i=c.c
i=(i&1)!==0||(i&15)===8}else i=!0
if(i){h=c.b.b
if(n){p=p.b===h
p=!(p||p)}else p=!1
if(p){s.a(j)
A.i3(j.a,j.b)
return}g=$.I
if(g!==h)$.I=h
else g=null
c=c.c
if((c&15)===8)new A.ln(q,d,n).$0()
else if(o){if((c&1)!==0)new A.lm(q,j).$0()}else if((c&2)!==0)new A.ll(d,q).$0()
if(g!=null)$.I=g
c=q.c
if(c instanceof A.E){p=q.a.$ti
p=p.i("O<2>").b(c)||!p.y[1].b(c)}else p=!1
if(p){f=q.a.b
if((c.a&24)!==0){e=r.a(f.c)
f.c=null
b=f.bD(e)
f.a=c.a&30|f.a&1
f.c=c.c
d.a=c
continue}else A.pq(c,f,!0)
return}}f=q.a.b
e=r.a(f.c)
f.c=null
b=f.bD(e)
c=q.b
p=q.c
if(!c){f.$ti.c.a(p)
f.a=8
f.c=p}else{s.a(p)
f.a=f.a&1|16
f.c=p}d.a=f
c=f}},
xg(a,b){var s
if(t.ng.b(a))return b.cL(a,t.z,t.K,t.l)
s=t.mq
if(s.b(a))return s.a(a)
throw A.f(A.ih(a,"onError",u.c))},
x3(){var s,r
for(s=$.dN;s!=null;s=$.dN){$.ff=null
r=s.b
$.dN=r
if(r==null)$.fe=null
s.a.$0()}},
xr(){$.px=!0
try{A.x3()}finally{$.ff=null
$.px=!1
if($.dN!=null)$.q4().$1(A.t8())}},
t2(a){var s=new A.hA(a),r=$.fe
if(r==null){$.dN=$.fe=s
if(!$.px)$.q4().$1(A.t8())}else $.fe=r.b=s},
xl(a){var s,r,q,p=$.dN
if(p==null){A.t2(a)
$.ff=$.fe
return}s=new A.hA(a)
r=$.ff
if(r==null){s.b=p
$.dN=$.ff=s}else{q=r.b
s.b=q
$.ff=r.b=s
if(q==null)$.fe=s}},
yO(a){var s=null,r=$.I
if(B.i===r){A.dO(s,s,B.i,a)
return}A.dO(s,s,r,t.M.a(r.cu(a)))},
zg(a,b){return new A.c3(A.bz(a,"stream",t.K),b.i("c3<0>"))},
pH(a){return},
vG(a,b){if(b==null)b=A.xG()
if(t.b9.b(b))return a.cL(b,t.z,t.K,t.l)
if(t.i6.b(b))return t.mq.a(b)
throw A.f(A.aP("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
x6(a,b){A.i3(A.b6(a),t.l.a(b))},
re(a,b){var s=$.I
if(s===B.i)return A.pp(a,t.M.a(b))
return A.pp(a,t.M.a(s.cu(b)))},
i3(a,b){A.xl(new A.mw(a,b))},
t_(a,b,c,d,e){var s,r=$.I
if(r===c)return d.$0()
$.I=c
s=r
try{r=d.$0()
return r}finally{$.I=s}},
t0(a,b,c,d,e,f,g){var s,r=$.I
if(r===c)return d.$1(e)
$.I=c
s=r
try{r=d.$1(e)
return r}finally{$.I=s}},
xi(a,b,c,d,e,f,g,h,i){var s,r=$.I
if(r===c)return d.$2(e,f)
$.I=c
s=r
try{r=d.$2(e,f)
return r}finally{$.I=s}},
dO(a,b,c,d){t.M.a(d)
if(B.i!==c){d=c.cu(d)
d=d}A.t2(d)},
l8:function l8(a){this.a=a},
l7:function l7(a,b,c){this.a=a
this.b=b
this.c=c},
l9:function l9(a){this.a=a},
la:function la(a){this.a=a},
lM:function lM(){this.b=null},
lN:function lN(a,b){this.a=a
this.b=b},
eI:function eI(a,b){this.a=a
this.b=!1
this.$ti=b},
lV:function lV(a){this.a=a},
lW:function lW(a){this.a=a},
mE:function mE(a){this.a=a},
d8:function d8(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cx:function cx(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b){this.a=a
this.b=b},
iD:function iD(a,b,c){this.a=a
this.b=b
this.c=c},
hs:function hs(a,b){this.a=a
this.b=b},
eK:function eK(){},
bX:function bX(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
E:function E(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
lg:function lg(a,b){this.a=a
this.b=b},
lk:function lk(a,b){this.a=a
this.b=b},
lj:function lj(a,b){this.a=a
this.b=b},
li:function li(a,b){this.a=a
this.b=b},
lh:function lh(a,b){this.a=a
this.b=b},
ln:function ln(a,b,c){this.a=a
this.b=b
this.c=c},
lo:function lo(a,b){this.a=a
this.b=b},
lp:function lp(a){this.a=a},
lm:function lm(a,b){this.a=a
this.b=b},
ll:function ll(a,b){this.a=a
this.b=b},
hA:function hA(a){this.a=a
this.b=null},
cq:function cq(){},
ka:function ka(a,b){this.a=a
this.b=b},
kb:function kb(a,b){this.a=a
this.b=b},
f1:function f1(){},
lL:function lL(a){this.a=a},
lK:function lK(a){this.a=a},
hB:function hB(){},
dD:function dD(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
dG:function dG(a,b){this.a=a
this.$ti=b},
d_:function d_(a,b,c,d,e){var _=this
_.w=a
_.a=b
_.d=c
_.e=d
_.r=_.f=null
_.$ti=e},
dE:function dE(){},
f3:function f3(){},
eL:function eL(){},
d0:function d0(a,b){this.b=a
this.a=null
this.$ti=b},
bk:function bk(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
ly:function ly(a,b){this.a=a
this.b=b},
c3:function c3(a,b){var _=this
_.a=null
_.b=a
_.c=!1
_.$ti=b},
fa:function fa(){},
hU:function hU(){},
lJ:function lJ(a,b){this.a=a
this.b=b},
mw:function mw(a,b){this.a=a
this.b=b},
ph(a,b){return new A.bf(a.i("@<0>").H(b).i("bf<1,2>"))},
ji(a,b,c){return b.i("@<0>").H(c).i("pg<1,2>").a(A.tg(a,new A.bf(b.i("@<0>").H(c).i("bf<1,2>"))))},
A(a,b){return new A.bf(a.i("@<0>").H(b).i("bf<1,2>"))},
qS(a){return new A.d4(a.i("d4<0>"))},
bh(a){return new A.d4(a.i("d4<0>"))},
pr(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
pc(a,b,c){var s
A.ai(b,"index")
if(t.Q.b(a)){if(b>=a.length)return null
return J.dV(a,b)}s=J.B(a)
do if(!s.l())return null
while(--b,b>=0)
return s.gn()},
uT(a,b,c){var s=A.ph(b,c)
s.v(0,a)
return s},
uU(a,b){var s,r,q=A.qS(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.j)(a),++r)q.j(0,b.a(a[r]))
return q},
pi(a){var s,r
if(A.pT(a))return"{...}"
s=new A.bj("")
try{r={}
B.a.j($.b1,a)
s.a+="{"
r.a=!0
a.Z(0,new A.jz(r,s))
s.a+="}"}finally{if(0>=$.b1.length)return A.a($.b1,-1)
$.b1.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
uX(a,b,c){var s,r,q=A.F(b),p=new J.ba(b,b.length,q.i("ba<1>")),o=A.F(c),n=new J.ba(c,c.length,o.i("ba<1>")),m=p.l(),l=n.l()
q=q.c
o=o.c
for(;;){if(!(m&&l))break
s=p.d
if(s==null)s=q.a(s)
r=n.d
a.m(0,s,r==null?o.a(r):r)
m=p.l()
l=n.l()}if(m||l)throw A.f(A.aP("Iterables do not have same length.",null))},
d4:function d4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hO:function hO(a){this.a=a
this.c=this.b=null},
eO:function eO(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
y:function y(){},
U:function U(){},
jy:function jy(a){this.a=a},
jz:function jz(a,b){this.a=a
this.b=b},
eP:function eP(a,b){this.a=a
this.$ti=b},
eQ:function eQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
bO:function bO(){},
f_:function f_(){},
x9(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aD(r)
q=A.dp(String(s),null,null)
throw A.f(q)}q=A.m8(p)
return q},
m8(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.hL(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.m8(a[s])
return a},
wc(a,b,c){var s,r,q,p,o,n=c-b
if(n<=4096)s=$.tS()
else s=new Uint8Array(n)
for(r=a.length,q=0;q<n;++q){p=b+q
if(!(p<r))return A.a(a,p)
o=a[p]
if((o&255)!==o)o=255
s[q]=o}return s},
wb(a,b,c,d){var s=a?$.tR():$.tQ()
if(s==null)return null
if(0===c&&d===b.length)return A.rD(s,b)
return A.rD(s,b.subarray(c,d))},
rD(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
qN(a,b,c){return new A.du(a,b)},
wt(a){return a.j2()},
vN(a,b){return new A.lt(a,[],A.xQ())},
vO(a,b,c){var s,r=new A.bj(""),q=A.vN(r,b)
q.bP(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
wd(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
hL:function hL(a,b){this.a=a
this.b=b
this.c=null},
ls:function ls(a){this.a=a},
hM:function hM(a){this.a=a},
lR:function lR(){},
lQ:function lQ(){},
di:function di(){},
fz:function fz(){},
fD:function fD(){},
du:function du(a,b){this.a=a
this.b=b},
fX:function fX(a,b){this.a=a
this.b=b},
fW:function fW(){},
j9:function j9(a){this.b=a},
j8:function j8(a){this.a=a},
lu:function lu(){},
lv:function lv(a,b){this.a=a
this.b=b},
lt:function lt(a,b,c){this.c=a
this.a=b
this.b=c},
hv:function hv(){},
kV:function kV(){},
lS:function lS(a){this.b=0
this.c=a},
hw:function hw(a){this.a=a},
f9:function f9(a){this.a=a
this.b=16
this.c=0},
ux(a,b){a=A.ak(a,new Error())
if(a==null)a=A.b6(a)
a.stack=b.q(0)
throw a},
ag(a,b,c,d){var s,r=c?J.qI(a,d):J.qH(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
uV(a,b,c){var s,r,q=A.b([],c.i("p<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.j)(a),++r)B.a.j(q,c.a(a[r]))
q.$flags=1
return q},
Y(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("p<0>"))
s=A.b([],b.i("p<0>"))
for(r=J.B(a);r.l();)B.a.j(s,r.gn())
return s},
uW(a,b,c){var s,r=J.qI(a,c)
for(s=0;s<a;++s)B.a.m(r,s,b.$1(s))
return r},
bu(a,b,c){var s,r,q,p,o
A.ai(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.ah(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.r2(b>0||c<o?p.slice(b,c):p)}if(t.ho.b(a))return A.vu(a,b,c)
if(r)a=J.ig(a,c)
if(b>0)a=J.dc(a,b)
s=A.Y(a,t.S)
return A.r2(s)},
vu(a,b,c){var s=a.length
if(b>=s)return""
return A.vj(a,b,c==null||c>s?s:c)},
hb(a){return new A.dr(a,A.qM(a,!1,!0,!1,!1,""))},
po(a,b,c){var s=J.B(b)
if(!s.l())return a
if(c.length===0){do a+=A.u(s.gn())
while(s.l())}else{a+=A.u(s.gn())
while(s.l())a=a+c+A.u(s.gn())}return a},
wa(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.R){s=$.tP()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.b4.cz(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&("\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00".charCodeAt(o)&a)!==0)p+=A.P(o)
else p=p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
vr(){return A.cA(new Error())},
uw(a,b,c){var s,r
for(s=0;s<3;++s){r=a[s]
if(r.b===b)return r}throw A.f(A.ih(b,"name","No enum value with that name"))},
fE(a){if(typeof a=="number"||A.G(a)||a==null)return J.bn(a)
if(typeof a=="string")return JSON.stringify(a)
return A.r1(a)},
qt(a,b){A.bz(a,"error",t.K)
A.bz(b,"stackTrace",t.l)
A.ux(a,b)},
fo(a){return new A.fn(a)},
aP(a,b){return new A.b9(!1,null,b,a)},
ih(a,b,c){return new A.b9(!0,a,b,c)},
c9(a,b,c){return a},
r4(a,b){return new A.cn(null,null,!0,a,b,"Value not in range")},
ah(a,b,c,d,e){return new A.cn(b,c,!0,a,d,"Invalid value")},
vk(a,b,c,d){if(a<b||a>c)throw A.f(A.ah(a,b,c,d,null))
return a},
ay(a,b,c){if(0>a||a>c)throw A.f(A.ah(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.ah(b,a,c,"end",null))
return b}return c},
ai(a,b){if(a<0)throw A.f(A.ah(a,0,null,b,null))
return a},
j1(a,b,c,d){return new A.fQ(b,!0,a,d,"Index out of range")},
aG(a){return new A.eD(a)},
rh(a){return new A.ht(a)},
bt(a){return new A.cp(a)},
a7(a){return new A.fy(a)},
dp(a,b,c){return new A.W(a,b,c)},
uL(a,b,c){var s,r
if(A.pT(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.j($.b1,a)
try{A.wY(a,s)}finally{if(0>=$.b1.length)return A.a($.b1,-1)
$.b1.pop()}r=A.po(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
pd(a,b,c){var s,r
if(A.pT(a))return b+"..."+c
s=new A.bj(b)
B.a.j($.b1,a)
try{r=s
r.a=A.po(r.a,a,", ")}finally{if(0>=$.b1.length)return A.a($.b1,-1)
$.b1.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
wY(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.u(l.gn())
B.a.j(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.a.j(b,A.u(p))
return}r=A.u(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.j(b,"...")
return}}q=A.u(p)
r=A.u(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.j(b,m)
B.a.j(b,q)
B.a.j(b,r)},
qT(a,b,c,d,e){return new A.cG(a,b.i("@<0>").H(c).H(d).H(e).i("cG<1,2,3,4>"))},
h4(a,b,c,d,e,f){var s
if(B.f===c)return A.rc(J.a9(a),J.a9(b),$.dU())
if(B.f===d){s=J.a9(a)
b=J.a9(b)
c=J.a9(c)
return A.eA(A.ao(A.ao(A.ao($.dU(),s),b),c))}if(B.f===e){s=J.a9(a)
b=J.a9(b)
c=J.a9(c)
d=J.a9(d)
return A.eA(A.ao(A.ao(A.ao(A.ao($.dU(),s),b),c),d))}if(B.f===f){s=J.a9(a)
b=J.a9(b)
c=J.a9(c)
d=J.a9(d)
e=J.a9(e)
return A.eA(A.ao(A.ao(A.ao(A.ao(A.ao($.dU(),s),b),c),d),e))}s=J.a9(a)
b=J.a9(b)
c=J.a9(c)
d=J.a9(d)
e=J.a9(e)
f=J.a9(f)
f=A.eA(A.ao(A.ao(A.ao(A.ao(A.ao(A.ao($.dU(),s),b),c),d),e),f))
return f},
v7(a){var s,r,q=$.dU()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.j)(a),++r)q=A.ao(q,J.a9(a[r]))
return A.eA(q)},
v8(a){var s,r,q,p,o
for(s=a.gp(a),r=0,q=0;s.l();){p=J.a9(s.gn())
o=((p^p>>>16)>>>0)*569420461>>>0
o=((o^o>>>15)>>>0)*3545902487>>>0
r=r+((o^o>>>15)>>>0)&1073741823;++q}return A.rc(r,q,0)},
vp(a){return new A.ar(a)},
rJ(a,b){return 65536+((a&1023)<<10)+(b&1023)},
bp:function bp(a){this.a=a},
hE:function hE(){},
a0:function a0(){},
fn:function fn(a){this.a=a},
bS:function bS(){},
b9:function b9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cn:function cn(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
fQ:function fQ(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
eD:function eD(a){this.a=a},
ht:function ht(a){this.a=a},
cp:function cp(a){this.a=a},
fy:function fy(a){this.a=a},
h5:function h5(){},
ey:function ey(){},
hG:function hG(a){this.a=a},
W:function W(a,b,c){this.a=a
this.b=b
this.c=c},
i:function i(){},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
ab:function ab(){},
m:function m(){},
hZ:function hZ(){},
ar:function ar(a){this.a=a},
cU:function cU(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bj:function bj(a){this.a=a},
yc(){return v.G},
uO(a){return a},
u9(a){return a},
vt(a){return a},
h2:function h2(a){this.a=a},
wo(a,b,c){t.gY.a(a)
if(A.w(c)>=1)return a.$1(b)
return a.$0()},
ov(a,b){var s=new A.E($.I,b.i("E<0>")),r=new A.bX(s,b.i("bX<0>"))
a.then(A.dR(new A.ow(r,b),1),A.dR(new A.ox(r),1))
return s},
ow:function ow(a,b){this.a=a
this.b=b},
ox:function ox(a){this.a=a},
cs:function cs(a,b){this.a=a
this.b=b},
qs(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=b.length,f=g!==0
if(f){if(0>=g)return A.a(b,0)
s=b[0]*2}else s=a.length
r=A.qq(a,0,s,2,null,!0)
q=A.b([],t.X)
if(r!=null){g=r.e
g===$&&A.h()
p=r.d
p===$&&A.h()
p=g===p
g=p}else g=!0
if(g)return q
if(f)r=A.ul(a,b,r,2)
g=a.length
if(g>160){o=a[0]
n=a[1]
for(m=n,l=o,k=2;k<s;k+=2){if(!(k<g))return A.a(a,k)
j=a[k]
p=k+1
if(!(p<g))return A.a(a,p)
i=a[p]
if(j<l)l=j
if(i<m)m=i
if(j>o)o=j
if(i>n)n=i}h=Math.max(o-l,n-m)
h=h!==0?1/h:0}else{l=0
m=0
h=5e-324}A.fA(r,q,2,l,m,h,-2147483648)
return q},
fA(a,b,c,d,e,f,g){var s,r,q,p,o
if(a==null)return
s=g===-2147483648
if(s&&f!==5e-324)A.uo(a,d,e,f)
r=f!==5e-324
q=a
for(;;){p=a.d
p===$&&A.h()
o=a.e
o===$&&A.h()
if(!(p!==o))break
A:{if(r?A.ur(a,d,e,f):A.uq(a)){B.a.j(b,B.b.a1(p.a,c))
B.a.j(b,B.b.a1(a.a,c))
B.a.j(b,B.b.a1(o.a,c))
A.fC(a)
p=o.e
p===$&&A.h()
q=p
a=q
break A}if(o===q){if(s)A.fA(A.cH(o,null),b,c,d,e,f,1)
else if(g===1){s=A.cH(o,null)
s.toString
A.fA(A.uk(s,b,c),b,c,d,e,f,2)}else if(g===2)A.uv(o,b,c,d,e,f)
break}a=o}}},
uv(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=-2147483648,j=a
do{s=j.e
s===$&&A.h()
s=s.e
s===$&&A.h()
r=j.a
q=j.b
p=j.c
o=s
for(;;){s=j.d
s===$&&A.h()
if(!(o!==s))break
n=o.a
m=!1
if(r!==n)if(j.e.a!==n)if(s.a!==n)if(!A.up(j,o)){s=!1
if(A.fB(j,o))if(A.fB(o,j))if(A.us(j,o)){s=j.d
n=o.d
n===$&&A.h()
s=A.af(s,j,n)!==0||A.af(j,n,o)!==0}if(!s)if(q===o.b&&p===o.c)if(A.af(j.d,j,j.e)>0){s=o.d
s===$&&A.h()
n=o.e
n===$&&A.h()
n=A.af(s,o,n)>0
s=n}else s=m
else s=m
else s=!0}else s=m
else s=m
else s=m
else s=m
if(s){l=A.qr(j,o)
s=A.cH(j,j.e)
s.toString
r=l.e
r===$&&A.h()
r=A.cH(l,r)
r.toString
A.fA(s,b,c,d,e,f,k)
A.fA(r,b,c,d,e,f,k)
return}s=o.e
s===$&&A.h()
o=s}j=j.e}while(j!==a)},
us(a,b){var s,r,q,p,o=(a.b+b.b)/2,n=(a.c+b.c)/2,m=a,l=!1
do{s=m.c
r=m.e
r===$&&A.h()
q=r.c
if(s>n!==q>n){p=m.b
p=o<(r.b-p)*(n-s)/(q-s)+p
s=p}else s=!1
if(s)l=!l
if(r!==a){m=r
continue}else break}while(!0)
return l},
up(a,b){var s,r,q,p=a.a,o=b.a,n=a
do{s=n.a
if(s!==p){r=n.e
r===$&&A.h()
q=r.a
s=q!==p&&s!==o&&q!==o&&A.qp(n,r,a,b)}else s=!1
if(s)return!0
s=n.e
s===$&&A.h()
if(s!==a){n=s
continue}else break}while(!0)
return!1},
qp(a,b,c,d){var s,r,q,p,o=a.b,n=c.b
if(!(o===n&&a.c===c.c&&b.b===d.b&&b.c===d.c))o=o===d.b&&a.c===d.c&&n===b.b&&c.c===b.c
else o=!0
if(o)return!0
o=A.af(a,b,c)
if(o>0)s=1
else s=o<0?-1:0
o=A.af(a,b,d)
if(o>0)r=1
else r=o<0?-1:0
o=A.af(c,d,a)
if(o>0)q=1
else q=o<0?-1:0
o=A.af(c,d,b)
if(o>0)p=1
else p=o<0?-1:0
if(s!==r&&q!==p)return!0
if(s===0&&A.ir(a,c,b))return!0
if(r===0&&A.ir(a,d,b))return!0
if(q===0&&A.ir(c,a,d))return!0
if(p===0&&A.ir(c,b,d))return!0
return!1},
ir(a,b,c){var s=b.b,r=a.b,q=c.b,p=!1
if(s<=Math.max(r,q))if(s>=Math.min(r,q)){s=b.c
r=a.c
q=c.c
s=s<=Math.max(r,q)&&s>=Math.min(r,q)}else s=p
else s=p
return s},
uk(a,b,c){var s,r,q,p=a
do{s=p.d
s===$&&A.h()
r=p.e
r===$&&A.h()
q=r.e
q===$&&A.h()
if(!(s.b===q.b&&s.c===q.c)&&A.qp(s,p,r,q)&&A.fB(s,q)&&A.fB(q,s)){B.a.j(b,B.b.a1(s.a,c))
B.a.j(b,B.b.a1(p.a,c))
B.a.j(b,B.b.a1(q.a,c))
A.fC(p)
A.fC(p.e)
p=q
a=p}s=p.e
s===$&&A.h()
if(s!==a){p=s
continue}else break}while(!0)
return A.cH(s,null)},
uq(a){var s,r,q,p,o,n,m,l,k,j=a.d
j===$&&A.h()
s=a.e
s===$&&A.h()
if(A.af(j,a,s)>=0)return!1
r=s.e
r===$&&A.h()
for(q=j.b,p=j.c,o=a.b,n=a.c,m=s.b,s=s.c,l=r;l!==j;l=r){if(A.e2(q,p,o,n,m,s,l.b,l.c)){r=l.d
r===$&&A.h()
k=l.e
k===$&&A.h()
k=A.af(r,l,k)>=0
r=k}else r=!1
if(r)return!1
r=l.e
r===$&&A.h()}return!0},
ur(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.d
b===$&&A.h()
s=a.e
s===$&&A.h()
if(A.af(b,a,s)>=0)return!1
r=b.b
q=a.b
if(r<q){p=s.b
o=r<p?r:p}else{p=s.b
o=q<p?q:p}b=b.c
n=a.c
if(b<n){s=s.c
m=b<s?b:s}else{s=s.c
m=n<s?n:s}if(r>q)l=r>p?r:p
else l=q>p?q:p
if(b>n)k=b>s?b:s
else k=n>s?n:s
j=A.p8(o,m,a0,a1,a2)
i=A.p8(l,k,a0,a1,a2)
h=a.w
g=a.x
f=a.d
e=a.e
for(;;){if(!(h!=null&&h.f>=j&&g!=null&&g.f<=i))break
d=!1
if(h!==f)if(h!==e)if(A.e2(r,b,q,n,p,s,h.b,h.c)){d=h.d
d===$&&A.h()
c=h.e
c===$&&A.h()
c=A.af(d,h,c)>=0
d=c}if(d)return!1
h=h.w
d=!1
if(g!==f)if(g!==e)if(A.e2(r,b,q,n,p,s,g.b,g.c)){d=g.d
d===$&&A.h()
c=g.e
c===$&&A.h()
c=A.af(d,g,c)>=0
d=c}if(d)return!1
g=g.x}for(;;){if(!(h!=null&&h.f>=j))break
d=!1
if(h!==f)if(h!==e)if(A.e2(r,b,q,n,p,s,h.b,h.c)){d=h.d
d===$&&A.h()
c=h.e
c===$&&A.h()
c=A.af(d,h,c)>=0
d=c}if(d)return!1
h=h.w}for(;;){if(!(g!=null&&g.f<=i))break
d=!1
if(g!==f)if(g!==e)if(A.e2(r,b,q,n,p,s,g.b,g.c)){d=g.d
d===$&&A.h()
c=g.e
c===$&&A.h()
c=A.af(d,g,c)>=0
d=c}if(d)return!1
g=g.x}return!0},
p8(a,b,c,d,e){var s=B.c.N(32767*(a-c)*e),r=B.c.N(32767*(b-d)*e)
s=(s|s<<8)&16711935
s=(s|s<<4)&252645135
s=(s|s<<2)&858993459
r=(r|r<<8)&16711935
r=(r|r<<4)&252645135
r=(r|r<<2)&858993459
return((s|s<<1)&1431655765|((r|r<<1)&1431655765)<<1)>>>0},
uo(a,b,c,d){var s,r=a
do{if(r.f===5e-324)r.f=A.p8(r.b,r.c,b,c,d)
s=r.d
s===$&&A.h()
r.w=s
s=r.e
s===$&&A.h()
r.x=s
if(s!==a){r=s
continue}else break}while(!0)
s.w=s.w.x=null
A.uu(s)},
uu(a){var s,r,q,p,o,n,m,l,k,j,i,h=1
do{for(s=a,a=null,r=0,q=null;s!=null;s=p){++r
for(p=s,o=0,n=0;n<h;++n){++o
p=p.x
if(p==null)break}m=h
for(;;){if(o<=0)l=m>0&&p!=null
else l=!0
if(!l)break
if(o===0){k=p.x;--m
j=p
p=k}else if(m===0||p==null){i=s.x;--o
j=s
s=i}else if(s.f<=p.f){i=s.x;--o
j=s
s=i}else{k=p.x;--m
j=p
p=k}if(q!=null)q.x=j
else a=j
j.w=q
q=j}}q.x=null
h*=2}while(r>1)
return a},
ul(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b([],t.eB),e=b.length
for(s=a.length,r=e-1,q=0;q<e;q=l){p=b.length
if(!(q<p))return A.a(b,q)
o=b[q]
if(q<r){n=q+1
if(!(n<p))return A.a(b,n)
m=b[n]*d}else m=s
l=q+1
k=A.qq(a,o*d,m,d,l,!1)
p=k==null
if(p)o=null
else{o=k.e
o===$&&A.h()}if(k==o)if(!p)k.r=!0
k.toString
B.a.j(f,A.un(k))}B.a.aF(f,new A.iq())
for(r=f.length,j=0;j<f.length;f.length===r||(0,A.j)(f),++j,c=p){i=f[j]
h=A.um(i,c)
if(h!=null){g=A.qr(h,i)
p=h.e
p===$&&A.h()
A.cH(h,p)
p=g.e
p===$&&A.h()
A.cH(g,p)}p=c.e
p===$&&A.h()
p=A.cH(c,p)
p.toString}return c},
cH(a,b){var s,r,q,p,o,n,m,l
if(b==null)b=a
s=a
do{r=s.d
r===$&&A.h()
q=r.y
p=s.y
o=s.e
o===$&&A.h()
n=o.y
m=!1
if(!s.r){l=s.b
if(!(l===o.b&&s.c===o.c))l=r.b===l&&r.c===s.c
else l=!0
if(l)m=!0
else if(q!=null||q!==0||n!=null||n!==0||q==n||q!=p)m=A.af(r,s,o)===0}if(m){A.fC(s)
s=s.d
r=s.e
r===$&&A.h()
if(s===r){b=s
break}b=s}else s=o}while(m||s!==b)
return b},
af(a,b,c){var s=b.c,r=b.b
return(s-a.c)*(c.b-r)-(r-a.b)*(c.c-s)},
qr(a,b){var s,r=A.ps(a.a,a.b,a.c),q=A.ps(b.a,b.b,b.c),p=a.e
p===$&&A.h()
s=b.d
s===$&&A.h()
r.y=a.y
q.y=b.y
a.e=b
b.d=a
r.e=p
q.e=p.d=r
s.e=r.d=q
q.d=s
return q},
um(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.b,g=a.c,f=b,e=-17976931348623157e292,d=null
do{s=f.c
if(g<=s){r=f.e
r===$&&A.h()
r=g>=r.c}else r=!1
if(r){r=f.b
q=f.e
q===$&&A.h()
p=q.b
o=q.c
n=r+(g-s)*(p-r)/(o-s)
if(n<=h&&n>e){if(n===h){if(g===s)return f
if(g===o)return q}if(r<p)d=f
else d=q
e=n}}s=f.e
s===$&&A.h()
if(s!==b){f=s
continue}else break}while(!0)
if(d==null)return null
if(h===e)return d
m=d.b
l=d.c
s=g<l
k=d
f=k
j=17976931348623157e292
do{r=f.b
q=!1
if(h>=r)if(r>=m){q=s?h:e
p=s?e:h
p=A.e2(q,g,m,l,p,g,r,f.c)
q=p}if(q){i=Math.abs(g-f.c)/(h-r)
q=!1
if(A.fB(f,a))if(!(i<j))if(i===j){p=k.b
if(!(r>p))if(r===p){r=k.d
r===$&&A.h()
p=f.d
p===$&&A.h()
if(A.af(r,k,p)<0){r=f.e
r===$&&A.h()
q=k.e
q===$&&A.h()
q=A.af(r,k,q)<0
r=q}else r=q}else r=q
else r=!0}else r=q
else r=!0
else r=q
if(r){j=i
k=f}}r=f.e
r===$&&A.h()
if(r!==d){f=r
continue}else break}while(!0)
return k},
fB(a,b){var s,r=a.d
r===$&&A.h()
s=a.e
s===$&&A.h()
if(A.af(r,a,s)<0)r=A.af(a,b,s)>=0&&A.af(a,r,b)>=0
else r=A.af(a,b,r)<0||A.af(a,s,b)<0
return r},
e2(a,b,c,d,e,f,g,h){var s,r,q=e-g,p=b-h,o=a-g,n=f-h
if(q*p-o*n>=0){s=d-h
r=c-g
q=o*s-r*p>=0&&r*n-q*s>=0}else q=!1
return q},
un(a){var s,r,q=a,p=q
do{s=p.b
r=q.b
if(!(s<r))s=s===r&&p.c<q.c
else s=!0
if(s)q=p
s=p.e
s===$&&A.h()
if(s!==a){p=s
continue}else break}while(!0)
return q},
qq(a,b,c,d,e,f){var s,r,q,p,o=null
if(f===A.ut(a,b,c,d)>0)for(s=a.length,r=b;r<c;r+=d){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<s))return A.a(a,p)
o=A.qo(r,q,a[p],o)
o.y=e}else for(r=c-d,s=a.length;r>=b;r-=d){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<s))return A.a(a,p)
o=A.qo(r,q,a[p],o)
o.y=e}if(o!=null){s=o.e
s===$&&A.h()
s=o.b===s.b&&o.c===s.c}else s=!1
if(s){A.fC(o)
s=o.e
s===$&&A.h()
s.y=e
o=s}return o},
fC(a){var s,r=a.e
r===$&&A.h()
s=a.d
s===$&&A.h()
r.d=s
a.d.e=r
r=a.w
if(r!=null)r.x=a.x
s=a.x
if(s!=null)s.w=r},
qo(a,b,c,d){var s,r=A.ps(a,b,c)
if(d==null){r.d=r
r.e=r}else{s=d.e
s===$&&A.h()
r.e=s
r.d=d
d.e=d.e.d=r}return r},
ut(a,b,c,d){var s,r,q,p,o,n,m,l,k=c-d
for(s=a.length,r=b,q=0;r<c;p=r+d,k=r,r=p){if(!(k>=0&&k<s))return A.a(a,k)
o=a[k]
if(!(r>=0&&r<s))return A.a(a,r)
n=a[r]
m=r+1
if(!(m<s))return A.a(a,m)
m=a[m]
l=k+1
if(!(l<s))return A.a(a,l)
q+=(o-n)*(m+a[l])}return q},
ps(a,b,c){return new A.c0(a,b,c)},
iq:function iq(){},
c0:function c0(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=5e-324
_.r=!1
_.y=_.x=_.w=null},
vw(a){var s
t.o.a(a)
s=J.n(a)
return s.h(a,1)<-32767.5||s.h(a,1)>32766.5},
tf(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=t.n,h=A.b([],i),g=A.b([],i),f=new A.o_(d,g)
for(i=a.length,s=b;s<c;++s){r=s*2
if(!(r<i))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<i))return A.a(a,p)
o=a[p]
if(s>b){p=r-2
if(!(p>=0&&p<i))return A.a(a,p)
n=a[p];--r
if(!(r>=0&&r<i))return A.a(a,r)
m=a[r]
B.a.a2(g)
f.$2(n,q)
f.$2(m,o)
B.a.bp(g)
for(r=g.length,p=q-n,l=o-m,k=0;k<g.length;g.length===r||(0,A.j)(g),++k){j=g[k]
B.a.j(h,n+p*j)
B.a.j(h,m+l*j)}}B.a.j(h,q)
B.a.j(h,o)}return new Float64Array(A.N(h))},
hh:function hh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o_:function o_(a,b){this.a=a
this.b=b},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
l3:function l3(){},
qE(a,b){return new A.fO(a,b)},
eu:function eu(a,b){this.a=a
this.b=b},
fO:function fO(a,b){this.a=a
this.b=b},
fs:function fs(a){this.a=!1
this.b=a},
df:function df(){},
q1(a,b){var s=0,r=A.a5(t.H)
var $async$q1=A.a6(function(c,d){if(c===1)return A.a2(d,r)
for(;;)switch(s){case 0:return A.a3(null,r)}})
return A.a4($async$q1,r)},
pQ(a){var s=0,r=A.a5(t.H)
var $async$pQ=A.a6(function(b,c){if(b===1)return A.a2(c,r)
for(;;)switch(s){case 0:return A.a3(null,r)}})
return A.a4($async$pQ,r)},
oe(a){var s=0,r=A.a5(t.p),q,p,o,n
var $async$oe=A.a6(function(b,c){if(b===1)return A.a2(c,r)
for(;;)switch(s){case 0:p=v.G
o=A.aH(A.aH(A.aH(new p.Blob(A.b([a],t.aA))).stream()).pipeThrough(A.aH(new p.DecompressionStream("gzip"))))
n=A
s=3
return A.C(A.ov(A.aH(A.aH(new p.Response(o)).arrayBuffer()),t.eb),$async$oe)
case 3:q=n.pk(c,0,null)
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$oe,r)},
i7(a,b,c){var s=0,r=A.a5(t.K),q,p,o
var $async$i7=A.a6(function(d,e){if(d===1)return A.a2(e,r)
for(;;)switch(s){case 0:if(!$.tU()){q=a
s=1
break}p=v.G
o=A
s=3
return A.C(A.ov(A.aH(p.createImageBitmap(A.aH(new p.ImageData(A.xt(a),b,c)))),t.m),$async$i7)
case 3:q=new o.ek(e)
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$i7,r)},
xt(a){var s,r,q,p,o,n=a.length,m=new Uint8ClampedArray(n)
for(s=0;s<n;s+=4){r=s+3
if(!(r<n))return A.a(a,r)
q=a[r]
if(q===0)continue
p=B.b.a1(a[s]*255,q)
if(!(s<n))return A.a(m,s)
m[s]=p
p=s+1
if(!(p<n))return A.a(a,p)
o=B.b.a1(a[p]*255,q)
if(!(p<n))return A.a(m,p)
m[p]=o
o=s+2
if(!(o<n))return A.a(a,o)
p=B.b.a1(a[o]*255,q)
if(!(o<n))return A.a(m,o)
m[o]=p
if(!(r<n))return A.a(m,r)
m[r]=q}return m},
h1:function h1(){},
jE:function jE(a){this.a=a},
jF:function jF(a,b){this.a=a
this.b=b},
jG:function jG(a){this.a=a},
iw:function iw(a){this.a=a},
pD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=new A.bj(""),d=[null]
for(s=J.B(a),r=t.e7,q=t.f,p=t.bW,o=t.p,n=t.kI,m=t.hM,l=t.pk;s.l();){k=s.gn()
if(k==null){e.a+="n"
d.push(f)
continue}j=A.G(k)
i=j?k:f
if(j){e.a+="b"
d.push(i)
continue}j=typeof k=="string"
i=j?k:f
if(j){e.a+="s"
d.push(i)
continue}j=A.by(k)
i=j?k:f
if(j){e.a+="i"
d.push(i)
continue}j=typeof k=="number"
i=j?k:f
if(j){e.a+="d"
d.push(i)
continue}j=l.b(k)
i=j?k:f
if(j){e.a+="F"
d.push(A.i2(i,i,b))
continue}j=m.b(k)
i=j?k:f
if(j){e.a+="S"
d.push(A.i2(i,i,b))
continue}j=n.b(k)
i=j?k:f
if(j){e.a+="D"
d.push(A.i2(i,i,b))
continue}j=o.b(k)
i=j?k:f
if(j){e.a+="U"
d.push(A.i2(i,i,b))
continue}j=p.b(k)
i=j?k:f
if(j){e.a+="I"
d.push(A.i2(i,i,b))
continue}j=k instanceof A.ek
i=j?k:f
if(j){e.a+="o"
j=i.a
d.push(j)
B.a.j(b,j)
continue}j=q.b(k)
i=j?k:f
if(j){e.a+="m"
j=[]
for(h=i.ga7(),h=h.gp(h);h.l();){g=h.gn()
B.a.v(j,[g.a,g.b])}d.push(A.pD(j,b))
continue}j=r.b(k)
i=j?k:f
if(j){e.a+="l"
d.push(A.pD(i,b))
continue}throw A.f(A.aP("A "+J.q9(k).q(0)+" cannot be sent to a worker",f))}s=e.a
B.a.m(d,0,s.charCodeAt(0)==0?s:s)
return d},
i2(a,b,c){var s
if(a.byteOffset===0&&a.byteLength===J.u1(J.q8(a))&&a.byteLength>0){s=t.eb.a(J.q8(a))
if(!B.a.aj(c,new A.mv(s)))B.a.j(c,s)}return b},
pz(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(0<0||0>=a.length)return A.a(a,0)
s=a[0]
s.toString
A.Q(s)
r=s.length
q=A.ag(r,null,!0,t.O)
for(p=t.dM,o=t.da,n=t.ho,m=t.g_,l=t.nZ,k=t.bi,j=0;j<r;j=i){i=j+1
if(!(i>=0&&i<a.length))return A.a(a,i)
h=a[i]
g=s[j]
A:{if("n"===g){f=null
break A}if("b"===g){h.toString
A.lU(h)
f=h
break A}if("s"===g){h.toString
A.Q(h)
f=h
break A}if("i"===g){h.toString
h=A.w(A.cz(h))
f=h
break A}if("d"===g){h.toString
A.cz(h)
f=h
break A}if("F"===g){h.toString
k.a(h)
f=h
break A}if("S"===g){h.toString
l.a(h)
f=h
break A}if("D"===g){h.toString
m.a(h)
f=h
break A}if("U"===g){h.toString
n.a(h)
f=h
break A}if("I"===g){h.toString
o.a(h)
f=h
break A}if("o"===g){h.toString
f=new A.ek(A.aH(h))
break A}if("m"===g){h.toString
f=A.x2(A.pz(p.a(h)))
break A}h.toString
f=A.pz(p.a(h))
break A}B.a.m(q,j,f)}return q},
x2(a){var s,r,q,p,o=t.O
o=A.A(o,o)
for(s=0;r=a.length,s<r;s+=2){q=a[s]
p=s+1
if(!(p<r))return A.a(a,p)
o.m(0,q,a[p])}return o},
ek:function ek(a){this.a=a},
mv:function mv(a){this.a=a},
fl(a,b,c){return A.yR(a,t.dq.a(b),c)},
yR(b2,b3,b4){var s=0,r=A.a5(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$fl=A.a6(function(b5,b6){if(b5===1){o.push(b6)
s=p}for(;;)A:switch(s){case 0:a9=new A.c3(A.bz(b4,"stream",t.K),t.b6)
p=3
f=t.C,e=t.W,d=t.p,c=t.kI,b=t.e5
case 6:s=8
return A.C(a9.l(),$async$fl)
case 8:if(!b6){s=7
break}m=a9.gn()
a=m
a.toString
l=e.a(a)
a=J.S(l,2)
a.toString
k=A.w(a)
a=J.S(l,3)
a.toString
j=A.w(a)
a=J.S(l,1)
a.toString
d.a(a)
a0=J.l(J.S(l,4),1)
a1=J.S(l,5)
a1.toString
A.w(a1)
a2=J.S(l,6)
a2.toString
A.aj(a2)
a3=J.S(l,7)
a3.toString
A.w(a3)
a4=J.S(l,8)
a4.toString
A.aj(a4)
a5=J.S(l,9)
a5.toString
A.aj(a5)
a6=J.S(l,10)
a6.toString
c.a(a6)
a7=J.S(l,11)
a7.toString
c.a(a7)
i=A.b([],b)
h=12
for(;;){a8=h
if(typeof a8!=="number"){q=a8.aO()
n=[1]
s=4
break A}if(!(a8<16))break
J.fm(i,f.a(J.S(l,h)))
a8=h
if(typeof a8!=="number"){q=a8.af()
n=[1]
s=4
break A}h=a8+1}g=A.yQ(a,k,j,a0,new A.k6(a1,a2,a3,a4,a5,a6,a7),i)
a=J.S(l,0)
a0=k
if(typeof a0!=="number"){q=a0.af()
n=[1]
s=4
break}a1=j
if(typeof a1!=="number"){q=a1.af()
n=[1]
s=4
break}b0=b3
b1=a
s=9
return A.C(A.i7(g,a0+2,a1+2),$async$fl)
case 9:b0.$1([b1,b6])
s=6
break
case 7:n.push(5)
s=4
break
case 3:n=[2]
case 4:p=2
s=10
return A.C(a9.aB(),$async$fl)
case 10:s=n.pop()
break
case 5:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$fl,r)},
yQ(c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=new A.oC(c3),b6=c1+4,b7=c2+4,b8=b6*b7,b9=new Float32Array(b8)
for(s=0;s<c2;++s)for(r=(s+2)*b6,q=s*c1,p=0;p<c1;++p)B.o.m(b9,r+p+2,b5.$2(c0,(q+p)*4))
r=c5.length
if(0>=r)return A.a(c5,0)
o=c5[0]
if(1>=r)return A.a(c5,1)
n=c5[1]
if(2>=r)return A.a(c5,2)
m=c5[2]
if(3>=r)return A.a(c5,3)
l=c5[3]
for(r=b6-2,q=n!=null,k=b7-2,j=o!=null,p=2;p<r;++p){for(i=1;i>=0;--i){if(j)h=b5.$2(o,(i*c1+p-2)*4)
else{h=(i+1)*b6+p
if(!(h>=0&&h<b8))return A.a(b9,h)
h=b9[h]
g=(i+2)*b6+p
if(!(g>=0&&g<b8))return A.a(b9,g)
g=2*h-b9[g]
h=g}B.o.m(b9,i*b6+p,h)}for(i=0;i<2;++i){s=k+i
if(q)h=b5.$2(n,(i*c1+p-2)*4)
else{h=(s-1)*b6+p
if(!(h>=0&&h<b8))return A.a(b9,h)
h=b9[h]
g=(s-2)*b6+p
if(!(g>=0&&g<b8))return A.a(b9,g)
g=2*h-b9[g]
h=g}B.o.m(b9,s*b6+p,h)}}for(q=l!=null,j=m!=null,s=0;s<b7;++s){f=s>=2&&s<k
for(h=s*b6,g=(s-2)*2,i=1;i>=0;--i){e=h+i
if(f&&j)d=b5.$2(m,(g+i)*4)
else{d=e+1
if(!(d>=0&&d<b8))return A.a(b9,d)
d=b9[d]
c=e+2
if(!(c>=0&&c<b8))return A.a(b9,c)
c=2*d-b9[c]
d=c}B.o.m(b9,e,d)}for(i=0;i<2;++i){e=h+(r+i)
if(f&&q)d=b5.$2(l,(g+i)*4)
else{d=e-1
if(!(d>=0&&d<b8))return A.a(b9,d)
d=b9[d]
c=e-2
if(!(c>=0&&c<b8))return A.a(b9,c)
c=2*d-b9[c]
d=c}B.o.m(b9,e,d)}}b=c1+2
r=c2+2
q=b*r*4
a=new Uint8Array(q)
a0=c4.c
if(a0<2)a1=0.4
else a1=a0<4.5?0.35:0.3
a2=c1/Math.pow(2,(a0<15?(a0-15)*a1:0)+3+25.2562-a0)
a3=new A.oD()
a4=new Float64Array(4)
for(k=2*b6,j=c4.d,h=c4.e-j,s=0;s<r;++s){a5=Math.cos((j+h*((s-0.5)/c2))*3.141592653589793/180)
for(g=s*b6,e=s*b,p=0;p<b;++p){a6=g+p
if(!(a6>=0&&a6<b8))return A.a(b9,a6)
a7=b9[a6]
d=a6+1
if(!(d<b8))return A.a(b9,d)
a8=b9[d]
d=a6+2
if(!(d<b8))return A.a(b9,d)
a9=b9[d]
d=a6+b6
if(!(d>=0&&d<b8))return A.a(b9,d)
b0=b9[d]
d+=2
if(!(d<b8))return A.a(b9,d)
b1=b9[d]
a6+=k
if(!(a6>=0&&a6<b8))return A.a(b9,a6)
b2=b9[a6]
d=a6+1
if(!(d<b8))return A.a(b9,d)
b7=b9[d]
a6+=2
if(!(a6<b8))return A.a(b9,a6)
b3=b9[a6]
a6=a3.$1((a9+2*b1+b3-(a7+2*b0+b2))*a2)
if(typeof a6!=="number")return a6.eB()
d=a3.$1((b2+2*b7+b3-(a7+2*a8+a9))*a2)
if(typeof d!=="number")return d.eB()
c4.eJ(a6/a5,d/a5,a4)
b4=(e+p)*4
for(i=0;i<4;++i){d=b4+i
c=B.c.M(B.c.G(a4[i],0,1)*255)
if(!(d>=0&&d<q))return A.a(a,d)
a[d]=c}}}return a},
r9(a,b){var s
if(a!==0)s=Math.atan2(b,-a)
else s=1.5707963267948966*(b>0?1:-1)
return s},
oC:function oC(a){this.a=a},
oD:function oD(){},
k6:function k6(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
r7(a,b,c){var s=a.a,r=a.b,q=a.c,p=a.d
return new A.al(s+(b.a-s)*c,r+(b.b-r)*c,q+(b.c-q)*c,p+(b.d-p)*c)},
r5(a,b,c,d){var s,r,q=new A.jX(),p=new A.jY(),o=(a+16)/116,n=q.$1(o),m=q.$1(o+b/500)
if(typeof m!=="number")return A.ac(m)
s=0.96422*m
q=q.$1(o-c/200)
if(typeof q!=="number")return A.ac(q)
r=0.82521*q
return new A.al(p.$1(3.1338561*s-1.6168667*n-0.4906146*r),p.$1(-0.9787684*s+1.9161415*n+0.033454*r),p.$1(0.0719453*s-0.2289914*n+1.4052427*r),d)},
aV(a){if(a instanceof A.al)return a
if(typeof a!="string")return null
return $.vn.bk(a,new A.k4(a))},
vm(a){var s,r,q,p,o,n,m,l,k,j,i=null,h=B.d.bl(a).toLowerCase()
if(B.d.ah(h,"#")){s=B.d.ao(h,1)
r=s.length
if(r===3||r===4)s=new A.aT(A.b(s.split(""),t.s),t.gL.a(new A.k0()),t.gQ).bK(0)
q=A.vh(s,16)
if(q==null)return i
r=s.length
if(r===6)return new A.al((B.b.I(q,16)&255)/255,(B.b.I(q,8)&255)/255,(q&255)/255,1)
if(r===8)return new A.al((B.b.I(q,24)&255)/255,(B.b.I(q,16)&255)/255,(B.b.I(q,8)&255)/255,(q&255)/255)
return i}p=B.d.aW(h,"(")
if(p>0&&B.d.cB(h,")")){r=B.d.cU(B.d.a4(h,p+1,h.length-1),A.hb("[,/\\s]+"))
o=A.F(r)
n=o.i("aZ<1>")
m=A.Y(new A.aZ(r,o.i("v(1)").a(new A.k1()),n),n.i("i.E"))
r=new A.k2(m)
o=m.length
if(o<3)return i
l=o>3?r.$2(3,1):1
k=B.d.a4(h,0,p)
if(k==="rgb"||k==="rgba")return new A.al(r.$2(0,255),r.$2(1,255),r.$2(2,255),l)
if(k==="hsl"||k==="hsla"){if(0>=m.length)return A.a(m,0)
o=m[0]
o=A.M(A.pZ(o,"deg",""))
return A.r6(B.c.P(o==null?0:o,360)/360,r.$2(1,100),r.$2(2,100),l)}return i}j=B.cC.h(0,h)
if(j==null)return i
return new A.al((j>>>16&255)/255,(j>>>8&255)/255,(j&255)/255,(j>>>24&255)/255)},
r6(a,b,c,d){var s=c<0.5?c*(1+b):c+b-c*b,r=new A.k3(2*c-s,s)
return new A.al(r.$1(a+0.3333333333333333),r.$1(a),r.$1(a-0.3333333333333333),d)},
al:function al(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k_:function k_(){},
jZ:function jZ(){},
jX:function jX(){},
jY:function jY(){},
k4:function k4(a){this.a=a},
k0:function k0(){},
k1:function k1(){},
k2:function k2(a){this.a=a},
k3:function k3(a,b){this.a=a
this.b=b},
D(a){var s
if(typeof a=="number")s=a
else if(typeof a=="string")s=A.M(a)
else if(A.G(a))s=a?1:0
else s=null
return s},
aA(a){if(a==null)return""
if(typeof a=="number"&&a===B.c.L(a))return B.b.q(B.c.N(a))
return J.bn(a)},
q0(a){var s,r,q,p
if(a==null)return"null"
if(A.G(a))return"boolean"
if(typeof a=="number")return"number"
if(typeof a=="string")return"string"
if(a instanceof A.al)return"color"
if(a instanceof A.br)return"formatted"
if(t.j.b(a)){for(s=J.R(a),r=s.gp(a),q=null;r.l();){p=A.q0(r.gn())
if(q==null)q=p
else if(q!==p){q="value"
break}}r=q==null?"value":q
return"array<"+r+", "+s.gk(a)+">"}return"object"},
ty(a){var s,r=!1
if(a!=null){s=J.at(a)
if(!s.C(a,!1))if(!s.C(a,0))if(!s.C(a,""))r=!(typeof a=="number"&&isNaN(a))}return r},
ta(a,b){var s=new A.mF(a,b)
$.pv.m(0,a,s)
return s},
as(a){return new A.nZ(a)},
tj(a){var s
if(t.j.b(a)){s=J.n(a)
s=s.gK(a)&&B.eN.u(0,s.gt(a))}else s=!1
return s},
t(a){var s
if(t.f.b(a))return a.J("stops")||a.J("property")?A.pA(a):A.as(a)
if(t.j.b(a)&&A.tj(a)){s=J.R(a)
return A.xM(A.Q(s.gt(a)),s.W(a,1))}return A.as(a)},
tc(a){var s
if(typeof a=="string"&&B.d.u(a,"{"))return A.t4(a)
s=A.t(a)
if(t.f.b(a)&&a.h(0,"property")==null)return new A.nX(s,A.A(t.N,t.u))
return new A.nY(s)},
t4(a){var s,r,q,p,o,n,m,l,k=A.b([],t.G)
for(s=A.hb("\\{([^}]*)\\}").cs(0,a),s=new A.eH(s.a,s.b,s.c),r=t.s,q=t.lu,p=0;s.l();){o=s.d
n=(o==null?q.a(o):o).b
m=n.index
if(m>p)B.a.j(k,B.d.a4(a,p,m))
if(1>=n.length)return A.a(n,1)
l=n[1]
l.toString
B.a.j(k,A.b([l],r))
p=m+n[0].length}if(p<a.length)B.a.j(k,B.d.ao(a,p))
return new A.mz(k)},
xL(a){return A.i4(new A.mM().$1(a))},
i4(a){return new A.mO(A.tc(a))},
mJ(a){if(a==null)return new A.mK()
return new A.mL(A.ma(a))},
ma(a){var s,r,q,p,o,n,m,l,k,j=t.j
if(!j.b(a)||J.db(a))return A.as(!J.l(a,!1))
s=J.R(a)
r=s.gt(a)
q=s.W(a,1)
p=new A.mk()
s=J.n(q)
if(s.gK(q))if(typeof s.gt(q)=="string"){o=q.length
n=!0
if(o>=2){if(1>=o)return A.a(q,1)
if(j.b(q[1])){o=J.at(r)
o=o.C(r,"in")||o.C(r,"!in")}else o=n}else o=n
n=o}else n=!1
else n=!1
if("all"===r){j=A.b([],t.V)
for(s=q.length,m=0;m<q.length;q.length===s||(0,A.j)(q),++m)j.push(A.ma(q[m]))
return new A.mb(j)}if("any"===r){j=A.b([],t.V)
for(s=q.length,m=0;m<q.length;q.length===s||(0,A.j)(q),++m)j.push(A.ma(q[m]))
return new A.mc(j)}if("none"===r){j=A.b([],t.V)
for(s=q.length,m=0;m<q.length;q.length===s||(0,A.j)(q),++m)j.push(A.ma(q[m]))
return new A.md(j)}if("!has"===r)return new A.me(s.gt(q))
if("!in"===r){l=s.gt(q)
return new A.mf(J.qc(s.W(q,1)),p,l)}o=!1
if("in"===r)if(n){o=q.length
if(o===2){if(1>=o)return A.a(q,1)
j=!j.b(q[1])}else j=!0}else j=o
else j=o
if(j){l=s.gt(q)
return new A.mg(J.qc(s.W(q,1)),p,l)}j="=="===r
if((j||"!="===r||"<"===r||"<="===r||">"===r||">="===r)&&n){l=s.gt(q)
if(1>=q.length)return A.a(q,1)
k=q[1]
A:{if(j){j=new A.mh(p,l,k)
break A}if("!="===r){j=new A.mi(p,l,k)
break A}j=new A.mj(r,p,l,k)
break A}return j}return A.t(a)},
pS(a,b,c,d,e,f,g){if(b.length===0)return A.as(null)
return new A.oj(a,b,c,e,d,f,g)},
wm(a,b){var s,r,q,p,o,n,m=new A.m_()
for(s=0,r=1,q=0;q<24;++q){p=(s+r)/2
o=a.length
if(0>=o)return A.a(a,0)
n=a[0]
if(2>=o)return A.a(a,2)
n=m.$3(p,n,a[2])
if(typeof n!=="number")return n.aO()
if(n<b)s=p
else r=p}o=a.length
if(1>=o)return A.a(a,1)
n=a[1]
if(3>=o)return A.a(a,3)
return m.$3((s+r)/2,n,a[3])},
pA(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=a0.h(0,"property"),f=a0.h(0,"type"),e=a0.h(0,"default"),d=a0.h(0,"stops"),c=typeof g=="string",b=c?new A.mn(g):new A.mo(),a=J.at(f)
if(a.C(f,"identity")||!t.j.b(d)||J.db(d))return new A.mp(b,e)
if(c&&J.q7(d,new A.mq()))return A.ws(a0,d)
s=[]
r=[]
for(q=J.B(d),p=t.j,o=t.f;q.l();){n=q.gn()
if(p.b(n)){m=J.n(n)
m=m.gk(n)<2||o.b(m.gt(n))}else m=!0
if(m)return A.as(e)
m=J.n(n)
s.push(m.h(n,0))
r.push(m.h(n,1))}if(a.C(f,"categorical")){c=t.O
l=A.ph(c,c)
A.uX(l,s,r)
return new A.mr(l,b,e)}k=B.a.a5(r,new A.ms())
q=A.b([],t.n)
for(p=s.length,j=0;j<s.length;s.length===p||(0,A.j)(s),++j){i=s[j]
if(typeof i=="number")o=i
else if(typeof i=="string")o=A.M(i)
else if(A.G(i))o=i?1:0
else o=null
q.push(o==null?0:o)}p=A.b([],t.V)
for(o=r.length,j=0;j<r.length;r.length===o||(0,A.j)(r),++j)p.push(A.as(r[j]))
if(!a.C(f,"interval"))a=!k&&!a.C(f,"exponential")
else a=!0
if(a)return new A.mt(b,e,r,q)
a=A.D(a0.h(0,"base"))
if(a==null)a=1
h=A.pS(b,q,p,a,null,!1,A.dM(a0.h(0,"colorSpace")))
if(!c)return h
return new A.mu(g,h,e)},
ws(a,b){var s,r,q,p,o,n,m,l,k,j,i="colorSpace",h=t.W,g=A.A(t.i,h)
for(h=J.bB(b,h),s=h.$ti,h=new A.a8(h,h.gk(0),s.i("a8<y.E>")),r=t.f,s=s.i("y.E");h.l();){q=h.d
if(q==null)q=s.a(q)
p=J.R(q)
o=p.gt(q)
o.toString
r.a(o)
n=o.h(0,"zoom")
if(typeof n=="number")m=n
else{if(typeof n=="string")n=A.M(n)
else if(A.G(n))n=n?1:0
else n=null
m=n}if(m==null)m=0
n=g.h(0,m)
if(n==null){n=[]
g.m(0,m,n)}o=o.h(0,"value")
B.a.j(n,[o,p.gk(q)>1?p.h(q,1):null])}h=g.$ti.i("aJ<1>")
l=A.Y(new A.aJ(g,h),h.i("i.E"))
B.a.bp(l)
if(J.l(a.h(0,"type"),"interval")){h=A.b([],t.V)
for(s=l.length,r=t.O,k=0;k<l.length;l.length===s||(0,A.j)(l),++k){j=l[k]
q=A.ph(r,r)
q.v(0,a)
q.m(0,"stops",g.h(0,j))
h.push(A.pA(q))}return new A.m5(l,h)}h=A.b([],t.V)
for(s=l.length,r=t.O,k=0;k<l.length;l.length===s||(0,A.j)(l),++k){j=l[k]
h.push(A.pA(A.ji(["type",a.h(0,"type"),"property",a.h(0,"property"),"default",a.h(0,"default"),"colorSpace",a.h(0,i),"stops",g.h(0,j)],r,r)))}s=A.D(a.h(0,"base"))
if(s==null)s=1
return A.pS(new A.m6(),l,h,s,null,!1,A.dM(a.h(0,i)))},
z:function z(a,b){var _=this
_.a=0
_.b=a
_.c=""
_.e=b
_.w=_.f=null},
mF:function mF(a,b){this.a=a
this.b=b},
nZ:function nZ(a){this.a=a},
nX:function nX(a,b){this.a=a
this.b=b},
nY:function nY(a){this.a=a},
mz:function mz(a){this.a=a},
mM:function mM(){},
mN:function mN(){},
mO:function mO(a){this.a=a},
mK:function mK(){},
mL:function mL(a){this.a=a},
mk:function mk(){},
mb:function mb(a){this.a=a},
mc:function mc(a){this.a=a},
md:function md(a){this.a=a},
me:function me(a){this.a=a},
mf:function mf(a,b,c){this.a=a
this.b=b
this.c=c},
mg:function mg(a,b,c){this.a=a
this.b=b
this.c=c},
mh:function mh(a,b,c){this.a=a
this.b=b
this.c=c},
mi:function mi(a,b,c){this.a=a
this.b=b
this.c=c},
mj:function mj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oj:function oj(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
m_:function m_(){},
mn:function mn(a){this.a=a},
mo:function mo(){},
mp:function mp(a,b){this.a=a
this.b=b},
mq:function mq(){},
mr:function mr(a,b,c){this.a=a
this.b=b
this.c=c},
ms:function ms(){},
mm:function mm(){},
mt:function mt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mu:function mu(a,b,c){this.a=a
this.b=b
this.c=c},
m5:function m5(a,b){this.a=a
this.b=b},
m6:function m6(){},
t6(a){var s=t.J
return A.bu(A.pj(new A.ar(a),s.i("c(i.E)").a(new A.mD()),s.i("i.E"),t.S),0,null)},
pP(a,b,c){var s,r
if(typeof b=="number"&&typeof c=="number")s=B.c.a6(b,c)
else if(typeof b=="string"&&typeof c=="string")s=B.d.a6(b,c)
else return!1
A:{if("<"===a){r=s<0
break A}if("<="===a){r=s<=0
break A}if(">"===a){r=s>0
break A}r=s>=0
break A}return r},
xM(d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=null,d2=new A.mS(d6),d3=new A.mR(d6),d4=new A.nV(d2)
if("literal"===d5){s=J.n(d6)
return A.as(s.gB(d6)?d1:s.gt(d6))}if("get"===d5){s=J.n(d6)
r=s.gB(d6)?d1:s.gt(d6)
if(d6.length>1){q=d2.$1(0)
return new A.mT(d2.$1(1),q)}if(typeof r=="string")return new A.mU(r)
return new A.mV(d2.$1(0))}if("has"===d5){s=J.n(d6)
r=s.gB(d6)?d1:s.gt(d6)
if(d6.length>1){q=d2.$1(0)
return new A.n5(d2.$1(1),q)}return new A.ng(r)}if("!has"===d5){s=J.n(d6)
return new A.nr(s.gB(d6)?d1:s.gt(d6))}if("properties"===d5)return new A.nC()
if("id"===d5)return new A.nN()
if("accumulated"===d5)return new A.nR()
if("feature-state"===d5){s=J.n(d6)
r=s.gB(d6)?d1:s.gt(d6)
if(typeof r=="string")return new A.nS(r)
return new A.nT(d2.$1(0))}if("$transition"===d5){p=d2.$1(0)
o=d2.$1(1)
s=t.O
n=A.D(A.pc(d6,2,s))
if(n==null)n=0
m=A.D(A.pc(d6,3,s))
if(m==null)m=0
l=A.D(A.pc(d6,4,s))
return new A.mW(m,n,l==null?0:l,o,p)}if("$images"===d5)return new A.mX(d3.$0())
if("semiliteral"===d5){s=J.n(d6)
k=s.gB(d6)?d1:s.gt(d6)
if(!t.j.b(k))return A.as(k)
s=A.b([],t.V)
for(j=J.B(k);j.l();)s.push(A.t(j.gn()))
return new A.mY(s)}if("let"===d5){i=A.A(t.N,t.u)
for(s=J.n(d6),h=0;g=h+2,g<d6.length;h=g){if(!(h>=0&&h<d6.length))return A.a(d6,h)
j=A.u(d6[h])
f=h+1
if(!(f>=0&&f<d6.length))return A.a(d6,f)
i.m(0,j,A.t(d6[f]))}B.a.j($.fi,i)
try{s=s.gB(d6)?A.as(d1):A.t(s.gD(d6))
return s}finally{if(0>=$.fi.length)return A.a($.fi,-1)
$.fi.pop()}}if("var"===d5){for(s=A.F($.fi).i("aN<1>"),j=new A.aN($.fi,s),j=new A.a8(j,j.gk(0),s.i("a8<X.E>")),f=J.n(d6),s=s.i("X.E");j.l();){e=j.d
if(e==null)e=s.a(e)
d=e.h(0,f.gB(d6)?"":A.u(f.gt(d6)))
if(d!=null)return d}return A.as(d1)}if("heatmap-density"===d5||"line-progress"===d5)return new A.mZ()
if("image"===d5)return d2.$1(0)
if("is-supported-script"===d5)return A.as(!0)
if("resolved-locale"===d5)return new A.n_(d2.$1(0))
if("within"===d5){s=J.n(d6)
c=A.qW(s.gB(d6)?d1:s.gt(d6))
if(c==null)return A.as(!1)
s=[d5]
B.a.v(s,d6)
return A.ta("$geometry:"+B.v.aC(s,d1),new A.n0(c))}if("distance"===d5){s=J.n(d6)
c=A.qW(s.gB(d6)?d1:s.gt(d6))
if(c==null)return A.as(d1)
s=[d5]
B.a.v(s,d6)
return A.ta("$geometry:"+B.v.aC(s,d1),new A.n1(c))}if("typeof"===d5)return new A.n2(d2.$1(0))
if("to-rgba"===d5)return new A.n3(d2.$1(0))
if("slice"===d5){b=d2.$1(0)
p=d2.$1(1)
return new A.n4(b,p,d6.length>2?d2.$1(2):d1)}if("index-of"===d5){a=d2.$1(0)
a0=d2.$1(1)
return new A.n6(a0,a,d6.length>2?d2.$1(2):d1)}if("sin"===d5)return d4.$1(A.yB())
if("cos"===d5)return d4.$1(A.yz())
if("tan"===d5)return d4.$1(A.yD())
if("asin"===d5)return d4.$1(A.yx())
if("acos"===d5)return d4.$1(A.yw())
if("atan"===d5)return d4.$1(A.yy())
if("zoom"===d5)return new A.n7()
if("geometry-type"===d5)return new A.n8()
if("!"===d5)return new A.n9(d2.$1(0))
a1="=="===d5
a2=d1
a3=d1
a4=!1
a5=d1
a6=!1
a7=d1
a8=!1
s=!0
if(!a1){a9="!="===d5
b0=!a9
if(b0){a2="<"===d5
a4=!a2
if(a4){a3="<="===d5
a6=!a3
if(a6){a5=">"===d5
a8=!a5
if(a8){a7=">="===d5
s=a7}}}}}else{a9=d1
b0=!1}if(s&&d6.length>2)return new A.na(d2.$1(0),d2.$1(1),d2.$1(2),d5)
if("collator"===d5){s=J.n(d6)
if(s.gK(d6)&&t.f.b(s.gt(d6))){s=s.gt(d6)
s.toString
t.f.a(s)
b1=s}else b1=B.X
return new A.nb(A.t(b1.h(0,"case-sensitive")),A.t(b1.h(0,"diacritic-sensitive")),A.t(b1.h(0,"locale")))}if(a1)return new A.nc(d2.$1(0),d2.$1(1))
if(a9)return new A.nd(d2.$1(0),d2.$1(1))
s=!0
if(!(b0?a2:"<"===d5))if(!(a4?a3:"<="===d5))if(!(a6?a5:">"===d5))s=a8?a7:">="===d5
if(s)return new A.ne(d5,d2.$1(0),d2.$1(1))
if("all"===d5)return new A.nf(d3.$0())
if("any"===d5)return new A.nh(d3.$0())
if("none"===d5)return new A.ni(d3.$0())
if("case"===d5)return new A.nj(d3.$0())
if("match"===d5){b=d2.$1(0)
b2=A.A(t.O,t.u)
for(s=t.j,h=1;j=h+1,j<d6.length;h+=2){if(!(j>=0&&j<d6.length))return A.a(d6,j)
b3=A.t(d6[j])
if(!(h>=0&&h<d6.length))return A.a(d6,h)
b4=d6[h]
j=J.B(s.b(b4)?b4:[b4])
while(j.l())b2.m(0,j.gn(),b3)}if(h<d6.length){if(!(h>=0&&h<d6.length))return A.a(d6,h)
b5=A.t(d6[h])}else b5=A.as(d1)
return new A.nk(b2,b,b5)}if("coalesce"===d5)return new A.nl(d3.$0())
if("step"===d5){b=d2.$1(0)
b6=d2.$1(1)
b7=A.b([],t.n)
b8=A.b([],t.V)
for(h=2;s=h+1,s<d6.length;h+=2){if(!(h>=0&&h<d6.length))return A.a(d6,h)
j=d6[h]
if(!(typeof j=="number"))if(typeof j=="string")j=A.M(j)
else if(A.G(j))j=j?1:0
else j=d1
B.a.j(b7,j==null?0:j)
if(!(s>=0&&s<d6.length))return A.a(d6,s)
B.a.j(b8,A.t(d6[s]))}return new A.nm(b,b6,b7,b8)}if("interpolate"===d5||"interpolate-hcl"===d5||"interpolate-lab"===d5){s=J.n(d6)
if(s.gK(d6)&&t.j.b(s.gt(d6))){s=s.gt(d6)
s.toString
t.j.a(s)
b9=s}else b9=B.ap
s=t.n
b7=A.b([],s)
b8=A.b([],t.V)
for(h=2;j=h+1,j<d6.length;h+=2){if(!(h>=0&&h<d6.length))return A.a(d6,h)
f=d6[h]
if(!(typeof f=="number"))if(typeof f=="string")f=A.M(f)
else if(A.G(f))f=f?1:0
else f=d1
B.a.j(b7,f==null?0:f)
if(!(j>=0&&j<d6.length))return A.a(d6,j)
B.a.j(b8,A.t(d6[j]))}j=d2.$1(1)
A:{if("interpolate-hcl"===d5){f="hcl"
break A}if("interpolate-lab"===d5){f="lab"
break A}f=d1
break A}e=J.R(b9)
if(J.l(e.gt(b9),"exponential")&&e.gk(b9)>1){c0=A.D(e.h(b9,1))
if(c0==null)c0=1}else c0=1
c1=J.l(e.gt(b9),"geometric")
if(J.l(e.gt(b9),"cubic-bezier")&&e.gk(b9)>4){s=A.b([],s)
for(h=1;h<5;++h){c2=e.h(b9,h)
if(!(typeof c2=="number"))if(typeof c2=="string")c2=A.M(c2)
else if(A.G(c2))c2=c2?1:0
else c2=d1
s.push(c2==null?0:c2)}}else s=d1
return A.pS(j,b7,b8,c0,s,c1,f)}if("to-string"===d5)return new A.nn(d2.$1(0))
if("number-format"===d5){c3=d2.$1(0)
if(d6.length>1){if(1<0||1>=d6.length)return A.a(d6,1)
s=t.f.b(d6[1])}else s=!1
if(s){if(1<0||1>=d6.length)return A.a(d6,1)
b1=t.f.a(d6[1])}else b1=B.X
return new A.no(c3,A.t(b1.h(0,"min-fraction-digits")),A.t(b1.h(0,"max-fraction-digits")))}if("split"===d5)return new A.np(d2.$1(0),d2.$1(1))
if("join"===d5)return new A.nq(d2.$1(0),d2.$1(1))
if("hsl"===d5||"hsla"===d5)return new A.ns(d3.$0())
if("to-number"===d5)return new A.nt(d3.$0())
if("number"===d5||"string"===d5||"boolean"===d5||"object"===d5)return new A.nu(d3.$0(),d5)
if("to-boolean"===d5)return new A.nv(d2.$1(0))
if("to-color"===d5)return new A.nw(d3.$0())
if("array"===d5){s=J.n(d6)
if(d6.length>1&&typeof s.gt(d6)=="string"){j=s.gt(d6)
j.toString
A.Q(j)
c4=j}else c4=d1
if(d6.length>2){if(1<0||1>=d6.length)return A.a(d6,1)
j=A.D(d6[1])
c5=j==null?d1:B.c.N(j)}else c5=d1
return new A.nx(s.gB(d6)?A.as(d1):A.t(s.gD(d6)),c5,c4)}if("format"===d5){c6=A.b([],t.hc)
for(s=d6.length,j=t.j,f=t.f,e=t.N,c0=t.u,c7=0;c7<d6.length;d6.length===s||(0,A.j)(d6),++c7){c3=d6[c7]
if(f.b(c3)){c1=c6.length
if(c1===0)continue
if(0>=c1)return A.a(c6,-1)
c8=c6.pop()
c1=A.A(e,c0)
for(c2=c3.ga7(),c2=c2.gp(c2);c2.l();){c9=c2.gn()
q=c9.a
k=c9.b
c1.m(0,A.u(q),A.t(k))}B.a.j(c6,new A.J(c8.a,c1,c8.c))}else{c1=A.t(c3)
if(j.b(c3)){c2=J.n(c3)
c2=c2.gK(c3)&&J.l(c2.gt(c3),"image")}else c2=!1
B.a.j(c6,new A.J(c1,B.cB,c2))}}return new A.ny(c6)}if("concat"===d5){s=A.b([],t.V)
for(j=d6.length,f=t.f,c7=0;c7<d6.length;d6.length===j||(0,A.j)(d6),++c7){c3=d6[c7]
if(!f.b(c3))s.push(A.t(c3))}return new A.nz(s)}if("upcase"===d5)return new A.nA(d2.$1(0))
if("downcase"===d5)return new A.nB(d2.$1(0))
if("+"===d5||"*"===d5||"min"===d5||"max"===d5)return new A.nD(d5,d3.$0())
if("-"===d5||"/"===d5||"%"===d5||"^"===d5){c3=d2.$1(0)
if(d6.length===1)return d4.$1(new A.nE())
return new A.nF(c3,d2.$1(1),d5)}if("round"===d5)return d4.$1(new A.nG())
if("floor"===d5)return d4.$1(new A.nH())
if("ceil"===d5)return d4.$1(new A.nI())
if("abs"===d5)return d4.$1(new A.nJ())
if("sqrt"===d5)return d4.$1(A.yC())
if("ln"===d5)return d4.$1(A.yA())
if("log10"===d5)return d4.$1(new A.nK())
if("log2"===d5)return d4.$1(new A.nL())
if("e"===d5)return A.as(2.718281828459045)
if("pi"===d5)return A.as(3.141592653589793)
if("ln2"===d5)return A.as(0.6931471805599453)
if("length"===d5)return new A.nM(d2.$1(0))
if("in"===d5){a=d2.$1(0)
return new A.nO(d2.$1(1),a)}if("at"===d5){d0=d2.$1(0)
return new A.nP(d2.$1(1),d0)}if("rgb"===d5||"rgba"===d5)return new A.nQ(d3.$0())
return A.as(d1)},
wE(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!isFinite(a)){if(isNaN(a))s="NaN"
else s=a<0?"-\u221e":"\u221e"
return s}s=Math.abs(a)
r=B.c.q(s)
q=B.d.aW(r,".")
p=!B.d.u(r,"e")&&r.length-q-1<=c?r:B.c.iQ(s,Math.min(c,20))
if(B.d.u(p,".")){s=B.d.aW(p,".")
o=new A.e(B.d.a4(p,0,s),B.d.ao(p,s+1))}else o=new A.e(p,"")
n=o.a
m=o.b
for(;;){s=m.length
if(!(s>b&&B.d.cB(m,"0")))break
m=B.d.a4(m,0,s-1)}m=B.d.iA(m,b,"0")
l=new A.bj("")
for(s=n.length,k=0,j="";k<s;++k){if(k>0&&B.b.P(s-k,3)===0)j=l.a=j+","
j+=n[k]
l.a=j}p=m.length===0?l.q(0):l.q(0)+"."+m
return a<0&&B.d.u(p,A.hb("[1-9]"))?"-"+p:p},
ww(a){var s,r
if(a<=0)return 0
if(a>=1)return 1
s=a*a
r=s*a
return 4*(a<0.5?r:3*(a-s)+r-0.75)},
rG(a,b,c){var s,r,q,p,o,n
if(typeof a=="number"&&typeof b=="number")return a+(b-a)*c
s=t.j
if(s.b(a)&&s.b(b)&&J.T(a)===J.T(b)){s=[]
for(r=J.n(a),q=J.n(b),p=0;p<r.gk(a);++p)s.push(A.rG(r.h(a,p),q.h(b,p),c))
return s}o=A.aV(a)
n=A.aV(b)
if(o!=null&&n!=null)return A.r7(o,n,c)
return c<1?a:b},
rI(a){var s,r,q,p,o
if(t.j.b(a)){s=J.n(a)
s=(s.gk(a)===3||s.gk(a)===4)&&s.a5(a,new A.m3())}else s=!1
if(s){s=A.b([],t.n)
for(r=J.B(a);r.l();)s.push(A.aj(r.gn()))
if(A.aY(s,0,A.bz(3,"count",t.S),t.i).aj(0,new A.m4()))return null
r=s.length
q=r>3?s[3]:1
if(q<0||q>1)return null
if(0>=r)return A.a(s,0)
p=s[0]
if(1>=r)return A.a(s,1)
o=s[1]
if(2>=r)return A.a(s,2)
return new A.al(p/255,o/255,s[2]/255,q)}return A.aV(a)},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
mD:function mD(){},
mS:function mS(a){this.a=a},
mR:function mR(a){this.a=a},
nV:function nV(a){this.a=a},
nW:function nW(a,b){this.a=a
this.b=b},
mT:function mT(a,b){this.a=a
this.b=b},
mU:function mU(a){this.a=a},
mV:function mV(a){this.a=a},
n5:function n5(a,b){this.a=a
this.b=b},
ng:function ng(a){this.a=a},
nr:function nr(a){this.a=a},
nC:function nC(){},
nN:function nN(){},
nR:function nR(){},
nS:function nS(a){this.a=a},
nT:function nT(a){this.a=a},
mW:function mW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mX:function mX(a){this.a=a},
mQ:function mQ(){},
mY:function mY(a){this.a=a},
mZ:function mZ(){},
n_:function n_(a){this.a=a},
n0:function n0(a){this.a=a},
n1:function n1(a){this.a=a},
n2:function n2(a){this.a=a},
n3:function n3(a){this.a=a},
n4:function n4(a,b,c){this.a=a
this.b=b
this.c=c},
nU:function nU(a){this.a=a},
n6:function n6(a,b,c){this.a=a
this.b=b
this.c=c},
n7:function n7(){},
n8:function n8(){},
n9:function n9(a){this.a=a},
na:function na(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nb:function nb(a,b,c){this.a=a
this.b=b
this.c=c},
nc:function nc(a,b){this.a=a
this.b=b},
nd:function nd(a,b){this.a=a
this.b=b},
ne:function ne(a,b,c){this.a=a
this.b=b
this.c=c},
nf:function nf(a){this.a=a},
nh:function nh(a){this.a=a},
ni:function ni(a){this.a=a},
nj:function nj(a){this.a=a},
nk:function nk(a,b,c){this.a=a
this.b=b
this.c=c},
nl:function nl(a){this.a=a},
nm:function nm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nn:function nn(a){this.a=a},
no:function no(a,b,c){this.a=a
this.b=b
this.c=c},
np:function np(a,b){this.a=a
this.b=b},
nq:function nq(a,b){this.a=a
this.b=b},
ns:function ns(a){this.a=a},
nt:function nt(a){this.a=a},
nu:function nu(a,b){this.a=a
this.b=b},
nv:function nv(a){this.a=a},
nw:function nw(a){this.a=a},
nx:function nx(a,b,c){this.a=a
this.b=b
this.c=c},
mP:function mP(a){this.a=a},
ny:function ny(a){this.a=a},
nz:function nz(a){this.a=a},
nA:function nA(a){this.a=a},
nB:function nB(a){this.a=a},
nD:function nD(a,b){this.a=a
this.b=b},
nE:function nE(){},
nF:function nF(a,b,c){this.a=a
this.b=b
this.c=c},
nG:function nG(){},
nH:function nH(){},
nI:function nI(){},
nJ:function nJ(){},
nK:function nK(){},
nL:function nL(){},
nM:function nM(a){this.a=a},
nO:function nO(a,b){this.a=a
this.b=b},
nP:function nP(a,b){this.a=a
this.b=b},
nQ:function nQ(a){this.a=a},
m3:function m3(){},
m4:function m4(){},
yo(a){var s,r,q,p,o,n,m,l,k
if(!(a instanceof A.br))return new A.e(A.ia(J.bn(a==null?"":a)),null)
s=a.a
if(B.a.a5(s,new A.on()))return new A.e(A.ia(a.q(0)),null)
for(r=0,q="";p=s.length,r<p;++r){o=s[r].b
if(r===0)o=B.d.iR(o)
if(r===s.length-1)o=B.d.iS(o)
q=q+A.P(57344)+A.P(57600+r)
if(!(r<s.length))return A.a(s,r)
q=s[r].a==null?q+o:q+A.P(57599)}n=[]
for(m=0;m<s.length;s.length===p||(0,A.j)(s),++m){l=s[m]
k=l.e
k=k==null?null:(B.c.M(B.c.G(k.d,0,1)*255)<<24|B.c.M(B.c.G(k.a,0,1)*255)<<16|B.c.M(B.c.G(k.b,0,1)*255)<<8|B.c.M(B.c.G(k.c,0,1)*255))>>>0
n.push([l.c,l.d,k,l.f,l.a])}return new A.e(q.charCodeAt(0)==0?q:q,n)},
ou(a){var s,r,q,p
if(!B.d.u(a,A.P(57344)))return a
s=new A.bj("")
r=A.Y(new A.ar(a),t.J.i("i.E"))
for(q=0;q<r.length;++q){p=r[q]
if(p===57344){++q
continue}if(p===57599)continue
p=A.P(p)
s.a+=p}p=s.a
return p.charCodeAt(0)==0?p:p},
ia(a){var s,r,q,p
if(!B.d.u(a,"\n"))return B.d.bl(a)
s=A.b([],t.s)
for(r=a.split("\n"),q=r.length,p=0;p<q;++p)s.push(B.d.bl(r[p]))
return B.a.a5(s,new A.p2())?"":B.a.ab(s,"\n")},
bH:function bH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
br:function br(a){this.a=a},
iC:function iC(){},
on:function on(){},
p2:function p2(){},
qW(a){var s=A.b([],t.n),r=A.b([],t.b),q=A.b([],t.ot),p=new A.h7(s,r,q)
p.ce(a)
return s.length===0&&r.length===0&&q.length===0?null:p},
jJ(a){var s,r,q,p=t.n,o=A.b([],p),n=t.j
if(n.b(a))for(s=J.B(a);s.l();){r=s.gn()
if(n.b(r)){q=J.n(r)
q=q.gk(r)>=2&&typeof q.h(r,0)=="number"&&typeof q.h(r,1)=="number"}else q=!1
if(q){q=J.n(r)
B.a.v(o,A.b([A.aj(q.h(r,0)),A.aj(q.h(r,1))],p))}}return o},
va(a,b,c,d,e,f,g,h){var s=new A.jI(),r=s.$6(e,f,g,h,a,b),q=s.$6(e,f,g,h,c,d),p=s.$6(a,b,c,d,e,f),o=s.$6(a,b,c,d,g,h)
return r*q<0&&p*o<0},
qV(a,b,c){var s,r,q,p,o,n,m,l,k
for(s=J.n(c),r=s.gk(c)-2,q=!1,p=0;p<s.gk(c);o=p+2,r=p,p=o){n=s.h(c,p)
m=s.h(c,p+1)
l=s.h(c,r)
k=s.h(c,r+1)
if(m>b!==k>b&&a<(l-n)*(b-m)/(k-m)+n)q=!q}return q},
v9(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=J.n(a)
if(e.gk(a)<2||J.T(b)<2)return 1/0
s=e.gk(a)<4?1:e.gk(a)-2
r=J.n(b)
q=r.gk(b)<4?1:r.gk(b)-2
for(p=1/0,o=0;o<s;o+=2){n=e.h(a,o)*c
m=e.h(a,o+1)
l=e.gk(a)<4?n:e.h(a,o+2)*c
k=e.gk(a)<4?m:e.h(a,o+3)
for(j=0;j<q;j+=2){i=r.h(b,j)*c
h=r.h(b,j+1)
g=r.gk(b)<4?i:r.h(b,j+2)*c
f=A.vb(n,m,l,k,i,h,g,r.gk(b)<4?h:r.h(b,j+3))
if(f<p)p=f}}return p},
vb(a,b,c,d,e,f,g,h){var s=new A.jK(),r=s.$6(e,f,g,h,a,b),q=s.$6(e,f,g,h,c,d),p=s.$6(a,b,c,d,e,f),o=s.$6(a,b,c,d,g,h)
if(!(r>0&&q<0))s=r<0&&q>0
else s=!0
if(s)if(!(p>0&&o<0))s=p<0&&o>0
else s=!0
else s=!1
if(s)return 0
return Math.min(Math.min(A.h8(a,b,e,f,g,h),A.h8(c,d,e,f,g,h)),Math.min(A.h8(e,f,a,b,c,d),A.h8(g,h,a,b,c,d)))},
h8(a,b,c,d,e,f){var s=e-c,r=f-d,q=s*s+r*r,p=q===0?0:B.c.G(((a-c)*s+(b-d)*r)/q,0,1),o=a-c-s*p,n=b-d-r*p
return Math.sqrt(o*o+n*n)},
h7:function h7(a,b,c){this.a=a
this.b=b
this.c=c},
jM:function jM(){},
jI:function jI(){},
jL:function jL(a,b){this.a=a
this.b=b},
jK:function jK(){},
uj(a){var s,r,q,p,o=a.h(0,"encoding")
A:{if("terrarium"===o){s=B.ba
break A}if("custom"===o){s=A.D(a.h(0,"redFactor"))
if(s==null)s=1
r=A.D(a.h(0,"greenFactor"))
if(r==null)r=1
q=A.D(a.h(0,"blueFactor"))
if(q==null)q=1
p=A.D(a.h(0,"baseShift"))
s=new A.e1(s,r,q,p==null?0:p)
break A}s=B.b9
break A}return s},
bs:function bs(){},
fP:function fP(){},
hr:function hr(){},
h6:function h6(){},
fN:function fN(){},
e1:function e1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fw:function fw(){},
hk:function hk(){},
kc:function kc(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=-1
_.as=null},
kf:function kf(a,b){this.a=a
this.b=b},
ke:function ke(a,b){this.a=a
this.b=b},
kd:function kd(a,b,c){this.a=a
this.b=b
this.c=c},
uz(a){var s,r,q,p,o=t.f.b(a)?a:B.aQ,n=new A.z(B.e,B.e),m=o.h(0,"position"),l=A.t(m==null?A.b([1.15,210,30],t.g2):m).$1(n)
m=o.h(0,"intensity")
m=A.D(A.t(m==null?0.5:m).$1(n))
if(m==null)m=0.5
s=o.h(0,"color")
A.aV(A.t(s==null?"#ffffff":s).$1(n))
if(t.j.b(l)&&J.T(l)===3){s=A.b([],t.n)
for(r=J.B(l);r.l();){q=r.gn()
if(typeof q=="number")p=q
else if(typeof q=="string")p=A.M(q)
else if(A.G(q))p=q?1:0
else p=null
s.push(p==null?0:p)}}J.l(o.h(0,"anchor"),"map")
return new A.iv(m)},
is:function is(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
iv:function iv(a){this.a=a},
fG:function fG(){},
vA(a){var s
A:{s=!0
if("symbol"===a||"heatmap"===a||"circle"===a||"line"===a)break A
if("fill"===a||"fill-extrusion"===a)break A
s=!1
break A}return s},
kX:function kX(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
l2:function l2(a){this.a=a},
l0:function l0(a,b){this.a=a
this.b=b},
kZ:function kZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l_:function l_(){},
kY:function kY(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
l1:function l1(a,b){this.a=a
this.b=b},
qj(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){return new A.bC(i,q,a,b,c,d,e,g,o,n,h,l,j,k,m,p,f,r)},
qQ(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2){return new A.dw(r,d,f,j,l,b,n,m)},
uI(a,b,c){var s,r,q,p,o=a==null?B.cv:a,n=t.n,m=A.b([],n)
if(t.j.b(o)){s=J.n(o)
s=s.gk(o)>4&&J.l(s.h(o,0),"interpolate")&&A.om(s.h(o,1),B.ap)&&A.om(s.h(o,2),B.aO)}else s=!1
if(s)for(s=J.n(o),r=3;r+1<s.gk(o);r+=2){q=s.h(o,r)
if(!(typeof q=="number"))if(typeof q=="string"){p=A.M(q)
q=p}else{if(A.G(q))p=q?1:0
else p=null
q=p}if(q!=null)B.a.j(m,B.c.G(q,0,1))}if(m.length<2){B.a.a2(m)
n=A.b([],n)
for(r=0;r<=8;++r)n.push(r/8)
B.a.v(m,n)}A.t(o)
return new A.j_()},
rb(a){var s=A.vv(t.f.b(a)?a.h(0,"type"):null)
return s==null||s.length===0||B.a.a5(s,new A.kh())?B.eR:new A.hg(s)},
kg(a){var s
A:{if("mercator"===a){s=0
break A}if("vertical-perspective"===a){s=1
break A}s=null
break A}return s},
vv(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=J.at(a)
if(d.C(a,"globe"))return B.cd
s=A.kg(a)
if(s!=null)return A.b([new A.e(0,s)],t.I)
r=t.j
q=r.b(a)
p=!1
if(q)if(d.gk(a)>=3)if("interpolate"===d.h(a,0)){o=d.h(a,2)
if(r.b(o)){t.W.a(o)
n=J.n(o)
if(n.gk(o)===1)p="zoom"===n.h(o,0)}}if(p){m=d.W(a,3)
l=A.b([],t.I)
for(k=0;d=k+1,r=m.length,d<r;k+=2){if(!(k<r))return A.a(m,k)
j=m[k]
i=A.kg(m[d])
if(typeof j!="number"||i==null)return e
B.a.j(l,new A.e(j,i))}return l}p=!1
if(q)if(d.gk(a)>=3)if("step"===d.h(a,0)){h=d.h(a,1)
if(r.b(h)){t.W.a(h)
r=J.n(h)
if(r.gk(h)===1)r="zoom"===r.h(h,0)
else r=p}else r=p}else r=p
else r=p
else r=p
if(r){g=d.h(a,2)
m=d.W(a,3)
f=A.kg(g)
if(f==null)return e
l=A.b([new A.e(-1/0,f)],t.I)
for(k=0;d=k+1,r=m.length,d<r;k+=2){if(!(k<r))return A.a(m,k)
j=m[k]
i=A.kg(m[d])
if(typeof j!="number"||i==null)return e
B.a.j(l,new A.e(j-1e-9,B.a.gD(l).b))
B.a.j(l,new A.e(j,i))}return l}return e},
y2(a){var s,r
A:{s=!1
if(typeof a=="number"){if(isFinite(a))s=a===(a<0?Math.ceil(a):Math.floor(a))
r=a}else r=null
if(s){s=B.b.q(J.qa(r))
break A}s=A.u(a)
break A}return s},
cD:function cD(a,b){this.a=a
this.b=b},
bC:function bC(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=30
_.cy=0},
dl:function dl(a,b){this.a=a
this.b=b},
bN:function bN(){},
fY:function fY(){},
bF:function bF(a,b,c,d,e,f,g){var _=this
_.cx=a
_.db=b
_.dx=c
_.a=d
_.b=e
_.c=f
_.d=g},
dw:function dw(a,b,c,d,e,f,g,h){var _=this
_.cy=a
_.dy=b
_.fx=c
_.id=d
_.a=e
_.b=f
_.c=g
_.d=h},
dg:function dg(a,b,c,d,e,f,g){var _=this
_.db=a
_.dx=b
_.dy=c
_.a=d
_.b=e
_.c=f
_.d=g},
cK:function cK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
j_:function j_(){},
fp:function fp(){},
cr:function cr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pn:function pn(){},
hg:function hg(a){this.a=a},
kh:function kh(){},
ki:function ki(a,b,c,d,e,f,g,h,i){var _=this
_.c=a
_.e=b
_.ax=c
_.ay=d
_.ch=e
_.CW=f
_.cy=g
_.dy=h
_.fr=i},
i5(a){var s,r,q=A.D(a)
A:{if(q!=null){s=isFinite(q)
r=q}else{r=null
s=!1}if(s){s=J.qa(r)
break A}s=null
break A}return s},
cB(a){var s,r
try{s=B.v.aC(a,null)
return s}catch(r){if(A.aD(r) instanceof A.du)return A.u(a)
else throw r}},
uR(a){var s,r,q,p,o,n,m,l=a.h(0,"id")
l=A.u(l==null?"":l)
s=a.h(0,"type")
r=a.h(0,"paint")
q=t.f
r=q.b(r)?r:B.X
p=a.h(0,"layout")
q=q.b(p)?p:B.X
o=A.D(a.h(0,"minzoom"))
A:{if(typeof o=="number"){p=o>0
n=o}else{n=null
p=!1}if(p){p=n
break A}p=-24
break A}m=A.D(a.h(0,"maxzoom"))
return new A.jc(l,s,a,r,q,p,m==null?30:m)},
i8(a,b){var s,r,q=A.bh(t.N)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.j)(b),++r)A.c8(a.h(0,b[r]),q)
return q},
tt(a){var s,r
A:{s=t.j.b(a)
if(s){r=J.n(a)
r=r.gk(a)>=1&&"feature-state"===r.h(a,0)}else r=!1
if(r){s=!0
break A}if(s){s=J.p3(a,A.z0())
break A}s=!1
break A}return s},
c8(a,b){var s,r,q
if(t.j.b(a)){s=J.n(a)
if(s.gk(a)===2)r=(J.l(s.h(a,0),"get")||J.l(s.h(a,0),"has"))&&typeof s.h(a,1)=="string"
else r=!1
if(r)b.j(0,A.Q(s.h(a,1)))
if(s.gK(a))r=J.l(s.h(a,0),"feature-state")||J.l(s.h(a,0),"id")
else r=!1
if(r)b.j(0,"$id")
if(s.gK(a))r=J.l(s.h(a,0),"within")||J.l(s.h(a,0),"distance")
else r=!1
if(r)b.j(0,"$geometry:"+B.v.aC(a,null))
for(s=s.gp(a);s.l();)A.c8(s.gn(),b)}else if(t.f.b(a)){q=a.h(0,"property")
if(typeof q=="string")b.j(0,q)}},
xR(a){var s,r,q,p,o,n,m,l,k=null,j=t.j
if(!j.b(a)||J.T(a)!==4)return k
s=new Float64Array(8)
for(r=J.n(a),q=0;q<4;++q){p=r.h(a,q)
if(!j.b(p)||J.T(p)<2)return k
o=J.n(p)
n=o.h(p,0)
if(!(typeof n=="number"))if(typeof n=="string"){m=A.M(n)
n=m}else{if(A.G(n))m=n?1:0
else m=k
n=m}l=o.h(p,1)
if(!(typeof l=="number"))if(typeof l=="string"){o=A.M(l)
l=o}else{if(A.G(l))o=l?1:0
else o=k
l=o}if(n==null||l==null)return k
o=q*2
if(!(o<8))return A.a(s,o)
s[o]=(n+180)/360;++o
m=A.tB(l)
if(!(o<8))return A.a(s,o)
s[o]=m}return s},
yS(a){var s,r,q,p,o,n,m=null,l=t.j
if(l.b(a)){s=J.n(a)
s=s.gk(a)===2&&J.l(s.h(a,0),"literal")}else s=!1
r=s?J.S(a,1):a
if(l.b(r)){l=J.n(r)
l=l.gB(r)||l.gk(r)>4}else l=!0
if(l)return m
l=A.b([],t.nn)
for(s=J.B(r);s.l();){q=s.gn()
if(typeof q=="number")p=q
else if(typeof q=="string")p=A.M(q)
else if(A.G(q))p=q?1:0
else p=m
l.push(p==null?m:p)}if(B.a.u(l,m))return m
s=l.length
p=s>=1
o=p?l[0]:m
if(!p)throw A.f(A.bt("Pattern matching error"))
A:{if(1===s){o.toString
l=A.b([o,o,o,o],t.n)
break A}if(2===s){o.toString
if(1>=s)return A.a(l,1)
l=l[1]
l.toString
l=A.b([o,l,o,l],t.n)
break A}if(3===s){o.toString
if(1>=s)return A.a(l,1)
p=l[1]
p.toString
if(2>=s)return A.a(l,2)
l=l[2]
l.toString
p=A.b([o,p,l,p],t.n)
l=p
break A}o.toString
if(1>=s)return A.a(l,1)
p=l[1]
p.toString
if(2>=s)return A.a(l,2)
n=l[2]
n.toString
if(3>=s)return A.a(l,3)
l=l[3]
l.toString
l=A.b([o,p,n,l],t.n)
break A}return l},
K(a,b){var s,r,q=A.t(b)
if(a==null)return q
s=A.t(a)
if(typeof b=="string"&&A.aV(b)!=null){r=t.f.b(a)?a.h(0,"default"):null
return new A.o6(s,A.aV(r)!=null?r:null,q)}return new A.o7(s,q)},
xY(a){var s,r,q="viewport-y",p=new A.o5(a),o=a.h(0,"symbol-z-order")
if(o==null)o="auto"
s=J.at(o)
r=!s.C(o,q)&&a.h(0,"symbol-sort-key")!=null
if(!s.C(o,q))s=s.C(o,"auto")&&!r
else s=!0
if(s)p=p.$2("text-overlap","text-allow-overlap")||p.$2("icon-overlap","icon-allow-overlap")||J.l(a.h(0,"text-ignore-placement"),!0)||J.l(a.h(0,"icon-ignore-placement"),!0)
else p=!1
return p},
ot(a,b){var s,r=a.h(0,b+"-overlap")
A:{if(typeof r=="string"){s=r
break A}s=J.l(a.h(0,b+"-allow-overlap"),!0)?"always":"never"
break A}return s},
xB(a,b){var s,r,q,p,o,n,m=t.j,l=null,k=!1,j=!1
if(m.b(a)){s=J.n(a)
if(s.gk(a)===2){k="literal"===s.h(a,0)
if(k){l=s.h(a,1)
j=m.b(l)}}}if(j){j=k?l:J.S(a,1)
t.W.a(j)
r=j}else r=a
if(m.b(r)&&J.T(r)>=2){q=A.b([],t.s)
p=A.b([],t.I)
for(j=J.n(r),o=0;s=o+1,s<j.gk(r);o+=2){n=j.h(r,o)
if(typeof n=="string"){B.a.j(q,n)
B.a.j(p,A.pW(j.h(r,s)))}}if(q.length!==0)return new A.e(q,p)}if(m.b(b)){m=J.qd(b,t.N)
m=A.Y(m,m.$ti.i("i.E"))}else m=B.a7
return new A.e(m,null)},
tk(a){var s
if(a!=null)if(t.j.b(a)){s=J.n(a)
s=s.gk(a)===2&&s.a5(a,new A.ok())}else s=!1
else s=!0
return s},
pW(a){var s,r,q=t.j
if(q.b(a)){s=J.n(a)
s=s.gk(a)===2&&J.l(s.h(a,0),"literal")}else s=!1
r=s?J.S(a,1):a
if(!q.b(r)||J.T(r)!==2)return B.aS
q=J.n(r)
s=A.D(q.h(r,0))
if(s==null)s=0
q=A.D(q.h(r,1))
return new A.e(s,q==null?0:q)},
tb(a,b){var s,r
if(t.j.b(a)){s=J.n(a)
s=s.gK(a)&&s.a5(a,new A.mI())}else s=!1
if(s){s=A.b([],t.V)
for(r=J.B(a);r.l();)s.push(A.t(r.gn()))
return s}return A.b([A.t(a==null?b:a)],t.V)},
tp(a,b){var s,r,q,p,o=t.j.b(a)?a:[a],n=t.n,m=A.b([],n)
for(s=J.B(o);s.l();){r=s.gn()
if(typeof r=="number")q=r
else if(typeof r=="string"){p=A.M(r)
q=p}else{if(A.G(r))p=r?1:0
else p=null
q=p}if(q!=null)m.push(q)}return m.length===0?A.b([b],n):m},
xU(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b([],t.lN),e=null,d=!1
if(t.f.b(a)){s=a.h(0,"stops")
if(s==null)r=a.J("stops")
else r=!0
if(r)if(t.j.b(s)){d=a.h(0,"property")==null
e=s}}if(d)for(d=J.B(e),r=t.j;d.l();){q=d.gn()
if(r.b(q)&&J.T(q)===2){p=J.n(q)
B.a.j(f,new A.e(p.h(q,0),p.h(q,1)))}}else{d=t.j
r=!1
if(d.b(a)){p=J.n(a)
if(p.gk(a)>=3)if("step"===p.h(a,0)){o=p.h(a,1)
if(d.b(o)){t.W.a(o)
d=J.n(o)
if(d.gk(o)===1)d="zoom"===d.h(o,0)
else d=r}else d=r}else d=r
else d=r}else d=r
if(d){d=J.n(a)
n=d.h(a,2)
m=d.W(a,3)
B.a.j(f,new A.e(-1/0,n))
for(l=0;d=l+1,r=m.length,d<r;l+=2){if(!(l<r))return A.a(m,l)
B.a.j(f,new A.e(m[l],m[d]))}}else return B.a5}k=A.b([],t.bU)
for(d=f.length,j=0;j<f.length;f.length===d||(0,A.j)(f),++j){r=f[j]
i=r.a
if(typeof i=="number")p=i==1/0||i==-1/0
else p=!1
if(p)h=i
else{if(typeof i=="number")p=i
else if(typeof i=="string")p=A.M(i)
else if(A.G(i))p=i?1:0
else p=null
h=p==null?null:p}g=A.o2(r.b)
if(h==null||g==null)return B.a5
B.a.j(k,new A.e(h,g))}return k},
xT(a){var s=A.b([],t.w)
new A.o0(s).$1(a)
return s},
xj(a,b){var s,r,q=a.length,p=b.length
if(q!==p)return!1
for(s=0;s<q;++s){r=a[s]
if(!(s<p))return A.a(b,s)
if(r!==b[s])return!1}return!0},
o2(a){var s,r,q,p,o,n,m,l=null,k=t.j
if(k.b(a)){s=J.n(a)
s=s.gk(a)===2&&J.l(s.h(a,0),"literal")}else s=!1
r=s?J.S(a,1):a
if(!k.b(r)||J.T(r)<2)return l
k=J.n(r)
s=k.gk(r)
q=new Float64Array(s)
for(p=0,o=0;o<s;++o){n=k.h(r,o)
if(!(typeof n=="number"))if(typeof n=="string"){m=A.M(n)
n=m}else{if(A.G(n))m=n?1:0
else m=l
n=m}if(n==null||n<0)return l
if(!(o<s))return A.a(q,o)
q[o]=n
if((o&1)===1)p+=n}return p<=0?l:q},
y4(a){var s,r,q,p,o,n,m,l
A:{if(a==null){s=B.cr
break A}s=t.j
r=s.b(a)
q=null
p=!1
o=!1
if(r){n=J.n(a)
if(n.gk(a)===2){p="literal"===n.h(a,0)
if(p){q=n.h(a,1)
s=s.b(q)}else s=o}else s=o}else s=o
if(s){s=p?q:J.S(a,1)
t.W.a(s)
break A}if(r){s=!A.tj(a)
m=a}else{m=null
s=!1}if(s){s=m
break A}s=B.a4
break A}r=A.b([],t.s)
for(s=J.B(s);s.l();){l=s.gn()
if(typeof l=="string")r.push(l)}return r},
y5(a){if(B.d.u(a,"black")||B.d.u(a,"heavy"))return 900
if(B.d.u(a,"extrabold")||B.d.u(a,"extra bold"))return 800
if(B.d.u(a,"semibold")||B.d.u(a,"semi bold")||B.d.u(a,"demi"))return 600
if(B.d.u(a,"bold"))return 700
if(B.d.u(a,"medium"))return 500
if(B.d.u(a,"light"))return 300
if(B.d.u(a,"thin"))return 100
return 400},
jc:function jc(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
kW:function kW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o6:function o6(a,b,c){this.a=a
this.b=b
this.c=c},
o7:function o7(a,b){this.a=a
this.b=b},
o5:function o5(a){this.a=a},
ok:function ok(){},
mI:function mI(){},
o0:function o0(a){this.a=a},
o1:function o1(a){this.a=a},
hm(a){var s,r,q=a.h(0,"bounds"),p=a.h(0,"parentTileCoverage"),o=A.D(a.h(0,"minzoom"))
o=o==null?null:B.c.N(o)
if(o==null)o=0
if(t.j.b(q)){s=J.n(q)
s=s.gk(q)===4&&s.a5(q,new A.kG())}else s=!1
if(s){s=A.b([],t.n)
for(r=J.B(q);r.l();)s.push(A.aj(r.gn()))}else s=null
r=J.l(a.h(0,"scheme"),"tms")
return new A.kF(o,s,r,p==null?null:A.vy(p))},
vy(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=e,c=e,b=!1
if(t.f.b(a)){s=a.h(0,"zoom")
if(s==null)r=a.J("zoom")
else r=!0
if(r)if(A.by(s)){q=a.h(0,"rows")
if(q==null)r=a.J("rows")
else r=!0
if(r)if(t.j.b(q)){b=s>=0&&s<=22
c=q}d=s}}if(b){if(typeof d!=="number")return A.ac(d)
p=B.b.a0(1,d)
o=A.b([],t.P)
for(b=J.B(c),r=t.j;b.l();){n=b.gn()
m=e
l=e
k=e
j=!1
if(r.b(n)){i=J.n(n)
if(i.gk(n)===3){h=i.h(n,0)
if(A.by(h)){A.w(h)
g=i.h(n,1)
if(A.by(g)){A.w(g)
f=i.h(n,2)
if(A.by(f)){A.w(f)
j=h>=0&&h<p&&g>=0&&g<=f&&f<p
k=f}l=g}m=h}}}if(j)B.a.j(o,new A.J(m,l,k))
else throw A.f(B.bz)}return new A.kJ(d,o)}throw A.f(B.bq)},
kF:function kF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kG:function kG(){},
kH:function kH(a){this.a=a},
kI:function kI(a){this.a=a},
kJ:function kJ(a,b){this.a=a
this.b=b},
kK:function kK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dC:function dC(){},
cg:function cg(a,b,c,d,e,f,g){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.b=f
_.c=g},
cW:function cW(a,b,c,d,e){var _=this
_.f=a
_.w=b
_.x=c
_.b=d
_.c=e},
vx(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=B.v.aC(a,null),b=a.h(0,"source")
b.toString
A.w(b)
s=a.h(0,"sourceLayer")
s.toString
A.Q(s)
r=A.mJ(a.h(0,"filter"))
q=a.h(0,"text")
A:{if(q==null){p=new A.kq()
break A}p=A.tc(q)
break A}o=a.h(0,"icon")
B:{if(o==null){n=null
break B}n=A.xL(o)
break B}m=A.t(a.h(0,"placement"))
l=a.h(0,"spacing")
l.toString
A.aj(l)
k=J.l(a.h(0,"textUpright"),!0)
j=J.l(a.h(0,"iconUpright"),!0)
i=a.h(0,"minZoom")
i.toString
A.aj(i)
h=a.h(0,"maxZoom")
h.toString
A.aj(h)
g=a.h(0,"sortKey")
C:{if(g==null){f=null
break C}f=A.t(g)
break C}e=a.h(0,"iconRotate")
e=A.t(e==null?0:e)
d=a.h(0,"paintKeys")
d.toString
return new A.kp(c,b,s,r,p,n,m,l,k,j,i,h,f,e,J.bB(t.j.a(d),t.N))},
kp:function kp(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
kq:function kq(){},
hi:function hi(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.w=d
_.y=e
_.z=f
_.at=g
_.ax=h
_.ay=i
_.k2=j
_.k3=k
_.cD=l},
qe(a){var s,r,q,p,o,n=J.n(a),m=n.gk(a),l=new Uint8Array(m),k=A.b([],t.X),j=A.b([],t.lW)
for(s=0,r=0;r<=n.gk(a);++r){q=r===n.gk(a)
if(!q){m=A.b7(B.W,n.h(a,r))
if(!(m<23))return A.a(B.w,m)
m=B.w[m]!==B.D}else m=!1
if(m)continue
p=q?r:r+1
if(p>s||k.length===0){o=A.vP(a,s,p,null,l)
m=o.r
m===$&&A.h()
B.a.j(k,m)
B.a.v(j,o.iW())}s=p}return new A.ij(l,k,j)},
xs(a){var s,r,q,p
for(s=a.gp(a),r=0;s.l();){q=A.b7(B.W,s.gn())
if(!(q<23))return A.a(B.w,q)
p=B.w[q]
if(B.n===p||B.k===p||B.l===p){++r
continue}if(B.u===p&&r>0){--r
continue}if(B.D===p&&r===0)return!1
if(B.h===p&&r===0)return!1
if((B.j===p||B.F===p)&&r===0)return!0}return!1},
my(a){var s
A:{if(B.h===a){s=B.h
break A}if(B.j===a||B.F===a||B.m===a||B.K===a){s=B.j
break A}s=null
break A}return s},
vP(a,b,c,d,e){var s,r,q,p=t.S,o=A.b([],t.de)
for(s=J.n(a),r=b;r<c;++r){q=A.b7(B.W,s.h(a,r))
if(!(q<23))return A.a(B.w,q)
o.push(B.w[q])}p=new A.lw(a,b,e,o,A.A(p,p),A.bh(p))
p.eU(a,b,c,d,e)
return p},
rp(a){var s
A:{if(9001===a){s=12296
break A}if(9002===a){s=12297
break A}s=a
break A}return s},
yq(a,b,c){var s,r,q,p,o=A.Y(b,t.S)
for(s=J.n(a),r=s.gk(a)-1;r>=0;--r){q=A.b7(B.W,s.h(a,r))
if(!(q<23))return A.a(B.w,q)
p=B.w[q]
q=!1
if(p!==B.O)if(p!==B.N)if(p!==B.D)if(p!==B.u)if(!(p===B.n||p===B.k||p===B.l))q=!(p===B.B||p===B.z||p===B.t||p===B.r||p===B.q||p===B.A)
if(q)break
B.a.m(o,r,c)}for(r=0;r<s.gk(a);++r){q=A.b7(B.W,s.h(a,r))
if(!(q<23))return A.a(B.w,q)
q=B.w[q]
if(q===B.B||q===B.z||q===B.t||q===B.r||q===B.q||q===B.A){if(r===0)q=c
else{q=r-1
if(!(q>=0&&q<o.length))return A.a(o,q)
q=o[q]}B.a.m(o,r,q)}}return A.rZ(o,0)},
rZ(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.lW)
for(s=0,r=1;q=a.length,r<=q;++r){if(r<q){p=a[r]
if(!(s>=0&&s<q))return A.a(a,s)
p=p===a[s]}else p=!1
if(p)continue
if(!(s>=0&&s<q))return A.a(a,s)
B.a.j(i,new A.fq(b+s,b+r,a[s]))
s=r}q=i.length
if(q===0)return i
for(o=0,n=127,m=0;m<q;++m){p=i[m].c
o=Math.max(o,p)
if((p&1)===1)n=Math.min(n,p)}for(l=o;l>=n;--l)for(r=0;q=i.length,r<q;++r){if(!(r>=0))return A.a(i,r)
if(i[r].c<l)continue
k=r
for(;;){if(!(k<q&&i[k].c>=l))break;++k}q=B.a.E(i,r,k)
p=A.F(q).i("aN<1>")
j=A.Y(new A.aN(q,p),p.i("X.E"))
B.a.R(i,r,k,j)
r=k}return i},
fq:function fq(a,b,c){this.a=a
this.b=b
this.c=c},
ij:function ij(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
lw:function lw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.r=_.f=$
_.w=e
_.x=f},
lx:function lx(){},
xa(a){var s,r=a.a,q=a.ax
if(q>=200)return q
if((r&4294967040)>>>0===3584)if(q===0){if(r!==3633)s=r>=3636&&r<=3639||r===3655
else s=!0
if(s)return 232
if(r>=3660&&r<=3662)return 232
if(r!==3761)s=r>=3764&&r<=3767||r===3771
else s=!0
if(s)return 230
if(r===3788||r===3789)return 230
if(r===3772)return 220}else if(r===3642)return 222
s=B.cD.h(0,q)
return s==null?q:s},
rj(a,b){var s=a.a.r
s===$&&A.h()
s=s.i4(b,a.b).a
return new A.cY(s[0],s[1],s[2],s[3])},
yH(a,b,c){var s,r,q
for(s=0,r=1;q=b.length,r<=q;++r){if(r<q&&b[r].as)continue
A.wr(a,b,s,r,c)
s=r}},
wr(a,b,c,d,e){var s,r,q,p
if(d-c<2)return
for(s=c;s<d;++s){r=b.length
if(!(s>=0&&s<r))return A.a(b,s)
if(b[s].as)continue
q=s+1
for(;;){if(q<d){if(!(q<r))return A.a(b,q)
p=b[q].as}else p=!1
if(!p)break;++q}A.we(a,b,s,q,e)
s=q-1}},
we(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!(a4>=0&&a4<a3.length))return A.a(a3,a4)
s=a3[a4]
r=A.rj(a2,s.b)
r.b=r.b+s.cy
r.a=0
q=r.c=a2.aU(s.b)
p=s.x
o=s.gcw()
n=!a6
if(n){m=0-s.ch
l=0-s.CW}else{m=0
l=0}k=r.a
j=r.b
i=r.d
h=new A.cY(k,j,q,i)
g=new A.cY(k,j,q,i)
for(f=a4+1,q=o>1,k=p!==0,e=o-1,d=-1,c=255;f<a5;++f){if(!(f<a3.length))return A.a(a3,f)
b=a3[f]
a=A.xa(b)
if(a===0){j=b.ch
i=b.CW
if(n){m-=j
l-=i}else{m+=j
l+=i}continue}if(q){a0=(b.z>0?0:b.y)-1
if(!k||p!==b.x||a0>=o)a0=e
if(d!==a0){j=r.a
i=r.b
a1=r.c
h=new A.cY(j,i,a1,r.d)
h.a=j+(a6?e-a0:a0)*a1/o
h.c=a1/o
d=a0
c=255}}if(c!==a){g=new A.cY(h.a,h.b,h.c,h.d)
c=a}A.xb(a2,b,g,a,a6)
b.CW=b.ch=0
b.cx+=m
b.cy+=l}},
xb(a,b,c,d,e){var s,r,q,p,o=A.rj(a,b.b),n=a.a.c
n===$&&A.h()
s=n/16|0
b.cy=b.cx=0
A:{n=233!==d
if(!n||234===d){r=c.a
q=o.c
p=o.a
q/=2
r=b.cx=e?r-q-p:r+c.c-q-p
break A}if(200===d||218===d||228===d){r=b.cx=c.a-o.a
break A}if(216===d||222===d||232===d){r=b.cx=c.a+c.c-o.c-o.a
break A}r=b.cx=c.a+(c.c-o.c)/2-o.a}b.cx=r<0?Math.ceil(r):Math.floor(r)
B:{if(!n||218===d||220===d||222===d){c.d-=s
A.rY(b,c,o,s)
break B}if(200===d||202===d){A.rY(b,c,o,s)
break B}if(234===d||228===d||230===d||232===d){c.b+=s
c.d-=s
A.rX(b,c,o,s)
break B}if(214===d||216===d)A.rX(b,c,o,s)}},
rY(a,b,c,d){var s=b.b,r=b.d
s=a.cy=s+r-c.b
if(d>0===s>0){s=b.d=r-s
a.cy=0}else s=r
b.d=s+c.d},
rX(a,b,c,d){var s,r=b.b,q=a.cy=r-(c.b+c.d)
if(d>0!==q>0){r=-q/2
s=r<0?Math.ceil(r):Math.floor(r)
r=b.b+=s
b.d-=s
a.cy+=s}q=c.d
b.b=r-q
b.d+=q},
cY:function cY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aW:function aW(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=0
_.w=_.r=_.f=!1
_.z=_.y=_.x=0
_.at=_.as=_.Q=!1
_.ax=0
_.ay=!1
_.dx=_.db=_.cy=_.cx=_.CW=_.ch=0},
dL:function dL(a,b){this.a=a
this.b=b},
jj:function jj(){},
jx:function jx(a,b){this.a=a
this.b=b},
jp:function jp(a,b){this.a=a
this.b=b},
jo:function jo(a,b){this.a=a
this.b=b},
jw:function jw(a){this.a=a},
jt:function jt(a,b){this.a=a
this.b=b},
ju:function ju(a,b){this.a=a
this.b=b},
jv:function jv(a,b){this.a=a
this.b=b},
jq:function jq(a,b){this.a=a
this.b=b},
jr:function jr(a,b){this.a=a
this.b=b},
js:function js(a,b){this.a=a
this.b=b},
jn:function jn(a,b){this.a=a
this.b=b},
jk:function jk(a,b){this.a=a
this.b=b},
jl:function jl(a,b){this.a=a
this.b=b},
jm:function jm(a,b){this.a=a
this.b=b},
uB(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7=A.cb(a8,0,a6)
try{s=0
if(A.p9(a7,0)==="ttcf")s=a7.getUint32(12,!1)
r=a7.getUint32(s,!1)
if(!J.l(r,65536)&&A.p9(a7,s)!=="true")throw A.f(B.bt)
q=A.A(t.N,t.S)
p=0
n=t.X
for(;;){m=p
l=s
if(typeof l!=="number")return l.af()
l=a7.getUint16(l+4,!1)
if(typeof m!=="number")return m.aO()
if(!(m<l))break
m=s
if(typeof m!=="number")return m.af()
l=p
if(typeof l!=="number")return l.ag()
o=m+12+l*16
l=a7
m=o
m=A.bu(A.b([l.getUint8(m),l.getUint8(m+1),l.getUint8(m+2),l.getUint8(m+3)],n),0,a6)
l=o
if(typeof l!=="number")return l.af()
J.ib(q,m,a7.getUint32(l+8,!1))
m=p
if(typeof m!=="number")return m.af()
p=m+1}n=a7
m=q
l=new A.iA(n,m)
k=l.aH("head")
j=l.aH("maxp")
i=l.aH("hhea")
h=n.getUint16(k+18,!1)
l.c!==$&&A.av()
l.c=h
h=n.getUint16(j+4,!1)
l.d!==$&&A.av()
l.d=h
g=n.getInt16(i+4,!1)
l.e!==$&&A.av()
l.e=g
g=n.getInt16(i+6,!1)
l.f!==$&&A.av()
l.f=g
g=l.aH("loca")
f=l.aH("glyf")
e=n.getInt16(k+50,!1)
d=l.aH("hmtx")
c=Math.max(1,n.getUint16(i+34,!1))
b=m.h(0,"gvar")
l.r!==$&&A.av()
l.r=new A.iT(n,e===1,h,g,f,d,c,b)
b=A.u8(n,m.h(0,"fvar"),m.h(0,"avar"))
l.w!==$&&A.av()
l.w=b
b=new A.lf(n)
b.eS(n,l.aH("cmap"))
l.x!==$&&A.av()
l.x=b
a=m.h(0,"GDEF")
if(a==null)h=a6
else{h=A.pa(n,a,4)
g=A.pa(n,a,10)
f=a+2
e=n.getUint16(f,!1)>=2?A.pa(n,a,12):a6
h=new A.iE(n,h,g,e,n.getUint16(f,!1)>=3&&n.getUint32(a+14,!1)!==0?new A.fS(n,a+n.getUint32(a+14,!1)):a6)}l.y!==$&&A.av()
l.y=h
a0=m.h(0,"GSUB")
a1=m.h(0,"GPOS")
h=a0==null?a6:A.qP(n,a0,7)
l.z!==$&&A.av()
l.z=h
h=a1==null?a6:A.qP(n,a1,9)
l.Q!==$&&A.av()
l.Q=h
a2=m.h(0,"kern")
h=a2==null?a6:A.uS(n,a2)
l.as!==$&&A.av()
l.as=h
a3=m.h(0,"HVAR")
if(a3!=null){l.at=new A.fS(n,a3+n.getUint32(a3+4,!1))
a4=n.getUint32(a3+8,!1)
l.ax=a4===0?a6:new A.ip(n,a3+a4)}return l}catch(a5){if(t.b0.b(A.aD(a5)))throw A.f(B.be)
else throw a5}},
uA(a,b){var s,r=a.d
r===$&&A.h()
s=new Int32Array(r)
B.a8.al(s,0,r,-1)
return new A.dn(a,b,s)},
iA:function iA(a,b){var _=this
_.a=a
_.b=b
_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=$
_.ax=_.at=null},
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
iB:function iB(){},
lf:function lf(a){var _=this
_.a=a
_.c=_.b=null
_.d=!1},
qA(a,b,c,d,e){var s,r,q
if(c<b){s=a.a
if(!(c<s.length))return A.a(s,c)
B.a.m(s,c,s[c]+d)
s=a.b
if(!(c<s.length))return A.a(s,c)
B.a.m(s,c,s[c]+e)}else{s=a.e
r=(c-b)*2
if(!(r>=0&&r<8))return A.a(s,r)
q=s[r]
s.$flags&2&&A.r(s)
s[r]=q+d;++r
if(!(r<8))return A.a(s,r)
s[r]=s[r]+e}},
uG(a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
for(s=a5.length,r=a8.length,q=t.X,p=a6.length,o=a7.length,n=0,m=0;m<a5.length;a5.length===s||(0,A.j)(a5),++m){l=a5[m]
k=A.b([],q)
for(j=n;j<=l;++j){if(!(j>=0&&j<r))return A.a(a8,j)
if(a8[j])k.push(j)}i=k.length
if(i!==0&&i<=l-n)for(h=a3.length,g=a6.$flags|0,f=a4.length,e=a7.$flags|0,d=0;d<i;){c=k[d];++d
b=k[d%i]
for(j=c+1;;++j){if(j>l)j=n
if(j===b)break
if(!(j>=0&&j<h))return A.a(a3,j)
a=a3[j]
if(!(c>=0&&c<h))return A.a(a3,c)
a0=a3[c]
if(!(b>=0&&b<h))return A.a(a3,b)
a1=a3[b]
if(!(c<p))return A.a(a6,c)
a2=a6[c]
if(!(b<p))return A.a(a6,b)
a2=A.qB(a,a0,a1,a2,a6[b])
g&2&&A.r(a6)
if(!(j<p))return A.a(a6,j)
a6[j]=a2
if(!(j<f))return A.a(a4,j)
a2=a4[j]
if(!(c<f))return A.a(a4,c)
a1=a4[c]
if(!(b<f))return A.a(a4,b)
a0=a4[b]
if(!(c<o))return A.a(a7,c)
a=a7[c]
if(!(b<o))return A.a(a7,b)
a=A.qB(a2,a1,a0,a,a7[b])
e&2&&A.r(a7)
if(!(j<o))return A.a(a7,j)
a7[j]=a}}n=l+1}},
qB(a,b,c,d,e){var s,r,q,p,o
if(b===c)return d===e?d:0
s=(b<c?new A.bx([b,c,d,e]):new A.bx([c,b,e,d])).a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
if(a<=r)return p
if(a>=q)return o
return p+(a-r)*(o-p)/(q-r)},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
iL:function iL(a,b,c){this.a=a
this.b=b
this.c=c},
iM:function iM(a,b,c){this.a=a
this.b=b
this.c=c},
iK:function iK(a,b,c){this.a=a
this.b=b
this.c=c},
dI:function dI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iT:function iT(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
iW:function iW(a,b){this.a=a
this.b=b},
iU:function iU(a,b){this.a=a
this.b=b},
iV:function iV(a,b){this.a=a
this.b=b},
pl(a){var s,r
for(s=a&255,r=0;s!==0;s=s>>>1)r+=s&1
return r*2},
vf(a,b){var s
for(s=0;s<a.length;++s)A.qZ(a,s,b,0)},
qZ(a,b,c,d){var s,r,q,p,o,n,m=a.length
if(!(b>=0&&b<m))return A.a(a,b)
s=a[b]
r=s.db
if(r===0)return
s.db=0
q=b+r
if(q<0||q>=m||d>64)return
A.qZ(a,q,c,d+1)
m=a.length
if(!(q>=0&&q<m))return A.a(a,q)
p=a[q]
if((s.dx&2)!==0){s.cy=s.cy+p.cy
return}o=s.cx=s.cx+p.cx
s.cy=s.cy+p.cy
if(c)for(n=q+1;n<=b;++n){if(!(n<m))return A.a(a,n)
o+=a[n].ch
s.cx=o}else for(n=q;n<b;++n){if(!(n<m))return A.a(a,n)
o-=a[n].ch
s.cx=o}},
jU:function jU(a,b,c,d){var _=this
_.y=a
_.a=b
_.b=c
_.c=d
_.d=$
_.e=0
_.r=_.f=!0
_.x=_.w=0},
jW:function jW(a,b){this.a=a
this.b=b},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
kj:function kj(a,b,c){var _=this
_.y=1
_.a=a
_.b=b
_.c=c
_.d=$
_.e=0
_.r=_.f=!0
_.x=_.w=0},
kl:function kl(a,b){this.a=a
this.b=b},
kk:function kk(){},
ko:function ko(a,b){this.a=a
this.b=b},
km:function km(a,b,c){this.a=a
this.b=b
this.c=c},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
uS(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.getUint16(b,!1)===1,h=i?a.getUint32(b+4,!1):a.getUint16(b+2,!1),g=b+(i?8:4),f=A.b([],t.gd)
for(s=!1,r=0;r<h;++r){q=g+4
if(i){p=a.getUint32(g,!1)
o=a.getUint16(q,!1)
n=o&255
m=(o&32768)===0
l=(o&16384)!==0
k=(o&8192)!==0
j=g+8}else{p=a.getUint16(g+2,!1)
o=a.getUint16(q,!1)
n=o>>>8
m=(o&1)!==0
k=(o&2)!==0
l=(o&4)!==0
j=g+6}if(n===0&&m&&!k){B.a.j(f,new A.e(j,l))
s=B.aj.eI(s,l)}if(p===0)break
g+=p}return f.length===0?null:new A.jf(a,f,s)},
jf:function jf(a,b,c){this.a=a
this.b=b
this.c=c},
aI(a,b,c){var s,r,q,p,o,n=a.getUint16(b,!1),m=a.getUint16(b+2,!1)-1
if(n===1)for(s=b+4,r=0;r<=m;){q=B.b.I(r+m,1)
p=a.getUint16(s+q*2,!1)
if(c<p)m=q-1
else if(c>p)r=q+1
else return q}else if(n===2)for(s=b+4,r=0;r<=m;){q=B.b.I(r+m,1)
o=s+q*6
if(c<a.getUint16(o,!1))m=q-1
else if(c>a.getUint16(o+2,!1))r=q+1
else return a.getUint16(o+4,!1)+c-a.getUint16(o,!1)}return-1},
c7(a,b,c){var s,r,q,p,o,n,m=a.getUint16(b,!1)
if(m===1){s=c-a.getUint16(b+2,!1)
return s>=0&&s<a.getUint16(b+4,!1)?a.getUint16(b+6+s*2,!1):0}if(m===2){r=a.getUint16(b+2,!1)-1
for(q=b+4,p=0;p<=r;){o=B.b.I(p+r,1)
n=q+o*6
if(c<a.getUint16(n,!1))r=o-1
else if(c>a.getUint16(n+2,!1))p=o+1
else return a.getUint16(n+4,!1)}}return 0},
pa(a,b,c){var s=a.getUint16(b+c,!1)
return s===0?null:b+s},
qP(a,b,c){var s=a.getUint16(b+4,!1),r=a.getUint16(b+6,!1),q=a.getUint16(b+8,!1),p=a.getUint16(b+2,!1)>=1&&a.getUint32(b+10,!1)!==0?b+a.getUint32(b+10,!1):null
return new A.jd(a,c,b+s,b+r,b+q,p,A.A(t.S,t.n7))},
iE:function iE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dx:function dx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jd:function jd(a,b,c,d,e,f,g){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g},
je:function je(a,b){this.a=a
this.b=b},
u8(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(b==null)return null
s=b+a.getUint16(b+4,!1)
r=a.getUint16(b+8,!1)
q=a.getUint16(b+10,!1)
p=A.b([],t.d1)
for(o=t.X,n=0;n<r;++n){m=s+n*q
p.push(new A.fH(A.bu(A.b([a.getUint8(m),a.getUint8(m+1),a.getUint8(m+2),a.getUint8(m+3)],o),0,null),a.getInt32(m+4,!1)/65536,a.getInt32(m+8,!1)/65536,a.getInt32(m+12,!1)/65536))}l=A.b([],t.eH)
if(c!=null&&a.getUint16(c,!1)===1){k=c+8
o=t.I
m=c+6
n=0
for(;;){if(!(n<a.getUint16(m,!1)&&n<r))break
j=a.getUint16(k,!1)
i=A.b([],o)
for(h=k+2,g=k+4,f=0;f<j;++f){e=f*4
i.push(new A.e(a.getInt16(h+e,!1)/16384,a.getInt16(g+e,!1)/16384))}B.a.j(l,i)
k+=2+j*4;++n}}return new A.ii(p,l)},
u7(a,b){var s,r,q,p,o,n,m,l
if(a.length<2)return b
if(b<=B.a.gt(a).a)return B.a.gt(a).b
for(s=a.length,r=1;r<s;++r){q=a[r]
p=q.a
o=q.b
if(b>p)continue
n=a[r-1]
m=n.a
l=n.b
return p===m?o:l+(b-m)*(o-l)/(p-m)}return B.a.gD(a).b},
tu(a,b,c,d){var s,r,q,p,o,n,m,l
for(s=a.length,r=1,q=0;q<s;++q){p=b.$1(q)
if(p===0)continue
o=a[q]
if(o===p)continue
if(c!=null&&d!=null){n=c.$1(q)
m=d.$1(q)
l=!0
if(!(n>p))if(!(p>m))if(n<0)l=m>0
else l=!1
if(l)continue
if(o<=n||o>=m)return 0
r*=o<p?(o-n)/(p-n):(m-o)/(m-p)}else{if(o===0||o<Math.min(0,p)||o>Math.max(0,p))return 0
r*=o/p}}return r},
fH:function fH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ii:function ii(a,b){this.a=a
this.b=b},
fS:function fS(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=$},
j3:function j3(a,b){this.a=a
this.b=b},
j4:function j4(a,b){this.a=a
this.b=b},
j5:function j5(a,b){this.a=a
this.b=b},
ip:function ip(a,b){this.a=a
this.b=b},
pL(a){var s,r=!0
if(!(a>=1536&&a<=2303))if(!(a>=64336&&a<=65023))r=a>=65136&&a<=65279
if(!r)return 0
s=A.tm(a)
return s===6||s===7?3:s},
tl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=new A.ol(a),d=A.b([],t.X)
for(s=!1,r=0;q=a.length,r<q;++r){if(!(r>=0))return A.a(a,r)
p=a[r]
o=A.pL(p)
n=!1
if(o===1){B.a.j(d,p)
continue}m=e.$1(r)
if(p===1604&&m!=null){if(m>>>0!==m||m>=a.length)return A.a(a,m)
l=A.fg(B.aG,5,a[m])
k=l<0?null:B.a.E(B.aG,l+1,l+5)}else k=null
if(k!=null){q=s?1:0
if(!(q<k.length))return A.a(k,q)
j=k[q]
q=j===0
B.a.j(d,q?p:j)
i=r+1
m.toString
for(;i<m;++i){if(!(i<a.length))return A.a(a,i)
B.a.j(d,a[i])}if(q){if(!(m>=0&&m<a.length))return A.a(a,m)
q=a[m]}else q=-1
B.a.j(d,q)
r=m
s=n
continue}if(s)h=o===2||o===3||o===5
else h=!1
if(o===2||o===4||o===5)if(m!=null){if(m>>>0!==m||m>=a.length)return A.a(a,m)
q=A.pL(a[m])
q=q===2||q===3||q===5
g=q}else g=n
else g=n
l=A.fg(B.aN,5,p)
f=l<0?null:B.a.E(B.aN,l+1,l+5)
if(f==null)j=0
else{if(h)q=g?3:1
else q=g?2:0
if(!(q<f.length))return A.a(f,q)
j=f[q]}B.a.j(d,j===0?p:j)
s=g}return d},
ol:function ol(a){this.a=a},
th(a,b,c){var s={},r=new A.aQ(new Float64Array(256))
s.a=s.b=0
a.iX(new A.o8(s,b,c,r),new A.o9(s,b,c),new A.oa(s,b,c,r))
return r},
te(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=b*c,h=new Float32Array(i+2)
for(s=0;s<a.b;s+=4){r=a.a
q=r.length
if(!(s<q))return A.a(r,s)
p=r[s]
o=s+1
if(!(o<q))return A.a(r,o)
o=r[o]
n=s+2
if(!(n<q))return A.a(r,n)
n=r[n]
m=s+3
if(!(m<q))return A.a(r,m)
A.x1(h,b,c,p+d,o+e,n+d,r[m]+e)}l=new Float32Array(i)
for(k=0,s=0;s<i;++s){k+=h[s]
j=Math.abs(k)
if(j<0.001953125)r=0
else r=j>0.998046875?1:j
if(!(s<i))return A.a(l,s)
l[s]=r}return l},
x1(b0,b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
if(b4===b6)return
if(b4<b6)s=1
else{r=b6
b6=b4
b4=r
r=b5
b5=b3
b3=r
s=-1}q=(b5-b3)/(b6-b4)
p=b4<0?b3-b4*q:b3
o=Math.min(b2,B.c.ae(b6))
for(n=Math.max(0,B.c.U(b4)),m=b0.length,l=b0.$flags|0;n<o;n=j,p=h){k=n*b1
j=n+1
i=Math.min(j,b6)-Math.max(n,b4)
h=p+q*i
g=i*s
f=p<h
e=f?p:h
d=f?h:p
c=Math.floor(e)
b=B.c.N(c)
a=Math.ceil(d)
a0=B.c.N(a)
f=k+b
if(a0<=b+1){if(!(f>=0&&f<m))return A.a(b0,f)
a1=b0[f]
a2=g*(0.5*(p+h)-c)
l&2&&A.r(b0)
b0[f]=a1+(g-a2);++f
if(!(f<m))return A.a(b0,f)
b0[f]=b0[f]+a2}else{a3=1/(d-e)
a4=e-c
a1=0.5*a3
a2=1-a4
a5=a1*a2*a2
a6=d-a+1
a7=a1*a6*a6
if(!(f>=0&&f<m))return A.a(b0,f)
a1=b0[f]
l&2&&A.r(b0)
b0[f]=a1+g*a5
a8=b+2;++f
if(a0===a8){if(!(f<m))return A.a(b0,f)
b0[f]=b0[f]+g*(1-a5-a7)}else{a9=a3*(1.5-a4)
if(!(f<m))return A.a(b0,f)
b0[f]=b0[f]+g*(a9-a5)
for(f=a0-1,a1=g*a3;a8<f;++a8){a2=k+a8
if(!(a2>=0&&a2<m))return A.a(b0,a2)
b0[a2]=b0[a2]+a1}f=k+a0-1
if(!(f>=0&&f<m))return A.a(b0,f)
b0[f]=b0[f]+g*(1-(a9+(a0-b-3)*a3)-a7)}f=k+a0
if(!(f>=0&&f<m))return A.a(b0,f)
b0[f]=b0[f]+g*a7}}},
t9(a){var s,r,q,p,o,n,m,l,k
for(s=a.b,r=a.a,q=r.length,p=1/0,o=1/0,n=-1/0,m=-1/0,l=0;l<s;l+=2){if(!(l<q))return A.a(r,l)
k=r[l]
p=Math.min(p,k)
n=Math.max(n,k)
k=l+1
if(!(k<q))return A.a(r,k)
k=r[k]
o=Math.min(o,k)
m=Math.max(m,k)}return new A.bx([p,o,n,m])},
tw(a,b,c){var s,r,q,p,o,n,m,l,k,j=b*c,i=new Float64Array(j),h=new Float64Array(j)
for(s=a.length,r=0;r<j;++r){if(!(r<s))return A.a(a,r)
q=a[r]
if(q>=1){if(!(r<j))return A.a(h,r)
h[r]=1e20}else if(q<=0){if(!(r<j))return A.a(i,r)
i[r]=1e20}else{p=0.5-q
o=p>0?p*p:0
if(!(r<j))return A.a(i,r)
i[r]=o
o=p<0?p*p:0
if(!(r<j))return A.a(h,r)
h[r]=o}}n=Math.max(b,c)
m=new Float64Array(n)
l=new Float64Array(n+1)
k=new Int32Array(n)
A.rM(i,b,c,m,k,l)
A.rM(h,b,c,m,k,l)
for(r=0;r<j;++r){s=Math.sqrt(i[r])
o=Math.sqrt(h[r])
if(!(r<j))return A.a(i,r)
i[r]=s-o}return i},
yf(a,b,c,d,e){var s,r,q,p,o,n,m=A.tw(a,b,c),l=b*c,k=new Uint8Array(l),j=Math.max(0.5,e*1.5)
for(s=d+j,r=m.length,q=2*j,p=0;p<l;++p){if(!(p<r))return A.a(m,p)
o=(s-m[p])/q
if(o<0)o=0
else if(o>1)o=1
n=B.c.N(o*o*(3-2*o)*255+0.5)
if(!(p<l))return A.a(k,p)
k[p]=n}return k},
y3(b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=24/b4*4,b1=A.th(b3,b0,b5?0.2*b0:0)
if(b1.b===0)return null
s=A.t9(b1).a
r=s[0]
q=s[1]
p=s[2]
o=s[3]
n=B.c.U(r/4)
m=B.c.U(q/4)
l=Math.max(1,B.c.ae(p/4)-n)
k=Math.max(1,B.c.ae(o/4)-m)
j=l+6
i=k+6
h=j*4
g=i*4
f=A.tw(A.te(b1,h,g,(3-n)*4,(3-m)*4),h,g)
s=j*i
e=new Uint8Array(s)
for(d=f.length,c=0;c<i;++c)for(b=c*j,a=c*4+2,a0=a-1,a1=0;a1<j;++a1){for(a2=a1*4+2,a3=a2-1,a4=a0,a5=0;a4<=a;++a4)for(a6=a4*h,a7=a3;a7<=a2;++a7){a8=a6+a7
if(!(a8>=0&&a8<d))return A.a(f,a8)
a5+=f[a8]}a9=255-255*(a5/4/4/8+0.25)
a2=b+a1
if(a9<0)a6=0
else a6=a9>255?255:B.c.M(a9)
if(!(a2>=0&&a2<s))return A.a(e,a2)
e[a2]=a6}return new A.aM(b2,e,l,k,n,-m,0)},
rM(a,b,c,d,e,f){var s,r
for(s=0;s<b;++s)A.rN(a,s,b,c,d,e,f)
for(r=0;r<c;++r)A.rN(a,r*b,1,b,d,e,f)},
rN(a,b,c,d,e,f,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.length,r=e.$flags|0,q=0;q<d;++q){p=b+q*c
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
r&2&&A.r(e)
if(!(q<e.length))return A.a(e,q)
e[q]=p}f.$flags&2&&A.r(f)
r=f.length
if(0>=r)return A.a(f,0)
f[0]=0
a0.$flags&2&&A.r(a0)
p=a0.length
if(0>=p)return A.a(a0,0)
a0[0]=-1e20
if(1>=p)return A.a(a0,1)
a0[1]=1e20
for(o=e.length,n=0,q=1;q<d;++q){m=q*q
do{if(!(n>=0&&n<r))return A.a(f,n)
l=f[n]
if(!(q<o))return A.a(e,q)
k=e[q]
if(!(l>=0&&l<o))return A.a(e,l)
j=(k-e[l]+m-l*l)/(q-l)/2
if(!(n<p))return A.a(a0,n)
if(j<=a0[n]){--n
k=n>-1}else k=!1}while(k);++n
if(!(n<r))return A.a(f,n)
f[n]=q
if(!(n<p))return A.a(a0,n)
a0[n]=j
m=n+1
if(!(m<p))return A.a(a0,m)
a0[m]=1e20}for(m=a.$flags|0,n=0,q=0;q<d;++q){for(;;){i=n+1
if(!(i>=0&&i<p))return A.a(a0,i)
if(!(a0[i]<q))break
n=i}if(!(n>=0&&n<r))return A.a(f,n)
l=f[n]
k=b+q*c
if(!(l>=0&&l<o))return A.a(e,l)
h=e[l]
g=q-l
m&2&&A.r(a)
if(!(k>=0&&k<s))return A.a(a,k)
a[k]=h+g*g}},
o9:function o9(a,b,c){this.a=a
this.b=b
this.c=c},
o8:function o8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oa:function oa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qw(a,b){var s,r,q,p,o,n,m,l=t.S,k=A.b([],t.cY)
for(s=J.R(a),r=s.gp(a);r.l();){q=A.uB(r.gn())
p=new Float64Array(0)
o=q.d
o===$&&A.h()
n=new Int32Array(o)
B.a8.al(n,0,o,-1)
k.push(new A.dn(q,p,n))}r=A.b([],t.s)
for(q=b!=null,m=0;m<s.gk(a);++m)r.push(A.qx(q&&m<J.T(b.a)?b.$ti.y[1].a(J.S(b.a,m)):""))
return new A.iI(k,r,A.A(t.N,t.L),A.A(l,t.oX),A.A(l,t.gp))},
qx(a){var s,r,q,p,o=A.b([],t.s)
for(s=B.d.cU(a.toLowerCase(),A.hb("[\\s_-]+")),r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q]
if(p.length!==0&&!B.eM.u(0,p))o.push(p)}return B.a.bK(o)},
qy(a){return B.b.G(B.c.M(a/100)*100,100,900)},
pI(b9,c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=t.n,b7=A.b([],b6),b8=J.n(c0)
if(b8.gB(c0))return new A.e(b7,0)
s=c4==null?A.qe(c0).c:A.yq(c0,c4.c,c4.b)
for(r=s.length,q=c2!==0,p=b9.c,o=J.R(c3),n=b9.r,m=c1/100,l=t.lG,k=t.of,j=0,i=0;i<s.length;s.length===r||(0,A.j)(s),++i){h=s[i]
g=b8.E(c0,h.a,h.b)
f=(h.c&1)===1
e=A.yP(g)
d=J.B(f?new A.aN(e,A.F(e).i("aN<1>")):e)
c=!f
b=J.R(g)
while(d.l()){a=d.gn()
a0=b.E(g,a.a,a.b)
a2=o.gp(c3)
a=a.c
a3=0
for(;;){if(!a2.l()){a1=null
break}a3=a2.gn()
a4=a3*1000+B.b.G(B.c.M(m)*100,100,900)
a5=n.h(0,a4)
if(a5==null){a5=new A.hd(b9.ej(a3,c1),A.A(l,k))
n.m(0,a4,a5)
a4=a5}else a4=a5
a6=a4.eK(a0,f,a)
if(!B.a8.u(a6.a,0)){a1=a6
break}}if(a1==null)return null
if(!(a3>=0&&a3<p.length))return A.a(p,a3)
a=p[a3].a.c
a===$&&A.h()
for(a2=a1.a,a4=a2.length,a5=a1.b,a7=a5.length,a8=a1.c,a9=a8.length,b0=a1.d,b1=b0.length,b2=0;b2<a4;++b2){if(!(b2<a7))return A.a(a5,b2)
b3=a5[b2]/a
b4=a2[b2]
if(!(b2<a9))return A.a(a8,b2)
b5=a8[b2]
if(!(b2<b1))return A.a(b0,b2)
B.a.v(b7,A.b([a3,b4,j+b5/a,-b0[b2]/a,b3],b6))
j+=b3
if(c&&q&&b3>0)j+=c2}}}return new A.e(b7,j)},
wn(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a2.a,c=A.b([],t.fC),b=t.X,a=A.b([],b),a0=A.b([],b)
for(s=0;s<d.length;++s){r=d[s]
if(r===32||r===160||r===12288){if(a0.length!==0)B.a.j(c,a0)
a0=A.b([],b)}else{if(a0.length===0)B.a.j(a,s)
if(!(s<d.length))return A.a(d,s)
B.a.j(a0,d[s])}}if(a0.length!==0)B.a.j(c,a0)
if(c.length<2)return A.b([a2],t.q)
q=new A.m1(a2,a,c)
b=A.pI(a1,B.bK,a3,a4,a6,e)
p=b==null?e:b.b
if(p==null)p=0.25
b=A.b([],t.n)
for(r=c.length,o=0;o<c.length;c.length===r||(0,A.j)(c),++o){n=c[o]
m=A.pI(a1,n,a3,a4,a6,e)
m=m==null?e:m.b
b.push(m==null?n.length*0.5:m)}l=B.a.bH(b,0,new A.m0(),t.i)+p*(c.length-1)
if(l<=a5)return A.b([a2],t.q)
k=B.c.ae(l/a5)
j=l/k
i=A.b([],t.q)
for(r=k-1,h=0,g=0,s=0;m=c.length,s<m;++s){m=s===h?0:p
if(!(s<b.length))return A.a(b,s)
f=b[s]
if(s>h){m=g+(m+f)
m=m>j&&m-j>j-g&&i.length<r}else m=!1
if(m){B.a.j(i,q.$2(h,s))
h=s
g=0}m=s===h?0:p
if(!(s<b.length))return A.a(b,s)
g+=m+b[s]}B.a.j(i,q.$2(h,m))
return i},
tn(a,b,c,d,e,f,g,h,i){var s,r,q,p,o={},n=a.iy(h),m=A.b([],t.q)
o.a=A.b([],t.X)
s=new A.oo(o,m,g,f,a,i,d,n)
for(r=new A.cU(b);r.l();){q=r.d
if(q===10||q===13||q===8232||q===8233){if(g)B.a.j(o.a,32)
else s.$0()
continue}p=o.a
B.a.j(p,q===9?32:q)}s.$0()
return A.x_(a,m,i,d,e,c,n,null)},
x_(a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.cb)
for(s=a2.length,r=0;r<a2.length;a2.length===s||(0,A.j)(a2),++r){q=a2[r]
p=A.pI(a1,q.a,a3,a4,a7,q)
if(p==null)return null
B.a.j(a0,p)}o=B.a.bH(a0,0,new A.ml(),t.i)
s=A.w(J.ic(a7))
n=a1.c
if(!(s>=0&&s<n.length))return A.a(n,s)
s=n[s].a
n=s.c
n===$&&A.h()
m=s.e
m===$&&A.h()
s=s.f
s===$&&A.h()
l=a8==null?(m/n- -s/n)/2:a8
s=t.n
k=A.b([],s)
for(n=A.pb(a0,0,t.hT),m=J.B(n.a),j=n.b,n=new A.be(m,j,A.q(n).i("be<1>")),i=a6>0,h=a6<0;n.l();){g=n.c
g=g>=0?new A.e(j+g,m.gn()):A.au(A.an())
f=g.b
e=f.a
d=f.b
A:{if(h){c=0
break A}if(i){c=o-d
break A}c=(o-d)/2
break A}b=(g.a+0.5)*a5+l
for(g=J.n(e),a=0;a<g.gk(e);a+=5)B.a.v(k,A.b([g.h(e,a),g.h(e,a+1),g.h(e,a+2)+c,g.h(e,a+3)+b,g.h(e,a+4)],s))}s=new Float32Array(A.N(k))
n=a0.length
return new A.k8(s,o,n*a5,n)},
iI:function iI(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e},
iJ:function iJ(a,b){this.a=a
this.b=b},
k8:function k8(a,b,c,d){var _=this
_.d=a
_.e=b
_.f=c
_.r=d},
m1:function m1(a,b,c){this.a=a
this.b=b
this.c=c},
m0:function m0(){},
oo:function oo(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ml:function ml(){},
qU(a){return new A.aM(a,new Uint8Array(0),0,0,0,0,0)},
uF(a){var s,r,q,p,o,n=A.b([],t.A),m=a.length,l=new A.eV(a,0,m)
while(l.b<m){s=l.A()
r=s&7
if(s>>>3===1&&r===2){q=l.ep()
for(p=q.c;q.b<p;){s=q.A()
o=s&7
if(s>>>3===3&&o===2)B.a.j(n,A.uE(q.ep()))
else q.T(0,o)}}else l.T(0,r)}return n},
uE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=new Uint8Array(0)
for(s=a.c,r=a.a,q=0,p=0,o=0,n=0,m=0,l=0;a.b<s;){k=a.A()
switch(k>>>3){case 1:q=a.A()
break
case 2:j=a.ac(0)
i=a.b
h=A.bU(r,i,i+j)
a.b+=j
f=h
break
case 3:p=a.A()
break
case 4:o=a.A()
break
case 5:g=a.A()
n=(g&1)===0?B.b.F(g,2):B.b.F(-(g+1),2)
break
case 6:g=a.A()
m=(g&1)===0?B.b.F(g,2):B.b.F(-(g+1),2)
break
case 7:l=a.A()
break
default:a.T(0,k&7)}}return new A.aM(q,f,p,o,n,m,l)},
aM:function aM(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eV:function eV(a,b,c){this.a=a
this.b=b
this.c=c},
iN:function iN(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=null},
iO:function iO(a,b){this.a=a
this.b=b},
qz(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i
for(s=e.b,r=e.a,q=f.length,p=a.$flags|0,o=0;o<s;++o){n=((d+o)*b+c)*4
m=o*r
for(l=0;l<r;++l,++m,n+=4){if(!(m>=0&&m<q))return A.a(f,m)
k=f[m]
p&2&&A.r(a)
j=a.length
if(!(n>=0&&n<j))return A.a(a,n)
a[n]=k
i=n+1
if(!(i<j))return A.a(a,i)
a[i]=k
i=n+2
if(!(i<j))return A.a(a,i)
a[i]=k
i=n+3
if(!(i<j))return A.a(a,i)
a[i]=k}}},
fK:function fK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bv:function bv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
iP:function iP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iS:function iS(){},
iR:function iR(){},
iQ:function iQ(a,b,c){this.a=a
this.b=b
this.c=c},
fL:function fL(a,b){this.a=a
this.$ti=b},
fh(a,b,c){return A.yd(a,t.dq.a(b),c)},
yd(d1,d2,d3){var s=0,r=A.a5(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0
var $async$fh=A.a6(function(d4,d5){if(d4===1){o.push(d5)
s=p}for(;;)switch(s){case 0:d0=A.b([],t.bs)
if(1>=d1.length){q=A.a(d1,1)
s=1
break}b2=d1[1]
b2.toString
b2=J.B(t.j.a(b2))
b3=t.p
while(b2.l()){b4=b2.gn()
b4.toString
d0.push(b3.a(b4))}if(2>=d1.length){q=A.a(d1,2)
s=1
break}b2=t.lH.a(d1[2])
b3=t.S
b5=t.kT
m=new A.iP(A.qw(d0,b2==null?null:J.bB(b2,t.N)),A.A(b3,t.ju),A.A(b3,t.hY),A.A(b5,t.dL))
b2=new A.c3(A.bz(d3,"stream",t.K),t.b6)
p=3
d0=t.W,b6=t.jv
case 6:s=8
return A.C(b2.l(),$async$fh)
case 8:if(!d5){s=7
break}l=b2.gn()
b7=l
b7.toString
k=A.w_(d0.a(b7))
j=null
i=!1
h=null
g=!1
f=null
e=!1
d=null
c=!1
b=null
b7=k instanceof A.hJ
if(b7){if(i)b8=j
else{i=!0
b9=k.a
j=b9
b8=b9}b=b8}if(b7){b7=b5.a(b)
m.d.a3(0,b7)
s=6
break}a=null
a0=null
b7=k instanceof A.hy
if(b7){if(g)c0=h
else{g=!0
c1=k.a
h=c1
c0=c1}a=c0
if(e)c2=f
else{e=!0
c3=k.b
f=c3
c2=c3}a0=c2}if(b7){b7=m.b
c4=b7.h(0,a)
if(c4==null){c4=A.A(b3,b6)
b7.m(0,a,c4)}a1=c4
for(b7=a0,c5=b7.length,c6=0;c6<b7.length;b7.length===c5||(0,A.j)(b7),++c6){a2=b7[c6]
J.ib(a1,a2.a,a2)}s=6
break}a3=null
a4=null
a5=null
a6=null
a7=null
b7=k instanceof A.hI
if(b7){if(c)c7=d
else{c=!0
c8=k.a
d=c8
c7=c8}a3=c7
if(g)c0=h
else{g=!0
c1=k.b
h=c1
c0=c1}a4=c0
a5=k.c
a6=k.d
if(e)c2=f
else{e=!0
c3=k.e
f=c3
c2=c3}a7=c2}if(b7){d2.$1([a3,A.wD(m.i6(a4,a5,a6,a7))])
s=6
break}a8=null
a9=null
b0=null
b7=k instanceof A.hD
if(b7){if(c)c7=d
else{c=!0
c8=k.a
d=c8
c7=c8}a8=c7
if(i)b8=j
else{i=!0
b9=k.b
j=b9
b8=b9}a9=b8
b0=k.c}s=b7?9:10
break
case 9:b1=A.wv(m,a9,b0)
b7=a8
c5=b1
s=11
return A.C(A.i7(b1.c,b1.a,b1.b),$async$fh)
case 11:c9=d5
d2.$1([b7,c5.a,c5.b,c9,c5.d])
s=6
break
case 10:s=6
break
case 7:n.push(5)
s=4
break
case 3:n=[2]
case 4:p=2
s=12
return A.C(b2.aB(),$async$fh)
case 12:s=n.pop()
break
case 5:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$fh,r)},
wv(a,b,c){var s,r
try{s=a.i1(b,c)
return s}catch(r){s=new Uint8Array(4)
return new A.fK(1,1,s,new Float64Array(0))}},
w_(a){var s,r,q,p,o=J.n(a),n=o.h(a,0)
A:{if("d"===n){s=o.h(a,1)
s.toString
A.w(s)
r=A.rU(a,2)
o=o.h(a,9)
o.toString
o=new A.hD(s,r,t.L.a(o))
break A}if("s"===n){s=o.h(a,1)
s.toString
A.w(s)
r=o.h(a,2)
r.toString
A.w(r)
q=o.h(a,3)
q.toString
A.w(q)
p=J.l(o.h(a,4),1)
o=o.h(a,5)
o.toString
o=new A.hI(s,r,q,p,t.L.a(o))
break A}if("f"===n){o=new A.hJ(A.rU(a,1))
break A}if("p"===n){s=o.h(a,1)
s.toString
A.w(s)
o=o.h(a,2)
o.toString
o=new A.hy(s,A.wC(t.j.a(o)))
break A}o=null
break A}return o},
wD(a){var s,r,q,p,o=[]
for(s=a.length,r=t.G,q=0;q<a.length;a.length===s||(0,A.j)(a),++q){p=a[q]
o.push(A.b([p.a,p.b,p.c,p.d,p.e,p.f,p.r],r))}return o},
wC(a){var s,r,q,p,o,n,m,l,k,j,i,h=A.b([],t.A)
for(s=J.bB(a,t.W),r=s.$ti,s=new A.a8(s,s.gk(0),r.i("a8<y.E>")),q=t.p,r=r.i("y.E");s.l();){p=s.d
if(p==null)p=r.a(p)
o=J.n(p)
n=o.h(p,0)
n.toString
A.w(n)
m=o.h(p,1)
m.toString
q.a(m)
l=o.h(p,2)
l.toString
A.w(l)
k=o.h(p,3)
k.toString
A.w(k)
j=o.h(p,4)
j.toString
A.w(j)
i=o.h(p,5)
i.toString
A.w(i)
p=o.h(p,6)
p.toString
h.push(new A.aM(n,m,l,k,j,i,A.w(p)))}return h},
rU(a,b){var s,r,q,p,o,n=J.n(a),m=n.h(a,b)
m.toString
A.w(m)
s=n.h(a,b+1)
s.toString
A.w(s)
r=J.l(n.h(a,b+2),1)
q=n.h(a,b+3)
q.toString
A.w(q)
p=n.h(a,b+4)
p.toString
A.w(p)
o=n.h(a,b+5)
o.toString
A.w(o)
n=n.h(a,b+6)
n.toString
return new A.eY([p,q,r,A.w(n),o,m,s])},
lI:function lI(){},
hD:function hD(a,b,c){this.a=a
this.b=b
this.c=c},
hI:function hI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hJ:function hJ(a){this.a=a},
hy:function hy(a,b){this.a=a
this.b=b},
yP(a){var s,r,q,p,o=A.b([],t.m1)
for(s=0,r=1,q=0;q<a.length;++q){p=A.b7(B.bJ,a[q])
if(p===1||p===2||p===r)continue
if(r===1){r=p
continue}B.a.j(o,new A.ew(s,q,r))
r=p
s=q}if(J.id(a))B.a.j(o,new A.ew(s,a.length,r))
return o},
yG(a){var s,r
if(!(a<175))return A.a(B.E,a)
s=B.E[a]
A:{if("Zyyy"===s||"Zinh"===s||"Zzzz"===s){r=B.a7
break A}if("Hira"===s||"Kana"===s||"Hrkt"===s){r=B.ch
break A}if("Laoo"===s){r=B.cs
break A}if("Yiii"===s){r=B.cq
break A}if("Nkoo"===s){r=B.cw
break A}if("Vaii"===s){r=B.cm
break A}if("Deva"===s){r=B.c5
break A}if("Beng"===s){r=B.c4
break A}if("Guru"===s){r=B.cg
break A}if("Gujr"===s){r=B.cf
break A}if("Orya"===s){r=B.cn
break A}if("Taml"===s){r=B.cu
break A}if("Telu"===s){r=B.ct
break A}if("Knda"===s){r=B.ci
break A}if("Mlym"===s){r=B.ck
break A}if("Mymr"===s){r=B.cl
break A}r=A.b([s.toLowerCase()],t.s)
break A}r=A.Y(r,t.N)
r.push("DFLT")
r.push("dflt")
r.push("latn")
return r},
ew:function ew(a,b,c){this.a=a
this.b=b
this.c=c},
vq(a,b){var s,r,q,p,o,n,m,l,k,j=a.length,i=A.ag(j,0,!1,t.S)
for(s=-1,r=0,q=0;p=a.length,q<p;++q){o=A.tm(a[q].a)
A:{if(1===o){p=-1
break A}if(4===o){p=1
break A}if(3===o){p=2
break A}if(2===o||5===o){p=3
break A}if(6===o){p=4
break A}if(7===o){p=5
break A}p=0
break A}if(p<0)continue
if(!(r>=0&&r<7))return A.a(B.aM,r)
n=B.aM[r][p]
p=n.a
if(p!==0&&s>=0)B.a.m(i,s,p)
B.a.m(i,q,n.b)
r=n.c
s=q}for(q=0;q<p;++q){if(!(q<j))return A.a(i,q)
m=i[q]
if(m!==0){l=a[q]
k=l.c
if(!(m<b.length))return A.a(b,m)
l.c=(k|b[m])>>>0}}},
vY(a,b,c){var s
if(!(b<175))return A.a(B.E,b)
s=new A.hT(B.eP.u(0,B.E[b]))
s.eV(a,b,c,{})
return s},
ru(a,b){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q.a===b)return q.e}return 0},
rt(a,b,c,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.b([],t.jn)
for(s=t.cF,r=0;r<a1;++r)d.push(A.b([],s))
q=a.ip(b)
if(q==null)return d
p=new A.lz(a,a0,d,a1)
o=q.b
if(o!=null){n=a.eg(o)
p.$4(o,B.a.ei(c,new A.lA(n),new A.lB(n)).b,1,!0)}for(s=c.length,m=q.a,l=0;l<c.length;c.length===s||(0,A.j)(c),++l){k=c[l]
j=B.a.ei(m,new A.lC(a,k),new A.lD())
if(j<0)continue
p.$4(j,k.b,k.e,!k.d)}for(s=d.length,l=0;l<d.length;d.length===s||(0,A.j)(d),++l){i=d[l]
B.a.aF(i,new A.lE())
for(h=i.length-1;h>0;h=g){g=h-1
m=i.length
if(!(g<m))return A.a(i,g)
f=i[g]
if(!(h<m))return A.a(i,h)
e=i[h]
if(f.a!==e.a)continue
f.b=(f.b|e.b)>>>0
f.c=B.aj.cS(f.c,e.c)
f.d=B.aj.cS(f.d,e.d)
B.a.bM(i,h)}}return d},
k7:function k7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hd:function hd(a,b){this.a=a
this.b=b},
k9:function k9(){},
bw:function bw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
b4:function b4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hT:function hT(a){var _=this
_.a=a
_.f=_.e=_.d=_.c=$},
lF:function lF(a,b){this.a=a
this.b=b},
lG:function lG(a){this.a=a},
lz:function lz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lA:function lA(a){this.a=a},
lB:function lB(a){this.a=a},
lC:function lC(a,b){this.a=a
this.b=b},
lD:function lD(){},
lE:function lE(){},
b7(a,b){var s,r,q,p,o=a.length,n=(o/3|0)-1
for(s=0;s<=n;){r=B.b.I(s+n,1)
q=r*3
if(!(q<o))return A.a(a,q)
if(b<a[q])n=r-1
else{p=q+1
if(!(p<o))return A.a(a,p)
if(b>a[p])s=r+1
else{p=q+2
if(!(p<o))return A.a(a,p)
return a[p]}}}return 0},
fg(a,b,c){var s,r,q,p,o=a.length,n=B.b.a1(o,b)-1
for(s=0;s<=n;){r=B.b.I(s+n,1)
q=r*b
if(!(q<o))return A.a(a,q)
p=a[q]
if(c<p)n=r-1
else if(c>p)s=r+1
else return q}return-1},
ym(a){var s=A.b7(B.a2,a)
return s>=1&&s<=3},
tm(a){var s,r=A.b7(B.bG,a)
if(r===8)return 0
if(r!==0)return r
s=A.b7(B.a2,a)
return s===1||s===3||s===5?1:0},
xW(a){var s,r,q,p,o=a-44032
if(o>=0&&o<11172){s=B.b.P(o,28)
return s!==0?new A.e(a-s,4519+s):new A.e(4352+B.b.F(o,588),4449+B.b.F(B.b.P(o,588),28))}r=A.fg(B.T,3,a)
if(r<0)q=null
else{q=r+1
if(!(q<6243))return A.a(B.T,q)
q=B.T[q]
p=r+2
if(!(p<6243))return A.a(B.T,p)
p=new A.e(q,B.T[p])
q=p}return q},
xN(a,b){var s,r,q,p,o,n,m,l,k,j=a-4352,i=b-4449
if(j>=0&&j<19&&i>=0&&i<21)return 44032+(j*21+i)*28
s=a-44032
r=b-4519
if(s>=0&&s<11172&&B.b.P(s,28)===0&&r>0&&r<28)return a+r
for(q=0,p=960;q<=p;){o=B.b.I(q+p,1)
n=o*3
if(!(n<2883))return A.a(B.M,n)
m=B.M[n]
l=n+1
if(!(l<2883))return A.a(B.M,l)
k=B.M[l]
if(a>=m)l=a===m&&b<k
else l=!0
if(l)p=o-1
else if(a>m||b>k)q=o+1
else{l=n+2
if(!(l<2883))return A.a(B.M,l)
return B.M[l]}}return null},
Z:function Z(a,b){this.a=a
this.b=b},
qk(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a9.length,a3=a2/12|0,a4=a3*4,a5=new Float32Array(a4),a6=new Float32Array(256),a7=new Int32Array(256)
for(s=a8.length,r=0;r<a3;++r){q=r*12
p=q+4
if(!(p<a2))return A.a(a9,p)
o=B.c.N(a9[p])
p=q+5
if(!(p<a2))return A.a(a9,p)
for(p=o+B.c.N(a9[p]),n=o,m=1/0,l=1/0,k=-1/0,j=-1/0;n<p;++n){i=n*4
if(!(i>=0&&i<s))return A.a(a8,i)
h=a8[i]
m=Math.min(m,h)
k=Math.max(k,h);++i
if(!(i<s))return A.a(a8,i)
i=a8[i]
l=Math.min(l,i)
j=Math.max(j,i)}p=r*4
if(!(p<a4))return A.a(a5,p)
a5[p]=m
i=p+1
if(!(i<a4))return A.a(a5,i)
a5[i]=l
i=p+2
if(!(i<a4))return A.a(a5,i)
a5[i]=k
p+=3
if(!(p<a4))return A.a(a5,p)
a5[p]=j
g=B.c.U(l/4096*16)
if(g<0)f=0
else f=g>=16?15:g
p=j/4096*16
i=k/4096*16
h=m/4096*16
for(;;){g=B.c.U(p)
if(g<0)e=0
else e=g>=16?15:g
if(!(f<=e))break
g=B.c.U(h)
if(g<0)d=0
else d=g>=16?15:g
e=f*16
for(;;){g=B.c.U(i)
if(g<0)c=0
else c=g>=16?15:g
if(!(d<=c))break
g=e+d
if(!(g>=0&&g<256))return A.a(a7,g)
c=a7[g]
if(!(g<256))return A.a(a7,g)
a7[g]=c+1
c=a6[g]
if(!(q<a2))return A.a(a9,q)
c=Math.max(c,a9[q])
if(!(g<256))return A.a(a6,g)
a6[g]=c;++d}++f}}b=new Float32Array(257)
for(g=0;g<256;g=a){a=g+1
a2=b[g]
s=a7[g]
if(!(a<257))return A.a(b,a)
b[a]=a2+s}a2=B.c.N(b[256])
a0=new Float32Array(a2)
a1=new Int32Array(256)
for(r=0;r<a3;++r){s=r*4
p=s+1
if(!(p<a4))return A.a(a5,p)
g=B.c.U(a5[p]/4096*16)
if(g<0)f=0
else f=g>=16?15:g
p=s+3
if(!(p<a4))return A.a(a5,p)
i=s+2
for(;;){g=B.c.U(a5[p]/4096*16)
if(g<0)h=0
else h=g>=16?15:g
if(!(f<=h))break
if(!(s<a4))return A.a(a5,s)
g=B.c.U(a5[s]/4096*16)
if(g<0)d=0
else d=g>=16?15:g
if(!(i<a4))return A.a(a5,i)
h=f*16
for(;;){g=B.c.U(a5[i]/4096*16)
if(g<0)e=0
else e=g>=16?15:g
if(!(d<=e))break
g=h+d
if(!(g>=0&&g<257))return A.a(b,g)
e=B.c.N(b[g])
if(!(g<256))return A.a(a1,g)
c=a1[g]
if(!(g<256))return A.a(a1,g)
a1[g]=c+1
c=e+c
if(!(c>=0&&c<a2))return A.a(a0,c)
a0[c]=r;++d}++f}}return new A.ik(a5,b,a0,a6)},
ik:function ik(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
de:function de(a,b,c){this.a=a
this.b=b
this.c=c},
bb:function bb(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=""
_.as=_.Q=null},
ca:function ca(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ve(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.d2)
for(s=b.d.ga7(),s=s.gp(s),r=t.u,q=t.j,p=t.s,o=t.G;s.l();){n=s.gn()
m=n.a
l=n.b
n=new A.i_(m)
l=q.b(l)?l:B.a4
k=J.n(l)
j=k.gB(l)?null:k.gt(l)
n.b=r.a(A.t(k.gk(l)>1?k.h(l,1):null))
n.c=r.a(A.t(typeof j=="string"?A.b([j,A.b(["accumulated"],p),A.b(["get",m],p)],o):j))
i.push(n)}i=new A.jR(b,i,new A.z(B.e,B.e),A.A(t.S,t.el))
i.eQ(a,b)
return i},
io:function io(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i_:function i_(a){this.a=a
this.c=this.b=$},
bc:function bc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=0},
jR:function jR(a,b,c,d){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=1
_.f=d},
jT:function jT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jS:function jS(a){this.a=a},
ql(a,b,c,d,e,f,g,h,i){f.byteLength
return new A.fr(h,i,a,b,c,d,e,f,g)},
uy(a,b,c){var s,r,q,p,o,n=A.b([],t.n),m=A.b([],t.X),l=new A.hh(13,4096/c,n,m)
for(s=b.length,r=0;q=r+2,q<s;r+=3){if(!(r<s))return A.a(b,r)
p=b[r]
o=r+1
if(!(o<s))return A.a(b,o)
l.dW(0,a,p,b[o],b[q])}return new A.e(new Float32Array(A.N(n)),new Uint32Array(A.N(m)))},
fr:function fr(a,b,c,d,e,f,g,h,i){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.x=e
_.y=f
_.z=g
_.a=h
_.b=i},
fF:function fF(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
it:function it(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iu:function iu(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
qv(a,b,c,d,e,f){var s,r=A.b([],t.hu),q=A.b([],t.r),p=c!=null,o=b==null,n=Math.min(128,(o?128:b)*4096/512)
o=o?128:b
s=d==null?null:A.mJ(d)
o=new A.bI(f,e,s,new A.z(B.e,B.e),r,p,q,n,o*4096/512)
o.de(a)
if(p)o.x=A.ve(q,c)
return o},
uD(a){var s,r,q,p,o,n,m=a.length,l=m-2
if(!(l>=0))return A.a(a,l)
s=a[l]
l=m-1
if(!(l>=0))return A.a(a,l)
r=a[l]
for(q=0,p=0;p<m;p+=2,r=o,s=n){l=p+1
if(!(l<m))return A.a(a,l)
o=a[l]
n=a[p]
q+=s*o-n*r}return q},
fI(a){var s,r,q,p,o,n,m,l,k,j,i=J.n(a),h=i.gk(a)*2,g=new Float64Array(h)
for(i=i.gp(a),s=t.j,r=0;i.l();){q=i.gn()
if(!s.b(q)||J.T(q)<2)continue
p=J.n(q)
o=p.gk(q)>=2
if(o){n=p.h(q,0)
m=p.h(q,1)}else{n=null
m=null}if(!o)throw A.f(A.bt("Pattern matching error"))
if(typeof n!="number"||typeof m!="number")continue
l=r+1
if(!(r<h))return A.a(g,r)
g[r]=(n+180)/360
r=l+1
k=Math.sin(m*3.141592653589793/180)
j=0.5-0.25*Math.log((1+k)/(1-k))/3.141592653589793
if(isNaN(j))p=k>0?0:1
else p=B.c.G(j,0,1)
if(!(l<h))return A.a(g,l)
g[l]=p}return r===h?g:A.bG(g,0,r)},
bI:function bI(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=0
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=null
_.y=h
_.z=i},
iG:function iG(a,b,c){this.a=a
this.b=b
this.c=c},
iF:function iF(a){this.a=a},
iH:function iH(a,b){this.a=a
this.b=b},
hH:function hH(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hN:function hN(a){this.a=a},
dF:function dF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iX:function iX(){},
fM(a,b){var s=new A.iZ(),r=s.$1(a)
s=s.$1(b)
if(typeof s!=="number")return s.ag()
if(typeof r!=="number")return r.af()
return r+s*4096},
uH(a){var s,r,q,p,o,n,m,l
A:{s=a instanceof A.bF
r=null
q=!1
if(s){p=a.cx==null
if(p){r=!a.dx
q=r}o=p}else{p=null
o=!1}if(q){q=0
break A}if(s)q=o?r:!a.dx
else q=!1
if(q){q=2
break A}if(a instanceof A.dg){q=3
break A}if(a instanceof A.cK){q=6
break A}q=a instanceof A.dw
n=null
m=!1
l=!1
if(q)if(s?p:a.cy==null){n=a.id==null
l=n
m=!0}if(l){q=1
break A}if(q)l=m?n:a.id==null
else l=!1
if(l){q=4
break A}if(q){q=5
break A}q=-1
break A}return q},
qC(a,b){var s,r
if(a==null)s=null
else{if(!(b<a.length))return A.a(a,b)
s=a[b]}A:{if(0===s){r=0
break A}if(1===s){r=127
break A}if(3===s){r=1
break A}if(4===s){r=2
break A}if(5===s){r=125
break A}if(6===s){r=126
break A}r=64
break A}return r},
qD(f7,f8,f9,g0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5=null,f6=new A.z(B.e,B.e)
f6.a=g0
s=A.A(t.S,t.ke)
for(r=f8.length,q=t.hD,p=0;p<f8.length;f8.length===r||(0,A.j)(f8),++p){o=f8[p]
n=o.a
m=s.h(0,n)
if(m==null){m=A.b([],q)
s.m(0,n,m)
n=m}else n=m
B.a.j(n,o)}l=new A.aQ(new Float64Array(16384))
k=new A.j0(new Uint32Array(16384))
j=A.b([],t.cm)
r=t.X
i=A.b([],r)
q=f7.ay
n=q.length+1
h=new Int32Array(n)
g=A.b([],t.iv)
for(m=t.dn,f=t.if,e=t.n,d=0,c=0,b=0;a=q.length,b<a;++b){a=k.b
if(!(b<n))return A.a(h,b)
h[b]=a
a0=q[b]
a1=A.uH(a0)
if(a1<0)continue
a=s.h(0,a0.b)
if(a==null)a=B.an
a2=a.length
a3=a1!==0
a4=a1*16384
a5=a1!==1
a6=a1===5
a7=a1!==3
a8=a1===6
a9=a1!==4
b0=a1===2
b1=a0 instanceof A.dg
p=0
for(;p<a.length;a.length===a2||(0,A.j)(a),++p){o=a[p]
b2=o.b
b3=!a7||a8
if(!b3&&b2.d.length===0)continue
if(b3&&b2.b.length===0)continue
b4=j.length
if(b4-c>=80){B.a.v(i,A.b([d,k.b-d,c],r))
d=k.b
c=j.length
b4=c}b5=b4-c
b4=o.c
B.a.j(j,new A.e(b,b4))
b6=B.b.F(l.b,6)
b7=b2.b
b8=!a5||!a9||a6
b9=b8?b2.c:f5
c0=b8?b2.f:f5
c1=b8?b2.e:f5
c2=!1
if(a6)if(c0==null){m.a(a0)
c3=a0.dy!=null||a0.fx.length!==0
c2=c3}c4=b8?b2.r:f5
c3=b7.length
c5=c3/2|0
if(b3){if(b1){c6=a0.db?0:1
c7=c6+(a0.dx?0:2)
f6.sa8(b4==null?B.e:b4)
b4=a0.dy
b4=b4==null?f5:b4.$1(f6)
if(!(typeof b4=="number"))if(typeof b4=="string")b4=A.M(b4)
else if(A.G(b4))b4=b4?1:0
else b4=f5
if(b4==null)b4=0
c8=Math.max(0,b4)}else{c7=0
c8=0}for(b4=b5+a4,c9=0;c9<c5;++c9){d0=B.b.F(l.b,6)
for(c6=c9*2,d1=c6+1,d2=0;d2<4;++d2){d3=B.bN[d2]
if(!(c6<c3))return A.a(b7,c6)
d4=b7[c6]
if(!(d1<c3))return A.a(b7,d1)
l.ai(d4,b7[d1],A.fM(d3.a,d3.b),c8)
l.aI(b4,c7)}for(d2=0;d2<6;++d2)k.j(0,d0+B.cp[d2])}continue}d5=!a5||!a9||a6?0:f9
if(d5>0){d6=A.b([],e)
b4=A.b([],r)
d7=new A.hh(8,4096/d5,d6,b4)
c6=c5*8
d8=new Float32Array(c6)
for(d1=c1==null,d3=!d1,d4=c0==null,d9=!d4,e0=b9==null,e1=!e0,c9=0;c9<c5;++c9){e2=c9*8
e3=c9*2
if(!(e3<c3))return A.a(b7,e3)
e4=b7[e3]
if(!(e2<c6))return A.a(d8,e2)
d8[e2]=e4
e4=e2+1
e5=e3+1
if(!(e5<c3))return A.a(b7,e5)
e6=b7[e5]
if(!(e4<c6))return A.a(d8,e4)
d8[e4]=e6
if(e1){e4=e2+2
e6=b9.length
if(!(e3<e6))return A.a(b9,e3)
e7=b9[e3]
if(!(e4<c6))return A.a(d8,e4)
d8[e4]=e7
e7=e2+3
if(!(e5<e6))return A.a(b9,e5)
e6=b9[e5]
if(!(e7<c6))return A.a(d8,e7)
d8[e7]=e6}if(d9){e4=e2+4
e6=c0.length
if(!(e3<e6))return A.a(c0,e3)
e7=c0[e3]
if(!(e4<c6))return A.a(d8,e4)
d8[e4]=e7
e7=e2+5
if(!(e5<e6))return A.a(c0,e5)
e5=c0[e5]
if(!(e7<c6))return A.a(d8,e7)
d8[e7]=e5}if(d3){e4=e2+6
e5=e3+(c2?1:0)
e6=c1.length
if(!(e5<e6))return A.a(c1,e5)
e5=c1[e5]
if(!(e4<c6))return A.a(d8,e4)
d8[e4]=e5
if(c2){e4=e2+4
if(!(e3<e6))return A.a(c1,e3)
e3=c1[e3]
if(!(e4<c6))return A.a(d8,e4)
d8[e4]=e3}}e2+=7
e3=A.qC(c4,c9)
if(!(e2<c6))return A.a(d8,e2)
d8[e2]=e3}e8=b2.d
for(c3=e8.length,e9=0;c6=e9+2,c6<c3;e9+=3){if(!(e9<c3))return A.a(e8,e9)
d3=e8[e9]
d9=e9+1
if(!(d9<c3))return A.a(e8,d9)
d7.dW(0,d8,d3,e8[d9],e8[c6])}for(c3=b5+a4,c9=0;c6=d6.length,c9<(c6/8|0);++c9){f0=c9*8
if(!(f0<c6))return A.a(d6,f0)
d3=d6[f0]
d9=f0+1
if(!(d9<c6))return A.a(d6,d9)
d9=d6[d9]
if(e0)c6=0
else{e1=f0+2
if(!(e1<c6))return A.a(d6,e1)
e1=d6[e1]
e2=f0+3
if(!(e2<c6))return A.a(d6,e2)
e2=A.fM(e1,d6[e2])
c6=e2}if(c2){e1=f0+4
if(!(e1<d6.length))return A.a(d6,e1)
e1=d6[e1]}else if(d4)e1=0
else{e1=f0+4
e2=d6.length
if(!(e1<e2))return A.a(d6,e1)
e1=d6[e1]
e3=f0+5
if(!(e3<e2))return A.a(d6,e3)
e3=A.fM(e1,d6[e3])
e1=e3}l.ai(d3,d9,c6,e1)
e1=f0+7
if(!(e1<d6.length))return A.a(d6,e1)
e1=B.b.G(B.c.M(d6[e1]),0,127)
if(d1)c6=0
else{c6=f0+6
if(!(c6<d6.length))return A.a(d6,c6)
c6=d6[c6]}l.aI(c3+e1*131072,c6)}for(c3=b4.length,d2=0;d2<b4.length;b4.length===c3||(0,A.j)(b4),++d2)k.j(0,b6+b4[d2])
continue}for(b4=c1==null,c6=b5+a4,d1=c0==null,d3=b9==null,c9=0;c9<c5;++c9){d4=c9*2
if(!(d4<c3))return A.a(b7,d4)
d9=b7[d4]
e0=d4+1
if(!(e0<c3))return A.a(b7,e0)
e1=b7[e0]
if(d3)e2=0
else{e2=b9.length
if(!(d4<e2))return A.a(b9,d4)
e3=b9[d4]
if(!(e0<e2))return A.a(b9,e0)
e3=A.fM(e3,b9[e0])
e2=e3}if(c2){if(!(d4<c1.length))return A.a(c1,d4)
e0=c1[d4]}else if(d1)e0=0
else{e3=c0.length
if(!(d4<e3))return A.a(c0,d4)
e4=c0[d4]
if(!(e0<e3))return A.a(c0,e0)
e0=A.fM(e4,c0[e0])}l.ai(d9,e1,e2,e0)
e0=A.qC(c4,c9)
if(b4)d4=0
else{d4+=c2?1:0
if(!(d4<c1.length))return A.a(c1,d4)
d4=c1[d4]}l.aI(c6+e0*131072,d4)}for(b4=b2.d,c3=b4.length,d2=0;d2<c3;++d2)k.j(0,b6+b4[d2])
f1=b2.a
if((!a3||b0)&&f1!=null&&f.a(a0).db!=null){f2=i.length/3|0
if(g.length!==0&&B.a.gD(g).a===b&&B.a.gD(g).b===f2)f3=B.a.gD(g).c
else{B.a.j(g,new A.J(b,f2,A.b([],r)))
f3=B.a.gD(g).c}for(b4=f1.length,d2=0;d2<b4;++d2)B.a.j(f3,b6+f1[d2])}}}q=k.b
if(q===0)return f5
if(!(a<n))return A.a(h,a)
h[a]=q
B.a.v(i,A.b([d,q-d,c],r))
f4=A.b([],r)
for(q=g.length,p=0;p<g.length;g.length===q||(0,A.j)(g),++p){n=g[p]
f3=n.c
m=J.n(f3)
if(m.gB(f3))continue
B.a.v(f4,A.b([n.a,n.b,k.b,m.gk(f3)],r))
for(n=m.gp(f3);n.l();)k.j(0,n.gn())}r=new Float32Array(A.N(A.bG(l.a,0,l.b)))
q=B.p.E(k.a,0,k.b)
n=new Int32Array(A.N(i))
m=new Int32Array(A.N(f4))
r.byteLength
return new A.iY(m,h,j,n,r,q)},
iY:function iY(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.r=c
_.w=d
_.a=e
_.b=f},
iZ:function iZ(){},
ja:function ja(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=!1
_.e=d},
jb:function jb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
to(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.b([],t.k9),c=t.N,b=t.S,a=A.A(c,b),a0=A.A(c,b),a1=new A.oq()
for(c=J.B(a2),b=t.Y;c.l();){s=c.gn()
r=A.b([B.a.gt(s.x)],b)
q=s.c
p=a1.$3$end(q,B.a.gt(r),!1)
o=a1.$3$end(q,B.a.gD(r),!0)
n=a0.h(0,p)
m=a.h(0,o)
l=n!=null
if(l&&m!=null&&n!==m){s=d.length
if(n>>>0!==n||n>=s)return A.a(d,n)
l=d[n]
l.toString
if(m>>>0!==m||m>=s)return A.a(d,m)
s=d[m]
s.toString
l=l.b
B.a.v(l,r)
B.a.v(l,s.b)
B.a.m(d,m,null)
a0.a3(0,p)
a.a3(0,o)
a0.m(0,a1.$3$end(q,B.a.gD(l),!0),n)}else if(l){if(n>>>0!==n||n>=d.length)return A.a(d,n)
B.a.v(d[n].b,r)
a0.a3(0,p)
a0.m(0,o,n)}else if(m!=null){if(m>>>0!==m||m>=d.length)return A.a(d,m)
B.a.el(d[m].b,0,r)
a.a3(0,o)
a.m(0,p,m)}else{B.a.j(d,new A.e(s,r))
a.m(0,p,d.length-1)
a0.m(0,o,d.length-1)}}c=A.b([],t.gw)
for(s=d.length,q=t.fe,l=t.iu,k=0;k<d.length;d.length===s||(0,A.j)(d),++k){j=d[k]
if(q.b(j)){i=j.a
h=A.b([A.wZ(l.a(j.b))],b)
g=i.x
f=A.F(g)
e=new A.bQ(g,1,null,f.i("bQ<1>"))
e.cZ(g,1,null,f.c)
B.a.v(h,e)
i.siL(h)
c.push(i)}}return c},
wZ(a){var s,r,q,p,o,n=J.n(a)
if(n.gk(a)===1)return n.gt(a)
s=A.Y(n.gt(a),t.i)
for(n=n.T(a,1),r=n.$ti,n=new A.a8(n,n.gk(0),r.i("a8<X.E>")),r=r.i("X.E");n.l();){q=n.d
if(q==null)q=r.a(q)
p=A.ae(q)
o=new A.bQ(q,2,null,p.i("bQ<y.E>"))
o.cZ(q,2,null,p.i("y.E"))
B.a.v(s,o)}return new Float32Array(A.N(s))},
xK(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=4096,f={},e=new A.mH(),d=A.b([],t.Y)
f.a=null
s=new A.mG(f,d)
for(r=a.length,q=t.n,p=2;p<r;p+=2){o=a[p-2]
n=a[p-1]
m=a[p]
l=p+1
if(!(l<r))return A.a(a,l)
k=a[l]
l=o<0
if(l&&m<0)continue
if(l){n=e.$1(n+(k-n)*((0-o)/(m-o)))
o=0}else if(m<0){k=e.$1(n+(k-n)*((0-o)/(m-o)))
m=0}if(typeof n!=="number")return n.aO()
l=n<0
if(l){if(typeof k!=="number")return k.aO()
j=k<0}else j=!1
if(j)continue
if(l){if(typeof k!=="number")return k.ar()
o=e.$1(o+(m-o)*((0-n)/(k-n)))
n=0}else{if(typeof k!=="number")return k.aO()
if(k<0){m=e.$1(o+(m-o)*((0-n)/(k-n)))
k=0}}if(typeof o!=="number")return o.b4()
l=o>=4096
if(l){if(typeof m!=="number")return m.b4()
j=m>=4096}else j=!1
if(j)continue
if(l){if(typeof m!=="number")return m.ar()
n=e.$1(n+(k-n)*((4096-o)/(m-o)))
o=g}else{if(typeof m!=="number")return m.b4()
if(m>=4096){k=e.$1(n+(k-n)*((4096-o)/(m-o)))
m=g}}if(typeof n!=="number")return n.b4()
l=n>=4096
if(l){if(typeof k!=="number")return k.b4()
j=k>=4096}else j=!1
if(j)continue
if(l){if(typeof k!=="number")return k.ar()
o=e.$1(o+(m-o)*((4096-n)/(k-n)))
n=g}else{if(typeof k!=="number")return k.b4()
if(k>=4096){m=e.$1(o+(m-o)*((4096-n)/(k-n)))
k=g}}i=f.a
l=!0
if(i!=null){j=i.length
h=j-2
if(!(h>=0))return A.a(i,h)
if(i[h]===o){l=j-1
if(!(l>=0))return A.a(i,l)
l=i[l]!==n}}if(l){s.$0()
l=f.a=A.b([o,n],q)}else l=i
B.a.v(l,A.b([m,k],q))}s.$0()
return d},
pC(a){var s,r,q,p,o,n
for(s=a.length,r=0,q=2;q<s;q+=2){p=a[q]-a[q-2]
o=q+1
if(!(o<s))return A.a(a,o)
n=a[o]-a[q-1]
r+=Math.sqrt(p*p+n*n)}return r},
yp(a,b,c,d,e,f,g){var s,r,q,p=a.length
if(0>=p)return A.a(a,0)
s=a[0]
r=!0
if(s!==0)if(s!==4096){if(1>=p)return A.a(a,1)
p=a[1]
p=p===0||p===4096
r=p}p=b/4
if(b-c<p)b=c+p
q=A.pF(a,r?B.c.P(b/2*g,b):B.c.P((c/2+d)*g,b),b,c,e,f)
if(q.length===0&&!r)return A.pF(a,A.pC(a)/2,b,c,e,f)
return q},
pF(a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a7/2,a=A.pC(a4),a0=A.b([],t.eL),a1=isFinite(a6),a2=a1?a5-a6:a5,a3=a1?a6:0
a1=!a1
s=a8!==0
r=a4.length
q=0
p=!1
o=2
for(;;){if(!(o<r&&!p))break
n=o-2
if(!(n<r))return A.a(a4,n)
m=a4[n]
n=o-1
if(!(n<r))return A.a(a4,n)
l=a4[n]
if(!(o<r))return A.a(a4,o)
k=a4[o]
n=o+1
if(!(n<r))return A.a(a4,n)
j=k-m
n=a4[n]-l
i=Math.sqrt(j*j+n*n)
for(h=q+i;g=a2+a3,g<h;a2=g){f=(g-q)/i
e=B.c.L(m+j*f)
d=B.c.L(l+n*f)
c=!1
if(e>=0)if(e<4096)if(d>=0)if(d<4096)if(g-b>=0)if(g+b<=a)c=!s||A.wl(a4,B.b.F(o,2)-1,e,d,a7,a8,a9)
if(c)B.a.j(a0,new A.J(e,d,Math.atan2(n,j)))
if(a1){a2=g
p=!0
break}}o+=2
q=h}return a0},
wl(a,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(a3===0)return!0
s=new A.lY(a)
r=new A.lZ(a)
q=new A.lX()
p=a0+1
for(o=-a3/2,n=a2,m=a1,l=0;l>o;){--p
if(p<0)return!1
k=q.$4(s.$1(p),r.$1(p),m,n)
if(typeof k!=="number")return A.ac(k)
l-=k
m=s.$1(p)
n=r.$1(p)}j=p+1
o=q.$4(s.$1(p),r.$1(p),s.$1(j),r.$1(j))
if(typeof o!=="number")return A.ac(o)
l+=o
i=A.b([],t.I)
h=a.length/2|0
for(o=a3/2,p=j,g=0;l<o;p=j){j=p+1
if(j>=h)return!1
k=r.$1(p)
f=p-1
e=r.$1(f)
if(typeof k!=="number")return k.ar()
if(typeof e!=="number")return A.ac(e)
d=s.$1(p)
f=s.$1(f)
if(typeof d!=="number")return d.ar()
if(typeof f!=="number")return A.ac(f)
c=Math.atan2(k-e,d-f)
f=r.$1(j)
d=r.$1(p)
if(typeof f!=="number")return f.ar()
if(typeof d!=="number")return A.ac(d)
e=s.$1(j)
k=s.$1(p)
if(typeof e!=="number")return e.ar()
if(typeof k!=="number")return A.ac(k)
b=Math.abs(B.c.P(c-Math.atan2(f-d,e-k)+9.42477796076938,6.283185307179586)-3.141592653589793)
B.a.j(i,new A.e(l,b))
g+=b
while(l-B.a.gt(i).a>a4)g-=B.a.bM(i,0).b
if(g>a5)return!1
k=q.$4(s.$1(p),r.$1(p),s.$1(j),r.$1(j))
if(typeof k!=="number")return A.ac(k)
l+=k}return!0},
pM(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a6?0.6*a0:0
for(s=a.length,r=2*a0,q=t.Y,p=0;p<a.length;a.length===s||(0,A.j)(a),++p){o=a[p]
n=b?A.b([o],q):A.xK(o)
m=n.length
l=0
for(;l<n.length;n.length===m||(0,A.j)(n),++l){k=n[l]
j=b?A.pF(k,A.pC(k)/2,1/0,a1,c,a2):A.yp(k,a5,a1,r,c,a2,a3)
for(i=j.length,h=0;h<j.length;j.length===i||(0,A.j)(j),++h){g=j[h]
f=g.a
e=g.b
if(b)d=!(f>=0&&f<4096&&e>=0&&e<4096)
else d=!1
if(d)continue
a4.$4(f,e,g.c,k)}}}},
tv(a,b,c,d){var s,r,q,p,o,n=b.d/2,m=b.c,l=a.h(0,m)
if(l==null){l=A.b([],t.I)
a.m(0,m,l)}for(m=l.length,s=n*n,r=0;r<m;++r){q=l[r]
p=q.a-c
o=q.b-d
if(p*p+o*o<s)return!0}B.a.j(l,new A.e(c,d))
return!1},
cP:function cP(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
oq:function oq(){},
mH:function mH(){},
mG:function mG(a,b){this.a=a
this.b=b},
lY:function lY(a){this.a=a},
lZ:function lZ(a){this.a=a},
lX:function lX(){},
xV(a){var s,r,q,p,o,n,m,l,k=A.b([],t.e),j=new A.jA(a)
try{for(o=a.length;j.b<o;){s=j.A()
n=j.b
m=s
if(typeof m!=="number")return A.ac(m)
r=n+m
n=r
if(typeof n!=="number")return n.eH()
if(n>o)throw A.f(B.bw)
q=j.A()
if(J.l(q,1)||J.l(q,2)){p=A.xd(j)
if(p!=null)J.fm(k,p)}j.siD(r)}}catch(l){if(t.b0.b(A.aD(l)))throw A.f(B.bm)
else throw l}return k},
rl(a,b){var s,r,q,p,o=a.A()
if(o>=10)s=a.aP()
else if(b)throw A.f(A.dp("MLT field type "+o,null,null))
else s=o<4?"id":"geometry"
r=A.b([],t.c8)
if(o===30||o===31)for(q=a.A(),p=0;p<q;++p)B.a.j(r,A.rl(a,!0))
return new A.hC(o,s,r)},
xd(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=a4.aP(),a2=a4.A(),a3=A.b([],t.c8)
for(s=a4.A(),r=0;r<s;++r)a3.push(A.rl(a4,!1))
q=A.b([],t.s)
p=A.b([],t.D)
for(o=a3.length,n=t.aV,m=a0,l=m,k=0,j=0;j<a3.length;a3.length===o||(0,A.j)(a3),++j){i=a3[j]
h=i.a
if(h<4){g=(h&1)===1?A.fj(a4,A.aw(a4)):a0
f=A.aw(a4)
k=g==null?a0:g.length
if(k==null){e=f.w
e===$&&A.h()
k=e}l=J.bB(A.mx(A.i1((h&2)!==0?A.i6(a4,f,!1):A.aL(a4,f,!1),k,g),g),n)}else if(h===4){m=A.uY(a4,a4.A(),k)
if(k===0)k=m.a.length}else{e=h>=10
if(e&&h<30){d=B.b.I(h-10,1)
c=d===9?a4.A():1
if(c===0)continue
b=e&&h<30
g=(b?(h&1)===1:h===31)?A.fj(a4,A.aw(a4)):a0
B.a.j(q,i.b)
e=e&&h<30
B.a.j(p,A.xk(a4,d,(e?(h&1)===1:h===31)?c-1:c,g,k))}else if(h===30){if(a4.A()===0)continue
for(h=A.xm(a4,i),e=h.length,a=0;a<h.length;h.length===e||(0,A.j)(h),++a){d=h[a]
B.a.j(q,d.a)
B.a.j(p,d.b)}}else if(h===31){c=a4.A()
if(c===0)continue
for(h=A.x5(a4,i,c),e=h.length,a=0;a<h.length;h.length===e||(0,A.j)(h),++a){d=h[a]
B.a.j(q,d.a)
B.a.j(p,d.b)}}else break}}if(m==null)return a0
a3=new A.hR(a1,a2,l,q,p,m)
a3.eT(a1,a2,l,q,p,m)
return a3},
xk(a,b,c,d,e){var s,r,q,p,o,n,m,l,k
if(b===9)return A.t3(a,c,d)
s=A.aw(a)
r=a.b
A:{if(0===b){q=[]
for(p=A.fj(a,s),o=p.length,n=0;n<o;++n)q.push(p[n]===1)
m=q
break A}if(1===b||3===b){m=A.i1(A.aL(a,s,!0),e,d)
break A}if(2===b||4===b){m=A.i1(A.aL(a,s,!1),e,d)
break A}if(5===b){m=A.i1(A.i6(a,s,!0),e,d)
break A}if(6===b){m=A.i1(A.i6(a,s,!1),e,d)
break A}if(7===b){q=s.r
q===$&&A.h()
l=A.cb(a.a,r,r+q)
q=[]
k=0
for(;;){p=s.f
p===$&&A.h()
if(!(k<p))break
q.push(l.getFloat32(k*4,!0));++k}m=q
break A}if(8===b){q=s.r
q===$&&A.h()
l=A.cb(a.a,r,r+q)
q=[]
k=0
for(;;){p=s.f
p===$&&A.h()
if(!(k<p))break
q.push(l.getFloat64(k*8,!0));++k}m=q
break A}throw A.f(A.dp("MLT scalar type "+b,null,null))}q=s.r
q===$&&A.h()
a.b=r+q
return A.mx(m,d)},
i1(a,b,c){var s=c==null?b:B.C.bH(c,0,new A.m7(),t.S),r=a.length
if(r!==1||s<=1)return a
if(0>=r)return A.a(a,0)
return A.ag(s,a[0],!1,t.S)},
mx(a,b){var s,r,q,p,o
if(b==null)return a
s=[]
for(r=b.length,q=0,p=0;p<r;++p)if(b[p]===1&&q<a.length){o=q+1
if(!(q<a.length))return A.a(a,q)
s.push(a[q])
q=o}else s.push(null)
return s},
t3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.a,r=a1,q=b,p=q,o=p,n=o,m=n,l=m,k=l,j=0;j<a0;++j){i=A.aw(a)
h=i.a
h===$&&A.h()
switch(h){case 0:g=A.fj(a,i)
if(r==null)r=g
break
case 2:k=A.aL(a,i,!1)
break
case 3:f=A.rW(A.aL(a,i,!1))
h=i.b
h===$&&A.h()
switch(h){case 6:l=f
break
case 5:m=f
break
default:n=f}break
case 1:h=a.b
e=i.r
e===$&&A.h()
d=A.bU(s,h,h+e)
a.b+=e
A:{h=i.b
h===$&&A.h()
if(5===h){p=d
break A}if(1===h||2===h){o=d
break A}if(0===h)q=d}break
default:h=a.b
e=i.r
e===$&&A.h()
a.b=h+e}}if(p!=null&&o!=null){m.toString
o=A.rP(p,m,o)}if(o!=null){l.toString
s=A.pK(o,l)
k.toString
return A.pE(s,k,r)}if(q==null||n==null)return B.a4
c=A.pK(q,n)
if(k!=null)return A.pE(c,k,r)
return A.mx(c,r)},
pE(a,b,c){var s,r,q,p,o=[]
for(s=b.length,r=0;r<s;++r){q=b[r]
p=a.length
if(q<p){if(!(q>=0))return A.a(a,q)
p=a[q]}else p=null
o.push(p)}return A.mx(o,c)},
pK(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=b.length,r=t.L,q=a.length,p=0;o=p+1,o<s;p=o){if(!(p<s))return A.a(b,p)
n=r.a(A.bU(a,Math.min(b[p],q),Math.min(b[o],q)))
m.push(new A.f9(!0).c1(n,0,null,!0))}return m},
rW(a){var s,r,q,p,o=a.length,n=o+1,m=new Uint32Array(n)
for(s=0;s<o;s=r){r=s+1
q=m[s]
p=a[s]
if(!(r<n))return A.a(m,r)
m[r]=q+p}return m},
xm(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.a,r=b,q=r,p=q,o=p;q==null;){n=A.aw(a)
m=n.a
m===$&&A.h()
if(m===3){l=A.rW(A.aL(a,n,!1))
m=n.b
m===$&&A.h()
if(m===6)o=l
else p=l}else{k=a.b
j=n.r
j===$&&A.h()
i=A.bU(s,k,k+j)
a.b+=j
if(m===1){m=n.b
m===$&&A.h()
m=m===1||m===2}else m=!1
if(m)q=i
else r=i}}if(r!=null){p.toString
q=A.rP(r,p,q)}o.toString
h=A.pK(q,o)
g=A.b([],t.mH)
for(s=a0.c,m=s.length,k=a0.b,f=0;f<s.length;s.length===m||(0,A.j)(s),++f){e=s[f]
if(a.A()===0)continue
j=e.a
if(j>=4)d=j>=10&&j<30
else d=!0
c=(d?(j&1)===1:j===31)?A.fj(a,A.aw(a)):b
B.a.j(g,new A.e(k+e.b,A.pE(h,A.aL(a,A.aw(a),!1),c)))}return g},
x5(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=a9.c,a7=t.s
if(a6.length===0)s=A.b([a9.b],a7)
else{a7=A.b([],a7)
for(r=a6.length,q=a9.b,p=0;p<a6.length;a6.length===r||(0,A.j)(a6),++p)a7.push(q+a6[p].b)
s=a7}a6=a8.a
a7=a8.b++
r=a6.length
if(!(a7<r))return A.a(a6,a7)
o=a6[a7]
n=A.aL(a8,A.aw(a8),!1)
m=b0-1
l=[]
if((o&1)!==0){a7=a8.b++
if(!(a7<r))return A.a(a6,a7)
k=a6[a7]
B.a.v(l,A.t3(a8,k,a5))
m-=k}if((o&2)!==0){B.a.v(l,A.aL(a8,A.aw(a8),!0));--m}else if((o&8)!==0){B.a.v(l,A.i6(a8,A.aw(a8),!0));--m}if((o&4)!==0){B.a.v(l,A.aL(a8,A.aw(a8),!1));--m}else if((o&16)!==0){B.a.v(l,A.i6(a8,A.aw(a8),!1));--m}for(a7=[B.dW,B.e6],p=0;p<2;++p){r=a7[p]
if((o&r.a)===0)continue
j=A.aw(a8)
q=a8.b
i=j.r
i===$&&A.h()
h=A.cb(a6,q,q+i)
r=r.b===4
g=0
for(;;){q=j.f
q===$&&A.h()
if(!(g<q))break
l.push(r?h.getFloat32(g*4,!0):h.getFloat64(g*8,!0));++g}a8.b+=i;--m}if((o&128)!==0){f=A.fj(a8,A.aw(a8));--m}else f=a5
e=m>0?A.aL(a8,A.aw(a8),!1):B.U
a6=f==null
a7=a6?a5:f.length
if(a7==null)a7=n.length
d=B.b.a1(a7,s.length)
c=A.b([],t.mH)
for(a7=n.length,r=t.O,a6=!a6,b=0,a=0,a0=0;a0<s.length;++a0){a1=A.ag(d,a5,!1,r)
for(q=a0*d,a2=0;a2<d;++a2){if(a6){i=q+a2
if(!(i<f.length))return A.a(f,i)
i=f[i]===0}else i=!1
if(i)continue
a3=b+1
if(!(b>=0&&b<a7))return A.a(n,b)
a4=a+n[b]
i=e.length
if(a4>i)throw A.f(B.by)
if(a4-a!==1){if(!(a>=0&&a<i))return A.a(e,a)
i=e[a]===3}else i=!0
B.a.m(a1,a2,i?new A.hS(e,l).cP(a,a4).a:new A.hS(e,l).ef(a,a4))
a=a4
b=a3}if(!(a0<s.length))return A.a(s,a0)
B.a.j(c,new A.e(s[a0],a1))}return c},
rP(a,b,c){var s,r,q,p,o,n,m,l,k,j=c.length,i=j*8,h=new Uint8Array(i)
for(s=b.length,r=a.length,q=0,p=0;p<j;++p){o=c[p]
if(o===255){++p
if(p<j){n=q+1
m=c[p]
if(!(q>=0&&q<i))return A.a(h,q)
h[q]=m
q=n}}else{m=o+1
if(m<s){if(!(o<s))return A.a(b,o)
l=b[o]
for(;l<b[m];++l,q=n){n=q+1
if(!(l>=0&&l<r))return A.a(a,l)
k=a[l]
if(!(q>=0&&q<i))return A.a(h,q)
h[q]=k}}}}return A.bU(h,0,q)},
hC:function hC(a,b,c){this.a=a
this.b=b
this.c=c},
m7:function m7(){},
hS:function hS(a,b){this.a=a
this.b=b},
hR:function hR(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=$},
hQ:function hQ(a,b){this.a=a
this.b=b},
uY(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a=A.aL(a1,A.aw(a1),!1),a0=a.length
if(a0===1&&a3>1){s=new Uint32Array(a3)
if(0>=a0)return A.a(a,0)
B.p.al(s,0,a3,a[0])
a=s}for(a0=a2-1,r=b,q=r,p=q,o=p,n=o,m=n,l=!1,k=0;k<a0;++k){j=A.aw(a1)
i=j.a
i===$&&A.h()
switch(i){case 3:h=A.aL(a1,j,!1)
i=j.b
i===$&&A.h()
switch(i){case 1:m=h
break
case 2:n=h
break
case 3:o=h
break}break
case 2:g=A.aL(a1,j,!1)
i=j.b
i===$&&A.h()
if(i===0)p=g
if(i===1)l=!0
break
case 1:i=j.b
i===$&&A.h()
if(i===4){q=A.aL(a1,j,!1)
r=j}else q=A.aL(a1,j,!0)
break
default:i=a1.b
f=j.r
f===$&&A.h()
a1.b=i+f}}if(l)p=b
e=b
if(m!=null){d=A.pG(a,m,2)
a0=n!=null
if(a0&&o!=null){c=A.pB(a,d,n,!1)
e=A.x0(a,d,c,o)}else c=a0?A.pB(a,d,n,b):b}else{a0=n!=null
if(a0&&o!=null){c=A.pG(a,n,1)
e=A.pB(a,c,o,!0)}else c=a0?A.pG(a,n,0):b
d=b}if(q==null)a0=new Int32Array(0)
else a0=q
return A.vH(a,d,c,e,p,a0,r).hT()},
pG(a,b,c){var s,r,q,p,o,n,m,l=a.length,k=l+1,j=new Uint32Array(k)
for(s=b.length,r=0,q=0;q<l;q=p){p=q+1
o=j[q]
if(a[q]>c&&r<s){n=r+1
if(!(r<s))return A.a(b,r)
m=b[r]
r=n}else m=1
if(!(p<k))return A.a(j,p)
j[p]=o+m}return j},
pB(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(B.p.gD(b)>16777216)throw A.f(B.bj)
s=B.p.gD(b)+1
r=new Uint32Array(s)
for(q=a.length,p=b.length,o=c.length,n=d==null,m=1,l=0,k=0;k<q;){j=a[k]
if(n)i=j===1||j===4
else{i=!0
if(j!==5){if(j!==2)if(d)h=j===4||j===1
else h=!1
else h=i
i=h}}if(!(k<p))return A.a(b,k)
g=b[k];++k
if(!(k<p))return A.a(b,k)
for(;g<b[k];++g){h=m-1
if(!(h>=0&&h<s))return A.a(r,h)
h=r[h]
if(i&&l<o){f=l+1
if(!(l>=0&&l<o))return A.a(c,l)
e=c[l]
l=f}else e=1
if(!(m>=0&&m<s))return A.a(r,m)
r[m]=h+e;++m}}return r},
x0(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(B.p.gD(a1)>16777216)throw A.f(B.bl)
s=B.p.gD(a1)+1
r=new Uint32Array(s)
for(q=a.length,p=a0.length,o=a1.length,n=a2.length,m=1,l=1,k=0,j=0;j<q;){i=a[j]
if(!(j<p))return A.a(a0,j)
h=a0[j];++j
if(!(j<p))return A.a(a0,j)
g=i!==0
f=i!==3
for(;h<a0[j];++h){if(g&&f){if(!(m>=0&&m<o))return A.a(a1,m)
e=a1[m]
d=m-1
if(!(d>=0))return A.a(a1,d)
c=e-a1[d]
for(;c>0;--c){e=l-1
if(!(e>=0&&e<s))return A.a(r,e)
e=r[e]
if(k<n){b=k+1
if(!(k>=0))return A.a(a2,k)
d=a2[k]
k=b}else d=0
if(!(l>=0&&l<s))return A.a(r,l)
r[l]=e+d;++l}}else{e=l-1
if(!(e>=0&&e<s))return A.a(r,e)
e=r[e]
if(!(l>=0&&l<s))return A.a(r,l)
r[l]=e+1;++l}++m}}return r},
vH(a,b,c,d,e,f,g){var s=t.X,r=A.b([],s)
s=A.b([],s)
return new A.lc(a,b,c,d,e,f,g,J.p3(a,new A.ld()),r,s)},
t5(a,b){var s,r
for(s=0,r=0;r<b;++r)s=(s|B.b.aw(B.b.I(a,2*r)&1,r))>>>0
return s},
jB:function jB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lc:function lc(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=0
_.at=_.as=_.Q=1},
ld:function ld(){},
aw(a){var s,r,q,p,o=new A.jC(),n=a.a,m=a.b,l=a.b=m+1,k=n.length
if(!(m<k))return A.a(n,m)
s=n[m]
o.a=s>>>4
o.b=s&15
a.b=l+1
if(!(l<k))return A.a(n,l)
r=n[l]
l=o.c=r>>>5
n=r>>>2&7
o.d=n
m=r&3
o.e=m
q=o.f=a.A()
p=a.A()
o.r=p
o.w=q
if(l===4){o.y=a.A()
o.z=a.A()
n=q}else if((l===3||n===3)&&m!==0){o.x=a.A()
n=a.A()
o.w=n}else n=q
if(q>16777216||n>16777216||p>k-a.b)A.au(B.bf)
return o},
fj(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=b.f
d===$&&A.h()
s=d+7>>>3
r=new Uint8Array(s)
q=a.b
p=b.r
p===$&&A.h()
o=q+p
q=a.a
p=q.length
n=0
for(;;){if(!(n<s&&a.b<o))break
m=a.b
l=a.b=m+1
if(!(m<p))return A.a(q,m)
k=q[m]
if(k<=127){a.b=l+1
if(!(l<p))return A.a(q,l)
j=q[l]
i=Math.min(n+k+3,s)
B.C.al(r,n,i,j)
n=i}else{h=256-k
m=l
for(;;){if(!(h>0&&n<s))break
g=n+1
l=m+1
a.b=l
if(!(m<p))return A.a(q,m)
m=q[m]
if(!(n>=0&&n<s))return A.a(r,n)
r[n]=m;--h
m=l
n=g}}}a.b=o
f=new Uint8Array(d)
for(e=0;e<d;++e){q=e>>>3
if(!(q<s))return A.a(r,q)
q=r[q]
if(!(e<d))return A.a(f,e)
f[e]=q>>>(e&7)&1}return f},
aL(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=b.e
d===$&&A.h()
switch(d){case 1:d=b.r
d===$&&A.h()
s=b.f
s===$&&A.h()
r=A.vL(a.a,e,d,s)
break
case 2:d=b.f
d===$&&A.h()
r=new Uint32Array(d)
for(q=0;q<d;++q)r[q]=a.A()
break
default:d=b.r
d===$&&A.h()
p=A.cb(a.a,e,e+d)
d=b.f
d===$&&A.h()
r=new Uint32Array(d)
for(q=0;q<d;++q)r[q]=p.getUint32(q*4,!0)}d=b.r
d===$&&A.h()
a.b=e+d
d=b.w
if(c){d===$&&A.h()
o=new Int32Array(d)}else{d===$&&A.h()
o=new Uint32Array(d)}d=b.c
d===$&&A.h()
switch(d){case 1:d=b.d
d===$&&A.h()
n=d===3?A.m9(r,b):r
d=o.$flags|0
s=n.length
m=o.length
l=0
q=0
for(;;){if(!(q<m&&q<s))break
if(!(q<s))return A.a(n,q)
k=n[q]
j=k>>>1
l+=(k&1)===0?j:-j-1
d&2&&A.r(o)
if(!(q<m))return A.a(o,q)
o[q]=l;++q}break
case 3:i=A.m9(r,b)
d=o.$flags|0
s=i.length
m=o.length
q=0
for(;;){if(!(q<m&&q<s))break
if(c){if(!(q<s))return A.a(i,q)
k=i[q]
j=k>>>1
k=(k&1)===0?j:-j-1}else{if(!(q<s))return A.a(i,q)
k=i[q]}d&2&&A.r(o)
if(!(q<m))return A.a(o,q)
o[q]=k;++q}break
case 4:d=r.length
s=o.$flags|0
m=o.length
l=0
q=0
for(;;){if(!(q<m&&q<d))break
if(!(q<d))return A.a(r,q)
l+=r[q]
s&2&&A.r(o)
if(!(q<m))return A.a(o,q)
o[q]=l;++q}break
case 2:d=o.$flags|0
s=r.length
m=o.length
h=0
g=0
q=0
for(;;){k=q+1
if(!(k<m&&k<s))break
if(!(q<s))return A.a(r,q)
j=r[q]
f=j>>>1
h+=(j&1)===0?f:-f-1
if(!(k<s))return A.a(r,k)
f=r[k]
j=f>>>1
g+=(f&1)===0?j:-j-1
d&2&&A.r(o)
if(!(q<m))return A.a(o,q)
o[q]=h
if(!(k<m))return A.a(o,k)
o[k]=g
q+=2}break
default:d=o.$flags|0
s=r.length
m=o.length
q=0
for(;;){if(!(q<m&&q<s))break
if(c){if(!(q<s))return A.a(r,q)
k=r[q]
j=k>>>1
k=(k&1)===0?j:-j-1}else{if(!(q<s))return A.a(r,q)
k=r[q]}d&2&&A.r(o)
if(!(q<m))return A.a(o,q)
o[q]=k;++q}}return o},
i6(a,b,c){var s,r,q,p,o,n,m,l,k,j=a.b,i=b.e
i===$&&A.h()
s=t.X
if(i===2){i=A.b([],s)
r=0
for(;;){s=b.f
s===$&&A.h()
if(!(r<s))break
i.push(a.A());++r}q=i}else{i=b.r
i===$&&A.h()
p=A.cb(a.a,j,j+i)
s=A.b([],s)
r=0
for(;;){i=b.f
i===$&&A.h()
if(!(r<i))break
i=r*8
s.push(p.getUint32(i+4,!0)*4294967296+p.getUint32(i,!0));++r}q=s}i=b.r
i===$&&A.h()
a.b=j+i
i=b.w
i===$&&A.h()
o=A.ag(i,0,!1,t.S)
s=b.c
s===$&&A.h()
switch(s){case 1:s=b.d
s===$&&A.h()
n=s===3?A.m9(q,b):q
m=0
r=0
for(;;){if(!(r<i&&r<n.length))break
if(!(r<n.length))return A.a(n,r)
s=n[r]
m+=(s&1)===0?B.b.F(s,2):-B.b.F(s+1,2)
B.a.m(o,r,m);++r}break
case 3:l=A.m9(q,b)
s=l.length
r=0
for(;;){if(!(r<i&&r<s))break
if(c){if(!(r<s))return A.a(l,r)
k=l[r]
k=(k&1)===0?B.b.F(k,2):-B.b.F(k+1,2)}else{if(!(r<s))return A.a(l,r)
k=l[r]}B.a.m(o,r,k);++r}break
default:r=0
for(;;){if(!(r<i&&r<q.length))break
s=q.length
if(c){if(!(r<s))return A.a(q,r)
s=q[r]
s=(s&1)===0?B.b.F(s,2):-B.b.F(s+1,2)}else{if(!(r<s))return A.a(q,r)
s=q[r]}B.a.m(o,r,s);++r}}return o},
m9(a,b){var s,r,q,p,o,n,m,l=b.x
if(l==null)l=a.length/2|0
s=b.w
s===$&&A.h()
r=A.ag(s,0,!1,t.S)
q=0
p=0
for(;;){if(!(p<l&&p+l<a.length))break
o=a.length
if(!(p<o))return A.a(a,p)
n=Math.min(q+a[p],s)
m=p+l
if(!(m<o))return A.a(a,m)
B.a.al(r,q,n,a[m]);++p
q=n}return r},
vL(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a2>>>2,a=new Uint32Array(b)
for(s=a0.length,r=a1,q=0;q<b;++q,r+=4){if(!(r<s))return A.a(a0,r)
p=a0[r]
o=r+1
if(!(o<s))return A.a(a0,o)
o=a0[o]
n=r+2
if(!(n<s))return A.a(a0,n)
n=a0[n]
m=r+3
if(!(m<s))return A.a(a0,m)
m=a0[m]
if(!(q<b))return A.a(a,q)
a[q]=(p<<24|o<<16|n<<8|m)>>>0}l=new Uint32Array(a3)
k=0
if(!B.p.gB(a)){if(0>=b)return A.a(a,0)
j=a[0]
if(B.b.P(j,256)!==0||j>a3)throw A.f(B.bk)
for(i=1;k<j;){h=Math.min(65536,j-k)
i=A.vK(a,l,i,k,h)
k+=h}}else i=0
g=0
f=0
e=0
for(;;){if(!(k<a3&&i<b))break
if(!(i>=0&&i<b))return A.a(a,i)
d=B.b.ck(a[i],e)&255
e+=8
if(e===32){++i
e=0}g=(g|B.b.aw(d&127,f))>>>0
if((d&128)!==0){c=k+1
if(!(k<a3))return A.a(l,k)
l[k]=g
k=c
g=0
f=0}else f+=7}return l},
vK(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=a9.length
if(!(b1>=0&&b1<a8))return A.a(a9,b1)
s=b1+a9[b1]
if(!(s<a8))return A.a(a9,s)
r=a9[s]
q=s+1
p=new Uint8Array(r)
for(o=0;o<r;++o){n=q+(o>>>2)
if(!(n<a8))return A.a(a9,n)
n=B.b.ck(a9[n],(o&3)*8)
if(!(o<r))return A.a(p,o)
p[o]=n&255}m=q+(r+3>>>2)
l=m+1
if(!(m<a8))return A.a(a9,m)
k=a9[m]
j=A.ag(33,null,!1,t.lf)
i=A.ag(33,0,!1,t.S)
for(m=l,h=2;h<=32;++h){if((B.b.eL(k,h-1)&1)===0)continue
l=m+1
if(!(m>=0&&m<a8))return A.a(a9,m)
g=a9[m]
f=new Uint32Array((g+31&4294967264)>>>0)
for(m=l,e=0;e<g;e+=32){A.rn(a9,m,f,e,h)
m+=h}m-=B.b.I((e-g)*h,5)
B.a.m(j,h,f)}d=b1+1
for(a8=B.b.F(b3,256),n=b0.length,c=0,b=0;b<a8;++b){a=c+1
if(!(c>=0&&c<r))return A.a(p,c)
h=p[c]
c=a+1
if(!(a>=0&&a<r))return A.a(p,a)
a0=p[a]
a1=b2+b*256
if(h===32){B.p.Y(b0,a1,a1+256,a9,d)
d+=256}else if(h>0)for(a2=0;a2<8;++a2){A.rn(a9,d,b0,a1+a2*32,h)
d+=h}if(a0===0)continue
a=c+1
if(!(c>=0&&c<r))return A.a(p,c)
a3=p[c]-h
if(a3===1)for(a4=b0.$flags|0,c=a,o=0;o<a0;++o,c=a){a=c+1
if(!(c>=0&&c<r))return A.a(p,c)
a5=a1+p[c]
if(!(a5>=0&&a5<n))return A.a(b0,a5)
a6=b0[a5]
a7=B.b.aw(1,h)
a4&2&&A.r(b0)
b0[a5]=(a6|a7)>>>0}else{if(!(a3>=0&&a3<33))return A.a(j,a3)
f=j[a3]
if(f==null)throw A.f(B.bn)
for(a4=f.length,c=a,o=0;o<a0;++o,c=a){a=c+1
if(!(c>=0&&c<r))return A.a(p,c)
a5=a1+p[c]
if(!(a5>=0&&a5<n))return A.a(b0,a5)
a6=b0[a5]
a7=i[a3]
B.a.m(i,a3,a7+1)
if(!(a7<a4))return A.a(f,a7)
a7=B.b.aw(f[a7],h)
b0.$flags&2&&A.r(b0)
b0[a5]=(a6|a7)>>>0}}}return m},
rn(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=e===32?4294967295:B.b.aw(1,e)-1
for(s=c.$flags|0,r=a.length,q=0;q<32;++q){p=q*e
o=b+(p>>>5)
n=p&31
if(!(o>=0&&o<r))return A.a(a,o)
m=a[o]>>>n
if(n+e>32){l=o+1
if(!(l<r))return A.a(a,l)
m|=B.b.a0(a[l],32-n)}l=d+q
s&2&&A.r(c)
if(!(l>=0&&l<c.length))return A.a(c,l)
c[l]=(m&k)>>>0}},
jC:function jC(){var _=this
_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$
_.x=null
_.z=_.y=0},
jA:function jA(a){this.a=a
this.b=0},
v1(a){var s,r,q,p,o=A.A(t.N,t.dl),n=a.length,m=new A.c1(a,0,n)
while(m.b<n){s=m.A()
if(s===26){r=m.ac(0)
q=m.b
p=A.v_(a,q,q+r)
o.m(0,p.a,p)
m.b+=r}else m.T(0,s&7)}return new A.jD(o)},
v_(a,b,c){var s,r,q,p,o,n=A.b([],t.s),m=[],l=A.b([],t.ef),k=new A.c1(a,b,c)
for(s="",r=4096;k.b<c;){q=k.A()
switch(q){case 10:s=k.aP()
break
case 18:p=k.ac(0)
o=k.b
B.a.j(l,A.uZ(a,o,o+p))
k.b+=p
break
case 26:B.a.j(n,k.aP())
break
case 34:p=k.ac(0)
o=k.b
m.push(A.v0(a,o,o+p))
k.b+=p
break
case 40:r=k.A()
break
default:k.T(0,q&7)}}return new A.em(s,r,n,m,l)},
v0(a,b,c){var s,r,q,p,o=new A.c1(a,b,c)
for(s=null;o.b<c;){r=o.A()
switch(r){case 10:s=o.aP()
break
case 21:q=o.b
p=A.cb(a,q,q+4).getFloat32(0,!0)
o.b+=4
s=p
break
case 25:q=o.b
p=A.cb(a,q,q+8).getFloat64(0,!0)
o.b+=8
s=p
break
case 32:case 40:s=o.A()
break
case 48:p=o.A()
s=(p&1)===0?B.b.F(p,2):-B.b.F(p+1,2)
break
case 56:s=o.A()!==0
break
default:o.T(0,r&7)}}return s},
uZ(a,b,c){var s,r,q,p,o,n,m,l,k=new A.c1(a,b,c)
for(s=0,r=null,q=0,p=0,o=0,n=0;k.b<c;){m=k.A()
switch(m){case 8:r=k.A()
break
case 18:l=k.ac(0)
q=k.b
p=q+l
k.b=p
break
case 24:s=k.A()
break
case 34:l=k.ac(0)
o=k.b
n=o+l
k.b=n
break
default:k.T(0,m&7)}}return new A.el(a,s,r,q,p,o,n)},
jD:function jD(a){this.a=a},
em:function em(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
el:function el(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eb:function eb(a,b){this.a=a
this.b=0
this.c=b},
c1:function c1(a,b,c){this.a=a
this.b=b
this.c=c},
qX(a,b,c){return new A.er(B.d.ao(a,10),c,b,!1,A.A(t.S,t.je))},
vd(a,b,c){var s,r,q,p,o,n,m,l,k,j
for(s=0,r=1,q=0;q<a;++q){s+=r
r*=4}p=a===0?0:B.b.a0(1,a-1)
o=c
n=b
for(;p>0;p=p>>>1){m=(n&p)>>>0!==0?1:0
l=(o&p)>>>0!==0?1:0
s+=p*p*((3*m^l)>>>0)
if(l===0){if(m===1){k=p-1
n=k-n
o=k-o}j=o
o=n
n=j}}return s},
vc(a,b){var s,r,q=a.length,p=q-1
for(s=0;s<=p;){r=B.b.I(s+p,1)
if(!(r<q))return A.a(a,r)
if(a[r].a<=b)s=r+1
else p=r-1}if(p<0)q=null
else{if(!(p<q))return A.a(a,p)
q=a[p]}return q},
es(a,b){var s=0,r=A.a5(t.p),q,p
var $async$es=A.a6(function(c,d){if(c===1)return A.a2(d,r)
for(;;)switch(s){case 0:if(0===b||1===b){p=a
s=3
break}s=2===b?4:5
break
case 4:s=6
return A.C(A.oe(a),$async$es)
case 6:p=d
s=3
break
case 5:p=A.au(B.bu)
case 3:q=p
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$es,r)},
qY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g={}
g.a=0
s=new A.jN(g,a)
r=s.$0()
if(r<0||r>a.length)throw A.f(B.br)
q=t.S
p=A.ag(r,0,!1,q)
o=A.ag(r,0,!1,q)
n=A.ag(r,0,!1,q)
for(m=0,l=0;l<r;++l){q=s.$0()
if(typeof q!=="number")return A.ac(q)
m+=q
B.a.m(p,l,m)}for(l=0;l<r;++l)B.a.m(o,l,s.$0())
for(l=0;l<r;++l)B.a.m(n,l,s.$0())
k=A.b([],t.a8)
for(j=0,l=0;l<r;++l){i=s.$0()
h=i===0&&l>0?j:i-1
q=n[l]
j=h+q
B.a.j(k,new A.eN(p[l],o[l],h,q))}return k},
er:function er(a,b,c,d,e){var _=this
_.a=a
_.c=b
_.d=c
_.e=d
_.r=_.f=null
_.w=e},
jO:function jO(){},
jP:function jP(a){this.a=a},
jQ:function jQ(a){this.a=a},
jN:function jN(a,b){this.a=a
this.b=b},
cv:function cv(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
eN:function eN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
yI(a){var s,r,q,p=A.b([],t.I)
for(s=A.wq(a),r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)B.a.j(p,A.xc(s[q],8))
return p},
wq(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a.a,e=A.b([],t.ot)
for(s=a.c,r=f.length,q=t.n,p=t.b,o=null,n=null,m=0;m<s.length-1;){l=s[m];++m
k=s[m]
j=A.b([],q)
for(i=l*2,h=k*2;i<h;++i){if(!(i<r))return A.a(f,i)
j.push(f[i])}g=A.xn(j)
if(g===0)continue
if(n==null)n=g<0
if(n===g<0){if(o!=null)B.a.j(e,o)
o=A.b([j],p)}else if(o!=null)B.a.j(o,j)}if(o!=null)B.a.j(e,o)
return e},
xn(a){var s,r,q,p,o,n,m,l,k
for(s=a.length,r=s-2,q=0,p=0;p<s;o=p+2,r=p,p=o){if(!(r>=0&&r<s))return A.a(a,r)
n=a[r]
m=a[p]
l=p+1
if(!(l<s))return A.a(a,l)
l=a[l]
k=r+1
if(!(k<s))return A.a(a,k)
q+=(n-m)*(l+a[k])}return q},
vI(a,b,c,d){var s=A.fd(a,b,d),r=new A.bY(a,b,c,s)
r.e=s+c*1.4142135623730951
return r},
xc(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=J.S(a3,0)
for(s=J.n(a2),r=1/0,q=1/0,p=-1/0,o=-1/0,n=0;n<s.gk(a2);n+=2){r=Math.min(r,s.h(a2,n))
p=Math.max(p,s.h(a2,n))
m=n+1
q=Math.min(q,s.h(a2,m))
o=Math.max(o,s.h(a2,m))}l=Math.min(p-r,o-q)
if(l===0)return new A.e(r,q)
k=l/2
s=A.b([],t.ji)
j=new A.lq(s)
for(m=k*1.4142135623730951,i=r;i<p;i+=l)for(h=i+k,g=q;g<o;g+=l){f=g+k
e=A.fd(h,f,a3)
f=new A.bY(h,f,k,e)
f.e=e+m
j.bj(f)}d=A.wp(a3)
for(c=d;s.length!==0;){b=j.iC()
m=c.d
if(b.d>m||m===0||isNaN(m))c=b
m=b.e
m===$&&A.h()
if(m-c.d<=a4)continue
k=b.c/2
m=b.a
h=m-k
f=b.b
e=f-k
a=A.fd(h,e,a3)
a0=new A.bY(h,e,k,a)
a1=k*1.4142135623730951
a0.e=a+a1
j.bj(a0)
m+=k
a0=A.fd(m,e,a3)
e=new A.bY(m,e,k,a0)
e.e=a0+a1
j.bj(e)
f+=k
e=A.fd(h,f,a3)
h=new A.bY(h,f,k,e)
h.e=e+a1
j.bj(h)
h=A.fd(m,f,a3)
f=new A.bY(m,f,k,h)
f.e=h+a1
j.bj(f)}s=d.d
if(s>0&&c.d-s<=a4)return new A.e(d.a,d.b)
return new A.e(c.a,c.b)},
wp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=J.S(a,0)
for(s=J.n(g),r=s.gk(g)-2,q=0,p=0,o=0,n=0;n<s.gk(g);m=n+2,r=n,n=m){l=s.h(g,n)
k=s.h(g,n+1)
j=s.h(g,r)
i=s.h(g,r+1)
h=l*i-j*k
p+=(l+j)*h
o+=(k+i)*h
q+=h*3}return A.vI(p/q,o/q,0,a)},
fd(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(s=J.B(a2),r=!1,q=1/0;s.l();){p=s.gn()
for(o=J.n(p),n=o.gk(p)-2,m=0;m<o.gk(p);l=m+2,n=m,m=l){k=o.h(p,m)
j=o.h(p,m+1)
i=o.h(p,n)
h=o.h(p,n+1)
if(j>a1!==h>a1&&a0<(i-k)*(a1-j)/(h-j)+k)r=!r
g=i-k
f=h-j
if(g!==0||f!==0){e=((a0-k)*g+(a1-j)*f)/(g*g+f*f)
if(e>1){d=h
c=i}else if(e>0){c=k+g*e
d=j+f*e}else{d=j
c=k}}else{d=j
c=k}b=a0-c
a=a1-d
q=Math.min(q,b*b+a*a)}}s=r?1:-1
return s*Math.sqrt(q)},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
lq:function lq(a){this.a=a},
vB(a){var s,r,q,p,o,n,m,l,k,j,i,h=J.n(a),g=h.h(a,0)
g.toString
A.w(g)
s=new A.l5(a)
r=new A.l4(a)
q=h.h(a,1)
A:{if("build"===q){p=s.$0()
o=h.h(a,6)
o.toString
A.w(o)
n=p.a
m=p.b
p=p.c
h=h.h(a,5)
h.toString
g=new A.dX(new A.aK(n,m,p,o),A.w(h),g)
h=g
break A}if("find"===q){p=s.$0()
o=r.$1(5)
n=r.$1(6)
m=r.$1(7)
l=r.$1(8)
g=new A.ea(p,o,n,m,l,h.h(a,9)==null?null:new A.e(r.$1(9),r.$1(10)),g)
h=g
break A}if("cluster"===q){p=h.h(a,2)
p.toString
p=A.uw(B.c0,A.Q(p),t.j8)
o=h.h(a,3)
o.toString
A.w(o)
n=h.h(a,4)
n.toString
A.w(n)
h=h.h(a,5)
h.toString
g=new A.dW(p,o,n,A.w(h),g)
h=g
break A}if("cancel"===q){h=new A.dY(g)
break A}if("template"===q){h=h.h(a,2)
h.toString
h=new A.eF(A.Q(h),0)
break A}if("fetched"===q){g=h.h(a,2)
g.toString
h=new A.e9(A.Q(g),t.C.a(h.h(a,3)),0)
break A}if("states"===q){p=A.b([],t.kb)
h=h.h(a,2)
h.toString
o=t.j
h=J.B(o.a(h))
n=t.f
m=t.N
l=t.O
while(h.l()){k=o.a(h.gn())
j=J.n(k)
i=j.h(k,0)
k=j.h(k,1)
k.toString
p.push(new A.e(i,n.a(k).bf(0,m,l)))}h=new A.eE(p,g)
break A}h=A.au(A.aP("No worker request is called "+A.u(q),null))}return h},
l6:function l6(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
b2:function b2(){},
l5:function l5(a){this.a=a},
l4:function l4(a){this.a=a},
dX:function dX(a,b,c){this.b=a
this.c=b
this.a=c},
dY:function dY(a){this.a=a},
eF:function eF(a,b){this.b=a
this.a=b},
e9:function e9(a,b,c){this.b=a
this.c=b
this.a=c},
eE:function eE(a,b){this.b=a
this.a=b},
ea:function ea(a,b,c,d,e,f,g){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.a=g},
cd:function cd(a,b){this.a=a
this.b=b},
dW:function dW(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.a=e},
az:function az(){},
hq:function hq(a,b,c){this.b=a
this.c=b
this.a=c},
hp:function hp(){},
hl:function hl(a,b){this.c=a
this.a=b},
hn:function hn(a,b){this.a=a
this.b=b},
eC:function eC(a,b){this.c=a
this.a=b},
e8:function e8(a,b){this.b=a
this.a=b},
e_:function e_(a,b){this.b=a
this.a=b},
dh:function dh(a,b){this.b=a
this.a=b},
fv:function fv(a,b,c){this.a=a
this.b=b
this.c=c},
ho:function ho(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
yJ(c9,d0,d1,d2,d3,d4,d5,d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=new A.z(B.e,B.e)
c8.a=d5
s=new Float64Array(4096)
r=t.X
q=A.b([],r)
p=new A.eb(s,q)
o=A.b([],t.aq)
n=new A.oy(d5)
for(s=J.B(c9),m=t.n,l=t.w,k=t.hl,j=k.i("a8<X.E>"),i=d0.ay,h=d0.ax,g=k.i("X.E"),f=d0.ch,e=t.s,d=t.fe,c=d0.CW;s.l();){b=s.gn()
a=A.b([],r)
for(a0=0;a0<i.length;++a0){a1=i[a0].b
if(!(a1>=0&&a1<h.length))return A.a(h,a1)
a1=h[a1]
a2=!1
if(a1.c===d1)if(a1.d===b.gak()){if(!(a0<i.length))return A.a(i,a0)
a1=i[a0]
a1=n.$2(a1.c,a1.d)}else a1=a2
else a1=a2
if(a1)a.push(a0)}a1=A.b([],r)
for(a0=0;a0<f.length;++a0){a2=f[a0].b
a3=!1
if(a2.b===d1)if(a2.c===b.gak()){if(!(a0<f.length))return A.a(f,a0)
a2=f[a0].b
a2=n.$2(a2.z,a2.Q)}else a2=a3
else a2=a3
if(a2)a1.push(a0)}if(a.length===0&&a1.length===0)continue
a4=4096/b.gaV()
a5=d2/a4
a6=d3/a4
a7=d4/a4
if(!(d1>=0&&d1<c.length))return A.a(c,d1)
a8=c[d1]
a9=a8 instanceof A.cg?null:a8.cF(b.gak())
for(a2=b.gaK(),a3=a2.length,b0=a9!=null,b1=0;b1<a2.length;a2.length===a3||(0,A.j)(a2),++b1){b2=a2[b1]
p.b=0
B.a.a2(q)
b2.aZ(p)
A:{if(d.b(d6)){b3=d6.a/a4
b4=d6.b/a4
b4=A.xw(b2.ga_(),p,a5-b3,a6-b4,a5+b3,a6+b4)
b3=b4
break A}if(d6==null){b3=A.wF(b2.ga_(),p,a5,a6,a7)
break A}b3=null}if(!b3)continue
b5=b2.aJ(b)
if(b0&&b5.h(0,a9)!=null)b5.m(0,"$id",b5.h(0,a9))
c8.sa8(b5)
b6=b2.ga_()
B:{if(1===b6){b3="Point"
break B}if(2===b6){b3="LineString"
break B}b3="Polygon"
break B}c8.c=b3
b7=A.b([],e)
for(b3=new A.aN(a1,k),b3=new A.a8(b3,b3.gk(0),j),b8=-1;b3.l();){b4=b3.d
if(b4==null)b4=g.a(b4)
if(b4>>>0!==b4||b4>=f.length)return A.a(f,b4)
if(!f[b4].i8(c8))continue
if(b4>>>0!==b4||b4>=f.length)return A.a(f,b4)
B.a.j(b7,f[b4].a)
if(b8<0)b8=i.length+b4}for(b3=new A.aN(a,k),b3=new A.a8(b3,b3.gk(0),j);b3.l();){b4=b3.d
b9=b4==null?g.a(b4):b4
if(b9>>>0!==b9||b9>=i.length)return A.a(i,b9)
c0=i[b9]
b4=c0.b
if(!(b4>=0&&b4<h.length))return A.a(h,b4)
c1=h[b4]
c2=c1.f
C:{if(B.a_===c2||B.ah===c2){b4=b2.ga_()===3
break C}if(B.Q===c2){b4=b2.ga_()===1
break C}if(B.P===c2){b4=b2.ga_()!==1
break C}b4=null}if(!b4||!c1.e.$1(c8))continue
b4=c0.a
if(!B.a.u(b7,b4))B.a.j(b7,b4)
if(b8<0)b8=b9}if(b7.length===0)continue
b3=b.gak()
b4=c8.c
c3=c8.b
c4=A.b([],l)
for(c5=0;c5<q.length-1;){c6=A.b([],m)
if(!(c5<q.length))return A.a(q,c5)
a0=q[c5]*2;++c5
for(;;){if(!(c5<q.length))return A.a(q,c5)
if(!(a0<q[c5]*2))break
c7=p.a
if(!(a0<c7.length))return A.a(c7,a0)
c6.push(c7[a0]*a4);++a0}c4.push(new Float64Array(A.N(c6)))}B.a.j(o,new A.ho(b8,b3,b4,b7,c3,c4))}}return o},
wF(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.a
if(a2===1){for(s=a3.b,r=a6*a6,q=a1.length,p=0;p<s;p+=2){if(!(p<q))return A.a(a1,p)
o=a1[p]-a4
n=p+1
if(!(n<q))return A.a(a1,n)
m=a1[n]-a5
if(o*o+m*m<=r)return!0}return!1}for(s=a3.c,r=a6*a6,q=a1.length,l=a2===3,k=!1,j=0;j<s.length-1;){i=s[j];++j
h=s[j]
if(h-i<2)continue
n=l?h*2-2:i*2
if(!(n>=0&&n<q))return A.a(a1,n)
g=a1[n]
n=l?h*2-1:i*2+1
if(!(n>=0&&n<q))return A.a(a1,n)
f=a1[n]
p=l?i:i+1
for(;p<h;++p,f=d,g=e){n=p*2
if(!(n<q))return A.a(a1,n)
e=a1[n];++n
if(!(n<q))return A.a(a1,n)
d=a1[n]
if(l){if(f>a5!==d>a5&&a4<(e-g)*(a5-f)/(d-f)+g)k=!k}else{o=e-g
m=d-f
c=o*o+m*m
b=B.c.G(c===0?0:((a4-g)*o+(a5-f)*m)/c,0,1)
a=g+o*b-a4
a0=f+m*b-a5
if(a*a+a0*a0<=r)return!0}}}return k},
xw(a,b,c,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=b.a,d=new A.mC(c,a1,a0,a2)
if(a===1){for(s=e.length,r=0;r<b.b;r+=2){if(!(r<s))return A.a(e,r)
q=e[r]
p=r+1
if(!(p<s))return A.a(e,p)
if(d.$2(q,e[p]))return!0}return!1}o=new A.mA()
n=a===3
for(s=b.c,q=e.length,m=!1,l=0;l<s.length-1;){k=s[l];++l
j=s[l]
if(j-k<2)continue
p=n?j*2-2:k*2
if(!(p>=0&&p<q))return A.a(e,p)
i=e[p]
p=n?j*2-1:k*2+1
if(!(p>=0&&p<q))return A.a(e,p)
h=e[p]
r=n?k:k+1
for(;r<j;++r,h=f,i=g){p=r*2
if(!(p<q))return A.a(e,p)
g=e[p];++p
if(!(p<q))return A.a(e,p)
f=e[p]
if(d.$2(i,h)||d.$2(g,f)||o.$8(i,h,g,f,c,a0,a1,a0)||o.$8(i,h,g,f,a1,a0,a1,a2)||o.$8(i,h,g,f,a1,a2,c,a2)||o.$8(i,h,g,f,c,a2,c,a0))return!0
if(n&&h>a0!==f>a0&&c<(g-i)*(a0-h)/(f-h)+i)m=!m}}return m},
oy:function oy(a){this.a=a},
mC:function mC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mA:function mA(){},
mB:function mB(){},
yk(a,b,c,d){var s
if(a===c)s=a<0||a>4096
else s=!1
if(!s)if(b===d)s=b<0||b>4096
else s=!1
else s=!0
return s},
yM(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a0.length,a=b/2|0
if(a1<=0||a<3)return a0
s=t.n
r=A.b([],s)
q=new A.oz(a0,r,a1)
p=(a-1)*2
if(!(p>=0&&p<b))return A.a(a0,p)
o=a0[p];++p
if(!(p<b))return A.a(a0,p)
p=a0[p]
n=a0[0]
if(1>=b)return A.a(a0,1)
m=A.yk(o,p,n,a0[1])
for(l=0;l<a;l=k,m=g){k=l+1
j=k%a
p=l*2
if(!(p<b))return A.a(a0,p)
o=a0[p];++p
if(!(p<b))return A.a(a0,p)
n=a0[p]
i=j*2
if(!(i<b))return A.a(a0,i)
h=a0[i];++i
if(!(i<b))return A.a(a0,i)
i=a0[i]
if(o===h)h=o<0||o>4096
else h=!1
if(!h)if(n===i){n=n<0||n>4096
g=n}else g=!1
else g=!0
if(m||g){B.a.j(r,o)
B.a.j(r,a0[p])}else q.$3(B.b.P(l-1+a,a),l,j)}f=A.b([],s)
for(l=0;l<r.length;l+=2){e=B.c.L(r[l]*2)/2
b=l+1
if(!(b<r.length))return A.a(r,b)
d=B.c.L(r[b]*2)/2
c=f.length
if(c>0){b=c-2
if(!(b>=0))return A.a(f,b)
b=f[b]===e&&f[c-1]===d}else b=!1
if(b)continue
B.a.j(f,e)
B.a.j(f,d)}for(;;){b=f.length
if(!(b>2&&f[0]===f[b-2]&&f[1]===f[b-1]))break
B.a.sk(f,b-2)}if(b<6)return a0
return new Float64Array(A.N(f))},
yV(a){var s,r,q,p=a.length/2|0,o=new Float64Array(p*4),n=new A.oE(a,o)
for(s=0;s<p;s=q){r=s*4
n.$3(s,B.b.P(s-1+p,p),r)
q=s+1
n.$3(s,q%p,r+2)}return o},
oz:function oz(a,b,c){this.a=a
this.b=b
this.c=c},
oE:function oE(a,b){this.a=a
this.b=b},
rk(a,b,c){var s=new Float32Array(0),r=new Float32Array(0),q=new Float32Array(2048),p=new Float32Array(0),o=new Uint8Array(0),n=new Uint16Array(4096)
return new A.lb(a,b,c,s,r,q,p,o,n,new Uint16Array(0),A.b([],t.bw))},
qu(a,b,c){var s,r,q,p,o,n,m,l=new A.iy(c,b),k=t.n,j=A.b([],k),i=a.length/2|0
for(s=0;s<i;){r=s*2
q=a.length
if(!(r<q))return A.a(a,r)
p=a[r];++r
if(!(r<q))return A.a(a,r)
o=a[r];++s
r=s%i*2
if(!(r<q))return A.a(a,r)
n=a[r];++r
if(!(r<q))return A.a(a,r)
m=a[r]
if(l.$1(o))B.a.v(j,A.b([p,o],k))
if(!J.l(l.$1(o),l.$1(m)))B.a.v(j,A.b([p+(n-p)*((b-o)/(m-o)),b],k))}return j},
qR(a,b,c,d){var s=c-a,r=d-b,q=Math.sqrt(s*s+r*r)
return new A.e(-r/q,s/q)},
cN:function cN(a,b){this.a=a
this.b=b},
dv:function dv(a,b){this.a=a
this.b=b},
b3:function b3(a,b){this.a=a
this.b=b},
ej:function ej(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
lb:function lb(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.as=_.Q=_.z=0
_.at=k},
ix:function ix(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iy:function iy(a,b){this.a=a
this.b=b},
jg:function jg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0
_.r=null
_.w=0
_.z=2
_.Q=1.05
_.at=d
_.ay=_.ax=-1},
x7(a,b){var s,r=a.b.as
if(r==null)return 50
s=r.$1(b)
return typeof s=="number"?B.b.G(B.c.M(s),0,4095):50},
b_:function b_(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
kr:function kr(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=1},
kB:function kB(a,b){this.a=a
this.b=b},
kD:function kD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kC:function kC(a,b,c){this.a=a
this.b=b
this.c=c},
kE:function kE(a,b,c){this.a=a
this.b=b
this.c=c},
kx:function kx(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kw:function kw(a,b){this.a=a
this.b=b},
ky:function ky(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
kz:function kz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kA:function kA(){},
kt:function kt(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ku:function ku(a){this.a=a},
ks:function ks(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kv:function kv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
yU(b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=B.b.a0(1,b8.a-b7.a),b5=A.b([],t.e)
for(s=J.B(b6),r=t.n,q=t.b,p=t.i,o=t.X,n=b8.b-b7.b*b4,m=b8.c-b7.c*b4,l=t.d;s.l();){k=s.gn()
j=k.gaV()
i=n*j
h=m*j
g=Math.max(128,B.c.M(128*j/4096))
f=A.b([],l)
e=new Float64Array(4096)
d=A.b([],o)
c=new A.eb(e,d)
for(e=k.gaK(),b=e.length,a=-g,a0=j+g,a1=0;a1<e.length;e.length===b||(0,A.j)(e),++a1){a2=e[a1]
c.b=0
B.a.a2(d)
a2.aZ(c)
a3=A.b([],q)
for(a4=0;a4<d.length-1;){a5=A.b([],r)
if(!(a4<d.length))return A.a(d,a4)
a6=d[a4];++a4
for(;;){if(!(a4<d.length))return A.a(d,a4)
if(!(a6<d[a4]))break
a7=c.a
a8=a6*2
a9=a7.length
if(!(a8<a9))return A.a(a7,a8)
b0=a7[a8];++a8
if(!(a8<a9))return A.a(a7,a8)
B.a.v(a5,A.b([b0*b4-i,a7[a8]*b4-h],r));++a6}a3.push(a5)}b1=a2.ga_()
if(b1===3){a5=A.b([],q)
for(a7=a3.length,b2=0;b2<a3.length;a3.length===a7||(0,A.j)(a3),++b2){a4=a3[b2]
if(a4.length>=2){a8=A.Y(a4,p)
if(0>=a4.length)return A.a(a4,0)
a8.push(a4[0])
if(1>=a4.length)return A.a(a4,1)
a8.push(a4[1])
a5.push(a8)}}b3=a5}else b3=a3
b3=A.rH(A.rH(b3,b1,a,a0,0),b1,a,a0,1)
if(b3.length===0)continue
B.a.j(f,new A.hV(b1,a2.aJ(k),A.wx(b3,b1)))}if(f.length!==0)B.a.j(b5,new A.hW(k.gak(),j,f))}return b5},
wx(a,b){var s,r,q,p,o=A.b([],t.b)
for(s=a.length,r=b===3,q=0;q<a.length;a.length===s||(0,A.j)(a),++q){p=a[q]
o.push(r?B.a.E(p,0,p.length-2):p)}return o},
rH(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=A.b([],t.b)
if(a4===1){for(s=a3.length,r=t.n,q=0;q<a3.length;a3.length===s||(0,A.j)(a3),++q){p=a3[q]
for(o=0;n=p.length,o<n;o+=2){m=o+a7
if(!(m<n))return A.a(p,m)
l=p[m]
if(l>=a5&&l<=a6){m=p[o]
k=o+1
if(!(k<n))return A.a(p,k)
B.a.j(a2,A.b([m,p[k]],r))}}}return a2}if(a4!==2&&a4!==3)return a2
j=a4===3
for(s=a3.length,r=!j,n=t.n,q=0;q<a3.length;a3.length===s||(0,A.j)(a3),++q){i=a3[q]
h={}
g=B.b.F(i.length,2)
if(g===0)continue
h.a=A.b([],n)
f=new A.m2(h,i,a7)
for(m=g-1,o=0;o<m;++o){k=o*2
e=k+a7
d=i.length
if(!(e<d))return A.a(i,e)
c=i[e]
e=k+2+a7
if(!(e<d))return A.a(i,e)
b=i[e]
if(c<a5){if(b>a5)f.$3(o,o+1,a5)}else if(c>a6){if(b<a6)f.$3(o,o+1,a6)}else{e=h.a
if(!(k<d))return A.a(i,k)
a=i[k];++k
if(!(k<d))return A.a(i,k)
B.a.v(e,A.b([a,i[k]],n))}a0=b<a5&&c>=a5
if(a0)f.$3(o,o+1,a5)
if(b>a6&&c<=a6){f.$3(o,o+1,a6)
a0=!0}if(r&&a0){B.a.j(a2,h.a)
h.a=A.b([],n)}}m*=2
k=m+a7
e=i.length
if(!(k>=0&&k<e))return A.a(i,k)
a1=i[k]
if(a1>=a5&&a1<=a6){k=h.a
if(!(m>=0&&m<e))return A.a(i,m)
d=i[m];++m
if(!(m<e))return A.a(i,m)
B.a.v(k,A.b([d,i[m]],n))}m=!1
if(j){k=h.a
e=k.length
if(e!==0){if(0>=e)return A.a(k,0)
m=k[0]
d=e-2
if(!(d>=0))return A.a(k,d)
if(m===k[d]){if(1>=e)return A.a(k,1)
m=k[1]!==k[e-1]}else m=!0}}if(m){m=h.a
k=m.length
if(0>=k)return A.a(m,0)
e=m[0]
if(1>=k)return A.a(m,1)
B.a.v(m,A.b([e,m[1]],n))}m=h.a
if(m.length!==0)B.a.j(a2,m)}return a2},
m2:function m2(a,b,c){this.a=a
this.b=b
this.c=c},
hW:function hW(a,b,c){this.a=a
this.b=b
this.c=c},
hV:function hV(a,b,c){this.a=a
this.b=b
this.c=c},
fk(a,b,c,d,e){return A.yL(a,b,c,d,e,e)},
yL(a,b,c,d,e,f){var s=0,r=A.a5(f),q,p,o,n,m,l,k,j,i
var $async$fk=A.a6(function(g,h){if(g===1)return A.a2(h,r)
for(;;)switch(s){case 0:p=e.i("E<0?>"),o=e.i("0?"),n=e.i("O<0?>"),m=0
case 3:if(!(m<2)){s=5
break}i=b
s=6
return A.C(c.$1(B.ce[m]),$async$fk)
case 6:l=i.$1(h)
if(!n.b(l)){o.a(l)
k=new A.E($.I,p)
k.a=8
k.c=l
l=k}s=7
return A.C(l,$async$fk)
case 7:j=h
if(j!=null){q=j
s=1
break}s=8
return A.C(a.$0(),$async$fk)
case 8:case 4:++m
s=3
break
case 5:throw A.f(B.bx)
case 1:return A.a3(q,r)}})
return A.a4($async$fk,r)},
kL:function kL(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
kO:function kO(){},
kP:function kP(){},
kQ:function kQ(a,b,c){this.a=a
this.b=b
this.c=c},
kN:function kN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kM:function kM(a){this.a=a},
aQ:function aQ(a){this.a=a
this.b=0},
j0:function j0(a){this.a=a
this.b=0},
i9(a,b,c){return A.z5(a,t.dq.a(b),c)},
z5(c9,d0,d1){var s=0,r=A.a5(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$i9=A.a6(function(d2,d3){if(d2===1){o.push(d3)
s=p}for(;;)switch(s){case 0:c7={}
c8=c9.length
if(0>=c8){q=A.a(c9,0)
s=1
break}j=c9[0]
j.toString
A.Q(j)
if(1>=c8){q=A.a(c9,1)
s=1
break}i=A.dM(c9[1])
if(2>=c8){q=A.a(c9,2)
s=1
break}h=c9[2]
h.toString
A.Q(h)
if(3>=c8){q=A.a(c9,3)
s=1
break}c8=c9[3]
c8.toString
g=t.f
f=t.N
c8=g.a(c8).bf(0,f,f)
if(4>=c9.length){q=A.a(c9,4)
s=1
break}e=c9[4]
e.toString
d=t.O
e=g.a(e).bf(0,f,d)
if(5>=c9.length){q=A.a(c9,5)
s=1
break}c=t.lH
b=c.a(c9[5])
b=b==null?null:J.bB(b,f)
a=c9.length
if(6>=a){q=A.a(c9,6)
s=1
break}a0=c9[6]
a0.toString
A.aj(a0)
if(7>=a){q=A.a(c9,7)
s=1
break}a1=c9[7]
a1.toString
A.w(a1)
if(8>=a){q=A.a(c9,8)
s=1
break}a=c.a(c9[8])
a=a==null?null:J.bB(a,t.p)
if(9>=c9.length){q=A.a(c9,9)
s=1
break}c=c.a(c9[9])
c=c==null?null:J.bB(c,f)
if(10>=c9.length){q=A.a(c9,10)
s=1
break}a2=c9[10]
a2.toString
A.lU(a2)
a3=new A.l6(a2,c,a,j,new A.hx(i,h,c8),e,b,a0,a1)
i=A.b([],t.jA)
a4=A.b([],t.kv)
a5=A.b([],t.jQ)
a6=A.b([],t.n_)
a7=t.S
a8=e.a
a9=e.$ti.i("4?")
b0=a9.a(a8.h(0,"sources"))
g=g.b(b0)?b0:B.X
b0=A.u(a0)
a8=A.rb(a9.a(a8.h(0,"projection"))).a.length!==0?b0+" globe":b0
b1=new A.kc(e,a0,g,i,A.A(d,t.aV),new A.kX(b,A.b([],t.o_),A.b([],t.o9),A.b([],t.oW),A.b([],t.nu),new A.bj(a8),A.A(f,a7)),a4,a5,a6,A.A(a7,t.u)).hX()
a6=b1.CW
if(!(a1>=0&&a1<a6.length)){q=A.a(a6,a1)
s=1
break}b2=a6[a1]
b3=b1.fr
b4=A.A(f,t.j0)
b5=new A.oS(b4,d0)
i=a==null
b6=i&&b3!=null?new A.iN(b5,b3,h,c8,new A.oJ(),A.b([],t.s),A.A(f,a7),new A.fL(A.b([],t.ez),t.aZ),A.bh(a7),A.bh(a7)):null
if(b6!=null)b6.iE(b1)
c8=i?null:A.qw(a,c)
i=t.L
h=new Float64Array(4096)
g=t.X
e=A.b([],g)
d=A.b([],g)
c=A.b([],g)
b7=new A.kr(A.bh(a7),B.cz,b1,a1,c8,b6,a2,A.A(f,i),A.A(f,i),new A.z(B.e,B.e),new A.eb(h,e),d,c,new Float64Array(4096),A.b([],g))
b7.eR(b1,c8,a2,b6,a1)
m=new A.oH(d0)
c8=b1.dy
b8=c8.length===0?null:A.oF(c8,b5).ew(new A.oK(b7),t.h)
c7.a=c7.b=null
if(b2 instanceof A.cg)c7.b=new A.oL(b2.e,new A.p0(b2),new A.h1(),a3).$0()
b9=A.A(a7,t.C)
c0=new A.bX(new A.E($.I,t.cU),t.ou)
c1=new A.p1(c7,b2,a3,b9,c0)
if(j.length!==0)c1.$1(j)
c2=A.A(a7,t.lR)
c3=A.bh(a7)
c4=A.bh(a7)
c5=b2.b
c7.c=c5==null?b2.ged():c5
c6=b2 instanceof A.cW?b2.w.d:null
l=new A.oY(c7,b7,c1,new A.oI(c3,c4,c2),b4,c3,new A.oT(c7,c6,new A.oU(c7,new A.oN(c7,b9,c2,c0),c4,b2,b9)),b8,b6,m,c4,b1,a1)
c8=new A.c3(A.bz(d1,"stream",t.K),t.b6)
p=3
j=t.W,i=t.H
case 6:s=8
return A.C(c8.l(),$async$i9)
case 8:if(!d3){s=7
break}k=c8.gn()
h=k
h.toString
l.$1(A.vB(j.a(h))).ew(new A.oM(m),i)
s=6
break
case 7:n.push(5)
s=4
break
case 3:n=[2]
case 4:p=2
s=9
return A.C(c8.aB(),$async$i9)
case 9:s=n.pop()
break
case 5:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$i9,r)},
rV(a){var s,r=A.b([],t.i9),q=a==null?B.a6:a,p=q.length,o=0
for(;o<q.length;q.length===p||(0,A.j)(q),++o){s=q[o]
r.push(new A.fv(s.a,s.b,s.d))}return r},
oS:function oS(a,b){this.a=a
this.b=b},
oJ:function oJ(){},
oH:function oH(a){this.a=a},
oK:function oK(a){this.a=a},
p0:function p0(a){this.a=a},
oL:function oL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p1:function p1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
oN:function oN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oO:function oO(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
oP:function oP(){},
oQ:function oQ(){},
oR:function oR(a,b,c){this.a=a
this.b=b
this.c=c},
oI:function oI(a,b,c){this.a=a
this.b=b
this.c=c},
oU:function oU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
oX:function oX(a,b,c){this.a=a
this.b=b
this.c=c},
oW:function oW(a,b,c){this.a=a
this.b=b
this.c=c},
oV:function oV(a,b,c){this.a=a
this.b=b
this.c=c},
oT:function oT(a,b,c){this.a=a
this.b=b
this.c=c},
oY:function oY(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
oZ:function oZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p_:function p_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oM:function oM(a){this.a=a},
yN(){var s,r={},q=v.G
r.a=null
r=new A.oB(r,q)
if(typeof r=="function")A.au(A.aP("Attempting to rewrap a JS function.",null))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.wo,r)
s[$.q2()]=r
q.onmessage=s},
oB:function oB(a,b){this.a=a
this.b=b},
oA:function oA(a){this.a=a},
cb(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.ay(b,c,B.b.a1(a.byteLength,s))
return J.tX(B.C.gaA(a),a.byteOffset+b*s,(c-b)*s)},
bU(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.ay(b,c,B.b.a1(a.byteLength,s))
return J.u_(B.C.gaA(a),a.byteOffset+b*s,(c-b)*s)},
rg(a,b,c){var s=a.BYTES_PER_ELEMENT,r=(A.ay(b,c,B.b.a1(a.byteLength,s))-b)*s
if(B.b.P(r,2)!==0)throw A.f(A.aP("The number of bytes to view must be a multiple of 2",null))
return J.tZ(B.aq.gaA(a),a.byteOffset+b*s,B.b.F(r,2))},
iz(a,b,c){var s=a.BYTES_PER_ELEMENT,r=(A.ay(b,c,B.b.a1(a.byteLength,s))-b)*s
if(B.b.P(r,4)!==0)throw A.f(A.aP("The number of bytes to view must be a multiple of 4",null))
return J.p4(B.o.gaA(a),a.byteOffset+b*s,B.b.F(r,4))},
bG(a,b,c){var s=a.BYTES_PER_ELEMENT,r=(A.ay(b,c,B.b.a1(a.byteLength,s))-b)*s
if(B.b.P(r,8)!==0)throw A.f(A.aP("The number of bytes to view must be a multiple of 8",null))
return J.tY(B.x.gaA(a),a.byteOffset+b*s,B.b.F(r,8))},
tz(a){return v.mangledGlobalNames[a]},
yX(a){return Math.sqrt(A.aj(a))},
yT(a){return Math.sin(A.aj(a))},
td(a){return Math.cos(A.aj(a))},
z2(a){return Math.tan(a)},
xA(a){return Math.acos(a)},
xC(a){return Math.asin(a)},
xH(a){return Math.atan(A.aj(a))},
yr(a){return Math.log(A.aj(a))},
yv(a,b,c,d){var s,r,q,p=a.a,o=p.gk(p),n=b.a,m=n.gk(n)
if(o!==m)return!1
if(a===b)return!0
for(o=a.$ti,m=A.cF(p.gX(),o.c,o.y[2]),s=J.B(m.a),m=A.q(m).y[1],r=b.$ti.i("4?"),o=o.i("4?");s.l();){q=m.a(s.gn())
if(!n.J(q)||!J.l(r.a(n.h(0,q)),o.a(p.h(0,q))))return!1}return!0},
tB(a){var s=B.c.G(a,-85.0511,85.0511)*3.141592653589793/180
return(1-Math.log(Math.tan(s)+1/Math.cos(s))/3.141592653589793)/2},
q_(a){var s,r,q,p,o,n,m
if(!t.j.b(a))return null
s=A.b([],t.s)
for(r=J.qd(a,t.N),q=J.B(r.a),r=r.$ti,p=new A.cX(q,r.i("cX<1>")),r=r.c;p.l();){o=r.a(q.gn())
if(B.d.u(o,"{s}"))for(n=0;n<3;++n){m=B.c3[n]
s.push(A.oG(o,"{s}",m,0))}else s.push(o)}return s.length===0?null:B.a.ab(s," ")},
z4(a,b,c,d){var s,r,q,p,o,n=a.split(" "),m=n.length,l=B.b.P(c+d,m),k=A.b([],t.s)
for(s=""+d,r=""+c,q=""+b,p=0;p<m;++p){o=n[B.b.P(l+p,m)]
o=A.oG(o,"{z}",q,0)
o=A.oG(o,"{x}",r,0)
k.push(A.oG(o,"{y}",s,0))}return k},
od(a,b,c,d,e,f,g){return A.ya(a,b,c,d,e,f,g)},
ya(a,b,c,d,e,f,a0){var s=0,r=A.a5(t.l_),q,p=2,o=[],n,m,l,k,j,i,h,g
var $async$od=A.a6(function(a1,a2){if(a1===1){o.push(a2)
s=p}for(;;)switch(s){case 0:i=A.z4(b,c,d,e)
h=0
case 3:n=J.l(h,J.T(i)-1)
p=6
s=9
return A.C(a.eD(J.S(i,h),f,a0),$async$od)
case 9:m=a2
l=m.a
if(n||J.l(l,200)||J.l(l,204)||J.l(l,404)){k=new A.e(J.S(i,h),m)
q=k
s=1
break}p=2
s=8
break
case 6:p=5
g=o.pop()
if(A.aD(g) instanceof A.df)throw g
else if(n)throw g
s=8
break
case 5:s=2
break
case 8:k=h
if(typeof k!=="number"){q=k.af()
s=1
break}h=k+1
s=3
break
case 4:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$od,r)},
xI(a){var s,r,q,p
for(s=new A.e0(a),r=t.gS,s=new A.a8(s,s.gk(0),r.i("a8<y.E>")),r=r.i("y.E"),q=2166136261;s.l();){p=s.d
q=(q^(p==null?r.a(p):p))>>>0
q=q+(q<<1>>>0)+(q<<4>>>0)+(q<<7>>>0)+(q<<8>>>0)+(q<<24>>>0)>>>0}return B.b.iP(q,36)},
om(a,b){var s,r,q,p,o
if(a==null?b==null:a===b)return!0
s=t.f
if(s.b(a)&&s.b(b)){if(a.gk(a)!==b.gk(b))return!1
for(s=a.ga7(),s=s.gp(s);s.l();){r=s.gn()
q=r.a
p=r.b
if(!b.J(q)||!A.om(p,b.h(0,q)))return!1}return!0}s=t.j
if(s.b(a)&&s.b(b)){s=J.n(a)
r=J.n(b)
if(s.gk(a)!==r.gk(b))return!1
for(o=0;o<s.gk(a);++o)if(!A.om(s.h(a,o),r.h(b,o)))return!1
return!0}return J.l(a,b)},
oF(a,b){return A.yW(a,b)},
yW(b5,b6){var s=0,r=A.a5(t.h),q,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$oF=A.a6(function(b7,b8){if(b7===1){o.push(b8)
s=p}for(;;)A:switch(s){case 0:b3=A.A(t.N,t.aL)
c=b5.length,b=t.f,a=t.L,a0=0
case 3:if(!(a0<b5.length)){s=5
break}a1=b5[a0]
n=null
n=a1.a
a2=a1.b
a3=B.d.aW(a2,"?")
a1=a3<0
m=a1?a2:B.d.a4(a2,0,a3)
l=a1?"":B.d.ao(a2,a3)
a4=0
case 6:if(!(a4<2)){s=8
break}k=B.bV[a4]
p=10
s=13
return A.C(b6.$1(A.u(m)+A.u(k)+".json"+A.u(l)),$async$oF)
case 13:j=b8
if(j==null){s=7
break}a1=a.a(j)
i=b.a(B.v.ec(new A.f9(!1).c1(a1,0,null,!0),null))
for(a1=i.ga7(),a1=a1.gp(a1);a1.l();){h=a1.gn()
g=null
f=null
e=h
g=e.a
f=e.b
if(!b.b(f))continue
a5=A.fc(f.h(0,"pixelRatio"))
d=a5==null?1:a5
a6=A.u(n)
a7=A.u(g)
a8=A.fc(f.h(0,"width"))
if(a8==null)a8=0
a9=d
if(typeof a9!=="number"){q=A.ac(a9)
s=1
break A}b0=A.fc(f.h(0,"height"))
if(b0==null)b0=0
b1=d
if(typeof b1!=="number"){q=A.ac(b1)
s=1
break A}J.ib(b3,a6+a7,new A.e(a8/a9,b0/b1))}s=8
break
p=2
s=12
break
case 10:p=9
b4=o.pop()
s=12
break
case 9:s=2
break
case 12:case 7:++a4
s=6
break
case 8:case 4:b5.length===c||(0,A.j)(b5),++a0
s=3
break
case 5:q=b3
s=1
break
case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$oF,r)},
p9(a,b){return A.bu(A.b([a.getUint8(b),a.getUint8(b+1),a.getUint8(b+2),a.getUint8(b+3)],t.X),0,null)},
wN(a){var s,r,q,p
for(s=0,r=86;s<=r;){q=B.b.I(s+r,1)
if(!(q<87))return A.a(B.aI,q)
p=B.aI[q]
if(a<p.a)r=q-1
else if(a>p.b)s=q+1
else return!0}return!1},
pU(a,b){var s
if(b===0)return 0
for(s=new A.cU(a);s.l();)if(A.wN(s.d))return 0
return b},
aO(a,b){var s=new A.aW(a,b)
s.Q=A.b7(B.bP,a)!==0
s.as=A.ym(a)
s.at=A.b7(B.a2,a)===1
s.ax=A.x8(a)
return s},
x8(a){var s,r
if(a===6752||a===4038)return 254
if(a===3897)return 127
s=A.b7(B.bM,a)
r=B.cy.h(0,s)
return r==null?s:r},
py(a){var s
A.w(a)
s=!0
if(!(a>=65024&&a<=65039))if(!(a>=917760&&a<=917999))s=a>=6155&&a<=6157||a===6159
return s},
yE(a,b,c){var s,r,q,p,o,n,m,l,k=A.b([],t.mX)
for(s=J.R(b),r=!0,q=0;q<b.length;q=o){p=q+1
o=p
for(;;){n=b.length
if(o<n){if(!(o>=0))return A.a(b,o)
m=A.b7(B.a2,b[o])
n=m>=1&&m<=3}else n=!1
if(!n)break;++o}if(o===p){if(!(q>=0&&q<b.length))return A.a(b,q)
A.rL(a,b[q],!0,k)}else{if(J.p3(s.E(b,q,o),A.yF()))A.xz(a,b,q,o,k)
else for(l=q;l<o;++l){if(!(l>=0&&l<b.length))return A.a(b,l)
A.rL(a,b[l],!1,k)}r=!1}}if(r)return k
A.xh(k,c)
return A.xe(a,k)},
rL(a,b,c,d){var s,r,q,p=a.a.x
p===$&&A.h()
s=p.a9(b)
if(c&&s!==0){B.a.j(d,A.aO(b,s))
return}if(A.rK(a,b,c,d)>0)return
if(s!==0){B.a.j(d,A.aO(b,s))
return}if(B.aP.J(b)){r=p.a9(32)
if(r!==0){p=A.aO(b,r)
p.ay=!0
B.a.j(d,p)
return}}if(b===8209){q=p.a9(8208)
if(q!==0){B.a.j(d,A.aO(b,q))
return}}B.a.j(d,A.aO(b,0))},
rK(a,b,c,d){var s,r,q,p,o,n,m,l=A.xW(b)
if(l==null)return 0
s=l.a
r=l.b
q=r===0
if(q)p=0
else{o=a.a.x
o===$&&A.h()
p=o.a9(r)}if(!q&&p===0)return 0
o=a.a.x
o===$&&A.h()
n=o.a9(s)
if(c&&n!==0){B.a.j(d,A.aO(s,n))
if(q)return 1
B.a.j(d,A.aO(r,p))
return 2}m=A.rK(a,s,c,d)
if(m>0){if(q)return m
B.a.j(d,A.aO(r,p))
return m+1}if(n!==0){B.a.j(d,A.aO(s,n))
if(q)return 1
B.a.j(d,A.aO(r,p))
return 2}return 0},
xz(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.a,r=c;r<d;){q=b.length
if(!(r>=0&&r<q))return A.a(b,r)
p=b[r]
o=r+1
if(o<d){if(!(o<q))return A.a(b,o)
n=A.py(b[o])}else n=!1
m=s.x
if(n){if(!(o<q))return A.a(b,o)
q=b[o]
m===$&&A.h()
l=m.iU(p,q)
if(l!=null){B.a.j(e,A.aO(p,l))
r+=2}else{B.a.j(e,A.aO(p,m.a9(p)))
r=o}for(;;){if(r<d){if(!(r<b.length))return A.a(b,r)
q=A.py(b[r])}else q=!1
if(!q)break
if(!(r<b.length))return A.a(b,r)
q=b[r]
B.a.j(e,A.aO(q,m.a9(q)));++r}}else{m===$&&A.h()
B.a.j(e,A.aO(p,m.a9(p)))
r=o}}},
xh(a,b){var s,r,q,p
for(s=0;r=a.length,s<r;++s){if(!(s>=0))return A.a(a,s)
if(a[s].ax===0)continue
q=s+1
for(;;){if(!(q<r&&a[q].ax!==0))break;++q}if(q-s<=32){p=B.a.E(a,s,q)
A.xq(p)
B.a.R(a,s,q,p)
if(b)A.x4(a,s,q)}s=q}},
xq(a){var s,r,q,p,o,n,m
for(s=a.length,r=1;r<s;++r){q=a[r]
p=r-1
o=q.ax
for(;;){if(!(p>=0&&a[p].ax>o))break
n=p+1
if(!(p>=0))return A.a(a,p)
m=a[p]
if(!(n>=0))return A.a(a,n)
a[n]=m;--p}o=p+1
if(!(o>=0))return A.a(a,o)
a[o]=q}},
x4(a,b,c){var s,r,q,p,o,n,m,l,k,j
for(s=b,r=220;r<=230;r+=10){q=a.length
for(;;){if(s<c){if(!(s>=0&&s<q))return A.a(a,s)
p=a[s].ax<r}else p=!1
if(!p)break;++s}if(s===c)break
if(!(s>=0&&s<q))return A.a(a,s)
if(a[s].ax>r)continue
o=s
for(;;){if(o<c){if(!(o<a.length))return A.a(a,o)
q=a[o]
q=q.ax===r&&B.eO.u(0,q.a)}else q=!1
if(!q)break;++o}if(s===o)continue
n=B.a.E(a,s,o)
m=B.a.E(a,b,s)
B.a.R(a,b,b+n.length,n)
B.a.R(a,b+n.length,o,m)
l=r===220?22:26
for(k=b;j=b+n.length,k<j;++k){if(!(k>=0&&k<a.length))return A.a(a,k)
a[k].ax=l}s=o
b=j}},
xe(a,b){var s,r,q,p,o,n,m,l
if(b.length===0)return b
s=A.b([B.a.gt(b)],t.mX)
for(r=a.a,q=0,p=1;p<b.length;++p){o=b[p]
if(o.as)n=q===s.length-1||B.a.gD(s).ax<o.ax
else n=!1
if(n){if(!(q>=0&&q<s.length))return A.a(s,q)
m=A.xN(s[q].a,o.a)
if(m!=null){n=r.x
n===$&&A.h()
l=n.a9(m)
if(l!==0){B.a.m(s,q,A.aO(m,l))
continue}}}B.a.j(s,o)
if(o.ax===0)q=s.length-1}return s},
y1(a,b,c){var s,r,q,p,o,n,m,l=B.aP.h(0,b)
if(l==null)l=0
if(l>0){s=a.a.c
s===$&&A.h()
return B.c.L(s*l)}if(l===-1)return Math.floor(c/2)
if(l===0)return c
if(l===-2){s=A.b([],t.X)
for(r=48;r<=57;++r)s.push(r)
q=s}else q=B.bL
for(s=q.length,p=a.a,o=0;o<q.length;q.length===s||(0,A.j)(q),++o){b=q[o]
n=p.x
n===$&&A.h()
m=n.a9(b)
if(m!==0)return a.aU(m)}return c},
yt(){return A.yN()}},B={}
var w=[A,J,B]
var $={}
A.pe.prototype={}
J.fR.prototype={
C(a,b){return a===b},
gS(a){return A.dA(a)},
q(a){return"Instance of '"+A.ha(a)+"'"},
gV(a){return A.bA(A.pw(this))}}
J.ec.prototype={
q(a){return String(a)},
cS(a,b){A.lU(b)
return b&&a},
eI(a,b){return b||a},
gS(a){return a?519018:218159},
gV(a){return A.bA(t.y)},
$iV:1,
$iv:1}
J.ee.prototype={
C(a,b){return null==b},
q(a){return"null"},
gS(a){return 0},
$iV:1,
$iab:1}
J.ef.prototype={$ia1:1}
J.cj.prototype={
gS(a){return 0},
gV(a){return B.f2},
q(a){return String(a)}}
J.h9.prototype={}
J.ct.prototype={}
J.bK.prototype={
q(a){var s=a[$.tC()]
if(s==null)s=a[$.q2()]
if(s==null)return this.eP(a)
return"JavaScript function for "+J.bn(s)},
$icJ:1}
J.ds.prototype={
gS(a){return 0},
q(a){return String(a)}}
J.dt.prototype={
gS(a){return 0},
q(a){return String(a)}}
J.p.prototype={
bG(a,b){return new A.bD(a,A.F(a).i("@<1>").H(b).i("bD<1,2>"))},
j(a,b){A.F(a).c.a(b)
a.$flags&1&&A.r(a,29)
a.push(b)},
bM(a,b){a.$flags&1&&A.r(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.r4(b,null))
return a.splice(b,1)[0]},
el(a,b,c){var s,r
A.F(a).i("i<1>").a(c)
a.$flags&1&&A.r(a,"insertAll",2)
A.vk(b,0,a.length,"index")
if(!t.Q.b(c))c=J.qb(c)
s=J.T(c)
a.length=a.length+s
r=b+s
this.Y(a,r,a.length,a,b)
this.R(a,b,r,c)},
iJ(a,b){A.F(a).i("v(1)").a(b)
a.$flags&1&&A.r(a,16)
this.hi(a,b,!0)},
hi(a,b,c){var s,r,q,p,o
A.F(a).i("v(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.a7(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
cQ(a,b){var s=A.F(a)
return new A.aZ(a,s.i("v(1)").a(b),s.i("aZ<1>"))},
v(a,b){var s
A.F(a).i("i<1>").a(b)
a.$flags&1&&A.r(a,"addAll",2)
if(Array.isArray(b)){this.eY(a,b)
return}for(s=J.B(b);s.l();)a.push(s.gn())},
eY(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.a7(a))
for(r=0;r<s;++r)a.push(b[r])},
a2(a){a.$flags&1&&A.r(a,"clear","clear")
a.length=0},
Z(a,b){var s,r
A.F(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.a7(a))}},
aL(a,b,c){var s=A.F(a)
return new A.aT(a,s.H(c).i("1(2)").a(b),s.i("@<1>").H(c).i("aT<1,2>"))},
ab(a,b){var s,r=A.ag(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.u(a[s]))
return r.join(b)},
bK(a){return this.ab(a,"")},
an(a,b){return A.aY(a,0,A.bz(b,"count",t.S),A.F(a).c)},
T(a,b){return A.aY(a,b,null,A.F(a).c)},
bH(a,b,c,d){var s,r,q
d.a(b)
A.F(a).H(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.a7(a))}return r},
ei(a,b,c){var s,r,q,p=A.F(a)
p.i("v(1)").a(b)
p.i("1()?").a(c)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.f(A.a7(a))}p=c.$0()
return p},
O(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
E(a,b,c){if(b<0||b>a.length)throw A.f(A.ah(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.ah(c,b,a.length,"end",null))
if(b===c)return A.b([],A.F(a))
return A.b(a.slice(b,c),A.F(a))},
W(a,b){return this.E(a,b,null)},
bm(a,b,c){A.ay(b,c,a.length)
return A.aY(a,b,c,A.F(a).c)},
gt(a){if(a.length>0)return a[0]
throw A.f(A.an())},
gD(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.an())},
Y(a,b,c,d,e){var s,r,q,p,o
A.F(a).i("i<1>").a(d)
a.$flags&2&&A.r(a,5)
A.ay(b,c,a.length)
s=c-b
if(s===0)return
A.ai(e,"skipCount")
if(t.j.b(d)){r=d
q=e}else{r=J.dc(d,e).b1(0,!1)
q=0}p=J.n(r)
if(q+s>p.gk(r))throw A.f(A.qF())
if(q<b)for(o=s-1;o>=0;--o)a[b+o]=p.h(r,q+o)
else for(o=0;o<s;++o)a[b+o]=p.h(r,q+o)},
R(a,b,c,d){return this.Y(a,b,c,d,0)},
al(a,b,c,d){var s
A.F(a).i("1?").a(d)
a.$flags&2&&A.r(a,"fillRange")
A.ay(b,c,a.length)
for(s=b;s<c;++s)a[s]=d},
iK(a,b,c,d){var s,r,q,p,o,n,m=this
A.F(a).i("i<1>").a(d)
a.$flags&1&&A.r(a,"replaceRange","remove from or add to")
A.ay(b,c,a.length)
if(!t.Q.b(d))d=J.qb(d)
s=c-b
r=J.T(d)
q=b+r
p=a.length
if(s>=r){o=s-r
n=p-o
m.R(a,b,q,d)
if(o!==0){m.Y(a,q,n,a,c)
m.sk(a,n)}}else{n=p+(r-s)
a.length=n
m.Y(a,q,n,a,c)
m.R(a,b,q,d)}},
aj(a,b){var s,r
A.F(a).i("v(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.a7(a))}return!1},
a5(a,b){var s,r
A.F(a).i("v(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.a7(a))}return!0},
aF(a,b){var s,r,q,p,o,n=A.F(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.r(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.wL()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.eH()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.dR(b,2))
if(p>0)this.hl(a,p)},
bp(a){return this.aF(a,null)},
hl(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
aX(a,b,c){var s,r=a.length
if(c>=r)return-1
if(c<0)c=0
for(s=c;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.l(a[s],b))return s}return-1},
aW(a,b){return this.aX(a,b,0)},
u(a,b){var s
for(s=0;s<a.length;++s)if(J.l(a[s],b))return!0
return!1},
gB(a){return a.length===0},
gK(a){return a.length!==0},
q(a){return A.pd(a,"[","]")},
b1(a,b){var s=A.b(a.slice(0),A.F(a))
return s},
ex(a){return this.b1(a,!0)},
ey(a){return A.uU(a,A.F(a).c)},
gp(a){return new J.ba(a,a.length,A.F(a).i("ba<1>"))},
gS(a){return A.dA(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.r(a,"set length","change the length of")
if(b<0)throw A.f(A.ah(b,0,null,"newLength",null))
if(b>a.length)A.F(a).c.a(null)
a.length=b},
h(a,b){A.w(b)
if(!(b>=0&&b<a.length))throw A.f(A.o3(a,b))
return a[b]},
m(a,b,c){A.F(a).c.a(c)
a.$flags&2&&A.r(a)
if(!(b>=0&&b<a.length))throw A.f(A.o3(a,b))
a[b]=c},
cR(a,b){return new A.bW(a,b.i("bW<0>"))},
gV(a){return A.bA(A.F(a))},
$ix:1,
$ii:1,
$ik:1,
ia(a,b){return this.gt(a).$1(b)},
iq(a,b){return this.gD(a).$1(b)}}
J.fT.prototype={
iT(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ha(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.j6.prototype={}
J.ba.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.j(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iH:1}
J.cL.prototype={
a6(a,b){var s
A.aj(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gbJ(b)
if(this.gbJ(a)===s)return 0
if(this.gbJ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbJ(a){return a===0?1/a<0:a<0},
N(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aG(""+a+".toInt()"))},
ae(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aG(""+a+".ceil()"))},
U(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aG(""+a+".floor()"))},
M(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aG(""+a+".round()"))},
L(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
G(a,b,c){if(this.a6(b,c)>0)throw A.f(A.c6(b))
if(this.a6(a,b)<0)return b
if(this.a6(a,c)>0)return c
return a},
iQ(a,b){var s
if(b<0||b>20)throw A.f(A.ah(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gbJ(a))return"-"+s
return s},
iP(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.ah(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.au(A.aG("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.d.ag("0",o)},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gS(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
P(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a1(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.dR(a,b)},
F(a,b){return(a|0)===a?a/b|0:this.dR(a,b)},
dR(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aG("Result of truncating division is "+A.u(s)+": "+A.u(a)+" ~/ "+b))},
a0(a,b){if(b<0)throw A.f(A.c6(b))
return b>31?0:a<<b>>>0},
aw(a,b){return b>31?0:a<<b>>>0},
bo(a,b){var s
if(b<0)throw A.f(A.c6(b))
if(a>0)s=this.bE(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
I(a,b){var s
if(a>0)s=this.bE(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
cj(a,b){if(0>b)throw A.f(A.c6(b))
return this.bE(a,b)},
bE(a,b){return b>31?0:a>>>b},
eL(a,b){if(b<0)throw A.f(A.c6(b))
return this.ck(a,b)},
ck(a,b){if(b>31)return 0
return a>>>b},
gV(a){return A.bA(t.cZ)},
$ibd:1,
$id:1,
$iaC:1}
J.ed.prototype={
gV(a){return A.bA(t.S)},
$iV:1,
$ic:1}
J.fU.prototype={
gV(a){return A.bA(t.i)},
$iV:1}
J.ch.prototype={
ct(a,b,c){var s=b.length
if(c>s)throw A.f(A.ah(c,0,s,null,null))
return new A.hX(b,a,c)},
cs(a,b){return this.ct(a,b,0)},
cB(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.ao(a,r-s)},
cU(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.dr){s=b.e
s=!(s==null?b.e=b.fk():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.fq(a,b)}},
fq(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.q5(b,a),s=s.gp(s),r=0,q=1;s.l();){p=s.gn()
o=p.gcV()
n=p.gcA()
q=n-o
if(q===0&&r===o)continue
B.a.j(m,this.a4(a,r,o))
r=n}if(r<a.length||q>0)B.a.j(m,this.ao(a,r))
return m},
ah(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a4(a,b,c){return a.substring(b,A.ay(b,c,a.length))},
ao(a,b){return this.a4(a,b,null)},
bl(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.qK(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.qL(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
iR(a){var s=a.trimStart(),r=s.length
if(r===0)return s
if(0>=r)return A.a(s,0)
if(s.charCodeAt(0)!==133)return s
return s.substring(J.qK(s,1))},
iS(a){var s,r=a.trimEnd(),q=r.length
if(q===0)return r
s=q-1
if(!(s>=0))return A.a(r,s)
if(r.charCodeAt(s)!==133)return r
return r.substring(0,J.qL(r,s))},
ag(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.b3)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
iz(a,b,c){var s=b-a.length
if(s<=0)return a
return this.ag(c,s)+a},
iA(a,b,c){var s=b-a.length
if(s<=0)return a
return a+this.ag(c,s)},
aX(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.ah(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
aW(a,b){return this.aX(a,b,0)},
u(a,b){return A.yY(a,b,0)},
a6(a,b){var s
A.Q(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
q(a){return a},
gS(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gV(a){return A.bA(t.N)},
gk(a){return a.length},
$iV:1,
$ibd:1,
$ijH:1,
$io:1}
A.cu.prototype={
gp(a){return new A.dZ(J.B(this.gad()),A.q(this).i("dZ<1,2>"))},
gk(a){return J.T(this.gad())},
gB(a){return J.db(this.gad())},
gK(a){return J.id(this.gad())},
T(a,b){var s=A.q(this)
return A.cF(J.dc(this.gad(),b),s.c,s.y[1])},
an(a,b){var s=A.q(this)
return A.cF(J.ig(this.gad(),b),s.c,s.y[1])},
O(a,b){return A.q(this).y[1].a(J.dV(this.gad(),b))},
gt(a){return A.q(this).y[1].a(J.ic(this.gad()))},
gD(a){return A.q(this).y[1].a(J.p6(this.gad()))},
u(a,b){return J.q6(this.gad(),b)},
q(a){return J.bn(this.gad())}}
A.dZ.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iH:1}
A.cE.prototype={
gad(){return this.a}}
A.eM.prototype={$ix:1}
A.eJ.prototype={
h(a,b){return this.$ti.y[1].a(J.S(this.a,A.w(b)))},
m(a,b,c){var s=this.$ti
J.ib(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.u4(this.a,b)},
j(a,b){var s=this.$ti
J.fm(this.a,s.c.a(s.y[1].a(b)))},
bm(a,b,c){var s=this.$ti
return A.cF(J.u2(this.a,b,c),s.c,s.y[1])},
Y(a,b,c,d,e){var s=this.$ti
J.u5(this.a,b,c,A.cF(s.i("i<2>").a(d),s.y[1],s.c),e)},
R(a,b,c,d){return this.Y(0,b,c,d,0)},
$ix:1,
$ik:1}
A.bD.prototype={
bG(a,b){return new A.bD(this.a,this.$ti.i("@<1>").H(b).i("bD<1,2>"))},
gad(){return this.a}}
A.cG.prototype={
bf(a,b,c){return new A.cG(this.a,this.$ti.i("@<1,2>").H(b).H(c).i("cG<1,2,3,4>"))},
J(a){return this.a.J(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
Z(a,b){this.a.Z(0,new A.im(this,this.$ti.i("~(3,4)").a(b)))},
gX(){var s=this.$ti
return A.cF(this.a.gX(),s.c,s.y[2])},
gaN(){var s=this.$ti
return A.cF(this.a.gaN(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gB(a){var s=this.a
return s.gB(s)},
gK(a){var s=this.a
return s.gK(s)},
ga7(){return this.a.ga7().aL(0,new A.il(this),this.$ti.i("ad<3,4>"))}}
A.im.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.il.prototype={
$1(a){var s=this.a.$ti
s.i("ad<1,2>").a(a)
return new A.ad(s.y[2].a(a.a),s.y[3].a(a.b),s.i("ad<3,4>"))},
$S(){return this.a.$ti.i("ad<3,4>(ad<1,2>)")}}
A.ci.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.e0.prototype={
gk(a){return this.a.length},
h(a,b){var s
A.w(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.or.prototype={
$0(){var s=new A.E($.I,t.cU)
s.bv(null)
return s},
$S:36}
A.k5.prototype={}
A.x.prototype={}
A.X.prototype={
gp(a){var s=this
return new A.a8(s,s.gk(s),A.q(s).i("a8<X.E>"))},
gB(a){return this.gk(this)===0},
gt(a){if(this.gk(this)===0)throw A.f(A.an())
return this.O(0,0)},
gD(a){var s=this
if(s.gk(s)===0)throw A.f(A.an())
return s.O(0,s.gk(s)-1)},
u(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.l(r.O(0,s),b))return!0
if(q!==r.gk(r))throw A.f(A.a7(r))}return!1},
aj(a,b){var s,r,q=this
A.q(q).i("v(X.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.O(0,r)))return!0
if(s!==q.gk(q))throw A.f(A.a7(q))}return!1},
ab(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.u(p.O(0,0))
if(o!==p.gk(p))throw A.f(A.a7(p))
for(r=s,q=1;q<o;++q){r=r+b+A.u(p.O(0,q))
if(o!==p.gk(p))throw A.f(A.a7(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.u(p.O(0,q))
if(o!==p.gk(p))throw A.f(A.a7(p))}return r.charCodeAt(0)==0?r:r}},
bK(a){return this.ab(0,"")},
aL(a,b,c){var s=A.q(this)
return new A.aT(this,s.H(c).i("1(X.E)").a(b),s.i("@<X.E>").H(c).i("aT<1,2>"))},
T(a,b){return A.aY(this,b,null,A.q(this).i("X.E"))},
an(a,b){return A.aY(this,0,A.bz(b,"count",t.S),A.q(this).i("X.E"))}}
A.bQ.prototype={
cZ(a,b,c,d){var s,r=this.b
A.ai(r,"start")
s=this.c
if(s!=null){A.ai(s,"end")
if(r>s)throw A.f(A.ah(r,0,s,"start",null))}},
gfs(){var s=J.T(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghA(){var s=J.T(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.T(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
O(a,b){var s=this,r=s.ghA()+b
if(b<0||r>=s.gfs())throw A.f(A.j1(b,s.gk(0),s,"index"))
return J.dV(s.a,r)},
T(a,b){var s,r,q=this
A.ai(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.e5(q.$ti.i("e5<1>"))
return A.aY(q.a,s,r,q.$ti.c)},
an(a,b){var s,r,q,p=this
A.ai(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aY(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aY(p.a,r,q,p.$ti.c)}},
b1(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.n(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=J.qH(0,p.$ti.c)
return n}r=A.ag(s,m.O(n,o),!1,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.O(n,o+q))
if(m.gk(n)<l)throw A.f(A.a7(p))}return r}}
A.a8.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.n(q),o=p.gk(q)
if(r.b!==o)throw A.f(A.a7(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.O(q,s);++r.c
return!0},
$iH:1}
A.cO.prototype={
gp(a){return new A.ei(J.B(this.a),this.b,A.q(this).i("ei<1,2>"))},
gk(a){return J.T(this.a)},
gB(a){return J.db(this.a)},
gt(a){return this.b.$1(J.ic(this.a))},
gD(a){return this.b.$1(J.p6(this.a))},
O(a,b){return this.b.$1(J.dV(this.a,b))}}
A.e3.prototype={$ix:1}
A.ei.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.aT.prototype={
gk(a){return J.T(this.a)},
O(a,b){return this.b.$1(J.dV(this.a,b))}}
A.aZ.prototype={
gp(a){return new A.eG(J.B(this.a),this.b,this.$ti.i("eG<1>"))}}
A.eG.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iH:1}
A.cV.prototype={
gp(a){var s=this.a
return new A.eB(s.gp(s),this.b,A.q(this).i("eB<1>"))}}
A.e4.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$ix:1}
A.eB.prototype={
l(){if(--this.b>=0)return this.a.l()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iH:1}
A.bP.prototype={
T(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.bP(this.a,this.b+b,A.q(this).i("bP<1>"))},
gp(a){var s=this.a
return new A.ex(s.gp(s),this.b,A.q(this).i("ex<1>"))}}
A.dm.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
T(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.dm(this.a,this.b+b,this.$ti)},
$ix:1}
A.ex.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iH:1}
A.e5.prototype={
gp(a){return B.aX},
gB(a){return!0},
gk(a){return 0},
gt(a){throw A.f(A.an())},
gD(a){throw A.f(A.an())},
O(a,b){throw A.f(A.ah(b,0,0,"index",null))},
u(a,b){return!1},
T(a,b){A.ai(b,"count")
return this},
an(a,b){A.ai(b,"count")
return this}}
A.e6.prototype={
l(){return!1},
gn(){throw A.f(A.an())},
$iH:1}
A.bW.prototype={
gp(a){return new A.cX(J.B(this.a),this.$ti.i("cX<1>"))}}
A.cX.prototype={
l(){var s,r
for(s=this.a,r=this.$ti.c;s.l();)if(r.b(s.gn()))return!0
return!1},
gn(){return this.$ti.c.a(this.a.gn())},
$iH:1}
A.bJ.prototype={
gk(a){return J.T(this.a)},
gB(a){return J.db(this.a)},
gK(a){return J.id(this.a)},
gt(a){return new A.e(this.b,J.ic(this.a))},
O(a,b){return new A.e(b+this.b,J.dV(this.a,b))},
u(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.by(s)){A.w(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.ar()
n=J.dc(this.a,p-this.b)
q=n.gp(n)
return q.l()&&J.l(q.gn(),o)}return!1},
an(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.bJ(J.ig(this.a,b),this.b,A.q(this).i("bJ<1>"))},
T(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.bJ(J.dc(this.a,b),b+this.b,A.q(this).i("bJ<1>"))},
gp(a){return new A.be(J.B(this.a),this.b,A.q(this).i("be<1>"))}}
A.cI.prototype={
gD(a){var s,r=this.a,q=J.n(r),p=q.gk(r)
if(p<=0)throw A.f(A.an())
s=q.gD(r)
if(p!==q.gk(r))throw A.f(A.a7(this))
return new A.e(p-1+this.b,s)},
u(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.by(s)){A.w(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.ar()
q=o-this.b
m=this.a
p=J.n(m)
return q<p.gk(m)&&J.l(p.O(m,q),n)}return!1},
an(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.cI(J.ig(this.a,b),this.b,this.$ti)},
T(a,b){A.c9(b,"count",t.S)
A.ai(b,"count")
return new A.cI(J.dc(this.a,b),this.b+b,this.$ti)},
$ix:1}
A.be.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.e(this.b+s,this.a.gn()):A.au(A.an())},
$iH:1}
A.aa.prototype={
sk(a,b){throw A.f(A.aG("Cannot change the length of a fixed-length list"))},
j(a,b){A.ae(a).i("aa.E").a(b)
throw A.f(A.aG("Cannot add to a fixed-length list"))}}
A.bV.prototype={
m(a,b,c){A.q(this).i("bV.E").a(c)
throw A.f(A.aG("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.f(A.aG("Cannot change the length of an unmodifiable list"))},
j(a,b){A.q(this).i("bV.E").a(b)
throw A.f(A.aG("Cannot add to an unmodifiable list"))},
Y(a,b,c,d,e){A.q(this).i("i<bV.E>").a(d)
throw A.f(A.aG("Cannot modify an unmodifiable list"))},
R(a,b,c,d){return this.Y(0,b,c,d,0)}}
A.dB.prototype={}
A.aN.prototype={
gk(a){return J.T(this.a)},
O(a,b){var s=this.a,r=J.n(s)
return r.O(s,r.gk(s)-1-b)}}
A.fb.prototype={}
A.d7.prototype={$r:"+layers(1)",$s:1}
A.e.prototype={$r:"+(1,2)",$s:2}
A.bl.prototype={$r:"+bytes,cacheable(1,2)",$s:3}
A.J.prototype={$r:"+(1,2,3)",$s:4}
A.eW.prototype={$r:"+bytes,cancel,jobs(1,2,3)",$s:5}
A.dK.prototype={$r:"+codes,level,levels(1,2,3)",$s:6}
A.eX.prototype={$r:"+features,required,script(1,2,3)",$s:7}
A.bx.prototype={$r:"+(1,2,3,4)",$s:8}
A.eY.prototype={$r:"+blur,halo,italic,phase,sixteenths,size,weight(1,2,3,4,5,6,7)",$s:9}
A.eZ.prototype={$r:"+a,arg1,arg2,b,c,d,flags,glyph(1,2,3,4,5,6,7,8)",$s:10}
A.dj.prototype={
bf(a,b,c){var s=A.q(this)
return A.qT(this,s.c,s.y[1],b,c)},
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
q(a){return A.pi(this)},
m(a,b,c){var s=A.q(this)
s.c.a(b)
s.y[1].a(c)
A.uh()},
ga7(){return new A.cx(this.i3(),A.q(this).i("cx<ad<1,2>>"))},
i3(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$ga7(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gX(),o=o.gp(o),n=A.q(s),m=n.y[1],n=n.i("ad<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.ad(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iL:1}
A.am.prototype={
gk(a){return this.b.length},
gdi(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
J(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.J(b))return null
return this.b[this.a[b]]},
Z(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gdi()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gX(){return new A.d3(this.gdi(),this.$ti.i("d3<1>"))},
gaN(){return new A.d3(this.b,this.$ti.i("d3<2>"))}}
A.d3.prototype={
gk(a){return this.a.length},
gB(a){return 0===this.a.length},
gK(a){return 0!==this.a.length},
gp(a){var s=this.a
return new A.c_(s,s.length,this.$ti.i("c_<1>"))}}
A.c_.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iH:1}
A.cf.prototype={
au(){var s=this,r=s.$map
if(r==null){r=new A.cM(s.$ti.i("cM<1,2>"))
A.tg(s.a,r)
s.$map=r}return r},
J(a){return this.au().J(a)},
h(a,b){return this.au().h(0,b)},
Z(a,b){this.$ti.i("~(1,2)").a(b)
this.au().Z(0,b)},
gX(){var s=this.au()
return new A.aJ(s,A.q(s).i("aJ<1>"))},
gaN(){var s=this.au()
return new A.bg(s,A.q(s).i("bg<2>"))},
gk(a){return this.au().a}}
A.dk.prototype={
a3(a,b){A.ui()}}
A.bo.prototype={
gk(a){return this.b},
gB(a){return this.b===0},
gK(a){return this.b!==0},
gp(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.c_(s,s.length,r.$ti.i("c_<1>"))},
u(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dq.prototype={
gk(a){return this.a.length},
gB(a){return this.a.length===0},
gK(a){return this.a.length!==0},
gp(a){var s=this.a
return new A.c_(s,s.length,this.$ti.i("c_<1>"))},
au(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cM(o.$ti.i("cM<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
u(a,b){return this.au().J(b)}}
A.ev.prototype={}
A.kR.prototype={
am(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.eq.prototype={
q(a){return"Null check operator used on a null value"}}
A.fV.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hu.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.h3.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"},
$iaR:1}
A.e7.prototype={}
A.f0.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaX:1}
A.cc.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.tA(r==null?"unknown":r)+"'"},
gV(a){var s=A.pO(this)
return A.bA(s==null?A.ae(this):s)},
$icJ:1,
gj0(){return this},
$C:"$1",
$R:1,
$D:null}
A.ft.prototype={$C:"$0",$R:0}
A.fu.prototype={$C:"$2",$R:2}
A.hj.prototype={}
A.he.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.tA(s)+"'"}}
A.dd.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dd))return!1
return this.$_target===b.$_target&&this.a===b.a},
gS(a){return(A.os(this.a)^A.dA(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ha(this.a)+"'")}}
A.hc.prototype={
q(a){return"RuntimeError: "+this.a}}
A.bf.prototype={
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
gX(){return new A.aJ(this,A.q(this).i("aJ<1>"))},
gaN(){return new A.bg(this,A.q(this).i("bg<2>"))},
ga7(){return new A.bL(this,A.q(this).i("bL<1,2>"))},
J(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ij(a)},
ij(a){var s=this.d
if(s==null)return!1
return this.bi(this.df(s,a),a)>=0},
v(a,b){A.q(this).i("L<1,2>").a(b).Z(0,new A.j7(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.ik(b)},
ik(a){var s,r,q=this.d
if(q==null)return null
s=this.df(q,a)
r=this.bi(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.q(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.d_(s==null?q.b=q.cc():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.d_(r==null?q.c=q.cc():r,b,c)}else q.im(b,c)},
im(a,b){var s,r,q,p,o=this,n=A.q(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cc()
r=o.bI(a)
q=s[r]
if(q==null)s[r]=[o.bS(a,b)]
else{p=o.bi(q,a)
if(p>=0)q[p].b=b
else q.push(o.bS(a,b))}},
bk(a,b){var s,r,q=this,p=A.q(q)
p.c.a(a)
p.i("2()").a(b)
if(q.J(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.m(0,a,r)
return r},
a3(a,b){var s=this
if(typeof b=="string")return s.dJ(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.dJ(s.c,b)
else return s.il(b)},
il(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.bI(a)
r=n[s]
q=o.bi(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.dU(p)
if(r.length===0)delete n[s]
return p.b},
a2(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.bR()}},
Z(a,b){var s,r,q=this
A.q(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.a7(q))
s=s.c}},
d_(a,b,c){var s,r=A.q(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bS(b,c)
else s.b=c},
dJ(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dU(s)
delete a[b]
return s.b},
bR(){this.r=this.r+1&1073741823},
bS(a,b){var s=this,r=A.q(s),q=new A.jh(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bR()
return q},
dU(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bR()},
bI(a){return J.a9(a)&1073741823},
df(a,b){return a[this.bI(b)]},
bi(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1},
q(a){return A.pi(this)},
cc(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ipg:1}
A.j7.prototype={
$2(a,b){var s=this.a,r=A.q(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.q(this.a).i("~(1,2)")}}
A.jh.prototype={}
A.aJ.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gp(a){var s=this.a
return new A.eh(s,s.r,s.e,this.$ti.i("eh<1>"))},
u(a,b){return this.a.J(b)}}
A.eh.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iH:1}
A.bg.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gp(a){var s=this.a
return new A.bM(s,s.r,s.e,this.$ti.i("bM<1>"))}}
A.bM.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iH:1}
A.bL.prototype={
gk(a){return this.a.a},
gB(a){return this.a.a===0},
gp(a){var s=this.a
return new A.eg(s,s.r,s.e,this.$ti.i("eg<1,2>"))}}
A.eg.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a7(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.ad(s.a,s.b,r.$ti.i("ad<1,2>"))
r.c=s.c
return!0}},
$iH:1}
A.cM.prototype={
bI(a){return A.xO(a)&1073741823},
bi(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.of.prototype={
$1(a){return this.a(a)},
$S:43}
A.og.prototype={
$2(a,b){return this.a(a,b)},
$S:53}
A.oh.prototype={
$1(a){return this.a(A.Q(a))},
$S:41}
A.ap.prototype={
gV(a){return A.bA(this.dg())},
dg(){return A.y_(this.$r,this.b8())},
q(a){return this.dT(!1)},
dT(a){var s,r,q,p,o,n=this.fz(),m=this.b8(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.r1(o):l+A.u(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fz(){var s,r=this.$s
while($.lH.length<=r)B.a.j($.lH,null)
s=$.lH[r]
if(s==null){s=this.fj()
B.a.m($.lH,r,s)}return s},
fj(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.qG(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.uV(j,!1,k)
j.$flags=3
return j}}
A.d6.prototype={
b8(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.d6&&this.$s===b.$s&&J.l(this.a,b.a)&&J.l(this.b,b.b)},
gS(a){return A.h4(this.$s,this.a,this.b,B.f,B.f,B.f)}}
A.dJ.prototype={
b8(){return[this.a]},
C(a,b){if(b==null)return!1
return b instanceof A.dJ&&this.$s===b.$s&&J.l(this.a,b.a)},
gS(a){return A.h4(this.$s,this.a,B.f,B.f,B.f,B.f)}}
A.c2.prototype={
b8(){return[this.a,this.b,this.c]},
C(a,b){var s=this
if(b==null)return!1
return b instanceof A.c2&&s.$s===b.$s&&J.l(s.a,b.a)&&J.l(s.b,b.b)&&J.l(s.c,b.c)},
gS(a){var s=this
return A.h4(s.$s,s.a,s.b,s.c,B.f,B.f)}}
A.cw.prototype={
b8(){return this.a},
C(a,b){if(b==null)return!1
return b instanceof A.cw&&this.$s===b.$s&&A.vZ(this.a,b.a)},
gS(a){return A.h4(this.$s,A.v7(this.a),B.f,B.f,B.f,B.f)}}
A.dr.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gh1(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.qM(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
fk(){var s,r=this.a
if(!B.d.u(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
ct(a,b,c){var s=b.length
if(c>s)throw A.f(A.ah(c,0,s,null,null))
return new A.hz(this,b,c)},
cs(a,b){return this.ct(0,b,0)},
fu(a,b){var s,r=this.gh1()
if(r==null)r=A.b6(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.hP(s)},
$ijH:1,
$ivl:1}
A.hP.prototype={
gcV(){return this.b.index},
gcA(){var s=this.b
return s.index+s[0].length},
$idy:1,
$iet:1}
A.hz.prototype={
gp(a){return new A.eH(this.a,this.b,this.c)}}
A.eH.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.fu(l,s)
if(p!=null){m.d=p
o=p.gcA()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.a(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iH:1}
A.ez.prototype={
gcA(){return this.a+this.c.length},
$idy:1,
gcV(){return this.a}}
A.hX.prototype={
gp(a){return new A.hY(this.a,this.b,this.c)},
gt(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.ez(r,s)
throw A.f(A.an())}}
A.hY.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.ez(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iH:1}
A.le.prototype={}
A.ck.prototype={
gem(a){return a.byteLength},
gV(a){return B.eW},
e4(a,b,c){A.c5(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
e3(a,b,c){A.c5(a,b,c)
return new Uint16Array(a,b,c)},
e1(a,b,c){A.c5(a,b,c)
return new Float32Array(a,b,c)},
e2(a,b,c){A.c5(a,b,c)
return new Float64Array(a,b,c)},
e0(a,b,c){var s
A.c5(a,b,c)
s=new DataView(a,b,c)
return s},
$iV:1,
$ick:1}
A.dz.prototype={$idz:1}
A.en.prototype={
gaA(a){if(((a.$flags|0)&2)!==0)return new A.lP(a.buffer)
else return a.buffer},
fO(a,b,c,d){var s=A.ah(b,0,c,d,null)
throw A.f(s)},
d6(a,b,c,d){if(b>>>0!==b||b>c)this.fO(a,b,c,d)}}
A.lP.prototype={
gem(a){return this.a.byteLength},
e4(a,b,c){var s=A.pk(this.a,b,c)
s.$flags=3
return s},
e3(a,b,c){var s=A.v5(this.a,b,c)
s.$flags=3
return s},
e1(a,b,c){var s=A.v3(this.a,b,c)
s.$flags=3
return s},
e2(a,b,c){var s=A.v4(this.a,b,c)
s.$flags=3
return s},
e0(a,b,c){var s=A.v2(this.a,b,c)
s.$flags=3
return s}}
A.fZ.prototype={
gV(a){return B.eX},
$iV:1,
$iqm:1}
A.ax.prototype={
gk(a){return a.length},
dM(a,b,c,d,e){var s,r,q=a.length
this.d6(a,b,q,"start")
this.d6(a,c,q,"end")
if(b>c)throw A.f(A.ah(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.aP(e,null))
r=d.length
if(r-e<s)throw A.f(A.bt("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaS:1}
A.cl.prototype={
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
m(a,b,c){A.cz(c)
a.$flags&2&&A.r(a)
A.c4(b,a,a.length)
a[b]=c},
Y(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.r(a,5)
if(t.dQ.b(d)){this.dM(a,b,c,d,e)
return}this.cY(a,b,c,d,e)},
R(a,b,c,d){return this.Y(a,b,c,d,0)},
$ix:1,
$ii:1,
$ik:1}
A.aU.prototype={
m(a,b,c){A.w(c)
a.$flags&2&&A.r(a)
A.c4(b,a,a.length)
a[b]=c},
Y(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.r(a,5)
if(t.aj.b(d)){this.dM(a,b,c,d,e)
return}this.cY(a,b,c,d,e)},
R(a,b,c,d){return this.Y(a,b,c,d,0)},
$ix:1,
$ii:1,
$ik:1}
A.cQ.prototype={
gV(a){return B.eY},
E(a,b,c){return new Float32Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$icQ:1,
$ibq:1}
A.cR.prototype={
gV(a){return B.eZ},
E(a,b,c){return new Float64Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$icR:1,
$ice:1}
A.h_.prototype={
gV(a){return B.f_},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Int16Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1}
A.cS.prototype={
gV(a){return B.f0},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Int32Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$icS:1,
$ij2:1}
A.h0.prototype={
gV(a){return B.f1},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Int8Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1}
A.cT.prototype={
gV(a){return B.f4},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Uint16Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$icT:1,
$ikT:1}
A.eo.prototype={
gV(a){return B.f5},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Uint32Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$ikU:1}
A.ep.prototype={
gV(a){return B.f6},
gk(a){return a.length},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1}
A.cm.prototype={
gV(a){return B.f7},
gk(a){return a.length},
h(a,b){A.w(b)
A.c4(b,a,a.length)
return a[b]},
E(a,b,c){return new Uint8Array(a.subarray(b,A.bm(b,c,a.length)))},
W(a,b){return this.E(a,b,null)},
$iV:1,
$icm:1,
$ia_:1}
A.eR.prototype={}
A.eS.prototype={}
A.eT.prototype={}
A.eU.prototype={}
A.bi.prototype={
i(a){return A.f8(v.typeUniverse,this,a)},
H(a){return A.rC(v.typeUniverse,this,a)}}
A.hK.prototype={}
A.i0.prototype={
q(a){return A.b0(this.a,null)}}
A.hF.prototype={
q(a){return this.a}}
A.f4.prototype={$ibS:1}
A.l8.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:16}
A.l7.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:70}
A.l9.prototype={
$0(){this.a.$0()},
$S:17}
A.la.prototype={
$0(){this.a.$0()},
$S:17}
A.lM.prototype={
eW(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.dR(new A.lN(this,b),0),a)
else throw A.f(A.aG("`setTimeout()` not found."))},
aB(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aG("Canceling a timer."))}}
A.lN.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:0}
A.eI.prototype={
bg(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bv(a)
else{s=r.a
if(q.i("O<1>").b(a))s.d5(a)
else s.c_(a)}},
cv(a,b){var s=this.a
if(this.b)s.b7(new A.aE(a,b))
else s.b6(new A.aE(a,b))},
$ifx:1}
A.lV.prototype={
$1(a){return this.a.$2(0,a)},
$S:33}
A.lW.prototype={
$2(a,b){this.a.$2(1,new A.e7(a,t.l.a(b)))},
$S:57}
A.mE.prototype={
$2(a,b){this.a(A.w(a),b)},
$S:60}
A.d8.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
hn(a,b){var s,r,q
a=A.w(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
l(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.l()){o.b=s.gn()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.hn(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.rw
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.rw
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.bt("sync*"))}return!1},
j1(a){var s,r,q=this
if(a instanceof A.cx){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.j(r,q.a)
q.a=s
return 2}else{q.d=J.B(a)
return 2}},
$iH:1}
A.cx.prototype={
gp(a){return new A.d8(this.a(),this.$ti.i("d8<1>"))}}
A.aE.prototype={
q(a){return A.u(this.a)},
$ia0:1,
gb5(){return this.b}}
A.iD.prototype={
$0(){this.c.a(null)
this.b.bZ(null)},
$S:0}
A.hs.prototype={
q(a){var s=this.b.q(0)
return"TimeoutException after "+s+": "+this.a},
$iaR:1}
A.eK.prototype={
cv(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.bt("Future already completed"))
s.b6(A.wK(a,b))},
e8(a){return this.cv(a,null)},
$ifx:1}
A.bX.prototype={
bg(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.bt("Future already completed"))
s.bv(r.i("1/").a(a))},
hY(){return this.bg(null)}}
A.bZ.prototype={
iw(a){if((this.c&15)!==6)return!0
return this.b.b.cO(t.iW.a(this.d),a.a,t.y,t.K)},
ib(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.iM(q,m,a.b,o,n,t.l)
else p=l.cO(t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aD(s))){if((r.c&1)!==0)throw A.f(A.aP("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.aP("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.E.prototype={
b_(a,b,c){var s,r,q,p=this.$ti
p.H(c).i("1/(2)").a(a)
s=$.I
if(s===B.i){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.ih(b,"onError",u.c))}else{c.i("@<0/>").H(p.c).i("1(2)").a(a)
if(b!=null)b=A.xg(b,s)}r=new A.E(s,c.i("E<0>"))
q=b==null?1:3
this.bt(new A.bZ(r,q,a,b,p.i("@<1>").H(c).i("bZ<1,2>")))
return r},
ew(a,b){return this.b_(a,null,b)},
dS(a,b,c){var s,r=this.$ti
r.H(c).i("1/(2)").a(a)
s=new A.E($.I,c.i("E<0>"))
this.bt(new A.bZ(s,19,a,b,r.i("@<1>").H(c).i("bZ<1,2>")))
return s},
bO(a){var s,r
t.mY.a(a)
s=this.$ti
r=new A.E($.I,s)
this.bt(new A.bZ(r,8,a,null,s.i("bZ<1,1>")))
return r},
ht(a){this.a=this.a&1|16
this.c=a},
bw(a){this.a=a.a&30|this.a&1
this.c=a.c},
bt(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bt(a)
return}r.bw(s)}A.dO(null,null,r.b,t.M.a(new A.lg(r,a)))}},
dF(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.dF(a)
return}m.bw(n)}l.a=m.bD(a)
A.dO(null,null,m.b,t.M.a(new A.lk(l,m)))}},
ba(){var s=t.F.a(this.c)
this.c=null
return this.bD(s)},
bD(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bZ(a){var s,r=this,q=r.$ti
q.i("1/").a(a)
s=r.ba()
q.c.a(a)
r.a=8
r.c=a
A.d2(r,s)},
c_(a){var s,r=this
r.$ti.c.a(a)
s=r.ba()
r.a=8
r.c=a
A.d2(r,s)},
fh(a){var s,r,q=this
if((a.a&16)!==0){s=q.b===a.b
s=!(s||s)}else s=!1
if(s)return
r=q.ba()
q.bw(a)
A.d2(q,r)},
b7(a){var s=this.ba()
this.ht(a)
A.d2(this,s)},
fg(a,b){A.b6(a)
t.l.a(b)
this.b7(new A.aE(a,b))},
bv(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("O<1>").b(a)){this.d5(a)
return}this.d2(a)},
d2(a){var s=this
s.$ti.c.a(a)
s.a^=2
A.dO(null,null,s.b,t.M.a(new A.li(s,a)))},
d5(a){A.pq(this.$ti.i("O<1>").a(a),this,!1)
return},
b6(a){this.a^=2
A.dO(null,null,this.b,t.M.a(new A.lh(this,a)))},
$iO:1}
A.lg.prototype={
$0(){A.d2(this.a,this.b)},
$S:0}
A.lk.prototype={
$0(){A.d2(this.b,this.a.a)},
$S:0}
A.lj.prototype={
$0(){A.pq(this.a.a,this.b,!0)},
$S:0}
A.li.prototype={
$0(){this.a.c_(this.b)},
$S:0}
A.lh.prototype={
$0(){this.a.b7(this.b)},
$S:0}
A.ln.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
j=q.b.b.eu(t.mY.a(q.d),t.z)}catch(p){s=A.aD(p)
r=A.cA(p)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
o=r
if(o==null)o=A.p7(q)
n=k.a
n.c=new A.aE(q,o)
q=n}q.b=!0
return}if(j instanceof A.E&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.E){m=k.b.a
l=new A.E(m.b,m.$ti)
j.b_(new A.lo(l,m),new A.lp(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.lo.prototype={
$1(a){this.a.fh(this.b)},
$S:16}
A.lp.prototype={
$2(a,b){A.b6(a)
t.l.a(b)
this.a.b7(new A.aE(a,b))},
$S:129}
A.lm.prototype={
$0(){var s,r,q,p,o,n,m,l
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
q.c=p.b.b.cO(o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(l){s=A.aD(l)
r=A.cA(l)
q=s
p=r
if(p==null)p=A.p7(q)
o=this.a
o.c=new A.aE(q,p)
o.b=!0}},
$S:0}
A.ll.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.iw(s)&&p.a.e!=null){p.c=p.a.ib(s)
p.b=!1}}catch(o){r=A.aD(o)
q=A.cA(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.p7(p)
m=l.b
m.c=new A.aE(p,n)
p=m}p.b=!0}},
$S:0}
A.hA.prototype={}
A.cq.prototype={
gk(a){var s={},r=new A.E($.I,t.h0)
s.a=0
this.en(new A.ka(s,this),!0,new A.kb(s,r),r.gff())
return r}}
A.ka.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.i("~(1)")}}
A.kb.prototype={
$0(){this.b.bZ(this.a.a)},
$S:0}
A.f1.prototype={
gh9(){var s,r=this
if((r.b&8)===0)return A.q(r).i("bk<1>?").a(r.a)
s=A.q(r)
return s.i("bk<1>?").a(s.i("f2<1>").a(r.a).gco())},
ft(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.bk(A.q(q).i("bk<1>"))
return A.q(q).i("bk<1>").a(s)}r=A.q(q)
s=r.i("f2<1>").a(q.a).gco()
return r.i("bk<1>").a(s)},
ghD(){var s=this.a
if((this.b&8)!==0)s=t.d3.a(s).gco()
return A.q(this).i("d_<1>").a(s)},
f2(){if((this.b&4)!==0)return new A.cp("Cannot add event after closing")
return new A.cp("Cannot add event while adding a stream")},
hC(a,b,c,d){var s,r,q,p,o,n=this,m=A.q(n)
m.i("~(1)?").a(a)
t.jE.a(c)
if((n.b&3)!==0)throw A.f(A.bt("Stream has already been listened to."))
s=$.I
r=d?1:0
t.bm.H(m.c).i("1(2)").a(a)
A.vG(s,b)
t.M.a(c)
q=new A.d_(n,a,s,r|32,m.i("d_<1>"))
p=n.gh9()
if(((n.b|=1)&8)!==0){o=m.i("f2<1>").a(n.a)
o.sco(q)
o.cN()}else n.a=q
q.hu(p)
q.c9(new A.lL(n))
return q},
he(a){var s,r,q,p,o,n,m,l,k=this,j=A.q(k)
j.i("hf<1>").a(a)
s=null
if((k.b&8)!==0)s=j.i("f2<1>").a(k.a).aB()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.E)s=q}catch(n){p=A.aD(n)
o=A.cA(n)
m=new A.E($.I,t.cU)
j=A.b6(p)
l=t.l.a(o)
m.b6(new A.aE(j,l))
s=m}else s=s.bO(r)
j=new A.lK(k)
if(s!=null)s=s.bO(j)
else j.$0()
return s},
$irv:1,
$id1:1}
A.lL.prototype={
$0(){A.pH(this.a.d)},
$S:0}
A.lK.prototype={
$0(){},
$S:0}
A.hB.prototype={
ci(a){var s=this.$ti
s.c.a(a)
this.ghD().eZ(new A.d0(a,s.i("d0<1>")))}}
A.dD.prototype={}
A.dG.prototype={
gS(a){return(A.dA(this.a)^892482866)>>>0},
C(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.dG&&b.a===this.a}}
A.d_.prototype={
h2(){return this.w.he(this)},
bB(){var s=this.w,r=A.q(s)
r.i("hf<1>").a(this)
if((s.b&8)!==0)r.i("f2<1>").a(s.a).er()
A.pH(s.e)},
bC(){var s=this.w,r=A.q(s)
r.i("hf<1>").a(this)
if((s.b&8)!==0)r.i("f2<1>").a(s.a).cN()
A.pH(s.f)}}
A.dE.prototype={
hu(a){var s=this
A.q(s).i("bk<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e=(s.e|128)>>>0
a.bn(s)}},
er(){var s,r,q=this,p=q.e
if((p&8)!==0)return
s=(p+256|4)>>>0
q.e=s
if(p<256){r=q.r
if(r!=null)if(r.a===1)r.a=3}if((p&4)===0&&(s&64)===0)q.c9(q.gdv())},
cN(){var s=this,r=s.e
if((r&8)!==0)return
if(r>=256){r=s.e=r-256
if(r<256)if((r&128)!==0&&s.r.c!=null)s.r.bn(s)
else{r=(r&4294967291)>>>0
s.e=r
if((r&64)===0)s.c9(s.gdw())}}},
bB(){},
bC(){},
eZ(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.bk(A.q(r).i("bk<1>"))
q.j(0,a)
s=r.e
if((s&128)===0){s=(s|128)>>>0
r.e=s
if(s<256)q.bn(r)}},
ci(a){var s,r=this,q=A.q(r).c
q.a(a)
s=r.e
r.e=(s|64)>>>0
r.d.iO(r.a,a,q)
r.e=(r.e&4294967231)>>>0
r.d7((s&4)!==0)},
c9(a){var s,r=this
t.M.a(a)
s=r.e
r.e=(s|64)>>>0
a.$0()
r.e=(r.e&4294967231)>>>0
r.d7((s&4)!==0)},
d7(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=(p&4294967167)>>>0
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p=(p&4294967291)>>>0
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=(p^64)>>>0
if(r)q.bB()
else q.bC()
p=(q.e&4294967231)>>>0
q.e=p}if((p&128)!==0&&p<256)q.r.bn(q)},
$ihf:1,
$id1:1}
A.f3.prototype={
en(a,b,c,d){var s=this.$ti
s.i("~(1)?").a(a)
t.jE.a(c)
return this.a.hC(s.i("~(1)?").a(a),d,c,!0)}}
A.eL.prototype={}
A.d0.prototype={}
A.bk.prototype={
bn(a){var s,r=this
r.$ti.i("d1<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.yO(new A.ly(r,a))
r.a=1},
j(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else s.c=r.a=b}}
A.ly.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.i("d1<1>").a(this.b)
r=p.b
q=r.a
p.b=q
if(q==null)p.c=null
A.q(r).i("d1<1>").a(s).ci(r.b)},
$S:0}
A.c3.prototype={
gn(){var s=this
if(s.c)return s.$ti.c.a(s.b)
return s.$ti.c.a(null)},
l(){var s,r=this,q=r.a
if(q!=null){if(r.c){s=new A.E($.I,t.k)
r.b=s
r.c=!1
q.cN()
return s}throw A.f(A.bt("Already waiting for next."))}return r.fN()},
fN(){var s,r,q=this,p=q.b
if(p!=null){q.$ti.i("cq<1>").a(p)
s=new A.E($.I,t.k)
q.b=s
r=p.en(q.gh3(),!0,q.gh5(),q.gh7())
if(q.b!=null)q.a=r
return s}return $.tD()},
aB(){var s,r,q=this,p=q.a,o=q.b
q.b=null
if(p!=null){q.a=null
if(!q.c)t.k.a(o).bv(!1)
else q.c=!1
s=p.e=(p.e&4294967279)>>>0
if((s&8)===0){s=p.e=(s|8)>>>0
if((s&128)!==0){r=p.r
if(r.a===1)r.a=3}if((s&64)===0)p.r=null
p.f=p.h2()}s=p.f
return s==null?$.q3():s}return $.q3()},
h4(a){var s,r,q=this
q.$ti.c.a(a)
if(q.a==null)return
s=t.k.a(q.b)
q.b=a
q.c=!0
s.bZ(!0)
if(q.c){r=q.a
if(r!=null)r.er()}},
h8(a,b){var s,r,q=this
A.b6(a)
t.l.a(b)
s=q.a
r=t.k.a(q.b)
q.b=q.a=null
if(s!=null)r.b7(new A.aE(a,b))
else r.b6(new A.aE(a,b))},
h6(){var s=this,r=s.a,q=t.k.a(s.b)
s.b=s.a=null
if(r!=null)q.c_(!1)
else q.d2(!1)}}
A.fa.prototype={$iri:1}
A.hU.prototype={
iN(a){var s,r,q
t.M.a(a)
try{if(B.i===$.I){a.$0()
return}A.t_(null,null,this,a,t.H)}catch(q){s=A.aD(q)
r=A.cA(q)
A.i3(A.b6(s),t.l.a(r))}},
iO(a,b,c){var s,r,q
c.i("~(0)").a(a)
c.a(b)
try{if(B.i===$.I){a.$1(b)
return}A.t0(null,null,this,a,b,t.H,c)}catch(q){s=A.aD(q)
r=A.cA(q)
A.i3(A.b6(s),t.l.a(r))}},
cu(a){return new A.lJ(this,t.M.a(a))},
eu(a,b){b.i("0()").a(a)
if($.I===B.i)return a.$0()
return A.t_(null,null,this,a,b)},
cO(a,b,c,d){c.i("@<0>").H(d).i("1(2)").a(a)
d.a(b)
if($.I===B.i)return a.$1(b)
return A.t0(null,null,this,a,b,c,d)},
iM(a,b,c,d,e,f){d.i("@<0>").H(e).H(f).i("1(2,3)").a(a)
e.a(b)
f.a(c)
if($.I===B.i)return a.$2(b,c)
return A.xi(null,null,this,a,b,c,d,e,f)},
cL(a,b,c,d){return b.i("@<0>").H(c).H(d).i("1(2,3)").a(a)}}
A.lJ.prototype={
$0(){return this.a.iN(this.b)},
$S:0}
A.mw.prototype={
$0(){A.qt(this.a,this.b)},
$S:0}
A.d4.prototype={
gp(a){var s=this,r=new A.eO(s,s.r,A.q(s).i("eO<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gB(a){return this.a===0},
gK(a){return this.a!==0},
u(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.fl(b)},
fl(a){var s=this.d
if(s==null)return!1
return this.c7(s[this.c0(a)],a)>=0},
gt(a){var s=this.e
if(s==null)throw A.f(A.bt("No elements"))
return A.q(this).c.a(s.a)},
gD(a){var s=this.f
if(s==null)throw A.f(A.bt("No elements"))
return A.q(this).c.a(s.a)},
j(a,b){var s,r,q=this
A.q(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.d0(s==null?q.b=A.pr():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.d0(r==null?q.c=A.pr():r,b)}else return q.eX(b)},
eX(a){var s,r,q,p=this
A.q(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.pr()
r=p.c0(a)
q=s[r]
if(q==null)s[r]=[p.cd(a)]
else{if(p.c7(q,a)>=0)return!1
q.push(p.cd(a))}return!0},
a3(a,b){if((b&1073741823)===b)return this.fd(this.c,b)
else return this.hh(b)},
hh(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.c0(a)
r=n[s]
q=o.c7(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.d8(p)
return!0},
d0(a,b){A.q(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.cd(b)
return!0},
fd(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.d8(s)
delete a[b]
return!0},
dt(){this.r=this.r+1&1073741823},
cd(a){var s,r=this,q=new A.hO(A.q(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.dt()
return q},
d8(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.dt()},
c0(a){return J.a9(a)&1073741823},
c7(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.l(a[r].a,b))return r
return-1}}
A.hO.prototype={}
A.eO.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.a7(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iH:1}
A.y.prototype={
gp(a){return new A.a8(a,this.gk(a),A.ae(a).i("a8<y.E>"))},
O(a,b){return this.h(a,b)},
Z(a,b){var s,r
A.ae(a).i("~(y.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){b.$1(this.h(a,r))
if(s!==this.gk(a))throw A.f(A.a7(a))}},
gB(a){return this.gk(a)===0},
gK(a){return!this.gB(a)},
gt(a){if(this.gk(a)===0)throw A.f(A.an())
return this.h(a,0)},
gD(a){if(this.gk(a)===0)throw A.f(A.an())
return this.h(a,this.gk(a)-1)},
u(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.l(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.f(A.a7(a))}return!1},
a5(a,b){var s,r
A.ae(a).i("v(y.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gk(a))throw A.f(A.a7(a))}return!0},
aj(a,b){var s,r
A.ae(a).i("v(y.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.f(A.a7(a))}return!1},
ab(a,b){var s
if(this.gk(a)===0)return""
s=A.po("",a,b)
return s.charCodeAt(0)==0?s:s},
cQ(a,b){var s=A.ae(a)
return new A.aZ(a,s.i("v(y.E)").a(b),s.i("aZ<y.E>"))},
cR(a,b){return new A.bW(a,b.i("bW<0>"))},
aL(a,b,c){var s=A.ae(a)
return new A.aT(a,s.H(c).i("1(y.E)").a(b),s.i("@<y.E>").H(c).i("aT<1,2>"))},
bH(a,b,c,d){var s,r,q
d.a(b)
A.ae(a).H(d).i("1(1,y.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gk(a))throw A.f(A.a7(a))}return r},
T(a,b){return A.aY(a,b,null,A.ae(a).i("y.E"))},
an(a,b){return A.aY(a,0,A.bz(b,"count",t.S),A.ae(a).i("y.E"))},
ey(a){var s,r=A.qS(A.ae(a).i("y.E"))
for(s=0;s<this.gk(a);++s)r.j(0,this.h(a,s))
return r},
j(a,b){var s
A.ae(a).i("y.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
bG(a,b){return new A.bD(a,A.ae(a).i("@<y.E>").H(b).i("bD<1,2>"))},
E(a,b,c){var s,r=this.gk(a)
if(c==null)c=r
A.ay(b,c,r)
s=A.Y(this.bm(a,b,c),A.ae(a).i("y.E"))
return s},
W(a,b){return this.E(a,b,null)},
bm(a,b,c){A.ay(b,c,this.gk(a))
return A.aY(a,b,c,A.ae(a).i("y.E"))},
al(a,b,c,d){var s
A.ae(a).i("y.E?").a(d)
A.ay(b,c,this.gk(a))
for(s=b;s<c;++s)this.m(a,s,d)},
Y(a,b,c,d,e){var s,r,q,p,o
A.ae(a).i("i<y.E>").a(d)
A.ay(b,c,this.gk(a))
s=c-b
if(s===0)return
A.ai(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dc(d,e).b1(0,!1)
r=0}p=J.n(q)
if(r+s>p.gk(q))throw A.f(A.qF())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
R(a,b,c,d){return this.Y(a,b,c,d,0)},
aX(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.l(this.h(a,s),b))return s
return-1},
bQ(a,b,c){var s,r
A.ae(a).i("i<y.E>").a(c)
if(t.j.b(c))this.R(a,b,b+c.length,c)
else for(s=J.B(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
q(a){return A.pd(a,"[","]")},
$ix:1,
$ii:1,
$ik:1}
A.U.prototype={
bf(a,b,c){var s=A.q(this)
return A.qT(this,s.i("U.K"),s.i("U.V"),b,c)},
Z(a,b){var s,r,q,p=A.q(this)
p.i("~(U.K,U.V)").a(b)
for(s=this.gX(),s=s.gp(s),p=p.i("U.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
ga7(){return this.gX().aL(0,new A.jy(this),A.q(this).i("ad<U.K,U.V>"))},
J(a){return this.gX().u(0,a)},
gk(a){var s=this.gX()
return s.gk(s)},
gB(a){var s=this.gX()
return s.gB(s)},
gK(a){var s=this.gX()
return s.gK(s)},
gaN(){return new A.eP(this,A.q(this).i("eP<U.K,U.V>"))},
q(a){return A.pi(this)},
$iL:1}
A.jy.prototype={
$1(a){var s=this.a,r=A.q(s)
r.i("U.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("U.V").a(s)
return new A.ad(a,s,r.i("ad<U.K,U.V>"))},
$S(){return A.q(this.a).i("ad<U.K,U.V>(U.K)")}}
A.jz.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.u(a)
r.a=(r.a+=s)+": "
s=A.u(b)
r.a+=s},
$S:40}
A.eP.prototype={
gk(a){var s=this.a
return s.gk(s)},
gB(a){var s=this.a
return s.gB(s)},
gK(a){var s=this.a
return s.gK(s)},
gt(a){var s=this.a,r=s.gX()
r=s.h(0,r.gt(r))
return r==null?this.$ti.y[1].a(r):r},
gD(a){var s=this.a,r=s.gX()
r=s.h(0,r.gD(r))
return r==null?this.$ti.y[1].a(r):r},
gp(a){var s=this.a,r=s.gX()
return new A.eQ(r.gp(r),s,this.$ti.i("eQ<1,2>"))}}
A.eQ.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.bO.prototype={
gB(a){return this.gk(this)===0},
gK(a){return this.gk(this)!==0},
q(a){return A.pd(this,"{","}")},
an(a,b){return A.rd(this,b,A.q(this).c)},
T(a,b){return A.ra(this,b,A.q(this).c)},
gt(a){var s=this.gp(this)
if(!s.l())throw A.f(A.an())
return s.gn()},
gD(a){var s,r=this.gp(this)
if(!r.l())throw A.f(A.an())
do s=r.gn()
while(r.l())
return s},
O(a,b){var s,r
A.ai(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.j1(b,b-r,this,"index"))},
$ix:1,
$ii:1,
$ico:1}
A.f_.prototype={}
A.hL.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.hc(b):s}},
gk(a){return this.b==null?this.c.a:this.aQ().length},
gB(a){return this.gk(0)===0},
gK(a){return this.gk(0)>0},
gX(){if(this.b==null){var s=this.c
return new A.aJ(s,A.q(s).i("aJ<1>"))}return new A.hM(this)},
gaN(){var s,r=this
if(r.b==null){s=r.c
return new A.bg(s,A.q(s).i("bg<2>"))}return A.pj(r.aQ(),new A.ls(r),t.N,t.z)},
m(a,b,c){var s,r,q=this
A.Q(b)
if(q.b==null)q.c.m(0,b,c)
else if(q.J(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.hK().m(0,b,c)},
J(a){if(this.b==null)return this.c.J(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
Z(a,b){var s,r,q,p,o=this
t.jU.a(b)
if(o.b==null)return o.c.Z(0,b)
s=o.aQ()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.m8(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.f(A.a7(o))}},
aQ(){var s=t.lH.a(this.c)
if(s==null)s=this.c=A.b(Object.keys(this.a),t.s)
return s},
hK(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.A(t.N,t.z)
r=n.aQ()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.m(0,o,n.h(0,o))}if(p===0)B.a.j(r,"")
else B.a.a2(r)
n.a=n.b=null
return n.c=s},
hc(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.m8(this.a[a])
return this.b[a]=s}}
A.ls.prototype={
$1(a){return this.a.h(0,A.Q(a))},
$S:41}
A.hM.prototype={
gk(a){return this.a.gk(0)},
O(a,b){var s=this.a
if(s.b==null)s=s.gX().O(0,b)
else{s=s.aQ()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gp(a){var s=this.a
if(s.b==null){s=s.gX()
s=s.gp(s)}else{s=s.aQ()
s=new J.ba(s,s.length,A.F(s).i("ba<1>"))}return s},
u(a,b){return this.a.J(b)}}
A.lR.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:38}
A.lQ.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:38}
A.di.prototype={}
A.fz.prototype={}
A.fD.prototype={}
A.du.prototype={
q(a){var s=A.fE(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.fX.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.fW.prototype={
ec(a,b){var s=A.x9(a,this.gi_().a)
return s},
aC(a,b){var s=A.vO(a,this.gi2().b,null)
return s},
gi2(){return B.bE},
gi_(){return B.bD}}
A.j9.prototype={}
A.j8.prototype={}
A.lu.prototype={
eA(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.d.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
o=A.P(117)
s.a+=o
o=A.P(100)
s.a+=o
o=p>>>8&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.P(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.d.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
switch(p){case 8:o=A.P(98)
s.a+=o
break
case 9:o=A.P(116)
s.a+=o
break
case 10:o=A.P(110)
s.a+=o
break
case 12:o=A.P(102)
s.a+=o
break
case 13:o=A.P(114)
s.a+=o
break
default:o=A.P(117)
s.a+=o
o=A.P(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.P(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.P(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.d.a4(a,r,q)
r=q+1
o=A.P(92)
s.a+=o
o=A.P(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.d.a4(a,r,m)},
bY(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.f(new A.fX(a,null))}B.a.j(s,a)},
bP(a){var s,r,q,p,o=this
if(o.ez(a))return
o.bY(a)
try{s=o.b.$1(a)
if(!o.ez(s)){q=A.qN(a,null,o.gdA())
throw A.f(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.aD(p)
q=A.qN(a,r,o.gdA())
throw A.f(q)}},
ez(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.c.q(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.eA(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.bY(a)
q.iZ(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.f.b(a)){q.bY(a)
r=q.j_(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
iZ(a){var s,r,q=this.c
q.a+="["
s=J.n(a)
if(s.gK(a)){this.bP(s.h(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.bP(s.h(a,r))}}q.a+="]"},
j_(a){var s,r,q,p,o,n,m=this,l={}
if(a.gB(a)){m.c.a+="{}"
return!0}s=a.gk(a)*2
r=A.ag(s,null,!1,t.O)
q=l.a=0
l.b=!0
a.Z(0,new A.lv(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.eA(A.Q(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.bP(r[n])}p.a+="}"
return!0}}
A.lv.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.m(s,r.a++,a)
B.a.m(s,r.a++,b)},
$S:40}
A.lt.prototype={
gdA(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.hv.prototype={
eb(a,b){t.L.a(a)
return(b===!0?B.f9:B.f8).cz(a)},
ea(a){return this.eb(a,null)}}
A.kV.prototype={
cz(a){var s,r,q,p=a.length,o=A.ay(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.lS(s)
if(r.fB(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.cq()}return B.C.E(s,0,r.b)}}
A.lS.prototype={
cq(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.r(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
hN(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.r(r)
o=r.length
if(!(q<o))return A.a(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.a(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s&63|128
return!0}else{n.cq()
return!1}},
fB(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.r(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.hN(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cq()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.r(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.r(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.hw.prototype={
cz(a){return new A.f9(this.a).c1(t.L.a(a),0,null,!0)}}
A.f9.prototype={
c1(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.ay(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.wc(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.wb(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.c2(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.wd(o)
l.b=0
throw A.f(A.dp(m,a,p+l.c))}return n},
c2(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.b.F(b+c,2)
r=q.c2(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.c2(a,s,c,d)}return q.hZ(a,b,c,d)},
hZ(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bj(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.P(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.P(h)
e.a+=p
break
case 65:p=A.P(h)
e.a+=p;--d
break
default:p=A.P(h)
e.a=(e.a+=p)+p
break}else{k.b=g
k.c=d-1
return""}g=0}if(d===a0)break A
o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]}o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]
if(s<128){for(;;){if(!(o<a0)){n=a0
break}m=o+1
if(!(o>=0&&o<c))return A.a(a,o)
s=a[o]
if(s>=128){n=m-1
o=m
break}o=m}if(n-d<20)for(l=d;l<n;++l){if(!(l<c))return A.a(a,l)
p=A.P(a[l])
e.a+=p}else{p=A.bu(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.P(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.bp.prototype={
C(a,b){if(b==null)return!1
return b instanceof A.bp&&this.a===b.a},
gS(a){return B.b.gS(this.a)},
a6(a,b){return B.b.a6(this.a,t.jS.a(b).a)},
q(a){var s,r,q,p=this.a,o=p%36e8,n=B.b.F(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.b.F(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.d.iz(B.b.q(o%1e6),6,"0")},
$ibd:1}
A.hE.prototype={
q(a){return this.ap()},
$ibE:1}
A.a0.prototype={
gb5(){return A.vg(this)}}
A.fn.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.fE(s)
return"Assertion failed"}}
A.bS.prototype={}
A.b9.prototype={
gc6(){return"Invalid argument"+(!this.a?"(s)":"")},
gc5(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.u(p),n=s.gc6()+q+o
if(!s.a)return n
return n+s.gc5()+": "+A.fE(s.gcI())},
gcI(){return this.b}}
A.cn.prototype={
gcI(){return A.fc(this.b)},
gc6(){return"RangeError"},
gc5(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.u(q):""
else if(q==null)s=": Not greater than or equal to "+A.u(r)
else if(q>r)s=": Not in inclusive range "+A.u(r)+".."+A.u(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.u(r)
return s}}
A.fQ.prototype={
gcI(){return A.w(this.b)},
gc6(){return"RangeError"},
gc5(){if(A.w(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icn:1,
gk(a){return this.f}}
A.eD.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.ht.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.cp.prototype={
q(a){return"Bad state: "+this.a}}
A.fy.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.fE(s)+"."}}
A.h5.prototype={
q(a){return"Out of Memory"},
gb5(){return null},
$ia0:1}
A.ey.prototype={
q(a){return"Stack Overflow"},
gb5(){return null},
$ia0:1}
A.hG.prototype={
q(a){return"Exception: "+this.a},
$iaR:1}
A.W.prototype={
q(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.d.a4(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.d.a4(e,i,j)+k+"\n"+B.d.ag(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.u(f)+")"):g},
$iaR:1}
A.i.prototype={
bG(a,b){return A.cF(this,A.q(this).i("i.E"),b)},
aL(a,b,c){var s=A.q(this)
return A.pj(this,s.H(c).i("1(i.E)").a(b),s.i("i.E"),c)},
cQ(a,b){var s=A.q(this)
return new A.aZ(this,s.i("v(i.E)").a(b),s.i("aZ<i.E>"))},
cR(a,b){return new A.bW(this,b.i("bW<0>"))},
u(a,b){var s
for(s=this.gp(this);s.l();)if(J.l(s.gn(),b))return!0
return!1},
Z(a,b){var s
A.q(this).i("~(i.E)").a(b)
for(s=this.gp(this);s.l();)b.$1(s.gn())},
a5(a,b){var s
A.q(this).i("v(i.E)").a(b)
for(s=this.gp(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ab(a,b){var s,r,q=this.gp(this)
if(!q.l())return""
s=J.bn(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.bn(q.gn())
while(q.l())}else{r=s
do r=r+b+J.bn(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
aj(a,b){var s
A.q(this).i("v(i.E)").a(b)
for(s=this.gp(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
b1(a,b){var s=A.q(this).i("i.E")
if(b)s=A.Y(this,s)
else{s=A.Y(this,s)
s.$flags=1
s=s}return s},
ex(a){return this.b1(0,!0)},
gk(a){var s,r=this.gp(this)
for(s=0;r.l();)++s
return s},
gB(a){return!this.gp(this).l()},
gK(a){return!this.gB(this)},
an(a,b){return A.rd(this,b,A.q(this).i("i.E"))},
T(a,b){return A.ra(this,b,A.q(this).i("i.E"))},
gt(a){var s=this.gp(this)
if(!s.l())throw A.f(A.an())
return s.gn()},
gD(a){var s,r=this.gp(this)
if(!r.l())throw A.f(A.an())
do s=r.gn()
while(r.l())
return s},
O(a,b){var s,r
A.ai(b,"index")
s=this.gp(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.j1(b,b-r,this,"index"))},
q(a){return A.uL(this,"(",")")}}
A.ad.prototype={
q(a){return"MapEntry("+A.u(this.a)+": "+A.u(this.b)+")"}}
A.ab.prototype={
gS(a){return A.m.prototype.gS.call(this,0)},
q(a){return"null"}}
A.m.prototype={$im:1,
C(a,b){return this===b},
gS(a){return A.dA(this)},
q(a){return"Instance of '"+A.ha(this)+"'"},
gV(a){return A.y9(this)},
toString(){return this.q(this)}}
A.hZ.prototype={
q(a){return""},
$iaX:1}
A.ar.prototype={
gp(a){return new A.cU(this.a)},
gD(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.bt("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.rJ(q,r)}return r}}
A.cU.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.rJ(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iH:1}
A.bj.prototype={
gk(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ivs:1}
A.h2.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."},
$iaR:1}
A.ow.prototype={
$1(a){return this.a.bg(this.b.i("0/?").a(a))},
$S:33}
A.ox.prototype={
$1(a){if(a==null)return this.a.e8(new A.h2(a===undefined))
return this.a.e8(a)},
$S:33}
A.cs.prototype={
ap(){return"TextAlign."+this.b}}
A.iq.prototype={
$2(a,b){var s=t.dt
s=s.a(a).b-s.a(b).b
if(s>0)return 1
else if(s<0)return-1
return 0},
$S:63}
A.c0.prototype={}
A.hh.prototype={
dW(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h=A.b([i.cn(b,c),i.cn(b,d),i.cn(b,e)],t.b)
for(s=1/0,r=-1/0,q=0;q<3;++q){p=h[q]
if(0>=p.length)return A.a(p,0)
o=p[0]
s=Math.min(s,o)
r=Math.max(r,o)}for(o=i.b,n=B.c.U(s/o)+1,m=h;l=n*o,l<r;++n,m=j){k=i.dQ(m,0,l)
j=k.b
i.dK(k.a)
if(j.length<3)return}i.dK(m)},
cn(a,b){var s,r,q,p,o,n=A.b([],t.n)
for(s=this.a,r=b*s,q=a.length,p=0;p<s;++p){o=r+p
if(!(o<q))return A.a(a,o)
n.push(a[o])}return n},
dK(a){var s,r,q,p,o,n,m,l,k,j,i=this
t.x.a(a)
if(a.length<3)return
if(B.a.aj(a,A.z1())){i.c4(a)
return}for(s=a.length,r=1/0,q=-1/0,p=0;p<s;++p){o=a[p]
if(1>=o.length)return A.a(o,1)
n=o[1]
r=Math.min(r,n)
q=Math.max(q,n)}for(s=i.b,m=B.c.U(r/s)+1,l=a;n=m*s,n<q;++m,l=j){k=i.dQ(l,1,n)
j=k.b
i.c4(k.a)
if(j.length<3)return}i.c4(l)},
dQ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i
t.x.a(a)
s=t.b
r=A.b([],s)
q=A.b([],s)
p=a.length
for(o=0;o<p;){s=a.length
if(!(o<s))return A.a(a,o)
n=a[o];++o
m=o%p
if(!(m<s))return A.a(a,m)
l=a[m]
s=n.length
if(1>=s)return A.a(n,1)
m=n[1]
if(m<-32767.5||m>32766.5){B.a.j(r,n)
B.a.j(q,n)
continue}if(!(b<s))return A.a(n,b)
k=n[b]
if(!(b<l.length))return A.a(l,b)
j=l[b]
if(k<=c)B.a.j(r,n)
if(k>=c)B.a.j(q,n)
if(1>=l.length)return A.a(l,1)
s=l[1]
if(s<-32767.5||s>32766.5)continue
if(!(k<c&&j>c))s=k>c&&j<c
else s=!0
if(s){i=this.fn(n,l,b,c)
B.a.j(r,i)
B.a.j(q,i)}}return new A.e(r,q)},
fn(a,b,c,d){var s,r,q,p,o,n,m,l,k=t.o
k.a(a)
k.a(b)
k=a.length
if(0>=k)return A.a(a,0)
s=a[0]
r=b.length
if(0>=r)return A.a(b,0)
q=b[0]
if(!(s>q))if(s===q){if(1>=k)return A.a(a,1)
k=a[1]
if(1>=r)return A.a(b,1)
k=k>b[1]
p=k}else p=!1
else p=!0
o=p?b:a
n=p?a:b
if(!(c<o.length))return A.a(o,c)
k=o[c]
if(!(c<n.length))return A.a(n,c)
m=(d-k)/(n[c]-k)
k=A.b([],t.n)
for(s=this.a,l=0;l<s;++l){if(l===c)r=d
else{if(!(l<o.length))return A.a(o,l)
r=o[l]
if(!(l<n.length))return A.a(n,l)
r+=(n[l]-r)*m}k.push(r)}return k},
c4(a){var s,r,q,p,o,n
t.x.a(a)
s=a.length
if(s<3)return
r=this.c
q=B.b.a1(r.length,this.a)
for(p=0;p<a.length;a.length===s||(0,A.j)(a),++p)B.a.v(r,a[p])
for(s=this.d,o=1;n=o+1,n<a.length;o=n){B.a.j(s,q)
r=q+o
B.a.j(s,r)
B.a.j(s,r+1)}}}
A.o_.prototype={
$2(a,b){var s,r,q,p,o,n,m
if(a===b)return
s=Math.min(a,b)
r=Math.max(a,b)
for(q=this.a,p=B.c.U(s/q)+1,o=this.b,n=b-a;m=p*q,m<r;++p)B.a.j(o,(m-a)/n)},
$S:15}
A.hx.prototype={
C(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.hx)if(b.a==this.a)if(b.b===this.b){s=t.N
s=A.yv(b.c,this.c,s,s)}return s},
gS(a){return A.h4(this.a,this.b,A.v8(this.c.ga7().aL(0,new A.l3(),t.O)),2,null,!0)}}
A.l3.prototype={
$1(a){t.gc.a(a)
return new A.e(a.a,a.b)},
$S:71}
A.eu.prototype={}
A.fO.prototype={
q(a){return"HTTP "+this.a+" for "+this.b},
$iaR:1}
A.fs.prototype={
aB(){var s,r,q
if(this.a)return
this.a=!0
for(s=this.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)s[q].$0()
B.a.a2(s)}}
A.df.prototype={
q(a){return"Cancelled"},
$iaR:1}
A.h1.prototype={
aE(a,b,c,d){return this.eF(a,t.pp.a(b),c,d)},
eD(a,b,c){return this.aE(a,b,c,B.aD)},
eE(a,b,c){return this.aE(a,b,null,c)},
eC(a,b){return this.aE(a,b,null,B.aD)},
eF(a,b,a0,a1){var s=0,r=A.a5(t.mk),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c
var $async$aE=A.a6(function(a2,a3){if(a2===1){o.push(a3)
s=p}for(;;)switch(s){case 0:f={}
e=a0==null
d=e?null:a0.a
if(d===!0)throw A.f(B.ai)
d=v.G
m=A.aH(new d.Headers())
b.Z(0,new A.jE(m))
l=A.aH(new d.AbortController())
f.a=!1
k=A.re(a1,new A.jF(f,l))
if(!e){h=t.M.a(new A.jG(l))
if(a0.a)h.$0()
else B.a.j(a0.b,h)}p=4
s=7
return A.C(A.ov(A.aH(d.fetch(a,{headers:m,signal:A.aH(l.signal)})),t.m),$async$aE)
case 7:j=a3
s=8
return A.C(A.ov(A.aH(j.arrayBuffer()),t.eb),$async$aE)
case 8:i=a3
d=A.w(j.status)
h=A.pk(i,0,null)
q=new A.eu(d,h)
n=[1]
s=5
break
n.push(6)
s=5
break
case 4:p=3
c=o.pop()
if(f.a)throw A.f(new A.hs("No answer from "+a,a1))
f=e?null:a0.a
if(f===!0)throw A.f(B.ai)
throw c
n.push(6)
s=5
break
case 3:n=[2]
case 5:p=2
k.aB()
s=n.pop()
break
case 6:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$aE,r)}}
A.jE.prototype={
$2(a,b){A.Q(a)
A.Q(b)
if(!B.eQ.u(0,a.toLowerCase()))this.a.append(a,b)},
$S:72}
A.jF.prototype={
$0(){this.a.a=!0
this.b.abort()},
$S:0}
A.jG.prototype={
$0(){return this.a.abort()},
$S:0}
A.iw.prototype={
iG(a,b){return A.au(A.aG("A browser cannot read the file "+this.a))}}
A.ek.prototype={}
A.mv.prototype={
$1(a){return A.aH(a)===this.a},
$S:73}
A.oC.prototype={
$2(a,b){var s,r,q,p,o=a.length
if(!(b>=0&&b<o))return A.a(a,b)
s=a[b]
r=b+1
if(!(r<o))return A.a(a,r)
q=a[r]
r=b+2
if(!(r<o))return A.a(a,r)
p=a[r]
return this.a?s*256+q+p/256-32768:-1e4+(s*65536+q*256+p)*0.1},
$S:92}
A.oD.prototype={
$1(a){return B.c.M(B.c.G(a/8+0.5019607843137255,0,1)*255)/255*8-4.015686274509804},
$S:3}
A.k6.prototype={
av(a,b,c,d){var s,r,q,p,o,n,m
t.o.a(a)
for(s=this.r,r=b*10+c,q=s.length,p=a.$flags|0,o=0;o<4;++o){n=a[o]
m=r+o
if(!(m<q))return A.a(s,m)
m=s[m]
p&2&&A.r(a)
if(!(o<4))return A.a(a,o)
a[o]=n+m*d}},
eJ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.o.a(c)
B.x.al(c,0,4,0)
switch(h.a){case 1:s=h.b
r=a*s*2
q=b*s*2
p=B.c.G(Math.acos(B.c.G(h.dm(0,r,q),-1,1)),0,1.5707963267948966)
o=Math.atan(Math.sqrt(r*r+q*q))*4/3.141592653589793/3.141592653589793
h.av(c,0,2,p*o)
h.av(c,0,6,(1.5707963267948966-p)*o)
break
case 2:s=h.b
r=a*s*2
q=b*s*2
n=A.r9(r,q)
s=h.r
if(0>=s.length)return A.a(s,0)
s=s[0]
m=Math.atan(Math.sqrt(r*r+q*q))*2/3.141592653589793
s=(n+(s+3.141592653589793))/3.141592653589793+0.5
l=1-Math.abs(s-2*Math.floor(s/2)-1)
h.av(c,0,2,m*l)
h.av(c,0,6,m*(1-l))
break
case 3:s=h.b
r=a*s*2
q=b*s*2
for(s=h.r.length/10|0,k=0;k<s;++k){j=B.c.G(h.dn(k,r,q,!0),0,1)
i=2*j
if(j>0.5)h.av(c,k,6,(i-1)/s)
else h.av(c,k,2,(1-i)/s)}break
case 4:s=h.b
j=B.c.G(h.dm(0,a*s*2,b*s*2),0,1)
s=2*j
if(j>0.5)h.av(c,0,6,s-1)
else h.av(c,0,2,1-s)
break
default:h.hz(a,b,c)}},
dn(a,b,c,d){var s,r,q,p,o,n,m=this.r,l=a*10,k=m.length
if(!(l<k))return A.a(m,l)
s=m[l]
r=s+(d?0:3.141592653589793);++l
if(!(l<k))return A.a(m,l)
q=m[l]
p=d?-Math.cos(r):Math.cos(r)
o=d?-Math.sin(r):Math.sin(r)
n=Math.cos(q)
return(Math.sin(q)-(c*p*n-b*o*n))/Math.sqrt(1+b*b+c*c)},
dm(a,b,c){return this.dn(a,b,c,!1)},
hz(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
t.o.a(a1)
s=this.r
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
p=Math.atan(0.625*Math.sqrt(a*a+a0*a0))
o=A.r9(a,a0)
n=this.b
m=1.875-n*1.75
l=n!==0.5?(Math.pow(m,p)-1)/(Math.pow(m,1.5707963267948966)-1)*1.5707963267948966:p
k=B.c.G(n*2,0,1)
j=(1-Math.cos(l))*k
q=(o+(q+3.141592653589793))/3.141592653589793+0.5
i=Math.abs(q-2*Math.floor(q/2)-1)
h=Math.sin(l)*k
if(5>=r)return A.a(s,5)
q=s[5]
if(9>=r)return A.a(s,9)
for(n=this.f,g=n.length,q=1-(q+(s[9]-q)*i)*h,f=a1.$flags|0,e=0;e<4;++e){d=s[2+e]
c=6+e
if(!(c<r))return A.a(s,c)
c=s[c]
if(!(e<g))return A.a(n,e)
b=n[e]
f&2&&A.r(a1)
if(!(e<4))return A.a(a1,e)
a1[e]=b*j*q+(d+(c-d)*i)*h}}}
A.al.prototype={
gbA(){var s,r,q=new A.k_(),p=new A.jZ(),o=this.a,n=q.$1(o),m=this.b,l=q.$1(m),k=this.c,j=q.$1(k),i=p.$1(0.2225045*n+0.7168786*l+0.0606169*j)
q=o===m
s=q&&m===k?i:p.$1((0.4360747*n+0.3850649*l+0.1430804*j)/0.96422)
r=q&&m===k?i:p.$1((0.0139322*n+0.0971045*l+0.7141733*j)/0.82521)
return new A.J(Math.max(0,116*i-16),500*(s-i),200*(i-r))}}
A.k_.prototype={
$1(a){return a<=0.04045?a/12.92:Math.pow((a+0.055)/1.055,2.4)},
$S:3}
A.jZ.prototype={
$1(a){return a>0.008856451679035631?Math.pow(a,0.3333333333333333):a/0.12841854934601665+0.13793103448275862},
$S:3}
A.jX.prototype={
$1(a){return a>0.20689655172413793?a*a*a:0.12841854934601665*(a-0.13793103448275862)},
$S:3}
A.jY.prototype={
$1(a){return B.c.G(a<=0.0031308?12.92*a:1.055*Math.pow(a,0.4166666666666667)-0.055,0,1)},
$S:3}
A.k4.prototype={
$0(){return A.vm(this.a)},
$S:46}
A.k0.prototype={
$1(a){A.Q(a)
return a+a},
$S:49}
A.k1.prototype={
$1(a){return A.Q(a).length!==0},
$S:20}
A.k2.prototype={
$2(a,b){var s,r=this.a
if(!(a<r.length))return A.a(r,a)
s=r[a]
if(B.d.cB(s,"%")){r=A.M(B.d.a4(s,0,s.length-1))
r=(r==null?0:r)/100}else{r=A.M(s)
r=(r==null?0:r)/b}return r},
$S:54}
A.k3.prototype={
$1(a){var s,r=this
if(a<0)++a
if(a>1)--a
if(a<0.16666666666666666){s=r.a
return s+(r.b-s)*6*a}if(a<0.5)return r.b
if(a<0.6666666666666666){s=r.a
return s+(r.b-s)*(0.6666666666666666-a)*6}return r.a},
$S:3}
A.z.prototype={
sa8(a){this.b=t.U.a(a)},
scW(a){this.e=t.U.a(a)},
sis(a){this.w=t.n4.a(a)}}
A.mF.prototype={
$1(a){t.t.a(a)
return a.w==null?a.b.h(0,this.a):this.b.$1(a)},
$S:1}
A.nZ.prototype={
$1(a){t.t.a(a)
return this.a},
$S:1}
A.nX.prototype={
$1(a){var s,r,q=this.a.$1(a)
if(typeof q=="string"&&B.d.u(q,"{")){s=this.b
r=s.h(0,q)
if(r==null){r=A.t4(q)
s.m(0,q,r)
s=r}else s=r
return s.$1(a)}return q instanceof A.br?q:A.ia(A.aA(q))},
$S:1}
A.nY.prototype={
$1(a){var s=this.a.$1(a)
return s instanceof A.br?s:A.ia(A.aA(s))},
$S:58}
A.mz.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=s.length,q=t.j,p=0,o="";p<s.length;s.length===r||(0,A.j)(s),++p){n=s[p]
o+=typeof n=="string"?n:A.aA(a.b.h(0,B.a.gt(q.a(n))))}return A.ia(o.charCodeAt(0)==0?o:o)},
$S:5}
A.mM.prototype={
$1(a){var s,r,q,p
A:{s=t.j.b(a)
r=null
q=!1
if(s){p=J.n(a)
if(p.gk(a)>=1)if("coalesce"===p.h(a,0)){r=p.W(a,1)
q=J.n(r)
q=q.gK(r)&&q.a5(r,new A.mN())}}if(q){s=["$images"]
B.a.v(s,r)
break A}if(s){s=[]
for(q=J.B(a);q.l();)s.push(this.$1(q.gn()))
break A}s=a
break A}return s},
$S:62}
A.mN.prototype={
$1(a){var s
if(t.j.b(a)){s=J.n(a)
s=s.gK(a)&&J.l(s.gt(a),"image")}else s=!1
return s},
$S:12}
A.mO.prototype={
$1(a){var s,r=this.a.$1(a)
A:{if(r instanceof A.br){s=r.q(0)
break A}s=r
break A}return s},
$S:1}
A.mK.prototype={
$1(a){return!0},
$S:2}
A.mL.prototype={
$1(a){return J.l(this.a.$1(a),!0)},
$S:2}
A.mk.prototype={
$2(a,b){return J.l(b,"$type")?a.c:a.b.h(0,b)},
$S:67}
A.mb.prototype={
$1(a){var s,r,q
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)if(!J.l(s[q].$1(a),!0))return!1
return!0},
$S:2}
A.mc.prototype={
$1(a){var s,r,q
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)if(J.l(s[q].$1(a),!0))return!0
return!1},
$S:2}
A.md.prototype={
$1(a){var s,r,q
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)if(J.l(s[q].$1(a),!0))return!1
return!0},
$S:2}
A.me.prototype={
$1(a){return!t.t.a(a).b.J(this.a)},
$S:2}
A.mf.prototype={
$1(a){return!this.a.u(0,this.b.$2(t.t.a(a),this.c))},
$S:2}
A.mg.prototype={
$1(a){return this.a.u(0,this.b.$2(t.t.a(a),this.c))},
$S:2}
A.mh.prototype={
$1(a){return J.l(this.a.$2(t.t.a(a),this.b),this.c)},
$S:2}
A.mi.prototype={
$1(a){return!J.l(this.a.$2(t.t.a(a),this.b),this.c)},
$S:2}
A.mj.prototype={
$1(a){var s=this
t.t.a(a)
return A.pP(A.Q(s.a),s.b.$2(a,s.c),s.d)},
$S:2}
A.oj.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=null
t.t.a(a5)
s=A.D(a3.a.$1(a5))
r=s!=null
if(r&&isNaN(s))return a4
if(!r||s<=B.a.gt(a3.b))return B.a.ia(a3.c,a5)
r=a3.b
if(s>=B.a.gD(r))return B.a.iq(a3.c,a5)
q=r.length
p=1
for(;;){if(!(p<q))return A.a(r,p)
o=r[p]
if(!(o<s))break;++p}q=p-1
r=r[q]
n=o-r
m=s-r
if(n===0)l=0
else{r=a3.d
if(r!=null){r=A.wm(r,m/n)
l=r}else{r=a3.e
r=r===1?m/n:(Math.pow(r,m)-1)/(Math.pow(r,n)-1)
l=r}}r=a3.c
if(!(q<r.length))return A.a(r,q)
k=r[q].$1(a5)
if(!(p<r.length))return A.a(r,p)
j=r[p].$1(a5)
if(typeof k=="number"&&typeof j=="number"){if(a3.f&&k>0&&j>0)return k*Math.pow(j/k,l)
return k+(j-k)*l}r=t.j
if(r.b(k)&&r.b(j)&&J.T(k)===J.T(j)){r=A.b([],t.n)
for(q=J.n(k),o=J.n(j),i=0;i<q.gk(k);++i){h=q.h(k,i)
if(!(typeof h=="number"))if(typeof h=="string")h=A.M(h)
else if(A.G(h))h=h?1:0
else h=a4
if(h==null)h=0
g=o.h(j,i)
if(!(typeof g=="number"))if(typeof g=="string")g=A.M(g)
else if(A.G(g))g=g?1:0
else g=a4
if(g==null)g=0
f=q.h(k,i)
if(!(typeof f=="number"))if(typeof f=="string")f=A.M(f)
else if(A.G(f))f=f?1:0
else f=a4
r.push(h+(g-(f==null?0:f))*l)}return r}e=A.aV(k)
d=A.aV(j)
if(e!=null&&d!=null){c=a3.r
A:{if("hcl"===c){k=e.gbA()
j=d.gbA()
r=k.c
q=k.b
b=Math.atan2(r,q)
o=j.c
h=j.b
a=Math.atan2(o,h)
a0=Math.sqrt(q*q+r*r)
a1=Math.sqrt(h*h+o*o)
a2=a-b
if(a2>3.141592653589793)a2-=6.283185307179586
b+=(a2<-3.141592653589793?a2+6.283185307179586:a2)*l
a5=a0+(a1-a0)*l
r=k.a
q=Math.cos(b)
o=Math.sin(b)
h=e.d
h=A.r5(r+(j.a-r)*l,q*a5,o*a5,h+(d.d-h)*l)
r=h
break A}if("lab"===c){k=e.gbA()
j=d.gbA()
r=k.a
q=k.b
o=k.c
h=e.d
h=A.r5(r+(j.a-r)*l,q+(j.b-q)*l,o+(j.c-o)*l,h+(d.d-h)*l)
r=h
break A}r=A.r7(e,d,l)
break A}return r}return k},
$S:1}
A.m_.prototype={
$3(a,b,c){var s=1-a,r=3*s
return r*s*a*b+r*a*a*c+a*a*a},
$S:37}
A.mn.prototype={
$1(a){return a.b.h(0,this.a)},
$S:1}
A.mo.prototype={
$1(a){return a.a},
$S:13}
A.mp.prototype={
$1(a){var s=this.a.$1(t.t.a(a))
return s==null?this.b:s},
$S:1}
A.mq.prototype={
$1(a){var s
if(t.j.b(a)){s=J.n(a)
s=s.gK(a)&&t.f.b(s.gt(a))}else s=!1
return s},
$S:9}
A.mr.prototype={
$1(a){var s=this.a.h(0,this.b.$1(t.t.a(a)))
return s==null?this.c:s},
$S:1}
A.ms.prototype={
$1(a){var s
if(typeof a!="number"){if(t.j.b(a)){s=J.n(a)
s=s.gK(a)&&s.a5(a,new A.mm())}else s=!1
s=s||A.aV(a)!=null}else s=!0
return s},
$S:12}
A.mm.prototype={
$1(a){return typeof a=="number"},
$S:9}
A.mt.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=m.a.$1(t.t.a(a))
if(typeof l!="number")return m.b
s=m.c
r=B.a.gt(s)
q=s.length
p=m.d
o=p.length
n=0
for(;;){if(!(n<o&&p[n]<=l))break
if(!(n<q))return A.a(s,n)
r=s[n];++n}return r},
$S:1}
A.mu.prototype={
$1(a){t.t.a(a)
return typeof a.b.h(0,this.a)=="number"?this.b.$1(a):this.c},
$S:1}
A.m5.prototype={
$1(a){var s,r,q,p,o
t.t.a(a)
s=this.a
r=s.length
q=a.a
p=0
for(;;){o=p+1
if(!(o<r&&s[o]<=q))break
p=o}s=this.b
if(!(p<s.length))return A.a(s,p)
return s[p].$1(a)},
$S:1}
A.m6.prototype={
$1(a){return a.a},
$S:13}
A.cZ.prototype={
hW(a,b){var s,r,q,p,o,n=a.toLowerCase(),m=b.toLowerCase(),l=B.d.a6(A.t6(n),A.t6(m))
if(l===0&&this.b)l=B.d.a6(n,m)
if(l===0&&this.a){s=t.J.i("i.E")
r=A.Y(new A.ar(a),s)
q=A.Y(new A.ar(b),s)
p=0
for(;;){if(!(l===0&&p<r.length&&p<q.length))break
if(!(p<r.length))return A.a(r,p)
o=A.P(r[p])
s=o===o.toLowerCase()?0:1
if(!(p<q.length))return A.a(q,p)
o=A.P(q[p])
l=B.b.a6(s,o===o.toLowerCase()?0:1);++p}}if(l>0)s=1
else s=l<0?-1:l
return s}}
A.mD.prototype={
$1(a){var s
A.w(a)
s=$.tT().h(0,a)
return s==null?a:s},
$S:24}
A.mS.prototype={
$1(a){var s=this.a
return a<s.length?A.t(s[a]):A.as(null)},
$S:74}
A.mR.prototype={
$0(){var s,r,q,p=A.b([],t.V)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)p.push(A.t(s[q]))
return p},
$S:85}
A.nV.prototype={
$1(a){t.f3.a(a)
return new A.nW(this.a.$1(0),a)},
$S:88}
A.nW.prototype={
$1(a){var s=A.D(this.a.$1(t.t.a(a)))
return s==null?null:this.b.$1(s)},
$S:11}
A.mT.prototype={
$1(a){var s,r
t.t.a(a)
s=this.a.$1(a)
A:{if(t.f.b(s)){r=s.h(0,this.b.$1(a))
break A}r=null
break A}return r},
$S:1}
A.mU.prototype={
$1(a){return t.t.a(a).b.h(0,this.a)},
$S:1}
A.mV.prototype={
$1(a){t.t.a(a)
return a.b.h(0,this.a.$1(a))},
$S:1}
A.n5.prototype={
$1(a){var s,r
t.t.a(a)
s=this.a.$1(a)
A:{if(t.f.b(s)){r=s.J(this.b.$1(a))
break A}r=!1
break A}return r},
$S:2}
A.ng.prototype={
$1(a){return t.t.a(a).b.J(this.a)},
$S:2}
A.nr.prototype={
$1(a){return!t.t.a(a).b.J(this.a)},
$S:2}
A.nC.prototype={
$1(a){return t.t.a(a).b},
$S:100}
A.nN.prototype={
$1(a){return t.t.a(a).b.h(0,"$id")},
$S:1}
A.nR.prototype={
$1(a){return t.t.a(a).f},
$S:1}
A.nS.prototype={
$1(a){return t.t.a(a).e.h(0,this.a)},
$S:1}
A.nT.prototype={
$1(a){t.t.a(a)
return a.e.h(0,this.a.$1(a))},
$S:1}
A.mW.prototype={
$1(a){var s,r,q=this
t.t.a(a)
s=q.a
r=s<=0?1:B.c.G((0-q.b-q.c)/s,0,1)
if(r>=1)return q.d.$1(a)
return A.rG(q.e.$1(a),q.d.$1(a),A.ww(r))},
$S:1}
A.mX.prototype={
$1(a){var s,r,q,p
t.t.a(a)
s=A.b([],t.s)
for(r=this.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.j)(r),++p)s.push(A.aA(r[p].$1(a)))
return new A.aZ(s,t.dA.a(new A.mQ()),t.no).ab(0,"\x1f")},
$S:5}
A.mQ.prototype={
$1(a){return A.Q(a).length!==0},
$S:20}
A.mY.prototype={
$1(a){var s,r,q,p
t.t.a(a)
s=[]
for(r=this.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.j)(r),++p)s.push(r[p].$1(a))
return s},
$S:103}
A.mZ.prototype={
$1(a){t.t.a(a)
return 0},
$S:13}
A.n_.prototype={
$1(a){var s,r,q,p,o=this.a.$1(t.t.a(a))
A:{s=o instanceof A.cZ
r=null
if(s){r=o.c
q=r
q=typeof q=="string"}else q=!1
if(q){p=s?r:o.c
if(p==null)p=A.Q(p)
q=p
break A}q="en"
break A}return q},
$S:5}
A.n0.prototype={
$1(a){var s=a.w,r=s==null?null:s.$0()
if(r!=null){s=a.c
s=s!=="Polygon"&&this.a.ig(r,s==="LineString")}else s=!1
return s},
$S:2}
A.n1.prototype={
$1(a){var s=a.w,r=s==null?null:s.$0()
return r==null?null:this.a.i0(r,a.c)},
$S:11}
A.n2.prototype={
$1(a){return A.q0(this.a.$1(t.t.a(a)))},
$S:5}
A.n3.prototype={
$1(a){var s=A.rI(this.a.$1(t.t.a(a)))
return s==null?null:A.b([s.a*255,s.b*255,s.c*255,s.d],t.n)},
$S:45}
A.n4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
t.t.a(a)
s=this.a.$1(a)
r=typeof s=="string"
if(r)q=A.Y(new A.ar(s),t.J.i("i.E"))
else q=s
if(!t.j.b(q))return null
p=J.n(q)
o=p.gk(q)
n=new A.nU(o)
m=n.$2(this.b.$1(a),0)
l=this.c
k=p.E(q,m,Math.max(m,A.xJ(n.$2(l==null?null:l.$1(a),o))))
return r?A.bu(J.bB(k,t.S),0,null):k},
$S:1}
A.nU.prototype={
$2(a,b){var s=A.D(a),r=s==null?null:B.c.N(s)
if(r==null)r=b
if(r<0)r+=this.a
return B.b.G(r,0,this.a)},
$S:130}
A.n6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=null
t.t.a(a)
s=this.a.$1(a)
r=this.b.$1(a)
q=this.c
p=q==null
o=A.D(p?j:q.$1(a))
o=o==null?j:B.c.N(o)
if(o==null)o=0
n=Math.max(0,o)
if(typeof s=="string"){m=A.Y(new A.ar(s),t.J.i("i.E"))
q=A.bu(A.aY(m,0,A.bz(n,"count",t.S),A.F(m).c),0,j)
if(A.G(r))p=A.u(r)
else p=r==null?"null":A.aA(r)
l=B.d.aX(s,p,q.length)
return l<0?-1:new A.ar(B.d.a4(s,0,l)).gk(0)}if(t.j.b(s)){q=A.D(p?j:q.$1(a))
k=q==null?j:B.c.N(q)
if(k==null)k=0
if(k<0)k=Math.max(0,k+J.T(s))
q=J.n(s)
return k>=q.gk(s)?-1:q.aX(s,r,k)}return-1},
$S:35}
A.n7.prototype={
$1(a){return t.t.a(a).a},
$S:13}
A.n8.prototype={
$1(a){return t.t.a(a).c},
$S:5}
A.n9.prototype={
$1(a){return!A.ty(this.a.$1(t.t.a(a)))},
$S:2}
A.na.prototype={
$1(a){var s,r,q,p,o,n,m,l=this
t.t.a(a)
s=l.a.$1(a)
r=l.b.$1(a)
q=l.c.$1(a)
if(typeof s=="string"&&typeof r=="string"&&q instanceof A.cZ){p=q.hW(s,r)
o=l.d
A:{if("=="===o){n=p===0
break A}if("!="===o){n=p!==0
break A}if("<"===o){n=p<0
break A}if("<="===o){n=p<=0
break A}if(">"===o){n=p>0
break A}n=p>=0
break A}return n}m=l.d
B:{if("=="===m){n=J.l(s,r)
break B}if("!="===m){n=!J.l(s,r)
break B}n=A.pP(m,s,r)
break B}return n},
$S:2}
A.nb.prototype={
$1(a){var s,r,q,p
t.t.a(a)
s=J.l(this.a.$1(a),!0)
r=J.l(this.b.$1(a),!0)
q=this.c.$1(a)
A:{if(typeof q=="string"){p=q
break A}p=null
break A}return new A.cZ(s,r,p)},
$S:47}
A.nc.prototype={
$1(a){t.t.a(a)
return J.l(this.a.$1(a),this.b.$1(a))},
$S:2}
A.nd.prototype={
$1(a){t.t.a(a)
return!J.l(this.a.$1(a),this.b.$1(a))},
$S:2}
A.ne.prototype={
$1(a){t.t.a(a)
return A.pP(this.a,this.b.$1(a),this.c.$1(a))},
$S:2}
A.nf.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].$1(a)
o=!1
if(p!=null){n=J.at(p)
if(!n.C(p,!1))if(!n.C(p,0))if(!n.C(p,""))p=!(typeof p=="number"&&isNaN(p))
else p=o
else p=o
else p=o}else p=o
if(!p)return!1}return!0},
$S:2}
A.nh.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].$1(a)
o=!1
if(p!=null){n=J.at(p)
if(!n.C(p,!1))if(!n.C(p,0))if(!n.C(p,""))p=!(typeof p=="number"&&isNaN(p))
else p=o
else p=o
else p=o}else p=o
if(p)return!0}return!1},
$S:2}
A.ni.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].$1(a)
o=!1
if(p!=null){n=J.at(p)
if(!n.C(p,!1))if(!n.C(p,0))if(!n.C(p,""))p=!(typeof p=="number"&&isNaN(p))
else p=o
else p=o
else p=o}else p=o
if(p)return!1}return!0},
$S:2}
A.nj.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=0;q=r+1,p=s.length,q<p;r+=2){if(!(r<p))return A.a(s,r)
p=s[r].$1(a)
o=!1
if(p!=null){n=J.at(p)
if(!n.C(p,!1))if(!n.C(p,0))if(!n.C(p,""))p=!(typeof p=="number"&&isNaN(p))
else p=o
else p=o
else p=o}else p=o
if(p){if(!(q<s.length))return A.a(s,q)
return s[q].$1(a)}}return r<p?s[r].$1(a):null},
$S:1}
A.nk.prototype={
$1(a){var s
t.t.a(a)
s=this.a.h(0,this.b.$1(a))
return(s==null?this.c:s).$1(a)},
$S:1}
A.nl.prototype={
$1(a){var s,r,q,p
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].$1(a)
if(p!=null)return p}return null},
$S:1}
A.nm.prototype={
$1(a){var s,r,q,p,o,n,m,l=this
t.t.a(a)
s=A.D(l.a.$1(a))
if(s==null)return l.b.$1(a)
if(isNaN(s))return null
r=l.b
q=l.d
p=q.length
o=l.c
n=o.length
m=0
for(;;){if(!(m<n&&o[m]<=s))break
if(!(m<p))return A.a(q,m)
r=q[m];++m}return r.$1(a)},
$S:1}
A.nn.prototype={
$1(a){var s,r,q=this.a.$1(t.t.a(a))
A:{if(q instanceof A.al){s="rgba("+B.c.M(q.a*255)+","+B.c.M(q.b*255)+","+B.c.M(q.c*255)+","+A.aA(q.d)+")"
break A}if(t.j.b(q)){s=B.v.aC(q,null)
break A}if(t.f.b(q)){s=B.v.aC(q,null)
break A}s=A.G(q)
if(s)r=A.u(q)
else r=q==null?"null":A.aA(q)
if(r==="null")s=""
else if(s)s=A.u(q)
else s=q==null?"null":A.aA(q)
break A}return s},
$S:5}
A.no.prototype={
$1(a){var s,r,q
t.t.a(a)
s=A.D(this.a.$1(a))
if(s==null)return""
r=A.D(this.b.$1(a))
q=r==null?null:B.c.N(r)
if(q==null)q=0
r=A.D(this.c.$1(a))
r=r==null?null:B.c.N(r)
if(r==null)r=3
return A.wE(s,q,Math.max(q,r))},
$S:5}
A.np.prototype={
$1(a){t.t.a(a)
return A.b(A.aA(this.a.$1(a)).split(A.aA(this.b.$1(a))),t.s)},
$S:48}
A.nq.prototype={
$1(a){var s,r
t.t.a(a)
s=this.a.$1(a)
A:{if(t.j.b(s)){r=J.ie(s,A.y0(),t.N).ab(0,A.aA(this.b.$1(a)))
break A}r=""
break A}return r},
$S:5}
A.ns.prototype={
$1(a){var s,r,q,p,o
t.t.a(a)
s=A.b([],t.n)
for(r=this.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.j)(r),++p){o=r[p].$1(a)
if(!(typeof o=="number"))if(typeof o=="string")o=A.M(o)
else if(A.G(o))o=o?1:0
else o=null
s.push(o==null?0:o)}if(s.length<3)return null
r=B.c.P(s[0],360)
q=B.c.G(s[1]/100,0,1)
if(2>=s.length)return A.a(s,2)
o=B.c.G(s[2]/100,0,1)
s=s.length>3?s[3]:1
return A.r6(r/360,q,o,s)},
$S:26}
A.nt.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].$1(a)
if(p!=null)o=typeof p=="string"&&B.d.bl(p).length===0
else o=!0
if(o)return 0
if(typeof p=="number")n=p
else if(typeof p=="string"){o=A.M(p)
n=o}else{if(A.G(p))o=p?1:0
else o=null
n=o}if(n!=null&&!isNaN(n))return n}return null},
$S:11}
A.nu.prototype={
$1(a){var s,r,q,p,o,n,m
t.t.a(a)
for(s=this.a,r=s.length,q=t.f,p=this.b,o=0;o<s.length;s.length===r||(0,A.j)(s),++o){n=s[o].$1(a)
A:{if("number"===p){m=typeof n=="number"
break A}if("string"===p){m=typeof n=="string"
break A}if("boolean"===p){m=A.G(n)
break A}m=q.b(n)
break A}if(m)return n}return null},
$S:1}
A.nv.prototype={
$1(a){return A.ty(this.a.$1(t.t.a(a)))},
$S:2}
A.nw.prototype={
$1(a){var s,r,q,p
t.t.a(a)
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=A.rI(s[q].$1(a))
if(p!=null)return p}return null},
$S:26}
A.nx.prototype={
$1(a){var s,r=this.a.$1(t.t.a(a))
if(!t.j.b(r))return null
s=this.b
if(s!=null&&J.T(r)!==s)return null
s=this.c
if(s!=null&&s!=="value"&&!J.q7(r,new A.mP(s)))return null
return r},
$S:50}
A.mP.prototype={
$1(a){return A.q0(a)===this.a},
$S:9}
A.ny.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
t.t.a(a)
s=A.b([],t.eJ)
for(r=this.a,q=r.length,p=t.j,o=t.s,n=0;n<r.length;r.length===q||(0,A.j)(r),++n){m=r[n]
l=m.a
k=m.b
j=m.c
m=j?"":A.aA(l.$1(a))
i=j?A.aA(l.$1(a)):c
h=k.h(0,"font-scale")
h=h==null?c:h.$1(a)
if(!(typeof h=="number"))if(typeof h=="string")h=A.M(h)
else if(A.G(h))h=h?1:0
else h=c
if(h==null)h=1
g=k.h(0,"text-font")
f=g==null?c:g.$1(a)
A:{if(p.b(f)){g=A.b([],o)
for(e=J.B(f);e.l();)g.push(A.u(e.gn()))
break A}g=c
break A}e=k.h(0,"text-color")
e=A.aV(e==null?c:e.$1(a))
d=k.h(0,"vertical-align")
s.push(new A.bH(i,m,h,g,e,A.dM(d==null?c:d.$1(a))))}return new A.br(s)},
$S:51}
A.nz.prototype={
$1(a){var s,r,q,p
t.t.a(a)
for(s=this.a,r=s.length,q=0,p="";q<s.length;s.length===r||(0,A.j)(s),++q)p+=A.aA(s[q].$1(a))
return p.charCodeAt(0)==0?p:p},
$S:5}
A.nA.prototype={
$1(a){return A.aA(this.a.$1(t.t.a(a))).toUpperCase()},
$S:5}
A.nB.prototype={
$1(a){return A.aA(this.a.$1(t.t.a(a))).toLowerCase()},
$S:5}
A.nD.prototype={
$1(a){var s,r,q,p,o,n,m
t.t.a(a)
s=this.a
A:{r=this.b
q=r.length
if(q!==0){p=null
break A}if("+"===s){p=0
break A}if("*"===s){p=1
break A}if("min"===s){p=1/0
break A}p=-1/0
break A}for(o=p,n=0;n<r.length;r.length===q||(0,A.j)(r),++n){m=r[n].$1(a)
if(!(typeof m=="number"))if(typeof m=="string"){p=A.M(m)
m=p}else{if(A.G(m))p=m?1:0
else p=null
m=p}if(m==null)return null
if(o==null)o=m
else{B:{if("+"===s){p=o+m
break B}if("*"===s){p=o*m
break B}if("min"===s){p=Math.min(o,m)
break B}p=Math.max(o,m)
break B}o=p}}return o},
$S:11}
A.nE.prototype={
$1(a){return-a},
$S:3}
A.nF.prototype={
$1(a){var s,r,q,p
t.t.a(a)
s=A.D(this.a.$1(a))
r=A.D(this.b.$1(a))
if(s==null||r==null)return null
q=this.c
A:{if("-"===q){p=s-r
break A}if("/"===q){p=s/r
break A}if("%"===q){p=B.c.P(s,r)
break A}p=Math.pow(s,r)
break A}return p},
$S:11}
A.nG.prototype={
$1(a){return B.c.L(a)},
$S:3}
A.nH.prototype={
$1(a){return Math.floor(a)},
$S:3}
A.nI.prototype={
$1(a){return Math.ceil(a)},
$S:3}
A.nJ.prototype={
$1(a){return Math.abs(a)},
$S:3}
A.nK.prototype={
$1(a){return Math.log(a)/2.302585092994046},
$S:3}
A.nL.prototype={
$1(a){return Math.log(a)/0.6931471805599453},
$S:3}
A.nM.prototype={
$1(a){var s,r=this.a.$1(t.t.a(a))
if(typeof r=="string")s=new A.ar(r).gk(0)
else s=t.j.b(r)?J.T(r):null
return s},
$S:52}
A.nO.prototype={
$1(a){var s,r,q
t.t.a(a)
s=this.a.$1(a)
r=this.b.$1(a)
if(t.j.b(s))return J.q6(s,r)
if(typeof s=="string"){if(r!=null){if(A.G(r))q=A.u(r)
else q=A.aA(r)
q=B.d.u(s,q)&&s.length!==0}else q=!1
return q}return!1},
$S:2}
A.nP.prototype={
$1(a){var s,r,q
t.t.a(a)
s=this.a.$1(a)
r=A.D(this.b.$1(a))
q=r==null?null:B.c.N(r)
return t.j.b(s)&&q!=null&&q>=0&&q<J.T(s)?J.S(s,q):null},
$S:34}
A.nQ.prototype={
$1(a){var s,r,q,p,o,n
t.t.a(a)
s=A.b([],t.n)
for(r=this.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.j)(r),++p){o=r[p].$1(a)
if(!(typeof o=="number"))if(typeof o=="string")o=A.M(o)
else if(A.G(o))o=o?1:0
else o=null
s.push(o==null?0:o)}r=s.length
if(r<3)return null
q=s[0]
o=s[1]
n=s[2]
s=r>3?s[3]:1
return new A.al(q/255,o/255,n/255,s)},
$S:26}
A.m3.prototype={
$1(a){return typeof a=="number"},
$S:9}
A.m4.prototype={
$1(a){A.cz(a)
return a<0||a>255},
$S:27}
A.bH.prototype={}
A.br.prototype={
q(a){var s=this.a,r=A.F(s)
return new A.aT(s,r.i("o(1)").a(new A.iC()),r.i("aT<1,o>")).bK(0)}}
A.iC.prototype={
$1(a){return t.oc.a(a).b},
$S:55}
A.on.prototype={
$1(a){t.oc.a(a)
return a.c===1&&a.d==null&&a.e==null&&a.f==null&&a.a==null},
$S:56}
A.p2.prototype={
$1(a){return A.Q(a).length===0},
$S:20}
A.h7.prototype={
ce(a){var s,r,q,p,o,n,m,l,k,j=this
if(!t.f.b(a))return
s=a.h(0,"coordinates")
switch(a.h(0,"type")){case"FeatureCollection":r=a.h(0,"features")
if(t.j.b(r))J.p5(r,j.gdC())
break
case"Feature":j.ce(a.h(0,"geometry"))
break
case"GeometryCollection":q=a.h(0,"geometries")
if(t.j.b(q))J.p5(q,j.gdC())
break
case"Point":B.a.v(j.a,A.jJ([s]))
break
case"MultiPoint":B.a.v(j.a,A.jJ(s))
break
case"LineString":B.a.j(j.b,A.jJ(s))
break
case"MultiLineString":if(t.j.b(s))B.a.v(j.b,J.ie(s,A.pY(),t.o))
break
case"Polygon":if(t.j.b(s)){p=J.ie(s,A.pY(),t.o)
p=A.Y(p,p.$ti.i("X.E"))
B.a.j(j.c,p)}break
case"MultiPolygon":p=t.j
if(p.b(s))for(o=J.B(s),n=j.c,m=t.o;o.l();){l=o.gn()
if(p.b(l)){k=J.ie(l,A.pY(),m)
k=A.Y(k,k.$ti.i("X.E"))
B.a.j(n,k)}}break}},
ig(a,b){var s,r,q,p,o,n,m,l=this
t.x.a(a)
s=J.R(a)
if(s.a5(a,new A.jM())||l.c.length===0)return!1
for(r=s.gp(a);r.l();){q=r.gn()
for(p=J.n(q),o=0;o<p.gk(q);o+=2){n=p.h(q,o)
m=p.h(q,o+1)
if(!(l.cm(n,m)||l.cm(n+360,m)||l.cm(n-360,m)))return!1}}if(!b)return!0
for(s=s.gp(a);s.l();)if(!l.f9(s.gn()))return!1
return!0},
f9(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.o.a(a)
for(s=J.n(a),r=this.c,q=0;p=q+3,p<s.gk(a);q=m)for(o=r.length,n=q+1,m=q+2,l=0;l<r.length;r.length===o||(0,A.j)(r),++l)for(k=B.a.gp(r[l]);k.l();){j=k.gn()
for(i=J.n(j),h=0;g=h+3,g<i.gk(j);h=f){f=h+2
if(A.va(s.h(a,q),s.h(a,n),s.h(a,m),s.h(a,p),i.h(j,h),i.h(j,h+1),i.h(j,f),i.h(j,g)))return!1}}return!0},
cm(a,b){var s,r,q,p,o,n,m,l,k
for(s=this.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q)for(p=B.a.gp(s[q]);p.l();){o=p.gn()
for(n=J.n(o),m=0;l=m+3,l<n.gk(o);m=k){k=m+2
if(A.h8(a,b,n.h(o,m),n.h(o,m+1),n.h(o,k),n.h(o,l))===0)return!1}}return this.dh(a,b)},
dh(a,b){var s,r,q,p,o
for(s=this.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){for(p=B.a.gp(s[q]),o=!1;p.l();)if(A.qV(a,b,p.gn()))o=!o
if(o)return!0}return!1},
i0(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
t.x.a(a1)
s=t.n
r=A.b([],s)
for(q=J.R(a1),p=q.gp(a1);p.l();)B.a.v(r,p.gn())
p=r.length
if(p===0)return 1/0
if(1>=p)return A.a(r,1)
o=Math.cos(r[1]*3.141592653589793/180)
n=1/(1-0.0066943799901413165*(1-o*o))
p=Math.sqrt(n)
m=111319.49079327358*Math.sqrt(n)*n*0.9933056200098587
l=111319.49079327358*p*o/m
if(a2==="Point"){p=A.b([],t.b)
for(k=0;j=r.length,k<j;k+=2){i=r[k]
h=k+1
if(!(h<j))return A.a(r,h)
p.push(A.b([i,r[h]],s))}g=p}else g=a1
p=A.b([],t.b)
for(j=a0.a,f=0;i=j.length,f<i;f+=2){h=j[f]
e=f+1
if(!(e<i))return A.a(j,e)
p.push(A.b([h,j[e]],s))}B.a.v(p,a0.b)
for(s=a0.c,j=s.length,d=0;d<s.length;s.length===j||(0,A.j)(s),++d)B.a.v(p,s[d])
for(k=0;s=r.length,k<s;k+=2){j=r[k]
i=k+1
if(!(i<s))return A.a(r,i)
if(a0.dh(j,r[i]))return 0}if(a2==="Polygon")for(s=p.length,d=0;d<p.length;p.length===s||(0,A.j)(p),++d){c=p[d]
for(r=J.n(c),k=0;k+1<r.gk(c);k+=2)if((q.cQ(a1,new A.jL(c,k)).gk(0)&1)===1)return 0}for(s=J.B(g),b=1/0;s.l();){r=s.gn()
for(q=p.length,d=0;d<p.length;p.length===q||(0,A.j)(p),++d){a=A.v9(r,p[d],l)
if(a<b)b=a}}return b*m}}
A.jM.prototype={
$1(a){return J.db(t.o.a(a))},
$S:28}
A.jI.prototype={
$6(a,b,c,d,e,f){return(c-a)*(f-b)-(d-b)*(e-a)},
$S:22}
A.jL.prototype={
$1(a){var s,r,q
t.o.a(a)
s=this.a
r=this.b
q=J.n(s)
return A.qV(q.h(s,r),q.h(s,r+1),a)},
$S:28}
A.jK.prototype={
$6(a,b,c,d,e,f){return(c-a)*(f-b)-(d-b)*(e-a)},
$S:22}
A.bs.prototype={}
A.fP.prototype={}
A.hr.prototype={}
A.h6.prototype={}
A.fN.prototype={}
A.e1.prototype={
q(a){var s=this
return A.u(s.a)+","+A.u(s.b)+","+A.u(s.c)+","+A.u(s.d)}}
A.fw.prototype={}
A.hk.prototype={}
A.kc.prototype={
hX(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6="url",b7="attribution",b8=b4.a,b9=b8.a
b8=b8.$ti.i("4?")
s=b8.a(b9.h(0,"layers"))
r=t.j
s=J.B(r.b(s)?s:B.a4)
q=t.f
p=b4.y
o=b4.r
n=o.c
m=b4.x
l=b4.w
k=b4.z
while(s.l()){j=s.gn()
if(!q.b(j))continue
i=A.uR(j)
if(J.l(i.e.h(0,"visibility"),"none"))continue
h=i.b
if(A.vA(h)){g=n.length
f=b4.hM(i)
if(f!=null)o.j(0,f)
if(J.l(h,"symbol")){b4.Q=n.length
b4.as=new A.e(m.length,l.length)}e=i.d.h(0,A.u(h)+"-layer-opacity")
if(e!=null){d=A.t(e)
for(c=g;c<n.length;++c)k.m(0,c,d)}}else{b=J.at(h)
if(b.C(h,"background")){a=i.d
a0=a.h(0,"background-pattern")
B.a.j(p,new A.e(n.length,new A.cr(-1,m.length,-1,0)))
A.K(a.h(0,"background-color"),"#000000")
A.K(a.h(0,"background-opacity"),1)
if(a0!=null)A.i4(a0)
B.a.j(m,new A.fp())}else if(b.C(h,"raster")||b.C(h,"hillshade")||b.C(h,"color-relief"))b4.f0(i)}}a1=b4.hq()
a2=b8.a(b9.h(0,"sprite"))
b4.hH()
if(b8.a(b9.h(0,"sky"))!=null){a3=b8.a(b9.h(0,"sky"))
a3=q.b(a3)?a3:B.aQ
s=a3.h(0,"sky-color")
A.t(s==null?"#88C6FC":s)
s=a3.h(0,"horizon-color")
A.t(s==null?"#ffffff":s)
s=a3.h(0,"sky-horizon-blend")
A.t(s==null?0.8:s)
s=a3.h(0,"fog-color")
A.t(s==null?"#ffffff":s)
s=a3.h(0,"fog-ground-blend")
A.t(s==null?0.5:s)
s=a3.h(0,"horizon-fog-blend")
A.t(s==null?0.8:s)
s=a3.h(0,"atmosphere-blend")
A.t(s==null?0.8:s)}s=A.rb(b8.a(b9.h(0,"projection")))
p=A.uz(b8.a(b9.h(0,"light")))
b4.fP(a1)
A:{m=typeof a2=="string"
if(m)break A
a4=b5
a5=b5
a6=!1
l=!1
if(r.b(a2)){k=J.n(a2)
a7=k.gk(a2)>=1
if(a7){a4=k.h(a2,0)
a6=q.b(a4)
if(a6){t.E.a(a4)
a5=a4.h(0,b6)
k=a5
if(k==null){t.E.a(a4)
k=a4.J(b6)}else k=!0
if(k)l=typeof a5=="string"}}}else a7=!1
if(l){if(a6)l=a5
else{l=a7?a4:J.S(a2,0)
a5=t.E.a(l).h(0,b6)
l=a5}A.Q(l)
break A}break A}l=A.b([],t.m_)
if(m)l.push(new A.e("",a2))
if(r.b(a2))for(r=J.B(a2);r.l();){a8=r.gn()
a9=b5
b0=!1
b1=b5
m=!1
if(q.b(a8)){b2=a8.h(0,"id")
if(b2==null)k=a8.J("id")
else k=!0
if(k){b0=typeof b2=="string"
if(b0){a9=a8.h(0,b6)
if(a9==null)k=a8.J(b6)
else k=!0
if(k)m=typeof a9=="string"
b1=b2}}}if(m){b3=A.Q(b0?a9:a8.h(0,b6))
l.push(new A.e(b1==="default"?"":A.u(b1)+":",b3))}}b8=b8.a(b9.h(0,"glyphs"))
b8=typeof b8=="string"?b8:b5
b9=A.bh(t.N)
for(r=b4.d.gaN(),r=r.gp(r);r.l();){a8=r.gn()
if(q.b(a8)&&typeof a8.h(0,b7)=="string")b9.j(0,A.Q(a8.h(0,b7)))}A.Y(b9,b9.$ti.c)
return new A.ki(p,s,o.b,n,o.d,b4.e,b4.c,l,b8)},
hM(a){var s,r,q,p=a.c,o=this.hy(p.h(0,"source"))
if(o==null)return null
s=p.h(0,"source-layer")
r=typeof s=="string"
if(!r){q=this.e
if(o>>>0!==o||o>=q.length)return A.a(q,o)
q=!(q[o] instanceof A.cg)}else q=!1
if(q)return null
r=r?s:""
return new A.kW(a,o,r,p.h(0,"filter"))},
hy(a){return this.f.bk(a,new A.kf(this,a))},
f0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a.d,c=f.d.h(0,a.c.h(0,"source"))
if(!t.f.b(c))return
if(d.gX().aj(0,B.aU.ge9(B.aU))){A.K(d.h(0,"raster-hue-rotate"),0)
A.K(d.h(0,"raster-saturation"),0)
A.K(d.h(0,"raster-contrast"),0)
A.K(d.h(0,"raster-brightness-min"),0)
A.K(d.h(0,"raster-brightness-max"),1)}J.l(d.h(0,"raster-resampling"),"nearest")
s=d.h(0,"resampling")
if(s!=null)A.t(s)
A.K(d.h(0,"raster-opacity"),1)
r=c.h(0,"url")
r=typeof r=="string"?r:e
q=A.q_(c.h(0,"tiles"))
p=A.D(c.h(0,"tileSize"))
if(p==null)p=512
o=A.i5(c.h(0,"maxzoom"))
n=a.b
m=c.h(0,"type")
A:{l="raster"===n
s=l
if(s){s="image"===m
k=m
j=!0}else{k=e
j=!1
s=!1}i=e
if(s){B:{if(A.xR(c.h(0,"coordinates"))!=null)s=r!=null
else s=!1
if(s){s=new A.fP()
break B}s=i
break B}break A}if(l){if(j)s=k
else{s=m
k=s
j=!0}s="raster"===s}else s=!1
if(s){A.hm(c)
s=A.D(d.h(0,"raster-fade-duration"))
B.c.G(s==null?300:s,0,1/0)
s=new A.h6()
break A}h="hillshade"===n
g=e
if(h){if(j)s=k
else{s=m
k=s
j=!0}g="raster-dem"===s
s=g}else s=!1
if(s){A.t(1)
A.hm(c)
J.l(c.h(0,"encoding"),"terrarium")
A.K(d.h(0,"hillshade-exaggeration"),0.5)
A.t("#000000")
A.t("#ffffff")
A.tb(d.h(0,"hillshade-shadow-color"),"#000000")
A.tb(d.h(0,"hillshade-highlight-color"),"#ffffff")
s=d.h(0,"hillshade-accent-color")
if(s!=null)A.t(s)
s=d.h(0,"hillshade-method")
A.u(s==null?"standard":s)
A.tp(d.h(0,"hillshade-illumination-direction"),335)
A.tp(d.h(0,"hillshade-illumination-altitude"),45)
s=new A.fN()
break A}if("color-relief"===n)if(h)s=g
else{g="raster-dem"===(j?k:m)
s=g}else s=!1
if(s){s=f.fe(a,c,o,r,p,q)
break A}s=i
break A}if(s==null)return
i=f.w
B.a.j(f.y,new A.e(f.r.c.length,new A.cr(i.length,-1,-1,0)))
B.a.j(i,s)},
fe(a,b,c,d,e,a0){var s,r,q,p,o,n,m,l=a.d,k=t.n,j=A.b([],k),i=A.b([],k),h=l.h(0,"color-relief-color"),g=t.j,f=!1
if(g.b(h)){s=J.n(h)
if(s.gk(h)>=3)if("interpolate"===s.h(h,0)){r=s.h(h,2)
if(g.b(r)){t.W.a(r)
g=J.n(r)
if(g.gk(r)===1)g="elevation"===g.h(r,0)
else g=f}else g=f}else g=f
else g=f}else g=f
if(g){q=J.u6(h,3)
p=new A.z(B.e,B.e)
for(o=0;g=o+1,f=q.length,g<f;o+=2){if(!(o<f))return A.a(q,o)
n=q[o]
if(!(typeof n=="number"))if(typeof n=="string"){f=A.M(n)
n=f}else{if(A.G(n))f=n?1:0
else f=null
n=f}if(n==null)continue
if(!(g<q.length))return A.a(q,g)
m=A.aV(A.t(q[g]).$1(p))
if(m==null)m=B.eK
B.a.j(j,n)
g=m.d
B.a.v(i,A.b([m.a*g,m.b*g,m.c*g,g],k))}}if(j.length===0){B.a.j(j,0)
B.a.v(i,A.b([0,0,0,0],k))}if(j.length<2){B.a.j(j,B.a.gt(j)+1)
B.a.v(i,B.a.E(i,0,4))}A.K(l.h(0,"color-relief-opacity"),1)
A.hm(b)
A.uj(b)
new Float64Array(A.N(j))
new Float64Array(A.N(i))
A.K(l.h(0,"resampling"),"linear")
return new A.fw()},
fP(a){var s,r,q,p,o,n,m,l,k
t.ia.a(a)
s=this.as
if(s==null)return a.length
r=s.a
q=s.b
for(p=a.length,o=this.Q,n=0;n<p;++n){m=a[n]
l=!0
if(!(m.c>=0&&m.d>=o)){k=m.b
if(!(k>=0&&k>=r)){l=m.a
l=l>=0&&l>=q}}if(l)return n}return p},
hH(){var s,r=this.a,q=r.$ti.i("4?").a(r.a.h(0,"terrain"))
r=t.f
if(!r.b(q))return null
s=this.d.h(0,q.h(0,"source"))
if(!r.b(s)||!J.l(s.h(0,"type"),"raster-dem"))return null
A.t(1)
s.h(0,"url")
A.q_(s.h(0,"tiles"))
A.D(s.h(0,"tileSize"))
A.i5(s.h(0,"maxzoom"))
A.hm(s)
J.l(s.h(0,"encoding"),"terrarium")
A.D(q.h(0,"exaggeration"))
return new A.hk()},
hq(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g={},f=h.r.c,e=A.b([],t.in)
g.a=0
s=new A.ke(h,f)
r=new A.kd(g,e,s)
for(q=h.y,p=h.z,o=0,n=0;n<=f.length;++n){for(;;){m=q.length
if(o<m){if(!(o>=0))return A.a(q,o)
m=q[o].a===n}else m=!1
if(!m)break
r.$1(n)
l=o+1
if(!(o>=0&&o<q.length))return A.a(q,o)
B.a.j(e,q[o].b)
o=l}m=!0
if(n!==f.length)if(n>g.a){if(J.l(s.$1(n),s.$1(g.a)))if(n!==h.Q){if(!(n<f.length))return A.a(f,n)
k=f[n].gbq()
j=g.a
if(!(j<f.length))return A.a(f,j)
if(k===f[j].gbq()){k=f.length
if(!(n<k))return A.a(f,n)
if(!(f[n] instanceof A.cK)){j=g.a
if(!(j<k))return A.a(f,j)
if(!(f[j] instanceof A.cK)){if(p.J(n)||p.J(g.a)){k=f.length
if(!(n<k))return A.a(f,n)
j=f[n]
i=n-1
if(!(i<k))return A.a(f,i)
i=j.a!==f[i].a
k=i}else k=!1
if(!k){k=f.length
if(!(n<k))return A.a(f,n)
j=f[n]
if(!(j instanceof A.bF&&j.dx)){m=g.a
if(!(m<k))return A.a(f,m)
m=f[m]
m=m instanceof A.bF&&m.dx}}}}}}}else m=!1
if(m)r.$1(n)}return e}}
A.kf.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b="pmtiles://",a="promoteId",a0="generateId",a1="encoding",a2=this.a,a3=this.b,a4=a2.d.h(0,a3)
if(!t.f.b(a4))return c
s=J.l(a4.h(0,"type"),"geojson")
r=!s
if(r&&!J.l(a4.h(0,"type"),"vector"))return c
q=A.q_(a4.h(0,"tiles"))
p=a4.h(0,"url")
p=typeof p=="string"?p:c
o=a4.h(0,"fallbackPmtiles")
o=typeof o=="string"?o:c
n=q==null?p:q
if((n==null?c:B.d.ah(n,b))===!0)n=(o==null?c:B.d.ah(o,b))===!0
else n=!1
m=n?o:c
l=a4.h(0,"data")
k=A.i5(a4.h(0,"maxzoom"))
j=s?c:A.hm(a4)
if(r&&m!=null&&k==null)throw A.f(B.bv)
if(s&&J.l(a4.h(0,"cluster"),!0)){r=A.D(a4.h(0,"clusterRadius"))
if(r==null)r=c
if(r==null)r=50
n=A.i5(a4.h(0,"clusterMaxZoom"))
if(n==null)n=(k==null?18:k)-1
n=B.b.G(n,0,24)
i=A.i5(a4.h(0,"clusterMinPoints"))
if(i==null)i=2
h=a4.h(0,"clusterProperties")
A:{if(t.E.b(h)){g=A.A(t.N,t.O)
for(f=h.ga7(),f=f.gp(f);f.l();){e=f.gn()
g.m(0,A.u(e.a),e.b)}break A}g=B.e
break A}d=new A.io(r,n,i,g)}else d=c
a2=a2.e
if(s){A.u(a3)
a3=a4.h(0,a)
r=J.l(a4.h(0,a0),!0)
n=a4.h(0,"filter")
i=A.D(a4.h(0,"buffer"))
if(i==null)i=c
A.u(typeof l=="string"?l:A.os(l))
if(d!=null)B.v.aC(d.d,c)
A.u(a4.h(0,a))
A.u(a4.h(0,a0))
A.cB(a4.h(0,"filter"))
A.u(a4.h(0,"buffer"))
a3=new A.cg(l,i,n,d,r,k,a3)}else{A.u(a3)
a3=a4.h(0,a)
j.toString
r=J.l(a4.h(0,a1),"mlt")
A.u(a4.h(0,a))
n=j.b
if(n!=null)B.a.ab(n,",")
n=j.d
if(n!=null)A.u(n.b)
A.u(a4.h(0,a1))
a3=new A.cW(m,j,r,k,a3)}B.a.j(a2,a3)
return a2.length-1},
$S:59}
A.ke.prototype={
$1(a){var s=this.a.r.b,r=this.b
if(!(a<r.length))return A.a(r,a)
r=r[a].b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r].c},
$S:24}
A.kd.prototype={
$1(a){var s=this.a,r=s.a
if(a>r)B.a.j(this.b,new A.cr(-1,-1,this.c.$1(r),s.a))
s.a=a},
$S:30}
A.is.prototype={}
A.iv.prototype={}
A.fG.prototype={}
A.kX.prototype={
j(a,b){var s,r=this,q=b.a.b
A:{if("symbol"===q){s=r.hF(b)
break A}if("heatmap"===q){s=r.fL(b)
break A}if("circle"===q){s=r.f8(b)
break A}if("line"===q){s=r.fT(b)
break A}s=r.fA(b)
break A}return s},
hF(e7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0="text-font",c1="text-offset",c2="text-rotation-alignment",c3="viewport",c4="icon-rotation-alignment",c5="text-anchor",c6="icon-offset",c7="text-size",c8="icon-size",c9="symbol-height-offset",d0="symbol-sort-key",d1="text-transform",d2="lowercase",d3="text-letter-spacing",d4="text-max-width",d5="text-justify",d6="text-rotate",d7="vertical",d8="icon-padding",d9="icon-text-fit",e0=e7.a,e1=e0.d,e2=e0.e,e3=e2.h(0,"text-field"),e4=e2.h(0,"icon-image"),e5=e3!=null&&!J.l(e3,""),e6=e4!=null&&!J.l(e4,"")
if(!e5&&!e6)return
s=this.a
if(e5&&s!=null&&B.d.u(A.cB(e3),"name")){r=A.b(["coalesce"],t.G)
for(q=s.$ti,p=new A.a8(s,s.gk(0),q.i("a8<y.E>")),o=t.s,q=q.i("y.E");p.l();){n=p.d
r.push(A.b(["get",n==null?q.a(n):n],o))}e3=r}r=e2.h(0,c0)
m=A.cB(r==null?"":r).toLowerCase()
A.pW(e2.h(0,c1))
l=e2.h(0,"symbol-placement")
if(l==null)l="point"
k=A.D(e2.h(0,"symbol-spacing"))
if(k==null)k=250
j=J.l(e2.h(0,c2),c3)
i=J.l(e2.h(0,c4),c3)
e2.h(0,c5)
A.xB(e2.h(0,"text-variable-anchor-offset"),e2.h(0,"text-variable-anchor"))
h=e2.h(0,"icon-anchor")
A.pW(e2.h(0,c6))
r=t.N
g=A.bh(r)
for(f=0;f<10;++f)A.c8(e1.h(0,B.c2[f]),g)
A.c8(e2.h(0,c7),g)
A.c8(e2.h(0,c8),g)
A.c8(e2.h(0,c6),g)
A.c8(e2.h(0,c1),g)
A.c8(e2.h(0,c9),g)
for(f=0;f<8;++f)A.c8(e2.h(0,B.bS[f]),g)
e=new A.l2(e2)
q=e5?e3:b9
p=e6?e4:b9
o=e2.h(0,d0)
n=e2.h(0,"icon-rotate")
if(n==null)n=0
d=A.Y(g,g.$ti.c)
B.a.bp(d)
c=A.vx(A.ji(["source",e7.b,"sourceLayer",e7.c,"filter",e7.d,"text",q,"icon",p,"placement",l,"spacing",k,"textUpright",j,"iconUpright",i,"minZoom",e0.f,"maxZoom",e0.r,"sortKey",o,"iconRotate",n,"paintKeys",d],r,t.O))
q=A.K(e2.h(0,c7),16)
A.K(e1.h(0,"text-color"),"#000000")
A.K(e1.h(0,"text-opacity"),1)
A.t(e1.h(0,"text-halo-color"))
A.K(e1.h(0,"text-halo-width"),0)
p=A.y5(m)
if(!B.d.u(m,"italic"))B.d.u(m,"oblique")
o=e5?A.y4(e2.h(0,c0)):B.a7
n=J.l(e2.h(0,d1),"uppercase")
if(e.$1(d1)==null)if(J.l(e2.h(0,d1),d2))A.t(d2)
e.$1(d3)
e.$1(d4)
e.$1(d5)
e.$1(c5)
e.$1(d6)
e.$1(c0)
if(J.l(l,"point")){b=e2.h(0,"text-writing-mode")
A:{if(t.j.b(b)){d=A.b([],t.c)
for(a=J.B(b);a.l();){a0=a.gn()
a1=J.at(a0)
if(a1.C(a0,d7)||a1.C(a0,"horizontal"))d.push(a1.C(a0,d7))}break A}break A}}d=A.D(e2.h(0,d3))
if(d==null)d=0
a=A.D(e2.h(0,"text-line-height"))
a2=e2.h(0,d5)
B:{if("left"===a2){a1=B.aV
break B}if("right"===a2){a1=B.aW
break B}a1=B.eS
break B}J.l(e2.h(0,d5),"auto")
A.D(e2.h(0,"text-padding"))
J.l(e2.h(0,c2),"map")
J.l(e2.h(0,c2),"viewport-glyph")
J.l(e2.h(0,c4),"map")
A.D(e2.h(0,d8))
A.yS(e2.h(0,d8))
J.l(e2.h(0,"text-ignore-placement"),!0)
a3=e2.h(0,"icon-pitch-alignment")
C:{if("map"===a3)break C
if("viewport"===a3)break C
a4=e2.h(0,c4)
D:{if("map"===a4)break D
if("viewport"===a4)break D
if(typeof l=="string")B.d.ah(l,"line")
break D}break C}a5=e2.h(0,"text-pitch-alignment")
E:{if("map"===a5)break E
if("viewport"===a5)break E
a6=e2.h(0,c2)
F:{if("map"===a6)break F
if("viewport"===a6||"viewport-glyph"===a6)break F
if(typeof l=="string")B.d.ah(l,"line")
break F}break E}J.l(e2.h(0,"text-keep-upright"),!1)
J.l(e2.h(0,"icon-ignore-placement"),!0)
A.K(e1.h(0,"text-halo-blur"),0)
a7=A.D(e2.h(0,d4))
if(a7==null)a7=10
a8=A.K(e2.h(0,c8),1)
A.K(e1.h(0,"icon-opacity"),1)
A.K(e1.h(0,"icon-color"),"#000000")
A.D(e2.h(0,d6))
if(!A.tk(e2.h(0,c1)))A.t(e2.h(0,c1))
J.l(e2.h(0,"text-optional"),!0)
J.l(e2.h(0,"icon-optional"),!0)
A.ot(e2,"icon")
A.ot(e2,"text")
A.ot(e2,"icon")
A.ot(e2,"text")
A.xY(e2)
J.l(e2.h(0,"symbol-z-order"),"viewport-y")
e2.h(0,d0)
A.c8(e2.h(0,c8),A.bh(r))
r=e2.h(0,d9)
J.l(r==null?"none":r,"none")
e2.h(0,d9)
G:{break G}a9=e2.h(0,"icon-text-fit-padding")
H:{r=t.j
b0=b9
b1=!1
b2=!1
if(r.b(a9)){b3=J.n(a9)
if(b3.gk(a9)===4){b4=b3.h(a9,0)
if(typeof b4=="number"){A.aj(b4)
b5=b3.h(a9,1)
if(typeof b5=="number"){A.aj(b5)
b6=b3.h(a9,2)
b1=typeof b6=="number"
if(b1){A.aj(b6)
b0=b3.h(a9,3)
b2=typeof b0=="number"}}}}}if(b2){A.aj(b1?b0:J.S(a9,3))
break H}break H}A.D(e2.h(0,"text-radial-offset"))
if(r.b(h)||t.f.b(h))A.t(h)
if(!A.tk(e2.h(0,c6)))A.t(e2.h(0,c6))
r=e1.h(0,"text-translate")
if(r!=null)A.t(r)
J.l(e1.h(0,"text-translate-anchor"),c3)
r=e1.h(0,"icon-halo-color")
if(r!=null)A.t(r)
r=e1.h(0,"icon-halo-width")
if(r!=null)A.t(r)
r=e1.h(0,"icon-translate")
if(r!=null)A.t(r)
r=e1.h(0,"icon-halo-blur")
if(r!=null)A.t(r)
J.l(e1.h(0,"icon-translate-anchor"),c3)
b7=e2.h(0,c9)
I:{if(b7==null||0===b7)break I
A.t(b7)
break I}J.l(e2.h(0,"symbol-height-anchor"),"absolute")
b8=A.D(e2.h(0,"text-max-angle"))
J:{r=b9
if(b8!=null){r=b8*3.141592653589793/180
break J}break J}B.a.j(this.d,new A.hi(e0.a,c,q,p,o,n,d,a,a1,a7,a8,r))
r=this.f
a8=A.cB(A.b(["s",c.a],t.s))
r.a+=a8},
fL(a){var s,r,q,p=a.a,o=p.d
A.K(o.h(0,"heatmap-radius"),30)
p.gb3()
J.l(o.h(0,A.u(p.b)+"-translate-anchor"),"viewport")
s=this.bX(a,B.Q,A.i8(o,B.bZ))
A.t("#ffffff")
A.K(o.h(0,"heatmap-opacity"),1)
r=A.K(o.h(0,"heatmap-weight"),1)
q=A.K(o.h(0,"heatmap-intensity"),1)
A.uI(o.h(0,"heatmap-color"),q,r)
B.a.j(this.c,new A.cK(p.a,s,p.f,p.r))},
f8(a){var s,r,q,p,o,n="viewport",m="circle-blur",l=a.a,k=l.d,j=A.i8(k,B.co)
A.K(k.h(0,"circle-radius"),5)
s=k.h(0,"circle-stroke-width")
l.gb3()
J.l(k.h(0,A.u(l.b)+"-translate-anchor"),n)
r=this.bX(a,B.Q,j)
A.K(k.h(0,"circle-color"),"#000000")
A.K(k.h(0,"circle-opacity"),1)
if(s!=null){A.K(k.h(0,"circle-stroke-color"),"#000000")
A.t(s)
A.K(k.h(0,"circle-stroke-opacity"),1)}q=J.l(k.h(0,"circle-pitch-alignment"),"map")
p=J.l(k.h(0,"circle-pitch-scale"),n)
o=k.h(0,m)==null?null:A.t(k.h(0,m))
B.a.j(this.c,new A.dg(q,!p,o,l.a,r,l.f,l.r))},
fT(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="line-gradient",a8=null,a9="line-cap",b0=b9.a,b1=b0.d,b2=b0.e,b3=A.i8(b1,B.bY),b4=b1.h(0,"line-offset"),b5=b1.h(0,"line-blur"),b6=b1.h(0,a7)!=null&&b4!=null?a8:b1.h(0,"line-dasharray"),b7=A.xU(b6),b8=b7.length===0&&A.o2(b6)==null?A.xT(b6):B.ao
if(b7.length!==0)s=B.a.gt(b7).b
else s=b8.length!==0?B.a.gt(b8):A.o2(b6)
r=A.K(b1.h(0,"line-width"),1)
q=b1.h(0,"line-gap-width")
p=q==null?a8:A.t(q)
o=p!=null?new A.l0(r,p):r
n=b1.h(0,"line-pattern")
m=n==null
l=m?b1.h(0,a7):a8
k=this.f
j=!m
i=l==null
h=!i
g=A.cB(A.b(["l",j,h],t.G))
k.a+=g
f=b5!=null&&m&&i
k=b0.gb3()
g=J.l(b1.h(0,A.u(b0.b)+"-translate-anchor"),"viewport")
if(j)j=B.G
else{e=b2.h(0,a9)
A:{if("round"===e){j=B.ak
break A}if("square"===e){j=B.al
break A}j=B.G
break A}}d=s==null
c=!d||!m||f||h
d=f&&d
b=b4==null
a=b2.h(0,"line-join")
B:{if("round"===a){a0=B.aF
break B}if("bevel"===a){a0=B.am
break B}a0=B.S
break B}h=this.f6(b9,B.P,b3,j,c,d,a0,h,!b)
j=m&&i?A.K(b1.h(0,"line-color"),"#000000"):A.t("#ffffff")
i=i?a8:A.t(l)
if(t.j.b(l)){d=J.n(l)
d=d.gK(l)&&J.l(d.gt(l),"step")}else d=!1
c=A.K(b1.h(0,"line-opacity"),1)
b=b?a8:A.t(b4)
a0=f?A.t(b5):a8
a1=m?s:a8
a2=m?b7:B.a5
a3=m?b8:B.ao
a4=m&&b8.length!==0?A.t(b6):a8
a5=b2.h(0,a9)
C:{if("round"===a5){a6=B.b7
break C}if("square"===a5){a6=B.b8
break C}a6=B.aC
break C}m=m?a8:A.i4(n)
B.a.j(this.c,A.qQ(a0,h,j,a1,a6,a3,a4,a2,p,i,d,b0.a,b0.r,b0.f,b,c,!1,m,b3.a!==0,k,g,o))},
fA(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="#000000",c="-translate-anchor",b="viewport",a="fill-antialias",a0="fill-outline-color",a1=a6.a,a2=a1.d,a3=A.Q(a1.b),a4=a3+"-color",a5=a2.h(0,a4)
if(a5==null)a5=d
s=a3+"-opacity"
r=a2.h(0,s)
if(r==null)r=1
q=a3+"-pattern"
p=A.i8(a2,A.b([a4,s,q],t.s))
o=a2.h(0,q)
q=f.f
s=o==null
a4=A.cB(A.b(["f",!s],t.G))
q.a+=a4
a4=f.c
q=a1.a
a1.gb3()
J.l(a2.h(0,a3+c),b)
n=f.bX(a6,B.a_,p)
m=a1.f
l=a1.r
if(s)A.K(a5,d)
else A.t("#ffffff")
A.t(r)
k=s?e:A.i4(o)
if(!s)A.K(a5,d)
j=!1
if(a3==="fill")if(!J.l(a2.h(0,a),!1))j=!s||a2.h(0,a0)==null
if(j)j=s?A.K(a5,d):A.t("#ffffff")
else j=e
i=a3==="fill-extrusion"
B.a.j(a4,new A.bF(k,j,i,q,n,m,l))
if(i){f.dN(A.cB(["extrusion",a6.b,a6.c,a6.d,a2.h(0,"fill-extrusion-height"),a2.h(0,"fill-extrusion-base"),a5,a2.h(0,"fill-extrusion-vertical-gradient"),a1.e.h(0,"fill-extrusion-rounded-corner-distance"),o]),a1,new A.kZ(a6,a2,o,a5,a1))
A.t(r)
a1.gb3()
J.l(a2.h(0,a3+c),b)
B.a.j(f.e,new A.fG())}h=a2.h(0,a0)
if(h==null||!s||J.l(a2.h(0,a),!1))return
g=A.i8(a2,B.cj)
s=a1.gb3()
n=J.l(a2.h(0,a3+c),b)
B.a.j(a4,A.qQ(e,f.f5(a6,B.P,g,!0),A.t(h),e,B.aC,B.ao,e,B.a5,e,e,!1,q,l,m,e,A.t(r),!0,e,g.a!==0,s,n,new A.l_()))},
bW(a,b,c,d,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
t.gi.a(c)
e.a=e.b=e.c=null
s=a.a
r=a.b
e.c=r
q=a.c
e.b=q
p=a.d
e.a=p
o=b===B.P
n=o?s.e.h(0,"line-join"):f
m=o?s.e.h(0,"line-cap"):f
l=t.j
k=l.b(m)||t.f.b(m)?m:f
j=o?s.e.h(0,"line-miter-limit"):f
i=o?s.e.h(0,"line-round-limit"):f
h=A.Y(c,A.q(c).c)
B.a.bp(h)
g=s.e.h(0,A.u(s.b)+"-sort-key")
o=[g,b.a,r,q,p,d.a,a0,a5,a4,a1,a3,a2.a,h]
if(l.b(n)||t.f.b(n))o.push(n)
if(k!=null)o.push(k)
if(j!=null)o.push(j)
if(i!=null)o.push(i)
return this.dN(A.cB(o),s,new A.kY(e,b,d,a0,a5,a4,a1,a3,a2,n,j,k,i,h,g))},
bX(a,b,c){return this.bW(a,b,c,B.G,!1,!1,B.S,!1,!1,!1)},
f5(a,b,c,d){return this.bW(a,b,c,B.G,!1,!1,B.S,!1,!1,d)},
f6(a,b,c,d,e,f,g,h,i){return this.bW(a,b,c,d,e,f,g,h,i,!1)},
dN(a,b,c){var s,r,q,p=this,o=p.r.bk(a,new A.l1(p,t.ea.a(c))),n=p.b
if(!(o>=0&&o<n.length))return A.a(n,o)
s=n[o]
n=b.f
if(n<s.cx)s.cx=n
r=b.r
if(r>s.cy)s.cy=r
q=p.f
r=A.cB(A.b([a,n,r],t.G))
q.a+=r
return o}}
A.l2.prototype={
$1(a){var s=this.a,r=s.h(0,a)
A:{if(t.j.b(r)||t.f.b(r)){s=A.t(s.h(0,a))
break A}s=null
break A}return s},
$S:61}
A.l0.prototype={
$1(a){var s,r=A.D(this.a.$1(a))
if(r==null)r=1
s=A.D(this.b.$1(a))
if(s==null)s=0
return r*2+s},
$S:13}
A.kZ.prototype={
$0(){var s=this,r="fill-extrusion-height",q="fill-extrusion-base",p=null,o=s.a,n=A.mJ(o.d),m=s.b,l=A.K(m.h(0,r),0),k=A.K(m.h(0,q),0),j=s.c,i=j==null,h=i?A.K(s.d,"#000000"):A.t("#ffffff"),g=J.l(m.h(0,"fill-extrusion-vertical-gradient"),!1),f=s.e.e.h(0,"fill-extrusion-rounded-corner-distance")
f=A.t(f==null?0:f)
j=i?p:A.i4(j)
m=[m.h(0,r),m.h(0,q)]
if(i)m.push(s.d)
return A.qj(o.b,o.c,n,B.ah,B.G,p,!1,!1,new A.is(l,k,h,!g,f,j,A.tt(m)),B.S,p,!1,p,!1,!1,p,p,B.a7)},
$S:44}
A.l_.prototype={
$1(a){return 1},
$S:35}
A.kY.prototype={
$0(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.c,j=l.b
l=A.mJ(l.a)
s=n.y
s=t.j.b(s)||t.f.b(s)?A.t(s):m
r=n.z
r=r==null?m:A.t(r)
q=n.Q
q=q==null?m:A.t(q)
p=n.as
p=p==null?m:A.t(p)
o=n.ax
o=o==null?m:A.t(o)
return A.qj(k,j,l,n.b,n.c,q,n.d,n.r,m,n.x,s,n.w,r,n.f,n.e,p,o,n.at)},
$S:44}
A.l1.prototype={
$0(){var s=this.a.b
B.a.j(s,this.b.$0())
return s.length-1},
$S:7}
A.cD.prototype={
ap(){return"BucketKind."+this.b}}
A.bC.prototype={}
A.dl.prototype={
ap(){return"DashCap."+this.b}}
A.bN.prototype={
gbq(){return!1}}
A.fY.prototype={}
A.bF.prototype={}
A.dw.prototype={}
A.dg.prototype={
gbq(){return!0}}
A.cK.prototype={
gbq(){return!0}}
A.j_.prototype={}
A.fp.prototype={}
A.cr.prototype={}
A.pn.prototype={}
A.hg.prototype={}
A.kh.prototype={
$1(a){return t.aL.a(a).b===0},
$S:64}
A.ki.prototype={}
A.jc.prototype={
gb3(){var s,r=this.d.h(0,A.u(this.b)+"-translate")
A:{if(r==null){s=null
break A}s=A.t(r)
break A}return s}}
A.kW.prototype={}
A.o6.prototype={
$1(a){var s,r
t.t.a(a)
s=this.a.$1(a)
if(A.aV(s)!=null)return s
r=this.b
return r==null?this.c.$1(a):r},
$S:34}
A.o7.prototype={
$1(a){var s,r
t.t.a(a)
s=this.a.$1(a)
A:{if(s==null){r=this.b.$1(a)
break A}if(typeof s=="number")r=isNaN(s)
else r=!1
if(r){r=this.b.$1(a)
break A}r=s
break A}return r},
$S:1}
A.o5.prototype={
$2(a,b){var s=this.a,r=s.h(0,a)
A:{if(typeof r=="string"){s=r!=="never"
break A}s=J.l(s.h(0,b),!0)
break A}return s},
$S:65}
A.ok.prototype={
$1(a){return typeof a=="number"},
$S:9}
A.mI.prototype={
$1(a){return typeof a=="string"&&A.aV(a)!=null},
$S:9}
A.o0.prototype={
$1(a){var s,r
if(!t.j.b(a))return
s=J.n(a)
if(s.gk(a)===2&&J.l(s.h(a,0),"literal")){r=A.o2(a)
if(r!=null&&!B.a.aj(this.a,new A.o1(r)))B.a.j(this.a,r)
return}for(s=s.gp(a);s.l();)this.$1(s.gn())},
$S:14}
A.o1.prototype={
$1(a){return A.xj(t.kI.a(a),this.a)},
$S:66}
A.kF.prototype={
ic(a,b,c){var s,r,q,p,o
if(a>=this.a){s=this.d
s=(s==null?null:s.cH(a,b,c))===!1}else s=!0
if(s)return!1
r=this.b
if(r==null)return!0
s=new A.kH(a)
q=new A.kI(a)
if(0>=r.length)return A.a(r,0)
p=s.$1(r[0])
if(typeof p!=="number")return A.ac(p)
o=!1
if(b>=p){if(2>=r.length)return A.a(r,2)
s=s.$1(r[2])
if(typeof s!=="number")return A.ac(s)
if(b<=s){if(3>=r.length)return A.a(r,3)
s=q.$1(r[3])
if(typeof s!=="number")return A.ac(s)
if(c>=s){if(1>=r.length)return A.a(r,1)
s=q.$1(r[1])
if(typeof s!=="number")return A.ac(s)
s=c<=s}else s=o}else s=o}else s=o
return s}}
A.kG.prototype={
$1(a){return typeof a=="number"},
$S:9}
A.kH.prototype={
$1(a){var s=B.b.a0(1,this.a)
return B.b.G(B.c.U((a+180)/360*s),0,s-1)},
$S:31}
A.kI.prototype={
$1(a){var s=B.b.a0(1,this.a)
return B.b.G(B.c.U(A.tB(a)*s),0,s-1)},
$S:31}
A.kJ.prototype={
cH(a,b,c){var s,r,q,p,o=this.a
if(a>o){s=a-o
return this.cH(o,B.b.bo(b,s),B.b.bo(c,s))}r=B.b.a0(1,o-a)
q=b*r
p=c*r
return B.a.aj(this.b,new A.kK(p,p+r,q+r,q))}}
A.kK.prototype={
$1(a){var s,r=this
t.hR.a(a)
s=a.a
return s>=r.a&&s<r.b&&a.b<r.c&&a.c>=r.d},
$S:68}
A.dC.prototype={
cF(a){var s,r=this.c
A:{if(typeof r=="string"){s=r
break A}if(t.f.b(r)){s=A.dM(r.h(0,a))
break A}s=null
break A}return s}}
A.cg.prototype={
ged(){return 18}}
A.cW.prototype={
ged(){return 22}}
A.kp.prototype={}
A.kq.prototype={
$1(a){return""},
$S:5}
A.hi.prototype={
gi7(){return this.b.d},
i8(a){return this.gi7().$1(a)}}
A.fq.prototype={
q(a){return"BidiRun("+this.a+".."+this.b+", "+this.c+")"}}
A.ij.prototype={}
A.dH.prototype={}
A.lw.prototype={
eU(a,b,c,d,e){var s,r=this,q=r.e,p=A.Y(q,t.oQ)
t.fc.a(p)
r.f!==$&&A.av()
r.f=p
r.h_()
q=r.dc(0,q.length)
r.r!==$&&A.av()
r.r=q
r.fv()
for(q=r.hs(),p=q.length,s=0;s<q.length;q.length===p||(0,A.j)(q),++s)r.hm(q[s])
r.fM()
r.hI()},
gk(a){return this.e.length},
h_(){var s,r,q,p,o,n,m=A.b([],t.X)
for(s=this.e,r=this.w,q=this.x,p=0;p<s.length;++p){o=s[p]
if(o===B.n||o===B.k||o===B.l)B.a.j(m,p)
else if(o===B.u&&m.length!==0){if(0>=m.length)return A.a(m,-1)
r.m(0,m.pop(),p)
q.j(0,p)}}for(q=m.length,n=0;n<m.length;m.length===q||(0,A.j)(m),++n)r.m(0,m[n],s.length)},
dc(a,b){var s,r,q,p,o
for(s=this.e,r=this.w,q=a;q<b;++q){if(!(q>=0&&q<s.length))return A.a(s,q)
p=s[q]
if(p===B.h)return 0
if(p===B.j||p===B.F)return 1
if(p===B.n||p===B.k||p===B.l){o=r.h(0,q)
o.toString
q=o}}return 0},
fv(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.r
a0===$&&A.h()
s=A.b([new A.dH(a0,null,!1)],t.fB)
for(r=a.e,q=a.d,p=a.b,o=q.$flags|0,n=a.w,m=0,l=0,k=0,j=0;j<r.length;++j){i=r[j]
h=B.a.gD(s)
if(B.t===i||B.z===i||B.q===i||B.r===i){g=i===B.t||i===B.q
f=h.a
e=g?(f+1|1)>>>0:(f+2&4294967294)>>>0
if(e<=125&&m===0&&l===0){A:{if(B.q===i){d=B.j
break A}if(B.r===i){d=B.h
break A}d=null
break A}B.a.j(s,new A.dH(e,d,!1))}else if(m===0)++l
d=p+j
o&2&&A.r(q)
if(!(d<q.length))return A.a(q,d)
q[d]=f
continue}if(B.k===i||B.n===i||B.l===i){f=h.a
d=p+j
o&2&&A.r(q)
if(!(d<q.length))return A.a(q,d)
q[d]=f
d=h.b
if(d!=null){c=a.f
c===$&&A.h()
B.a.m(c,j,d)}if(i!==B.k)if(i===B.l){d=n.h(0,j)
d.toString
d=a.dc(j+1,d)===1
g=d}else g=!1
else g=!0
e=g?(f+1|1)>>>0:(f+2&4294967294)>>>0
if(e<=125&&m===0&&l===0){++k
B.a.j(s,new A.dH(e,null,!0))}else ++m
continue}if(B.u===i){if(m>0)--m
else if(k>0){while(!B.a.gD(s).c){if(0>=s.length)return A.a(s,-1)
s.pop()}if(0>=s.length)return A.a(s,-1)
s.pop();--k
l=0}b=B.a.gD(s)
f=p+j
o&2&&A.r(q)
if(!(f<q.length))return A.a(q,f)
q[f]=b.a
f=b.b
if(f!=null){d=a.f
d===$&&A.h()
B.a.m(d,j,f)}continue}if(B.A===i){if(m===0)if(l>0)--l
else if(!h.c&&s.length>=2){if(0>=s.length)return A.a(s,-1)
s.pop()}f=p+j
o&2&&A.r(q)
if(!(f<q.length))return A.a(q,f)
q[f]=h.a
continue}if(B.D===i){f=p+j
o&2&&A.r(q)
if(!(f<q.length))return A.a(q,f)
q[f]=a0
continue}if(B.B===i){f=p+j
o&2&&A.r(q)
if(!(f<q.length))return A.a(q,f)
q[f]=h.a
continue}f=p+j
o&2&&A.r(q)
if(!(f<q.length))return A.a(q,f)
q[f]=h.a
f=h.b
if(f!=null){d=a.f
d===$&&A.h()
B.a.m(d,j,f)}}},
hs(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=t.fC,a0=A.b([],a)
for(s=b.e,r=b.d,q=b.b,p=r.length,o=t.X,n=null,m=-1,l=0;l<s.length;++l){k=s[l]
if(k===B.B||k===B.z||k===B.t||k===B.r||k===B.q||k===B.A)continue
if(n!=null){k=q+l
if(!(k<p))return A.a(r,k)
k=r[k]!==m}else k=!0
if(k){n=A.b([],o)
B.a.j(a0,n)
k=q+l
if(!(k<p))return A.a(r,k)
m=r[k]}B.a.j(n,l)}j=A.A(t.S,t.L)
for(r=a0.length,i=0;i<a0.length;a0.length===r||(0,A.j)(a0),++i){h=a0[i]
j.m(0,B.a.gt(h),h)}g=A.b([],a)
for(a=a0.length,r=b.w,q=b.x,i=0;i<a0.length;a0.length===a||(0,A.j)(a0),++i){h=a0[i]
p=B.a.gt(h)
if(!(p>=0&&p<s.length))return A.a(s,p)
if(s[p]===B.u&&q.u(0,B.a.gt(h)))continue
f=A.b([],o)
for(e=h;;e=c){B.a.v(f,e)
d=J.p6(e)
if(d>>>0!==d||d>=s.length)return A.a(s,d)
p=s[d]
if(!(p===B.n||p===B.k||p===B.l))break
p=r.h(0,d)
p.toString
c=p<s.length?j.h(0,p):null
if(c==null)break}B.a.j(g,f)}return g},
du(a,b){var s,r=this,q=a+b,p=r.e,o=p.length
for(;;){if(!(q>=0&&q<o))break
if(!(q>=0&&q<o))return A.a(p,q)
s=p[q]
if(!(s===B.B||s===B.z||s===B.t||s===B.r||s===B.q||s===B.A)){p=r.d
o=r.b+q
if(!(o<p.length))return A.a(p,o)
return p[o]}q+=b}p=r.r
p===$&&A.h()
return p},
hm(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.L.a(a5)
s=J.R(a5)
r=a4.d
q=a4.b
p=q+A.w(s.gt(a5))
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
n=r[p]
m=a4.du(s.gt(a5),-1)
l=s.gD(a5)
p=a4.e
if(l>>>0!==l||l>=p.length)return A.a(p,l)
p=p[l]
if(p===B.n||p===B.k||p===B.l){p=a4.r
p===$&&A.h()
k=p}else k=a4.du(l,1)
j=(Math.max(m,n)&1)===1?B.j:B.h
q+=l
if(!(q<o))return A.a(r,q)
i=(Math.max(k,r[q])&1)===1?B.j:B.h
r=A.b([],t.de)
for(q=s.gp(a5);q.l();){p=q.gn()
o=a4.f
o===$&&A.h()
if(p>>>0!==p||p>=o.length)return A.a(o,p)
r.push(o[p])}h=r.length
for(g=0;g<h;++g){q=r.length
if(!(g<q))return A.a(r,g)
if(r[g]!==B.ag)continue
if(g===0)B.a.m(r,g,j)
else{p=g-1
if(!(p>=0&&p<q))return A.a(r,p)
f=r[p]
B.a.m(r,g,f===B.n||f===B.k||f===B.l||f===B.u?B.J:f)}}for(e=j,g=0;g<h;++g){if(!(g<r.length))return A.a(r,g)
d=r[g]
if(d===B.h||d===B.j||d===B.F)e=d
else if(d===B.m&&e===B.F)B.a.m(r,g,B.K)}for(g=0;g<h;++g){if(!(g<r.length))return A.a(r,g)
if(r[g]===B.F)B.a.m(r,g,B.j)}for(q=h-1,g=1;g<q;g=c){p=g-1
o=r.length
if(!(p<o))return A.a(r,p)
f=r[p]
if(!(g<o))return A.a(r,g)
d=r[g]
c=g+1
if(!(c<o))return A.a(r,c)
b=r[c]
if(d===B.ae&&f===B.m&&b===B.m)B.a.m(r,g,B.m)
else{p=!1
if(d===B.af)if(f===b)p=f===B.m||f===B.K
if(p)r[g]=f}}for(g=0;g<h;++g){q=r.length
if(!(g>=0&&g<q))return A.a(r,g)
if(r[g]!==B.Z)continue
a=g
for(;;){p=a<h
if(p){if(!(a<q))return A.a(r,a)
o=r[a]===B.Z}else o=!1
if(!o)break;++a}if(g>0){o=g-1
if(!(o<q))return A.a(r,o)
o=r[o]===B.m}else o=!1
if(!o)if(p){if(!(a<q))return A.a(r,a)
q=r[a]===B.m
a0=q}else a0=!1
else a0=!0
if(a0)B.a.al(r,g,a,B.m)
g=a-1}for(g=0;g<h;++g){if(!(g<r.length))return A.a(r,g)
d=r[g]
if(d===B.ae||d===B.Z||d===B.af)B.a.m(r,g,B.J)}for(e=j,g=0;g<h;++g){if(!(g<r.length))return A.a(r,g)
d=r[g]
if(d===B.h||d===B.j)e=d
else if(d===B.m&&e===B.h)B.a.m(r,g,B.h)}a1=(n&1)===1?B.j:B.h
a4.f4(a5,r,j,a1)
for(g=0;g<h;++g){q=r.length
if(!(g>=0&&g<q))return A.a(r,g)
p=r[g]
o=!0
if(p!==B.D)if(p!==B.N)if(p!==B.O)if(p!==B.J)p=p===B.n||p===B.k||p===B.l||p===B.u
else p=o
else p=o
else p=o
else p=o
if(!p)continue
a=g
for(;;){if(a<h){if(!(a<q))return A.a(r,a)
p=r[a]
o=!0
if(p!==B.D)if(p!==B.N)if(p!==B.O)if(p!==B.J)p=p===B.n||p===B.k||p===B.l||p===B.u
else p=o
else p=o
else p=o
else p=o}else p=!1
if(!p)break;++a}if(g===0)a2=j
else{p=g-1
if(!(p>=0&&p<q))return A.a(r,p)
a2=A.my(r[p])}if(a===h)a3=i
else{if(!(a<q))return A.a(r,a)
a3=A.my(r[a])}B.a.al(r,g,a,a2==a3&&a2!=null?a2:a1)
g=a-1}for(g=0;g<h;++g){q=a4.f
q===$&&A.h()
p=s.h(a5,g)
if(!(g<r.length))return A.a(r,g)
B.a.m(q,p,r[g])}},
f4(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.L.a(a6)
t.fc.a(a7)
s=t.B
r=A.b([],s)
q=A.b([],s)
for(s=J.n(a6),p=this.a,o=this.b,n=J.n(p),m=q.$flags|0,l=0;l<s.gk(a6);++l){if(!(l<a7.length))return A.a(a7,l)
if(a7[l]!==B.J)continue
k=A.fg(B.V,3,n.h(p,o+s.h(a6,l)))
if(k<0)j=null
else{i=k+1
if(!(i<384))return A.a(B.V,i)
i=B.V[i]
h=k+2
if(!(h<384))return A.a(B.V,h)
j=new A.e(i,B.V[h]===0)}if(j==null)continue
g=j.a
if(j.b){if(q.length===63)break
B.a.j(q,new A.e(A.rp(g),l))
continue}f=A.rp(n.h(p,o+s.h(a6,l)))
for(e=q.length-1;e>=0;--e){i=q[e]
if(i.a!==f)continue
B.a.j(r,new A.e(i.b,l))
i=q.length
m&1&&A.r(q,18)
A.ay(e,i,i)
q.splice(e,i-e)
break}}B.a.aF(r,new A.lx())
d=a9===B.h?B.j:B.h
for(p=r.length,o=this.e,c=0;c<r.length;r.length===p||(0,A.j)(r),++c){n=r[c]
b=n.a
a=n.b
l=b+1
n=a7.length
a1=!1
for(;;){if(!(l<a)){a0=!1
break}if(!(l>=0&&l<n))return A.a(a7,l)
e=A.my(a7[l])
if(e===a9){a0=!0
break}if(e===d)a1=!0;++l}if(a0)a2=a9
else if(a1){l=b-1
for(;;){if(!(l>=0)){a3=a8
break}if(!(l<n))return A.a(a7,l)
e=A.my(a7[l])
if(e!=null){a3=e
break}--l}a2=a3===d?d:a9}else a2=null
if(a2==null)continue
for(n=[b,a],a4=0;a4<2;++a4){l=n[a4]
B.a.m(a7,l,a2)
for(a5=l+1;a5<s.gk(a6);++a5){i=s.h(a6,a5)
if(!(i>=0&&i<o.length))return A.a(o,i)
if(o[i]!==B.ag)break
B.a.m(a7,a5,a2)}}}},
fM(){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=h.e,r=s.length,q=h.d,p=h.b,o=q.length,n=h.f,m=q.$flags|0,l=0;l<r;++l){k=s[l]
if(k===B.B||k===B.z||k===B.t||k===B.r||k===B.q||k===B.A)continue
k=p+l
if(!(k<o))return A.a(q,k)
j=q[k]
n===$&&A.h()
if(!(l<n.length))return A.a(n,l)
i=n[l]
if((j&1)===0){if(i===B.j){m&2&&A.r(q)
q[k]=j+1}else if(i===B.K||i===B.m){m&2&&A.r(q)
q[k]=j+2}}else if(i===B.h||i===B.m||i===B.K){m&2&&A.r(q)
q[k]=j+1}}},
hI(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(s=g.e,r=s.length,q=r-1,p=g.r,o=g.d,n=g.b,m=o.$flags|0,l=!0;q>=0;--q){k=s[q]
if(k===B.D||k===B.N){p===$&&A.h()
j=n+q
m&2&&A.r(o)
if(!(j<o.length))return A.a(o,j)
o[j]=p
l=!0}else{if(k!==B.O)j=k===B.n||k===B.k||k===B.l||k===B.u||k===B.B||k===B.z||k===B.t||k===B.r||k===B.q||k===B.A
else j=!0
if(j){if(l){p===$&&A.h()
j=n+q
m&2&&A.r(o)
if(!(j<o.length))return A.a(o,j)
o[j]=p}}else l=!1}}for(j=o.length,q=0;q<r;++q){i=s[q]
if(i===B.B||i===B.z||i===B.t||i===B.r||i===B.q||i===B.A){if(q===0){p===$&&A.h()
i=p}else{i=n+(q-1)
if(!(i>=0&&i<j))return A.a(o,i)
i=o[i]}h=n+q
m&2&&A.r(o)
if(!(h<j))return A.a(o,h)
o[h]=i}}},
iW(){var s,r,q,p,o,n,m=A.b([],t.X)
for(s=this.e,r=this.d,q=this.b,p=r.length,o=0;o<s.length;++o){n=q+o
if(!(n<p))return A.a(r,n)
m.push(r[n])}return A.rZ(m,q)}}
A.lx.prototype={
$2(a,b){var s=t.gn
return s.a(a).a-s.a(b).a},
$S:69}
A.cY.prototype={}
A.aW.prototype={
gcw(){var s=this.z
return s>0&&this.d===2?s:1}}
A.dL.prototype={
ap(){return"_Skip."+this.b}}
A.jj.prototype={
dZ(a,b,c,d){var s,r,q,p=this
p.d=p.b.eo(a)
p.e=b
p.f=c
p.r=d
if(!p.gaY()&&p.d.a===8){for(s=p.c,r=p.w=s.length-1;r>=0;r=--p.w){if(!(r<s.length))return A.a(s,r)
r=s[r]
if((r.c&p.e)>>>0!==0&&!p.ek(r))p.bU()}return}p.w=0
for(s=p.c;r=p.w,q=s.length,r<q;){if(!(r>=0))return A.a(s,r)
r=s[r]
if((r.c&p.e)>>>0!==0&&!p.ek(r)&&p.bU())continue;++p.w}},
bU(){var s,r,q,p=this.d
p===$&&A.h()
p=p.d
s=p.length
r=0
for(;r<p.length;p.length===s||(0,A.j)(p),++r){q=p[r]
if(this.e_(this.d.a,q))return!0}return!1},
cG(a,b){var s,r,q,p
if(b==null){s=this.d
s===$&&A.h()
r=s.b}else r=b
switch(a.d){case 1:return(r&2)!==0
case 2:return(r&4)!==0
case 3:if((r&8)!==0)return!0
if((r&16)!==0){s=this.a.a.y
s===$&&A.h()
if(s==null)s=null
else{q=this.d
q===$&&A.h()
q=s.ii(q.c,a.b)
s=q}return s!==!0}p=r>>>8
return p!==0&&p!==a.e}return!1},
ek(a){return this.cG(a,null)},
dP(a,b,c){var s,r,q,p,o=this
if(o.cG(a,c))return B.ax
if(!o.gaY())s=b&&o.r
else s=!0
r=o.gaY()||b||o.f
q=!1
if(a.Q)if(!a.f)if(s||a.a!==8204)if(r||a.a!==8205)if(!o.gaY()){q=a.a
p=!0
if(q!==847)if(!(q>=6155&&q<=6157))if(q!==6159)q=q>=917536&&q<=917631
else q=p
else q=p
else q=p
q=!q}else q=!0
if(q)return B.fa
return B.ay},
bs(a,b,c,d,e){var s,r,q,p,o,n,m,l
t.i7.a(e)
s=a+b
r=e==null
q=!c
p=this.c
for(;;){if(!(s>=0&&s<p.length))break
A:{if(!(s>=0&&s<p.length))return A.a(p,s)
o=p[s]
n=this.dP(o,c,d)
if(n===B.ax)break A
if(!(!q||(o.c&this.e)>>>0!==0))m=!1
else m=r?null:e.$1(o)
if(m!==!0)l=m==null&&n===B.ay
else l=!0
if(l)return s
if(n===B.ay)return null}s+=b}return null},
br(a,b,c,d){return this.bs(a,b,c,null,d)},
eO(a,b,c){return this.bs(a,b,!1,null,c)},
eN(a,b,c){return this.bs(a,b,!1,c,null)},
cX(a,b){return this.bs(a,b,!1,null,null)},
cJ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jP.a(b)
s=A.b([e.w],t.X)
r=e.c
q=e.w
if(!(q>=0&&q<r.length))return A.a(r,q)
p=r[q]
o=p.x
n=p.z>0?0:p.y
m=p.gcw()
for(l=o!==0,k=n!==0,j=q,i=d,h=1;h<a;++h,j=g){g=e.eO(j,1,new A.jx(b,h))
if(g==null)return d
B.a.j(s,g)
if(g>>>0!==g||g>=r.length)return A.a(r,g)
f=r[g]
if(l&&k){if(o===f.x)q=n!==(f.z>0?0:f.y)
else q=!0
if(q){if(i==null)i=e.fS(o)
if(!i)return d}}else{q=f.x
if(q!==0)q=(f.z>0?0:f.y)!==0&&q!==o
else q=!1
if(q)return d}q=f.z
m+=q>0&&f.d===2?q:1}return new A.e(s,m)},
fS(a){var s,r=this.w-1,q=this.c,p=q.length
for(;;){if(r>=0){if(!(r<p))return A.a(q,r)
s=q[r].x===a}else s=!1
if(!s)break
if(!(r>=0&&r<p))return A.a(q,r)
s=q[r]
if((s.z>0?0:s.y)===0)return this.dP(s,!1,null)===B.ax;--r}return!1},
ds(a,b){var s,r,q
t.jP.a(b)
s=this.w
for(r=0;r<a;++r,s=q){q=this.br(s,-1,!0,new A.jp(b,r))
if(q==null)return!1}return!0},
dr(a,b,c){var s,r,q
t.jP.a(c)
for(s=a,r=0;r<b;++r,s=q){q=this.br(s,1,!0,new A.jo(c,r))
if(q==null)return!1}return!0},
bF(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=j.c,h=j.w
if(!(h>=0&&h<i.length))return A.a(i,h)
s=i[h]
i=j.a.a.a
switch(i.getUint16(a,!1)){case 1:r=A.aI(i,a+i.getUint16(a+2,!1),s.b)
if(r<0||r>=i.getUint16(a+4,!1))return!1
q=i.getUint16(a+6+r*2,!1)
if(q===0)return!1
p=a+q
for(h=p+2,o=0;o<i.getUint16(p,!1);++o){n=new A.jw(j)
if(j.dL(p+i.getUint16(h+o*2,!1),b,n,n,n))return!0}return!1
case 2:m={}
if(A.aI(i,a+i.getUint16(a+2,!1),s.b)<0)return!1
m.a=m.b=m.c=null
h=a+4
l=a+6
if(b){m.c=a+i.getUint16(h,!1)
h=m.b=a+i.getUint16(l,!1)
m.a=a+i.getUint16(a+8,!1)
l=a+10}else h=m.c=m.a=m.b=a+i.getUint16(h,!1)
k=A.c7(i,h,s.b)
if(k>=i.getUint16(l,!1))return!1
q=i.getUint16(l+2+k*2,!1)
if(q===0)return!1
p=a+q
for(h=p+2,o=0;o<i.getUint16(p,!1);++o)if(j.dL(p+i.getUint16(h+o*2,!1),b,new A.jt(m,j),new A.ju(m,j),new A.jv(m,j)))return!0
return!1
case 3:return j.fm(a,b)}return!1},
dL(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=t.jP
g.a(c)
g.a(d)
g.a(e)
h.a=h.b=0
h.c=null
s=a+2
g=i.a.a
if(b){g=g.a
r=g.getUint16(a,!1)
h.b=s
q=a+(2+r*2)
p=g.getUint16(q,!1)
h.c=q+2
q+=2+Math.max(0,p-1)*2
o=g.getUint16(q,!1)
h.a=q+2
q+=2+o*2
n=g.getUint16(q,!1)
m=q+2}else{g=g.a
p=g.getUint16(a,!1)
n=g.getUint16(s,!1)
l=a+4
h.c=l
m=l+Math.max(0,p-1)*2
r=0
o=0}if(p===0)return!1
k=i.cJ(p,new A.jq(h,d))
if(k==null)return!1
j=k.a
if(!i.ds(r,new A.jr(h,c)))return!1
if(!i.dr(B.a.gD(j),o,new A.js(h,e)))return!1
i.d1(j,m,n)
return!0},
fm(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={},d=a+2
e.a=0
if(b){s=f.a.a.a.getUint16(d,!1)
e.a=d+2
r=d+(2+s*2)}else{r=d
s=0}q=f.a.a.a
p=q.getUint16(b?r:d,!1)
e.b=null
if(b){o=e.b=r+2
d=r+(2+p*2)}else{o=e.b=a+6
d=r}if(p===0)return!1
n=new A.jn(f,a)
m=f.c
l=f.w
if(!(l>=0&&l<m.length))return A.a(m,l)
if(!n.$2(m[l],o))return!1
k=e.c=0
if(b){k=q.getUint16(d,!1)
e.c=d+2
d+=2+k*2
j=q.getUint16(d,!1)
i=d+2}else{j=q.getUint16(a+4,!1)
i=o+p*2}h=f.cJ(p,new A.jk(e,n))
if(h==null)return!1
g=h.a
if(!f.ds(s,new A.jl(e,n)))return!1
if(!f.dr(B.a.gD(g),k,new A.jm(e,n)))return!1
f.d1(g,i,j)
return!0},
d1(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
t.L.a(a)
s=B.a.gD(a)+1
for(r=a.$flags|0,q=b.c,p=b.a.a.a,o=t.S,n=0;n<a1;++n){m=a0+n*4
l=p.getUint16(m,!1)
k=p.getUint16(m+2,!1)
if(l>=a.length)continue
j=q.length
m=a[l]
if(m>=j)continue
b.w=m
if(!b.hf(k))continue
i=q.length-j
if(i===0)continue
s+=i
m=a.length
if(!(l<m))return A.a(a,l)
h=a[l]
if(s<h){i+=h-s
s=h}g=l+1
if(i>0){B.a.el(a,g,A.ag(i,0,!1,o))
for(f=g+i,e=g;e<f;++e){m=e-1
if(!(m<a.length))return A.a(a,m)
B.a.m(a,e,a[m]+1)}for(;f<a.length;++f)B.a.m(a,f,a[f]+i)}else{d=Math.min(-i,m-g)
c=g+d
r&1&&A.r(a,18)
A.ay(g,c,m)
a.splice(g,c-g)
for(f=g;f<a.length;++f)B.a.m(a,f,a[f]-d)}}b.w=s},
hf(a){var s,r,q=this
if(q.x<64){r=q.b
r=a>=r.a.getUint16(r.f,!1)}else r=!0
if(r)return!1
r=q.d
r===$&&A.h()
s=r
q.d=q.b.eo(a);++q.x
try{if(!q.gaY()&&q.d.a===8)return!1
r=q.bU()
return r}finally{--q.x
q.d=t.n7.a(s)}}}
A.jx.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:10}
A.jp.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:10}
A.jo.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:10}
A.jw.prototype={
$2(a,b){return a.b===this.a.a.a.a.getUint16(b,!1)},
$S:4}
A.jt.prototype={
$2(a,b){var s=this.b.a.a.a
return A.c7(s,this.a.c,a.b)===s.getUint16(b,!1)},
$S:4}
A.ju.prototype={
$2(a,b){var s=this.b.a.a.a
return A.c7(s,this.a.b,a.b)===s.getUint16(b,!1)},
$S:4}
A.jv.prototype={
$2(a,b){var s=this.b.a.a.a
return A.c7(s,this.a.a,a.b)===s.getUint16(b,!1)},
$S:4}
A.jq.prototype={
$2(a,b){return this.b.$2(a,this.a.c+(b-1)*2)},
$S:4}
A.jr.prototype={
$2(a,b){return this.b.$2(a,this.a.b+b*2)},
$S:4}
A.js.prototype={
$2(a,b){return this.b.$2(a,this.a.a+b*2)},
$S:4}
A.jn.prototype={
$2(a,b){var s=this.a.a.a.a
return A.aI(s,this.b+s.getUint16(b,!1),a.b)>=0},
$S:4}
A.jk.prototype={
$2(a,b){return this.b.$2(a,this.a.b+b*2)},
$S:4}
A.jl.prototype={
$2(a,b){return this.b.$2(a,this.a.a+b*2)},
$S:4}
A.jm.prototype={
$2(a,b){return this.b.$2(a,this.a.c+b*2)},
$S:4}
A.iA.prototype={
aH(a){var s=this.b.h(0,a)
return s==null?A.au(A.dp("Font has no "+a+" table",null,null)):s},
hR(a,b){var s,r,q,p=this.r
p===$&&A.h()
s=p.aU(a)
if(b.length===0)return s
r=this.at
if(r==null)return p.iV(a,b)
p=this.ax
q=p==null?null:p.h(0,a)
if(q==null)q=new A.e(0,a)
return s+B.c.M(r.ee(q.a,q.b,b))}}
A.dn.prototype={
iY(a){var s,r,q
t.eM.a(a)
s=this.a
r=s.w
r===$&&A.h()
if(r==null)return this
q=r.ix(a)
if(B.x.a5(q,new A.iB()))r=new Float64Array(0)
else r=q
return A.uA(s,r)},
aU(a){var s,r=this.c,q=r.length
if(a>=q)return 0
if(!(a>=0))return A.a(r,a)
s=r[a]
if(s>=0)return s
q=this.a.hR(a,this.b)
r.$flags&2&&A.r(r)
r[a]=q
return q}}
A.iB.prototype={
$1(a){return A.cz(a)===0},
$S:27}
A.lf.prototype={
eS(a,b){var s,r,q,p,o,n,m=this,l=m.a,k=l.getUint16(b+2,!1),j=A.A(t.gn,t.S)
for(s=b+4,r=0;r<k;++r){q=s+r*8
j.m(0,new A.e(l.getUint16(q,!1),l.getUint16(q+2,!1)),b+l.getUint32(q+4,!1))}for(p=0;p<9;++p){o=B.c_[p]
n=j.h(0,o)
if(n==null||!B.a.u(B.bH,l.getUint16(n,!1)))continue
m.b=n
m.d=o.$s===B.aT.$s&&J.l(o.a,3)&&J.l(o.b,0)
break}m.c=j.h(0,B.cR)},
a9(a){var s,r=this,q=r.b
if(q==null)return 0
s=r.dq(q,a)
if(s===0&&r.d&&a<=255)return r.dq(q,61440+a)
return s},
dq(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this.a
switch(b.getUint16(a,!1)){case 0:return a0<256?b.getUint8(a+6+a0):0
case 4:if(a0>65535)return 0
s=b.getUint16(a+6,!1)/2|0
r=a+14
q=s*2
p=r+q+2
o=p+q
n=s-1
for(m=0;m<=n;){l=B.b.I(m+n,1)
k=l*2
if(a0>b.getUint16(r+k,!1)){m=l+1
continue}j=b.getUint16(p+k,!1)
if(a0<j){n=l-1
continue}i=b.getUint16(o+k,!1)
k=o+q+k
h=b.getUint16(k,!1)
if(h===0)return a0+i&65535
g=b.getUint16(k+h+(a0-j)*2,!1)
return g===0?0:g+i&65535}return 0
case 6:f=b.getUint16(a+6,!1)
e=b.getUint16(a+8,!1)
d=a0-f
return d>=0&&d<e?b.getUint16(a+10+d*2,!1):0
case 12:n=b.getUint32(a+12,!1)-1
for(q=a+16,m=0;m<=n;){l=B.b.I(m+n,1)
c=q+l*12
if(a0<b.getUint32(c,!1))n=l-1
else if(a0>b.getUint32(c+4,!1))m=l+1
else return b.getUint32(c+8,!1)+a0-b.getUint32(c,!1)}return 0}return 0},
iU(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=this.c
if(b==null)return c
s=this.a
r=s.getUint32(b+6,!1)
for(q=b+10,p=0;p<r;++p){o=q+p*11
if((s.getUint16(o,!1)<<8|s.getUint8(o+2))>>>0!==a0)continue
n=s.getUint32(o+3,!1)
m=s.getUint32(o+7,!1)
if(m!==0){l=b+m
k=s.getUint32(l,!1)-1
for(q=l+4,j=0;j<=k;){i=B.b.I(j+k,1)
h=q+i*5
g=(s.getUint16(h,!1)<<8|s.getUint8(h+2))>>>0
if(a<g)k=i-1
else if(a>g)j=i+1
else return s.getUint16(h+3,!1)}}if(n!==0){l=b+n
for(q=l+4,f=0;f<s.getUint32(l,!1);++f){h=q+f*4
e=(s.getUint16(h,!1)<<8|s.getUint8(h+2))>>>0
if(a>=e&&a<=e+s.getUint8(h+3)){d=this.a9(a)
return d===0?c:d}}}return c}return c}}
A.fJ.prototype={
iX(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3={},a4=t.gJ
a4.a(a6)
a4.a(a5)
t.cE.a(a7)
a3.a=0
for(a4=a2.c,s=a4.length,r=0,q=0;r<s;++r,q=a1){p=a4[r]
o=p-q+1
if(o>=2){n=new A.iL(a3,a2,o)
m=new A.iM(a3,a2,o)
l=new A.iK(a3,a2,o)
k=0
for(;;){q=k<o
if(!(q&&!l.$1(k)))break;++k}if(q){j=n.$1(k)
i=m.$1(k)}else{k=o-1
q=n.$1(k)
h=n.$1(0)
if(typeof q!=="number")return q.af()
if(typeof h!=="number")return A.ac(h)
j=(q+h)/2
h=m.$1(k)
q=m.$1(0)
if(typeof h!=="number")return h.af()
if(typeof q!=="number")return A.ac(q)
i=(h+q)/2}a6.$2(j,i)
g=l.$1(k)?o:o+1
for(f=!1,e=0,d=0,c=1;c<=g;++c){b=c===g
a=b?j:n.$1(k+c)
a0=b?i:m.$1(k+c)
if(b||l.$1(k+c)){if(f)a7.$4(e,d,a,a0)
else a5.$2(a,a0)
f=!1}else{if(f)a7.$4(e,d,(e+a)/2,(d+a0)/2)
d=a0
e=a
f=!0}}}a1=p+1
a3.a=a1}}}
A.iL.prototype={
$1(a){var s=this.b.a,r=(this.a.a+B.b.P(a,this.c))*2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
$S:6}
A.iM.prototype={
$1(a){var s=this.b.a,r=(this.a.a+B.b.P(a,this.c))*2+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
$S:6}
A.iK.prototype={
$1(a){var s=this.b.b,r=this.a.a+B.b.P(a,this.c)
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]!==0},
$S:18}
A.dI.prototype={}
A.iT.prototype={
aU(a){return this.a.getUint16(this.f+Math.min(a,this.r-1)*4,!1)},
dj(a){var s=this.r,r=this.a,q=this.f
return a<s?r.getInt16(q+a*4+2,!1):r.getInt16(q+s*4+(a-s)*2,!1)},
eq(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
if(a>=this.c)return null
s=this.ca(a,b,0)
r=-s.e[0]
q=s.a
p=q.length
o=p*2
n=new Float64Array(o)
for(m=s.b,l=m.length,k=0;k<p;++k){j=k*2
i=q[k]
if(!(j<o))return A.a(n,j)
n[j]=i+r;++j
if(!(k<l))return A.a(m,k)
i=m[k]
if(!(j<o))return A.a(n,j)
n[j]=i}q=A.b([],t.X)
for(p=s.c,o=p.length,h=0;h<p.length;p.length===o||(0,A.j)(p),++h)q.push(p[h]?1:0)
return new A.fJ(n,new Uint8Array(A.N(q)),new Uint16Array(A.N(s.d)))},
i4(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
if(a0>=a.c)return B.as
s=a.dG(a0)
r=s.a
if(s.b<=r)return B.as
if(a1.length===0){q=a.e+r
p=a.a
o=p.getInt16(q+2,!1)
n=p.getInt16(q+4,!1)
m=p.getInt16(q+6,!1)
l=p.getInt16(q+8,!1)
return new A.bx([a.dj(a0),Math.max(n,l),Math.abs(m-o),-Math.abs(l-n)])}k=a.eq(a0,a1)
if(k.c.length===0)return B.as
j=k.a
p=j.length
if(0>=p)return A.a(j,0)
i=j[0]
if(1>=p)return A.a(j,1)
h=j[1]
for(g=h,f=i,e=2;e<p;e+=2){d=j[e]
i=Math.min(i,d)
f=Math.max(f,d)
d=e+1
if(!(d<p))return A.a(j,d)
d=j[d]
h=Math.min(h,d)
g=Math.max(g,d)}c=B.c.L(i)
b=B.c.L(g)
return new A.bx([c,b,B.c.L(f-c),B.c.L(h-b)])},
iV(a,b){var s
if(a>=this.c)return 0
s=this.ca(a,b,0).e
return Math.max(0,B.c.M(s[2]-s[0]))},
dG(a){var s=this.a,r=this.d
if(this.b){r+=a*4
r=new A.e(s.getUint32(r,!1),s.getUint32(r+4,!1))
s=r}else{r+=a*2
r=new A.e(s.getUint16(r,!1)*2,s.getUint16(r+2,!1)*2)
s=r}return s},
ca(a,b,c){var s,r,q,p=this,o=p.dG(a),n=o.a,m=p.e+n,l=o.b<=n,k=l?0:p.a.getInt16(m+2,!1),j=k-p.dj(a),i=new Float64Array(8)
i[0]=j
i[2]=j+p.aU(a)
if(l){s=t.n
r=new A.dI(A.b([],s),A.b([],s),A.b([],t.c),A.b([],t.X),i)
p.cp(a,b,r,null)
return r}q=p.a.getInt16(m,!1)
return q>=0?p.hw(a,m,q,b,i):p.fi(a,m,b,i,c)},
hw(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.b([],t.X)
for(s=this.a,r=b+10,q=0;q<a0;++q)c.push(s.getUint16(r+q*2,!1))
p=c.length===0?0:B.a.gD(c)+1
o=r+a0*2
o+=2+s.getUint16(o,!1)
n=new Uint8Array(p)
for(q=0;q<p;){m=o+1
l=s.getUint8(o)
k=q+1
if(!(q>=0&&q<p))return A.a(n,q)
n[q]=l
if((l&8)!==0){o=m+1
j=s.getUint8(m)
q=k
for(;;){if(!(j>0&&q<p))break
k=q+1
if(!(q>=0&&q<p))return A.a(n,q)
n[q]=l;--j
q=k}}else{q=k
o=m}}r=t.i
i=A.ag(p,0,!1,r)
h=A.ag(p,0,!1,r)
for(g=0,q=0;q<p;++q){if(!(q<p))return A.a(n,q)
l=n[q]
if((l&2)!==0){m=o+1
f=s.getUint8(o)
g+=(l&16)!==0?f:-f
o=m}else if((l&16)===0){g+=s.getInt16(o,!1)
o+=2}B.a.m(i,q,g)}for(g=0,q=0;q<p;++q){if(!(q<p))return A.a(n,q)
l=n[q]
if((l&4)!==0){m=o+1
f=s.getUint8(o)
g+=(l&32)!==0?f:-f
o=m}else if((l&32)===0){g+=s.getInt16(o,!1)
o+=2}B.a.m(h,q,g)}s=A.b([],t.c)
for(e=0;e<p;++e)s.push((n[e]&1)!==0)
d=new A.dI(i,h,s,c,a2)
this.cp(a,a1,d,c)
return d},
fi(b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=A.b([],t.o5),b7=b9+10
for(s=this.a;;){r=s.getUint16(b7,!1)
q=s.getUint16(b7+2,!1)
b7+=4
p=(r&2)!==0
if((r&1)!==0){o=p?s.getInt16(b7,!1):s.getUint16(b7,!1)
n=b7+2
m=p?s.getInt16(n,!1):s.getUint16(n,!1)
b7+=4}else{o=p?s.getInt8(b7):s.getUint8(b7)
n=b7+1
m=p?s.getInt8(n):s.getUint8(n)
b7+=2}l=0
k=0
if((r&8)!==0){j=s.getInt16(b7,!1)/16384
b7+=2
i=j}else if((r&64)!==0){i=s.getInt16(b7,!1)/16384
j=s.getInt16(b7+2,!1)/16384
b7+=4}else if((r&128)!==0){i=s.getInt16(b7,!1)/16384
l=s.getInt16(b7+2,!1)/16384
k=s.getInt16(b7+4,!1)/16384
j=s.getInt16(b7+6,!1)/16384
b7+=8}else{i=1
j=1}B.a.j(b6,new A.eZ([i,o,m,l,k,j,r,q]))
if((r&32)===0)break}s=t.n
n=A.b([],s)
for(h=b6.length,g=0;g<b6.length;b6.length===h||(0,A.j)(b6),++g){f=b6[g].a
n.push((f[6]&2)!==0?f[1]:0)}h=A.b([],s)
for(f=b6.length,g=0;g<b6.length;b6.length===f||(0,A.j)(b6),++g){e=b6[g].a
h.push((e[6]&2)!==0?e[2]:0)}f=t.c
e=t.X
this.cp(b8,c0,new A.dI(n,h,A.b([],f),A.b([],e),c1),null)
d=A.b([],s)
s=A.b([],s)
f=A.b([],f)
e=A.b([],e)
c=new A.dI(d,s,f,e,c1)
if(c2>8)return c
for(b=A.pb(b6,0,t.aI),a=J.B(b.a),a0=b.b,b=new A.be(a,a0,A.q(b).i("be<1>")),a1=c2+1;b.l();){a2=b.c
a2=a2>=0?new A.e(a0+a2,a.gn()):A.au(A.an())
a3=a2.a
a2=a2.b.a
a4=this.ca(a2[7],c0,a1)
a5=d.length
for(a6=a4.a,a7=a4.b,a8=0;a8<a6.length;++a8){a9=a6[a8]
if(!(a8<a7.length))return A.a(a7,a8)
b0=a7[a8]
B.a.j(d,a2[0]*a9+a2[4]*b0)
B.a.j(s,a2[3]*a9+a2[5]*b0)}B.a.v(f,a4.c)
for(a6=a4.d,a7=a6.length,g=0;g<a6.length;a6.length===a7||(0,A.j)(a6),++g)B.a.j(e,a5+a6[g])
a6=a2[6]
if((a6&2)!==0){if(!(a3>=0&&a3<n.length))return A.a(n,a3)
b1=n[a3]
if(!(a3<h.length))return A.a(h,a3)
b2=h[a3]
if((a6&2048)!==0&&(a6&4096)===0){b3=a2[0]*b1+a2[4]*b2
b2=a2[3]*b1+a2[5]*b2
b1=b3}if((a6&4)!==0){b1=B.c.L(b1)
b2=B.c.L(b2)}}else{b4=a2[1]
b5=a5+a2[2]
if(b4>=a5||b5>=d.length){b1=0
b2=0}else{a6=d.length
if(!(b4>=0&&b4<a6))return A.a(d,b4)
a7=d[b4]
if(!(b5>=0&&b5<a6))return A.a(d,b5)
b1=a7-d[b5]
a7=s.length
if(!(b4<a7))return A.a(s,b4)
a6=s[b4]
if(!(b5<a7))return A.a(s,b5)
b2=a6-s[b5]}}for(a8=a5;a8<d.length;++a8){B.a.m(d,a8,d[a8]+b1)
if(!(a8<s.length))return A.a(s,a8)
B.a.m(s,a8,s[a8]+b2)}if((a2[6]&512)!==0)B.x.bQ(c1,0,a4.e)}return c},
cp(c6,c7,c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null
t.f8.a(c9)
s=c4.w
if(s==null||c7.length===0)return
r=c4.a
q=r.getUint16(s+4,!1)
if(q!==c7.length||c6>=r.getUint16(s+12,!1))return
p=(r.getUint16(s+14,!1)&1)!==0
o=s+20
n=p?r.getUint32(o+c6*4,!1):r.getUint16(o+c6*2,!1)*2
if((p?r.getUint32(o+c6*4+4,!1):r.getUint16(o+c6*2+2,!1)*2)<=n)return
m=s+r.getUint32(s+16,!1)+n
l=s+r.getUint32(s+8,!1)
k=c8.a
j=k.length
i=j+4
h=t.i
g=A.Y(k,h)
f=A.Y(c8.b,h)
e=r.getUint16(m,!1)
d=m+r.getUint16(m+2,!1)
if((e&32768)!==0){c=c4.dI(d)
b=c.a
d=c.b}else b=c5
a=m+4
for(k=e&4095,h=c9!=null,a0=t.y,a1=q*2,a2=q*4,a3=0;a3<k;++a3,d=b1){a4={}
a5=r.getUint16(a,!1)
a6=r.getUint16(a+2,!1)
a+=4
a4.a=null
if((a6&32768)!==0){a4.a=a
a+=a1}else a4.a=l+(a6&4095)*q*2
a4.b=a4.c=null
if((a6&16384)!==0){a4.c=a
a7=a4.b=a+a1
a8=a+a2
a9=a7
a7=a
a=a8}else{a9=c5
a7=a9}a7=a7==null?c5:new A.iU(a4,c4)
a9=a9==null?c5:new A.iV(a4,c4)
b0=A.tu(c7,new A.iW(a4,c4),a7,a9)
b1=d+a5
if(b0===0)continue
if((a6&8192)!==0){b2=c4.dI(d)
b3=b2.a
b4=b2.b}else{b3=b
b4=d}a7=b3==null
b5=a7?c5:b3.length
if(b5==null)b5=i
b6=c4.dH(b4,b5)
b7=b6.a
b8=c4.dH(b6.b,b5).a
if(a7){for(b9=0;b9<i;++b9){if(!(b9<b7.length))return A.a(b7,b9)
a7=b7[b9]
if(!(b9<b8.length))return A.a(b8,b9)
A.qA(c8,j,b9,a7*b0,b8[b9]*b0)}continue}c0=new Float64Array(i)
c1=new Float64Array(i)
c2=A.ag(i,!1,!1,a0)
for(c3=0;c3<b3.length;++c3){b9=b3[c3]
if(b9>=i)continue
if(!(b9>=0))return A.a(c0,b9)
a7=c0[b9]
if(!(c3<b7.length))return A.a(b7,c3)
a9=b7[c3]
if(!(b9<i))return A.a(c0,b9)
c0[b9]=a7+a9
a9=c1[b9]
if(!(c3<b8.length))return A.a(b8,c3)
a7=b8[c3]
if(!(b9<i))return A.a(c1,b9)
c1[b9]=a9+a7
B.a.m(c2,b9,!0)}if(h)A.uG(g,f,c9,c0,c1,c2)
for(b9=0;b9<i;++b9){a7=c0[b9]
if(a7!==0||c1[b9]!==0)A.qA(c8,j,b9,a7*b0,c1[b9]*b0)}}},
dI(a){var s,r,q,p,o,n=this.a,m=a+1,l=n.getUint8(a)
if(l===0)return new A.e(null,m)
if((l&128)!==0){a=m+1
l=((l&127)<<8|n.getUint8(m))>>>0}else a=m
s=A.b([],t.X)
for(r=0;s.length<l;){m=a+1
q=n.getUint8(a)
p=(q&128)!==0
o=(q&127)+1
a=m
for(;;){if(!(o>0&&s.length<l))break
r+=p?n.getUint16(a,!1):n.getUint8(a)
a+=p?2:1
B.a.j(s,r);--o}}return new A.e(s,a)},
dH(a,b){var s,r,q,p,o,n,m,l=A.b([],t.X)
for(s=this.a;l.length<b;){r=a+1
q=s.getUint8(a)
p=(q&63)+1
o=(q&64)!==0
n=(q&128)!==0
a=r
m=0
for(;;){if(!(m<p&&l.length<b))break
if(n)B.a.j(l,0)
else if(o){B.a.j(l,s.getInt16(a,!1))
a+=2}else{B.a.j(l,s.getInt8(a));++a}++m}}return new A.e(l,a)}}
A.iW.prototype={
$1(a){return this.b.a.getInt16(this.a.a+a*2,!1)/16384},
$S:6}
A.iU.prototype={
$1(a){var s=this.a.c
s.toString
return this.b.a.getInt16(s+a*2,!1)/16384},
$S:6}
A.iV.prototype={
$1(a){var s=this.a.b
s.toString
return this.b.a.getInt16(s+a*2,!1)/16384},
$S:6}
A.jU.prototype={
gaY(){return!0},
e_(a,b){var s,r=this
A:{if(1===a){s=r.hx(b)
break A}if(2===a){s=r.fJ(b)
break A}if(3===a){s=r.fo(b)
break A}if(4===a){s=r.fX(b)
break A}if(5===a){s=r.fY(b)
break A}if(6===a){s=r.fZ(b)
break A}if(7===a){s=r.bF(b,!1)
break A}if(8===a){s=r.bF(b,!0)
break A}s=!1
break A}return s},
aS(a,b,c,d){var s,r,q,p={}
p.a=c
s=new A.jW(p,this)
p=new A.jV(p,this,d)
if((b&1)!==0){r=a.cx
q=s.$0()
if(typeof q!=="number")return A.ac(q)
a.cx=r+q}if((b&2)!==0){r=a.cy
q=s.$0()
if(typeof q!=="number")return A.ac(q)
a.cy=r+q}if((b&4)!==0){r=a.ch
q=s.$0()
if(typeof q!=="number")return A.ac(q)
a.ch=r+q}if((b&8)!==0)s.$0()
if((b&16)!==0){s=a.cx
r=p.$0()
if(typeof r!=="number")return A.ac(r)
a.cx=s+r}if((b&32)!==0){s=a.cy
r=p.$0()
if(typeof r!=="number")return A.ac(r)
a.cy=s+r}if((b&64)!==0){s=a.ch
p=p.$0()
if(typeof p!=="number")return A.ac(p)
a.ch=s+p}},
c3(a,b){var s,r,q,p,o
if(b===0)return 0
s=a+b
r=this.a
q=r.a
p=q.a
if(p.getUint16(s+4,!1)!==32768)return 0
q=q.y
q===$&&A.h()
o=q==null?null:q.e
if(o==null)return 0
return B.c.M(o.ee(p.getUint16(s,!1),p.getUint16(s+2,!1),r.b))},
bu(a){var s=this.a.a.a,r=s.getInt16(a+2,!1),q=s.getInt16(a+4,!1)
if(s.getUint16(a,!1)===3){r+=this.c3(a,s.getUint16(a+6,!1))
q+=this.c3(a,s.getUint16(a+8,!1))}return new A.e(r,q)},
d9(a){var s=this.a.a.a,r=s.getUint16(a+2,!1),q=this.c,p=this.w
if(!(p>=0&&p<q.length))return A.a(q,p)
return A.aI(s,a+r,q[p].b)},
hx(a){var s,r,q,p=this,o=p.d9(a)
if(o<0)return!1
s=p.a.a.a
r=s.getUint16(a+4,!1)
switch(s.getUint16(a,!1)){case 1:s=p.c
q=p.w
if(!(q>=0&&q<s.length))return A.a(s,q)
p.aS(s[q],r,a+6,a)
break
case 2:if(o>=s.getUint16(a+6,!1))return!1
s=p.c
q=p.w
if(!(q>=0&&q<s.length))return A.a(s,q)
p.aS(s[q],r,a+8+o*A.pl(r),a)
break
default:return!1}++p.w
return!0},
fJ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.d9(a5)
if(a4<0)return!1
s=a3.cX(a3.w,1)
if(s==null)return!1
r=a3.a.a.a
q=r.getUint16(a5+4,!1)
p=r.getUint16(a5+6,!1)
o=A.pl(q)
n=A.pl(p)
m=a3.c
l=a3.w
k=m.length
if(!(l>=0&&l<k))return A.a(m,l)
j=m[l]
if(s>>>0!==s||s>=k)return A.a(m,s)
i=m[s]
switch(r.getUint16(a5,!1)){case 1:if(a4>=r.getUint16(a5+8,!1))return!1
h=a5+r.getUint16(a5+10+a4*2,!1)
g=2+o+n
f=r.getUint16(h,!1)-1
m=h+2
d=0
for(;;){if(!(d<=f)){e=-1
break}c=B.b.I(d+f,1)
e=m+c*g
b=r.getUint16(e,!1)
l=i.b
if(l<b)f=c-1
else if(l>b)d=c+1
else break}if(e<0)return!1
r=e+2
a3.aS(j,q,r,h)
a3.aS(i,p,r+o,h)
break
case 2:a=A.c7(r,a5+r.getUint16(a5+8,!1),j.b)
a0=A.c7(r,a5+r.getUint16(a5+10,!1),i.b)
a1=r.getUint16(a5+12,!1)
a2=r.getUint16(a5+14,!1)
if(a>=a1||a0>=a2)return!1
g=a5+16+(a*a2+a0)*(o+n)
a3.aS(j,q,g,a5)
a3.aS(i,p,g+o,a5)
break
default:return!1}a3.w=p!==0?s+1:s
return!0},
fo(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.a.a.a,a=a2+b.getUint16(a2+2,!1),a0=c.c,a1=c.w
if(!(a1>=0&&a1<a0.length))return A.a(a0,a1)
s=a0[a1]
r=A.aI(b,a,s.b)
if(r<0||r>=b.getUint16(a2+4,!1))return!1
a1=a2+6
q=b.getUint16(a1+r*4,!1)
if(q===0)return!1
p=c.cX(c.w,-1)
if(p==null)return!1
if(p>>>0!==p||p>=a0.length)return A.a(a0,p)
o=a0[p]
n=A.aI(b,a,o.b)
if(n<0||n>=b.getUint16(a2+4,!1))return!1
m=b.getUint16(a1+n*4+2,!1)
if(m===0)return!1
l=c.bu(a2+m)
k=l.a
j=c.bu(a2+q)
i=j.a
if(c.y){b=B.c.L(k)
a1=o.cx
h=b+a1
o.ch-=h
o.cx=a1-h
s.ch=B.c.L(i)+s.cx}else{o.ch=B.c.L(k)+o.cx
b=B.c.L(i)
a1=s.cx
h=b+a1
s.ch-=h
s.cx=a1-h}g=c.w
f=j.b-l.b
b=c.d
b===$&&A.h()
if((b.b&1)===0){f=-f
e=g
g=p}else e=p
c.d4(e,g)
b=a0.length
if(!(e>=0&&e<b))return A.a(a0,e)
a1=a0[e]
a1.dx=2
d=g-e
a1.db=d
a1.cy=f
if(!(g>=0&&g<b))return A.a(a0,g)
b=a0[g]
if(b.db===-d)b.cy=b.db=0;++c.w
return!0},
d4(a,b){var s,r,q,p=this.c
if(!(a>=0&&a<p.length))return A.a(p,a)
s=p[a]
r=s.db
if(r===0||(s.dx&2)===0)return
s.db=0
q=a+r
if(q===b)return
this.d4(q,b)
if(!(q>=0&&q<p.length))return A.a(p,q)
p=p[q]
p.cy=-s.cy
p.db=-r
p.dx=s.dx},
d3(a,b){var s,r,q,p,o,n=this
for(s=n.w-1,r=n.c,q=n.a.a.a;s>=0;--s){if(!(s<r.length))return A.a(r,s)
p=r[s]
if(n.cG(p,8))continue
if((p.c&n.e)>>>0===0)continue
if(p.Q&&!p.f)continue
o=!1
if(b)if(!n.fD(s)){a.toString
o=A.aI(q,a,p.b)<0}if(o)continue
return s}return null},
f3(){return this.d3(null,!1)},
fD(a){var s,r,q,p=this.c,o=p.length
if(!(a>=0&&a<o))return A.a(p,a)
s=p[a]
if(s.w)r=(s.z>0?0:s.y)===0||a===0
else r=!0
if(r)return!0
r=a-1
if(!(r>=0&&r<o))return A.a(p,r)
q=p[r]
p=!0
if(q.d!==3)if(q.w)if(s.x===q.x){p=s.z>0?0:s.y
p=p!==(q.z>0?0:q.y)+1}return p},
bV(a,b,c,d){var s,r,q,p,o=this
if(c==null)return!1
s=o.bu(a+o.a.a.a.getUint16(a+2+b*4+2,!1))
r=o.bu(c)
q=o.c
p=o.w
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
p.cx=B.c.L(r.a-s.a)
p.cy=B.c.L(r.b-s.b)
p.dx=1
q=o.w
p.db=d-q
o.w=q+1
return!0},
bT(a,b,c,d,e){var s,r,q=this.a.a.a
if(b>=q.getUint16(a,!1))return null
s=q.getUint16(c+2+d*4,!1)
if(s>=e)return null
r=q.getUint16(a+2+(b*e+s)*2,!1)
return r===0?null:a+r},
fX(a){var s,r,q,p,o,n,m=this,l=m.a.a.a,k=l.getUint16(a+2,!1),j=m.c,i=m.w
if(!(i>=0&&i<j.length))return A.a(j,i)
s=A.aI(l,a+k,j[i].b)
if(s<0)return!1
r=a+l.getUint16(a+4,!1)
q=m.d3(r,!0)
if(q==null)return!1
if(q>>>0!==q||q>=j.length)return A.a(j,q)
p=A.aI(l,r,j[q].b)
if(p<0)return!1
o=l.getUint16(a+6,!1)
n=a+l.getUint16(a+8,!1)
return m.bV(n,s,m.bT(a+l.getUint16(a+10,!1),p,n,s,o),q)},
fY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c,e=g.w
if(!(e>=0&&e<f.length))return A.a(f,e)
s=f[e]
e=g.a.a.a
r=A.aI(e,a+e.getUint16(a+2,!1),s.b)
if(r<0)return!1
q=g.f3()
if(q==null)return!1
p=e.getUint16(a+4,!1)
if(q>>>0!==q||q>=f.length)return A.a(f,q)
o=A.aI(e,a+p,f[q].b)
if(o<0)return!1
n=e.getUint16(a+6,!1)
m=a+e.getUint16(a+8,!1)
l=a+e.getUint16(a+10,!1)
if(o>=e.getUint16(l,!1))return!1
k=l+e.getUint16(l+2+o*2,!1)
j=e.getUint16(k,!1)
if(j===0)return!1
if(q>>>0!==q||q>=f.length)return A.a(f,q)
i=f[q].x
f=!1
if(i!==0)if(i===s.x)f=(s.z>0?0:s.y)>0
if(f){f=s.z>0
if((f?0:s.y)<j)f=f?0:s.y
else f=j
h=f-1}else h=j-1
return g.bV(m,r,g.bT(k,h,m,r,n),q)},
fZ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.c,c=e.w
if(!(c>=0&&c<d.length))return A.a(d,c)
s=d[c]
c=e.a.a.a
r=A.aI(c,a+c.getUint16(a+2,!1),s.b)
if(r<0)return!1
q=e.w
p=e.d
p===$&&A.h()
o=e.eN(q,-1,p.b&4294967281)
if(o!=null){if(o>>>0!==o||o>=d.length)return A.a(d,o)
q=d[o].d!==3}else q=!0
if(q)return!1
if(o>>>0!==o||o>=d.length)return A.a(d,o)
n=d[o]
m=s.x
l=n.x
k=s.z>0?0:s.y
j=n.z>0?0:n.y
if(m===l)i=m===0||k===j
else if(!(m>0&&k===0)){d=l>0&&j===0
i=d}else i=!0
if(!i)return!1
h=A.aI(c,a+c.getUint16(a+4,!1),n.b)
if(h<0)return!1
g=c.getUint16(a+6,!1)
f=a+c.getUint16(a+8,!1)
return e.bV(f,r,e.bT(a+c.getUint16(a+10,!1),h,f,r,g),o)}}
A.jW.prototype={
$0(){var s=this.a,r=this.b.a.a.a.getInt16(s.a,!1)
s.a+=2
return r},
$S:7}
A.jV.prototype={
$0(){var s=this.b,r=this.a,q=s.c3(this.c,s.a.a.a.getUint16(r.a,!1))
r.a+=2
return q},
$S:7}
A.kj.prototype={
gaY(){return!1},
e_(a,b){var s,r=this
A:{if(1===a){s=r.fK(b)
break A}if(2===a){s=r.h0(b)
break A}if(3===a){s=r.f1(b)
break A}if(4===a){s=r.fR(b)
break A}if(5===a){s=r.bF(b,!1)
break A}if(6===a){s=r.bF(b,!0)
break A}if(8===a){s=r.ho(b)
break A}s=!1
break A}return s},
bz(a){var s=this.a.a.a,r=s.getUint16(a+2,!1),q=this.c,p=this.w
if(!(p>=0&&p<q.length))return A.a(q,p)
return A.aI(s,a+r,q[p].b)},
cg(a,b,c,d,e){var s
a.b=b
a.f=!0
if(e){a.r=!0
a.w=!1}if(c)a.w=!0
s=this.a.a.y
s===$&&A.h()
if(s!=null&&s.b!=null){a.d=s.eG(b)
a.e=s.iv(b)}else if(d!==0)a.d=d},
bb(a,b){return this.cg(a,b,!1,0,!1)},
hk(a,b,c,d){return this.cg(a,b,!1,c,d)},
hj(a,b,c,d){return this.cg(a,b,c,d,!1)},
fK(a){var s,r,q,p=this,o=p.bz(a)
if(o<0)return!1
s=p.c
r=p.w
if(!(r>=0&&r<s.length))return A.a(s,r)
q=s[r]
s=p.a.a.a
switch(s.getUint16(a,!1)){case 1:p.bb(q,q.b+s.getInt16(a+4,!1)&65535)
break
case 2:if(o>=s.getUint16(a+4,!1))return!1
p.bb(q,s.getUint16(a+6+o*2,!1))
break
default:return!1}++p.w
return!0},
h0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.bz(a)
if(f<0||f>=g.a.a.a.getUint16(a+4,!1))return!1
s=g.a.a.a
r=a+s.getUint16(a+6+f*2,!1)
q=s.getUint16(r,!1)
p=g.c
o=g.w
if(!(o>=0&&o<p.length))return A.a(p,o)
n=p[o]
if(q===1){g.bb(n,s.getUint16(r+2,!1));++g.w
return!0}if(q===0){B.a.bM(p,o)
return!0}m=n.d===2?1:0
o=n.x===0
l=A.b([],t.mX)
for(k=r+2,j=n.a,i=0;i<q;++i){h=new A.aW(j,n.b)
h.c=n.c
h.d=n.d
h.e=n.e
h.f=n.f
h.r=n.r
h.w=n.w
h.x=n.x
h.y=n.y
h.z=n.z
h.Q=n.Q
h.as=n.as
h.at=n.at
h.ax=n.ax
h.ay=n.ay
if(o){h.x=0
h.y=i
h.z=0}g.hj(h,s.getUint16(k+i*2,!1),!0,m)
B.a.j(l,h)}s=g.w
B.a.iK(p,s,s+1,l)
g.w+=q
return!0},
f1(a){var s,r,q,p,o=this,n=o.bz(a)
if(n<0||n>=o.a.a.a.getUint16(a+4,!1))return!1
s=o.a.a.a
r=a+s.getUint16(a+6+n*2,!1)
if(s.getUint16(r,!1)===0)return!1
q=o.c
p=o.w
if(!(p>=0&&p<q.length))return A.a(q,p)
o.bb(q[p],s.getUint16(r+2,!1));++o.w
return!0},
fR(a){var s,r,q,p,o,n,m,l=this,k=l.bz(a)
if(k<0||k>=l.a.a.a.getUint16(a+4,!1))return!1
s=l.a.a.a
r=a+s.getUint16(a+6+k*2,!1)
for(q=r+2,p=0;p<s.getUint16(r,!1);++p){o=r+s.getUint16(q+p*2,!1)
n=s.getUint16(o+2,!1)
if(n===0)continue
m=l.cJ(n,new A.kl(l,o))
if(m==null)continue
l.fQ(s.getUint16(o,!1),m.a,m.b)
return!0}return!1},
fQ(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
t.L.a(a2)
s=a0.c
r=B.a.gt(a2)
if(!(r>=0&&r<s.length))return A.a(s,r)
q=s[r]
r=q.d
p=r===1
o=r===3
for(r=A.aY(a2,1,null,A.F(a2).c),n=r.$ti,r=new A.a8(r,r.gk(0),n.i("a8<X.E>")),n=n.i("X.E");r.l();){m=r.d
if(m==null)m=n.a(m)
if(m>>>0!==m||m>=s.length)return A.a(s,m)
if(s[m].d!==3){p=!1
o=!1
break}}l=!p&&!o
k=l?a0.y++:0
j=q.x
i=q.gcw()
if(l){q.x=k
q.y=0
q.z=a3
if(q.at)q.at=!1}a0.hk(q,a1,l?2:0,!0)
h=A.bh(t.S)
for(r=!l,g=i,f=1;f<a2.length;++f){for(e=a2[f-1]+1,n=g-i;m=a2[f],e<m;++e){if(r)continue
if(!(e>=0&&e<s.length))return A.a(s,e)
d=s[e]
c=d.z>0?0:d.y
if(c===0)c=i
d.x=k
d.y=n+(c<i?c:i)
d.z=0}if(!(m>=0&&m<s.length))return A.a(s,m)
b=s[m]
j=b.x
i=b.z
i=i>0&&b.d===2?i:1
g+=i
h.j(0,m)}if(!o&&j!==0)for(e=B.a.gD(a2)+1,r=g-i;n=s.length,e<n;++e){if(!(e>=0))return A.a(s,e)
b=s[e]
if(b.x===j)n=(b.z>0?0:b.y)===0
else n=!0
if(n)break
b.x=k
n=b.z>0?0:b.y
b.y=r+(n<i?n:i)
b.z=0}r=A.Y(h,h.$ti.c)
B.a.aF(r,new A.kk())
n=r.length
a=0
for(;a<r.length;r.length===n||(0,A.j)(r),++a)B.a.bM(s,r[a])
a0.w=B.a.gD(a2)+1-h.a},
ho(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c,e=g.w
if(!(e>=0&&e<f.length))return A.a(f,e)
s=f[e]
e=g.a.a.a
r=A.aI(e,a+e.getUint16(a+2,!1),s.b)
if(r<0)return!1
q=e.getUint16(a+4,!1)
p=a+6
f=p+q*2
o=e.getUint16(f,!1)
n=f+2
m=n+o*2
if(r>=e.getUint16(m,!1))return!1
l=new A.ko(g,a)
k=g.w
for(j=0;j<q;++j,k=i){i=g.br(k,-1,!0,new A.km(l,p,j))
if(i==null)return!1}k=g.w
for(j=0;j<o;++j,k=h){h=g.br(k,1,!0,new A.kn(l,n,j))
if(h==null)return!1}g.bb(s,e.getUint16(m+2+r*2,!1))
return!0}}
A.kl.prototype={
$2(a,b){return a.b===this.a.a.a.a.getUint16(this.b+4+(b-1)*2,!1)},
$S:4}
A.kk.prototype={
$2(a,b){A.w(a)
return A.w(b)-a},
$S:32}
A.ko.prototype={
$2(a,b){var s=this.a.a.a.a
return A.aI(s,this.b+s.getUint16(b,!1),a.b)>=0},
$S:4}
A.km.prototype={
$1(a){return this.a.$2(a,this.b+this.c*2)},
$S:10}
A.kn.prototype={
$1(a){return this.a.$2(a,this.b+this.c*2)},
$S:10}
A.jf.prototype={
hL(a,b,c){var s,r,q,p,o,n=(b<<16|c)>>>0,m=this.a,l=m.getUint16(a,!1)-1
for(s=a+8,r=0;r<=l;){q=B.b.I(r+l,1)
p=s+q*6
o=m.getUint32(p,!1)
if(n<o)l=q-1
else if(n>o)r=q+1
else return m.getInt16(p+4,!1)}return 0},
hS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.hy.a(a)
if(c){s=A.F(a).i("aN<1>")
r=A.Y(new A.aN(a,s),s.i("X.E"))}else r=a
for(s=this.b,q=s.length,p=0;p<s.length;s.length===q||(0,A.j)(s),++p){o=s[p]
n=o.a
m=o.b
for(l=0;o=r.length,l<o;){if(!(l>=0))return A.a(r,l)
k=r[l]
if((k.c&b)===0){++l
continue}j=l+1
for(;;){if(!(j<o&&r[j].d===3))break;++j}if(j>=o)break
i=this.hL(n,k.b,r[j].b)
if(i!==0){o=r.length
if(m){if(!(j<o))return A.a(r,j)
r[j].cy=i}else{h=B.b.I(i,1)
g=i-h
if(!(l<o))return A.a(r,l)
r[l].ch+=h
if(!(j<o))return A.a(r,j)
o=r[j]
o.ch+=g
o.cx+=g}}l=j}}}}
A.iE.prototype={
eG(a){var s=this.b
if(s==null)s=0
else s=A.c7(this.a,s,a)
return s},
iv(a){var s=this.c
if(s==null)s=0
else s=A.c7(this.a,s,a)
return s},
ii(a,b){var s,r=this.d
if(r==null||a>=this.a.getUint16(r+2,!1))return!1
s=this.a
return A.aI(s,r+s.getUint32(r+4+a*4,!1),b)>=0}}
A.dx.prototype={}
A.jd.prototype={
ip(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
t.bF.a(a)
s=this.a
r=this.d
q=s.getUint16(r,!1)
for(p=a.length,o=t.X,n=r+2,m=0;m<a.length;a.length===p||(0,A.j)(a),++m){l=a[m]
for(k=0;k<q;++k){j=n+k*6
if(A.bu(A.b([s.getUint8(j),s.getUint8(j+1),s.getUint8(j+2),s.getUint8(j+3)],o),0,null)!==l)continue
i=r+s.getUint16(j+4,!1)
h=s.getUint16(i,!1)
if(h===0)continue
g=i+h
f=s.getUint16(g+2,!1)
r=f===65535?null:f
p=A.b([],o)
for(o=g+4,n=g+6,e=0;e<s.getUint16(o,!1);++e)p.push(s.getUint16(n+e*2,!1))
return new A.eX(p,r,l)}}return null},
eg(a){return A.p9(this.a,this.e+2+a*6)},
ie(a){var s,r,q,p,o,n
for(s=this.a,r=this.e,q=r+2,p=t.X,o=0;o<s.getUint16(r,!1);++o){n=q+o*6
if(A.bu(A.b([s.getUint8(n),s.getUint8(n+1),s.getUint8(n+2),s.getUint8(n+3)],p),0,null)===a)return!0}return!1},
i5(a,b){var s,r,q,p=this.e,o=this.a,n=p+o.getUint16(p+2+a*6+4,!1),m=this.hE(a,b)
if(m!=null)n=m
p=A.b([],t.X)
for(s=n+2,r=n+4,q=0;q<o.getUint16(s,!1);++q)p.push(o.getUint16(r+q*2,!1))
return p},
hE(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.r
if(c==null||b.length===0)return null
for(s=this.a,r=c+4,q=b.length,p=c+8,o=0;o<s.getUint32(r,!1);++o){n=p+o*8
m=c+s.getUint32(n,!1)
k=m+2
j=0
for(;;){l=!1
if(!(j<s.getUint16(m,!1))){l=!0
break}i=m+s.getUint32(k+j*4,!1)
if(s.getUint16(i,!1)!==1)break
h=s.getUint16(i+2,!1)
g=h<q?b[h]:0
if(g<s.getInt16(i+4,!1)/16384||g>s.getInt16(i+6,!1)/16384)break;++j}if(!l)continue
f=c+s.getUint32(n+4,!1)
for(r=f+4,q=f+6,e=0;e<s.getUint16(r,!1);++e){d=q+e*6
if(s.getUint16(d,!1)===a)return f+s.getUint32(d+2,!1)}return null}return null},
eo(a){var s=this.w,r=s.h(0,a)
if(r==null){r=new A.je(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s}}
A.je.prototype={
$0(){var s,r,q,p=this.a,o=p.f,n=p.a,m=o+n.getUint16(o+2+this.b*2,!1),l=n.getUint16(m,!1),k=n.getUint16(m+2,!1),j=n.getUint16(m+4,!1),i=A.b([],t.X)
for(p=l===p.c,o=m+6,s=l,r=0;r<j;++r){q=m+n.getUint16(o+r*2,!1)
if(p){s=n.getUint16(q+2,!1)
q+=n.getUint32(q+4,!1)}B.a.j(i,q)}return new A.dx(s,k,(k&16)!==0?n.getUint16(o+j*2,!1):0,i)},
$S:75}
A.fH.prototype={}
A.ii.prototype={
ix(a){var s,r,q,p,o,n,m,l,k,j,i
t.eM.a(a)
s=this.a
r=s.length
q=new Float64Array(r)
for(p=this.b,o=0;o<s.length;++o){n=s[o]
m=a.h(0,n.a)
if(m==null)m=n.c
l=n.b
k=n.d
j=B.c.G(m,l,k)
m=n.c
if(j<m)i=(j-m)/(m-l)
else i=j>m?(j-m)/(k-m):0
i=B.c.M(i*16384)/16384
if(o<p.length)i=B.c.M(A.u7(p[o],i)*16384)/16384
if(!(o<r))return A.a(q,o)
q[o]=i}return q}}
A.fS.prototype={
ghg(){var s,r,q=this,p=q.c
if(p===$){s=q.b
r=q.a.getUint32(s+2,!1)
q.c!==$&&A.tx()
p=q.c=s+r}return p},
ee(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
if(a1.length===0||a>=b.a.getUint16(b.b+6,!1))return 0
s=b.b
r=b.a
q=s+r.getUint32(s+8+a*4,!1)
if(a0>=r.getUint16(q,!1))return 0
p=r.getUint16(q+2,!1)
o=(p&32768)!==0
n=p&32767
m=r.getUint16(q+4,!1)
s=m-n
l=o?n*4+s*2:n*2+s
s=q+6
k=s+m*2+a0*l
for(j=0,i=0;i<m;++i){if(i<n){h=o?r.getInt32(k,!1):r.getInt16(k,!1)
k+=o?4:2}else{h=o?r.getInt16(k,!1):r.getInt8(k)
k+=o?2:1}if(h===0)continue
g=r.getUint16(s+i*2,!1)
f=b.ghg()
e=b.d
if(e===$){d=r.getUint16(f,!1)
b.d!==$&&A.tx()
b.d=d
e=d}c=f+4+g*e*6
j+=h*A.tu(a1,new A.j3(b,c),new A.j4(b,c),new A.j5(b,c))}return j}}
A.j3.prototype={
$1(a){return this.a.a.getInt16(this.b+a*6+2,!1)/16384},
$S:6}
A.j4.prototype={
$1(a){return this.a.a.getInt16(this.b+a*6,!1)/16384},
$S:6}
A.j5.prototype={
$1(a){return this.a.a.getInt16(this.b+a*6+4,!1)/16384},
$S:6}
A.ip.prototype={
h(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
A.w(b)
s=this.a
r=this.b
q=s.getUint8(r)
p=s.getUint8(r+1)
o=q===0
n=r+2
m=o?s.getUint16(n,!1):s.getUint32(n,!1)
o=o?4:6
if(m===0)return new A.e(0,b)
l=Math.min(b,m-1)
k=(B.b.I(p,4)&3)+1
for(r=r+o+l*k,j=0,i=0;i<k;++i)j=(j<<8|s.getUint8(r+i))>>>0
h=(p&15)+1
return new A.e(B.b.bE(j,h),(j&B.b.aw(1,h)-1)>>>0)}}
A.ol.prototype={
$1(a){var s,r
for(s=a+1,r=this.a;s<r.length;++s)if(A.pL(r[s])!==1)return s
return null},
$S:76}
A.o9.prototype={
$2(a,b){var s=this.b,r=this.a
r.b=a*s+b*this.c
r.a=-b*s},
$S:15}
A.o8.prototype={
$2(a,b){var s=this,r=s.b,q=a*r+b*s.c,p=-b*r
r=s.a
s.d.ai(r.b,r.a,q,p)
r.b=q
r.a=p},
$S:15}
A.oa.prototype={
$4(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b,f=h.c,e=a*g+a0*f,d=-a0*g,c=a1*g+a2*f,b=-a2*g
g=h.a
f=g.b-2*e+c
s=g.a-2*d+b
r=Math.max(1,Math.min(32,B.c.ae(Math.sqrt(Math.sqrt(f*f+s*s)*2))))
q=g.b
p=g.a
for(f=h.d,o=1;o<=r;++o,p=i,q=j){n=o/r
m=1-n
s=m*m
l=2*m*n
k=n*n
j=s*g.b+l*e+k*c
i=s*g.a+l*d+k*b
f.ai(q,p,j,i)}g.b=c
g.a=b},
$S:77}
A.iI.prototype={
iy(a){var s,r,q
t.bF.a(a)
s=B.a.ab(a,"\x01")
r=this.e
q=r.h(0,s)
if(q==null){q=new A.iJ(this,a).$0()
r.m(0,s,q)
r=q}else r=q
return r},
gk(a){return this.c.length},
ej(a,b){var s=A.qy(b),r=this.f,q=a*1000+s,p=r.h(0,q)
if(p==null){p=this.c
if(!(a>=0&&a<p.length))return A.a(p,a)
p=p[a].iY(A.ji(["wght",s],t.N,t.i))
r.m(0,q,p)
r=p}else r=p
return r}}
A.iJ.prototype={
$0(){var s,r,q,p,o,n,m,l=A.b([],t.X)
for(s=this.b,r=s.length,q=this.a,p=q.c,q=q.d,o=0;o<s.length;s.length===r||(0,A.j)(s),++o){n=A.qx(s[o])
for(m=0;m<p.length;++m){if(!(m<q.length))return A.a(q,m)
if(q[m]===n&&!B.a.u(l,m))B.a.j(l,m)}}for(m=0;m<p.length;++m)if(!B.a.u(l,m))B.a.j(l,m)
return l},
$S:78}
A.k8.prototype={}
A.m1.prototype={
$2(a,b){var s,r,q,p,o,n,m=t.X,l=A.b([],m),k=A.b([],m)
for(m=this.c,s=this.a,r=s.c,q=this.b,p=r.length,o=a;o<b;++o){if(o>a){B.a.j(l,32)
if(!(o<q.length))return A.a(q,o)
n=q[o]-1
if(!(n>=0&&n<p))return A.a(r,n)
B.a.j(k,r[n])}if(!(o<m.length))return A.a(m,o)
B.a.v(l,m[o])
if(!(o<q.length))return A.a(q,o)
n=q[o]
if(!(o<m.length))return A.a(m,o)
B.a.v(k,new Uint8Array(r.subarray(n,A.bm(n,n+m[o].length,p))))}return new A.dK(l,s.b,k)},
$S:79}
A.m0.prototype={
$2(a,b){return A.cz(a)+A.cz(b)},
$S:80}
A.oo.prototype={
$0(){var s=this,r=s.a,q=A.qe(r.a),p=r.a,o=p.length===0?0:B.a.gt(q.b),n=new A.dK(p,o,q.a)
if(!s.c){p=s.d
p=p==1/0||p==-1/0}else p=!0
p=p?A.b([n],t.q):A.wn(s.e,n,s.f,s.r,s.d,s.w)
B.a.v(s.b,p)
r.a=A.b([],t.X)},
$S:0}
A.ml.prototype={
$2(a,b){return Math.max(A.cz(a),t.hT.a(b).b)},
$S:81}
A.aM.prototype={}
A.eV.prototype={
A(){var s,r,q,p,o,n,m
for(s=this.a,r=s.length,q=0,p=1,o=0;o<10;++o){n=this.b++
if(!(n<r))return A.a(s,n)
m=s[n]
q+=(m&127)*p
if(m<128)return q
p*=128}throw A.f(B.a1)},
ac(a){var s=this.A(),r=this.b
if(s>this.c-r)throw A.f(B.aE)
return s},
ep(){var s=this,r=s.ac(0),q=s.b,p=q+r
s.b=p
return new A.eV(s.a,q,p)},
T(a,b){var s,r=this
switch(b){case 0:r.A()
break
case 1:r.b+=8
break
case 2:s=r.ac(0)
r.b+=s
break
case 5:r.b+=4
break
default:throw A.f(A.dp("glyph pbf: wire type "+b,null,null))}}}
A.iN.prototype={
cC(a){var s=J.u3(t.bF.a(a),",")
return this.w.bk(s,new A.iO(this,s))},
iE(a){var s,r,q,p
for(s=a.ch,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q].y
if(p.length!==0)this.cK(this.cC(p),"a")}},
cK(a,b){var s,r,q,p,o,n,m
for(s=new A.cU(b),r=this.y,q=this.z,p=a<<16,o=!0;s.l();){n=B.b.I(s.d,8)
m=(p|n)>>>0
if(q.u(0,m))continue
if(r.j(0,m))this.bx(a,n,m)
o=!1}return o},
bx(a,b,a0){var s=0,r=A.a5(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h,g,f,e,d,c
var $async$bx=A.a6(function(a1,a2){if(a1===1){o.push(a2)
s=p}for(;;)switch(s){case 0:e=n.r
d=a-512
if(!(d>=0&&d<e.length)){q=A.a(e,d)
s=1
break}d=A.wa(2,e[d],B.R,!1)
e=A.pZ(n.b,"{fontstack}",d)
d=b*256
m=A.pZ(e,"{range}",""+d+"-"+(d+255))
l=B.cc
p=4
s=7
return A.C(n.a.$1(m),$async$bx)
case 7:k=a2
if(k!=null)l=A.uF(k)
p=2
s=6
break
case 4:p=3
c=o.pop()
j=A.aD(c)
s=6
break
case 3:s=2
break
case 6:for(e=l,d=e.length,h=n.x,g=0;g<e.length;e.length===d||(0,A.j)(e),++g){f=e[g]
h.iF(a,f.a,f)}n.z.j(0,a0)
n.e.$2(a,l)
case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$bx,r)}}
A.iO.prototype={
$0(){var s=this.a.r
B.a.j(s,this.b)
return 512+s.length-1},
$S:7}
A.fK.prototype={}
A.bv.prototype={}
A.iP.prototype={
i1(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.L.a(a7)
s=this.d.bk(a6,new A.iS())
r=A.b([],t.eu)
q=a6.a[1]>0
for(p=J.B(a7);p.l();){o=p.gn()
if(s.J(o))n=s.h(0,o)
else{n=this.hJ(a6,o)
s.m(0,o,n)}if(n!=null){m=n.a
m=(q?m*2+1:m)<=1024}else m=!1
if(m)B.a.j(r,new A.e(o,n))}l=A.b([],t.B)
for(p=r.length,k=0,j=0,i=0,h=0;o=r.length,h<o;r.length===p||(0,A.j)(r),++h){n=r[h].b
g=n.a
if(q)g=g*2+1
if(k+g>1024){j+=i+1
k=0
i=0}B.a.j(l,new A.e(k,j))
k+=g+1
i=Math.max(i,n.b)}f=Math.max(1,j+i+1)
e=new Uint8Array(1024*f*4)
d=new Float64Array(o*8)
for(p=A.pb(r,0,t.fY),o=J.B(p.a),m=p.b,p=new A.be(o,m,A.q(p).i("be<1>")),c=t.n;p.l();){b=p.c
b=b>=0?new A.e(m+b,o.gn()):A.au(A.an())
a=b.a
a0=b.b
n=a0.b
if(!(a>=0&&a<l.length))return A.a(l,a)
a1=l[a]
a2=a1.a
a3=a1.b
A.qz(e,1024,a2,a3,n,n.c)
a4=n.d
b=a4==null
if(!b)A.qz(e,1024,a2+n.a+1,a3,n,a4)
a5=n.a
b=b?-1:a2+a5+1
B.x.bQ(d,a*8,A.b([a0.a,a2,a3,a5,n.b,b,n.e,n.f],c))}return new A.fK(1024,f,e,d)},
hd(c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2=c6.a,c3=c2[3],c4=(c3&7)/8,c5=B.b.I(c3,3)/8
c3=this.b.h(0,c7)
s=c3==null?c1:c3.h(0,c8)
if(s==null||s.c===0)return c1
r=s.c+6
q=s.d+6
if(s.b.length<r*q)return c1
c3=c2[4]
p=(c3>0?c3/16:Math.pow(2,c2[5]/4))/24
o=(s.e-3)*p
n=(-s.f-3)*p
m=Math.floor(c4+o)-c4
l=Math.floor(c5+n)-c5
k=B.c.ae(r*p)+2
j=B.c.ae(q*p)+2
i=0.105/p
h=(c2[0]/4*1.19/8+0.105)/p
c2=c2[1]
g=(6-c2/4/p)/8
c3=k*j
f=new Uint8Array(c3)
if(c2>0)e=new Uint8Array(c3)
else e=c1
d=new A.iR()
c=new A.iQ(r,q,s)
for(c2=e!=null,b=0.75-i,a=0.75+i,a0=0.75+2*h,a1=g-h,a2=g+h,a3=0;a3<j;++a3){a4=(l+a3+0.5-n)/p-0.5
a5=B.c.U(a4)
a6=a4-a5
for(a7=1-a6,a8=a5+1,a9=a3*k,b0=0;b0<k;++b0){b1=(m+b0+0.5-o)/p-0.5
b2=B.c.U(b1)
b3=b1-b2
b4=c.$2(b2,a5)
b5=1-b3
if(typeof b4!=="number")return b4.ag()
b6=b2+1
b7=c.$2(b6,a5)
if(typeof b7!=="number")return b7.ag()
b8=c.$2(b2,a8)
if(typeof b8!=="number")return b8.ag()
b6=c.$2(b6,a8)
if(typeof b6!=="number")return b6.ag()
b9=(b4*b5+b7*b3)*a7+(b8*b5+b6*b3)*a6
b6=a9+b0
b5=d.$3(b,a,b9)
if(typeof b5!=="number")return b5.ag()
b5=B.c.M(b5*255)
if(!(b6>=0&&b6<c3))return A.a(f,b6)
f[b6]=b5
if(c2){c0=d.$3(0.75,a0,b9)
b4=B.c.M(Math.min(d.$3(a1,a2,b9),1-c0)*255)
e.$flags&2&&A.r(e)
if(!(b6<e.length))return A.a(e,b6)
e[b6]=b4}}}return new A.bv(k,j,f,e,m,l)},
dz(a,b,c){var s,r,q,p=(a*10+B.b.F(A.qy(b),100)<<20|c)>>>0,o=this.c
if(o.J(p))return o.h(0,p)
s=this.a.ej(a,b)
r=s.a.r
r===$&&A.h()
q=r.eq(c,s.b)
s=q==null||q.c.length===0?null:q
o.m(0,p,s)
return s},
hJ(a,b){var s,r
try{s=this.fH(a,b)
return s}catch(r){return null}},
fH(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=B.b.I(a3,20),a1=a3&1048575
if(a0>=512)return this.hd(a2,a0,a1)
s=a2.a
r=this.dz(a0,s[6],a1)
if(r==null)return null
q=Math.pow(2,s[5]/4)
p=this.a.c
if(!(a0<p.length))return A.a(p,a0)
p=p[a0].a.c
p===$&&A.h()
o=q/p
n=A.th(r,o,s[2]?0.2*o:0)
if(n.b===0)return null
q=A.t9(n).a
m=q[0]
l=q[1]
k=q[2]
j=q[3]
i=s[1]/4
h=s[0]/4
g=Math.ceil(i+h*2+2)
q=g*2
f=B.c.ae(k-m+q)
e=B.c.ae(j-l+q)
d=A.te(n,f,e,g-m,g-l)
q=f*e
c=new Uint8Array(q)
for(p=d.length,b=0;b<q;++b){if(!(b<p))return A.a(d,b)
a=B.c.N(d[b]*255+0.5)
if(!(b<q))return A.a(c,b)
c[b]=a}s=s[1]>0?A.yf(d,f,e,i,h):null
return new A.bv(f,e,c,s,m-g,l-g)},
i6(a,b,c,d){var s,r
t.L.a(d)
s=A.b([],t.A)
for(r=J.B(d);r.l();)s.push(this.fw(a,b,c,r.gn()))
return s},
fw(a,b,c,d){var s,r,q,p,o
try{s=this.dz(a,b,d)
if(s==null)q=null
else{p=this.a.c
if(!(a>=0&&a<p.length))return A.a(p,a)
p=p[a].a.c
p===$&&A.h()
q=A.y3(d,s,p,c)}r=q
p=r
if(p==null)p=A.qU(d)
return p}catch(o){p=A.qU(d)
return p}}}
A.iS.prototype={
$0(){return A.A(t.S,t.bA)},
$S:82}
A.iR.prototype={
$3(a,b,c){var s=B.c.G((c-a)/(b-a),0,1)
return s*s*(3-2*s)},
$S:37}
A.iQ.prototype={
$2(a,b){var s,r,q=this
if(a<0||b<0||a>=q.a||b>=q.b)s=0
else{s=q.c.b
r=b*q.a+a
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]/255
s=r}return s},
$S:83}
A.fL.prototype={
e5(a,b){var s,r,q
if(a<0||a>=this.a.length||b<0)return null
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
r=s[a]
q=B.b.I(b,8)
if(r==null||q>=r.length)return null
if(!(q<r.length))return A.a(r,q)
s=r[q]
return s==null?null:s[b&255]},
iF(a,b,c){var s,r,q,p,o=this.$ti
o.c.a(c)
if(a<0||b<0)return
for(s=this.a;r=s.length,r<=a;)B.a.j(s,null)
if(!(a>=0))return A.a(s,a)
q=s[a]
if(q==null){q=A.b([],o.i("p<k<1?>?>"))
B.a.m(s,a,q)}p=B.b.I(b,8)
while(q.length<=p)B.a.j(q,null)
s=q[p]
if(s==null){o=A.ag(256,null,!1,o.i("1?"))
B.a.m(q,p,o)}else o=s
B.a.m(o,b&255,c)}}
A.lI.prototype={}
A.hD.prototype={}
A.hI.prototype={}
A.hJ.prototype={}
A.hy.prototype={}
A.ew.prototype={
q(a){var s=this.c
if(!(s<175))return A.a(B.E,s)
return"ScriptRun("+this.a+".."+this.b+", "+B.E[s]+")"}}
A.k7.prototype={
gk(a){return this.a.length}}
A.hd.prototype={
eK(a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
t.L.a(a6)
s=a5.b
r=new A.e(a8,a7)
q=s.h(0,r)
if(q==null){q=A.vY(a5.a,a8,a7)
s.m(0,r,q)}if(a7){s=A.b([],t.X)
for(r=a6.length,p=a5.a.a,o=0;o<a6.length;a6.length===r||(0,A.j)(a6),++o){n=a6[o]
m=A.fg(B.L,2,n)
if(m<0)l=n
else{k=m+1
if(!(k<856))return A.a(B.L,k)
l=B.L[k]}k=!1
if(l!==n){k=p.x
k===$&&A.h()
k=k.a9(l)!==0}if(k)s.push(l)
else s.push(n)}j=s}else j=a6
s=a5.a
r=q.a
i=A.yE(s,j,r)
for(p=i.length,k=s.a,o=0;o<i.length;i.length===p||(0,A.j)(i),++o){h=i[o]
h.c=1
if(a7){g=h.a
m=A.fg(B.L,2,g)
if(m<0)f=g
else{e=m+1
if(!(e<856))return A.a(B.L,e)
f=B.L[e]}if(f!==g){e=k.x
e===$&&A.h()
e=e.a9(f)===0}else e=!1
if(e){e=h.c
d=q.c
d===$&&A.h()
h.c=(e|d)>>>0}}}if(r){r=q.d
r===$&&A.h()
A.vq(i,r)}r=k.y
r===$&&A.h()
for(p=i.length,e=r!=null,o=0;o<i.length;i.length===p||(0,A.j)(i),++o){h=i[o]
if(e&&r.b!=null){d=h.b
c=r.b
if(c==null)d=0
else{b=r.a
d=A.c7(b,c,d)}h.d=d
d=h.b
c=r.c
if(c==null)d=0
else{b=r.a
d=A.c7(b,c,d)}h.e=d}else h.d=h.at&&!h.Q?3:1}r=k.z
r===$&&A.h()
if(r!=null){a=new A.kj(s,r,i)
r=q.e
r===$&&A.h()
p=r.length
o=0
for(;o<r.length;r.length===p||(0,A.j)(r),++o)for(e=B.a.gp(r[o]);e.l();){d=e.gn()
a.dZ(d.a,d.b,d.c,d.d)}}B.a.iJ(i,new A.k9())
for(r=i.length,o=0;o<i.length;i.length===r||(0,A.j)(i),++o){h=i[o]
p=s.aU(h.b)
h.ch=p
if(h.ay)h.ch=A.y1(s,h.a,p)}r=k.Q
r===$&&A.h()
p=r==null
a0=!p
if(a0){a=new A.jU(a7,s,r,i)
e=q.f
e===$&&A.h()
d=e.length
o=0
for(;o<e.length;e.length===d||(0,A.j)(e),++o){a1=e[o]
a.dZ(a1.a,a1.b,a1.c,a1.d)}}k=k.as
k===$&&A.h()
if(k!=null)a2=!a0||!r.ie("kern")
else a2=!1
if(a2)k.hS(i,1,a7)
if(p)a3=!a2||!k.c
else a3=!1
for(r=i.length,p=!a7,o=0;o<r;++o){h=i[o]
if(h.d!==3)continue
if(a3&&p)h.cx=h.cx-h.ch
h.CW=h.ch=0}A.vf(i,a7)
if(a3)A.yH(s,i,a7)
a4=i.length
s=new Int32Array(a4)
r=new Float64Array(a4)
p=new Float64Array(a4)
k=new Float64Array(a4)
for(e=a4-1,m=0;m<a4;++m){d=a7?e-m:m
if(!(d>=0))return A.a(i,d)
h=i[d]
s[m]=h.b
r[m]=h.ch
p[m]=h.cx
k[m]=h.cy}return new A.k7(s,r,p,k)}}
A.k9.prototype={
$1(a){t.oH.a(a)
return a.Q&&!a.f},
$S:10}
A.bw.prototype={}
A.b4.prototype={}
A.hT.prototype={
eV(a,b,c,d){var s,r,q,p,o,n,m,l,k=this,j=A.b([],t.ha)
d.a=0
s=new A.lF(d,j)
s.$1("rvrn");++d.a
if(c){s.$1("rtla")
s.$2$global("rtlm",!1)}else{s.$1("ltra")
s.$1("ltrm")}if(k.a){s.$1("stch");++d.a
s.$2$manualZwj("ccmp",!0)
s.$2$manualZwj("locl",!0)
r=++d.a
for(q=0;q<7;++q){s.$2$global(B.aH[q],!1)
r=++d.a}d.a=r+1
s.$2$manualZwj("rlig",!0)
if(!(b<175))return A.a(B.E,b)
if(B.E[b]==="Arab")++d.a
s.$2$manualZwj("rclt",!0)
s.$2$manualZwj("calt",!0);++d.a
s.$1("mset")}for(q=0;q<14;++q)s.$1(B.bX[q])
for(r=j.length,p=2,q=0;q<r;++q){o=j[q]
if(o.c)o.e=1
else{o.e=p
p=p<<1>>>0}}r=A.ru(j,"rtlm")
k.c!==$&&A.av()
k.c=r
r=A.b([0],t.X)
for(q=0;q<7;++q)r.push(A.ru(j,B.aH[q]))
t.L.a(r)
k.d!==$&&A.av()
k.d=r
n=A.yG(b)
r=a.a
m=r.z
m===$&&A.h()
r=r.Q
r===$&&A.h()
l=d.a
m=m==null?B.ca:A.rt(m,n,j,a.b,l+1)
t.jx.a(m)
k.e!==$&&A.av()
k.e=m
r=r==null?B.cb:B.a.gt(A.rt(r,n,j,a.b,1))
t.nY.a(r)
k.f!==$&&A.av()
k.f=r}}
A.lF.prototype={
$3$global$manualZwj(a,b,c){var s=this.b
if(B.a.aj(s,new A.lG(a)))return
B.a.j(s,new A.bw(a,this.a.a,b,c))},
$1(a){return this.$3$global$manualZwj(a,!0,!1)},
$2$global(a,b){return this.$3$global$manualZwj(a,b,!1)},
$2$manualZwj(a,b){return this.$3$global$manualZwj(a,!0,b)},
$S:84}
A.lG.prototype={
$1(a){return t.n6.a(a).a===this.a},
$S:39}
A.lz.prototype={
$4(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.a,r=s.i5(a,j.b),q=r.length,p=j.d===1,o=j.c,n=s.a,s=s.f,m=0;m<r.length;r.length===q||(0,A.j)(r),++m){l=r[m]
if(l>=n.getUint16(s,!1))continue
k=p?0:b
if(!(k<o.length))return A.a(o,k)
B.a.j(o[k],new A.b4(l,c,d,!0))}},
$S:86}
A.lA.prototype={
$1(a){return t.n6.a(a).a===this.a},
$S:39}
A.lB.prototype={
$0(){return new A.bw(this.a,0,!0,!1)},
$S:87}
A.lC.prototype={
$1(a){return this.a.eg(A.w(a))===this.b.a},
$S:18}
A.lD.prototype={
$0(){return-1},
$S:7}
A.lE.prototype={
$2(a,b){var s=t.jt
return s.a(a).a-s.a(b).a},
$S:133}
A.Z.prototype={
ap(){return"BidiClass."+this.b}}
A.ik.prototype={}
A.de.prototype={}
A.bb.prototype={
sa8(a){this.Q=t.h9.a(a)}}
A.ca.prototype={
io(a,b,c,d){var s,r,q,p,o,n,m=1/B.b.a0(1,a),l=b*m,k=c*m
for(s=this.c,r="r|"+a+"/"+b+"/"+c+"|",q=0;q<s.length;++q){p=s[q]
o=p.f!=null||p.y||p.c.length===0
n=""+p.a
p.z=o?r+n+"|"+q:"p|"+n+"|"+p.c+"|"+B.c.U((l+p.d/4096*m)*d)+"|"+B.c.U((k+p.e/4096*m)*d)}},
bN(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=t.D,c=A.b([],d)
for(s=f.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q]
o=p.b
n=[p.a,o.b]
m=o.c
if(m!=null)n.push(m)
else n.push(e)
n.push(o.d)
l=o.e
if(l!=null)n.push(l)
else n.push(e)
n.push(p.c)
k=o.f
if(k!=null)n.push(k)
else n.push(e)
c.push(n)}s=A.b([],d)
for(r=f.c,o=r.length,n=t.g2,q=0;q<r.length;r.length===o||(0,A.j)(r),++q){j=r[q]
i=[j.a,j.b,j.c,j.d,j.e,j.f,j.r,j.w,j.y,j.z,j.x,j.Q]
h=j.as
if(h!=null)i.push(A.b([h.e,h.f,h.r,h.d.length],n))
else i.push(e)
s.push(i)}d=A.b([],d)
for(r=f.d,o=r.length,q=0;q<r.length;r.length===o||(0,A.j)(r),++q){g=r[q]
n=g.b
i=g.e
d.push([g.r,g.w,g.x,g.y,g.z,g.a,J.p4(B.p.gaA(n),n.byteOffset,n.length),i.a,i.b,i.c,i.d,g.f])}r=f.fI()
o=f.a
return[c,s,d,r,o==null?e:o.bN()]},
fI(){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p].as
o=o==null?null:o.d.length
q+=o==null?0:o}if(q===0)return null
n=new Float32Array(q)
for(m=0,p=0;p<s.length;s.length===r||(0,A.j)(s),++p){o=s[p].as
l=o==null?null:o.d
if(l==null)continue
B.o.bQ(n,m,l)
m+=l.length}return n}}
A.io.prototype={}
A.i_.prototype={
git(a){var s=this.b
s===$&&A.h()
return s},
giH(a){var s=this.c
s===$&&A.h()
return s},
iu(a,b){return this.git(this).$1(b)},
iI(a,b){return this.giH(this).$1(b)}}
A.bc.prototype={
shV(a){this.e=t.nw.a(a)}}
A.jR.prototype={
eQ(a,b){var s,r=this,q=r.a.b,p=t.gz.a(A.ag(q+2,B.a6,!1,t.kp))
r.b!==$&&A.av()
r.b=p
B.a.m(p,q+1,a)
for(;q>=0;--q){s=q+1
if(!(s<p.length))return A.a(p,s)
B.a.m(p,q,r.fF(p[s],q))}},
e6(a){var s=this.f.h(0,a)
s=s==null?null:s.e
return s==null?B.a6:s},
ir(a,b,c){var s={},r=A.b([],t.r)
s.a=0
B.a.Z(this.e6(a),new A.jT(s,r,b,c))
return r},
dV(a,b){var s,r=a.d
if(J.l(r.h(0,"cluster"),!0))return r.h(0,b.a)
s=this.d
s.sa8(r)
return b.iu(0,s)},
hG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
t.kp.a(b)
s=t.N
r=t.O
q=A.A(s,r)
for(p=f.c,o=p.length,n=f.d,m=0;m<p.length;p.length===o||(0,A.j)(p),++m){l=p[m]
k=f.dV(a,l)
for(j=b.length,i=l.a,h=0;h<b.length;b.length===j||(0,A.j)(b),++h){g=f.dV(b[h],l)
n.f=k
n.sa8(A.ji([i,g],s,r))
k=l.iI(0,n)}q.m(0,i,k)}return q},
fF(b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
t.kp.a(b4)
s=b3.a
r=s.a/(512*B.b.a0(1,b5))
q=A.A(t.S,t.L)
p=new A.jS(r)
for(o=t.X,n=0;m=b4.length,n<m;++n){m=b4[n]
m=p.$2(m.a,m.b)
l=q.h(0,m)
if(l==null){l=A.b([],o)
q.m(0,m,l)
m=l}else m=l
B.a.j(m,n)}k=new Uint8Array(m)
l=t.r
j=A.b([],l)
i=A.b([],o)
for(o=b3.c,h=b3.f,g=t.N,f=t.O,e=r*r,s=s.c,n=0;n<b4.length;++n){if(!(n<m))return A.a(k,n)
if(k[n]!==0)continue
d=b4[n]
B.a.a2(i)
c=d.c
for(b=d.a,a=d.b,a0=c,a1=-1;a1<=1;++a1)for(a2=a+a1*r,a3=-1;a3<=1;++a3){a4=q.h(0,p.$2(b+a3*r,a2))
if(a4==null)continue
for(a5=a4.length,a6=0;a6<a4.length;a4.length===a5||(0,A.j)(a4),++a6){a7=a4[a6]
if(a7!==n){if(!(a7>=0&&a7<m))return A.a(k,a7)
a8=k[a7]!==0}else a8=!0
if(a8)continue
if(!(a7>=0&&a7<b4.length))return A.a(b4,a7)
a8=b4[a7]
a9=a8.a-b
b0=a8.b-a
if(a9*a9+b0*b0>e)continue
B.a.j(i,a7)
if(!(a7<b4.length))return A.a(b4,a7)
a0+=b4[a7].c}}if(!(n<m))return A.a(k,n)
k[n]=1
a2=i.length
if(a2===0||a0<s){B.a.j(j,d)
continue}b1=b*c
b2=a*c
for(b=b4.length,a6=0;a6<a2;++a6){a7=i[a6]
if(!(a7>=0&&a7<m))return A.a(k,a7)
k[a7]=1
if(!(a7<b))return A.a(b4,a7)
a=b4[a7]
a5=a.c
b1+=a.a*a5
b2+=a.b*a5}b=b3.e++
a=A.A(g,f)
if(o.length===0)a2=null
else{a2=A.b([],l)
for(a5=i.length,a6=0;a6<i.length;i.length===a5||(0,A.j)(i),++a6){a7=i[a6]
if(!(a7>=0&&a7<b4.length))return A.a(b4,a7)
a2.push(b4[a7])}a2=b3.hG(d,a2)}if(a2!=null)a.v(0,a2)
a.m(0,"$id",b)
a.m(0,"cluster",!0)
a.m(0,"cluster_id",b)
a.m(0,"point_count",a0)
if(a0>=1e4)a2=""+B.c.M(a0/1000)+"k"
else a2=a0>=1000?A.u(B.c.M(a0/100)/10)+"k":a0
a.m(0,"point_count_abbreviated",a2)
a=new A.bc(b1/a0,b2/a0,a0,a)
a0=A.b([d],l)
for(a2=i.length,a6=0;a6<i.length;i.length===a2||(0,A.j)(i),++a6){a7=i[a6]
if(!(a7>=0&&a7<b4.length))return A.a(b4,a7)
a0.push(b4[a7])}a.shV(a0)
a.f=b5
h.m(0,b,a)
B.a.j(j,a)}return j}}
A.jT.prototype={
$1(a){var s,r,q=this
t.el.a(a)
s=q.b
if(s.length>=q.c)return
r=a.e
if(r!=null)B.a.Z(r,q)
else if(q.a.a++>=q.d)B.a.j(s,a)},
$S:89}
A.jS.prototype={
$2(a,b){var s=this.a
return B.c.U(a/s)*67108864+B.c.U(b/s)},
$S:90}
A.fr.prototype={}
A.fF.prototype={
hO(c7,c8,c9,d0,d1,d2,d3,d4,d5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5={},c6=t.L
c6.a(c9)
c6.a(d0)
if(d1<d2)return
s=c5.a=-1
r=c4.x
r.b=0
q=A.b([],t.X)
c6=c4.e
p=B.b.F(c6.b,4)
o=c4.r
n=o.b
c5.b=c5.c=c5.d=0
c5.e=p
m=new A.it(c5,c4,r,q)
for(l=c4.y,k=c4.z,j=d5>0,i=c8.length,h=0,g=0,f=0,e=0;e<c9.length;++e){d=c9[e]
if(!(e<d0.length))return A.a(d0,e)
c=d0[e]
b=c-d
if(b<3)continue
a=d*2
if(!(a<i))return A.a(c8,a)
a0=c8[a]
a1=(c-1)*2
if(!(a1>=0&&a1<i))return A.a(c8,a1)
if(a0===c8[a1]){a0=a+1
if(!(a0<i))return A.a(c8,a0)
a0=c8[a0];++a1
if(!(a1<i))return A.a(c8,a1)
a1=a0===c8[a1]
a0=a1}else a0=!1
if(a0)--b
a2=A.bG(c8,a,(d+b)*2)
if(j){a2=A.yM(a2,d5)
b=a2.length/2|0}for(a=a2.length,a3=0,a4=0;a4<b;a4=a5){a5=a4+1
a6=B.b.P(a5,b)
a0=a4*2
if(!(a0<a))return A.a(a2,a0)
a1=a2[a0]
a7=a6*2
a8=a7+1
if(!(a8>=0&&a8<a))return A.a(a2,a8)
a8=a2[a8]
if(!(a7>=0&&a7<a))return A.a(a2,a7)
a7=a2[a7];++a0
if(!(a0<a))return A.a(a2,a0)
a3+=a1*a8-a7*a2[a0]}if(Math.abs(a3)<1)continue
if(a3>0){m.$0()
a4=c5.a=0
f+=a3
for(;a4<b;++a4){a0=a4*2
if(!(a0<a))return A.a(a2,a0)
h+=a2[a0]*a3/b;++a0
if(!(a0<a))return A.a(a2,a0)
g+=a2[a0]*a3/b}}else if(c5.a>=0)B.a.j(q,B.b.F(r.b,2))
else continue
for(a4=0;a4<b;++a4){a0=c5.d
a1=a4*2
if(!(a1<a))return A.a(a2,a1)
c5.d=a0+a2[a1]
a0=c5.c;++a1
if(!(a1<a))return A.a(a2,a1)
c5.c=a0+a2[a1]}c5.b+=b
a0=b*2
a9=new Float64Array(a0)
for(a4=0;a4<b;){a1=a4*2
if(!(a1<a))return A.a(a2,a1)
b0=a2[a1]
a7=a1+1
if(!(a7<a))return A.a(a2,a7)
b1=a2[a7]
r.aI(b0,b1);++a4
a8=B.b.P(a4,b)*2
if(!(a8>=0&&a8<a))return A.a(a2,a8)
b2=a2[a8];++a8
if(!(a8<a))return A.a(a2,a8)
b3=a2[a8]
if(b0===b2)a8=b0<0||b0>4096
else a8=!1
if(!a8)if(b1===b3)a8=b1<0||b1>4096
else a8=!1
else a8=!0
if(a8)continue
if(!(a1<a0))return A.a(a9,a1)
a9[a1]=b3-b1
if(!(a7<a0))return A.a(a9,a7)
a9[a7]=b0-b2}b4=j?A.yV(a9):null
for(a1=b4!=null,b5=0,a4=0;a4<b;++a4){a7=a4*2
if(!(a7<a0))return A.a(a9,a7)
b6=a9[a7]
a8=a7+1
if(!(a8<a0))return A.a(a9,a8)
b7=a9[a8]
if(b6===0&&b7===0)continue
a6=B.b.P(a4+1,b)
if(!(a7<a))return A.a(a2,a7)
a7=a2[a7]
if(!(a8<a))return A.a(a2,a8)
a8=a2[a8]
b8=a6*2
if(!(b8>=0&&b8<a))return A.a(a2,b8)
b9=a2[b8];++b8
if(!(b8<a))return A.a(a2,b8)
c6.ai(a7,a8,b9,a2[b8])
b8=b6*b6+b7*b7
c0=Math.sqrt(b8)
if(b5+c0>16384)b5=0
a7=B.c.L(b5*2)
b5+=c0
k.aI(B.c.L(b5*2)/2,a7/2)
if(a1){a7=a4*4
a8=b4.length
if(!(a7<a8))return A.a(b4,a7)
b8=b4[a7]
b9=a7+1
if(!(b9<a8))return A.a(b4,b9)
b9=b4[b9]
c1=a7+2
if(!(c1<a8))return A.a(b4,c1)
c1=b4[c1]
a7+=3
if(!(a7<a8))return A.a(b4,a7)
l.ai(b8,b9,c1,b4[a7])}else{c2=Math.sqrt(b8)
a7=b6/c2
a8=b7/c2
l.ai(a7,a8,a7,a8)}}}m.$0()
c3=B.b.F(c6.b,4)-p
if(c3===0||f===0)return
if(d4!=null){c6=c4.ax
s=B.a.aW(c6,d4)
if(s<0){s=c6.length
B.a.j(c6,d4)}}B.a.j(c4.at,s)
c6=c4.w
c6.ai(d1,d2,h/f,g/f)
c6.ai(p,c3,n,o.b-n)
o=d3.d
c6.ai(d3.a*o,d3.b*o,d3.c*o,1)},
i9(e2,e3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9=this,e0={},e1=d9.w
if(e1.b===0)return null
s=d9.e
r=new Float32Array(A.N(A.bG(s.a,0,s.b)))
q=new Float32Array(A.N(A.bG(e1.a,0,e1.b)))
if(!e3){e1=d9.f
e1=new Float32Array(A.N(A.bG(e1.a,0,e1.b)))
s=d9.r
s=new Float32Array(A.N(A.bG(s.a,0,s.b)))
p=new Float32Array(0)
o=new Uint32Array(0)
n=A.qk(r,q)
m=A.Y(d9.ax,t.N)
return A.ql(d9.a,r,e1,s,q,p,o,n,m)}for(p=e1.b,o=e1.a,n=o.length,l=0,k=0,j=0;j<p;j+=12){m=j+5
if(!(m<n))return A.a(o,m)
m=B.c.N(o[m])
i=j+7
if(!(i<n))return A.a(o,i)
i=B.c.N(o[i])
l+=m*4+i
k+=m*6+i}h=new Float32Array(l*13)
g=new Uint32Array(k)
p=d9.f
o=B.b.F(p.b,2)
f=new Int32Array(o)
B.a8.al(f,0,o,-1)
e0.a=0
for(n=d9.r,m=d9.as,i=d9.y,e=d9.z,d=d9.d,c=d9.Q,b=d9.at,a=0,j=0;j<e1.b;j+=12){a0=e1.a
a1=a0.length
if(!(j<a1))return A.a(a0,j)
a2=a0[j]
a3=j+1
if(!(a3<a1))return A.a(a0,a3)
a4=a0[a3]
a3=j+8
if(!(a3<a1))return A.a(a0,a3)
a5=a0[a3]
a3=j+9
if(!(a3<a1))return A.a(a0,a3)
a6=a0[a3]
a3=j+10
if(!(a3<a1))return A.a(a0,a3)
a7=a0[a3]
a3=j+11
if(!(a3<a1))return A.a(a0,a3)
a8=B.c.G(B.c.L(a0[a3]*255),0,255)
a3=B.c.M(a5*255)
a0=B.c.M(a6*255)
a1=B.c.M(a7*255)
a9=B.b.F(j,12)
if(!(a9<b.length))return A.a(b,a9)
b0=new A.iu(e0,d9,h,a3+a0*256+a1*65536,a8,a4,a2,b[a9]+1)
a9=j+4
a1=e1.a
a0=a1.length
if(!(a9<a0))return A.a(a1,a9)
b1=B.c.N(a1[a9])
a9=j+5
if(!(a9<a0))return A.a(a1,a9)
for(a0=b1+B.c.N(a1[a9]),b2=a4*d,b3=a2*d,b4=b1;b4<a0;++b4){a1=b4*4
a3=s.a
a9=a3.length
if(!(a1>=0&&a1<a9))return A.a(a3,a1)
b5=a3[a1]
b6=a1+1
if(!(b6<a9))return A.a(a3,b6)
b7=a3[b6]
b8=a1+2
if(!(b8<a9))return A.a(a3,b8)
b9=a3[b8]
c0=a1+3
if(!(c0<a9))return A.a(a3,c0)
c1=a3[c0]
if(b5===b9&&b7===c1)continue
a3=i.a
a9=a3.length
if(!(a1<a9))return A.a(a3,a1)
c2=a3[a1]
if(!(b6<a9))return A.a(a3,b6)
c3=a3[b6]
if(!(b8<a9))return A.a(a3,b8)
c4=a3[b8]
if(!(c0<a9))return A.a(a3,c0)
c5=a3[c0]
c0=b4*2
a3=e.a
a9=a3.length
if(!(c0>=0&&c0<a9))return A.a(a3,c0)
c6=a3[c0]
b8=c0+1
if(!(b8<a9))return A.a(a3,b8)
c7=a3[b8]
a3=c.a
a9=a3.length
if(!(c0<a9))return A.a(a3,c0)
c8=a3[c0]
if(!(b8<a9))return A.a(a3,b8)
c9=a3[b8]
d0=B.b.F(e0.a,13)
b0.$10(b5,b7,a4,c2,c3,0,c6,b2,c8,c9)
b0.$10(b9,c1,a4,c4,c5,0,c7,b2,c8,c9)
b0.$10(b9,c1,a2,c4,c5,1,c7,b3,c8,c9)
b0.$10(b5,b7,a2,c2,c3,1,c6,b3,c8,c9)
d1=a+1
if(!(a>=0&&a<k))return A.a(g,a)
g[a]=d0
a=d1+1
if(!(d1>=0&&d1<k))return A.a(g,d1)
g[d1]=d0+1
d1=a+1
b8=d0+2
if(!(a>=0&&a<k))return A.a(g,a)
g[a]=b8
a=d1+1
if(!(d1>=0&&d1<k))return A.a(g,d1)
g[d1]=d0
d1=a+1
if(!(a>=0&&a<k))return A.a(g,a)
g[a]=b8
a=d1+1
if(!(d1>=0&&d1<k))return A.a(g,d1)
g[d1]=d0+3}a0=j+6
a1=e1.a
a3=a1.length
if(!(a0<a3))return A.a(a1,a0)
d2=B.c.N(a1[a0])
a0=j+7
if(!(a0<a3))return A.a(a1,a0)
for(a0=d2+B.c.N(a1[a0]),b4=d2;b4<a0;++b4,a=d1){a1=n.a
if(!(b4>=0&&b4<a1.length))return A.a(a1,b4)
d3=B.c.N(a1[b4])
if(!(d3>=0&&d3<o))return A.a(f,d3)
if(f[d3]<0){a1=B.b.F(e0.a,13)
if(!(d3<o))return A.a(f,d3)
f[d3]=a1
a1=d3*2
a3=p.a
a9=a3.length
if(!(a1>=0&&a1<a9))return A.a(a3,a1)
d4=a3[a1]
b6=a1+1
if(!(b6<a9))return A.a(a3,b6)
d5=a3[b6]
a3=m.a
a9=a3.length
if(!(a1<a9))return A.a(a3,a1)
a1=a3[a1]
if(!(b6<a9))return A.a(a3,b6)
b0.$10(d4,d5,a2,0,0,1,d4,d5,a1,a3[b6])}d1=a+1
a1=f[d3]
if(!(a>=0&&a<k))return A.a(g,a)
g[a]=a1}}d6=B.o.E(h,0,e0.a)
d7=B.p.E(g,0,a)
if(e2>0){d8=A.uy(d6,d7,e2)
d6=d8.a
d7=d8.b}e1=new Float32Array(A.N(A.bG(p.a,0,p.b)))
n=new Float32Array(A.N(A.bG(n.a,0,n.b)))
s=A.qk(r,q)
p=A.Y(d9.ax,t.N)
return A.ql(d9.a,r,e1,n,q,d6,d7,s,p)}}
A.it.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.b
if(d>0){s=Math.floor(e.d/d)
r=Math.floor(e.c/e.b)
for(q=e.e,d=f.b,p=d.e,o=d.Q;q<B.b.F(p.b,4);++q)o.aI(s,r)
if(e.a>=0&&f.c.b>=6)for(p=f.c,d=d.as,n=0;n<B.b.F(p.b,2);++n)d.aI(s,r)}e.b=e.d=e.c=0
d=f.b
e.e=B.b.F(d.e.b,4)
if(e.a<0||f.c.b<6){f.c.b=0
B.a.a2(f.d)
e.a=-1
return}p=f.c
o=f.d
m=A.qs(B.x.E(p.a,0,p.b),o)
l=d.f
k=l.b
j=B.b.F(k,2)
k+=p.b
if(k>l.a.length)l.by(k)
k=l.a
i=l.b
B.x.R(k,i,i+p.b,p.a)
l.b=l.b+p.b
for(l=m.length,d=d.r,h=0;h<m.length;m.length===l||(0,A.j)(m),++h){g=m[h]
k=d.b
if(k===d.a.length)d.by(k+1)
k=d.a
i=d.b++
k.$flags&2&&A.r(k)
if(!(i<k.length))return A.a(k,i)
k[i]=j+g}p.b=0
B.a.a2(o)
e.a=-1},
$S:0}
A.iu.prototype={
$10(a,b,c,d,e,f,g,h,i,j){var s,r,q=this,p=q.c,o=q.a,n=o.a,m=o.a=n+1
p.$flags&2&&A.r(p)
s=p.length
if(!(n<s))return A.a(p,n)
p[n]=a
r=o.a=m+1
if(!(m<s))return A.a(p,m)
p[m]=b
m=o.a=r+1
if(!(r<s))return A.a(p,r)
p[r]=c
r=o.a=m+1
if(!(m<s))return A.a(p,m)
p[m]=q.d
m=o.a=r+1
if(!(r<s))return A.a(p,r)
p[r]=q.e
r=o.a=m+1
if(!(m<s))return A.a(p,m)
p[m]=d
m=o.a=r+1
if(!(r<s))return A.a(p,r)
p[r]=e
o.a=m+1
if(d===0&&e===0)n=1
else{n=q.b
n=n.c?B.c.G((f+Math.max(0,q.f))*Math.sqrt(Math.max(0,q.r)/150),0.7+0.28*(1-n.b.a),1):1}if(!(m<s))return A.a(p,m)
p[m]=n
n=o.a
m=o.a=n+1
if(!(n<s))return A.a(p,n)
p[n]=g
r=o.a=m+1
if(!(m<s))return A.a(p,m)
p[m]=h
m=o.a=r+1
if(!(r<s))return A.a(p,r)
p[r]=q.w
r=o.a=m+1
if(!(m<s))return A.a(p,m)
p[m]=i
o.a=r+1
if(!(r<s))return A.a(p,r)
p[r]=j},
$S:91}
A.bI.prototype={
de(a){var s,r,q,p,o,n,m,l,k,j=this,i="geometry",h=t.f
if(!h.b(a))return
switch(a.h(0,"type")){case"FeatureCollection":s=a.h(0,"features")
if(t.j.b(s))J.p5(s,j.gfG())
break
case"Feature":r=a.h(0,"properties")
q=A.A(t.N,t.O)
if(h.b(r))for(p=r.ga7(),p=p.gp(p);p.l();){o=p.gn()
q.m(0,A.u(o.a),o.b)}if(j.b)n=j.c++
else{p=j.a
n=p!=null?q.h(0,p):a.h(0,"id")}q.a3(0,"$id")
if(n!=null)q.m(0,"$id",n)
m=j.d
if(m!=null){l=a.h(0,i)
p=j.e
p.sa8(q)
k=h.b(l)?l.h(0,"type"):null
A:{if("Point"===k||"MultiPoint"===k){h="Point"
break A}if("LineString"===k||"MultiLineString"===k){h="LineString"
break A}if("Polygon"===k||"MultiPolygon"===k){h="Polygon"
break A}h=""
break A}p.c=h
if(!m.$1(p))return}j.c8(a.h(0,i),q)
break
default:j.c8(a,B.e)}},
c8(a,b){var s,r,q,p,o,n,m,l=this
t.U.a(b)
if(!t.f.b(a))return
s=a.h(0,"coordinates")
switch(a.h(0,"type")){case"Point":l.aR(1,b,A.b([A.fI([s])],t.w))
break
case"MultiPoint":if(t.j.b(s))l.aR(1,b,A.b([A.fI(s)],t.w))
break
case"LineString":if(t.j.b(s))l.aR(2,b,A.b([A.fI(s)],t.w))
break
case"MultiLineString":r=t.j
if(r.b(s)){q=A.b([],t.w)
for(p=J.B(s);p.l();){o=p.gn()
if(r.b(o))q.push(A.fI(o))}l.aR(2,b,q)}break
case"Polygon":if(t.j.b(s))l.aR(3,b,l.dd(s))
break
case"MultiPolygon":r=t.j
if(r.b(s)){q=A.b([],t.w)
for(p=J.B(s);p.l();){n=p.gn()
if(r.b(n))B.a.v(q,l.dd(n))}l.aR(3,b,q)}break
case"GeometryCollection":m=a.h(0,"geometries")
if(t.j.b(m))for(r=J.B(m);r.l();)l.c8(r.gn(),b)
break}},
dd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.w)
for(s=J.n(a),r=t.j,q=0;q<s.gk(a);++q){p=s.h(a,q)
if(!r.b(p))continue
o=A.fI(p)
n=o.length
if(n<6)continue
if(A.uD(o)>0!==(q===0))for(m=n-2,n=o.$flags|0,l=0;l<m;l+=2,m-=2){k=o[l]
j=l+1
i=o[j]
h=o[m]
n&2&&A.r(o)
o[l]=h
h=m+1
o[j]=o[h]
o[m]=k
o[h]=i}B.a.j(g,o)}return g},
aR(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.U.a(b)
t.lt.a(c)
if(this.r&&a===1){for(s=c.length,r=this.w,q=0;q<c.length;c.length===s||(0,A.j)(c),++q){p=c[q]
for(o=p.length,n=0;n<o;n+=2){m=p[n]
l=n+1
if(!(l<o))return A.a(p,l)
B.a.j(r,new A.bc(m,p[l],1,b))}}return}for(s=c.length,k=1/0,j=1/0,i=-1/0,h=-1/0,q=0;q<s;++q){p=c[q]
for(r=p.length,n=0;n<r;n+=2){g=p[n]
if(g<k)k=g
if(g>i)i=g
o=n+1
if(!(o<r))return A.a(p,o)
f=p[o]
if(f<j)j=f
if(f>h)h=f}}if(k>i)return
B.a.j(this.f,new A.hH(a,b,c,k,j,i,h))},
b0(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=B.b.a0(1,a5),b=d.y/4096/c,a=d.z/4096/c,a0=a6/c,a1=a7/c,a2=(a6+1)/c,a3=(a7+1)/c,a4=A.b([],t.d)
for(s=d.f,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q]
o=p.a===2?a:b
for(n=p.d,m=1+o,l=p.f,k=-o,j=l<=1,i=n>=0,h=0;h<3;++h){g=B.bI[h]
f=g!==0
if(f&&n+g>m)continue
if(f&&l+g<k)continue
if(g<0&&j)continue
if(g>0&&i)continue
d.fa(p,g,c,a6,a7,o,a0,a1,a2,a3,a4)}}s=d.x
if(s==null)s=null
else{r=s.b
r===$&&A.h()
s=B.b.G(a5,0,s.a.b+1)
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]}if(s==null)s=B.a6
r=s.length
n=t.w
m=a0-b
l=a2+b
k=a1-b
j=a3+b
q=0
for(;q<s.length;s.length===r||(0,A.j)(s),++q){e=s[q]
i=e.a
f=!0
if(!(i<m))if(!(i>l)){f=e.b
f=f<k||f>j}if(f)continue
f=new Float64Array(2)
f[0]=B.c.L((i*c-a6)*4096*2)/2
f[1]=B.c.L((e.b*c-a7)*4096*2)/2
B.a.j(a4,new A.dF(null,1,e.d,A.b([f],n)))}return a4.length===0?B.a3:A.b([new A.hN(a4)],t.e)},
fa(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
t.dg.a(a9)
if(a.f+a0<a5-a4||a.d+a0>a7+a4||a.r<a6-a4||a.e>a8+a4)return
s=A.b([],t.w)
r=a.a
q=r===2?A.b([],t.n):null
for(p=a.c,o=p.length,n=t.n,m=0;m<p.length;p.length===o||(0,A.j)(p),++m){l=p[m]
k=l.length
j=new Float64Array(k)
for(i=0;i<k;i+=2){h=B.c.L(((l[i]+a0)*a1-a2)*4096*2)
if(!(i<k))return A.a(j,i)
j[i]=h/2
h=i+1
if(!(h<k))return A.a(l,h)
g=B.c.L((l[h]*a1-a3)*4096*2)
if(!(h<k))return A.a(j,h)
j[h]=g/2}switch(r){case 1:B.a.j(s,j)
break
case 2:f=A.b([],n)
e=this.fb(j,s,f)
for(k=f.length,h=1/e,g=e===0,d=0;d<f.length;f.length===k||(0,A.j)(f),++d){c=f[d]
q.toString
B.a.j(q,g?0:c/e)
B.a.j(q,g?0:h)}break
default:b=this.fc(j)
if(b.length>=6)B.a.j(s,b)}}if(s.length!==0)B.a.j(a9,new A.dF(q,r,a.b,s))},
fb(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
t.lt.a(b)
t.o.a(a0)
c.a=A.b([],t.n)
c.b=0
s=new A.iG(c,b,a0)
for(r=a.length,q=this.z,p=-q,q=4096+q,o=0,n=2;n<r;n+=2,o=f){m={}
l=a[n-2]
k=a[n-1]
j=a[n]-l
i=n+1
if(!(i<r))return A.a(a,i)
h=a[i]-k
g=Math.sqrt(j*j+h*h)
f=o+g
m.a=0
m.b=1
i=m.c=!0
e=new A.iF(m)
e.$2(-j,l-p)
e.$2(j,q-l)
e.$2(-h,k-p)
e.$2(h,q-k)
if(!m.c){s.$0()
continue}if(!(m.a>0)?c.a.length===0:i){s.$0()
i=m.a
c.b=o+g*i
d=c.a
B.a.j(d,l+j*i)
B.a.j(d,k+h*m.a)}i=c.a
B.a.j(i,l+j*m.b)
B.a.j(i,k+h*m.b)
if(m.b<1)s.$0()}s.$0()
return o},
fc(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
for(s=this.y,r=4096+s,s=-s,q=t.n,p=a0,o=0;o<4;++o){n=A.b([],q)
m=new A.iH(this,o)
l=p.length
if(l<6)return new Float64Array(0)
k=p[l-2]
j=p[l-1]
i=m.$2(k,j)
for(h=2===o,g=1===o,f=0===o,e=0;e<l;e+=2,i=a,j=b,k=d){d=p[e]
c=e+1
if(!(c<l))return A.a(p,c)
b=p[c]
a=m.$2(d,b)
if(a!==i){A:{if(f){c=(s-k)/(d-k)
break A}if(g){c=(r-k)/(d-k)
break A}if(h){c=(s-j)/(b-j)
break A}c=(r-j)/(b-j)
break A}B.a.j(n,k+(d-k)*c)
B.a.j(n,j+(b-j)*c)}if(a){B.a.j(n,d)
B.a.j(n,b)}}p=new Float64Array(A.N(n))}return p}}
A.iG.prototype={
$0(){var s=this.a,r=s.a
if(r.length>=4){B.a.j(this.b,new Float64Array(A.N(r)))
B.a.j(this.c,s.b)}s.a=A.b([],t.n)},
$S:0}
A.iF.prototype={
$2(a,b){var s,r=this.a
if(!r.c)return
if(a===0){if(b<0)r.c=!1
return}s=b/a
if(a<0){if(s>r.b)r.c=!1
else if(s>r.a)r.a=s}else if(s<r.a)r.c=!1
else if(s<r.b)r.b=s},
$S:15}
A.iH.prototype={
$2(a,b){var s,r=this,q=r.b
A:{if(0===q){s=a>=-r.a.y
break A}if(1===q){s=a<=4096+r.a.y
break A}if(2===q){s=b>=-r.a.y
break A}s=b<=4096+r.a.y
break A}return s},
$S:19}
A.hH.prototype={}
A.hN.prototype={
gak(){return""},
gaV(){return 4096},
$iaF:1,
gaK(){return this.a}}
A.dF.prototype={
aJ(a){return this.c},
aZ(a){var s,r,q,p,o,n,m,l,k
for(s=this.d,r=s.length,q=a.c,p=0;p<s.length;s.length===r||(0,A.j)(s),++p){o=s[p]
B.a.j(q,a.b>>>1)
for(n=o.length,m=0;m<n;m+=2){l=o[m]
k=m+1
if(!(k<n))return A.a(o,k)
a.be(l,o[k])}}B.a.j(q,a.b>>>1)},
$ibR:1,
ga_(){return this.b}}
A.iX.prototype={}
A.iY.prototype={
bN(){var s,r,q,p,o,n=this,m=n.b
m=J.p4(B.p.gaA(m),m.byteOffset,m.length)
s=A.b([],t.D)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,A.j)(r),++p){o=r[p]
s.push([o.a,o.b])}return[n.a,m,s,n.w,n.f,n.e]}}
A.iZ.prototype={
$1(a){return B.b.G(B.c.M(a*128),-2048,2047)+2048},
$S:31}
A.ja.prototype={
ev(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.y,e=f.length===0?null:g.b
if(c!=null&&e!=null){s=g.fE(a,b,c,e,d)
if(s!=null)return s}r=A.ou(b)
q=a.z?r.toUpperCase():r
p=A.pU(q,a.at)
if(e!=null){o=e.cC(f)
f=A.b([],t.X)
n=A.Y(new A.ar(q),t.J.i("i.E"))
n=A.tl(n)
m=n.length
l=0
for(;l<n.length;n.length===m||(0,A.j)(n),++l){k=n[l]
if(k>=0)f.push(k)}if(!e.cK(o,A.bu(f,0,null)))g.d=!0
else{for(n=f.length,m=e.x,s=0,j=0,l=0;i=f.length,l<i;f.length===n||(0,A.j)(f),++l){h=m.e5(o,f[l])
if(h!=null){s+=h.r/24+p;++j}}if(j>0)return s-p
if(i===0)return 0}}f=g.e
n=f.h(0,b)
if(n==null){n=new A.jb(g,b,q,a,p).$0()
f.m(0,b,n)
f=n}else f=n
return f},
fE(a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=A.b([],t.X),a3=A.Y(new A.ar(a5),t.J.i("i.E"))
a3=A.tl(a3)
s=a3.length
r=0
for(;r<a3.length;a3.length===s||(0,A.j)(a3),++r){q=a3[r]
if(q>=0)a2.push(q)}p=A.pU(A.ou(a5),a4.at)
for(a3=a7.x,s=a4.z,o=a4.y,n=t.j,m=t.N,l=0,k=0,j=0;i=a2.length,j<i;++j){h=a2[j]
if(h===57344&&j+1<i){++j
if(!(j<i))return A.a(a2,j)
k=a2[j]-57600
continue}i=a6.length
if(k<i){if(!(k>=0))return A.a(a6,k)
g=a6[k]}else g=a1
i=n.b(g)
if(i){f=A.fc(J.S(g,0))
if(f==null)f=a1
e=f==null?1:f}else e=1
if(h===57599){d=i&&J.T(g)>4?J.S(g,4):a1
if(typeof d=="string"){i=this.c.h(0,d)
c=i==null?a1:i.a}else c=a1
if(c!=null)l+=c*e/a8+p
continue}b=a7.cC(i&&n.b(J.S(g,1))?J.bB(n.a(J.S(g,1)),m):o)
if(s){a=new A.ar(A.P(h).toUpperCase()).gp(0)
if(!a.l())A.au(A.an())
q=a.gn()}else q=h
if(!a7.cK(b,A.P(q))){this.d=!0
return a1}a0=a3.e5(b,q)
if(a0!=null)l+=(a0.r/24+p)*e}return l},
sih(a){this.c=t.h.a(a)}}
A.jb.prototype={
$0(){var s,r=this,q=r.a.a
if(q==null)return new A.ar(r.b).gk(0)*0.55
s=r.d
s=A.tn(q,r.c,0,r.e,1.2,1/0,!0,s.y,s.w)
s=s==null?null:s.e
return s==null?new A.ar(r.b).gk(0)*0.55:s},
$S:93}
A.cP.prototype={
siL(a){this.x=t.iu.a(a)}}
A.oq.prototype={
$3$end(a,b,c){var s,r,q=a+":",p=b.length
if(c){s=p-2
if(!(s>=0))return A.a(b,s)
s=b[s]
r=p-1
if(!(r>=0))return A.a(b,r)
r=q+A.u(s)+":"+A.u(b[r])
q=r}else{if(0>=p)return A.a(b,0)
s=b[0]
if(1>=p)return A.a(b,1)
s=q+A.u(s)+":"+A.u(b[1])
q=s}return q},
$S:94}
A.mH.prototype={
$1(a){return Math.floor(a*2+0.5)/2},
$S:3}
A.mG.prototype={
$0(){var s=this.a.a
if(s!=null&&s.length>=4)B.a.j(this.b,new Float32Array(A.N(s)))},
$S:0}
A.lY.prototype={
$1(a){var s=this.a,r=a*2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
$S:6}
A.lZ.prototype={
$1(a){var s=this.a,r=a*2+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
$S:6}
A.lX.prototype={
$4(a,b,c,d){var s=c-a,r=d-b
return Math.sqrt(s*s+r*r)},
$S:95}
A.hC.prototype={}
A.m7.prototype={
$2(a,b){return A.w(a)+A.w(b)},
$S:32}
A.hS.prototype={
cT(a){var s,r=a-4
if(r<0||r>=this.b.length)throw A.f(B.bp)
s=this.b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
ef(a,b){var s,r,q,p,o,n=A.A(t.N,t.O)
for(s=this.a,r=a;r<b;r=o){if(!(r>=0&&r<s.length))return A.a(s,r)
q=this.cT(s[r])
if(typeof q!="string")throw A.f(B.bo)
p=this.cP(r+1,b)
o=p.b
n.m(0,q,p.a)}return n},
cP(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(a>=b)throw A.f(B.bs)
s=i.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(0===q)return new A.e(!1,a+1)
if(1===q)return new A.e(!0,a+1)
if(2===q||3===q){p=a+1
if(p<b){if(!(p<r))return A.a(s,p)
o=s[p]
o=o<2||a+o>b}else o=!0
if(o)throw A.f(B.bh)
if(!(p<r))return A.a(s,p)
n=a+s[p]
if(q===2)return new A.e(i.ef(a+2,n),n)
m=[]
l=a+2
for(;l<n;l=j){k=i.cP(l,n)
j=k.b
m.push(k.a)}return new A.e(m,n)}return new A.e(i.cT(q),a+1)}}
A.hR.prototype={
eT(a,b,c,d,e,f){var s,r,q=this,p=A.b([],t.d)
for(s=q.f.a.length,r=0;r<s;++r)p.push(new A.hQ(q,r))
t.dg.a(p)
q.r!==$&&A.av()
q.r=p},
gaK(){var s=this.r
s===$&&A.h()
return s},
$iaF:1,
gak(){return this.a},
gaV(){return this.b}}
A.hQ.prototype={
ga_(){var s,r=this.a.f.a,q=this.b
if(!(q<r.length))return A.a(r,q)
s=r[q]
A:{if(0===s||3===s){r=1
break A}if(1===s||4===s){r=2
break A}r=3
break A}return r},
aJ(a){var s,r,q,p,o,n,m=this,l=m.a,k=l.c,j=k!=null&&m.b<J.T(k.a)?k.$ti.y[1].a(J.S(k.a,m.b)):null,i=A.A(t.N,t.O)
if(j!=null)i.m(0,"$id",j)
for(s=l.d,r=m.b,l=l.e,q=0;q<s.length;++q){if(!(q<l.length))return A.a(l,q)
p=l[q]
o=J.n(p)
n=r<o.gk(p)?o.h(p,r):null
if(n!=null){if(!(q<s.length))return A.a(s,q)
i.m(0,s[q],n)}}return i},
aZ(a){var s,r,q,p,o,n,m,l=this.a.f,k=l.b,j=l.d,i=this.b,h=j.length
if(!(i<h))return A.a(j,i)
s=j[i];++i
if(!(i<h))return A.a(j,i)
h=l.c
r=h.length
q=k.length
p=a.c
while(s<j[i]){B.a.j(p,a.b>>>1)
if(!(s>=0&&s<r))return A.a(h,s)
o=h[s];++s
if(!(s<r))return A.a(h,s)
for(;o<h[s];++o){n=o*2
if(!(n>=0&&n<q))return A.a(k,n)
m=k[n];++n
if(!(n<q))return A.a(k,n)
a.be(m,k[n])}}B.a.j(p,a.b>>>1)},
$ibR:1}
A.jB.prototype={}
A.lc.prototype={
b9(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.x
B.a.j(h.y,g.length>>>1)
for(s=h.f,r=s.length,q=h.e,p=h.r,o=p!=null,n=q==null,m=0;m<a;++m){l=h.z++
if(n){l*=2
if(!(l<r))return A.a(s,l)
B.a.j(g,s[l]);++l
if(!(l<r))return A.a(s,l)
B.a.j(g,s[l])}else{k=q.length
if(o){if(!(l<k))return A.a(q,l)
l=q[l]
if(!(l>=0&&l<r))return A.a(s,l)
j=s[l]
B.a.j(g,A.t5(j,p.y)-p.z)
B.a.j(g,A.t5(B.b.I(j,1),p.y)-p.z)}else{if(!(l<k))return A.a(q,l)
i=q[l]*2
if(!(i>=0&&i<r))return A.a(s,i)
B.a.j(g,s[i])
l=i+1
if(!(l<r))return A.a(s,l)
B.a.j(g,s[l])}}}},
cl(a,b){var s,r,q
t.f8.a(a)
if(a==null||b>=a.length)s=0
else{s=a.length
if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b-1
if(!(q>=0&&q<s))return A.a(a,q)
q=r-a[q]
s=q}return s},
dl(){var s=this
if(s.w)return s.cl(s.d,s.at++)
return s.cl(s.c,s.as)},
hT(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.length,d=e+1,c=new Int32Array(d)
for(s=g.y,r=g.b,q=t.f8,p=r!=null,o=g.d!=null,n=g.c!=null,m=0;m<e;++m){l=s.length
if(!(m<d))return A.a(c,m)
c[m]=l
switch(f[m]){case 0:g.b9(1)
if(p)++g.Q
if(n)++g.as
if(o)++g.at
break
case 3:l=g.Q++
q.a(r)
if(!p||l>=r.length)k=0
else{j=r.length
if(!(l<j))return A.a(r,l)
i=r[l];--l
if(!(l>=0&&l<j))return A.a(r,l)
k=i-r[l]}g.b9(k)
g.as+=k
g.at+=k
break
case 1:k=g.dl();++g.as
g.b9(k)
if(p)++g.Q
break
case 2:g.dE()
if(p)++g.Q
break
case 4:l=g.Q++
q.a(r)
if(!p||l>=r.length)k=0
else{j=r.length
if(!(l<j))return A.a(r,l)
i=r[l];--l
if(!(l>=0&&l<j))return A.a(r,l)
k=i-r[l]}for(;k>0;--k){h=g.dl();++g.as
g.b9(h)}break
case 5:l=g.Q++
q.a(r)
if(!p||l>=r.length)k=0
else{j=r.length
if(!(l<j))return A.a(r,l)
i=r[l];--l
if(!(l>=0&&l<j))return A.a(r,l)
k=i-r[l]}for(;k>0;--k)g.dE()
break}}r=s.length
if(!(e<d))return A.a(c,e)
c[e]=r
r=g.x
B.a.j(s,r.length>>>1)
return new A.jB(f,new Int32Array(A.N(r)),new Int32Array(A.N(s)),c)},
dE(){var s,r,q,p,o,n,m=this
for(s=m.cl(m.c,m.as++),r=m.d,q=t.f8;s>0;--s){p=m.at++
q.a(r)
if(r==null||p>=r.length)p=0
else{o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
n=r[p];--p
if(!(p>=0&&p<o))return A.a(r,p)
p=n-r[p]}m.b9(p)}}}
A.ld.prototype={
$1(a){A.w(a)
return a===2||a===5},
$S:18}
A.jC.prototype={}
A.jA.prototype={
A(){var s,r,q,p,o,n,m,l
for(s=this.a,r=s.length,q=0,p=0;p<28;p+=7){o=this.b++
if(!(o<r))return A.a(s,o)
n=s[o]
q=(q|B.b.aw(n&127,p))>>>0
if(n<128)return q}for(m=268435456,l=4;l<10;++l){o=this.b++
if(!(o<r))return A.a(s,o)
n=s[o]
q+=(n&127)*m
if(n<128)return q
m*=128}throw A.f(B.a1)},
aP(){var s,r=this,q=r.A(),p=r.a,o=r.b
if(q>p.length-o)throw A.f(B.bi)
s=B.R.eb(A.bU(p,o,o+q),!0)
r.b+=q
return s},
siD(a){this.b=A.w(a)}}
A.jD.prototype={}
A.em.prototype={$iaF:1,
gak(){return this.a},
gaV(){return this.b},
gaK(){return this.e}}
A.el.prototype={
aJ(a){var s,r,q,p,o,n,m,l,k=this
t.dl.a(a)
s=A.A(t.N,t.O)
r=k.c
if(r!=null)s.m(0,"$id",r)
r=k.e
q=new A.c1(k.a,k.d,r)
for(p=a.c,o=a.d;q.b<r;){n=q.A()
m=q.A()
if(!(n<p.length))return A.a(p,n)
l=p[n]
if(!(m<o.length))return A.a(o,m)
s.m(0,l,o[m])}return s},
aZ(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.r,f=new A.c1(h.a,h.f,g),e=h.b===1
if(e)B.a.j(a.c,a.b>>>1)
for(s=!e,r=a.c,q=0,p=0;f.b<g;){o=f.A()
n=o&7
m=o>>>3
if(n===1)for(l=0;l<m;++l){k=f.A()
j=f.A()
i=k>>>1
q+=(k&1)===0?i:-i-1
i=j>>>1
p+=(j&1)===0?i:-i-1
if(s)B.a.j(r,a.b>>>1)
a.be(q,p)}else if(n===2)for(l=0;l<m;++l){k=f.A()
j=f.A()
i=k>>>1
q+=(k&1)===0?i:-i-1
i=j>>>1
p+=(j&1)===0?i:-i-1
a.be(q,p)}}B.a.j(r,a.b>>>1)},
$ibR:1,
ga_(){return this.b}}
A.eb.prototype={
be(a,b){var s,r,q=this,p=q.b,o=q.a,n=o.length
if(p+2>n){s=new Float64Array(n*2)
B.x.R(s,0,p,o)
q.a=s
p=s}else p=o
o=q.b
n=q.b=o+1
p.$flags&2&&A.r(p)
r=p.length
if(!(o<r))return A.a(p,o)
p[o]=a
q.b=n+1
if(!(n<r))return A.a(p,n)
p[n]=b}}
A.c1.prototype={
A(){var s,r,q,p,o,n,m,l
for(s=this.a,r=s.length,q=0,p=0;p<28;p+=7){o=this.b++
if(!(o<r))return A.a(s,o)
n=s[o]
q=(q|B.b.aw(n&127,p))>>>0
if(n<128)return q}for(m=268435456,l=4;l<10;++l){o=this.b++
if(!(o<r))return A.a(s,o)
n=s[o]
q+=(n&127)*m
if(n<128)return q
m*=128}throw A.f(B.a1)},
ac(a){var s=this.A(),r=this.b
if(s>this.c-r)throw A.f(B.aE)
return s},
aP(){var s=this,r=s.ac(0),q=s.b,p=B.R.ea(A.bU(s.a,q,q+r))
s.b+=r
return p},
T(a,b){var s,r=this
switch(b){case 0:r.A()
break
case 1:r.b+=8
break
case 2:s=r.ac(0)
r.b+=s
break
case 5:r.b+=4
break}}}
A.er.prototype={
gcf(){var s=this.a
return B.d.ah(s,"http://")||B.d.ah(s,"https://")},
fW(){var s=this,r=s.r
return r==null?s.r=s.aT().b_(new A.jO(),new A.jP(s),t.iM):r},
b0(a,b,c){var s=0,r=A.a5(t.p),q,p=this,o
var $async$b0=A.a6(function(d,e){if(d===1)return A.a2(e,r)
for(;;)switch(s){case 0:s=3
return A.C(p.aD(a,b,c),$async$b0)
case 3:o=e
if(o==null)o=new Uint8Array(0)
q=o
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$b0,r)},
aD(a,b,a0){var s=0,r=A.a5(t.C),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d,c
var $async$aD=A.a6(function(a1,a2){if(a1===1)return A.a2(a2,r)
for(;;)switch(s){case 0:s=3
return A.C(p.fW(),$async$aD)
case 3:e=a2
if(a<e.f||a>e.r){q=null
s=1
break}o=A.vd(a,b,a0)
n=e.a
m=p.w,l=e.b,k=e.d,j=A.q(m).i("aJ<1>"),i=0
case 4:if(!(i<4)){s=6
break}h=A.vc(n,o)
if(h==null){q=null
s=1
break}g=h.b
s=g>0?7:8
break
case 7:if(o>=h.a+g){q=null
s=1
break}m=h.d
if(m===0){q=new Uint8Array(0)
s=1
break}d=A
s=9
return A.C(p.aG(e.c+h.c,m),$async$aD)
case 9:q=d.es(a2,e.e)
s=1
break
case 8:g=h.c
n=m.h(0,g)
s=n==null?10:11
break
case 10:d=A
c=A
s=13
return A.C(p.aG(l+g,h.d),$async$aD)
case 13:s=12
return A.C(c.es(a2,k),$async$aD)
case 12:n=d.qY(a2)
m.m(0,g,n)
case 11:if(m.a>48){f=new A.aJ(m,j).gp(0)
if(!f.l())A.au(A.an())
m.a3(0,f.gn())}case 5:++i
s=4
break
case 6:q=null
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$aD,r)},
e7(){this.f=null},
aT(){var s=0,r=A.a5(t.iM),q,p=this,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aT=A.a6(function(a,b){if(a===1)return A.a2(b,r)
for(;;)switch(s){case 0:s=3
return A.C(p.aG(0,16384),$async$aT)
case 3:h=b
g=h.length
f=!0
if(g>=127)if(A.bu(B.C.E(h,0,7),0,null)==="PMTiles"){if(7>=g){q=A.a(h,7)
s=1
break}f=h[7]!==3}if(f)throw A.f(B.bg)
f=new A.jQ(A.cb(h,0,null))
o=f.$1(8)
n=f.$1(16)
if(97>=g){q=A.a(h,97)
s=1
break}m=h[97]
l=o+n
e=A
d=A
s=l<=g?5:7
break
case 5:b=A.bU(h,o,l)
s=6
break
case 7:s=8
return A.C(p.aG(o,n),$async$aT)
case 8:case 6:s=4
return A.C(d.es(b,m),$async$aT)
case 4:l=e.qY(b)
k=f.$1(40)
f=f.$1(56)
if(98>=g){q=A.a(h,98)
s=1
break}j=h[98]
if(100>=g){q=A.a(h,100)
s=1
break}i=h[100]
if(101>=g){q=A.a(h,101)
s=1
break}q=new A.cv(l,k,f,m,j,i,h[101])
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$aT,r)},
aG(a,b){var s=0,r=A.a5(t.p),q,p=this,o,n,m,l,k,j
var $async$aG=A.a6(function(c,d){if(c===1)return A.a2(d,r)
for(;;)switch(s){case 0:if(!p.gcf()){o=p.f
q=(o==null?p.f=new A.iw(p.a):o).iG(a,b)
s=1
break}o=p.d
n=p.a
m=t.N
m=A.uT(p.c,m,m)
l=a+b
m.m(0,"range","bytes="+a+"-"+(l-1))
m.m(0,"accept-encoding","identity")
s=3
return A.C(o.eE(n,m,B.bd),$async$aG)
case 3:k=d
o=k.a
if(o!==206&&o!==200)throw A.f(A.qE(o,n))
j=k.b
q=o===200&&j.length>b?A.bU(j,a,B.b.G(l,0,j.length)):j
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$aG,r)}}
A.jO.prototype={
$1(a){return t.iM.a(a)},
$S:96}
A.jP.prototype={
$2(a,b){A.b6(a)
t.l.a(b)
this.a.r=null
A.qt(a,b)},
$S:97}
A.jQ.prototype={
$1(a){var s=this.a
return s.getUint32(a,!0)+s.getUint32(a+4,!0)*4294967296},
$S:24}
A.jN.prototype={
$0(){var s,r,q,p,o,n,m,l
for(s=this.b,r=this.a,q=s.length,p=0,o=1,n=0;n<10;++n){m=r.a++
if(!(m<q))return A.a(s,m)
l=s[m]
p+=(l&127)*o
if(l<128)return p
o*=128}throw A.f(B.a1)},
$S:7}
A.cv.prototype={}
A.eN.prototype={
gk(a){return this.d}}
A.bY.prototype={}
A.lq.prototype={
bj(a){var s,r,q,p,o,n=this.a
B.a.j(n,a)
s=n.length-1
for(;s>0;s=r){r=B.b.I(s-1,1)
if(!(r<n.length))return A.a(n,r)
q=n[r]
p=q.e
p===$&&A.h()
o=a.e
o===$&&A.h()
if(p>=o)break
if(!(s>=0&&s<n.length))return A.a(n,s)
n[s]=q}B.a.m(n,s,a)},
iC(){var s,r,q,p,o,n,m,l,k,j=this.a,i=B.a.gt(j)
if(0>=j.length)return A.a(j,-1)
s=j.pop()
r=j.length
if(r!==0){for(q=0;;q=k){p=q*2+1
o=p+1
n=s.e
n===$&&A.h()
if(p<r){if(!(p<j.length))return A.a(j,p)
m=j[p].e
m===$&&A.h()
m=m>n}else m=!1
if(m){if(!(p<j.length))return A.a(j,p)
n=j[p].e
n===$&&A.h()
l=n
k=p}else{l=n
k=q}if(o<r){if(!(o<j.length))return A.a(j,o)
n=j[o].e
n===$&&A.h()
n=n>l}else n=!1
if(n)k=o
if(k===q)break
if(!(k>=0&&k<j.length))return A.a(j,k)
n=j[k]
if(!(q>=0&&q<j.length))return A.a(j,q)
j[q]=n}B.a.m(j,q,s)}return i}}
A.l6.prototype={}
A.b2.prototype={}
A.l5.prototype={
$0(){var s,r=this.a,q=J.n(r),p=q.h(r,2)
p.toString
A.w(p)
s=q.h(r,3)
s.toString
A.w(s)
r=q.h(r,4)
r.toString
return new A.aK(p,s,A.w(r),0)},
$S:98}
A.l4.prototype={
$1(a){var s=J.S(this.a,a)
s.toString
return A.aj(s)},
$S:6}
A.dX.prototype={}
A.dY.prototype={}
A.eF.prototype={}
A.e9.prototype={}
A.eE.prototype={}
A.ea.prototype={}
A.cd.prototype={
ap(){return"ClusterQuestion."+this.b}}
A.dW.prototype={}
A.az.prototype={}
A.hq.prototype={
b2(){var s=this.b
return[this.a,"labels",A.b([s.a,s.b,s.c,s.gaM(),this.c.bN()],t.G)]}}
A.hp.prototype={}
A.hl.prototype={
b2(){return[this.a,"built",this.c.bN()]}}
A.hn.prototype={
q(a){return this.a}}
A.eC.prototype={
b2(){var s=this.c
return[this.a,"failed",A.b([s.a,s.b],t.G)]}}
A.e8.prototype={
b2(){var s,r,q,p,o=A.b([],t.D)
for(s=this.b,r=s.length,q=0;q<s.length;s.length===r||(0,A.j)(s),++q){p=s[q]
o.push([p.a,p.b,p.c,p.d,p.e,p.f])}return[this.a,"found",o]}}
A.e_.prototype={
b2(){return[this.a,"zoom",this.b]}}
A.dh.prototype={
b2(){var s,r,q,p,o,n=A.b([],t.bo)
for(s=this.b,r=s.length,q=t.G,p=0;p<s.length;s.length===r||(0,A.j)(s),++p){o=s[p]
n.push(A.b([o.a,o.b,o.c],q))}return[this.a,"members",n]}}
A.fv.prototype={}
A.ho.prototype={}
A.oy.prototype={
$2(a,b){var s=this.a
return s>=a&&s<b},
$S:19}
A.mC.prototype={
$2(a,b){var s=this
return a>=s.a&&a<=s.b&&b>=s.c&&b<=s.d},
$S:19}
A.mA.prototype={
$8(a,b,c,d,e,f,g,h){var s=new A.mB(),r=s.$6(e,f,g,h,a,b),q=s.$6(e,f,g,h,c,d),p=s.$6(a,b,c,d,e,f),o=s.$6(a,b,c,d,g,h)
return r>0!==q>0&&p>0!==o>0},
$S:99}
A.mB.prototype={
$6(a,b,c,d,e,f){return(c-a)*(f-b)-(d-b)*(e-a)},
$S:22}
A.oz.prototype={
$3(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.a,a6=a9*2,a7=a5.length
if(!(a6<a7))return A.a(a5,a6)
s=a5[a6];++a6
if(!(a6<a7))return A.a(a5,a6)
r=a5[a6]
a6=a8*2
if(!(a6>=0&&a6<a7))return A.a(a5,a6)
q=a5[a6]-s;++a6
if(!(a6<a7))return A.a(a5,a6)
p=a5[a6]-r
a6=b0*2
if(!(a6<a7))return A.a(a5,a6)
o=a5[a6]-s;++a6
if(!(a6<a7))return A.a(a5,a6)
n=a5[a6]-r
m=Math.sqrt(q*q+p*p)
l=Math.sqrt(o*o+n*n)
if(m<0.000001||l<0.000001){a5=a4.b
B.a.j(a5,s)
B.a.j(a5,r)
return}q/=m
p/=m
o/=l
n/=l
k=q*o+p*n
if(Math.abs(k)>Math.cos(0.08726646259971647)){a5=a4.b
B.a.j(a5,s)
B.a.j(a5,r)
return}j=Math.min(a4.c,Math.min(m*0.2,l*0.2))
i=q+o
h=p+n
g=Math.sqrt(i*i+h*h)
f=j/Math.sqrt((1+k)/2)/g
i=s+i*f
h=r+h*f
e=s+q*j-i
d=r+p*j-h
c=s+o*j-i
b=r+n*j-h
a=Math.atan2(e*b-d*c,e*c+d*b)
a0=Math.max(2,B.c.ae(Math.abs(a)/0.5235987755982988-0.000001))
for(a5=a4.b,a1=0;a1<=a0;++a1){a2=a*a1/a0
a9=Math.cos(a2)
a3=Math.sin(a2)
B.a.j(a5,i+e*a9-d*a3)
B.a.j(a5,h+e*a3+d*a9)}},
$S:42}
A.oE.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=this.a,h=a*2,g=i.length
if(!(h<g))return A.a(i,h)
s=i[h];++h
if(!(h<g))return A.a(i,h)
r=i[h]
h=b*2
if(!(h>=0&&h<g))return A.a(i,h)
q=i[h];++h
if(!(h<g))return A.a(i,h)
p=i[h]
o=Math.sqrt(s*s+r*r)
n=Math.sqrt(q*q+p*p)
h=Math.cos(0.6108652381980153)
if(n>0&&!(s*q+r*p<h*o*n)&&o<2*n)if(n>=2*o){m=p
l=q}else{l=s+q
m=r+p}else{m=r
l=s}k=Math.sqrt(l*l+m*m)
i=this.b
h=k===0
g=h?0:l/k
i.$flags&2&&A.r(i)
j=i.length
if(!(c<j))return A.a(i,c)
i[c]=g
g=c+1
h=h?0:m/k
if(!(g<j))return A.a(i,g)
i[g]=h},
$S:42}
A.cN.prototype={
ap(){return"LineJoin."+this.b}}
A.dv.prototype={
ap(){return"LineCap."+this.b}}
A.b3.prototype={
ap(){return"_Join."+this.b}}
A.ej.prototype={}
A.lb.prototype={
cM(a,b){var s,r,q,p=this,o=p.Q
if(o>0&&o+a>16e3)p.cE()
p.es(a)
o=p.as
s=o+b
r=p.x
q=r.length
if(s>q){q=Math.max(s,q*2)
q=new Uint16Array(q)
B.aq.R(q,0,o,r)
p.x=q}},
es(a){var s=this,r=s.Q,q=(r+a)*2,p=s.f,o=p.length
if(q>o){o=Math.max(q,o*2)
o=new Float32Array(o)
B.o.R(o,0,r*2,p)
s.f=o
r=o}else r=p
p=s.a
if(p&&q>s.r.length){r=Math.max(q,r.length)
r=new Float32Array(r)
B.o.R(r,0,s.Q*2,s.r)
s.r=r}if(p&&B.b.F(q,2)>s.w.length){r=B.c.F(Math.max(q,s.f.length),2)
r=new Uint8Array(r)
B.C.R(r,0,s.Q,s.w)
s.w=r}if(s.b&&q>s.d.length){r=Math.max(q,s.f.length)
r=new Float32Array(r)
B.o.R(r,0,s.Q*2,s.d)
s.d=r}if(s.c&&q>s.e.length){r=Math.max(q,s.f.length)
r=new Float32Array(r)
B.o.R(r,0,s.Q*2,s.e)
s.e=r}},
cE(){var s,r,q,p,o,n,m=this,l=null,k=m.a
if(k&&(m.Q&1)===1){m.es(1)
s=m.f
r=m.Q
q=r*2
s.$flags&2&&A.r(s)
p=s.length
if(!(q>=0&&q<p))return A.a(s,q)
s[q]=0
o=q+1
if(!(o<p))return A.a(s,o)
s[o]=0
s=m.r
s.$flags&2&&A.r(s)
p=s.length
if(!(q<p))return A.a(s,q)
s[q]=0
if(!(o<p))return A.a(s,o)
s[o]=0
s=m.w
s.$flags&2&&A.r(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=2
if(m.b){s=m.d
s.$flags&2&&A.r(s)
if(!(q<s.length))return A.a(s,q)
s[q]=0}if(m.c){s=m.e
s.$flags&2&&A.r(s)
p=s.length
if(!(q<p))return A.a(s,q)
s[q]=0
if(!(o<p))return A.a(s,o)
s[o]=0}m.Q=r+1}if(m.as>0){s=new Float32Array(A.N(A.iz(m.f,0,m.Q*2)))
r=k?new Float32Array(A.N(A.iz(m.r,0,m.Q*2))):l
q=new Uint16Array(A.N(A.rg(m.x,0,m.as)))
p=m.b?new Float32Array(A.N(A.iz(m.d,0,m.Q*2))):l
o=m.c?new Float32Array(A.N(A.iz(m.e,0,m.Q*2))):l
k=k?new Uint8Array(A.N(A.bU(m.w,0,m.Q))):l
n=m.y
n=n.length===0?l:new Uint16Array(A.N(A.rg(n,0,m.z)))
B.a.j(m.at,new A.ej(n,s,r,q,p,o,k))}m.z=m.as=m.Q=0}}
A.ix.prototype={
dY(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
t.L.a(a3)
s=a2-a1
if(s<3||s>65e3)return
r=A.bG(a0,a1*2,a2*2)
q=!a.c
if(!q||a.d){p=a.fp(r,a3)
r=p.a
a3=p.b
s=r.length/2|0
if(s<3||s>65e3)return}o=A.qs(r,a3)
if(o.length===0)return
n=!q||a.d?a.hb(r,o):B.c6
q=a.a
m=n.length
q.cM(s+m,o.length+m*3)
l=q.Q
k=q.f
j=l*2
for(m=s*2,i=r.length,h=k.$flags|0,g=0;g<m;++g,j=f){f=j+1
if(!(g<i))return A.a(r,g)
e=r[g]
h&2&&A.r(k)
if(!(j>=0&&j<k.length))return A.a(k,j)
k[j]=e}d=q.x
c=q.as
for(m=o.length,i=d.$flags|0,g=0;g<m;++g,c=b){b=c+1
h=o[g]
i&2&&A.r(d)
if(!(c<d.length))return A.a(d,c)
d[c]=l+h}if(a.b)a.hp(l,s,a3)
q.Q+=s
q.as=c
if(n.length!==0)a.fC(l,r,n)},
fp(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
t.L.a(b)
s=t.n
r=A.b([],s)
q=A.b([],t.X)
p=a.length
o=p/2|0
for(n=this.d,m=this.c,l=0;k=b.length,l<=k;++l){j=l===0
if(j)i=0
else{h=l-1
if(!(h>=0))return A.a(b,h)
i=b[h]}g=l<k?b[l]:o
k=A.b([],s)
for(f=i*2,h=g*2;f<h;++f){if(!(f>=0&&f<p))return A.a(a,f)
k.push(a[f])}e=m?A.qu(k,0,!0):k
if(n)e=A.qu(e,4096,!1)
if(e.length<6){if(j)return new A.e(new Float64Array(0),B.U)
continue}if(l>0)B.a.j(q,r.length/2|0)
B.a.v(r,e)}return new A.e(new Float64Array(A.N(r)),q)},
hb(a,b){var s,r,q,p,o,n,m,l,k,j,i
t.L.a(b)
s=A.b([],t.oZ)
for(r=this.d,q=this.c,p=a.length,o=0;o+2<b.length;o+=3)for(n=0;n<3;){m=o+n
l=b.length
if(!(m<l))return A.a(b,m)
k=b[m];++n
m=o+n%3
if(!(m<l))return A.a(b,m)
j=b[m]
m=k*2+1
if(!(m>=0&&m<p))return A.a(a,m)
i=a[m]
m=j*2+1
if(!(m>=0&&m<p))return A.a(a,m)
if(i!==a[m])continue
if(q&&i===0)B.a.j(s,new A.J(k,j,-32768))
if(r&&i===4096)B.a.j(s,new A.J(k,j,32767))}return s},
fC(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
t.lK.a(a1)
s=this.a
r=s.f
q=s.x
p=s.Q
o=s.as
for(n=a1.length,m=a0.length,l=r.$flags|0,k=q.$flags|0,j=0;j<n;++j,o=b){i=a1[j]
h=i.a
g=i.b
f=p*2
e=h*2
if(!(e>=0&&e<m))return A.a(a0,e)
e=a0[e]
d=g*2
if(!(d>=0&&d<m))return A.a(a0,d)
d=a0[d]
l&2&&A.r(r)
c=r.length
if(!(f>=0&&f<c))return A.a(r,f)
r[f]=(e+d)/2;++f
if(!(f<c))return A.a(r,f)
r[f]=i.c
b=o+1
k&2&&A.r(q)
i=q.length
if(!(o<i))return A.a(q,o)
q[o]=a+h
o=b+1
if(!(b<i))return A.a(q,b)
q[b]=a+g
b=o+1
if(!(o<i))return A.a(q,o)
q[o]=p;++p}s.Q=p
s.as=o},
hp(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h
t.L.a(c)
s=this.a
r=s.y
q=r.length
p=s.z
o=p+b*2
if(q<o){q=Math.max(o,q*2)
q=new Uint16Array(q)
B.aq.R(q,0,p,r)
s.y=q
r=q}n=s.z
for(q=c.length,p=r.$flags|0,m=0;m<=q;++m){if(m===0)l=0
else{o=m-1
if(!(o>=0))return A.a(c,o)
l=c[o]}k=m<q?c[m]:b
for(j=l;j<k;){i=n+1
p&2&&A.r(r)
o=r.length
if(!(n>=0&&n<o))return A.a(r,n)
r[n]=a+j
n=i+1;++j
h=j<k?j:l
if(!(i>=0&&i<o))return A.a(r,i)
r[i]=a+h}}s.z=n}}
A.iy.prototype={
$1(a){var s=this.b
return this.a?a>=s:a<=s},
$S:27}
A.jg.prototype={
dX(g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9=this
if(g6==null)g6=f9.b
f9.z=g7==null?2:g7
f9.Q=g8==null?1.05:g8
s=g2-g1
if(s<2)return
if(s>1800){r=g1+1800-1
s=g9==null
q=0
if(!s)for(p=g1+1,o=g0.length;p<=r;++p){n=p*2
if(!(n>=0&&n<o))return A.a(g0,n)
m=g0[n]
l=n-2
if(!(l>=0&&l<o))return A.a(g0,l)
k=m-g0[l]
l=n+1
if(!(l<o))return A.a(g0,l)
l=g0[l];--n
if(!(n>=0&&n<o))return A.a(g0,n)
j=l-g0[n]
q+=Math.sqrt(k*k+j*j)}f9.cr(g0,g1,r+1,g3,g4,g6,g7,g8,g9,h0)
f9.cr(g0,r,g2,g3,g4,g6,g7,g8,s?null:g9+q*h0,h0)
return}f9.r=g9
f9.w=h0
o=f9.at
if(s*2>o.length)s=f9.at=new Float64Array(s*4)
else s=o
i=g3*g3
for(o=s.$flags|0,n=g0.length,m=s.length,l=g2-1,p=g1,h=0;p<g2;++p){g=p*2
if(!(g>=0&&g<n))return A.a(g0,g)
f=g0[g];++g
if(!(g<n))return A.a(g0,g)
e=g0[g]
if(h>0){g=h*2
d=g-2
if(!(d>=0&&d<m))return A.a(s,d)
k=f-s[d];--g
if(!(g>=0&&g<m))return A.a(s,g)
j=e-s[g]
c=k*k+j*j
if(c!==0)g=c<i&&p!==l
else g=!0
if(g)continue}g=h*2
o&2&&A.r(s)
if(!(g<m))return A.a(s,g)
s[g]=f;++g
if(!(g<m))return A.a(s,g)
s[g]=e;++h}if(h<2)return
f9.a.cM(h*32+18,h*96+54)
f9.f=0
f9.ax=f9.ay=-1
if(g5){for(;;){o=!1
if(h>2){n=h*2
l=n-2
if(!(l>=0&&l<m))return A.a(s,l)
l=s[l]
if(0>=m)return A.a(s,0)
if(l===s[0]){o=n-1
if(!(o>=0&&o<m))return A.a(s,o)
o=s[o]
if(1>=m)return A.a(s,1)
o=o===s[1]}}if(!o)break;--h}if(h<3)return
o=h*2
if(0>=m)return A.a(s,0)
n=s[0]
s.$flags&2&&A.r(s)
if(!(o>=0&&o<m))return A.a(s,o)
s[o]=n;++o
if(1>=m)return A.a(s,1)
n=s[1]
if(!(o<m))return A.a(s,o)
s[o]=n;++h}b=g6===B.am?1.05:f9.z
a=f9.Q
a0=h-1
if(g5){o=a0*2
n=o-2
if(!(n>=0&&n<m))return A.a(s,n)
a1=s[n];--o
if(!(o>=0&&o<m))return A.a(s,o)
a2=s[o]
if(0>=m)return A.a(s,0)
o=s[0]
if(1>=m)return A.a(s,1)
a3=A.qR(a1,a2,o,s[1])
a4=a3.a
a5=a3.b}else{a1=0
a2=0
a4=0
a5=0}for(o=g4===B.al,n=g4===B.ak,l=g6.a,g=g6===B.bF,a6=g5,a7=a6,a8=0,a9=0,b0=!1,b1=0,b2=0,p=0;p<h;++p,a7=!0,a6=!0){d=p<a0
b3=d||g5
if(d){b4=p*2+2
if(!(b4<m))return A.a(s,b4)
b5=s[b4]}else{if(2>=m)return A.a(s,2)
b5=s[2]}if(d){b4=p*2+3
if(!(b4<m))return A.a(s,b4)
b6=s[b4]}else{if(3>=m)return A.a(s,3)
b6=s[3]}if(a6){b2=a5
b1=a4}if(a7){a9=a2
a8=a1
b0=!0}b4=p*2
if(!(b4<m))return A.a(s,b4)
a1=s[b4];++b4
if(!(b4<m))return A.a(s,b4)
a2=s[b4]
if(b3){b7=A.qR(a1,a2,b5,b6)
a4=b7.a
a5=b7.b}else{a5=b2
a4=b1}if(!a6){b2=a5
b1=a4}b8=b1+a4
b9=b2+a5
b4=b8*b8+b9*b9
c0=Math.sqrt(b4)
if(c0>0){b8/=c0
b9/=c0}c1=b1*a4+b2*a5
c2=b8*a4+b9*a5
c3=c2!==0?1/c2:1/0
c4=Math.sqrt(Math.max(0,2-2*c2))
c5=c2<$.tE()&&b0&&b3
c6=b1*a5-b2*a4>0
c7=Math.min(c3,2)
c8=b8*c7
c9=b9*c7
d0=B.c.G((c3-3)/5,0,1)
if(c5&&p>0){d1=a1-a8
d2=a2-a9
d3=Math.sqrt(d1*d1+d2*d2)
if(d3>240){d4=120/d3
d5=a1-B.c.L(d1*d4)
d6=a2-B.c.L(d2*d4)
k=d5-a8
j=d6-a9
f9.f=f9.f+Math.sqrt(k*k+j*j)
f9.aa(d5,d6,b1,b2,0,0,b1,b2)
a9=d6
a8=d5}}d7=b0&&b3
if(d7)if(g)d8=B.au
else{if(!(l<8))return A.a(B.aJ,l)
d9=B.aJ[l]
d8=d9}else if(g5)d8=B.ad
else{if(n)d9=B.aa
else d9=o?B.aw:B.ad
d8=d9}if(d7&&d8===B.aa)if(c3<a)d8=B.Y
else if(c3<=2)d8=B.ac
if(d8===B.Y&&c3>b)d8=B.ab
if(d8===B.ab){if(c3>2)d8=B.av
if(c3<b)d8=B.Y}if(b0){k=a1-a8
j=a2-a9
f9.f=f9.f+Math.sqrt(k*k+j*j)}A:{if(B.Y===d8){f9.aa(a1,a2,b8*c3,b9*c3,0,0,c8,c9)
break A}if(B.av===d8){if(c3>100){e0=-a4
e1=-a5}else{k=b1-a4
j=b2-a5
b4=Math.sqrt(b4)
c4=Math.sqrt(k*k+j*j)
d9=c6?-1:1
d4=c3*b4/c4*d9
e0=-b9*d4
e1=b8*d4}f9.aa(a1,a2,e0,e1,0,0,c8+(e0-c8)*d0,c9+(e1-c9)*d0)
b4=-e0
c4=-e1
f9.aa(a1,a2,b4,c4,0,0,c8+(b4-c8)*d0,c9+(c4-c9)*d0)
break A}if(B.ab===d8||B.ac===d8){e2=-Math.sqrt(c3*c3-1)
e3=c6?e2:0
e4=c6?0:e2
if(b0)f9.aa(a1,a2,b1,b2,e3,e4,c8,c9)
if(d8===B.ac){e5=B.c.M(2*c4*180/3.141592653589793/20)
for(b4=a4-b1,c4=a5-b2,e6=1.0904+c1*(-3.2452+c1*(3.55645-c1*1.43519)),e7=0.848013+c1*(-1.06021+c1*0.215638),d9=-c8,e8=-c9,e9=1;e9<e5;++e9){f0=e9/e5
if(f0!==0.5){f1=f0-0.5
f0+=f0*f1*(f0-1)*(e6*f1*f1+e7)}f2=b4*f0+b1
f3=c4*f0+b2
f4=Math.sqrt(f2*f2+f3*f3)
d4=(c6?-1:1)/f4
f9.d=c6?d9:c8
f9.e=c6?e8:c9
f5=c6?1:0
f9.bc(f9.aq(a1,a2,f2*d4,f3*d4,f5),c6)}}if(b3)f9.aa(a1,a2,a4,a5,-e3,-e4,c8,c9)
break A}if(B.ad===d8){if(!b0)f9.dB(a1,a2,b8,b9,c8,c9,!1)
f9.aa(a1,a2,b8,b9,0,0,c8,c9)
if(b0)f9.dB(a1,a2,b8,b9,c8,c9,!0)
break A}if(B.aw===d8){d4=b0?1:-1
f9.aa(a1,a2,b8,b9,d4,d4,c8,c9)
break A}if(B.au===d8){f9.aa(a1,a2,b1,b2,0,0,b1,b2)
f9.ax=f9.ay=-1
f9.aa(a1,a2,a4,a5,0,0,a4,a5)
break A}if(B.aa===d8){if(b0){f6=c8+(b1-c8)*d0
f7=c9+(b2-c9)*d0
f9.aa(a1,a2,b1,b2,0,0,f6,f7)
f9.d=f6
f9.e=f7
f9.da(a1,a2,b1,b2,3.141592653589793,-1)}if(b3){f6=c8+(a4-c8)*d0
f7=c9+(a5-c9)*d0
f9.d=f6
f9.e=f7
f9.da(a1,a2,a4,a5,3.141592653589793,1)
f9.ax=f9.ay=-1
f9.aa(a1,a2,a4,a5,0,0,f6,f7)}}}if(c5&&d){d1=b5-a1
d2=b6-a2
f8=Math.sqrt(d1*d1+d2*d2)
if(f8>240){d4=120/f8
d5=a1+B.c.L(d1*d4)
d6=a2+B.c.L(d2*d4)
k=d5-a1
j=d6-a2
f9.f=f9.f+Math.sqrt(k*k+j*j)
f9.aa(d5,d6,a4,a5,0,0,a4,a5)
a2=d6
a1=d5}}}},
cr(a,b,c,d,e,f,g,h,i,j){return this.dX(a,b,c,d,e,!1,f,g,h,i,j)},
hP(a,b,c,d,e){var s=null
return this.dX(a,b,c,d,B.G,e,s,s,s,s,0)},
bc(a,b){var s,r,q,p,o,n=this,m=n.ax
if(m>=0&&n.ay>=0){s=n.a
r=s.x
q=s.as
p=q+1
r.$flags&2&&A.r(r)
o=r.length
if(!(q<o))return A.a(r,q)
r[q]=m
q=p+1
if(!(p<o))return A.a(r,p)
r[p]=a
m=n.ay
if(!(q<o))return A.a(r,q)
r[q]=m
s.as=q+1}if(b)n.ay=a
else n.ax=a},
dB(a,b,c,d,e,f,g){var s,r,q,p,o,n=this
n.d=e
n.e=f
s=n.aq(a,b,c,d,0)
r=n.a
q=r.w
p=g?3:4
q.$flags&2&&A.r(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=p
n.bc(s,!1)
o=n.aq(a,b,-c,-d,1)
r=r.w
q=g?5:6
r.$flags&2&&A.r(r)
if(!(o>=0&&o<r.length))return A.a(r,o)
r[o]=q
n.bc(o,!0)},
aa(a,b,c,d,e,f,g,h){var s=this
s.d=g
s.e=h
s.bc(s.aq(a,b,c+d*e,d-c*e,0),!1)
s.bc(s.aq(a,b,-c+d*f,-d-c*f,1),!0)},
da(a,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c?0:0.5,e=g.bd(a,a0,0,0,0.5,!0),d=Math.max(1,B.c.ae(a3/0.5235987755982988)),c=a3/d*a4,b=1/Math.cos(c/2)
g.bd(a,a0,a1,a2,f,!0)
for(s=0;s<d;++s){r=c*(s+0.5)
q=Math.cos(r)*b
p=Math.sin(r)*b
g.bd(a,a0,a1*q-a2*p,a1*p+a2*q,f,!0)}o=a3*a4
q=Math.cos(o)
p=Math.sin(o)
g.bd(a,a0,a1*q-a2*p,a1*p+a2*q,f,!0)
o=g.a
n=o.x
m=o.as
for(l=n.$flags|0,k=e+1,j=e+2,s=0;s<=d;++s,m=i){i=m+1
l&2&&A.r(n)
h=n.length
if(!(m<h))return A.a(n,m)
n[m]=e
m=i+1
if(!(i<h))return A.a(n,i)
n[i]=k+s
i=m+1
if(!(m<h))return A.a(n,m)
n[m]=j+s}o.as=m},
bd(a,b,c,d,e,f){var s,r,q,p,o,n,m=this,l=m.a,k=l.Q,j=k*2,i=l.f
i.$flags&2&&A.r(i)
s=i.length
if(!(j>=0&&j<s))return A.a(i,j)
i[j]=a
r=j+1
if(!(r<s))return A.a(i,r)
i[r]=b
i=l.r
i.$flags&2&&A.r(i)
s=i.length
if(!(j<s))return A.a(i,j)
i[j]=c
if(!(r<s))return A.a(i,r)
i[r]=d
i=l.w
if(f)s=2
else s=e<0.5?0:1
i.$flags&2&&A.r(i)
if(!(k>=0&&k<i.length))return A.a(i,k)
i[k]=s
if(l.b){q=m.r
i=l.d
s=q==null
p=m.f
o=s?p:(q+p*m.w)*256
i.$flags&2&&A.r(i)
n=i.length
if(!(j<n))return A.a(i,j)
i[j]=o
s=s?e:p
if(!(r<n))return A.a(i,r)
i[r]=s}if(l.c){i=l.e
s=m.d
i.$flags&2&&A.r(i)
p=i.length
if(!(j<p))return A.a(i,j)
i[j]=s
s=m.e
if(!(r<p))return A.a(i,r)
i[r]=s}l.Q=k+1
return k},
aq(a,b,c,d,e){return this.bd(a,b,c,d,e,!1)},
hQ(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
if(a6-a5<2)return
a3.d=a3.e=a3.f=0
a3.r=null
for(s=a3.a,r=a4.length,q=a5;p=q+1,p<a6;q=p){o=q*2
if(!(o<r))return A.a(a4,o)
n=a4[o]
m=o+1
if(!(m<r))return A.a(a4,m)
l=a4[m]
m=o+2
if(!(m<r))return A.a(a4,m)
k=a4[m]
o+=3
if(!(o<r))return A.a(a4,o)
j=a4[o]
i=k-n
h=j-l
g=Math.sqrt(i*i+h*h)
if(g===0)continue
f=-h/g
e=i/g
s.cM(4,6)
d=a3.aq(n,l,f,e,0)
o=-f
m=-e
c=a3.aq(n,l,o,m,1)
b=a3.aq(k,j,f,e,0)
a=a3.aq(k,j,o,m,1)
a0=s.x
a1=s.as
a2=a1+1
a0.$flags&2&&A.r(a0)
m=a0.length
if(!(a1<m))return A.a(a0,a1)
a0[a1]=d
a1=a2+1
if(!(a2<m))return A.a(a0,a2)
a0[a2]=c
a2=a1+1
if(!(a1<m))return A.a(a0,a1)
a0[a1]=b
a1=a2+1
if(!(a2<m))return A.a(a0,a2)
a0[a2]=c
a2=a1+1
if(!(a1<m))return A.a(a0,a1)
a0[a1]=a
if(!(a2<m))return A.a(a0,a2)
a0[a2]=b
s.as=a2+1}}}
A.b_.prototype={
siB(a){this.e=t.gE.a(a)}}
A.kr.prototype={
eR(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.d,r=s.ax,q=i.x,p=i.e,o=t.X,n=0;n<r.length;++n){m=r[n]
if(m.c!==p)continue
m=m.d
l=q.h(0,m)
if(l==null){l=A.b([],o)
q.m(0,m,l)
m=l}else m=l
B.a.j(m,n)}for(r=s.ch,q=i.y,n=0;n<r.length;++n){m=r[n].b
if(m.b!==p)continue
m=m.c
l=q.h(0,m)
if(l==null){l=A.b([],o)
q.m(0,m,l)
m=l}else m=l
B.a.j(m,n)}if(i.w)for(s=s.ay,r=s.length,q=i.a,k=0;k<s.length;s.length===r||(0,A.j)(s),++k){j=s[k]
if(j instanceof A.bF)p=j.db!=null
else p=!1
if(p)q.j(0,j.b)}},
gcb(){var s=this,r=s.b
return r===$?s.b=new A.ja(s.f,s.r,B.cA,A.A(t.N,t.i)):r},
hv(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
t.lL.a(a)
s=this.f
if(s==null)return
for(r=a.length,q=this.d.ch,p=0;p<a.length;a.length===r||(0,A.j)(a),++p){o=a[p]
n=o.a
if(n<0||o.c.length===0)continue
if(!(n>=0&&n<q.length))return A.a(q,n)
m=q[n]
l=A.ou(o.c)
k=m.z?l.toUpperCase():l
j=A.xs(new A.ar(k))
i=o.f!=null
n=A.pU(k,m.at)
h=m.ax
if(h==null)h=1.15
g=i?60:m.k2
f=m.ay
A:{if(B.aV===f){e=j?1:-1
break A}if(B.aW===f){e=j?-1:1
break A}if(B.eT===f){e=j?1:-1
break A}if(B.eU===f){e=j?-1:1
break A}e=0
break A}o.as=A.tn(s,k,e,n,h,g,i,m.y,m.w)}},
hU(m8,m9,n0,n1,n2,n3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6=this,m7=null
t.mm.a(m8)
s=m6.d
r=s.ax
q=t.bQ
p=A.ag(r.length,m7,!1,q)
o=t.N
n=t.S
m=A.ag(r.length,0,!1,n)
l=A.ag(r.length,m7,!1,q)
k=A.b([],t.fw)
j=A.b([],t.oM)
q=t.aB
i=A.A(n,q)
h=A.A(n,q)
g=A.A(n,t.lc)
f=m9>=n0
e=f?0.75:2
q=s.e.a
d=q.length!==0?B.b.cj(512,Math.min(m9,30)):0
c=d>0?4096/d:0
b=f?0:2
a=n1>m9?n1:m9
a0=m6.ch=B.b.a0(1,a-m9)
a1=a+s.cy
n=m6.gcb()
n.d=!1
a2=new A.kB(a1,f)
a3=m6.z
a3.a=a1
a4=new A.kD(p,k,a3,A.A(o,t.ct),m,l)
for(a5=J.B(m8),a6=a1+1,a7=t.O,a8=s.ch,a9=t.gw,b0=m6.Q,b1=b0.c,b2=t.Y,b3=c>0,b4=t.n,b5=m6.a,b6=n3===0,b7=6.283185307179586*(n3+0.5),b8=m6.as,b9=m6.at,c0=t.X,c1=t.s,c2=s.c,c3=t.c3,c4=m6.e,s=s.CW,c5=m6.y,c6=m6.x;a5.l();){c7=a5.gn()
c8=A.b([],c0)
c9=c6.h(0,c7.gak())
if(c9==null)c9=B.U
d0=c9.length
d1=0
for(;d1<c9.length;c9.length===d0||(0,A.j)(c9),++d1){d2=c9[d1]
if(!(d2>=0&&d2<r.length))return A.a(r,d2)
d3=r[d2]
if(a2.$2(d3.cx,d3.cy))c8.push(d2)}c9=A.b([],c0)
d0=c5.h(0,c7.gak())
if(d0==null)d0=B.U
d3=d0.length
d1=0
for(;d1<d0.length;d0.length===d3||(0,A.j)(d0),++d1){d4=d0[d1]
if(!(d4>=0&&d4<a8.length))return A.a(a8,d4)
d5=a8[d4].b
if(a2.$2(d5.z,d5.Q))c9.push(d4)}if(c8.length===0&&c9.length===0)continue
d6=4096/c7.gaV()
d0=s.length
if(c4<d0){if(!(c4>=0))return A.a(s,c4)
d7=s[c4]}else d7=m7
d8=d7==null||d7 instanceof A.cg?m7:d7.cF(c7.gak())
d0=c7.gaK()
d3=A.b([],c0)
for(d5=c8.length,d1=0;d1<c8.length;c8.length===d5||(0,A.j)(c8),++d1){d2=c8[d1]
if(!(d2>=0&&d2<r.length))return A.a(r,d2)
if(r[d2].b==null)d3.push(d2)}c9=A.b([new A.J(d0,d3,c9)],c3)
for(d0=c8.length,d1=0;d1<c8.length;c8.length===d0||(0,A.j)(c8),++d1){d2=c8[d1]
if(!(d2>=0&&d2<r.length))return A.a(r,d2)
d9=r[d2].b
if(d9!=null)c9.push(new A.J(m6.f7(c7,d9,d8),A.b([d2],c0),B.U))}for(c8=c9.length,d0=d8!=null,d1=0;d1<c9.length;c9.length===c8||(0,A.j)(c9),++d1){d3=c9[d1]
e0=d3.b
e1=d3.c
for(d3=J.B(d3.a),d5=J.R(e1),e2=J.R(e0);d3.l();){e3={}
e4=d3.gn()
e5=e4.aJ(c7)
if(d0&&e5.h(0,d8)!=null)e5.m(0,"$id",e5.h(0,d8))
a3.sa8(e5)
e6=e4.ga_()
A:{if(1===e6){e7="Point"
break A}if(2===e6){e7="LineString"
break A}e7="Polygon"
break A}a3.c=e7
e3.a=!1
e3.b=d6
e8=new A.kC(e3,m6,e4)
e9=new A.kE(e3,m6,e8)
a3.sis(new A.kx(e3,m6,e8,m9,n2,n3))
for(e7=e2.gp(e0),f0=e4 instanceof A.dF;e7.l();){f1=e7.gn()
if(f1>>>0!==f1||f1>=r.length)return A.a(r,f1)
f2=r[f1]
f3=f2.f
B:{if(B.a_===f3||B.ah===f3){f4=e4.ga_()===3
break B}if(B.Q===f3){f4=!0
break B}if(B.P===f3){f4=f2.x?e4.ga_()===3:e4.ga_()!==1
break B}f4=m7}if(!f4||!f2.e.$1(a3))continue
f5=f2.a
if(f5!=null){e9.$0()
if(f5.r){f4=m6.c.h(0,A.y2(a3.b.h(0,"$id")))
a3.scW(f4==null?B.e:f4)}f4=f5.a.$1(a3)
if(!(typeof f4=="number"))if(typeof f4=="string")f4=A.M(f4)
else if(A.G(f4))f4=f4?1:0
else f4=m7
if(f4==null)f4=0
f6=Math.max(0,f4)
f4=f5.b.$1(a3)
if(!(typeof f4=="number"))if(typeof f4=="string")f4=A.M(f4)
else if(A.G(f4))f4=f4?1:0
else f4=m7
if(f4==null)f4=0
f7=Math.max(0,f4)
f8=A.aV(f5.c.$1(a3))
if(f8==null)f8=B.eL
B.a.a2(b8)
B.a.a2(b9)
for(f9=0;f9<b1.length-1;){B.a.j(b8,b1[f9]);++f9
if(!(f9<b1.length))return A.a(b1,f9)
B.a.j(b9,b1[f9])}f4=g.h(0,f1)
if(f4==null){f4=f5.d
g0=B.b.a0(1,m9)
g1=new Float64Array(256)
g2=new Float64Array(256)
g3=new Float64Array(256)
g4=new Float64Array(256)
g5=new Float64Array(256)
g6=new Float64Array(256)
g7=new Float64Array(256)
g8=new Float64Array(256)
f4=new A.fF(f1,c2,f4,-g0/8192,new A.aQ(g1),new A.aQ(g2),new A.aQ(g3),new A.aQ(g4),new A.aQ(g5),new A.aQ(g6),new A.aQ(g7),new A.aQ(g8),new A.aQ(new Float64Array(256)),A.b([],c0),A.b([],c1))
g.m(0,f1,f4)
f1=f4}else f1=f4
f4=b0.a
g0=f5.e.$1(a3)
if(!(typeof g0=="number"))if(typeof g0=="string")g0=A.M(g0)
else if(A.G(g0))g0=g0?1:0
else g0=m7
if(g0==null)g0=0
g1=B.b.a0(1,m9)
g9=3.141592653589793-b7/g1
g2=Math.cos(Math.atan(0.5*(Math.exp(g9)-Math.exp(-g9))))
g3=f5.f
h0=g3==null?m7:g3.$1(a3)
C:{if(typeof h0=="string"){g3=h0.length!==0
h1=h0}else{h1=m7
g3=!1}if(g3){g3=h1
break C}g3=m7
break C}f1.hO(0,f4,b8,b9,f6,f7,f8,g3,g0/(40075016.68557849*g2)*g1*4096)
a3.scW(B.e)
continue}h2=a4.$2(f1,f2)
if(f3===B.a_){e8.$0()
f4=h2.c
if(f4==null){f1=b5.u(0,f1)
f4=B.b.a0(1,m9)
f4=h2.c=new A.ix(A.rk(!1,!1,!1),f1,b6,n3===f4-1)
f1=f4}else f1=f4
m6.f_(f1,e3.b,b)
continue}e9.$0()
if(f3===B.Q){h3=h2.e
if(h3==null){h3=A.b([],b4)
h2.siB(h3)}h4=new A.kw(m6,h3)
for(f9=0;f9<b1.length-1;){h5=b1[f9]*2;++f9
h6=b1[f9]*2
for(h7=h5;h7<h6;h7+=2)h4.$1(h7)
f1=!1
if(e4.ga_()===3)if(h6-h5>=6){f1=b0.a
f4=f1.length
if(!(h5<f4))return A.a(f1,h5)
g0=f1[h5]
g1=h6-2
if(!(g1>=0&&g1<f4))return A.a(f1,g1)
if(g0===f1[g1]){g0=h5+1
if(!(g0<f4))return A.a(f1,g0)
g0=f1[g0]
g1=h6-1
if(!(g1>=0&&g1<f4))return A.a(f1,g1)
g1=g0!==f1[g1]
f1=g1}else f1=!0}if(f1)h4.$1(h5)}continue}h8=h2.d
if(h8==null){f1=new Float64Array(512)
h8=h2.d=new A.jg(A.rk(!0,f2.w,f2.y),f2.as,f2.z,f1)}for(f1=f2.x,f4=f2.Q,g0=f2.ay,g1=f2.ax,g2=f2.at,g3=f2.r,g4=f2.ch,g5=g0==null,g6=g1==null,g7=g2==null,g8=g4==null,f9=0;f9<b1.length-1;f9=h9){h5=b1[f9]
h9=f9+1
h6=b1[h9]
if(e4.ga_()===2){i0=f4&&f0?e4.a:m7
i1=i0!=null&&i0.length>f9*2+1
i2=b0.a
if(b3)i2=A.tf(i2,h5,h6,c)
i3=b3?0:h5
i4=b3?i2.length/2|0:h6
i5=g8?m7:g4.$1(a3)
D:{if("round"===i5){i6=B.ak
break D}if("square"===i5){i6=B.al
break D}if("butt"===i5){i6=B.G
break D}i6=g3
break D}i7=g7?m7:g2.$1(a3)
E:{if("round"===i7){i8=B.aF
break E}if("bevel"===i7){i8=B.am
break E}if("miter"===i7){i8=B.S
break E}i8=m7
break E}i9=g6?m7:g1.$1(a3)
if(!(typeof i9=="number"))if(typeof i9=="string")i9=A.M(i9)
else if(A.G(i9))i9=i9?1:0
else i9=m7
if(i9==null)i9=m7
j0=g5?m7:g0.$1(a3)
if(!(typeof j0=="number"))if(typeof j0=="string")j0=A.M(j0)
else if(A.G(j0))j0=j0?1:0
else j0=m7
if(j0==null)j0=m7
if(i1){j1=f9*2
if(!(j1<i0.length))return A.a(i0,j1)
j1=i0[j1]}else j1=f4?0:m7
if(i1){j2=f9*2+1
if(!(j2<i0.length))return A.a(i0,j2)
j2=i0[j2]/d6}else j2=0
h8.cr(i2,i3,i4,e,i6,i8,i9,j0,j1,j2)
continue}j3=h6-h5
if(j3<3)continue
i3=m6.ax
h3=j3+1
if(i3.length<h3*2)i3=m6.ax=new Float64Array(h3*4)
i4=j3*2
B.x.Y(i3,0,i4,b0.a,h5*2)
i3=m6.ax
i6=i3.length
if(0>=i6)return A.a(i3,0)
i8=i3[0]
i3.$flags&2&&A.r(i3)
if(!(i4>=0&&i4<i6))return A.a(i3,i4)
i3[i4]=i8;++i4
if(1>=i6)return A.a(i3,1)
i8=i3[1]
if(!(i4<i6))return A.a(i3,i4)
i3[i4]=i8
if(b3)j4=A.tf(i3,0,h3,c)
else j4=i3
if(b3)h3=j4.length/2|0
if(f1)h8.hQ(j4,0,h3)
else h8.hP(j4,0,h3,e,!0)}}for(e7=d5.gp(e1);e7.l();){f0=e7.gn()
j5={}
if(f0>>>0!==f0||f0>=a8.length)return A.a(a8,f0)
j6=a8[f0]
f1=j6.b
if(!f1.d.$1(a3))continue
j5.a=null
j7=A.yo(f1.e.$1(a3))
j8=j5.a=j7.a
j9=j7.b
f4=f1.f
k0=f4==null?"":A.Q(f4.$1(a3))
if(A.ou(j8).length===0&&!B.d.u(j8,A.P(57599))&&k0.length===0)continue
k1=A.u(f1.r.$1(a3))
k2=B.d.ah(k1,"line")
f7=(a8.length-1-f0)*4096
k3=A.x7(j6,a3)
f4=f1.at.$1(a3)
if(!(typeof f4=="number"))if(typeof f4=="string")f4=A.M(f4)
else if(A.G(f4))f4=f4?1:0
else f4=m7
k4=(f4==null?0:f4)*3.141592653589793/180
f4=f1.ax
if(f4.gk(0)===0&&j9==null)k5=m7
else{g0=A.A(o,a7)
for(g1=f4.$ti,f4=new A.a8(f4,f4.gk(0),g1.i("a8<y.E>")),g1=g1.i("y.E");f4.l();){g2=f4.d
if(g2==null)g2=g1.a(g2)
if(B.d.ah(g2,"$geometry:")){g3=$.pv.h(0,g2)
g3=g3==null?m7:g3.$1(a3)}else g3=a3.b.h(0,g2)
g0.m(0,g2,g3)}if(j9!=null)g0.m(0,"$format",j9)
k5=g0}if(e4.ga_()===3&&!k2){e9.$0()
for(f1=A.yI(b0),f4=f1.length,g0=f7+k3,k6=0;k6<f1.length;f1.length===f4||(0,A.j)(f1),++k6){g1=f1[k6]
k7=g1.a
k8=g1.b
if(k7<0||k8<0||k7>=4096||k8>=4096)continue
g1=new A.bb(f0,g0,j5.a,k7,k8,m7,k0,k4,!1,!0)
g1.sa8(k5)
B.a.j(j,g1)}continue}if(e4.ga_()===1){if(k2)continue
e9.$0()
for(f0=m6.dD(f0,f7+k3,j5.a,k0,k4),f1=f0.$ti,f0=new A.d8(f0.a(),f1.i("d8<1>")),f1=f1.c;f0.l();){f4=f0.b
if(f4==null)f4=f1.a(f4)
f4.sa8(k5)
B.a.j(j,f4)}continue}e9.$0()
k9=Math.max(0,B.c.ae(f1.z-a1))
f4=k1==="line-center"
l0=f4?1/0:f1.w*8/B.b.a0(1,k9)/a0
l1=a3.a
a3.a=a6
g0=j6.c
g9=g0.$1(a3)
if(!(typeof g9=="number"))if(typeof g9=="string"){g1=A.M(g9)
g9=g1}else{if(A.G(g9))g1=g9?1:0
else g1=m7
g9=g1}l2=g9!=null&&isFinite(g9)?g9:16
a3.a=18
g9=g0.$1(a3)
if(!(typeof g9=="number"))if(typeof g9=="string"){g0=A.M(g9)
g9=g0}else{if(A.G(g9))g0=g9?1:0
else g0=m7
g9=g0}l3=g9!=null&&isFinite(g9)?g9:l2
a3.a=l1
l4=l3*4096/512/a0
if(k2&&j5.a.length!==0&&!f1.x){g0=A.b([],b2)
for(f9=0;f9<b1.length-1;){g1=b0.a
g2=b1[f9]*2;++f9
g0.push(new Float32Array(A.N(new Float64Array(g1.subarray(g2,A.bm(g2,b1[f9]*2,g1.length))))))}f1=f1.as==null?50:k3
g1=j5.a
g2=n.ev(j6,g1,j9,l2)
g3=j6.cD
if(g3==null)g3=0.7853981633974483
l5=new A.cP(0,f7+f1,g1,l0,g2*l4,l4,g3,k5,g0,k0)
if(k1==="line"&&g0.length!==0){f1=i.h(0,f0)
if(f1==null){f1=A.b([],a9)
i.m(0,f0,f1)
f0=f1}else f0=f1
J.fm(f0,l5)}else B.a.v(j,m6.fU(f0,l5,f4))
continue}if(!k2){l6=b0.a
for(f1=f1.as==null,f4=l6.length,f9=0;f9<b1.length-1;++f9){l7=b1[f9]*2
if(!(l7<f4))return A.a(l6,l7)
k7=l6[l7]
g0=l7+1
if(!(g0<f4))return A.a(l6,g0)
k8=l6[g0]
if(k7<0||k8<0||k7>=4096||k8>=4096)continue
g0=f1?50:k3
g0=new A.bb(f0,f7+g0,j5.a,k7,k8,m7,k0,k4,!1,!1)
g0.sa8(k5)
B.a.j(j,g0)}continue}l8=j5.a.length===0&&!f1.y
if(k0.length===0)l9=0
else{g0=n.c.h(0,k0)
g0=g0==null?m7:g0.a
if(g0==null)g0=0
g1=j6.k3.$1(a3)
if(!(typeof g1=="number"))if(typeof g1=="string")g1=A.M(g1)
else if(A.G(g1))g1=g1?1:0
else g1=m7
l9=g0*(g1==null?1:g1)*l4/24}g0=j5.a
g0=g0.length===0?0:n.ev(j6,g0,j9,l2)*l4
m0=Math.max(g0,l9)
if(k1==="line"&&j5.a.length!==0){f4=h.h(0,f0)
if(f4==null){f4=A.b([],a9)
h.m(0,f0,f4)
f0=f4}else f0=f4
f1=f1.as==null?50:k3
f4=j5.a
g0=j6.cD
if(g0==null)g0=0.7853981633974483
J.fm(f0,new A.cP(k4,f7+f1,f4,l0,m0,l4,g0,k5,m6.dO(),k0))
continue}f1=m6.dO()
g0=j6.cD
if(g0==null)g0=0.7853981633974483
A.pM(f1,f4,l4,m0,g0,m6.ch,new A.ky(j5,j,f0,f7,j6,k3,k0,l8,k4,k5),l0,j5.a.length!==0)}}}}for(s=new A.bL(h,h.$ti.i("bL<1,2>")).gp(0),r=t.nE;s.l();){m1={}
n=s.d
n.toString
m1.a=null
m1.a=n.a
m2=A.A(o,r)
for(n=A.to(n.b),a5=n.length,d1=0;d1<n.length;n.length===a5||(0,A.j)(n),++d1){i2=n[d1]
A.pM(i2.x,!1,i2.f,i2.e,i2.r,m6.ch,new A.kz(m1,m2,i2,j),i2.d,!0)}}for(s=new A.bL(i,i.$ti.i("bL<1,2>")).gp(0);s.l();){n=s.d
m3=n.a
m2=A.A(o,r)
for(n=A.to(n.b),a5=n.length,d1=0;d1<n.length;n.length===a5||(0,A.j)(n),++d1)B.a.v(j,m6.fV(m3,n[d1],m2))}m4=A.b([],t.hD)
B.a.aF(k,new A.kA())
for(s=k.length,d1=0;d1<k.length;k.length===s||(0,A.j)(k),++d1){h2=k[d1]
h3=h2.e
if(h3!=null&&h3.length!==0){r=new Float32Array(A.N(h3))
B.a.j(m4,new A.de(h2.a,new A.ej(m7,r,m7,new Uint16Array(0),m7,m7,m7),h2.b))}r=h2.c
if(r==null)m5=m7
else{r=r.a
r.cE()
r=r.at
m5=r}if(m5==null){r=h2.d
if(r==null)m5=m7
else{r=r.a
r.cE()
r=r.at
m5=r}}if(m5==null)continue
for(r=m5.length,o=h2.a,n=h2.b,k6=0;k6<m5.length;m5.length===r||(0,A.j)(m5),++k6)B.a.j(m4,new A.de(o,m5[k6],n))}m6.hv(j)
s=A.b([],t.dY)
for(r=new A.bM(g,g.r,g.e,g.$ti.i("bM<2>")),o=m6.w;r.l();){n=r.d
n=n.i9(q.length!==0?Math.max(B.b.cj(128,Math.min(m9,30)),2):0,o)
if(n!=null)s.push(n)}return new A.ca(o?m6.hB(m4,m9,a1):m7,m4,j,s)},
hB(a,b,c){var s
t.ke.a(a)
s=this.d
if(s.e.a.length===0)return A.qD(s,a,0,c)
return A.qD(s,a,Math.max(B.b.cj(128,Math.min(b,30)),2),c)},
f7(a,b,c){var s,r,q,p,o,n,m,l
t.u.a(b)
s=a.gaK()
r=A.uW(s.length,new A.kt(this,s,a,c,b),t.i)
q=s.length
p=J.qG(q,t.S)
for(o=0;o<q;++o)p[o]=o
B.a.aF(p,new A.ku(r))
n=A.b([],t.d)
for(m=p.length,l=0;l<p.length;p.length===m||(0,A.j)(p),++l){o=p[l]
if(!(o<s.length))return A.a(s,o)
n.push(s[o])}return n},
hr(a){var s,r,q,p,o=this.Q,n=o.a
for(o=o.b,s=n.length,r=n.$flags|0,q=0;q<o;++q){if(!(q<s))return A.a(n,q)
p=n[q]
r&2&&A.r(n)
n[q]=p*a}},
f_(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7={},a8=a6.Q,a9=a8.a,b0=a8.b,b1=a6.ax
if(b0>b1.length)b0=a6.ax=new Float64Array(b0*2)
else b0=b1
s=b4*b4
r=s*4
a7.a=0
a7.b=-1
b1=a6.ay
B.a.a2(b1)
q=new A.ks(a7,a6,b2,b0)
for(a8=a8.c,p=a9.length,o=b0.length,n=b0.$flags|0,m=0;m<a8.length-1;){l=a8[m];++m
k=a8[m]
j=a7.a
for(i=j,h=l;h<k;++h){g=h*2
if(!(g<p))return A.a(a9,g)
f=a9[g]*b3;++g
if(!(g<p))return A.a(a9,g)
e=a9[g]*b3
if(i>j){g=i*2
d=g-2
if(!(d>=0&&d<o))return A.a(b0,d)
c=f-b0[d];--g
if(!(g>=0&&g<o))return A.a(b0,g)
b=e-b0[g]
a=c*c+b*b
if(a===0||a<s)continue}g=i*2
n&2&&A.r(b0)
if(!(g<o))return A.a(b0,g)
b0[g]=f;++g
if(!(g<o))return A.a(b0,g)
b0[g]=e
a0=i+1
a7.a=a0
i=a0}a1=i-j
a2=0
if(a1>=3){g=i*2
d=g-2
if(!(d>=0&&d<o))return A.a(b0,d)
a3=b0[d];--g
if(!(g>=0&&g<o))return A.a(b0,g)
a4=b0[g]
for(h=j;h<i;++h,a4=e,a3=f){g=h*2
if(!(g<o))return A.a(b0,g)
f=b0[g];++g
if(!(g<o))return A.a(b0,g)
e=b0[g]
a2+=a3*e-f*a4}}a5=a2>0
if(a1<3||Math.abs(a2)*0.5<r){a7.a=j
if(a5)q.$0()
continue}if(a5){i=a7.b
if(i>=0){b2.dY(b0,i,j,b1)
B.a.a2(b1)}a7.b=j}else{i=a7.b
if(i>=0)B.a.j(b1,j-i)
else a7.a=j}}q.$0()},
dO(){var s,r,q,p,o,n=A.b([],t.Y)
for(s=this.Q,r=s.c,q=0;q<r.length-1;){p=s.a
o=r[q]*2;++q
n.push(new Float32Array(A.N(new Float64Array(p.subarray(o,A.bm(o,r[q]*2,p.length))))))}return n},
dD(a,b,c,d,e){return new A.cx(this.ha(a,b,c,d,e),t.an)},
ha(a,b,c,d,e){var s=this
return function(){var r=a,q=b,p=c,o=d,n=e
var m=0,l=2,k=[],j,i,h,g,f,a0,a1
return function $async$dD(a2,a3,a4){if(a3===1){k.push(a4)
m=l}for(;;)switch(m){case 0:a0=s.Q
a1=a0.a
j=a1.length,i=0
case 3:if(!(h=i+1,h<a0.b)){m=5
break}if(!(i<j)){A.a(a1,i)
m=1
break}g=a1[i]
if(!(h<j)){A.a(a1,h)
m=1
break}f=a1[h]
if(g<0||f<0||g>=4096||f>=4096){m=4
break}m=6
return a2.b=new A.bb(r,q,p,g,f,null,o,n,!1,!1),1
case 6:case 4:i+=2
m=3
break
case 5:case 1:return 0
case 2:return a2.c=k.at(-1),3}}}},
dk(a,b,c,d){var s
t.jT.a(d)
s=A.b([],t.oM)
A.pM(b.x,c,b.f,b.e,b.r,this.ch,new A.kv(d,b,s,a),b.d,!0)
return s},
fU(a,b,c){return this.dk(a,b,c,null)},
fV(a,b,c){return this.dk(a,b,!1,c)},
seM(a){this.c=t.gG.a(a)}}
A.kB.prototype={
$2(a,b){var s=this.a
if(b>s)s=this.b||a<s+1
else s=!1
return s},
$S:19}
A.kD.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=b.CW,h=i.length
if(h===0){h=j.a
if(!(a>=0&&a<h.length))return A.a(h,a)
s=h[a]
if(s==null){s=new A.b_(a,null)
B.a.m(h,a,s)
B.a.j(j.b,s)}return s}r=[]
for(q=j.c,p=0;p<i.length;i.length===h||(0,A.j)(i),++p){o=i[p]
if(B.d.ah(o,"$geometry:")){n=$.pv.h(0,o)
n=n==null?null:n.$1(q)}else n=q.b.h(0,o)
r.push(n)}m=""+a+"|"+B.a.ab(r,"\x01")
h=j.d
s=h.h(0,m)
if(s!=null)return s
l=B.a.u(i,"$id")?4096:64
q=j.e
if(!(a>=0&&a<q.length))return A.a(q,a)
n=q[a]
if(n>=l){h=j.f
if(!(a<h.length))return A.a(h,a)
h=h[a]
h.toString
return h}B.a.m(q,a,n+1)
q=A.A(t.N,t.O)
for(k=0;k<i.length;++k){if(!(k<r.length))return A.a(r,k)
n=r[k]
if(n!=null)q.m(0,i[k],n)}s=new A.b_(a,q)
B.a.m(j.f,a,s)
h.m(0,m,s)
B.a.j(j.b,s)
return s},
$S:101}
A.kC.prototype={
$0(){var s=this.a
if(s.a)return
s.a=!0
s=this.b.Q
s.b=0
B.a.a2(s.c)
this.c.aZ(s)},
$S:0}
A.kE.prototype={
$0(){var s,r
this.c.$0()
s=this.a
r=s.b
if(r!==1){this.b.hr(r)
s.b=1}},
$S:0}
A.kx.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
c.c.$0()
s=c.a.b/4096
r=B.b.a0(1,c.d)
q=A.b([],t.b)
for(p=c.b.Q,o=p.c,n=c.e,m=c.f,l=t.n,k=0;k<o.length-1;){j=A.b([],l)
if(!(k<o.length))return A.a(o,k)
i=o[k];++k
for(;;){if(!(k<o.length))return A.a(o,k)
if(!(i<o[k]))break
h=p.a
g=i*2
f=h.length
if(!(g<f))return A.a(h,g)
e=h[g];++g
if(!(g<f))return A.a(h,g)
d=3.141592653589793*(1-2*((m+h[g]*s)/r))
B.a.v(j,A.b([(n+e*s)/r*360-180,Math.atan((Math.exp(d)-Math.exp(-d))/2)*180/3.141592653589793],l));++i}q.push(j)}return q},
$S:102}
A.kw.prototype={
$1(a){var s,r,q,p=this.a.Q.a,o=p.length
if(!(a<o))return A.a(p,a)
s=p[a]
r=a+1
if(!(r<o))return A.a(p,r)
q=p[r]
if(s<0||q<0||s>=4096||q>=4096)return
p=this.b
B.a.j(p,s)
B.a.j(p,q)},
$S:30}
A.ky.prototype={
$4(a,b,c,d){var s=this,r=s.e.b.as==null?50:s.f,q=s.a.a,p=s.w,o=s.x
if(p)o=c+o
p=new A.bb(s.c,s.d+r,q,a,b,null,s.r,o,p,!0)
p.sa8(s.y)
return B.a.j(s.b,p)},
$S:23}
A.kz.prototype={
$4(a,b,c,d){var s,r=this,q=r.c
if(A.tv(r.b,q,a,b))return
s=new A.bb(r.a.a,q.b,q.c,a,b,null,q.y,q.a,!1,!0)
s.sa8(q.w)
B.a.j(r.d,s)},
$S:23}
A.kA.prototype={
$2(a,b){var s=t.ct
return s.a(a).a-s.a(b).a},
$S:104}
A.kt.prototype={
$1(a){var s,r=this,q=r.b
if(!(a<q.length))return A.a(q,a)
s=q[a].aJ(r.c)
q=r.d
if(q!=null&&s.h(0,q)!=null)s.m(0,"$id",s.h(0,q))
q=r.a.z
q.sa8(s)
q=A.D(r.e.$1(q))
return q==null?0:q},
$S:6}
A.ku.prototype={
$2(a,b){var s,r,q,p
A.w(a)
A.w(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.c.a6(q,s[b])
return p!==0?p:B.b.a6(a,b)},
$S:32}
A.ks.prototype={
$0(){var s=this,r=s.a,q=r.b
if(q>=0)s.c.dY(s.d,q,r.a,s.b.ay)
r.b=-1
B.a.a2(s.b.ay)},
$S:0}
A.kv.prototype={
$4(a,b,c,d){var s,r=this,q=r.a
if(q!=null&&A.tv(q,r.b,a,b))return
q=r.b
s=new A.bb(r.d,q.b,q.c,a,b,d,q.y,0,!1,!1)
s.sa8(q.w)
B.a.j(r.c,s)},
$S:23}
A.aK.prototype={
gaM(){var s=this.d,r=this.a
return s>r?s:r},
C(a,b){var s=this
if(b==null)return!1
return b instanceof A.aK&&b.a===s.a&&b.b===s.b&&b.c===s.c&&b.gaM()===s.gaM()},
gS(a){var s=this,r=s.a
return(r*4194304+s.b)*4194304+s.c+s.gaM()-r},
q(a){var s=this,r=s.a,q=""+r+"/",p=""+s.b,o=""+s.c
return s.gaM()>r?q+p+"/"+o+"@"+s.gaM():q+p+"/"+o}}
A.m2.prototype={
$3(a,b,c){var s,r,q=this.b,p=a*2,o=this.c,n=p+o,m=J.n(q),l=m.h(q,n),k=b*2,j=m.h(q,k+o)
n=m.h(q,n)
s=1-o
p+=s
r=m.h(q,p)+(m.h(q,k+s)-m.h(q,p))*((c-l)/(j-n))
q=t.n
p=this.a.a
if(o===0)B.a.v(p,A.b([c,r],q))
else B.a.v(p,A.b([r,c],q))},
$S:105}
A.hW.prototype={$iaF:1,
gak(){return this.a},
gaV(){return this.b},
gaK(){return this.c}}
A.hV.prototype={
aJ(a){return this.b},
aZ(a){var s,r,q,p,o,n,m,l=this.a===1
if(l)B.a.j(a.c,a.b>>>1)
for(s=this.c,r=s.length,l=!l,q=a.c,p=0;p<s.length;s.length===r||(0,A.j)(s),++p){o=s[p]
if(l)B.a.j(q,a.b>>>1)
for(n=J.n(o),m=0;m<n.gk(o);m+=2)a.be(n.h(o,m),n.h(o,m+1))}B.a.j(q,a.b>>>1)},
$ibR:1,
ga_(){return this.a}}
A.kL.prototype={
eh(a,b,c){var s,r=this,q=r.x,p=r.r
if((p==null?null:!p.gcf())===!0){p=r.w
p=p==null?null:!p.gcf()
s=p!==!1}else s=!1
if(q==null||s)return null
return q+"/"+r.c+"/"+a+"/"+b+"/"+c+r.e},
bL(a,b,c,d,e){var s=0,r=A.a5(t.C),q,p=this,o,n,m,l,k
var $async$bL=A.a6(function(f,g){if(f===1)return A.a2(g,r)
for(;;)switch(s){case 0:if(!p.b.ic(a,b,c)){q=new Uint8Array(0)
s=1
break}o=p.eh(a,b,c)
s=3
return A.C(p.az(a,b,c,d),$async$bL)
case 3:n=g
m=n.a
if(n.b&&o!=null&&m!=null&&!B.C.gB(m)){l=A.vJ()
k=A.q1(o,m).b_(new A.kO(),new A.kP(),t.H).bO(new A.kQ(p,o,l))
p.y.m(0,o,k)
if(l.b!==l)A.au(new A.ci("Local '' has already been initialized."))
l.b=k}q=m
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$bL,r)},
bh(a,b,c){var s=0,r=A.a5(t.H),q,p=this,o,n
var $async$bh=A.a6(function(d,e){if(d===1)return A.a2(e,r)
for(;;)switch(s){case 0:n=p.eh(a,b,c)
if(n==null){s=1
break}o=p.y.h(0,n)
s=3
return A.C(o instanceof A.E?o:A.ro(o,t.H),$async$bh)
case 3:s=4
return A.C(A.pQ(n),$async$bh)
case 4:case 1:return A.a3(q,r)}})
return A.a4($async$bh,r)},
az(a2,a3,a4,a5){var s=0,r=A.a5(t.cd),q,p=2,o=[],n=this,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$az=A.a6(function(a6,a7){if(a6===1){o.push(a7)
s=p}for(;;)switch(s){case 0:b=n.r
a=null
s=b!=null?3:4
break
case 3:a=b
h=n.b.d!=null
m=new A.kN(h,a2,a3,a4)
l=new A.kM(h)
k=n.w
s=k==null?5:6
break
case 5:a1=A
s=7
return A.C(m.$1(a),$async$az)
case 7:q=new a1.bl(a7,!0)
s=1
break
case 6:p=9
s=12
return A.C(m.$1(a),$async$az)
case 12:j=a7
if(l.$1(j)){q=new A.bl(j,!0)
s=1
break}p=2
s=11
break
case 9:p=8
a0=o.pop()
s=t.mA.b(A.aD(a0))?13:15
break
case 13:s=16
return A.C(m.$1(k),$async$az)
case 16:i=a7
if(l.$1(i)){q=new A.bl(i,!1)
s=1
break}throw a0
s=14
break
case 15:throw a0
case 14:s=11
break
case 8:s=2
break
case 11:a1=A
s=17
return A.C(m.$1(k),$async$az)
case 17:q=new a1.bl(a7,!0)
s=1
break
case 4:f=n.b.c?B.b.a0(1,a2)-1-a4:a4
s=18
return A.C(A.od(n.d,n.a,a2,a3,f,n.f,a5),$async$az)
case 18:e=a7
d=e.a
c=e.b
f=c.a
if(f===204){q=new A.bl(new Uint8Array(0),!1)
s=1
break}if(f===404){q=B.ep
s=1
break}if(f!==200)throw A.f(A.qE(f,d))
q=new A.bl(c.b,!0)
s=1
break
case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$az,r)}}
A.kO.prototype={
$1(a){},
$S:106}
A.kP.prototype={
$1(a){},
$S:16}
A.kQ.prototype={
$0(){var s=this.a.y,r=this.b,q=s.h(0,r),p=this.c,o=p.b
if(o===p)A.au(new A.ci("Local '' has not been initialized."))
if(q==o)s.a3(0,r)},
$S:17}
A.kN.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=s.d
return s.a?a.aD(r,q,p):a.b0(r,q,p)},
$S:107}
A.kM.prototype={
$1(a){var s
if(a!=null)s=this.a||!B.C.gB(a)
else s=!1
return s},
$S:108}
A.aQ.prototype={
aI(a,b){var s,r,q,p=this,o=p.b+2
if(o>p.a.length)p.by(o)
o=p.a
s=p.b
r=p.b=s+1
o.$flags&2&&A.r(o)
q=o.length
if(!(s<q))return A.a(o,s)
o[s]=a
p.b=r+1
if(!(r<q))return A.a(o,r)
o[r]=b},
ai(a,b,c,d){var s,r,q,p=this,o=p.b+4
if(o>p.a.length)p.by(o)
o=p.a
s=p.b
r=p.b=s+1
o.$flags&2&&A.r(o)
q=o.length
if(!(s<q))return A.a(o,s)
o[s]=a
s=p.b=r+1
if(!(r<q))return A.a(o,r)
o[r]=b
r=p.b=s+1
if(!(s<q))return A.a(o,s)
o[s]=c
p.b=r+1
if(!(r<q))return A.a(o,r)
o[r]=d},
by(a){var s,r=this.a,q=r.length*2
while(q<a)q*=2
s=new Float64Array(q)
B.x.R(s,0,this.b,r)
this.a=s},
gk(a){return this.b}}
A.j0.prototype={
j(a,b){var s=this,r=s.b,q=s.a,p=q.length
if(r===p){p=new Uint32Array(p*2)
B.p.R(p,0,r,q)
s.a=p
r=p}else r=q
q=s.b++
r.$flags&2&&A.r(r)
if(!(q<r.length))return A.a(r,q)
r[q]=b},
gk(a){return this.b}}
A.oS.prototype={
$1(a){var s,r=this.a,q=r.h(0,a)
if(q!=null)return q.a
s=new A.E($.I,t.ls)
r.m(0,a,new A.bX(s,t.hg))
this.b.$1([0,"fetch",a])
return s},
$S:109}
A.oJ.prototype={
$2(a,b){t.a2.a(b)},
$S:110}
A.oH.prototype={
$1(a){return this.a.$1(a.b2())},
$S:111}
A.oK.prototype={
$1(a){t.h.a(a)
this.a.gcb().sih(a)
return a},
$S:112}
A.p0.prototype={
$1(a){var s=this.a
return A.qv(a,s.f,s.w,s.r,s.x,s.cF(""))},
$S:113}
A.oL.prototype={
$0(){var s=0,r=A.a5(t.my),q,p=2,o=[],n=this,m,l,k,j
var $async$$0=A.a6(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:k=n.a
if(typeof k!="string"){q=n.b.$1(k)
s=1
break}p=4
s=7
return A.C(n.c.eC(k,n.d.e.c),$async$$0)
case 7:m=b
k=n.b.$1(B.v.ec(B.R.ea(m.b),null))
q=k
s=1
break
p=2
s=6
break
case 4:p=3
j=o.pop()
k=A.qv(null,null,null,null,!1,null)
q=k
s=1
break
s=6
break
case 3:s=2
break
case 6:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$$0,r)},
$S:114}
A.p1.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j=k.b
if(!(j instanceof A.cW))return
s=k.a
r=s.a
if(r!=null){q=r.r
if(q!=null)q.e7()
r=r.w
if(r!=null)r.e7()}r=j.f
q=k.c.e
p=r==null
o=A.xI(p?a:a+"\n"+r)
n=q.c
m=new A.h1()
l=B.d.ah(a,"pmtiles://")
l=l?A.qX(a,m,n):null
r=p?null:A.qX(r,m,n)
s.a=new A.kL(a,j.w,"tiles-"+o,m,".pbf",n,l,r,q.a,A.A(t.N,t.p8))
k.d.a2(0)
j=k.e
if((j.a.a&30)===0)j.hY()},
$S:115}
A.oN.prototype={
$3$fresh(a,b,c){var s=0,r=A.a5(t.C),q,p=this,o,n,m,l,k,j
var $async$$3$fresh=A.a6(function(d,e){if(d===1)return A.a2(e,r)
for(;;)switch(s){case 0:j=(a.a*4194304+a.b)*4194304+a.c
if(!c&&p.b.J(j)){o=p.b
n=o.a3(0,j)
o.m(0,j,n)
q=n
s=1
break}o=p.c
m=o.h(0,j)
if(m==null){l=new A.fs(A.b([],t.f7))
k=new A.oO(p.a,p.d,a,l,c,p.b,j).$0()
m=new A.eW(k,l,A.bh(t.S))
o.m(0,j,m)
k.b_(new A.oP(),new A.oQ(),t.H).bO(new A.oR(o,j,k))}o=b==null?-1:b
m.c.j(0,o)
q=m.a
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$$3$fresh,r)},
$2(a,b){return this.$3$fresh(a,b,!1)},
$S:116}
A.oO.prototype={
$0(){var s=0,r=A.a5(t.C),q,p=this,o,n,m
var $async$$0=A.a6(function(a,b){if(a===1)return A.a2(b,r)
for(;;)switch(s){case 0:m=p.a
s=m.a==null?3:4
break
case 3:s=5
return A.C(p.b.a,$async$$0)
case 5:case 4:o=p.c
s=6
return A.C(m.a.bL(o.a,o.b,o.c,p.d,p.e),$async$$0)
case 6:n=b
o=p.f
o.m(0,p.r,n)
if(o.a>24)o.a3(0,new A.aJ(o,A.q(o).i("aJ<1>")).gt(0))
q=n
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$$0,r)},
$S:117}
A.oP.prototype={
$1(a){t.C.a(a)},
$S:118}
A.oQ.prototype={
$1(a){},
$S:16}
A.oR.prototype={
$0(){var s=this.a,r=this.b,q=s.h(0,r)
q=q==null?null:q.a
if(q===this.c)s.a3(0,r)},
$S:17}
A.oI.prototype={
$1(a){var s,r,q
if(!this.a.u(0,a))return
this.b.j(0,a)
for(s=this.c,s=new A.bM(s,s.r,s.e,A.q(s).i("bM<2>"));s.l();){r=s.d
q=r.c
if(q.a3(0,a)&&q.gB(q))r.b.aB()}},
$S:30}
A.oU.prototype={
$2(a,b){var s=0,r=A.a5(t.jR),q,p=this
var $async$$2=A.a6(function(c,d){if(c===1)return A.a2(d,r)
for(;;)switch(s){case 0:s=3
return A.C(A.fk(new A.oV(p.a,p.e,a),new A.oW(b,p.c,p.d),new A.oX(p.b,a,b),t.C,t.g7),$async$$2)
case 3:q=d.a
s=1
break
case 1:return A.a3(q,r)}})
return A.a4($async$$2,r)},
$S:119}
A.oX.prototype={
$1(a){return this.a.$3$fresh(this.b,this.c,a)},
$S:120}
A.oW.prototype={
$1(a){var s,r,q,p
t.C.a(a)
r=this.a
if(r!=null&&this.b.u(0,r))throw A.f(B.ai)
if(a==null)return B.cM
if(a.length===0)return B.cL
try{r=this.c
if(r instanceof A.cW&&r.x)q=A.xV(a)
else{r=A.v1(a).a
q=new A.bg(r,A.q(r).i("bg<2>"))}s=q
return new A.d7(s)}catch(p){r=A.aD(p)
if(r instanceof A.W)return null
else if(t.b0.b(r))return null
else throw p}},
$S:121}
A.oV.prototype={
$0(){var s=0,r=A.a5(t.H),q=this,p,o,n,m
var $async$$0=A.a6(function(a,b){if(a===1)return A.a2(b,r)
for(;;)switch(s){case 0:o=q.c
n=o.a
m=o.b
o=o.c
q.b.a3(0,(n*4194304+m)*4194304+o)
p=q.a.a
o=p==null?null:p.bh(n,m,o)
s=2
return A.C(o instanceof A.E?o:A.ro(o,t.H),$async$$0)
case 2:return A.a3(null,r)}})
return A.a4($async$$0,r)},
$S:36}
A.oT.prototype={
$2(a,b){var s=0,r=A.a5(t.mm),q,p=this,o,n,m,l,k,j
var $async$$2=A.a6(function(c,d){if(c===1)return A.a2(d,r)
for(;;)switch(s){case 0:k=p.a
j=k.b
s=j!=null?3:4
break
case 3:s=5
return A.C(j,$async$$2)
case 5:q=d.b0(a.a,a.b,a.c)
s=1
break
case 4:j=p.b
o=j==null
if((o?null:j.cH(a.a,a.b,a.c))===!1){q=B.a3
s=1
break}j=a.a
n=Math.max(0,j-k.c)
m=new A.aK(j-n,B.b.bo(a.b,n),B.b.bo(a.c,n),0)
k=!o,o=p.c
case 6:s=8
return A.C(o.$2(m,b),$async$$2)
case 8:l=d
if(l!=null){q=m.a===j?l:A.yU(l,m,a)
s=1
break}if(!k||m.a===0){q=B.a3
s=1
break}m=new A.aK(m.a-1,B.b.I(m.b,1),B.b.I(m.c,1),0)
s=6
break
case 7:case 1:return A.a3(q,r)}})
return A.a4($async$$2,r)},
$1(a){return this.$2(a,null)},
$S:122}
A.oY.prototype={
$1(c0){var s=0,r=A.a5(t.c_),q,p=2,o=[],n=[],m=this,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$$1=A.a6(function(c1,c2){if(c1===1){o.push(c2)
s=p}for(;;)switch(s){case 0:b4=c0 instanceof A.eE
b5=b4?c0.b:null
if(b4){a=A.A(t.O,t.U)
for(b4=b5.length,a0=0;a0<b5.length;b5.length===b4||(0,A.j)(b5),++a0){a1=b5[a0]
a.m(0,a1.a,a1.b)}m.b.seM(a)
q=null
s=1
break}b4=c0 instanceof A.eF
a2=b4?c0.b:null
if(b4){m.c.$1(a2)
q=null
s=1
break}a3=c0 instanceof A.dY
if(a3)a4=c0.a
else a4=null
if(a3){m.d.$1(a4)
q=null
s=1
break}b4=c0 instanceof A.e9
if(b4){a5=c0.b
a6=c0.c}else{a5=null
a6=null}if(b4){a7=m.e.h(0,a5)
if(a7!=null&&(a7.a.a&30)===0)a7.bg(a6)
q=null
s=1
break}a8={}
l=null
a8.a=a8.b=null
a3=c0 instanceof A.dX
b4=null
a1=null
if(a3){l=c0.a
a9=c0.b
a8.b=a9
b0=c0.c
a8.a=b0
a1=b0
b4=a9}s=a3?3:4
break
case 3:b1=m.a
b1.c=a1
a1=m.f
a1.j(0,l)
p=6
k=0
s=9
return A.C(m.r.$2(b4,l),$async$$1)
case 9:j=c2
i=0
b4=m.b
h=new A.oZ(a8,b1,b4,j)
b1=m.w
s=b1!=null?10:11
break
case 10:s=12
return A.C(b1,$async$$1)
case 12:case 11:g=J.db(j)?new A.ca(null,B.an,B.aK,B.aL):h.$0()
if(J.id(j)&&b4.gcb().d&&m.x!=null){new A.p_(a8,m.x,h,m.y).$0()
b4=g.b
b1=g.d
g=new A.ca(g.a,b4,B.aK,b1)}b4=l
b1=g
q=new A.hl(b1,b4)
n=[1]
s=7
break
n.push(8)
s=7
break
case 6:p=5
b6=o.pop()
b4=A.aD(b6)
if(b4 instanceof A.df){b4=l
q=new A.eC(B.eV,b4)
n=[1]
s=7
break}else{f=b4
b4=l
b1=A.u(f)
q=new A.eC(new A.hn(b1,f instanceof A.W),b4)
n=[1]
s=7
break}n.push(8)
s=7
break
case 5:n=[2]
case 7:p=2
a1.a3(0,l)
m.z.a3(0,l)
s=n.pop()
break
case 8:case 4:e=null
b4=c0 instanceof A.ea
if(b4)e=c0
s=b4?13:14
break
case 13:p=16
a=e.a
b9=A
s=19
return A.C(m.r.$1(e.b),$async$$1)
case 19:b4=b9.yJ(c2,m.Q,m.as,e.c,e.d,e.e,e.f,e.r)
q=new A.e8(b4,a)
s=1
break
p=2
s=18
break
case 16:p=15
b7=o.pop()
a=e.a
q=new A.e8(B.c8,a)
s=1
break
s=18
break
case 15:s=2
break
case 18:case 14:d=null
b4=c0 instanceof A.dW
if(b4)d=c0
s=b4?20:21
break
case 20:c=d.c
p=23
b4=m.a.b
s=b4==null?26:28
break
case 26:c2=null
s=27
break
case 28:s=29
return A.C(b4,$async$$1)
case 29:c2=c2.x
case 27:b=c2
a=null
switch(d.b.a){case 0:b4=d.a
a1=b
if(a1==null)a1=null
else{b1=A.w(c)
b3=a1.f.h(0,b1)
a1=b3==null?null:b3.f+1}a=new A.e_(a1,b4)
break
case 1:b4=d.a
a1=b
a=new A.dh(A.rV(a1==null?null:a1.e6(c)),b4)
break
case 2:b4=d.a
a1=b
a=new A.dh(A.rV(a1==null?null:a1.ir(c,d.d,d.e)),b4)
break}a=a
q=a
s=1
break
p=2
s=25
break
case 23:p=22
b8=o.pop()
a=d.b===B.aB?new A.e_(null,d.a):new A.dh(B.c9,d.a)
q=a
s=1
break
s=25
break
case 22:s=2
break
case 25:case 21:case 1:return A.a3(q,r)
case 2:return A.a2(o.at(-1),r)}})
return A.a4($async$$1,r)},
$S:123}
A.oZ.prototype={
$0(){var s=this,r=s.a,q=r.b,p=s.b,o=p.b,n=r.a
o=o==null?Math.max(n,18):n
q=s.c.hU(s.d,q.a,o,q.gaM(),q.b,q.c)
r=r.b
p=p.b==null?1024:16777216
q.io(r.a,r.b,r.c,p)
return q},
$S:124}
A.p_.prototype={
$0(){var s=0,r=A.a5(t.a),q,p=this,o,n,m,l,k,j
var $async$$0=A.a6(function(a,b){if(a===1)return A.a2(b,r)
for(;;)switch(s){case 0:m=0
l=t.H
k=p.b
j=k.y
k=k.z
case 3:n=m
if(typeof n!=="number"){q=n.aO()
s=1
break}if(!(n<300&&j.a-k.a>0)){s=4
break}s=5
return A.C(A.uC(B.bc,l),$async$$0)
case 5:n=m
if(typeof n!=="number"){q=n.af()
s=1
break}m=n+1
s=3
break
case 4:o=p.c.$0()
p.d.$1(new A.hq(p.a.b,new A.ca(null,B.an,o.c,B.aL),0))
case 1:return A.a3(q,r)}})
return A.a4($async$$0,r)},
$S:125}
A.oM.prototype={
$1(a){t.c_.a(a)
if(a!=null)this.a.$1(a)},
$S:126}
A.oB.prototype={
$1(a){var s,r,q,p,o,n=null,m=A.aH(a).data,l=m==null?n:A.pz(t.dM.a(m))
m=this.a
s=m.a
if(s!=null){m=A.q(s)
m.c.a(l)
r=s.b
if(r>=4)A.au(s.f2())
if((r&1)!==0)s.ci(l)
else if((r&3)===0)s.ft().j(0,new A.d0(l,m.i("d0<1>")))
return n}r=t.cI
q=new A.dD(n,n,n,n,r)
m.a=q
m=this.b
m.postMessage(null)
p=l.length
if(p===0)o=n
else{if(0>=p)return A.a(l,0)
o=l[0]}A:{if("vmap glyphs"===o){p=A.ye()
break A}if("vmap shade"===o){p=A.yK()
break A}p=A.z7()
break A}p.$3(l,new A.oA(m),new A.dG(q,r.i("dG<1>")))},
$S:127}
A.oA.prototype={
$1(a){var s=A.b([],t.kG),r=a==null?null:A.pD(t.W.a(a),s)
this.a.postMessage(r,s)},
$S:14};(function aliases(){var s=J.cj.prototype
s.eP=s.q
s=A.y.prototype
s.cY=s.Y})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers._static_0,o=hunkHelpers._instance_2u,n=hunkHelpers._instance_0u,m=hunkHelpers._instance_1u,l=hunkHelpers.installStaticTearOff,k=hunkHelpers._instance_0i
s(J,"wL","uN",128)
r(A.bo.prototype,"ge9","u",12)
r(A.dq.prototype,"ge9","u",12)
q(A,"xD","vD",29)
q(A,"xE","vE",29)
q(A,"xF","vF",29)
p(A,"t8","xr",0)
s(A,"xG","x6",25)
o(A.E.prototype,"gff","fg",25)
var j
n(j=A.d_.prototype,"gdv","bB",0)
n(j,"gdw","bC",0)
n(j=A.dE.prototype,"gdv","bB",0)
n(j,"gdw","bC",0)
m(j=A.c3.prototype,"gh3","h4",14)
o(j,"gh7","h8",25)
n(j,"gh5","h6",0)
q(A,"xQ","wt",43)
q(A,"z1","vw",28)
l(A,"yK",3,null,["$3"],["fl"],21,0)
q(A,"y0","aA",131)
q(A,"pY","jJ",132)
m(A.h7.prototype,"gdC","ce",14)
q(A,"z0","tt",12)
k(A.eV.prototype,"gk","ac",7)
l(A,"ye",3,null,["$3"],["fh"],21,0)
m(A.bI.prototype,"gfG","de",14)
k(A.c1.prototype,"gk","ac",7)
l(A,"z7",3,null,["$3"],["i9"],21,0)
q(A,"yC","yX",8)
q(A,"yB","yT",8)
q(A,"yz","td",8)
q(A,"yD","z2",8)
q(A,"yw","xA",8)
q(A,"yx","xC",8)
q(A,"yy","xH",8)
q(A,"yA","yr",8)
q(A,"yF","py",18)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.pe,J.fR,A.ev,J.ba,A.i,A.dZ,A.U,A.cc,A.a0,A.y,A.k5,A.a8,A.ei,A.eG,A.eB,A.ex,A.e6,A.cX,A.be,A.aa,A.bV,A.ap,A.dj,A.c_,A.bO,A.kR,A.h3,A.e7,A.f0,A.jh,A.eh,A.bM,A.eg,A.dr,A.hP,A.eH,A.ez,A.hY,A.le,A.lP,A.bi,A.hK,A.i0,A.lM,A.eI,A.d8,A.aE,A.hs,A.eK,A.bZ,A.E,A.hA,A.cq,A.f1,A.hB,A.dE,A.eL,A.bk,A.c3,A.fa,A.hO,A.eO,A.eQ,A.di,A.fz,A.lu,A.lS,A.f9,A.bp,A.hE,A.h5,A.ey,A.hG,A.W,A.ad,A.ab,A.hZ,A.cU,A.bj,A.h2,A.c0,A.hh,A.hx,A.eu,A.fO,A.fs,A.df,A.h1,A.iw,A.ek,A.k6,A.al,A.z,A.cZ,A.bH,A.br,A.h7,A.bs,A.e1,A.kc,A.is,A.iv,A.fG,A.kX,A.bC,A.bN,A.j_,A.fp,A.cr,A.pn,A.hg,A.ki,A.jc,A.kW,A.kF,A.kJ,A.dC,A.kp,A.hi,A.fq,A.ij,A.dH,A.lw,A.cY,A.aW,A.jj,A.iA,A.dn,A.lf,A.fJ,A.dI,A.iT,A.jf,A.iE,A.dx,A.jd,A.fH,A.ii,A.fS,A.ip,A.iI,A.k8,A.aM,A.eV,A.iN,A.fK,A.bv,A.iP,A.fL,A.lI,A.ew,A.k7,A.hd,A.bw,A.b4,A.hT,A.ik,A.de,A.bb,A.ca,A.io,A.i_,A.bc,A.jR,A.iX,A.fF,A.bI,A.hH,A.hN,A.dF,A.ja,A.cP,A.hC,A.hS,A.hR,A.hQ,A.jB,A.lc,A.jC,A.jA,A.jD,A.em,A.el,A.eb,A.c1,A.er,A.cv,A.eN,A.bY,A.lq,A.l6,A.b2,A.az,A.hn,A.fv,A.ho,A.ej,A.lb,A.ix,A.jg,A.b_,A.kr,A.aK,A.hW,A.hV,A.kL,A.aQ,A.j0])
q(J.fR,[J.ec,J.ee,J.ef,J.ds,J.dt,J.cL,J.ch])
q(J.ef,[J.cj,J.p,A.ck,A.en])
q(J.cj,[J.h9,J.ct,J.bK])
r(J.fT,A.ev)
r(J.j6,J.p)
q(J.cL,[J.ed,J.fU])
q(A.i,[A.cu,A.x,A.cO,A.aZ,A.cV,A.bP,A.bW,A.bJ,A.d3,A.hz,A.hX,A.cx,A.ar])
q(A.cu,[A.cE,A.fb])
r(A.eM,A.cE)
r(A.eJ,A.fb)
r(A.bD,A.eJ)
q(A.U,[A.cG,A.bf,A.hL])
q(A.cc,[A.fu,A.il,A.ft,A.hj,A.of,A.oh,A.l8,A.l7,A.lV,A.lo,A.ka,A.jy,A.ls,A.ow,A.ox,A.l3,A.mv,A.oD,A.k_,A.jZ,A.jX,A.jY,A.k0,A.k1,A.k3,A.mF,A.nZ,A.nX,A.nY,A.mz,A.mM,A.mN,A.mO,A.mK,A.mL,A.mb,A.mc,A.md,A.me,A.mf,A.mg,A.mh,A.mi,A.mj,A.oj,A.m_,A.mn,A.mo,A.mp,A.mq,A.mr,A.ms,A.mm,A.mt,A.mu,A.m5,A.m6,A.mD,A.mS,A.nV,A.nW,A.mT,A.mU,A.mV,A.n5,A.ng,A.nr,A.nC,A.nN,A.nR,A.nS,A.nT,A.mW,A.mX,A.mQ,A.mY,A.mZ,A.n_,A.n0,A.n1,A.n2,A.n3,A.n4,A.n6,A.n7,A.n8,A.n9,A.na,A.nb,A.nc,A.nd,A.ne,A.nf,A.nh,A.ni,A.nj,A.nk,A.nl,A.nm,A.nn,A.no,A.np,A.nq,A.ns,A.nt,A.nu,A.nv,A.nw,A.nx,A.mP,A.ny,A.nz,A.nA,A.nB,A.nD,A.nE,A.nF,A.nG,A.nH,A.nI,A.nJ,A.nK,A.nL,A.nM,A.nO,A.nP,A.nQ,A.m3,A.m4,A.iC,A.on,A.p2,A.jM,A.jI,A.jL,A.jK,A.ke,A.kd,A.l2,A.l0,A.l_,A.kh,A.o6,A.o7,A.ok,A.mI,A.o0,A.o1,A.kG,A.kH,A.kI,A.kK,A.kq,A.jx,A.jp,A.jo,A.iB,A.iL,A.iM,A.iK,A.iW,A.iU,A.iV,A.km,A.kn,A.j3,A.j4,A.j5,A.ol,A.oa,A.iR,A.k9,A.lF,A.lG,A.lz,A.lA,A.lC,A.jT,A.iu,A.iZ,A.oq,A.mH,A.lY,A.lZ,A.lX,A.ld,A.jO,A.jQ,A.l4,A.mA,A.mB,A.oz,A.oE,A.iy,A.kw,A.ky,A.kz,A.kt,A.kv,A.m2,A.kO,A.kP,A.kN,A.kM,A.oS,A.oH,A.oK,A.p0,A.p1,A.oN,A.oP,A.oQ,A.oI,A.oX,A.oW,A.oT,A.oY,A.oM,A.oB,A.oA])
q(A.fu,[A.im,A.j7,A.og,A.lW,A.mE,A.lp,A.jz,A.lv,A.iq,A.o_,A.jE,A.oC,A.k2,A.mk,A.nU,A.o5,A.lx,A.jw,A.jt,A.ju,A.jv,A.jq,A.jr,A.js,A.jn,A.jk,A.jl,A.jm,A.kl,A.kk,A.ko,A.o9,A.o8,A.m1,A.m0,A.ml,A.iQ,A.lE,A.jS,A.iF,A.iH,A.m7,A.jP,A.oy,A.mC,A.kB,A.kD,A.kA,A.ku,A.oJ,A.oU])
q(A.a0,[A.ci,A.bS,A.fV,A.hu,A.hc,A.hF,A.du,A.fn,A.b9,A.eD,A.ht,A.cp,A.fy])
r(A.dB,A.y)
r(A.e0,A.dB)
q(A.ft,[A.or,A.l9,A.la,A.lN,A.iD,A.lg,A.lk,A.lj,A.li,A.lh,A.ln,A.lm,A.ll,A.kb,A.lL,A.lK,A.ly,A.lJ,A.mw,A.lR,A.lQ,A.jF,A.jG,A.k4,A.mR,A.kf,A.kZ,A.kY,A.l1,A.jW,A.jV,A.je,A.iJ,A.oo,A.iO,A.iS,A.lB,A.lD,A.it,A.iG,A.jb,A.mG,A.jN,A.l5,A.kC,A.kE,A.kx,A.ks,A.kQ,A.oL,A.oO,A.oR,A.oV,A.oZ,A.p_])
q(A.x,[A.X,A.e5,A.aJ,A.bg,A.bL,A.eP])
q(A.X,[A.bQ,A.aT,A.aN,A.hM])
r(A.e3,A.cO)
r(A.e4,A.cV)
r(A.dm,A.bP)
r(A.cI,A.bJ)
q(A.ap,[A.dJ,A.d6,A.c2,A.cw])
r(A.d7,A.dJ)
q(A.d6,[A.e,A.bl])
q(A.c2,[A.J,A.eW,A.dK,A.eX])
q(A.cw,[A.bx,A.eY,A.eZ])
q(A.dj,[A.am,A.cf])
q(A.bO,[A.dk,A.f_])
q(A.dk,[A.bo,A.dq])
r(A.eq,A.bS)
q(A.hj,[A.he,A.dd])
r(A.cM,A.bf)
r(A.dz,A.ck)
q(A.en,[A.fZ,A.ax])
q(A.ax,[A.eR,A.eT])
r(A.eS,A.eR)
r(A.cl,A.eS)
r(A.eU,A.eT)
r(A.aU,A.eU)
q(A.cl,[A.cQ,A.cR])
q(A.aU,[A.h_,A.cS,A.h0,A.cT,A.eo,A.ep,A.cm])
r(A.f4,A.hF)
r(A.bX,A.eK)
r(A.dD,A.f1)
r(A.f3,A.cq)
r(A.dG,A.f3)
r(A.d_,A.dE)
r(A.d0,A.eL)
r(A.hU,A.fa)
r(A.d4,A.f_)
q(A.di,[A.fD,A.fW])
r(A.fX,A.du)
q(A.fz,[A.j9,A.j8,A.kV,A.hw])
r(A.lt,A.lu)
r(A.hv,A.fD)
q(A.b9,[A.cn,A.fQ])
q(A.hE,[A.cs,A.cD,A.dl,A.dL,A.Z,A.cd,A.cN,A.dv,A.b3])
q(A.bs,[A.fP,A.hr])
q(A.hr,[A.h6,A.fN,A.fw,A.hk])
q(A.bN,[A.fY,A.cK])
q(A.fY,[A.bF,A.dw,A.dg])
q(A.dC,[A.cg,A.cW])
q(A.jj,[A.jU,A.kj])
q(A.lI,[A.hD,A.hI,A.hJ,A.hy])
q(A.iX,[A.fr,A.iY])
q(A.b2,[A.dX,A.dY,A.eF,A.e9,A.eE,A.ea,A.dW])
q(A.az,[A.hq,A.hp,A.e8,A.e_,A.dh])
q(A.hp,[A.hl,A.eC])
s(A.dB,A.bV)
s(A.fb,A.y)
s(A.eR,A.y)
s(A.eS,A.aa)
s(A.eT,A.y)
s(A.eU,A.aa)
s(A.dD,A.hB)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",aC:"num",o:"String",v:"bool",ab:"Null",k:"List",m:"Object",L:"Map",a1:"JSObject"},mangledNames:{},types:["~()","m?(z)","v(z)","d(d)","v(aW,c)","o(z)","d(c)","c()","d(aC)","v(@)","v(aW)","d?(z)","v(m?)","d(z)","~(m?)","~(d,d)","ab(@)","ab()","v(c)","v(d,d)","v(o)","O<~>(k<m?>,~(m?),cq<m?>)","d(d,d,d,d,d,d)","~(d,d,d,bq)","c(c)","~(m,aX)","al?(z)","v(d)","v(k<d>)","~(~())","~(c)","c(d)","c(c,c)","~(@)","@(z)","c(z)","O<~>()","d(d,d,d)","@()","v(bw)","~(m?,m?)","@(o)","~(c,c,c)","@(@)","bC()","k<d>?(z)","al?()","cZ(z)","k<o>(z)","o(o)","k<@>?(z)","br(z)","c?(z)","@(@,o)","d(c,d)","o(bH)","v(bH)","ab(@,aX)","m(z)","c?()","~(c,@)","m?(z)?(o)","m?(m?)","c(c0,c0)","v(+(d,d))","v(o,o)","v(ce)","m?(z,m?)","v(+(c,c,c))","c(+(c,c),+(c,c))","ab(~())","+(o,o)(ad<o,o>)","~(o,o)","v(a1)","m?(z)(c)","dx()","c?(c)","~(d,d,d,d)","k<c>()","+codes,level,levels(k<c>,c,k<c>)(c,c)","d(d,d)","d(d,+(k<d>,d))","L<c,bv?>()","d(c,c)","~(o{global:v,manualZwj:v})","k<m?(z)>()","~(c,c,c,v)","bw()","m?(z)(d(d))","~(bc)","c(d,d)","~(d,d,d,d,d,d,d,d,d,d)","d(a_,c)","d()","o(o,bq{end!v})","d(d,d,d,d)","cv(cv)","0&(m,aX)","aK()","v(d,d,d,d,d,d,d,d)","L<o,m?>(z)","b_(c,bC)","k<k<d>>()","k<m?>(z)","c(b_,b_)","~(c,c,d)","ab(~)","O<a_?>(er)","v(a_?)","O<a_?>(o)","~(c,k<aM>)","~(az)","L<o,+(d,d)>(L<o,+(d,d)>)","bI(m?)","O<bI>()","~(o)","O<a_?>(aK,c?{fresh:v})","O<a_?>()","ab(a_?)","O<i<aF>?>(aK,c?)","O<a_?>(v)","+layers(i<aF>?)?(a_?)","O<i<aF>>(aK[c?])","O<az?>(b2)","ca()","O<ab>()","ab(az?)","~(a1)","c(@,@)","ab(m,aX)","c(m?,c)","o(m?)","k<d>(m?)","c(b4,b4)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"1;layers":a=>b=>b instanceof A.d7&&a.b(b.a),"2;":(a,b)=>c=>c instanceof A.e&&a.b(c.a)&&b.b(c.b),"2;bytes,cacheable":(a,b)=>c=>c instanceof A.bl&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.J&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,cancel,jobs":(a,b,c)=>d=>d instanceof A.eW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;codes,level,levels":(a,b,c)=>d=>d instanceof A.dK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;features,required,script":(a,b,c)=>d=>d instanceof A.eX&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;":a=>b=>b instanceof A.bx&&A.pX(a,b.a),"7;blur,halo,italic,phase,sixteenths,size,weight":a=>b=>b instanceof A.eY&&A.pX(a,b.a),"8;a,arg1,arg2,b,c,d,flags,glyph":a=>b=>b instanceof A.eZ&&A.pX(a,b.a)}}
A.w7(v.typeUniverse,JSON.parse('{"bK":"cj","h9":"cj","ct":"cj","ze":"ck","ec":{"v":[],"V":[]},"ee":{"ab":[],"V":[]},"ef":{"a1":[]},"cj":{"a1":[]},"p":{"k":["1"],"x":["1"],"a1":[],"i":["1"]},"fT":{"ev":[]},"j6":{"p":["1"],"k":["1"],"x":["1"],"a1":[],"i":["1"]},"ba":{"H":["1"]},"cL":{"d":[],"aC":[],"bd":["aC"]},"ed":{"d":[],"c":[],"aC":[],"bd":["aC"],"V":[]},"fU":{"d":[],"aC":[],"bd":["aC"],"V":[]},"ch":{"o":[],"bd":["o"],"jH":[],"V":[]},"cu":{"i":["2"]},"dZ":{"H":["2"]},"cE":{"cu":["1","2"],"i":["2"],"i.E":"2"},"eM":{"cE":["1","2"],"cu":["1","2"],"x":["2"],"i":["2"],"i.E":"2"},"eJ":{"y":["2"],"k":["2"],"cu":["1","2"],"x":["2"],"i":["2"]},"bD":{"eJ":["1","2"],"y":["2"],"k":["2"],"cu":["1","2"],"x":["2"],"i":["2"],"y.E":"2","i.E":"2"},"cG":{"U":["3","4"],"L":["3","4"],"U.K":"3","U.V":"4"},"ci":{"a0":[]},"e0":{"y":["c"],"bV":["c"],"k":["c"],"x":["c"],"i":["c"],"y.E":"c","bV.E":"c"},"x":{"i":["1"]},"X":{"x":["1"],"i":["1"]},"bQ":{"X":["1"],"x":["1"],"i":["1"],"i.E":"1","X.E":"1"},"a8":{"H":["1"]},"cO":{"i":["2"],"i.E":"2"},"e3":{"cO":["1","2"],"x":["2"],"i":["2"],"i.E":"2"},"ei":{"H":["2"]},"aT":{"X":["2"],"x":["2"],"i":["2"],"i.E":"2","X.E":"2"},"aZ":{"i":["1"],"i.E":"1"},"eG":{"H":["1"]},"cV":{"i":["1"],"i.E":"1"},"e4":{"cV":["1"],"x":["1"],"i":["1"],"i.E":"1"},"eB":{"H":["1"]},"bP":{"i":["1"],"i.E":"1"},"dm":{"bP":["1"],"x":["1"],"i":["1"],"i.E":"1"},"ex":{"H":["1"]},"e5":{"x":["1"],"i":["1"],"i.E":"1"},"e6":{"H":["1"]},"bW":{"i":["1"],"i.E":"1"},"cX":{"H":["1"]},"bJ":{"i":["+(c,1)"],"i.E":"+(c,1)"},"cI":{"bJ":["1"],"x":["+(c,1)"],"i":["+(c,1)"],"i.E":"+(c,1)"},"be":{"H":["+(c,1)"]},"dB":{"y":["1"],"bV":["1"],"k":["1"],"x":["1"],"i":["1"]},"aN":{"X":["1"],"x":["1"],"i":["1"],"i.E":"1","X.E":"1"},"d7":{"dJ":[],"ap":[]},"e":{"d6":[],"ap":[]},"bl":{"d6":[],"ap":[]},"J":{"c2":[],"ap":[]},"eW":{"c2":[],"ap":[]},"dK":{"c2":[],"ap":[]},"eX":{"c2":[],"ap":[]},"bx":{"cw":[],"ap":[]},"eY":{"cw":[],"ap":[]},"eZ":{"cw":[],"ap":[]},"dj":{"L":["1","2"]},"am":{"dj":["1","2"],"L":["1","2"]},"d3":{"i":["1"],"i.E":"1"},"c_":{"H":["1"]},"cf":{"dj":["1","2"],"L":["1","2"]},"dk":{"bO":["1"],"co":["1"],"x":["1"],"i":["1"]},"bo":{"dk":["1"],"bO":["1"],"co":["1"],"x":["1"],"i":["1"]},"dq":{"dk":["1"],"bO":["1"],"co":["1"],"x":["1"],"i":["1"]},"eq":{"bS":[],"a0":[]},"fV":{"a0":[]},"hu":{"a0":[]},"h3":{"aR":[]},"f0":{"aX":[]},"cc":{"cJ":[]},"ft":{"cJ":[]},"fu":{"cJ":[]},"hj":{"cJ":[]},"he":{"cJ":[]},"dd":{"cJ":[]},"hc":{"a0":[]},"bf":{"U":["1","2"],"pg":["1","2"],"L":["1","2"],"U.K":"1","U.V":"2"},"aJ":{"x":["1"],"i":["1"],"i.E":"1"},"eh":{"H":["1"]},"bg":{"x":["1"],"i":["1"],"i.E":"1"},"bM":{"H":["1"]},"bL":{"x":["ad<1,2>"],"i":["ad<1,2>"],"i.E":"ad<1,2>"},"eg":{"H":["ad<1,2>"]},"cM":{"bf":["1","2"],"U":["1","2"],"pg":["1","2"],"L":["1","2"],"U.K":"1","U.V":"2"},"d6":{"ap":[]},"dJ":{"ap":[]},"c2":{"ap":[]},"cw":{"ap":[]},"dr":{"vl":[],"jH":[]},"hP":{"et":[],"dy":[]},"hz":{"i":["et"],"i.E":"et"},"eH":{"H":["et"]},"ez":{"dy":[]},"hX":{"i":["dy"],"i.E":"dy"},"hY":{"H":["dy"]},"dz":{"ck":[],"a1":[],"V":[]},"cm":{"aU":[],"a_":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"ck":{"a1":[],"V":[]},"en":{"a1":[]},"fZ":{"qm":[],"a1":[],"V":[]},"ax":{"aS":["1"],"a1":[]},"cl":{"y":["d"],"ax":["d"],"k":["d"],"aS":["d"],"x":["d"],"a1":[],"i":["d"],"aa":["d"]},"aU":{"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"]},"cQ":{"cl":[],"bq":[],"y":["d"],"ax":["d"],"k":["d"],"aS":["d"],"x":["d"],"a1":[],"i":["d"],"aa":["d"],"V":[],"y.E":"d","aa.E":"d"},"cR":{"cl":[],"ce":[],"y":["d"],"ax":["d"],"k":["d"],"aS":["d"],"x":["d"],"a1":[],"i":["d"],"aa":["d"],"V":[],"y.E":"d","aa.E":"d"},"h_":{"aU":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"cS":{"aU":[],"j2":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"h0":{"aU":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"cT":{"aU":[],"kT":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"eo":{"aU":[],"kU":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"ep":{"aU":[],"y":["c"],"ax":["c"],"k":["c"],"aS":["c"],"x":["c"],"a1":[],"i":["c"],"aa":["c"],"V":[],"y.E":"c","aa.E":"c"},"hF":{"a0":[]},"f4":{"bS":[],"a0":[]},"eI":{"fx":["1"]},"d8":{"H":["1"]},"cx":{"i":["1"],"i.E":"1"},"aE":{"a0":[]},"hs":{"aR":[]},"eK":{"fx":["1"]},"bX":{"eK":["1"],"fx":["1"]},"E":{"O":["1"]},"f1":{"rv":["1"],"d1":["1"]},"dD":{"hB":["1"],"f1":["1"],"rv":["1"],"d1":["1"]},"dG":{"f3":["1"],"cq":["1"]},"d_":{"dE":["1"],"hf":["1"],"d1":["1"]},"dE":{"hf":["1"],"d1":["1"]},"f3":{"cq":["1"]},"d0":{"eL":["1"]},"fa":{"ri":[]},"hU":{"fa":[],"ri":[]},"d4":{"bO":["1"],"co":["1"],"x":["1"],"i":["1"]},"eO":{"H":["1"]},"y":{"k":["1"],"x":["1"],"i":["1"]},"U":{"L":["1","2"]},"eP":{"x":["2"],"i":["2"],"i.E":"2"},"eQ":{"H":["2"]},"bO":{"co":["1"],"x":["1"],"i":["1"]},"f_":{"bO":["1"],"co":["1"],"x":["1"],"i":["1"]},"hL":{"U":["o","@"],"L":["o","@"],"U.K":"o","U.V":"@"},"hM":{"X":["o"],"x":["o"],"i":["o"],"i.E":"o","X.E":"o"},"fD":{"di":["o","k<c>"]},"du":{"a0":[]},"fX":{"a0":[]},"fW":{"di":["m?","o"]},"hv":{"di":["o","k<c>"]},"d":{"aC":[],"bd":["aC"]},"bp":{"bd":["bp"]},"c":{"aC":[],"bd":["aC"]},"k":{"x":["1"],"i":["1"]},"aC":{"bd":["aC"]},"et":{"dy":[]},"co":{"x":["1"],"i":["1"]},"o":{"bd":["o"],"jH":[]},"hE":{"bE":[]},"fn":{"a0":[]},"bS":{"a0":[]},"b9":{"a0":[]},"cn":{"a0":[]},"fQ":{"cn":[],"a0":[]},"eD":{"a0":[]},"ht":{"a0":[]},"cp":{"a0":[]},"fy":{"a0":[]},"h5":{"a0":[]},"ey":{"a0":[]},"hG":{"aR":[]},"W":{"aR":[]},"hZ":{"aX":[]},"ar":{"i":["c"],"i.E":"c"},"cU":{"H":["c"]},"bj":{"vs":[]},"h2":{"aR":[]},"cs":{"bE":[]},"fO":{"aR":[]},"df":{"aR":[]},"fP":{"bs":[]},"hr":{"bs":[]},"h6":{"bs":[]},"fN":{"bs":[]},"fw":{"bs":[]},"hk":{"bs":[]},"cD":{"bE":[]},"dl":{"bE":[]},"fY":{"bN":[]},"bF":{"bN":[]},"dw":{"bN":[]},"dg":{"bN":[]},"cK":{"bN":[]},"cg":{"dC":[]},"cW":{"dC":[]},"dL":{"bE":[]},"Z":{"bE":[]},"hN":{"aF":[]},"dF":{"bR":[]},"hR":{"aF":[]},"hQ":{"bR":[]},"em":{"aF":[]},"el":{"bR":[]},"cd":{"bE":[]},"dX":{"b2":[]},"dY":{"b2":[]},"eF":{"b2":[]},"e9":{"b2":[]},"eE":{"b2":[]},"ea":{"b2":[]},"dW":{"b2":[]},"hq":{"az":[]},"hp":{"az":[]},"hl":{"az":[]},"eC":{"az":[]},"e8":{"az":[]},"e_":{"az":[]},"dh":{"az":[]},"b3":{"bE":[]},"cN":{"bE":[]},"dv":{"bE":[]},"hW":{"aF":[]},"hV":{"bR":[]},"uK":{"k":["c"],"x":["c"],"i":["c"]},"a_":{"k":["c"],"x":["c"],"i":["c"]},"vz":{"k":["c"],"x":["c"],"i":["c"]},"uJ":{"k":["c"],"x":["c"],"i":["c"]},"kT":{"k":["c"],"x":["c"],"i":["c"]},"j2":{"k":["c"],"x":["c"],"i":["c"]},"kU":{"k":["c"],"x":["c"],"i":["c"]},"bq":{"k":["d"],"x":["d"],"i":["d"]},"ce":{"k":["d"],"x":["d"],"i":["d"]}}'))
A.w6(v.typeUniverse,JSON.parse('{"dB":1,"fb":2,"ax":1,"eL":1,"f_":1,"fz":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aB
return{bm:s("@<~>"),v:s("aE"),oQ:s("Z"),ea:s("bC()"),el:s("bc"),j8:s("cd"),gS:s("e0"),bP:s("bd<@>"),j0:s("fx<a_?>"),p1:s("am<o,o>"),R:s("bo<o>"),jS:s("bp"),Q:s("x<@>"),Z:s("a0"),t:s("z"),mA:s("aR"),lc:s("fF"),if:s("bF"),pk:s("bq"),kI:s("ce"),oX:s("dn"),oc:s("bH"),gY:s("cJ"),p8:s("O<~>"),iG:s("cf<c,c>"),my:s("bI"),aZ:s("fL<aM>"),bW:s("j2"),mm:s("i<aF>"),id:s("i<d>"),e7:s("i<@>"),fm:s("i<c>"),jQ:s("p<fp>"),de:s("p<Z>"),lW:s("p<fq>"),o_:s("p<bC>"),dY:s("p<fr>"),oM:s("p<bb>"),hD:s("p<de>"),i9:s("p<fv>"),r:s("p<bc>"),nu:s("p<fG>"),Y:s("p<bq>"),w:s("p<ce>"),cY:s("p<dn>"),d1:s("p<fH>"),eJ:s("p<bH>"),kG:s("p<a1>"),ot:s("p<k<k<d>>>"),bo:s("p<k<m>>"),eH:s("p<k<+(d,d)>>"),jn:s("p<k<b4>>"),b:s("p<k<d>>"),fC:s("p<k<c>>"),D:s("p<k<m?>>"),bw:s("p<ej>"),ef:s("p<el>"),gw:s("p<cP>"),aA:s("p<cm>"),G:s("p<m>"),o9:s("p<bN>"),A:s("p<aM>"),kv:s("p<bs>"),cb:s("p<+(k<d>,d)>"),mH:s("p<+(o,k<m?>)>"),m_:s("p<+(o,o)>"),bU:s("p<+(d,ce)>"),I:s("p<+(d,d)>"),n_:s("p<+(c,cr)>"),eu:s("p<+(c,bv)>"),gd:s("p<+(c,v)>"),B:s("p<+(c,c)>"),cm:s("p<+(c,L<o,m?>?)>"),kb:s("p<+(m?,L<o,m?>)>"),lN:s("p<+(m?,m?)>"),c3:s("p<+(k<bR>,k<c>,k<c>)>"),q:s("p<+codes,level,levels(k<c>,c,k<c>)>"),eL:s("p<+(d,d,d)>"),iv:s("p<+(c,c,k<c>)>"),oZ:s("p<+(c,c,d)>"),P:s("p<+(c,c,c)>"),hc:s("p<+(m?(z),L<o,m?(z)>,v)>"),o5:s("p<+a,arg1,arg2,b,c,d,flags,glyph(d,c,c,d,d,d,c,c)>"),m1:s("p<ew>"),mX:s("p<aW>"),s:s("p<o>"),in:s("p<cr>"),oW:s("p<hi>"),d:s("p<bR>"),aq:s("p<ho>"),e:s("p<aF>"),bs:s("p<a_>"),jA:s("p<dC>"),ji:s("p<bY>"),c8:s("p<hC>"),fB:s("p<dH>"),a8:s("p<eN>"),ha:s("p<bw>"),hu:s("p<hH>"),fw:s("p<b_>"),eB:s("p<c0>"),cF:s("p<b4>"),d2:s("p<i_>"),c:s("p<v>"),n:s("p<d>"),dG:s("p<@>"),X:s("p<c>"),ez:s("p<k<k<aM?>?>?>"),dM:s("p<m?>"),k9:s("p<+(cP,k<bq>)?>"),e5:s("p<a_?>"),nn:s("p<d?>"),g2:s("p<aC>"),V:s("p<m?(z)>"),f7:s("p<~()>"),T:s("ee"),m:s("a1"),et:s("bK"),dX:s("aS<@>"),dn:s("dw"),fc:s("k<Z>"),lL:s("k<bb>"),ke:s("k<de>"),kp:s("k<bc>"),iu:s("k<bq>"),lt:s("k<ce>"),gz:s("k<k<bc>>"),jx:s("k<k<b4>>"),x:s("k<k<d>>"),aB:s("k<cP>"),a2:s("k<aM>"),nE:s("k<+(d,d)>"),lK:s("k<+(c,c,d)>"),hy:s("k<aW>"),bF:s("k<o>"),ia:s("k<cr>"),dg:s("k<bR>"),je:s("k<eN>"),nY:s("k<b4>"),o:s("k<d>"),j:s("k<@>"),L:s("k<c>"),W:s("k<m?>"),n7:s("dx"),gc:s("ad<o,o>"),pp:s("L<o,o>"),eM:s("L<o,d>"),f:s("L<@,@>"),ju:s("L<c,aM>"),h:s("L<o,+(d,d)>"),U:s("L<o,m?>"),dL:s("L<c,bv?>"),gG:s("L<m?,L<o,m?>>"),E:s("L<m?,m?>"),gQ:s("aT<o,o>"),dl:s("em"),eb:s("dz"),bi:s("cQ"),g_:s("cR"),da:s("cS"),dQ:s("cl"),aj:s("aU"),nZ:s("cT"),ho:s("cm"),a:s("ab"),K:s("m"),jv:s("aM"),b0:s("cn"),lZ:s("zf"),aK:s("+()"),g7:s("+layers(i<aF>?)"),hT:s("+(k<d>,d)"),l_:s("+(o,eu)"),aL:s("+(d,d)"),fY:s("+(c,bv)"),lG:s("+(c,v)"),gn:s("+(c,c)"),fe:s("+(m?,m?)"),cd:s("+bytes,cacheable(a_?,v)"),lR:s("+bytes,cancel,jobs(O<a_?>,fs,co<c>)"),hR:s("+(c,c,c)"),kT:s("+blur,halo,italic,phase,sixteenths,size,weight(c,c,v,c,c,c,c)"),aI:s("+a,arg1,arg2,b,c,d,flags,glyph(d,c,c,d,d,d,c,c)"),lu:s("et"),mk:s("eu"),hl:s("aN<c>"),J:s("ar"),gi:s("co<o>"),gp:s("hd"),oH:s("aW"),l:s("aX"),N:s("o"),gL:s("o(o)"),aJ:s("V"),do:s("bS"),hM:s("kT"),p:s("a_"),cx:s("ct"),no:s("aZ<o>"),hg:s("bX<a_?>"),ou:s("bX<~>"),cI:s("dD<m?>"),n6:s("bw"),k:s("E<v>"),_:s("E<@>"),h0:s("E<c>"),ls:s("E<a_?>"),cU:s("E<~>"),ct:s("b_"),iM:s("cv"),dt:s("c0"),of:s("hT"),jt:s("b4"),d3:s("f2<m?>"),b6:s("c3<m?>"),an:s("cx<bb>"),y:s("v"),iW:s("v(m)"),jP:s("v(aW,c)"),dA:s("v(o)"),i:s("d"),f3:s("d(d)"),z:s("@"),mY:s("@()"),mq:s("@(m)"),ng:s("@(m,aX)"),S:s("c"),gK:s("O<ab>?"),hY:s("fJ?"),jR:s("i<aF>?"),mU:s("a1?"),nw:s("k<bc>?"),n4:s("k<k<d>>()?"),gE:s("k<d>?"),lH:s("k<@>?"),f8:s("k<c>?"),jT:s("L<o,k<+(d,d)>>?"),h9:s("L<o,m?>?"),O:s("m?"),u:s("m?(z)"),bl:s("o?"),lf:s("kU?"),C:s("a_?"),c_:s("az?"),bA:s("bv?"),F:s("bZ<@,@>?"),bQ:s("b_?"),g:s("hO?"),fU:s("v?"),i7:s("v(aW)?"),jX:s("d?"),aV:s("c?"),jh:s("aC?"),jE:s("~()?"),cZ:s("aC"),H:s("~"),M:s("~()"),i6:s("~(m)"),b9:s("~(m,aX)"),jU:s("~(o,@)"),gJ:s("~(d,d)"),cE:s("~(d,d,d,d)"),dq:s("~(m?)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bA=J.fR.prototype
B.a=J.p.prototype
B.aj=J.ec.prototype
B.b=J.ed.prototype
B.c=J.cL.prototype
B.d=J.ch.prototype
B.bB=J.bK.prototype
B.bC=J.ef.prototype
B.o=A.cQ.prototype
B.x=A.cR.prototype
B.a8=A.cS.prototype
B.aq=A.cT.prototype
B.p=A.eo.prototype
B.C=A.cm.prototype
B.aR=J.h9.prototype
B.at=J.ct.prototype
B.h=new A.Z(0,"l")
B.j=new A.Z(1,"r")
B.D=new A.Z(10,"b")
B.N=new A.Z(11,"s")
B.O=new A.Z(12,"ws")
B.J=new A.Z(13,"on")
B.z=new A.Z(14,"lre")
B.r=new A.Z(15,"lro")
B.t=new A.Z(16,"rle")
B.q=new A.Z(17,"rlo")
B.A=new A.Z(18,"pdf")
B.n=new A.Z(19,"lri")
B.F=new A.Z(2,"al")
B.k=new A.Z(20,"rli")
B.l=new A.Z(21,"fsi")
B.u=new A.Z(22,"pdi")
B.m=new A.Z(3,"en")
B.ae=new A.Z(4,"es")
B.Z=new A.Z(5,"et")
B.K=new A.Z(6,"an")
B.af=new A.Z(7,"cs")
B.ag=new A.Z(8,"nsm")
B.B=new A.Z(9,"bn")
B.a_=new A.cD(0,"fill")
B.P=new A.cD(1,"line")
B.Q=new A.cD(2,"circle")
B.ah=new A.cD(3,"extrusion")
B.ai=new A.df()
B.aX=new A.e6(A.aB("e6<0&>"))
B.az=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aY=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.b2=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.aZ=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.b1=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.b0=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.b_=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.aA=function(hooks) { return hooks; }

B.v=new A.fW()
B.b3=new A.h5()
B.f=new A.k5()
B.R=new A.hv()
B.b4=new A.kV()
B.i=new A.hU()
B.a0=new A.hZ()
B.aB=new A.cd(0,"zoom")
B.aC=new A.dl(0,"butt")
B.b7=new A.dl(1,"round")
B.b8=new A.dl(2,"square")
B.b9=new A.e1(6553.6,25.6,0.1,1e4)
B.ba=new A.e1(256,1,0.00390625,32768)
B.bb=new A.bp(0)
B.bc=new A.bp(1e4)
B.aD=new A.bp(2e7)
B.bd=new A.bp(3e7)
B.be=new A.W("Font data ends early",null,null)
B.bf=new A.W("An MLT stream is larger than its tile",null,null)
B.bg=new A.W("Not a PMTiles version 3 archive",null,null)
B.bh=new A.W("An MLT map nests past its end",null,null)
B.bi=new A.W("A string runs past its tile",null,null)
B.bj=new A.W("An MLT geometry has too many parts",null,null)
B.bk=new A.W("A FastPFOR stream is misaligned",null,null)
B.bl=new A.W("An MLT geometry has too many rings",null,null)
B.bm=new A.W("An MLT tile reads past its end",null,null)
B.bn=new A.W("A FastPFOR exception is missing",null,null)
B.bo=new A.W("An MLT map key is not a string",null,null)
B.bp=new A.W("An MLT map value is out of its dictionary",null,null)
B.bq=new A.W("Invalid parent tile coverage",null,null)
B.br=new A.W("The PMTiles directory is corrupt",null,null)
B.bs=new A.W("An MLT map value is cut off",null,null)
B.bt=new A.W("Not a TrueType font",null,null)
B.a1=new A.W("A varint runs over ten bytes",null,null)
B.bu=new A.W("The PMTiles archive is packed with brotli or zstd; only gzip is read",null,null)
B.bv=new A.W("Paired PMTiles sources require maxzoom",null,null)
B.bw=new A.W("An MLT block runs past its tile",null,null)
B.bx=new A.W("The tile cannot be read",null,null)
B.by=new A.W("An MLT map runs past its values",null,null)
B.aE=new A.W("A length runs past its message",null,null)
B.bz=new A.W("Invalid parent tile coverage row",null,null)
B.bD=new A.j8(null)
B.bE=new A.j9(null)
B.G=new A.dv(0,"butt")
B.ak=new A.dv(1,"round")
B.al=new A.dv(2,"square")
B.aF=new A.cN(0,"round")
B.am=new A.cN(1,"bevel")
B.S=new A.cN(2,"miter")
B.bF=new A.cN(3,"none")
B.bG=s([1536,1541,8,1544,1544,8,1547,1547,8,1568,1568,2,1569,1569,8,1570,1573,3,1574,1574,2,1575,1575,3,1576,1576,2,1577,1577,3,1578,1582,2,1583,1586,3,1587,1599,2,1600,1600,5,1601,1607,2,1608,1608,3,1609,1610,2,1646,1647,2,1649,1651,3,1652,1652,8,1653,1655,3,1656,1671,2,1672,1689,3,1690,1727,2,1728,1728,3,1729,1730,2,1731,1739,3,1740,1740,2,1741,1741,3,1742,1742,2,1743,1743,3,1744,1745,2,1746,1747,3,1749,1749,3,1757,1757,8,1774,1775,3,1786,1788,2,1791,1791,2,1807,1807,1,1808,1808,6,1810,1812,2,1813,1814,7,1815,1817,3,1818,1821,2,1822,1822,3,1823,1831,2,1832,1832,3,1833,1833,2,1834,1834,7,1835,1835,2,1836,1836,3,1837,1838,2,1839,1839,7,1869,1869,3,1870,1880,2,1881,1883,3,1884,1898,2,1899,1900,3,1901,1904,2,1905,1905,3,1906,1906,2,1907,1908,3,1909,1911,2,1912,1913,3,1914,1919,2,1994,2026,2,2042,2042,5,2112,2112,3,2113,2117,2,2118,2119,3,2120,2120,2,2121,2121,3,2122,2131,2,2132,2132,3,2133,2133,2,2134,2136,3,2144,2144,2,2145,2145,8,2146,2149,2,2150,2150,8,2151,2151,3,2152,2152,2,2153,2154,3,2160,2178,3,2179,2181,5,2182,2182,2,2183,2184,8,2185,2189,2,2190,2190,3,2191,2191,2,2192,2193,8,2208,2217,2,2218,2220,3,2221,2221,8,2222,2222,3,2223,2224,2,2225,2226,3,2227,2232,2,2233,2233,3,2234,2248,2,2274,2274,8,6150,6150,8,6151,6151,2,6154,6154,5,6158,6158,8,6176,6264,2,6272,6276,8,6277,6278,1,6279,6312,2,6314,6314,2,8204,8204,8,8205,8205,5,8239,8239,8,8294,8297,8,43072,43121,2,43122,43122,4,43123,43123,8,68288,68292,2,68293,68293,3,68294,68294,8,68295,68295,3,68296,68296,8,68297,68298,3,68299,68300,8,68301,68301,4,68302,68306,3,68307,68310,2,68311,68311,4,68312,68316,2,68317,68317,3,68318,68320,2,68321,68321,3,68322,68323,8,68324,68324,3,68331,68334,2,68335,68335,3,68480,68480,2,68481,68481,3,68482,68482,2,68483,68485,3,68486,68488,2,68489,68489,3,68490,68491,2,68492,68492,3,68493,68493,2,68494,68495,3,68496,68496,2,68497,68497,3,68521,68524,3,68525,68526,2,68527,68527,8,68864,68864,4,68865,68897,2,68898,68898,3,68899,68899,2,69314,69314,3,69315,69316,2,69318,69319,2,69424,69426,2,69427,69427,3,69428,69444,2,69445,69445,8,69457,69459,2,69460,69460,3,69488,69491,2,69492,69493,3,69494,69505,2,69552,69552,2,69553,69553,8,69554,69555,2,69556,69558,3,69559,69559,8,69560,69560,2,69561,69562,3,69563,69564,2,69565,69565,3,69566,69567,2,69568,69568,8,69569,69569,2,69570,69571,3,69572,69572,2,69573,69576,8,69577,69577,3,69578,69578,2,69579,69579,4,69821,69821,8,69837,69837,8,125184,125251,2,125259,125259,1],t.X)
B.bH=s([0,4,6,12],t.X)
B.bI=s([0,-1,1],t.n)
B.a2=s([32,32,4,160,160,4,173,173,5,768,879,1,1155,1159,1,1160,1161,3,1425,1469,1,1471,1471,1,1473,1474,1,1476,1477,1,1479,1479,1,1536,1541,5,1552,1562,1,1564,1564,5,1611,1631,1,1648,1648,1,1750,1756,1,1757,1757,5,1759,1764,1,1767,1768,1,1770,1773,1,1807,1807,5,1809,1809,1,1840,1866,1,1958,1968,1,2027,2035,1,2045,2045,1,2070,2073,1,2075,2083,1,2085,2087,1,2089,2093,1,2137,2139,1,2192,2193,5,2199,2207,1,2250,2273,1,2274,2274,5,2275,2306,1,2307,2307,2,2362,2362,1,2363,2363,2,2364,2364,1,2366,2368,2,2369,2376,1,2377,2380,2,2381,2381,1,2382,2383,2,2385,2391,1,2402,2403,1,2433,2433,1,2434,2435,2,2492,2492,1,2494,2496,2,2497,2500,1,2503,2504,2,2507,2508,2,2509,2509,1,2519,2519,2,2530,2531,1,2558,2558,1,2561,2562,1,2563,2563,2,2620,2620,1,2622,2624,2,2625,2626,1,2631,2632,1,2635,2637,1,2641,2641,1,2672,2673,1,2677,2677,1,2689,2690,1,2691,2691,2,2748,2748,1,2750,2752,2,2753,2757,1,2759,2760,1,2761,2761,2,2763,2764,2,2765,2765,1,2786,2787,1,2810,2815,1,2817,2817,1,2818,2819,2,2876,2876,1,2878,2878,2,2879,2879,1,2880,2880,2,2881,2884,1,2887,2888,2,2891,2892,2,2893,2893,1,2901,2902,1,2903,2903,2,2914,2915,1,2946,2946,1,3006,3007,2,3008,3008,1,3009,3010,2,3014,3016,2,3018,3020,2,3021,3021,1,3031,3031,2,3072,3072,1,3073,3075,2,3076,3076,1,3132,3132,1,3134,3136,1,3137,3140,2,3142,3144,1,3146,3149,1,3157,3158,1,3170,3171,1,3201,3201,1,3202,3203,2,3260,3260,1,3262,3262,2,3263,3263,1,3264,3268,2,3270,3270,1,3271,3272,2,3274,3275,2,3276,3277,1,3285,3286,2,3298,3299,1,3315,3315,2,3328,3329,1,3330,3331,2,3387,3388,1,3390,3392,2,3393,3396,1,3398,3400,2,3402,3404,2,3405,3405,1,3415,3415,2,3426,3427,1,3457,3457,1,3458,3459,2,3530,3530,1,3535,3537,2,3538,3540,1,3542,3542,1,3544,3551,2,3570,3571,2,3633,3633,1,3636,3642,1,3655,3662,1,3761,3761,1,3764,3772,1,3784,3790,1,3864,3865,1,3893,3893,1,3895,3895,1,3897,3897,1,3902,3903,2,3953,3966,1,3967,3967,2,3968,3972,1,3974,3975,1,3981,3991,1,3993,4028,1,4038,4038,1,4139,4140,2,4141,4144,1,4145,4145,2,4146,4151,1,4152,4152,2,4153,4154,1,4155,4156,2,4157,4158,1,4182,4183,2,4184,4185,1,4190,4192,1,4194,4196,2,4199,4205,2,4209,4212,1,4226,4226,1,4227,4228,2,4229,4230,1,4231,4236,2,4237,4237,1,4239,4239,2,4250,4252,2,4253,4253,1,4957,4959,1,5760,5760,4,5906,5908,1,5909,5909,2,5938,5939,1,5940,5940,2,5970,5971,1,6002,6003,1,6068,6069,1,6070,6070,2,6071,6077,1,6078,6085,2,6086,6086,1,6087,6088,2,6089,6099,1,6109,6109,1,6155,6157,1,6158,6158,5,6159,6159,1,6277,6278,1,6313,6313,1,6432,6434,1,6435,6438,2,6439,6440,1,6441,6443,2,6448,6449,2,6450,6450,1,6451,6456,2,6457,6459,1,6679,6680,1,6681,6682,2,6683,6683,1,6741,6741,2,6742,6742,1,6743,6743,2,6744,6750,1,6752,6752,1,6753,6753,2,6754,6754,1,6755,6756,2,6757,6764,1,6765,6770,2,6771,6780,1,6783,6783,1,6832,6845,1,6846,6846,3,6847,6877,1,6880,6891,1,6912,6915,1,6916,6916,2,6964,6964,1,6965,6965,2,6966,6970,1,6971,6971,2,6972,6972,1,6973,6977,2,6978,6978,1,6979,6980,2,7019,7027,1,7040,7041,1,7042,7042,2,7073,7073,2,7074,7077,1,7078,7079,2,7080,7081,1,7082,7082,2,7083,7085,1,7142,7142,1,7143,7143,2,7144,7145,1,7146,7148,2,7149,7149,1,7150,7150,2,7151,7153,1,7154,7155,2,7204,7211,2,7212,7219,1,7220,7221,2,7222,7223,1,7376,7378,1,7380,7392,1,7393,7393,2,7394,7400,1,7405,7405,1,7412,7412,1,7415,7415,2,7416,7417,1,7616,7679,1,8192,8202,4,8203,8207,5,8234,8238,5,8239,8239,4,8287,8287,4,8288,8292,5,8294,8303,5,8400,8412,1,8413,8416,3,8417,8417,1,8418,8420,3,8421,8432,1,11503,11505,1,11647,11647,1,11744,11775,1,12288,12288,4,12330,12333,1,12334,12335,2,12441,12442,1,42607,42607,1,42608,42610,3,42612,42621,1,42654,42655,1,42736,42737,1,43010,43010,1,43014,43014,1,43019,43019,1,43043,43044,2,43045,43046,1,43047,43047,2,43052,43052,1,43136,43137,2,43188,43203,2,43204,43205,1,43232,43249,1,43263,43263,1,43302,43309,1,43335,43345,1,43346,43347,2,43392,43394,1,43395,43395,2,43443,43443,1,43444,43445,2,43446,43449,1,43450,43451,2,43452,43453,1,43454,43456,2,43493,43493,1,43561,43566,1,43567,43568,2,43569,43570,1,43571,43572,2,43573,43574,1,43587,43587,1,43596,43596,1,43597,43597,2,43643,43643,2,43644,43644,1,43645,43645,2,43696,43696,1,43698,43700,1,43703,43704,1,43710,43711,1,43713,43713,1,43755,43755,2,43756,43757,1,43758,43759,2,43765,43765,2,43766,43766,1,44003,44004,2,44005,44005,1,44006,44007,2,44008,44008,1,44009,44010,2,44012,44012,2,44013,44013,1,64286,64286,1,65024,65039,1,65056,65071,1,65279,65279,5,65529,65531,5,66045,66045,1,66272,66272,1,66422,66426,1,68097,68099,1,68101,68102,1,68108,68111,1,68152,68154,1,68159,68159,1,68325,68326,1,68900,68903,1,68969,68973,1,69291,69292,1,69370,69375,1,69446,69456,1,69506,69509,1,69632,69632,2,69633,69633,1,69634,69634,2,69688,69702,1,69744,69744,1,69747,69748,1,69759,69761,1,69762,69762,2,69808,69810,2,69811,69814,1,69815,69816,2,69817,69818,1,69821,69821,5,69826,69826,1,69837,69837,5,69888,69890,1,69927,69931,1,69932,69932,2,69933,69940,1,69957,69958,2,70003,70003,1,70016,70017,1,70018,70018,2,70067,70069,2,70070,70078,1,70079,70080,2,70089,70092,1,70094,70094,2,70095,70095,1,70188,70190,2,70191,70193,1,70194,70195,2,70196,70196,1,70197,70197,2,70198,70199,1,70206,70206,1,70209,70209,1,70367,70367,1,70368,70370,2,70371,70378,1,70400,70401,1,70402,70403,2,70459,70460,1,70462,70463,2,70464,70464,1,70465,70468,2,70471,70472,2,70475,70477,2,70487,70487,2,70498,70499,2,70502,70508,1,70512,70516,1,70584,70586,2,70587,70592,1,70594,70594,2,70597,70597,2,70599,70602,2,70604,70605,2,70606,70606,1,70607,70607,2,70608,70608,1,70610,70610,1,70625,70626,1,70709,70711,2,70712,70719,1,70720,70721,2,70722,70724,1,70725,70725,2,70726,70726,1,70750,70750,1,70832,70834,2,70835,70840,1,70841,70841,2,70842,70842,1,70843,70846,2,70847,70848,1,70849,70849,2,70850,70851,1,71087,71089,2,71090,71093,1,71096,71099,2,71100,71101,1,71102,71102,2,71103,71104,1,71132,71133,1,71216,71218,2,71219,71226,1,71227,71228,2,71229,71229,1,71230,71230,2,71231,71232,1,71339,71339,1,71340,71340,2,71341,71341,1,71342,71343,2,71344,71349,1,71350,71350,2,71351,71351,1,71453,71453,1,71454,71454,2,71455,71455,1,71456,71457,2,71458,71461,1,71462,71462,2,71463,71467,1,71724,71726,2,71727,71735,1,71736,71736,2,71737,71738,1,71984,71989,2,71991,71992,2,71995,71996,1,71997,71997,2,71998,71998,1,72e3,72e3,2,72002,72002,2,72003,72003,1,72145,72147,2,72148,72151,1,72154,72155,1,72156,72159,2,72160,72160,1,72164,72164,2,72193,72202,1,72243,72248,1,72249,72249,2,72251,72254,1,72263,72263,1,72273,72278,1,72279,72280,2,72281,72283,1,72330,72342,1,72343,72343,2,72344,72345,1,72544,72544,1,72545,72545,2,72546,72548,1,72549,72549,2,72550,72550,1,72551,72551,2,72751,72751,2,72752,72758,1,72760,72765,1,72766,72766,2,72767,72767,1,72850,72871,1,72873,72873,2,72874,72880,1,72881,72881,2,72882,72883,1,72884,72884,2,72885,72886,1,73009,73014,1,73018,73018,1,73020,73021,1,73023,73029,1,73031,73031,1,73098,73102,2,73104,73105,1,73107,73108,2,73109,73109,1,73110,73110,2,73111,73111,1,73459,73460,1,73461,73462,2,73472,73473,1,73475,73475,2,73524,73525,2,73526,73530,1,73534,73535,2,73536,73536,1,73537,73537,2,73538,73538,1,73562,73562,1,78896,78911,5,78912,78912,1,78919,78933,1,90398,90409,1,90410,90412,2,90413,90415,1,92912,92916,1,92976,92982,1,94031,94031,1,94033,94087,2,94095,94098,1,94180,94180,1,94192,94193,2,113821,113822,1,113824,113827,5,118528,118573,1,118576,118598,1,119141,119142,2,119143,119145,1,119149,119154,2,119155,119162,5,119163,119170,1,119173,119179,1,119210,119213,1,119362,119364,1,121344,121398,1,121403,121452,1,121461,121461,1,121476,121476,1,121499,121503,1,121505,121519,1,122880,122886,1,122888,122904,1,122907,122913,1,122915,122916,1,122918,122922,1,123023,123023,1,123184,123190,1,123566,123566,1,123628,123631,1,124140,124143,1,124398,124399,1,124643,124643,1,124646,124646,1,124654,124655,1,124661,124661,1,125136,125142,1,125252,125258,1,917505,917505,5,917536,917631,5,917760,917999,1],t.X)
B.bJ=s([0,64,1,65,90,3,91,96,1,97,122,3,123,169,1,170,170,3,171,185,1,186,186,3,187,191,1,192,214,3,215,215,1,216,246,3,247,247,1,248,696,3,697,735,1,736,740,3,741,745,1,746,747,36,748,767,1,768,879,2,880,883,4,884,884,1,885,887,4,890,893,4,894,894,1,895,895,4,900,900,4,901,901,1,902,902,4,903,903,1,904,906,4,908,908,4,910,929,4,931,993,4,994,1007,55,1008,1023,4,1024,1156,5,1157,1158,2,1159,1327,5,1329,1366,6,1369,1418,6,1421,1423,6,1425,1479,7,1488,1514,7,1519,1524,7,1536,1540,8,1541,1541,1,1542,1547,8,1548,1548,1,1549,1562,8,1563,1563,1,1564,1566,8,1567,1567,1,1568,1599,8,1600,1600,1,1601,1610,8,1611,1621,2,1622,1647,8,1648,1648,2,1649,1756,8,1757,1757,1,1758,1791,8,1792,1805,9,1807,1866,9,1869,1871,9,1872,1919,8,1920,1969,10,1984,2042,66,2045,2047,66,2048,2093,82,2096,2110,82,2112,2139,95,2142,2142,95,2144,2154,9,2160,2193,8,2199,2273,8,2274,2274,1,2275,2303,8,2304,2384,11,2385,2388,2,2389,2403,11,2404,2405,1,2406,2431,11,2432,2435,12,2437,2444,12,2447,2448,12,2451,2472,12,2474,2480,12,2482,2482,12,2486,2489,12,2492,2500,12,2503,2504,12,2507,2510,12,2519,2519,12,2524,2525,12,2527,2531,12,2534,2558,12,2561,2563,13,2565,2570,13,2575,2576,13,2579,2600,13,2602,2608,13,2610,2611,13,2613,2614,13,2616,2617,13,2620,2620,13,2622,2626,13,2631,2632,13,2635,2637,13,2641,2641,13,2649,2652,13,2654,2654,13,2662,2678,13,2689,2691,14,2693,2701,14,2703,2705,14,2707,2728,14,2730,2736,14,2738,2739,14,2741,2745,14,2748,2757,14,2759,2761,14,2763,2765,14,2768,2768,14,2784,2787,14,2790,2801,14,2809,2815,14,2817,2819,15,2821,2828,15,2831,2832,15,2835,2856,15,2858,2864,15,2866,2867,15,2869,2873,15,2876,2884,15,2887,2888,15,2891,2893,15,2901,2903,15,2908,2909,15,2911,2915,15,2918,2935,15,2946,2947,16,2949,2954,16,2958,2960,16,2962,2965,16,2969,2970,16,2972,2972,16,2974,2975,16,2979,2980,16,2984,2986,16,2990,3001,16,3006,3010,16,3014,3016,16,3018,3021,16,3024,3024,16,3031,3031,16,3046,3066,16,3072,3084,17,3086,3088,17,3090,3112,17,3114,3129,17,3132,3140,17,3142,3144,17,3146,3149,17,3157,3158,17,3160,3162,17,3164,3165,17,3168,3171,17,3174,3183,17,3191,3199,17,3200,3212,18,3214,3216,18,3218,3240,18,3242,3251,18,3253,3257,18,3260,3268,18,3270,3272,18,3274,3277,18,3285,3286,18,3292,3294,18,3296,3299,18,3302,3311,18,3313,3315,18,3328,3340,19,3342,3344,19,3346,3396,19,3398,3400,19,3402,3407,19,3412,3427,19,3430,3455,19,3457,3459,20,3461,3478,20,3482,3505,20,3507,3515,20,3517,3517,20,3520,3526,20,3530,3530,20,3535,3540,20,3542,3542,20,3544,3551,20,3558,3567,20,3570,3572,20,3585,3642,21,3647,3647,1,3648,3675,21,3713,3714,22,3716,3716,22,3718,3722,22,3724,3747,22,3749,3749,22,3751,3773,22,3776,3780,22,3782,3782,22,3784,3790,22,3792,3801,22,3804,3807,22,3840,3911,23,3913,3948,23,3953,3991,23,3993,4028,23,4030,4044,23,4046,4052,23,4053,4056,1,4057,4058,23,4096,4255,24,4256,4293,25,4295,4295,25,4301,4301,25,4304,4346,25,4347,4347,1,4348,4351,25,4352,4607,26,4608,4680,27,4682,4685,27,4688,4694,27,4696,4696,27,4698,4701,27,4704,4744,27,4746,4749,27,4752,4784,27,4786,4789,27,4792,4798,27,4800,4800,27,4802,4805,27,4808,4822,27,4824,4880,27,4882,4885,27,4888,4954,27,4957,4988,27,4992,5017,27,5024,5109,28,5112,5117,28,5120,5759,29,5760,5788,30,5792,5866,31,5867,5869,1,5870,5880,31,5888,5909,42,5919,5919,42,5920,5940,43,5941,5942,1,5952,5971,44,5984,5996,45,5998,6000,45,6002,6003,45,6016,6109,32,6112,6121,32,6128,6137,32,6144,6145,33,6146,6147,1,6148,6148,33,6149,6149,1,6150,6169,33,6176,6264,33,6272,6314,33,6320,6389,29,6400,6430,46,6432,6443,46,6448,6459,46,6464,6464,46,6468,6479,46,6480,6509,47,6512,6516,47,6528,6571,56,6576,6601,56,6608,6618,56,6622,6623,56,6624,6655,32,6656,6683,54,6686,6687,54,6688,6750,78,6752,6780,78,6783,6793,78,6800,6809,78,6816,6829,78,6832,6877,2,6880,6891,2,6912,6988,62,6990,7039,62,7040,7103,67,7104,7155,93,7164,7167,93,7168,7223,68,7227,7241,68,7245,7247,68,7248,7295,69,7296,7306,5,7312,7354,25,7357,7359,25,7360,7367,67,7376,7378,2,7379,7379,1,7380,7392,2,7393,7393,1,7394,7400,2,7401,7404,1,7405,7405,2,7406,7411,1,7412,7412,2,7413,7415,1,7416,7417,2,7418,7418,1,7424,7461,3,7462,7466,4,7467,7467,5,7468,7516,3,7517,7521,4,7522,7525,3,7526,7530,4,7531,7543,3,7544,7544,5,7545,7614,3,7615,7615,4,7616,7679,2,7680,7935,3,7936,7957,4,7960,7965,4,7968,8005,4,8008,8013,4,8016,8023,4,8025,8025,4,8027,8027,4,8029,8029,4,8031,8061,4,8064,8116,4,8118,8132,4,8134,8147,4,8150,8155,4,8157,8175,4,8178,8180,4,8182,8190,4,8192,8203,1,8204,8205,2,8206,8292,1,8294,8304,1,8305,8305,3,8308,8318,1,8319,8319,3,8320,8334,1,8336,8348,3,8352,8385,1,8400,8432,2,8448,8485,1,8486,8486,4,8487,8489,1,8490,8491,3,8492,8497,1,8498,8498,3,8499,8525,1,8526,8526,3,8527,8543,1,8544,8584,3,8585,8587,1,8592,9257,1,9280,9290,1,9312,10239,1,10240,10495,53,10496,11123,1,11126,11263,1,11264,11359,57,11360,11391,3,11392,11507,55,11513,11519,55,11520,11557,25,11559,11559,25,11565,11565,25,11568,11623,58,11631,11632,58,11647,11647,58,11648,11670,27,11680,11686,27,11688,11694,27,11696,11702,27,11704,11710,27,11712,11718,27,11720,11726,27,11728,11734,27,11736,11742,27,11744,11775,5,11776,11869,1,11904,11929,37,11931,12019,37,12032,12245,37,12272,12292,1,12293,12293,37,12294,12294,1,12295,12295,37,12296,12320,1,12321,12329,37,12330,12333,2,12334,12335,26,12336,12343,1,12344,12347,37,12348,12351,1,12353,12438,34,12441,12442,2,12443,12444,1,12445,12447,34,12448,12448,1,12449,12538,35,12539,12540,1,12541,12543,35,12549,12591,36,12593,12686,26,12688,12703,1,12704,12735,36,12736,12773,1,12783,12783,1,12784,12799,35,12800,12830,26,12832,12895,1,12896,12926,26,12927,13007,1,13008,13054,35,13055,13055,1,13056,13143,35,13144,13311,1,13312,19903,37,19904,19967,1,19968,40959,37,40960,42124,38,42128,42182,38,42192,42239,83,42240,42539,70,42560,42655,5,42656,42743,84,42752,42785,1,42786,42887,3,42888,42890,1,42891,42972,3,42993,43007,3,43008,43052,59,43056,43065,1,43072,43127,65,43136,43205,71,43214,43225,71,43232,43263,11,43264,43309,72,43310,43310,1,43311,43311,72,43312,43347,73,43359,43359,73,43360,43388,26,43392,43469,85,43471,43471,1,43472,43481,85,43486,43487,85,43488,43518,24,43520,43574,77,43584,43597,77,43600,43609,77,43612,43615,77,43616,43647,24,43648,43714,79,43739,43743,79,43744,43766,86,43777,43782,27,43785,43790,27,43793,43798,27,43808,43814,27,43816,43822,27,43824,43866,3,43867,43867,1,43868,43876,3,43877,43877,4,43878,43881,3,43882,43883,1,43888,43967,28,43968,44013,86,44016,44025,86,44032,55203,26,55216,55238,26,55243,55291,26,63744,64109,37,64112,64217,37,64256,64262,3,64275,64279,6,64285,64310,7,64312,64316,7,64318,64318,7,64320,64321,7,64323,64324,7,64326,64335,7,64336,64829,8,64830,64831,1,64832,64975,8,65008,65023,8,65024,65039,2,65040,65049,1,65056,65069,2,65070,65071,5,65072,65106,1,65108,65126,1,65128,65131,1,65136,65140,8,65142,65276,8,65279,65279,1,65281,65312,1,65313,65338,3,65339,65344,1,65345,65370,3,65371,65381,1,65382,65391,35,65392,65392,1,65393,65437,35,65438,65439,1,65440,65470,26,65474,65479,26,65482,65487,26,65490,65495,26,65498,65500,26,65504,65510,1,65512,65518,1,65529,65533,1,65536,65547,48,65549,65574,48,65576,65594,48,65596,65597,48,65599,65613,48,65616,65629,48,65664,65786,48,65792,65794,1,65799,65843,1,65847,65855,1,65856,65934,4,65936,65948,1,65952,65952,4,66e3,66044,1,66045,66045,2,66176,66204,74,66208,66256,75,66272,66272,2,66273,66299,1,66304,66339,39,66349,66351,39,66352,66378,40,66384,66426,120,66432,66461,49,66463,66463,49,66464,66499,60,66504,66517,60,66560,66639,41,66640,66687,50,66688,66717,51,66720,66729,51,66736,66771,136,66776,66811,136,66816,66855,106,66864,66915,103,66927,66927,103,66928,66938,161,66940,66954,161,66956,66962,161,66964,66965,161,66967,66977,161,66979,66993,161,66995,67001,161,67003,67004,161,67008,67059,169,67072,67382,110,67392,67413,110,67424,67431,110,67456,67461,3,67463,67504,3,67506,67514,3,67584,67589,52,67592,67592,52,67594,67637,52,67639,67640,52,67644,67644,52,67647,67647,52,67648,67669,87,67671,67679,87,67680,67711,118,67712,67742,117,67751,67759,117,67808,67826,128,67828,67829,128,67835,67839,128,67840,67867,64,67871,67871,64,67872,67897,76,67903,67903,76,67904,67929,171,67968,67999,98,68e3,68023,97,68028,68047,97,68050,68095,97,68096,68099,61,68101,68102,61,68108,68115,61,68117,68119,61,68121,68149,61,68152,68154,61,68159,68168,61,68176,68184,61,68192,68223,88,68224,68255,116,68288,68326,112,68331,68342,112,68352,68405,80,68409,68415,80,68416,68437,89,68440,68447,89,68448,68466,90,68472,68479,90,68480,68497,121,68505,68508,121,68521,68527,121,68608,68680,91,68736,68786,130,68800,68850,130,68858,68863,130,68864,68903,146,68912,68921,146,68928,68965,164,68969,68997,164,69006,69007,164,69216,69246,8,69248,69289,156,69291,69293,156,69296,69297,156,69314,69319,8,69328,69336,8,69370,69375,8,69376,69415,148,69424,69465,147,69488,69513,158,69552,69579,153,69600,69622,149,69632,69709,94,69714,69749,94,69759,69759,94,69760,69826,92,69837,69837,92,69840,69864,101,69872,69881,101,69888,69940,96,69942,69959,96,69968,70006,111,70016,70111,100,70113,70132,20,70144,70161,109,70163,70209,109,70272,70278,129,70280,70280,129,70282,70285,129,70287,70301,129,70303,70313,129,70320,70378,123,70384,70393,123,70400,70403,107,70405,70412,107,70415,70416,107,70419,70440,107,70442,70448,107,70450,70451,107,70453,70457,107,70459,70459,2,70460,70468,107,70471,70472,107,70475,70477,107,70480,70480,107,70487,70487,107,70493,70499,107,70502,70508,107,70512,70516,107,70528,70537,170,70539,70539,170,70542,70542,170,70544,70581,170,70583,70592,170,70594,70594,170,70597,70597,170,70599,70602,170,70604,70613,170,70615,70616,170,70625,70626,170,70656,70747,135,70749,70753,135,70784,70855,124,70864,70873,124,71040,71093,122,71096,71133,122,71168,71236,114,71248,71257,114,71264,71276,33,71296,71353,102,71360,71369,102,71376,71395,24,71424,71450,126,71453,71467,126,71472,71494,126,71680,71739,142,71840,71922,125,71935,71935,125,71936,71942,154,71945,71945,154,71948,71955,154,71957,71958,154,71960,71989,154,71991,71992,154,71995,72006,154,72016,72025,154,72096,72103,150,72106,72151,150,72154,72164,150,72192,72263,141,72272,72354,140,72368,72383,29,72384,72440,119,72448,72457,11,72544,72551,100,72640,72673,168,72688,72697,168,72704,72712,133,72714,72758,133,72760,72773,133,72784,72812,133,72816,72847,134,72850,72871,134,72873,72886,134,72960,72966,138,72968,72969,138,72971,73014,138,73018,73018,138,73020,73021,138,73023,73031,138,73040,73049,138,73056,73061,143,73063,73064,143,73066,73102,143,73104,73105,143,73107,73112,143,73120,73129,143,73136,73179,173,73184,73193,173,73440,73464,144,73472,73488,162,73490,73530,162,73534,73562,162,73648,73648,83,73664,73713,16,73727,73727,16,73728,74649,63,74752,74862,63,74864,74868,63,74880,75075,63,77712,77810,157,77824,78933,81,78944,82938,81,82944,83526,127,90368,90425,165,92160,92728,84,92736,92766,115,92768,92777,115,92782,92783,115,92784,92862,159,92864,92873,159,92880,92909,104,92912,92917,104,92928,92997,108,93008,93017,108,93019,93025,108,93027,93047,108,93053,93071,108,93504,93561,166,93760,93850,145,93856,93880,174,93883,93907,174,93952,94026,99,94031,94087,99,94095,94111,99,94176,94176,137,94177,94177,139,94178,94179,37,94180,94180,155,94192,94198,37,94208,101119,137,101120,101589,155,101631,101631,155,101632,101662,137,101760,101874,137,110576,110579,35,110581,110587,35,110589,110590,35,110592,110592,35,110593,110879,34,110880,110882,35,110898,110898,34,110928,110930,34,110933,110933,35,110948,110951,35,110960,111355,139,113664,113770,105,113776,113788,105,113792,113800,105,113808,113817,105,113820,113823,105,113824,113827,1,117760,118012,1,118016,118451,1,118458,118480,1,118496,118512,1,118528,118573,2,118576,118598,2,118608,118723,1,118784,119029,1,119040,119078,1,119081,119142,1,119143,119145,2,119146,119162,1,119163,119170,2,119171,119172,1,119173,119179,2,119180,119209,1,119210,119213,2,119214,119274,1,119296,119365,4,119488,119507,1,119520,119539,1,119552,119638,1,119648,119672,1,119808,119892,1,119894,119964,1,119966,119967,1,119970,119970,1,119973,119974,1,119977,119980,1,119982,119993,1,119995,119995,1,119997,120003,1,120005,120069,1,120071,120074,1,120077,120084,1,120086,120092,1,120094,120121,1,120123,120126,1,120128,120132,1,120134,120134,1,120138,120144,1,120146,120485,1,120488,120779,1,120782,120831,1,120832,121483,131,121499,121503,131,121505,121519,131,122624,122654,3,122661,122666,3,122880,122886,57,122888,122904,57,122907,122913,57,122915,122916,57,122918,122922,57,122928,122989,5,123023,123023,5,123136,123180,151,123184,123197,151,123200,123209,151,123214,123215,151,123536,123566,160,123584,123641,152,123647,123647,152,124112,124153,163,124368,124410,167,124415,124415,167,124608,124638,172,124640,124661,172,124670,124671,172,124896,124902,27,124904,124907,27,124909,124910,27,124912,124926,27,124928,125124,113,125127,125142,113,125184,125259,132,125264,125273,132,125278,125279,132,126065,126132,1,126209,126269,1,126464,126467,8,126469,126495,8,126497,126498,8,126500,126500,8,126503,126503,8,126505,126514,8,126516,126519,8,126521,126521,8,126523,126523,8,126530,126530,8,126535,126535,8,126537,126537,8,126539,126539,8,126541,126543,8,126545,126546,8,126548,126548,8,126551,126551,8,126553,126553,8,126555,126555,8,126557,126557,8,126559,126559,8,126561,126562,8,126564,126564,8,126567,126570,8,126572,126578,8,126580,126583,8,126585,126588,8,126590,126590,8,126592,126601,8,126603,126619,8,126625,126627,8,126629,126633,8,126635,126651,8,126704,126705,8,126976,127019,1,127024,127123,1,127136,127150,1,127153,127167,1,127169,127183,1,127185,127221,1,127232,127405,1,127462,127487,1,127488,127488,34,127489,127490,1,127504,127547,1,127552,127560,1,127568,127569,1,127584,127589,1,127744,128728,1,128732,128748,1,128752,128764,1,128768,128985,1,128992,129003,1,129008,129008,1,129024,129035,1,129040,129095,1,129104,129113,1,129120,129159,1,129168,129197,1,129200,129211,1,129216,129217,1,129232,129240,1,129280,129623,1,129632,129645,1,129648,129660,1,129664,129674,1,129678,129734,1,129736,129736,1,129741,129756,1,129759,129770,1,129775,129784,1,129792,129938,1,129940,130042,1,131072,173791,37,173824,178205,37,178208,183981,37,183984,191456,37,191472,192093,37,194560,195101,37,196608,201546,37,201552,210041,37,917505,917505,1,917536,917631,1,917760,917999,2],t.X)
B.bK=s([32],t.X)
B.bL=s([46,44],t.X)
B.bM=s([768,788,230,789,789,232,790,793,220,794,794,232,795,795,216,796,800,220,801,802,202,803,806,220,807,808,202,809,819,220,820,824,1,825,828,220,829,836,230,837,837,240,838,838,230,839,841,220,842,844,230,845,846,220,848,850,230,851,854,220,855,855,230,856,856,232,857,858,220,859,859,230,860,860,233,861,862,234,863,863,233,864,865,234,866,866,233,867,879,230,1155,1159,230,1425,1425,220,1426,1429,230,1430,1430,220,1431,1433,230,1434,1434,222,1435,1435,220,1436,1441,230,1442,1447,220,1448,1449,230,1450,1450,220,1451,1452,230,1453,1453,222,1454,1454,228,1455,1455,230,1456,1456,10,1457,1457,11,1458,1458,12,1459,1459,13,1460,1460,14,1461,1461,15,1462,1462,16,1463,1463,17,1464,1464,18,1465,1466,19,1467,1467,20,1468,1468,21,1469,1469,22,1471,1471,23,1473,1473,24,1474,1474,25,1476,1476,230,1477,1477,220,1479,1479,18,1552,1559,230,1560,1560,30,1561,1561,31,1562,1562,32,1611,1611,27,1612,1612,28,1613,1613,29,1614,1614,30,1615,1615,31,1616,1616,32,1617,1617,33,1618,1618,34,1619,1620,230,1621,1622,220,1623,1627,230,1628,1628,220,1629,1630,230,1631,1631,220,1648,1648,35,1750,1756,230,1759,1762,230,1763,1763,220,1764,1764,230,1767,1768,230,1770,1770,220,1771,1772,230,1773,1773,220,1809,1809,36,1840,1840,230,1841,1841,220,1842,1843,230,1844,1844,220,1845,1846,230,1847,1849,220,1850,1850,230,1851,1852,220,1853,1853,230,1854,1854,220,1855,1857,230,1858,1858,220,1859,1859,230,1860,1860,220,1861,1861,230,1862,1862,220,1863,1863,230,1864,1864,220,1865,1866,230,2027,2033,230,2034,2034,220,2035,2035,230,2045,2045,220,2070,2073,230,2075,2083,230,2085,2087,230,2089,2093,230,2137,2139,220,2199,2200,230,2201,2203,220,2204,2207,230,2250,2254,230,2255,2259,220,2260,2273,230,2275,2275,220,2276,2277,230,2278,2278,220,2279,2280,230,2281,2281,220,2282,2284,230,2285,2287,220,2288,2288,27,2289,2289,28,2290,2290,29,2291,2293,230,2294,2294,220,2295,2296,230,2297,2298,220,2299,2303,230,2364,2364,7,2381,2381,9,2385,2385,230,2386,2386,220,2387,2388,230,2492,2492,7,2509,2509,9,2558,2558,230,2620,2620,7,2637,2637,9,2748,2748,7,2765,2765,9,2876,2876,7,2893,2893,9,3021,3021,9,3132,3132,7,3149,3149,9,3157,3157,84,3158,3158,91,3260,3260,7,3277,3277,9,3387,3388,9,3405,3405,9,3530,3530,9,3640,3641,103,3642,3642,9,3656,3659,107,3768,3769,118,3770,3770,9,3784,3787,122,3864,3865,220,3893,3893,220,3895,3895,220,3897,3897,216,3953,3953,129,3954,3954,130,3956,3956,132,3962,3965,130,3968,3968,130,3970,3971,230,3972,3972,9,3974,3975,230,4038,4038,220,4151,4151,7,4153,4154,9,4237,4237,220,4957,4959,230,5908,5909,9,5940,5940,9,6098,6098,9,6109,6109,230,6313,6313,228,6457,6457,222,6458,6458,230,6459,6459,220,6679,6679,230,6680,6680,220,6752,6752,9,6773,6780,230,6783,6783,220,6832,6836,230,6837,6842,220,6843,6844,230,6845,6845,220,6847,6848,220,6849,6850,230,6851,6852,220,6853,6857,230,6858,6858,220,6859,6876,230,6877,6877,220,6880,6885,230,6886,6886,220,6887,6890,230,6891,6891,234,6964,6964,7,6980,6980,9,7019,7019,230,7020,7020,220,7021,7027,230,7082,7083,9,7142,7142,7,7154,7155,9,7223,7223,7,7376,7378,230,7380,7380,1,7381,7385,220,7386,7387,230,7388,7391,220,7392,7392,230,7394,7400,1,7405,7405,220,7412,7412,230,7416,7417,230,7616,7617,230,7618,7618,220,7619,7625,230,7626,7626,220,7627,7628,230,7629,7629,234,7630,7630,214,7631,7631,220,7632,7632,202,7633,7669,230,7670,7670,232,7671,7672,228,7673,7673,220,7674,7674,218,7675,7675,230,7676,7676,233,7677,7677,220,7678,7678,230,7679,7679,220,8400,8401,230,8402,8403,1,8404,8407,230,8408,8410,1,8411,8412,230,8417,8417,230,8421,8422,1,8423,8423,230,8424,8424,220,8425,8425,230,8426,8427,1,8428,8431,220,8432,8432,230,11503,11505,230,11647,11647,9,11744,11775,230,12330,12330,218,12331,12331,228,12332,12332,232,12333,12333,222,12334,12335,224,12441,12442,8,42607,42607,230,42612,42621,230,42654,42655,230,42736,42737,230,43014,43014,9,43052,43052,9,43204,43204,9,43232,43249,230,43307,43309,220,43347,43347,9,43443,43443,7,43456,43456,9,43696,43696,230,43698,43699,230,43700,43700,220,43703,43704,230,43710,43711,230,43713,43713,230,43766,43766,9,44013,44013,9,64286,64286,26,65056,65062,230,65063,65069,220,65070,65071,230,66045,66045,220,66272,66272,220,66422,66426,230,68109,68109,220,68111,68111,230,68152,68152,230,68153,68153,1,68154,68154,220,68159,68159,9,68325,68325,230,68326,68326,220,68900,68903,230,68969,68973,230,69291,69292,230,69370,69371,220,69373,69375,220,69446,69447,220,69448,69450,230,69451,69451,220,69452,69452,230,69453,69456,220,69506,69506,230,69507,69507,220,69508,69508,230,69509,69509,220,69702,69702,9,69744,69744,9,69759,69759,9,69817,69817,9,69818,69818,7,69888,69890,230,69939,69940,9,70003,70003,7,70080,70080,9,70090,70090,7,70197,70197,9,70198,70198,7,70377,70377,7,70378,70378,9,70459,70460,7,70477,70477,9,70502,70508,230,70512,70516,230,70606,70608,9,70722,70722,9,70726,70726,7,70750,70750,230,70850,70850,9,70851,70851,7,71103,71103,9,71104,71104,7,71231,71231,9,71350,71350,9,71351,71351,7,71467,71467,9,71737,71737,9,71738,71738,7,71997,71998,9,72003,72003,7,72160,72160,9,72244,72244,9,72263,72263,9,72345,72345,9,72767,72767,9,73026,73026,7,73028,73029,9,73111,73111,9,73537,73538,9,90415,90415,9,92912,92916,1,92976,92982,230,94192,94193,6,113822,113822,1,119141,119142,216,119143,119145,1,119149,119149,226,119150,119154,216,119163,119170,220,119173,119177,230,119178,119179,220,119210,119213,230,119362,119364,230,122880,122886,230,122888,122904,230,122907,122913,230,122915,122916,230,122918,122922,230,123023,123023,230,123184,123190,230,123566,123566,230,123628,123631,230,124140,124141,232,124142,124142,220,124143,124143,230,124398,124398,230,124399,124399,220,124643,124643,230,124646,124646,230,124654,124655,230,124661,124661,230,125136,125142,220,125252,125257,230,125258,125258,7],t.X)
B.er=new A.e(-1,-1)
B.dO=new A.e(1,-1)
B.dN=new A.e(1,1)
B.eq=new A.e(-1,1)
B.bN=s([B.er,B.dO,B.dN,B.eq],t.I)
B.bP=s([173,173,1,847,847,1,1564,1564,1,4447,4448,1,6068,6069,1,6155,6159,1,8203,8207,1,8234,8238,1,8288,8303,1,12644,12644,1,65024,65039,1,65279,65279,1,65440,65440,1,65520,65528,1,113824,113827,1,119155,119162,1,917504,921599,1],t.X)
B.bS=s(["text-transform","text-letter-spacing","text-max-width","text-justify","text-anchor","text-rotate","text-font","icon-anchor"],t.s)
B.L=s([40,41,41,40,60,62,62,60,91,93,93,91,123,125,125,123,171,187,187,171,3898,3899,3899,3898,3900,3901,3901,3900,5787,5788,5788,5787,8249,8250,8250,8249,8261,8262,8262,8261,8317,8318,8318,8317,8333,8334,8334,8333,8712,8715,8713,8716,8714,8717,8715,8712,8716,8713,8717,8714,8725,10741,8735,11262,8736,10659,8737,10651,8738,10656,8740,10990,8764,8765,8765,8764,8771,8909,8773,8780,8780,8773,8786,8787,8787,8786,8788,8789,8789,8788,8804,8805,8805,8804,8806,8807,8807,8806,8808,8809,8809,8808,8810,8811,8811,8810,8814,8815,8815,8814,8816,8817,8817,8816,8818,8819,8819,8818,8820,8821,8821,8820,8822,8823,8823,8822,8824,8825,8825,8824,8826,8827,8827,8826,8828,8829,8829,8828,8830,8831,8831,8830,8832,8833,8833,8832,8834,8835,8835,8834,8836,8837,8837,8836,8838,8839,8839,8838,8840,8841,8841,8840,8842,8843,8843,8842,8847,8848,8848,8847,8849,8850,8850,8849,8856,10680,8866,8867,8867,8866,8870,10974,8872,10980,8873,10979,8875,10981,8880,8881,8881,8880,8882,8883,8883,8882,8884,8885,8885,8884,8886,8887,8887,8886,8888,10204,8905,8906,8906,8905,8907,8908,8908,8907,8909,8771,8912,8913,8913,8912,8918,8919,8919,8918,8920,8921,8921,8920,8922,8923,8923,8922,8924,8925,8925,8924,8926,8927,8927,8926,8928,8929,8929,8928,8930,8931,8931,8930,8932,8933,8933,8932,8934,8935,8935,8934,8936,8937,8937,8936,8938,8939,8939,8938,8940,8941,8941,8940,8944,8945,8945,8944,8946,8954,8947,8955,8948,8956,8950,8957,8951,8958,8954,8946,8955,8947,8956,8948,8957,8950,8958,8951,8968,8969,8969,8968,8970,8971,8971,8970,9001,9002,9002,9001,10088,10089,10089,10088,10090,10091,10091,10090,10092,10093,10093,10092,10094,10095,10095,10094,10096,10097,10097,10096,10098,10099,10099,10098,10100,10101,10101,10100,10179,10180,10180,10179,10181,10182,10182,10181,10184,10185,10185,10184,10187,10189,10189,10187,10197,10198,10198,10197,10204,8888,10205,10206,10206,10205,10210,10211,10211,10210,10212,10213,10213,10212,10214,10215,10215,10214,10216,10217,10217,10216,10218,10219,10219,10218,10220,10221,10221,10220,10222,10223,10223,10222,10627,10628,10628,10627,10629,10630,10630,10629,10631,10632,10632,10631,10633,10634,10634,10633,10635,10636,10636,10635,10637,10640,10638,10639,10639,10638,10640,10637,10641,10642,10642,10641,10643,10644,10644,10643,10645,10646,10646,10645,10647,10648,10648,10647,10651,8737,10656,8738,10659,8736,10660,10661,10661,10660,10664,10665,10665,10664,10666,10667,10667,10666,10668,10669,10669,10668,10670,10671,10671,10670,10680,8856,10688,10689,10689,10688,10692,10693,10693,10692,10703,10704,10704,10703,10705,10706,10706,10705,10708,10709,10709,10708,10712,10713,10713,10712,10714,10715,10715,10714,10728,10729,10729,10728,10741,8725,10744,10745,10745,10744,10748,10749,10749,10748,10795,10796,10796,10795,10797,10798,10798,10797,10804,10805,10805,10804,10812,10813,10813,10812,10852,10853,10853,10852,10873,10874,10874,10873,10875,10876,10876,10875,10877,10878,10878,10877,10879,10880,10880,10879,10881,10882,10882,10881,10883,10884,10884,10883,10885,10886,10886,10885,10887,10888,10888,10887,10889,10890,10890,10889,10891,10892,10892,10891,10893,10894,10894,10893,10895,10896,10896,10895,10897,10898,10898,10897,10899,10900,10900,10899,10901,10902,10902,10901,10903,10904,10904,10903,10905,10906,10906,10905,10907,10908,10908,10907,10909,10910,10910,10909,10911,10912,10912,10911,10913,10914,10914,10913,10918,10919,10919,10918,10920,10921,10921,10920,10922,10923,10923,10922,10924,10925,10925,10924,10927,10928,10928,10927,10929,10930,10930,10929,10931,10932,10932,10931,10933,10934,10934,10933,10935,10936,10936,10935,10937,10938,10938,10937,10939,10940,10940,10939,10941,10942,10942,10941,10943,10944,10944,10943,10945,10946,10946,10945,10947,10948,10948,10947,10949,10950,10950,10949,10951,10952,10952,10951,10953,10954,10954,10953,10955,10956,10956,10955,10957,10958,10958,10957,10959,10960,10960,10959,10961,10962,10962,10961,10963,10964,10964,10963,10965,10966,10966,10965,10974,8870,10979,8873,10980,8872,10981,8875,10988,10989,10989,10988,10990,8740,10999,11e3,11e3,10999,11001,11002,11002,11001,11262,8735,11778,11779,11779,11778,11780,11781,11781,11780,11785,11786,11786,11785,11788,11789,11789,11788,11804,11805,11805,11804,11808,11809,11809,11808,11810,11811,11811,11810,11812,11813,11813,11812,11814,11815,11815,11814,11816,11817,11817,11816,11861,11862,11862,11861,11863,11864,11864,11863,11865,11866,11866,11865,11867,11868,11868,11867,12296,12297,12297,12296,12298,12299,12299,12298,12300,12301,12301,12300,12302,12303,12303,12302,12304,12305,12305,12304,12308,12309,12309,12308,12310,12311,12311,12310,12312,12313,12313,12312,12314,12315,12315,12314,65113,65114,65114,65113,65115,65116,65116,65115,65117,65118,65118,65117,65124,65125,65125,65124,65288,65289,65289,65288,65308,65310,65310,65308,65339,65341,65341,65339,65371,65373,65373,65371,65375,65376,65376,65375,65378,65379,65379,65378],t.X)
B.M=s([60,824,8814,61,824,8800,62,824,8815,65,768,192,65,769,193,65,770,194,65,771,195,65,772,256,65,774,258,65,775,550,65,776,196,65,777,7842,65,778,197,65,780,461,65,783,512,65,785,514,65,803,7840,65,805,7680,65,808,260,66,775,7682,66,803,7684,66,817,7686,67,769,262,67,770,264,67,775,266,67,780,268,67,807,199,68,775,7690,68,780,270,68,803,7692,68,807,7696,68,813,7698,68,817,7694,69,768,200,69,769,201,69,770,202,69,771,7868,69,772,274,69,774,276,69,775,278,69,776,203,69,777,7866,69,780,282,69,783,516,69,785,518,69,803,7864,69,807,552,69,808,280,69,813,7704,69,816,7706,70,775,7710,71,769,500,71,770,284,71,772,7712,71,774,286,71,775,288,71,780,486,71,807,290,72,770,292,72,775,7714,72,776,7718,72,780,542,72,803,7716,72,807,7720,72,814,7722,73,768,204,73,769,205,73,770,206,73,771,296,73,772,298,73,774,300,73,775,304,73,776,207,73,777,7880,73,780,463,73,783,520,73,785,522,73,803,7882,73,808,302,73,816,7724,74,770,308,75,769,7728,75,780,488,75,803,7730,75,807,310,75,817,7732,76,769,313,76,780,317,76,803,7734,76,807,315,76,813,7740,76,817,7738,77,769,7742,77,775,7744,77,803,7746,78,768,504,78,769,323,78,771,209,78,775,7748,78,780,327,78,803,7750,78,807,325,78,813,7754,78,817,7752,79,768,210,79,769,211,79,770,212,79,771,213,79,772,332,79,774,334,79,775,558,79,776,214,79,777,7886,79,779,336,79,780,465,79,783,524,79,785,526,79,795,416,79,803,7884,79,808,490,80,769,7764,80,775,7766,82,769,340,82,775,7768,82,780,344,82,783,528,82,785,530,82,803,7770,82,807,342,82,817,7774,83,769,346,83,770,348,83,775,7776,83,780,352,83,803,7778,83,806,536,83,807,350,84,775,7786,84,780,356,84,803,7788,84,806,538,84,807,354,84,813,7792,84,817,7790,85,768,217,85,769,218,85,770,219,85,771,360,85,772,362,85,774,364,85,776,220,85,777,7910,85,778,366,85,779,368,85,780,467,85,783,532,85,785,534,85,795,431,85,803,7908,85,804,7794,85,808,370,85,813,7798,85,816,7796,86,771,7804,86,803,7806,87,768,7808,87,769,7810,87,770,372,87,775,7814,87,776,7812,87,803,7816,88,775,7818,88,776,7820,89,768,7922,89,769,221,89,770,374,89,771,7928,89,772,562,89,775,7822,89,776,376,89,777,7926,89,803,7924,90,769,377,90,770,7824,90,775,379,90,780,381,90,803,7826,90,817,7828,97,768,224,97,769,225,97,770,226,97,771,227,97,772,257,97,774,259,97,775,551,97,776,228,97,777,7843,97,778,229,97,780,462,97,783,513,97,785,515,97,803,7841,97,805,7681,97,808,261,98,775,7683,98,803,7685,98,817,7687,99,769,263,99,770,265,99,775,267,99,780,269,99,807,231,100,775,7691,100,780,271,100,803,7693,100,807,7697,100,813,7699,100,817,7695,101,768,232,101,769,233,101,770,234,101,771,7869,101,772,275,101,774,277,101,775,279,101,776,235,101,777,7867,101,780,283,101,783,517,101,785,519,101,803,7865,101,807,553,101,808,281,101,813,7705,101,816,7707,102,775,7711,103,769,501,103,770,285,103,772,7713,103,774,287,103,775,289,103,780,487,103,807,291,104,770,293,104,775,7715,104,776,7719,104,780,543,104,803,7717,104,807,7721,104,814,7723,104,817,7830,105,768,236,105,769,237,105,770,238,105,771,297,105,772,299,105,774,301,105,776,239,105,777,7881,105,780,464,105,783,521,105,785,523,105,803,7883,105,808,303,105,816,7725,106,770,309,106,780,496,107,769,7729,107,780,489,107,803,7731,107,807,311,107,817,7733,108,769,314,108,780,318,108,803,7735,108,807,316,108,813,7741,108,817,7739,109,769,7743,109,775,7745,109,803,7747,110,768,505,110,769,324,110,771,241,110,775,7749,110,780,328,110,803,7751,110,807,326,110,813,7755,110,817,7753,111,768,242,111,769,243,111,770,244,111,771,245,111,772,333,111,774,335,111,775,559,111,776,246,111,777,7887,111,779,337,111,780,466,111,783,525,111,785,527,111,795,417,111,803,7885,111,808,491,112,769,7765,112,775,7767,114,769,341,114,775,7769,114,780,345,114,783,529,114,785,531,114,803,7771,114,807,343,114,817,7775,115,769,347,115,770,349,115,775,7777,115,780,353,115,803,7779,115,806,537,115,807,351,116,775,7787,116,776,7831,116,780,357,116,803,7789,116,806,539,116,807,355,116,813,7793,116,817,7791,117,768,249,117,769,250,117,770,251,117,771,361,117,772,363,117,774,365,117,776,252,117,777,7911,117,778,367,117,779,369,117,780,468,117,783,533,117,785,535,117,795,432,117,803,7909,117,804,7795,117,808,371,117,813,7799,117,816,7797,118,771,7805,118,803,7807,119,768,7809,119,769,7811,119,770,373,119,775,7815,119,776,7813,119,778,7832,119,803,7817,120,775,7819,120,776,7821,121,768,7923,121,769,253,121,770,375,121,771,7929,121,772,563,121,775,7823,121,776,255,121,777,7927,121,778,7833,121,803,7925,122,769,378,122,770,7825,122,775,380,122,780,382,122,803,7827,122,817,7829,168,768,8173,168,769,901,168,834,8129,194,768,7846,194,769,7844,194,771,7850,194,777,7848,196,772,478,197,769,506,198,769,508,198,772,482,199,769,7688,202,768,7872,202,769,7870,202,771,7876,202,777,7874,207,769,7726,212,768,7890,212,769,7888,212,771,7894,212,777,7892,213,769,7756,213,772,556,213,776,7758,214,772,554,216,769,510,220,768,475,220,769,471,220,772,469,220,780,473,226,768,7847,226,769,7845,226,771,7851,226,777,7849,228,772,479,229,769,507,230,769,509,230,772,483,231,769,7689,234,768,7873,234,769,7871,234,771,7877,234,777,7875,239,769,7727,244,768,7891,244,769,7889,244,771,7895,244,777,7893,245,769,7757,245,772,557,245,776,7759,246,772,555,248,769,511,252,768,476,252,769,472,252,772,470,252,780,474,258,768,7856,258,769,7854,258,771,7860,258,777,7858,259,768,7857,259,769,7855,259,771,7861,259,777,7859,274,768,7700,274,769,7702,275,768,7701,275,769,7703,332,768,7760,332,769,7762,333,768,7761,333,769,7763,346,775,7780,347,775,7781,352,775,7782,353,775,7783,360,769,7800,361,769,7801,362,776,7802,363,776,7803,383,775,7835,416,768,7900,416,769,7898,416,771,7904,416,777,7902,416,803,7906,417,768,7901,417,769,7899,417,771,7905,417,777,7903,417,803,7907,431,768,7914,431,769,7912,431,771,7918,431,777,7916,431,803,7920,432,768,7915,432,769,7913,432,771,7919,432,777,7917,432,803,7921,439,780,494,490,772,492,491,772,493,550,772,480,551,772,481,552,774,7708,553,774,7709,558,772,560,559,772,561,658,780,495,913,768,8122,913,769,902,913,772,8121,913,774,8120,913,787,7944,913,788,7945,913,837,8124,917,768,8136,917,769,904,917,787,7960,917,788,7961,919,768,8138,919,769,905,919,787,7976,919,788,7977,919,837,8140,921,768,8154,921,769,906,921,772,8153,921,774,8152,921,776,938,921,787,7992,921,788,7993,927,768,8184,927,769,908,927,787,8008,927,788,8009,929,788,8172,933,768,8170,933,769,910,933,772,8169,933,774,8168,933,776,939,933,788,8025,937,768,8186,937,769,911,937,787,8040,937,788,8041,937,837,8188,940,837,8116,942,837,8132,945,768,8048,945,769,940,945,772,8113,945,774,8112,945,787,7936,945,788,7937,945,834,8118,945,837,8115,949,768,8050,949,769,941,949,787,7952,949,788,7953,951,768,8052,951,769,942,951,787,7968,951,788,7969,951,834,8134,951,837,8131,953,768,8054,953,769,943,953,772,8145,953,774,8144,953,776,970,953,787,7984,953,788,7985,953,834,8150,959,768,8056,959,769,972,959,787,8000,959,788,8001,961,787,8164,961,788,8165,965,768,8058,965,769,973,965,772,8161,965,774,8160,965,776,971,965,787,8016,965,788,8017,965,834,8166,969,768,8060,969,769,974,969,787,8032,969,788,8033,969,834,8182,969,837,8179,970,768,8146,970,769,912,970,834,8151,971,768,8162,971,769,944,971,834,8167,974,837,8180,978,769,979,978,776,980,1030,776,1031,1040,774,1232,1040,776,1234,1043,769,1027,1045,768,1024,1045,774,1238,1045,776,1025,1046,774,1217,1046,776,1244,1047,776,1246,1048,768,1037,1048,772,1250,1048,774,1049,1048,776,1252,1050,769,1036,1054,776,1254,1059,772,1262,1059,774,1038,1059,776,1264,1059,779,1266,1063,776,1268,1067,776,1272,1069,776,1260,1072,774,1233,1072,776,1235,1075,769,1107,1077,768,1104,1077,774,1239,1077,776,1105,1078,774,1218,1078,776,1245,1079,776,1247,1080,768,1117,1080,772,1251,1080,774,1081,1080,776,1253,1082,769,1116,1086,776,1255,1091,772,1263,1091,774,1118,1091,776,1265,1091,779,1267,1095,776,1269,1099,776,1273,1101,776,1261,1110,776,1111,1140,783,1142,1141,783,1143,1240,776,1242,1241,776,1243,1256,776,1258,1257,776,1259,1575,1619,1570,1575,1620,1571,1575,1621,1573,1608,1620,1572,1610,1620,1574,1729,1620,1730,1746,1620,1747,1749,1620,1728,2344,2364,2345,2352,2364,2353,2355,2364,2356,2503,2494,2507,2503,2519,2508,2887,2878,2891,2887,2902,2888,2887,2903,2892,2962,3031,2964,3014,3006,3018,3014,3031,3020,3015,3006,3019,3142,3158,3144,3263,3285,3264,3270,3266,3274,3270,3285,3271,3270,3286,3272,3274,3285,3275,3398,3390,3402,3398,3415,3404,3399,3390,3403,3545,3530,3546,3545,3535,3548,3545,3551,3550,3548,3530,3549,4133,4142,4134,6917,6965,6918,6919,6965,6920,6921,6965,6922,6923,6965,6924,6925,6965,6926,6929,6965,6930,6970,6965,6971,6972,6965,6973,6974,6965,6976,6975,6965,6977,6978,6965,6979,7734,772,7736,7735,772,7737,7770,772,7772,7771,772,7773,7778,775,7784,7779,775,7785,7840,770,7852,7840,774,7862,7841,770,7853,7841,774,7863,7864,770,7878,7865,770,7879,7884,770,7896,7885,770,7897,7936,768,7938,7936,769,7940,7936,834,7942,7936,837,8064,7937,768,7939,7937,769,7941,7937,834,7943,7937,837,8065,7938,837,8066,7939,837,8067,7940,837,8068,7941,837,8069,7942,837,8070,7943,837,8071,7944,768,7946,7944,769,7948,7944,834,7950,7944,837,8072,7945,768,7947,7945,769,7949,7945,834,7951,7945,837,8073,7946,837,8074,7947,837,8075,7948,837,8076,7949,837,8077,7950,837,8078,7951,837,8079,7952,768,7954,7952,769,7956,7953,768,7955,7953,769,7957,7960,768,7962,7960,769,7964,7961,768,7963,7961,769,7965,7968,768,7970,7968,769,7972,7968,834,7974,7968,837,8080,7969,768,7971,7969,769,7973,7969,834,7975,7969,837,8081,7970,837,8082,7971,837,8083,7972,837,8084,7973,837,8085,7974,837,8086,7975,837,8087,7976,768,7978,7976,769,7980,7976,834,7982,7976,837,8088,7977,768,7979,7977,769,7981,7977,834,7983,7977,837,8089,7978,837,8090,7979,837,8091,7980,837,8092,7981,837,8093,7982,837,8094,7983,837,8095,7984,768,7986,7984,769,7988,7984,834,7990,7985,768,7987,7985,769,7989,7985,834,7991,7992,768,7994,7992,769,7996,7992,834,7998,7993,768,7995,7993,769,7997,7993,834,7999,8000,768,8002,8000,769,8004,8001,768,8003,8001,769,8005,8008,768,8010,8008,769,8012,8009,768,8011,8009,769,8013,8016,768,8018,8016,769,8020,8016,834,8022,8017,768,8019,8017,769,8021,8017,834,8023,8025,768,8027,8025,769,8029,8025,834,8031,8032,768,8034,8032,769,8036,8032,834,8038,8032,837,8096,8033,768,8035,8033,769,8037,8033,834,8039,8033,837,8097,8034,837,8098,8035,837,8099,8036,837,8100,8037,837,8101,8038,837,8102,8039,837,8103,8040,768,8042,8040,769,8044,8040,834,8046,8040,837,8104,8041,768,8043,8041,769,8045,8041,834,8047,8041,837,8105,8042,837,8106,8043,837,8107,8044,837,8108,8045,837,8109,8046,837,8110,8047,837,8111,8048,837,8114,8052,837,8130,8060,837,8178,8118,837,8119,8127,768,8141,8127,769,8142,8127,834,8143,8134,837,8135,8182,837,8183,8190,768,8157,8190,769,8158,8190,834,8159,8592,824,8602,8594,824,8603,8596,824,8622,8656,824,8653,8658,824,8655,8660,824,8654,8707,824,8708,8712,824,8713,8715,824,8716,8739,824,8740,8741,824,8742,8764,824,8769,8771,824,8772,8773,824,8775,8776,824,8777,8781,824,8813,8801,824,8802,8804,824,8816,8805,824,8817,8818,824,8820,8819,824,8821,8822,824,8824,8823,824,8825,8826,824,8832,8827,824,8833,8828,824,8928,8829,824,8929,8834,824,8836,8835,824,8837,8838,824,8840,8839,824,8841,8849,824,8930,8850,824,8931,8866,824,8876,8872,824,8877,8873,824,8878,8875,824,8879,8882,824,8938,8883,824,8939,8884,824,8940,8885,824,8941,12358,12441,12436,12363,12441,12364,12365,12441,12366,12367,12441,12368,12369,12441,12370,12371,12441,12372,12373,12441,12374,12375,12441,12376,12377,12441,12378,12379,12441,12380,12381,12441,12382,12383,12441,12384,12385,12441,12386,12388,12441,12389,12390,12441,12391,12392,12441,12393,12399,12441,12400,12399,12442,12401,12402,12441,12403,12402,12442,12404,12405,12441,12406,12405,12442,12407,12408,12441,12409,12408,12442,12410,12411,12441,12412,12411,12442,12413,12445,12441,12446,12454,12441,12532,12459,12441,12460,12461,12441,12462,12463,12441,12464,12465,12441,12466,12467,12441,12468,12469,12441,12470,12471,12441,12472,12473,12441,12474,12475,12441,12476,12477,12441,12478,12479,12441,12480,12481,12441,12482,12484,12441,12485,12486,12441,12487,12488,12441,12489,12495,12441,12496,12495,12442,12497,12498,12441,12499,12498,12442,12500,12501,12441,12502,12501,12442,12503,12504,12441,12505,12504,12442,12506,12507,12441,12508,12507,12442,12509,12527,12441,12535,12528,12441,12536,12529,12441,12537,12530,12441,12538,12541,12441,12542,67026,775,67017,67034,775,67044,69785,69818,69786,69787,69818,69788,69797,69818,69803,69937,69927,69934,69938,69927,69935,70471,70462,70475,70471,70487,70476,70530,70601,70531,70532,70587,70533,70539,70594,70542,70544,70601,70545,70594,70584,70599,70594,70594,70597,70594,70601,70600,70841,70832,70844,70841,70842,70843,70841,70845,70846,71096,71087,71098,71097,71087,71099,71989,71984,71992,90398,90398,90401,90398,90399,90403,90398,90400,90405,90398,90409,90402,90401,90399,90406,90401,90400,90408,90402,90399,90407,90409,90399,90404,93539,93543,93545,93543,93543,93544,93545,93543,93546],t.X)
B.aG=s([1570,65269,65270,0,0,1571,65271,65272,0,0,1573,65273,65274,0,0,1575,65275,65276,0,0,1609,64579,64646,0,0],t.X)
B.bV=s(["","@2x"],t.s)
B.bX=s(["abvm","blwm","ccmp","locl","mark","mkmk","rlig","calt","clig","curs","dist","kern","liga","rclt"],t.s)
B.bY=s(["line-color","line-opacity","line-width","line-gap-width","line-offset","line-blur","line-pattern","line-dasharray"],t.s)
B.bZ=s(["heatmap-weight","heatmap-radius"],t.s)
B.dY=new A.e(3,10)
B.cS=new A.e(0,6)
B.cQ=new A.e(0,4)
B.dX=new A.e(3,1)
B.cP=new A.e(0,3)
B.cO=new A.e(0,2)
B.cN=new A.e(0,1)
B.aS=new A.e(0,0)
B.aT=new A.e(3,0)
B.c_=s([B.dY,B.cS,B.cQ,B.dX,B.cP,B.cO,B.cN,B.aS,B.aT],t.B)
B.T=s([192,65,768,193,65,769,194,65,770,195,65,771,196,65,776,197,65,778,199,67,807,200,69,768,201,69,769,202,69,770,203,69,776,204,73,768,205,73,769,206,73,770,207,73,776,209,78,771,210,79,768,211,79,769,212,79,770,213,79,771,214,79,776,217,85,768,218,85,769,219,85,770,220,85,776,221,89,769,224,97,768,225,97,769,226,97,770,227,97,771,228,97,776,229,97,778,231,99,807,232,101,768,233,101,769,234,101,770,235,101,776,236,105,768,237,105,769,238,105,770,239,105,776,241,110,771,242,111,768,243,111,769,244,111,770,245,111,771,246,111,776,249,117,768,250,117,769,251,117,770,252,117,776,253,121,769,255,121,776,256,65,772,257,97,772,258,65,774,259,97,774,260,65,808,261,97,808,262,67,769,263,99,769,264,67,770,265,99,770,266,67,775,267,99,775,268,67,780,269,99,780,270,68,780,271,100,780,274,69,772,275,101,772,276,69,774,277,101,774,278,69,775,279,101,775,280,69,808,281,101,808,282,69,780,283,101,780,284,71,770,285,103,770,286,71,774,287,103,774,288,71,775,289,103,775,290,71,807,291,103,807,292,72,770,293,104,770,296,73,771,297,105,771,298,73,772,299,105,772,300,73,774,301,105,774,302,73,808,303,105,808,304,73,775,308,74,770,309,106,770,310,75,807,311,107,807,313,76,769,314,108,769,315,76,807,316,108,807,317,76,780,318,108,780,323,78,769,324,110,769,325,78,807,326,110,807,327,78,780,328,110,780,332,79,772,333,111,772,334,79,774,335,111,774,336,79,779,337,111,779,340,82,769,341,114,769,342,82,807,343,114,807,344,82,780,345,114,780,346,83,769,347,115,769,348,83,770,349,115,770,350,83,807,351,115,807,352,83,780,353,115,780,354,84,807,355,116,807,356,84,780,357,116,780,360,85,771,361,117,771,362,85,772,363,117,772,364,85,774,365,117,774,366,85,778,367,117,778,368,85,779,369,117,779,370,85,808,371,117,808,372,87,770,373,119,770,374,89,770,375,121,770,376,89,776,377,90,769,378,122,769,379,90,775,380,122,775,381,90,780,382,122,780,416,79,795,417,111,795,431,85,795,432,117,795,461,65,780,462,97,780,463,73,780,464,105,780,465,79,780,466,111,780,467,85,780,468,117,780,469,220,772,470,252,772,471,220,769,472,252,769,473,220,780,474,252,780,475,220,768,476,252,768,478,196,772,479,228,772,480,550,772,481,551,772,482,198,772,483,230,772,486,71,780,487,103,780,488,75,780,489,107,780,490,79,808,491,111,808,492,490,772,493,491,772,494,439,780,495,658,780,496,106,780,500,71,769,501,103,769,504,78,768,505,110,768,506,197,769,507,229,769,508,198,769,509,230,769,510,216,769,511,248,769,512,65,783,513,97,783,514,65,785,515,97,785,516,69,783,517,101,783,518,69,785,519,101,785,520,73,783,521,105,783,522,73,785,523,105,785,524,79,783,525,111,783,526,79,785,527,111,785,528,82,783,529,114,783,530,82,785,531,114,785,532,85,783,533,117,783,534,85,785,535,117,785,536,83,806,537,115,806,538,84,806,539,116,806,542,72,780,543,104,780,550,65,775,551,97,775,552,69,807,553,101,807,554,214,772,555,246,772,556,213,772,557,245,772,558,79,775,559,111,775,560,558,772,561,559,772,562,89,772,563,121,772,832,768,0,833,769,0,835,787,0,836,776,769,884,697,0,894,59,0,901,168,769,902,913,769,903,183,0,904,917,769,905,919,769,906,921,769,908,927,769,910,933,769,911,937,769,912,970,769,938,921,776,939,933,776,940,945,769,941,949,769,942,951,769,943,953,769,944,971,769,970,953,776,971,965,776,972,959,769,973,965,769,974,969,769,979,978,769,980,978,776,1024,1045,768,1025,1045,776,1027,1043,769,1031,1030,776,1036,1050,769,1037,1048,768,1038,1059,774,1049,1048,774,1081,1080,774,1104,1077,768,1105,1077,776,1107,1075,769,1111,1110,776,1116,1082,769,1117,1080,768,1118,1091,774,1142,1140,783,1143,1141,783,1217,1046,774,1218,1078,774,1232,1040,774,1233,1072,774,1234,1040,776,1235,1072,776,1238,1045,774,1239,1077,774,1242,1240,776,1243,1241,776,1244,1046,776,1245,1078,776,1246,1047,776,1247,1079,776,1250,1048,772,1251,1080,772,1252,1048,776,1253,1080,776,1254,1054,776,1255,1086,776,1258,1256,776,1259,1257,776,1260,1069,776,1261,1101,776,1262,1059,772,1263,1091,772,1264,1059,776,1265,1091,776,1266,1059,779,1267,1091,779,1268,1063,776,1269,1095,776,1272,1067,776,1273,1099,776,1570,1575,1619,1571,1575,1620,1572,1608,1620,1573,1575,1621,1574,1610,1620,1728,1749,1620,1730,1729,1620,1747,1746,1620,2345,2344,2364,2353,2352,2364,2356,2355,2364,2392,2325,2364,2393,2326,2364,2394,2327,2364,2395,2332,2364,2396,2337,2364,2397,2338,2364,2398,2347,2364,2399,2351,2364,2507,2503,2494,2508,2503,2519,2524,2465,2492,2525,2466,2492,2527,2479,2492,2611,2610,2620,2614,2616,2620,2649,2582,2620,2650,2583,2620,2651,2588,2620,2654,2603,2620,2888,2887,2902,2891,2887,2878,2892,2887,2903,2908,2849,2876,2909,2850,2876,2964,2962,3031,3018,3014,3006,3019,3015,3006,3020,3014,3031,3144,3142,3158,3264,3263,3285,3271,3270,3285,3272,3270,3286,3274,3270,3266,3275,3274,3285,3402,3398,3390,3403,3399,3390,3404,3398,3415,3546,3545,3530,3548,3545,3535,3549,3548,3530,3550,3545,3551,3907,3906,4023,3917,3916,4023,3922,3921,4023,3927,3926,4023,3932,3931,4023,3945,3904,4021,3955,3953,3954,3957,3953,3956,3958,4018,3968,3960,4019,3968,3969,3953,3968,3987,3986,4023,3997,3996,4023,4002,4001,4023,4007,4006,4023,4012,4011,4023,4025,3984,4021,4134,4133,4142,6918,6917,6965,6920,6919,6965,6922,6921,6965,6924,6923,6965,6926,6925,6965,6930,6929,6965,6971,6970,6965,6973,6972,6965,6976,6974,6965,6977,6975,6965,6979,6978,6965,7680,65,805,7681,97,805,7682,66,775,7683,98,775,7684,66,803,7685,98,803,7686,66,817,7687,98,817,7688,199,769,7689,231,769,7690,68,775,7691,100,775,7692,68,803,7693,100,803,7694,68,817,7695,100,817,7696,68,807,7697,100,807,7698,68,813,7699,100,813,7700,274,768,7701,275,768,7702,274,769,7703,275,769,7704,69,813,7705,101,813,7706,69,816,7707,101,816,7708,552,774,7709,553,774,7710,70,775,7711,102,775,7712,71,772,7713,103,772,7714,72,775,7715,104,775,7716,72,803,7717,104,803,7718,72,776,7719,104,776,7720,72,807,7721,104,807,7722,72,814,7723,104,814,7724,73,816,7725,105,816,7726,207,769,7727,239,769,7728,75,769,7729,107,769,7730,75,803,7731,107,803,7732,75,817,7733,107,817,7734,76,803,7735,108,803,7736,7734,772,7737,7735,772,7738,76,817,7739,108,817,7740,76,813,7741,108,813,7742,77,769,7743,109,769,7744,77,775,7745,109,775,7746,77,803,7747,109,803,7748,78,775,7749,110,775,7750,78,803,7751,110,803,7752,78,817,7753,110,817,7754,78,813,7755,110,813,7756,213,769,7757,245,769,7758,213,776,7759,245,776,7760,332,768,7761,333,768,7762,332,769,7763,333,769,7764,80,769,7765,112,769,7766,80,775,7767,112,775,7768,82,775,7769,114,775,7770,82,803,7771,114,803,7772,7770,772,7773,7771,772,7774,82,817,7775,114,817,7776,83,775,7777,115,775,7778,83,803,7779,115,803,7780,346,775,7781,347,775,7782,352,775,7783,353,775,7784,7778,775,7785,7779,775,7786,84,775,7787,116,775,7788,84,803,7789,116,803,7790,84,817,7791,116,817,7792,84,813,7793,116,813,7794,85,804,7795,117,804,7796,85,816,7797,117,816,7798,85,813,7799,117,813,7800,360,769,7801,361,769,7802,362,776,7803,363,776,7804,86,771,7805,118,771,7806,86,803,7807,118,803,7808,87,768,7809,119,768,7810,87,769,7811,119,769,7812,87,776,7813,119,776,7814,87,775,7815,119,775,7816,87,803,7817,119,803,7818,88,775,7819,120,775,7820,88,776,7821,120,776,7822,89,775,7823,121,775,7824,90,770,7825,122,770,7826,90,803,7827,122,803,7828,90,817,7829,122,817,7830,104,817,7831,116,776,7832,119,778,7833,121,778,7835,383,775,7840,65,803,7841,97,803,7842,65,777,7843,97,777,7844,194,769,7845,226,769,7846,194,768,7847,226,768,7848,194,777,7849,226,777,7850,194,771,7851,226,771,7852,7840,770,7853,7841,770,7854,258,769,7855,259,769,7856,258,768,7857,259,768,7858,258,777,7859,259,777,7860,258,771,7861,259,771,7862,7840,774,7863,7841,774,7864,69,803,7865,101,803,7866,69,777,7867,101,777,7868,69,771,7869,101,771,7870,202,769,7871,234,769,7872,202,768,7873,234,768,7874,202,777,7875,234,777,7876,202,771,7877,234,771,7878,7864,770,7879,7865,770,7880,73,777,7881,105,777,7882,73,803,7883,105,803,7884,79,803,7885,111,803,7886,79,777,7887,111,777,7888,212,769,7889,244,769,7890,212,768,7891,244,768,7892,212,777,7893,244,777,7894,212,771,7895,244,771,7896,7884,770,7897,7885,770,7898,416,769,7899,417,769,7900,416,768,7901,417,768,7902,416,777,7903,417,777,7904,416,771,7905,417,771,7906,416,803,7907,417,803,7908,85,803,7909,117,803,7910,85,777,7911,117,777,7912,431,769,7913,432,769,7914,431,768,7915,432,768,7916,431,777,7917,432,777,7918,431,771,7919,432,771,7920,431,803,7921,432,803,7922,89,768,7923,121,768,7924,89,803,7925,121,803,7926,89,777,7927,121,777,7928,89,771,7929,121,771,7936,945,787,7937,945,788,7938,7936,768,7939,7937,768,7940,7936,769,7941,7937,769,7942,7936,834,7943,7937,834,7944,913,787,7945,913,788,7946,7944,768,7947,7945,768,7948,7944,769,7949,7945,769,7950,7944,834,7951,7945,834,7952,949,787,7953,949,788,7954,7952,768,7955,7953,768,7956,7952,769,7957,7953,769,7960,917,787,7961,917,788,7962,7960,768,7963,7961,768,7964,7960,769,7965,7961,769,7968,951,787,7969,951,788,7970,7968,768,7971,7969,768,7972,7968,769,7973,7969,769,7974,7968,834,7975,7969,834,7976,919,787,7977,919,788,7978,7976,768,7979,7977,768,7980,7976,769,7981,7977,769,7982,7976,834,7983,7977,834,7984,953,787,7985,953,788,7986,7984,768,7987,7985,768,7988,7984,769,7989,7985,769,7990,7984,834,7991,7985,834,7992,921,787,7993,921,788,7994,7992,768,7995,7993,768,7996,7992,769,7997,7993,769,7998,7992,834,7999,7993,834,8000,959,787,8001,959,788,8002,8000,768,8003,8001,768,8004,8000,769,8005,8001,769,8008,927,787,8009,927,788,8010,8008,768,8011,8009,768,8012,8008,769,8013,8009,769,8016,965,787,8017,965,788,8018,8016,768,8019,8017,768,8020,8016,769,8021,8017,769,8022,8016,834,8023,8017,834,8025,933,788,8027,8025,768,8029,8025,769,8031,8025,834,8032,969,787,8033,969,788,8034,8032,768,8035,8033,768,8036,8032,769,8037,8033,769,8038,8032,834,8039,8033,834,8040,937,787,8041,937,788,8042,8040,768,8043,8041,768,8044,8040,769,8045,8041,769,8046,8040,834,8047,8041,834,8048,945,768,8049,940,0,8050,949,768,8051,941,0,8052,951,768,8053,942,0,8054,953,768,8055,943,0,8056,959,768,8057,972,0,8058,965,768,8059,973,0,8060,969,768,8061,974,0,8064,7936,837,8065,7937,837,8066,7938,837,8067,7939,837,8068,7940,837,8069,7941,837,8070,7942,837,8071,7943,837,8072,7944,837,8073,7945,837,8074,7946,837,8075,7947,837,8076,7948,837,8077,7949,837,8078,7950,837,8079,7951,837,8080,7968,837,8081,7969,837,8082,7970,837,8083,7971,837,8084,7972,837,8085,7973,837,8086,7974,837,8087,7975,837,8088,7976,837,8089,7977,837,8090,7978,837,8091,7979,837,8092,7980,837,8093,7981,837,8094,7982,837,8095,7983,837,8096,8032,837,8097,8033,837,8098,8034,837,8099,8035,837,8100,8036,837,8101,8037,837,8102,8038,837,8103,8039,837,8104,8040,837,8105,8041,837,8106,8042,837,8107,8043,837,8108,8044,837,8109,8045,837,8110,8046,837,8111,8047,837,8112,945,774,8113,945,772,8114,8048,837,8115,945,837,8116,940,837,8118,945,834,8119,8118,837,8120,913,774,8121,913,772,8122,913,768,8123,902,0,8124,913,837,8126,953,0,8129,168,834,8130,8052,837,8131,951,837,8132,942,837,8134,951,834,8135,8134,837,8136,917,768,8137,904,0,8138,919,768,8139,905,0,8140,919,837,8141,8127,768,8142,8127,769,8143,8127,834,8144,953,774,8145,953,772,8146,970,768,8147,912,0,8150,953,834,8151,970,834,8152,921,774,8153,921,772,8154,921,768,8155,906,0,8157,8190,768,8158,8190,769,8159,8190,834,8160,965,774,8161,965,772,8162,971,768,8163,944,0,8164,961,787,8165,961,788,8166,965,834,8167,971,834,8168,933,774,8169,933,772,8170,933,768,8171,910,0,8172,929,788,8173,168,768,8174,901,0,8175,96,0,8178,8060,837,8179,969,837,8180,974,837,8182,969,834,8183,8182,837,8184,927,768,8185,908,0,8186,937,768,8187,911,0,8188,937,837,8189,180,0,8192,8194,0,8193,8195,0,8486,937,0,8490,75,0,8491,197,0,8602,8592,824,8603,8594,824,8622,8596,824,8653,8656,824,8654,8660,824,8655,8658,824,8708,8707,824,8713,8712,824,8716,8715,824,8740,8739,824,8742,8741,824,8769,8764,824,8772,8771,824,8775,8773,824,8777,8776,824,8800,61,824,8802,8801,824,8813,8781,824,8814,60,824,8815,62,824,8816,8804,824,8817,8805,824,8820,8818,824,8821,8819,824,8824,8822,824,8825,8823,824,8832,8826,824,8833,8827,824,8836,8834,824,8837,8835,824,8840,8838,824,8841,8839,824,8876,8866,824,8877,8872,824,8878,8873,824,8879,8875,824,8928,8828,824,8929,8829,824,8930,8849,824,8931,8850,824,8938,8882,824,8939,8883,824,8940,8884,824,8941,8885,824,9001,12296,0,9002,12297,0,10972,10973,824,12364,12363,12441,12366,12365,12441,12368,12367,12441,12370,12369,12441,12372,12371,12441,12374,12373,12441,12376,12375,12441,12378,12377,12441,12380,12379,12441,12382,12381,12441,12384,12383,12441,12386,12385,12441,12389,12388,12441,12391,12390,12441,12393,12392,12441,12400,12399,12441,12401,12399,12442,12403,12402,12441,12404,12402,12442,12406,12405,12441,12407,12405,12442,12409,12408,12441,12410,12408,12442,12412,12411,12441,12413,12411,12442,12436,12358,12441,12446,12445,12441,12460,12459,12441,12462,12461,12441,12464,12463,12441,12466,12465,12441,12468,12467,12441,12470,12469,12441,12472,12471,12441,12474,12473,12441,12476,12475,12441,12478,12477,12441,12480,12479,12441,12482,12481,12441,12485,12484,12441,12487,12486,12441,12489,12488,12441,12496,12495,12441,12497,12495,12442,12499,12498,12441,12500,12498,12442,12502,12501,12441,12503,12501,12442,12505,12504,12441,12506,12504,12442,12508,12507,12441,12509,12507,12442,12532,12454,12441,12535,12527,12441,12536,12528,12441,12537,12529,12441,12538,12530,12441,12542,12541,12441,63744,35912,0,63745,26356,0,63746,36554,0,63747,36040,0,63748,28369,0,63749,20018,0,63750,21477,0,63751,40860,0,63752,40860,0,63753,22865,0,63754,37329,0,63755,21895,0,63756,22856,0,63757,25078,0,63758,30313,0,63759,32645,0,63760,34367,0,63761,34746,0,63762,35064,0,63763,37007,0,63764,27138,0,63765,27931,0,63766,28889,0,63767,29662,0,63768,33853,0,63769,37226,0,63770,39409,0,63771,20098,0,63772,21365,0,63773,27396,0,63774,29211,0,63775,34349,0,63776,40478,0,63777,23888,0,63778,28651,0,63779,34253,0,63780,35172,0,63781,25289,0,63782,33240,0,63783,34847,0,63784,24266,0,63785,26391,0,63786,28010,0,63787,29436,0,63788,37070,0,63789,20358,0,63790,20919,0,63791,21214,0,63792,25796,0,63793,27347,0,63794,29200,0,63795,30439,0,63796,32769,0,63797,34310,0,63798,34396,0,63799,36335,0,63800,38706,0,63801,39791,0,63802,40442,0,63803,30860,0,63804,31103,0,63805,32160,0,63806,33737,0,63807,37636,0,63808,40575,0,63809,35542,0,63810,22751,0,63811,24324,0,63812,31840,0,63813,32894,0,63814,29282,0,63815,30922,0,63816,36034,0,63817,38647,0,63818,22744,0,63819,23650,0,63820,27155,0,63821,28122,0,63822,28431,0,63823,32047,0,63824,32311,0,63825,38475,0,63826,21202,0,63827,32907,0,63828,20956,0,63829,20940,0,63830,31260,0,63831,32190,0,63832,33777,0,63833,38517,0,63834,35712,0,63835,25295,0,63836,27138,0,63837,35582,0,63838,20025,0,63839,23527,0,63840,24594,0,63841,29575,0,63842,30064,0,63843,21271,0,63844,30971,0,63845,20415,0,63846,24489,0,63847,19981,0,63848,27852,0,63849,25976,0,63850,32034,0,63851,21443,0,63852,22622,0,63853,30465,0,63854,33865,0,63855,35498,0,63856,27578,0,63857,36784,0,63858,27784,0,63859,25342,0,63860,33509,0,63861,25504,0,63862,30053,0,63863,20142,0,63864,20841,0,63865,20937,0,63866,26753,0,63867,31975,0,63868,33391,0,63869,35538,0,63870,37327,0,63871,21237,0,63872,21570,0,63873,22899,0,63874,24300,0,63875,26053,0,63876,28670,0,63877,31018,0,63878,38317,0,63879,39530,0,63880,40599,0,63881,40654,0,63882,21147,0,63883,26310,0,63884,27511,0,63885,36706,0,63886,24180,0,63887,24976,0,63888,25088,0,63889,25754,0,63890,28451,0,63891,29001,0,63892,29833,0,63893,31178,0,63894,32244,0,63895,32879,0,63896,36646,0,63897,34030,0,63898,36899,0,63899,37706,0,63900,21015,0,63901,21155,0,63902,21693,0,63903,28872,0,63904,35010,0,63905,35498,0,63906,24265,0,63907,24565,0,63908,25467,0,63909,27566,0,63910,31806,0,63911,29557,0,63912,20196,0,63913,22265,0,63914,23527,0,63915,23994,0,63916,24604,0,63917,29618,0,63918,29801,0,63919,32666,0,63920,32838,0,63921,37428,0,63922,38646,0,63923,38728,0,63924,38936,0,63925,20363,0,63926,31150,0,63927,37300,0,63928,38584,0,63929,24801,0,63930,20102,0,63931,20698,0,63932,23534,0,63933,23615,0,63934,26009,0,63935,27138,0,63936,29134,0,63937,30274,0,63938,34044,0,63939,36988,0,63940,40845,0,63941,26248,0,63942,38446,0,63943,21129,0,63944,26491,0,63945,26611,0,63946,27969,0,63947,28316,0,63948,29705,0,63949,30041,0,63950,30827,0,63951,32016,0,63952,39006,0,63953,20845,0,63954,25134,0,63955,38520,0,63956,20523,0,63957,23833,0,63958,28138,0,63959,36650,0,63960,24459,0,63961,24900,0,63962,26647,0,63963,29575,0,63964,38534,0,63965,21033,0,63966,21519,0,63967,23653,0,63968,26131,0,63969,26446,0,63970,26792,0,63971,27877,0,63972,29702,0,63973,30178,0,63974,32633,0,63975,35023,0,63976,35041,0,63977,37324,0,63978,38626,0,63979,21311,0,63980,28346,0,63981,21533,0,63982,29136,0,63983,29848,0,63984,34298,0,63985,38563,0,63986,40023,0,63987,40607,0,63988,26519,0,63989,28107,0,63990,33256,0,63991,31435,0,63992,31520,0,63993,31890,0,63994,29376,0,63995,28825,0,63996,35672,0,63997,20160,0,63998,33590,0,63999,21050,0,64e3,20999,0,64001,24230,0,64002,25299,0,64003,31958,0,64004,23429,0,64005,27934,0,64006,26292,0,64007,36667,0,64008,34892,0,64009,38477,0,64010,35211,0,64011,24275,0,64012,20800,0,64013,21952,0,64016,22618,0,64018,26228,0,64021,20958,0,64022,29482,0,64023,30410,0,64024,31036,0,64025,31070,0,64026,31077,0,64027,31119,0,64028,38742,0,64029,31934,0,64030,32701,0,64032,34322,0,64034,35576,0,64037,36920,0,64038,37117,0,64042,39151,0,64043,39164,0,64044,39208,0,64045,40372,0,64046,37086,0,64047,38583,0,64048,20398,0,64049,20711,0,64050,20813,0,64051,21193,0,64052,21220,0,64053,21329,0,64054,21917,0,64055,22022,0,64056,22120,0,64057,22592,0,64058,22696,0,64059,23652,0,64060,23662,0,64061,24724,0,64062,24936,0,64063,24974,0,64064,25074,0,64065,25935,0,64066,26082,0,64067,26257,0,64068,26757,0,64069,28023,0,64070,28186,0,64071,28450,0,64072,29038,0,64073,29227,0,64074,29730,0,64075,30865,0,64076,31038,0,64077,31049,0,64078,31048,0,64079,31056,0,64080,31062,0,64081,31069,0,64082,31117,0,64083,31118,0,64084,31296,0,64085,31361,0,64086,31680,0,64087,32244,0,64088,32265,0,64089,32321,0,64090,32626,0,64091,32773,0,64092,33261,0,64093,33401,0,64094,33401,0,64095,33879,0,64096,35088,0,64097,35222,0,64098,35585,0,64099,35641,0,64100,36051,0,64101,36104,0,64102,36790,0,64103,36920,0,64104,38627,0,64105,38911,0,64106,38971,0,64107,24693,0,64108,148206,0,64109,33304,0,64112,20006,0,64113,20917,0,64114,20840,0,64115,20352,0,64116,20805,0,64117,20864,0,64118,21191,0,64119,21242,0,64120,21917,0,64121,21845,0,64122,21913,0,64123,21986,0,64124,22618,0,64125,22707,0,64126,22852,0,64127,22868,0,64128,23138,0,64129,23336,0,64130,24274,0,64131,24281,0,64132,24425,0,64133,24493,0,64134,24792,0,64135,24910,0,64136,24840,0,64137,24974,0,64138,24928,0,64139,25074,0,64140,25140,0,64141,25540,0,64142,25628,0,64143,25682,0,64144,25942,0,64145,26228,0,64146,26391,0,64147,26395,0,64148,26454,0,64149,27513,0,64150,27578,0,64151,27969,0,64152,28379,0,64153,28363,0,64154,28450,0,64155,28702,0,64156,29038,0,64157,30631,0,64158,29237,0,64159,29359,0,64160,29482,0,64161,29809,0,64162,29958,0,64163,30011,0,64164,30237,0,64165,30239,0,64166,30410,0,64167,30427,0,64168,30452,0,64169,30538,0,64170,30528,0,64171,30924,0,64172,31409,0,64173,31680,0,64174,31867,0,64175,32091,0,64176,32244,0,64177,32574,0,64178,32773,0,64179,33618,0,64180,33775,0,64181,34681,0,64182,35137,0,64183,35206,0,64184,35222,0,64185,35519,0,64186,35576,0,64187,35531,0,64188,35585,0,64189,35582,0,64190,35565,0,64191,35641,0,64192,35722,0,64193,36104,0,64194,36664,0,64195,36978,0,64196,37273,0,64197,37494,0,64198,38524,0,64199,38627,0,64200,38742,0,64201,38875,0,64202,38911,0,64203,38923,0,64204,38971,0,64205,39698,0,64206,40860,0,64207,141386,0,64208,141380,0,64209,144341,0,64210,15261,0,64211,16408,0,64212,16441,0,64213,152137,0,64214,154832,0,64215,163539,0,64216,40771,0,64217,40846,0,64285,1497,1460,64287,1522,1463,64298,1513,1473,64299,1513,1474,64300,64329,1473,64301,64329,1474,64302,1488,1463,64303,1488,1464,64304,1488,1468,64305,1489,1468,64306,1490,1468,64307,1491,1468,64308,1492,1468,64309,1493,1468,64310,1494,1468,64312,1496,1468,64313,1497,1468,64314,1498,1468,64315,1499,1468,64316,1500,1468,64318,1502,1468,64320,1504,1468,64321,1505,1468,64323,1507,1468,64324,1508,1468,64326,1510,1468,64327,1511,1468,64328,1512,1468,64329,1513,1468,64330,1514,1468,64331,1493,1465,64332,1489,1471,64333,1499,1471,64334,1508,1471,67017,67026,775,67044,67034,775,69786,69785,69818,69788,69787,69818,69803,69797,69818,69934,69937,69927,69935,69938,69927,70475,70471,70462,70476,70471,70487,70531,70530,70601,70533,70532,70587,70542,70539,70594,70545,70544,70601,70597,70594,70594,70599,70594,70584,70600,70594,70601,70843,70841,70842,70844,70841,70832,70846,70841,70845,71098,71096,71087,71099,71097,71087,71992,71989,71984,90401,90398,90398,90402,90398,90409,90403,90398,90399,90404,90409,90399,90405,90398,90400,90406,90401,90399,90407,90402,90399,90408,90401,90400,93544,93543,93543,93545,93539,93543,93546,93545,93543,119134,119127,119141,119135,119128,119141,119136,119135,119150,119137,119135,119151,119138,119135,119152,119139,119135,119153,119140,119135,119154,119227,119225,119141,119228,119226,119141,119229,119227,119150,119230,119228,119150,119231,119227,119151,119232,119228,119151,194560,20029,0,194561,20024,0,194562,20033,0,194563,131362,0,194564,20320,0,194565,20398,0,194566,20411,0,194567,20482,0,194568,20602,0,194569,20633,0,194570,20711,0,194571,20687,0,194572,13470,0,194573,132666,0,194574,20813,0,194575,20820,0,194576,20836,0,194577,20855,0,194578,132380,0,194579,13497,0,194580,20839,0,194581,20877,0,194582,132427,0,194583,20887,0,194584,20900,0,194585,20172,0,194586,20908,0,194587,20917,0,194588,168415,0,194589,20981,0,194590,20995,0,194591,13535,0,194592,21051,0,194593,21062,0,194594,21106,0,194595,21111,0,194596,13589,0,194597,21191,0,194598,21193,0,194599,21220,0,194600,21242,0,194601,21253,0,194602,21254,0,194603,21271,0,194604,21321,0,194605,21329,0,194606,21338,0,194607,21363,0,194608,21373,0,194609,21375,0,194610,21375,0,194611,21375,0,194612,133676,0,194613,28784,0,194614,21450,0,194615,21471,0,194616,133987,0,194617,21483,0,194618,21489,0,194619,21510,0,194620,21662,0,194621,21560,0,194622,21576,0,194623,21608,0,194624,21666,0,194625,21750,0,194626,21776,0,194627,21843,0,194628,21859,0,194629,21892,0,194630,21892,0,194631,21913,0,194632,21931,0,194633,21939,0,194634,21954,0,194635,22294,0,194636,22022,0,194637,22295,0,194638,22097,0,194639,22132,0,194640,20999,0,194641,22766,0,194642,22478,0,194643,22516,0,194644,22541,0,194645,22411,0,194646,22578,0,194647,22577,0,194648,22700,0,194649,136420,0,194650,22770,0,194651,22775,0,194652,22790,0,194653,22810,0,194654,22818,0,194655,22882,0,194656,136872,0,194657,136938,0,194658,23020,0,194659,23067,0,194660,23079,0,194661,23e3,0,194662,23142,0,194663,14062,0,194664,14076,0,194665,23304,0,194666,23358,0,194667,23358,0,194668,137672,0,194669,23491,0,194670,23512,0,194671,23527,0,194672,23539,0,194673,138008,0,194674,23551,0,194675,23558,0,194676,24403,0,194677,23586,0,194678,14209,0,194679,23648,0,194680,23662,0,194681,23744,0,194682,23693,0,194683,138724,0,194684,23875,0,194685,138726,0,194686,23918,0,194687,23915,0,194688,23932,0,194689,24033,0,194690,24034,0,194691,14383,0,194692,24061,0,194693,24104,0,194694,24125,0,194695,24169,0,194696,14434,0,194697,139651,0,194698,14460,0,194699,24240,0,194700,24243,0,194701,24246,0,194702,24266,0,194703,172946,0,194704,24318,0,194705,140081,0,194706,140081,0,194707,33281,0,194708,24354,0,194709,24354,0,194710,14535,0,194711,144056,0,194712,156122,0,194713,24418,0,194714,24427,0,194715,14563,0,194716,24474,0,194717,24525,0,194718,24535,0,194719,24569,0,194720,24705,0,194721,14650,0,194722,14620,0,194723,24724,0,194724,141012,0,194725,24775,0,194726,24904,0,194727,24908,0,194728,24910,0,194729,24908,0,194730,24954,0,194731,24974,0,194732,25010,0,194733,24996,0,194734,25007,0,194735,25054,0,194736,25074,0,194737,25078,0,194738,25104,0,194739,25115,0,194740,25181,0,194741,25265,0,194742,25300,0,194743,25424,0,194744,142092,0,194745,25405,0,194746,25340,0,194747,25448,0,194748,25475,0,194749,25572,0,194750,142321,0,194751,25634,0,194752,25541,0,194753,25513,0,194754,14894,0,194755,25705,0,194756,25726,0,194757,25757,0,194758,25719,0,194759,14956,0,194760,25935,0,194761,25964,0,194762,143370,0,194763,26083,0,194764,26360,0,194765,26185,0,194766,15129,0,194767,26257,0,194768,15112,0,194769,15076,0,194770,20882,0,194771,20885,0,194772,26368,0,194773,26268,0,194774,32941,0,194775,17369,0,194776,26391,0,194777,26395,0,194778,26401,0,194779,26462,0,194780,26451,0,194781,144323,0,194782,15177,0,194783,26618,0,194784,26501,0,194785,26706,0,194786,26757,0,194787,144493,0,194788,26766,0,194789,26655,0,194790,26900,0,194791,15261,0,194792,26946,0,194793,27043,0,194794,27114,0,194795,27304,0,194796,145059,0,194797,27355,0,194798,15384,0,194799,27425,0,194800,145575,0,194801,27476,0,194802,15438,0,194803,27506,0,194804,27551,0,194805,27578,0,194806,27579,0,194807,146061,0,194808,138507,0,194809,146170,0,194810,27726,0,194811,146620,0,194812,27839,0,194813,27853,0,194814,27751,0,194815,27926,0,194816,27966,0,194817,28023,0,194818,27969,0,194819,28009,0,194820,28024,0,194821,28037,0,194822,146718,0,194823,27956,0,194824,28207,0,194825,28270,0,194826,15667,0,194827,28363,0,194828,28359,0,194829,147153,0,194830,28153,0,194831,28526,0,194832,147294,0,194833,147342,0,194834,28614,0,194835,28729,0,194836,28702,0,194837,28699,0,194838,15766,0,194839,28746,0,194840,28797,0,194841,28791,0,194842,28845,0,194843,132389,0,194844,28997,0,194845,148067,0,194846,29084,0,194847,148395,0,194848,29224,0,194849,29237,0,194850,29264,0,194851,149e3,0,194852,29312,0,194853,29333,0,194854,149301,0,194855,149524,0,194856,29562,0,194857,29579,0,194858,16044,0,194859,29605,0,194860,16056,0,194861,16056,0,194862,29767,0,194863,29788,0,194864,29809,0,194865,29829,0,194866,29898,0,194867,16155,0,194868,29988,0,194869,150582,0,194870,30014,0,194871,150674,0,194872,30064,0,194873,139679,0,194874,30224,0,194875,151457,0,194876,151480,0,194877,151620,0,194878,16380,0,194879,16392,0,194880,30452,0,194881,151795,0,194882,151794,0,194883,151833,0,194884,151859,0,194885,30494,0,194886,30495,0,194887,30495,0,194888,30538,0,194889,16441,0,194890,30603,0,194891,16454,0,194892,16534,0,194893,152605,0,194894,30798,0,194895,30860,0,194896,30924,0,194897,16611,0,194898,153126,0,194899,31062,0,194900,153242,0,194901,153285,0,194902,31119,0,194903,31211,0,194904,16687,0,194905,31296,0,194906,31306,0,194907,31311,0,194908,153980,0,194909,154279,0,194910,154279,0,194911,31470,0,194912,16898,0,194913,154539,0,194914,31686,0,194915,31689,0,194916,16935,0,194917,154752,0,194918,31954,0,194919,17056,0,194920,31976,0,194921,31971,0,194922,32e3,0,194923,155526,0,194924,32099,0,194925,17153,0,194926,32199,0,194927,32258,0,194928,32325,0,194929,17204,0,194930,156200,0,194931,156231,0,194932,17241,0,194933,156377,0,194934,32634,0,194935,156478,0,194936,32661,0,194937,32762,0,194938,32773,0,194939,156890,0,194940,156963,0,194941,32864,0,194942,157096,0,194943,32880,0,194944,144223,0,194945,17365,0,194946,32946,0,194947,33027,0,194948,17419,0,194949,33086,0,194950,23221,0,194951,157607,0,194952,157621,0,194953,144275,0,194954,144284,0,194955,33281,0,194956,33284,0,194957,36766,0,194958,17515,0,194959,33425,0,194960,33419,0,194961,33437,0,194962,21171,0,194963,33457,0,194964,33459,0,194965,33469,0,194966,33510,0,194967,158524,0,194968,33509,0,194969,33565,0,194970,33635,0,194971,33709,0,194972,33571,0,194973,33725,0,194974,33767,0,194975,33879,0,194976,33619,0,194977,33738,0,194978,33740,0,194979,33756,0,194980,158774,0,194981,159083,0,194982,158933,0,194983,17707,0,194984,34033,0,194985,34035,0,194986,34070,0,194987,160714,0,194988,34148,0,194989,159532,0,194990,17757,0,194991,17761,0,194992,159665,0,194993,159954,0,194994,17771,0,194995,34384,0,194996,34396,0,194997,34407,0,194998,34409,0,194999,34473,0,195e3,34440,0,195001,34574,0,195002,34530,0,195003,34681,0,195004,34600,0,195005,34667,0,195006,34694,0,195007,17879,0,195008,34785,0,195009,34817,0,195010,17913,0,195011,34912,0,195012,34915,0,195013,161383,0,195014,35031,0,195015,35038,0,195016,17973,0,195017,35066,0,195018,13499,0,195019,161966,0,195020,162150,0,195021,18110,0,195022,18119,0,195023,35488,0,195024,35565,0,195025,35722,0,195026,35925,0,195027,162984,0,195028,36011,0,195029,36033,0,195030,36123,0,195031,36215,0,195032,163631,0,195033,133124,0,195034,36299,0,195035,36284,0,195036,36336,0,195037,133342,0,195038,36564,0,195039,36664,0,195040,165330,0,195041,165357,0,195042,37012,0,195043,37105,0,195044,37137,0,195045,165678,0,195046,37147,0,195047,37432,0,195048,37591,0,195049,37592,0,195050,37500,0,195051,37881,0,195052,37909,0,195053,166906,0,195054,38283,0,195055,18837,0,195056,38327,0,195057,167287,0,195058,18918,0,195059,38595,0,195060,23986,0,195061,38691,0,195062,168261,0,195063,168474,0,195064,19054,0,195065,19062,0,195066,38880,0,195067,168970,0,195068,19122,0,195069,169110,0,195070,38923,0,195071,38923,0,195072,38953,0,195073,169398,0,195074,39138,0,195075,19251,0,195076,39209,0,195077,39335,0,195078,39362,0,195079,39422,0,195080,19406,0,195081,170800,0,195082,39698,0,195083,4e4,0,195084,40189,0,195085,19662,0,195086,19693,0,195087,40295,0,195088,172238,0,195089,19704,0,195090,172293,0,195091,172558,0,195092,172689,0,195093,40635,0,195094,19798,0,195095,40697,0,195096,40702,0,195097,40709,0,195098,40719,0,195099,40726,0,195100,40763,0,195101,173568,0],t.X)
B.aH=s(["isol","fina","fin2","fin3","medi","med2","init"],t.s)
B.b5=new A.cd(1,"children")
B.b6=new A.cd(2,"leaves")
B.c0=s([B.aB,B.b5,B.b6],A.aB("p<cd>"))
B.E=s(["Zzzz","Zyyy","Zinh","Latn","Grek","Cyrl","Armn","Hebr","Arab","Syrc","Thaa","Deva","Beng","Guru","Gujr","Orya","Taml","Telu","Knda","Mlym","Sinh","Thai","Laoo","Tibt","Mymr","Geor","Hang","Ethi","Cher","Cans","Ogam","Runr","Khmr","Mong","Hira","Kana","Bopo","Hani","Yiii","Ital","Goth","Dsrt","Tglg","Hano","Buhd","Tagb","Limb","Tale","Linb","Ugar","Shaw","Osma","Cprt","Brai","Bugi","Copt","Talu","Glag","Tfng","Sylo","Xpeo","Khar","Bali","Xsux","Phnx","Phag","Nkoo","Sund","Lepc","Olck","Vaii","Saur","Kali","Rjng","Lyci","Cari","Lydi","Cham","Lana","Tavt","Avst","Egyp","Samr","Lisu","Bamu","Java","Mtei","Armi","Sarb","Prti","Phli","Orkh","Kthi","Batk","Brah","Mand","Cakm","Merc","Mero","Plrd","Shrd","Sora","Takr","Aghb","Bass","Dupl","Elba","Gran","Hmng","Khoj","Lina","Mahj","Mani","Mend","Modi","Mroo","Narb","Nbat","Palm","Pauc","Perm","Phlp","Sidd","Sind","Tirh","Wara","Ahom","Hluw","Hatr","Mult","Hung","Sgnw","Adlm","Bhks","Marc","Newa","Osge","Tang","Gonm","Nshu","Soyo","Zanb","Dogr","Gong","Maka","Medf","Rohg","Sogd","Sogo","Elym","Nand","Hmnp","Wcho","Chrs","Diak","Kits","Yezi","Cpmn","Ougr","Tnsa","Toto","Vith","Kawi","Nagm","Gara","Gukh","Krai","Onao","Sunu","Todr","Tutg","Sidt","Tayo","Tols","Berf"],t.s)
B.dB=new A.e(1536,1540)
B.dC=new A.e(1542,1547)
B.dD=new A.e(1549,1562)
B.dE=new A.e(1564,1566)
B.dF=new A.e(1568,1599)
B.dG=new A.e(1601,1610)
B.dH=new A.e(1622,1647)
B.dI=new A.e(1649,1756)
B.dJ=new A.e(1758,1805)
B.dK=new A.e(1807,1866)
B.dL=new A.e(1869,1919)
B.dM=new A.e(1984,2042)
B.dP=new A.e(2045,2047)
B.dQ=new A.e(2112,2139)
B.dR=new A.e(2142,2142)
B.dS=new A.e(2144,2154)
B.dT=new A.e(2160,2193)
B.dU=new A.e(2199,2273)
B.dV=new A.e(2275,2303)
B.e_=new A.e(6144,6145)
B.e0=new A.e(6148,6148)
B.e1=new A.e(6150,6169)
B.e2=new A.e(6176,6264)
B.e3=new A.e(6272,6314)
B.dZ=new A.e(43072,43127)
B.e4=new A.e(64336,64829)
B.e5=new A.e(64832,64975)
B.e7=new A.e(65008,65023)
B.e8=new A.e(65136,65140)
B.e9=new A.e(65142,65276)
B.ea=new A.e(68288,68326)
B.eb=new A.e(68331,68342)
B.ec=new A.e(68480,68497)
B.ed=new A.e(68505,68508)
B.ee=new A.e(68521,68527)
B.ef=new A.e(68864,68903)
B.eg=new A.e(68912,68921)
B.eh=new A.e(69216,69246)
B.ei=new A.e(69314,69319)
B.ej=new A.e(69328,69336)
B.ek=new A.e(69370,69375)
B.el=new A.e(69424,69465)
B.em=new A.e(69488,69513)
B.en=new A.e(69552,69579)
B.eo=new A.e(71264,71276)
B.cT=new A.e(113664,113770)
B.cU=new A.e(113776,113788)
B.cV=new A.e(113792,113800)
B.cW=new A.e(113808,113817)
B.cX=new A.e(113820,113823)
B.cZ=new A.e(125184,125259)
B.d_=new A.e(125264,125273)
B.d0=new A.e(125278,125279)
B.d1=new A.e(126464,126467)
B.d2=new A.e(126469,126495)
B.d3=new A.e(126497,126498)
B.d4=new A.e(126500,126500)
B.d5=new A.e(126503,126503)
B.d6=new A.e(126505,126514)
B.d7=new A.e(126516,126519)
B.d8=new A.e(126521,126521)
B.d9=new A.e(126523,126523)
B.da=new A.e(126530,126530)
B.db=new A.e(126535,126535)
B.dc=new A.e(126537,126537)
B.dd=new A.e(126539,126539)
B.de=new A.e(126541,126543)
B.df=new A.e(126545,126546)
B.dg=new A.e(126548,126548)
B.dh=new A.e(126551,126551)
B.di=new A.e(126553,126553)
B.dj=new A.e(126555,126555)
B.dk=new A.e(126557,126557)
B.dl=new A.e(126559,126559)
B.dm=new A.e(126561,126562)
B.dn=new A.e(126564,126564)
B.dp=new A.e(126567,126570)
B.dq=new A.e(126572,126578)
B.dr=new A.e(126580,126583)
B.ds=new A.e(126585,126588)
B.dt=new A.e(126590,126590)
B.du=new A.e(126592,126601)
B.dv=new A.e(126603,126619)
B.dw=new A.e(126625,126627)
B.dx=new A.e(126629,126633)
B.dy=new A.e(126635,126651)
B.dz=new A.e(126704,126705)
B.aI=s([B.dB,B.dC,B.dD,B.dE,B.dF,B.dG,B.dH,B.dI,B.dJ,B.dK,B.dL,B.dM,B.dP,B.dQ,B.dR,B.dS,B.dT,B.dU,B.dV,B.e_,B.e0,B.e1,B.e2,B.e3,B.dZ,B.e4,B.e5,B.e7,B.e8,B.e9,B.ea,B.eb,B.ec,B.ed,B.ee,B.ef,B.eg,B.eh,B.ei,B.ej,B.ek,B.el,B.em,B.en,B.eo,B.cT,B.cU,B.cV,B.cW,B.cX,B.cZ,B.d_,B.d0,B.d1,B.d2,B.d3,B.d4,B.d5,B.d6,B.d7,B.d8,B.d9,B.da,B.db,B.dc,B.dd,B.de,B.df,B.dg,B.dh,B.di,B.dj,B.dk,B.dl,B.dm,B.dn,B.dp,B.dq,B.dr,B.ds,B.dt,B.du,B.dv,B.dw,B.dx,B.dy,B.dz],t.B)
B.c2=s(["text-color","text-opacity","text-halo-color","text-halo-width","text-halo-blur","icon-color","icon-opacity","icon-halo-color","icon-halo-width","icon-halo-blur"],t.s)
B.c3=s(["a","b","c"],t.s)
B.c4=s(["bng2","beng"],t.s)
B.c5=s(["dev2","deva"],t.s)
B.aa=new A.b3(0,"round")
B.ab=new A.b3(1,"bevel")
B.Y=new A.b3(2,"miter")
B.au=new A.b3(3,"none")
B.ac=new A.b3(4,"fakeround")
B.av=new A.b3(5,"flipbevel")
B.ad=new A.b3(6,"butt")
B.aw=new A.b3(7,"square")
B.aJ=s([B.aa,B.ab,B.Y,B.au,B.ac,B.av,B.ad,B.aw],A.aB("p<b3>"))
B.aL=s([],t.dY)
B.aK=s([],t.oM)
B.an=s([],t.hD)
B.c9=s([],t.i9)
B.a6=s([],t.r)
B.ao=s([],t.w)
B.ca=s([],t.jn)
B.cc=s([],t.A)
B.a7=s([],t.s)
B.c8=s([],t.aq)
B.a3=s([],t.e)
B.cb=s([],t.cF)
B.U=s([],t.X)
B.a4=s([],t.dM)
B.a5=s([],t.bU)
B.c6=s([],t.oZ)
B.cY=new A.e(11,1)
B.dA=new A.e(12,0)
B.cd=s([B.cY,B.dA],t.I)
B.ce=s([!1,!0],t.c)
B.cf=s(["gjr2","gujr"],t.s)
B.cg=s(["gur2","guru"],t.s)
B.ch=s(["kana"],t.s)
B.ci=s(["knd2","knda"],t.s)
B.ap=s(["linear"],t.s)
B.cj=s(["fill-outline-color","fill-opacity"],t.s)
B.ck=s(["mlm2","mlym"],t.s)
B.cl=s(["mym2","mymr"],t.s)
B.cm=s(["vai "],t.s)
B.fb=s([null,null,null,null],t.e5)
B.cn=s(["ory2","orya"],t.s)
B.V=s([40,41,0,41,40,1,91,93,0,93,91,1,123,125,0,125,123,1,3898,3899,0,3899,3898,1,3900,3901,0,3901,3900,1,5787,5788,0,5788,5787,1,8261,8262,0,8262,8261,1,8317,8318,0,8318,8317,1,8333,8334,0,8334,8333,1,8968,8969,0,8969,8968,1,8970,8971,0,8971,8970,1,9001,9002,0,9002,9001,1,10088,10089,0,10089,10088,1,10090,10091,0,10091,10090,1,10092,10093,0,10093,10092,1,10094,10095,0,10095,10094,1,10096,10097,0,10097,10096,1,10098,10099,0,10099,10098,1,10100,10101,0,10101,10100,1,10181,10182,0,10182,10181,1,10214,10215,0,10215,10214,1,10216,10217,0,10217,10216,1,10218,10219,0,10219,10218,1,10220,10221,0,10221,10220,1,10222,10223,0,10223,10222,1,10627,10628,0,10628,10627,1,10629,10630,0,10630,10629,1,10631,10632,0,10632,10631,1,10633,10634,0,10634,10633,1,10635,10636,0,10636,10635,1,10637,10640,0,10638,10639,1,10639,10638,0,10640,10637,1,10641,10642,0,10642,10641,1,10643,10644,0,10644,10643,1,10645,10646,0,10646,10645,1,10647,10648,0,10648,10647,1,10712,10713,0,10713,10712,1,10714,10715,0,10715,10714,1,10748,10749,0,10749,10748,1,11810,11811,0,11811,11810,1,11812,11813,0,11813,11812,1,11814,11815,0,11815,11814,1,11816,11817,0,11817,11816,1,11861,11862,0,11862,11861,1,11863,11864,0,11864,11863,1,11865,11866,0,11866,11865,1,11867,11868,0,11868,11867,1,12296,12297,0,12297,12296,1,12298,12299,0,12299,12298,1,12300,12301,0,12301,12300,1,12302,12303,0,12303,12302,1,12304,12305,0,12305,12304,1,12308,12309,0,12309,12308,1,12310,12311,0,12311,12310,1,12312,12313,0,12313,12312,1,12314,12315,0,12315,12314,1,65113,65114,0,65114,65113,1,65115,65116,0,65116,65115,1,65117,65118,0,65118,65117,1,65288,65289,0,65289,65288,1,65339,65341,0,65341,65339,1,65371,65373,0,65373,65371,1,65375,65376,0,65376,65375,1,65378,65379,0,65379,65378,1],t.X)
B.co=s(["circle-color","circle-opacity","circle-radius","circle-stroke-color","circle-stroke-width","circle-stroke-opacity","circle-blur"],t.s)
B.cp=s([0,1,2,0,2,3],t.X)
B.cq=s(["yi  "],t.s)
B.I=new A.J(0,0,0)
B.y=new A.J(0,1,2)
B.a9=new A.J(0,1,1)
B.ar=new A.J(0,1,6)
B.bT=s([B.I,B.y,B.a9,B.y,B.a9,B.ar],t.P)
B.es=new A.J(0,3,5)
B.bQ=s([B.I,B.y,B.a9,B.y,B.es,B.ar],t.P)
B.eG=new A.J(7,2,1)
B.eH=new A.J(7,2,3)
B.eI=new A.J(7,2,4)
B.eJ=new A.J(7,2,6)
B.bU=s([B.I,B.y,B.eG,B.eH,B.eI,B.eJ],t.P)
B.ey=new A.J(5,2,1)
B.ez=new A.J(5,2,3)
B.eA=new A.J(5,2,4)
B.eB=new A.J(5,2,6)
B.bW=s([B.I,B.y,B.ey,B.ez,B.eA,B.eB],t.P)
B.eC=new A.J(6,1,1)
B.eD=new A.J(6,1,2)
B.eF=new A.J(6,3,5)
B.eE=new A.J(6,1,6)
B.c1=s([B.I,B.y,B.eC,B.eD,B.eF,B.eE],t.P)
B.eu=new A.J(1,1,1)
B.ev=new A.J(1,1,2)
B.ex=new A.J(1,3,5)
B.ew=new A.J(1,1,6)
B.bR=s([B.I,B.y,B.eu,B.ev,B.ex,B.ew],t.P)
B.et=new A.J(0,4,5)
B.bO=s([B.I,B.y,B.a9,B.y,B.et,B.ar],t.P)
B.aM=s([B.bT,B.bQ,B.bU,B.bW,B.c1,B.bR,B.bO],A.aB("p<k<+(c,c,c)>>"))
B.cr=s(["Open Sans Regular","Arial Unicode MS Regular"],t.s)
B.cs=s(["lao "],t.s)
B.W=s([0,8,9,9,9,11,10,10,10,11,11,11,12,12,12,13,13,10,14,27,9,28,30,10,31,31,11,32,32,12,33,34,13,35,37,5,38,42,13,43,43,4,44,44,7,45,45,4,46,47,7,48,57,3,58,58,7,59,64,13,91,96,13,123,126,13,127,132,9,133,133,10,134,159,9,160,160,7,161,161,13,162,165,5,166,169,13,171,172,13,173,173,9,174,175,13,176,177,5,178,179,3,180,180,13,182,184,13,185,185,3,187,191,13,215,215,13,247,247,13,697,698,13,706,719,13,722,735,13,741,749,13,751,767,13,768,879,8,884,885,13,894,894,13,900,901,13,903,903,13,1014,1014,13,1155,1161,8,1418,1418,13,1421,1422,13,1423,1423,5,1424,1424,1,1425,1469,8,1470,1470,1,1471,1471,8,1472,1472,1,1473,1474,8,1475,1475,1,1476,1477,8,1478,1478,1,1479,1479,8,1480,1535,1,1536,1541,6,1542,1543,13,1544,1544,2,1545,1546,5,1547,1547,2,1548,1548,7,1549,1549,2,1550,1551,13,1552,1562,8,1563,1610,2,1611,1631,8,1632,1641,6,1642,1642,5,1643,1644,6,1645,1647,2,1648,1648,8,1649,1749,2,1750,1756,8,1757,1757,6,1758,1758,13,1759,1764,8,1765,1766,2,1767,1768,8,1769,1769,13,1770,1773,8,1774,1775,2,1776,1785,3,1786,1808,2,1809,1809,8,1810,1839,2,1840,1866,8,1867,1957,2,1958,1968,8,1969,1983,2,1984,2026,1,2027,2035,8,2036,2037,1,2038,2041,13,2042,2044,1,2045,2045,8,2046,2069,1,2070,2073,8,2074,2074,1,2075,2083,8,2084,2084,1,2085,2087,8,2088,2088,1,2089,2093,8,2094,2136,1,2137,2139,8,2140,2143,1,2144,2191,2,2192,2193,6,2194,2198,2,2199,2207,8,2208,2249,2,2250,2273,8,2274,2274,6,2275,2306,8,2362,2362,8,2364,2364,8,2369,2376,8,2381,2381,8,2385,2391,8,2402,2403,8,2433,2433,8,2492,2492,8,2497,2500,8,2509,2509,8,2530,2531,8,2546,2547,5,2555,2555,5,2558,2558,8,2561,2562,8,2620,2620,8,2625,2626,8,2631,2632,8,2635,2637,8,2641,2641,8,2672,2673,8,2677,2677,8,2689,2690,8,2748,2748,8,2753,2757,8,2759,2760,8,2765,2765,8,2786,2787,8,2801,2801,5,2810,2815,8,2817,2817,8,2876,2876,8,2879,2879,8,2881,2884,8,2893,2893,8,2901,2902,8,2914,2915,8,2946,2946,8,3008,3008,8,3021,3021,8,3059,3064,13,3065,3065,5,3066,3066,13,3072,3072,8,3076,3076,8,3132,3132,8,3134,3136,8,3142,3144,8,3146,3149,8,3157,3158,8,3170,3171,8,3192,3198,13,3201,3201,8,3260,3260,8,3276,3277,8,3298,3299,8,3328,3329,8,3387,3388,8,3393,3396,8,3405,3405,8,3426,3427,8,3457,3457,8,3530,3530,8,3538,3540,8,3542,3542,8,3633,3633,8,3636,3642,8,3647,3647,5,3655,3662,8,3761,3761,8,3764,3772,8,3784,3790,8,3864,3865,8,3893,3893,8,3895,3895,8,3897,3897,8,3898,3901,13,3953,3966,8,3968,3972,8,3974,3975,8,3981,3991,8,3993,4028,8,4038,4038,8,4141,4144,8,4146,4151,8,4153,4154,8,4157,4158,8,4184,4185,8,4190,4192,8,4209,4212,8,4226,4226,8,4229,4230,8,4237,4237,8,4253,4253,8,4957,4959,8,5008,5017,13,5120,5120,13,5760,5760,12,5787,5788,13,5906,5908,8,5938,5939,8,5970,5971,8,6002,6003,8,6068,6069,8,6071,6077,8,6086,6086,8,6089,6099,8,6107,6107,5,6109,6109,8,6128,6137,13,6144,6154,13,6155,6157,8,6158,6158,9,6159,6159,8,6277,6278,8,6313,6313,8,6432,6434,8,6439,6440,8,6450,6450,8,6457,6459,8,6464,6464,13,6468,6469,13,6622,6655,13,6679,6680,8,6683,6683,8,6742,6742,8,6744,6750,8,6752,6752,8,6754,6754,8,6757,6764,8,6771,6780,8,6783,6783,8,6832,6877,8,6880,6891,8,6912,6915,8,6964,6964,8,6966,6970,8,6972,6972,8,6978,6978,8,7019,7027,8,7040,7041,8,7074,7077,8,7080,7081,8,7083,7085,8,7142,7142,8,7144,7145,8,7149,7149,8,7151,7153,8,7212,7219,8,7222,7223,8,7376,7378,8,7380,7392,8,7394,7400,8,7405,7405,8,7412,7412,8,7416,7417,8,7616,7679,8,8125,8125,13,8127,8129,13,8141,8143,13,8157,8159,13,8173,8175,13,8189,8190,13,8192,8202,12,8203,8205,9,8207,8207,1,8208,8231,13,8232,8232,12,8233,8233,10,8234,8234,14,8235,8235,16,8236,8236,18,8237,8237,15,8238,8238,17,8239,8239,7,8240,8244,5,8245,8259,13,8260,8260,7,8261,8286,13,8287,8287,12,8288,8293,9,8294,8294,19,8295,8295,20,8296,8296,21,8297,8297,22,8298,8303,9,8304,8304,3,8308,8313,3,8314,8315,4,8316,8318,13,8320,8329,3,8330,8331,4,8332,8334,13,8352,8399,5,8400,8432,8,8448,8449,13,8451,8454,13,8456,8457,13,8468,8468,13,8470,8472,13,8478,8483,13,8485,8485,13,8487,8487,13,8489,8489,13,8494,8494,5,8506,8507,13,8512,8516,13,8522,8525,13,8528,8543,13,8585,8587,13,8592,8721,13,8722,8722,4,8723,8723,5,8724,9013,13,9083,9108,13,9110,9257,13,9280,9290,13,9312,9351,13,9352,9371,3,9450,9899,13,9901,10239,13,10496,11123,13,11126,11263,13,11493,11498,13,11503,11505,8,11513,11519,13,11647,11647,8,11744,11775,8,11776,11869,13,11904,11929,13,11931,12019,13,12032,12245,13,12272,12287,13,12288,12288,12,12289,12292,13,12296,12320,13,12330,12333,8,12336,12336,13,12342,12343,13,12349,12351,13,12441,12442,8,12443,12444,13,12448,12448,13,12539,12539,13,12736,12773,13,12783,12783,13,12829,12830,13,12880,12895,13,12924,12926,13,12977,12991,13,13004,13007,13,13175,13178,13,13278,13279,13,13311,13311,13,19904,19967,13,42128,42182,13,42509,42511,13,42607,42610,8,42611,42611,13,42612,42621,8,42622,42623,13,42654,42655,8,42736,42737,8,42752,42785,13,42888,42888,13,43010,43010,8,43014,43014,8,43019,43019,8,43045,43046,8,43048,43051,13,43052,43052,8,43064,43065,5,43124,43127,13,43204,43205,8,43232,43249,8,43263,43263,8,43302,43309,8,43335,43345,8,43392,43394,8,43443,43443,8,43446,43449,8,43452,43453,8,43493,43493,8,43561,43566,8,43569,43570,8,43573,43574,8,43587,43587,8,43596,43596,8,43644,43644,8,43696,43696,8,43698,43700,8,43703,43704,8,43710,43711,8,43713,43713,8,43756,43757,8,43766,43766,8,43882,43883,13,44005,44005,8,44008,44008,8,44013,44013,8,64285,64285,1,64286,64286,8,64287,64296,1,64297,64297,4,64298,64335,1,64336,64450,2,64451,64466,13,64467,64829,2,64830,64847,13,64848,64911,2,64912,64913,13,64914,64967,2,64968,64975,13,64976,65007,9,65008,65020,2,65021,65023,13,65024,65039,8,65040,65049,13,65056,65071,8,65072,65103,13,65104,65104,7,65105,65105,13,65106,65106,7,65108,65108,13,65109,65109,7,65110,65118,13,65119,65119,5,65120,65121,13,65122,65123,4,65124,65126,13,65128,65128,13,65129,65130,5,65131,65131,13,65136,65278,2,65279,65279,9,65281,65282,13,65283,65285,5,65286,65290,13,65291,65291,4,65292,65292,7,65293,65293,4,65294,65295,7,65296,65305,3,65306,65306,7,65307,65312,13,65339,65344,13,65371,65381,13,65504,65505,5,65506,65508,13,65509,65510,5,65512,65518,13,65520,65528,9,65529,65533,13,65534,65535,9,65793,65793,13,65856,65932,13,65936,65948,13,65952,65952,13,66045,66045,8,66272,66272,8,66273,66299,3,66422,66426,8,67584,67870,1,67871,67871,13,67872,68096,1,68097,68099,8,68100,68100,1,68101,68102,8,68103,68107,1,68108,68111,8,68112,68151,1,68152,68154,8,68155,68158,1,68159,68159,8,68160,68324,1,68325,68326,8,68327,68408,1,68409,68415,13,68416,68863,1,68864,68899,2,68900,68903,8,68904,68911,2,68912,68921,6,68922,68927,2,68928,68937,6,68938,68968,1,68969,68973,8,68974,68974,13,68975,69215,1,69216,69246,6,69247,69290,1,69291,69292,8,69293,69311,1,69312,69327,2,69328,69336,13,69337,69369,2,69370,69375,8,69376,69423,1,69424,69445,2,69446,69456,8,69457,69487,2,69488,69505,1,69506,69509,8,69510,69631,1,69633,69633,8,69688,69702,8,69714,69733,13,69744,69744,8,69747,69748,8,69759,69761,8,69811,69814,8,69817,69818,8,69826,69826,8,69888,69890,8,69927,69931,8,69933,69940,8,70003,70003,8,70016,70017,8,70070,70078,8,70089,70092,8,70095,70095,8,70191,70193,8,70196,70196,8,70198,70199,8,70206,70206,8,70209,70209,8,70367,70367,8,70371,70378,8,70400,70401,8,70459,70460,8,70464,70464,8,70502,70508,8,70512,70516,8,70587,70592,8,70606,70606,8,70608,70608,8,70610,70610,8,70625,70626,8,70712,70719,8,70722,70724,8,70726,70726,8,70750,70750,8,70835,70840,8,70842,70842,8,70847,70848,8,70850,70851,8,71090,71093,8,71100,71101,8,71103,71104,8,71132,71133,8,71219,71226,8,71229,71229,8,71231,71232,8,71264,71276,13,71339,71339,8,71341,71341,8,71344,71349,8,71351,71351,8,71453,71453,8,71455,71455,8,71458,71461,8,71463,71467,8,71727,71735,8,71737,71738,8,71995,71996,8,71998,71998,8,72003,72003,8,72148,72151,8,72154,72155,8,72160,72160,8,72193,72198,8,72201,72202,8,72243,72248,8,72251,72254,8,72263,72263,8,72273,72278,8,72281,72283,8,72330,72342,8,72344,72345,8,72544,72544,8,72546,72548,8,72550,72550,8,72752,72758,8,72760,72765,8,72850,72871,8,72874,72880,8,72882,72883,8,72885,72886,8,73009,73014,8,73018,73018,8,73020,73021,8,73023,73029,8,73031,73031,8,73104,73105,8,73109,73109,8,73111,73111,8,73459,73460,8,73472,73473,8,73526,73530,8,73536,73536,8,73538,73538,8,73562,73562,8,73685,73692,13,73693,73696,5,73697,73713,13,78912,78912,8,78919,78933,8,90398,90409,8,90413,90415,8,92912,92916,8,92976,92982,8,94031,94031,8,94095,94098,8,94178,94178,13,94180,94180,8,113821,113822,8,113824,113827,9,117760,117973,13,118e3,118009,3,118010,118012,13,118016,118451,13,118458,118480,13,118496,118512,13,118528,118573,8,118576,118598,8,119143,119145,8,119155,119162,9,119163,119170,8,119173,119179,8,119210,119213,8,119273,119274,13,119296,119361,13,119362,119364,8,119365,119365,13,119552,119638,13,120513,120513,13,120539,120539,13,120571,120571,13,120597,120597,13,120629,120629,13,120655,120655,13,120687,120687,13,120713,120713,13,120745,120745,13,120771,120771,13,120782,120831,3,121344,121398,8,121403,121452,8,121461,121461,8,121476,121476,8,121499,121503,8,121505,121519,8,122880,122886,8,122888,122904,8,122907,122913,8,122915,122916,8,122918,122922,8,123023,123023,8,123184,123190,8,123566,123566,8,123628,123631,8,123647,123647,5,124140,124143,8,124398,124399,8,124643,124643,8,124646,124646,8,124654,124655,8,124661,124661,8,124928,125135,1,125136,125142,8,125143,125251,1,125252,125258,8,125259,126063,1,126064,126143,2,126144,126207,1,126208,126287,2,126288,126463,1,126464,126703,2,126704,126705,13,126706,126719,2,126720,126975,1,126976,127019,13,127024,127123,13,127136,127150,13,127153,127167,13,127169,127183,13,127185,127221,13,127232,127242,3,127243,127247,13,127279,127279,13,127338,127343,13,127405,127405,13,127584,127589,13,127744,128728,13,128732,128748,13,128752,128764,13,128768,128985,13,128992,129003,13,129008,129008,13,129024,129035,13,129040,129095,13,129104,129113,13,129120,129159,13,129168,129197,13,129200,129211,13,129216,129217,13,129232,129240,13,129280,129623,13,129632,129645,13,129648,129660,13,129664,129674,13,129678,129734,13,129736,129736,13,129741,129756,13,129759,129770,13,129775,129784,13,129792,129938,13,129940,130031,13,130032,130041,3,130042,130042,13,131070,131071,9,196606,196607,9,262142,262143,9,327678,327679,9,393214,393215,9,458750,458751,9,524286,524287,9,589822,589823,9,655358,655359,9,720894,720895,9,786430,786431,9,851966,851967,9,917502,917759,9,917760,917999,8,918e3,921599,9,983038,983039,9,1048574,1048575,9,1114110,1114111,9],t.X)
B.w=s([B.h,B.j,B.F,B.m,B.ae,B.Z,B.K,B.af,B.ag,B.B,B.D,B.N,B.O,B.J,B.z,B.r,B.t,B.q,B.A,B.n,B.k,B.l,B.u],t.de)
B.ct=s(["tel2","telu"],t.s)
B.cu=s(["tml2","taml"],t.s)
B.aN=s([1569,65152,0,0,0,1570,65153,65154,0,0,1571,65155,65156,0,0,1572,65157,65158,0,0,1573,65159,65160,0,0,1574,65161,65162,65163,65164,1575,65165,65166,0,0,1576,65167,65168,65169,65170,1577,65171,65172,0,0,1578,65173,65174,65175,65176,1579,65177,65178,65179,65180,1580,65181,65182,65183,65184,1581,65185,65186,65187,65188,1582,65189,65190,65191,65192,1583,65193,65194,0,0,1584,65195,65196,0,0,1585,65197,65198,0,0,1586,65199,65200,0,0,1587,65201,65202,65203,65204,1588,65205,65206,65207,65208,1589,65209,65210,65211,65212,1590,65213,65214,65215,65216,1591,65217,65218,65219,65220,1592,65221,65222,65223,65224,1593,65225,65226,65227,65228,1594,65229,65230,65231,65232,1601,65233,65234,65235,65236,1602,65237,65238,65239,65240,1603,65241,65242,65243,65244,1604,65245,65246,65247,65248,1605,65249,65250,65251,65252,1606,65253,65254,65255,65256,1607,65257,65258,65259,65260,1608,65261,65262,0,0,1609,65263,65264,64488,64489,1610,65265,65266,65267,65268,1649,64336,64337,0,0,1655,64477,0,0,0,1657,64358,64359,64360,64361,1658,64350,64351,64352,64353,1659,64338,64339,64340,64341,1662,64342,64343,64344,64345,1663,64354,64355,64356,64357,1664,64346,64347,64348,64349,1667,64374,64375,64376,64377,1668,64370,64371,64372,64373,1670,64378,64379,64380,64381,1671,64382,64383,64384,64385,1672,64392,64393,0,0,1676,64388,64389,0,0,1677,64386,64387,0,0,1678,64390,64391,0,0,1681,64396,64397,0,0,1688,64394,64395,0,0,1700,64362,64363,64364,64365,1702,64366,64367,64368,64369,1705,64398,64399,64400,64401,1709,64467,64468,64469,64470,1711,64402,64403,64404,64405,1713,64410,64411,64412,64413,1715,64406,64407,64408,64409,1722,64414,64415,0,0,1723,64416,64417,64418,64419,1726,64426,64427,64428,64429,1728,64420,64421,0,0,1729,64422,64423,64424,64425,1733,64480,64481,0,0,1734,64473,64474,0,0,1735,64471,64472,0,0,1736,64475,64476,0,0,1737,64482,64483,0,0,1739,64478,64479,0,0,1740,64508,64509,64510,64511,1744,64484,64485,64486,64487,1746,64430,64431,0,0,1747,64432,64433,0,0],t.X)
B.aO=s(["heatmap-density"],t.s)
B.cv=s(["interpolate",B.ap,B.aO,0,"rgba(0, 0, 255, 0)",0.1,"royalblue",0.3,"cyan",0.5,"lime",0.7,"yellow",1,"red"],t.G)
B.cw=s(["nko "],t.s)
B.cI={a:0,c:1,d:2,e:3,g:4,h:5,i:6,j:7,k:8,l:9,n:10,o:11,r:12,s:13,t:14,u:15,w:16,y:17,z:18}
B.cx=new A.am(B.cI,["\xe0\xe1\xe2\xe3\xe4\xe5\u0101\u0103\u0105","\xe7\u0107\u0109\u010b\u010d","\u010f\u0111","\xe8\xe9\xea\xeb\u0113\u0115\u0117\u0119\u011b","\u011d\u011f\u0121\u0123","\u0125\u0127","\xec\xed\xee\xef\u0129\u012b\u012d\u012f\u0131","\u0135","\u0137","\u013a\u013c\u013e\u0140\u0142","\xf1\u0144\u0146\u0148\u0149","\xf2\xf3\xf4\xf5\xf6\xf8\u014d\u014f\u0151","\u0155\u0157\u0159","\u015b\u015d\u015f\u0161","\u0163\u0165\u0167","\xf9\xfa\xfb\xfc\u0169\u016b\u016d\u016f\u0171\u0173","\u0175","\xfd\xff\u0177","\u017a\u017c\u017e"],t.p1)
B.aP=new A.cf([32,0,160,0,8192,0.5,8193,1,8194,0.5,8195,1,8196,0.3333333333333333,8197,0.25,8198,0.16666666666666666,8199,-2,8200,-3,8201,0.2,8202,0.0625,8239,-1,8287,0.2222222222222222,12288,1],A.aB("cf<c,d>"))
B.cy=new A.cf([10,22,11,15,12,16,13,17,14,23,15,18,16,19,17,20,18,21,19,14,20,24,21,12,22,25,23,13,24,10,25,11,27,28,28,29,29,30,30,31,31,32,32,33,33,27,84,0,91,0,103,3,130,132,132,131],t.iG)
B.H={}
B.cB=new A.am(B.H,[],A.aB("am<o,m?(z)>"))
B.fc=new A.am(B.H,[],t.p1)
B.e=new A.am(B.H,[],A.aB("am<o,m?>"))
B.cA=new A.am(B.H,[],A.aB("am<o,+(d,d)>"))
B.aQ=new A.am(B.H,[],A.aB("am<@,@>"))
B.cz=new A.am(B.H,[],A.aB("am<m?,L<o,m?>>"))
B.X=new A.am(B.H,[],A.aB("am<m?,m?>"))
B.cK={transparent:0,aliceblue:1,antiquewhite:2,aqua:3,aquamarine:4,azure:5,beige:6,bisque:7,black:8,blanchedalmond:9,blue:10,blueviolet:11,brown:12,burlywood:13,cadetblue:14,chartreuse:15,chocolate:16,coral:17,cornflowerblue:18,cornsilk:19,crimson:20,cyan:21,darkblue:22,darkcyan:23,darkgoldenrod:24,darkgray:25,darkgreen:26,darkgrey:27,darkkhaki:28,darkmagenta:29,darkolivegreen:30,darkorange:31,darkorchid:32,darkred:33,darksalmon:34,darkseagreen:35,darkslateblue:36,darkslategray:37,darkslategrey:38,darkturquoise:39,darkviolet:40,deeppink:41,deepskyblue:42,dimgray:43,dimgrey:44,dodgerblue:45,firebrick:46,floralwhite:47,forestgreen:48,fuchsia:49,gainsboro:50,ghostwhite:51,gold:52,goldenrod:53,gray:54,green:55,greenyellow:56,grey:57,honeydew:58,hotpink:59,indianred:60,indigo:61,ivory:62,khaki:63,lavender:64,lavenderblush:65,lawngreen:66,lemonchiffon:67,lightblue:68,lightcoral:69,lightcyan:70,lightgoldenrodyellow:71,lightgray:72,lightgreen:73,lightgrey:74,lightpink:75,lightsalmon:76,lightseagreen:77,lightskyblue:78,lightslategray:79,lightslategrey:80,lightsteelblue:81,lightyellow:82,lime:83,limegreen:84,linen:85,magenta:86,maroon:87,mediumaquamarine:88,mediumblue:89,mediumorchid:90,mediumpurple:91,mediumseagreen:92,mediumslateblue:93,mediumspringgreen:94,mediumturquoise:95,mediumvioletred:96,midnightblue:97,mintcream:98,mistyrose:99,moccasin:100,navajowhite:101,navy:102,oldlace:103,olive:104,olivedrab:105,orange:106,orangered:107,orchid:108,palegoldenrod:109,palegreen:110,paleturquoise:111,palevioletred:112,papayawhip:113,peachpuff:114,peru:115,pink:116,plum:117,powderblue:118,purple:119,rebeccapurple:120,red:121,rosybrown:122,royalblue:123,saddlebrown:124,salmon:125,sandybrown:126,seagreen:127,seashell:128,sienna:129,silver:130,skyblue:131,slateblue:132,slategray:133,slategrey:134,snow:135,springgreen:136,steelblue:137,tan:138,teal:139,thistle:140,tomato:141,turquoise:142,violet:143,wheat:144,white:145,whitesmoke:146,yellow:147,yellowgreen:148}
B.cC=new A.am(B.cK,[0,4293982463,4294634455,4278255615,4286578644,4293984255,4294309340,4294960324,4278190080,4294962125,4278190335,4287245282,4289014314,4292786311,4284456608,4286578432,4291979550,4294934352,4284782061,4294965468,4292613180,4278255615,4278190219,4278225803,4290283019,4289309097,4278215680,4289309097,4290623339,4287299723,4283788079,4294937600,4288230092,4287299584,4293498490,4287609999,4282924427,4281290575,4281290575,4278243025,4287889619,4294907027,4278239231,4285098345,4285098345,4280193279,4289864226,4294966e3,4280453922,4294902015,4292664540,4294506751,4294956800,4292519200,4286611584,4278222848,4289593135,4286611584,4293984240,4294928820,4291648604,4283105410,4294967280,4293977740,4293322490,4294963445,4286381056,4294965965,4289583334,4293951616,4292935679,4294638290,4292072403,4287688336,4292072403,4294948545,4294942842,4280332970,4287090426,4286023833,4286023833,4289774814,4294967264,4278255360,4281519410,4294635750,4294902015,4286578688,4284927402,4278190285,4290401747,4287852763,4282168177,4286277870,4278254234,4282962380,4291237253,4279834992,4294311930,4294960353,4294960309,4294958765,4278190208,4294833638,4286611456,4285238819,4294944e3,4294919424,4292505814,4293847210,4288215960,4289720046,4292571283,4294963157,4294957753,4291659071,4294951115,4292714717,4289781990,4286578816,4284887961,4294901760,4290547599,4282477025,4287317267,4294606962,4294222944,4281240407,4294964718,4288696877,4290822336,4287090411,4285160141,4285563024,4285563024,4294966010,4278255487,4282811060,4291998860,4278222976,4292394968,4294927175,4282441936,4293821166,4294303411,4294967295,4294309365,4294967040,4288335154],A.aB("am<o,c>"))
B.cD=new A.cf([22,220,15,220,16,220,17,220,23,220,18,220,19,220,20,220,21,220,24,220,25,220,13,214,10,232,11,228,14,228,26,230,28,230,29,230,31,230,32,230,27,230,34,230,35,230,36,230,30,220,33,220,3,222,107,232,118,220,122,230,129,220,132,230,131,220],t.iG)
B.cL=new A.d7(B.a3)
B.cM=new A.d7(null)
B.cR=new A.e(0,5)
B.dW=new A.e(32,4)
B.e6=new A.e(64,8)
B.ep=new A.bl(null,!1)
B.as=new A.bx([0,0,0,0])
B.eK=new A.al(0,0,0,0)
B.eL=new A.al(0,0,0,1)
B.cJ={thin:0,hairline:1,extralight:2,ultralight:3,light:4,regular:5,normal:6,book:7,medium:8,semibold:9,demibold:10,demi:11,bold:12,extrabold:13,ultrabold:14,black:15,heavy:16,italic:17,oblique:18,condensed:19,semicondensed:20,expanded:21,extra:22,semi:23,ultra:24}
B.eM=new A.bo(B.cJ,25,t.R)
B.cG={literal:0,get:1,has:2,"!":3,"==":4,"!=":5,"<":6,"<=":7,">":8,">=":9,all:10,any:11,none:12,case:13,match:14,coalesce:15,step:16,interpolate:17,"interpolate-hcl":18,"interpolate-lab":19,zoom:20,"geometry-type":21,"to-string":22,"to-number":23,"to-boolean":24,"to-color":25,string:26,number:27,boolean:28,array:29,object:30,concat:31,upcase:32,downcase:33,"+":34,"-":35,"*":36,"/":37,"%":38,"^":39,min:40,max:41,round:42,floor:43,ceil:44,abs:45,sqrt:46,ln:47,log10:48,log2:49,length:50,in:51,"!in":52,"!has":53,at:54,format:55,"number-format":56,rgb:57,rgba:58,var:59,let:60,id:61,properties:62,"feature-state":63,image:64,typeof:65,collator:66,"resolved-locale":67,"is-supported-script":68,slice:69,"index-of":70,e:71,pi:72,ln2:73,"line-progress":74,"heatmap-density":75,sin:76,cos:77,tan:78,asin:79,acos:80,atan:81,within:82,distance:83,accumulated:84,"to-rgba":85,hsl:86,hsla:87,split:88,join:89,semiliteral:90,$images:91,$transition:92}
B.eN=new A.bo(B.cG,93,t.R)
B.eO=new A.dq([1620,1621,1624,1756,1763,1767,1768,2250,2251,2253,2254,2255,2259,2291],A.aB("dq<c>"))
B.cE={"raster-hue-rotate":0,"raster-saturation":1,"raster-contrast":2,"raster-brightness-min":3,"raster-brightness-max":4}
B.aU=new A.bo(B.cE,5,t.R)
B.cH={Arab:0,Syrc:1,Mong:2,Nkoo:3,Phag:4,Mand:5,Mani:6,Phlp:7,Adlm:8,Rohg:9,Sogd:10,Chrs:11,Ougr:12}
B.eP=new A.bo(B.cH,13,t.R)
B.cF={"user-agent":0,"accept-encoding":1}
B.eQ=new A.bo(B.cF,2,t.R)
B.c7=s([],t.I)
B.eR=new A.hg(B.c7)
B.aV=new A.cs(0,"left")
B.aW=new A.cs(1,"right")
B.eS=new A.cs(2,"center")
B.eT=new A.cs(4,"start")
B.eU=new A.cs(5,"end")
B.eV=new A.hn("cancelled",!1)
B.eW=A.b8("z8")
B.eX=A.b8("qm")
B.eY=A.b8("bq")
B.eZ=A.b8("ce")
B.f_=A.b8("uJ")
B.f0=A.b8("j2")
B.f1=A.b8("uK")
B.f2=A.b8("a1")
B.f3=A.b8("m")
B.f4=A.b8("kT")
B.f5=A.b8("kU")
B.f6=A.b8("vz")
B.f7=A.b8("a_")
B.f8=new A.hw(!1)
B.f9=new A.hw(!0)
B.ax=new A.dL(0,"yes")
B.ay=new A.dL(1,"no")
B.fa=new A.dL(2,"maybe")})();(function staticFields(){$.lr=null
$.b1=A.b([],t.G)
$.r0=null
$.qh=null
$.qg=null
$.ti=null
$.t7=null
$.tr=null
$.o4=null
$.oi=null
$.pR=null
$.lH=A.b([],A.aB("p<k<m>?>"))
$.dN=null
$.fe=null
$.ff=null
$.px=!1
$.I=B.i
$.vn=A.A(t.N,A.aB("al?"))
$.fi=A.b([],A.aB("p<L<o,m?(z)>>"))
$.pv=A.A(t.N,t.u)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"za","tC",()=>A.ob("_$dart_dartClosure"))
s($,"z9","q2",()=>A.ob("_$dart_dartClosure_dartJSInterop"))
s($,"zB","tW",()=>B.i.eu(new A.or(),t.p8))
s($,"zz","tV",()=>A.b([new J.fT()],A.aB("p<ev>")))
s($,"zh","tF",()=>A.bT(A.kS({
toString:function(){return"$receiver$"}})))
s($,"zi","tG",()=>A.bT(A.kS({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"zj","tH",()=>A.bT(A.kS(null)))
s($,"zk","tI",()=>A.bT(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zn","tL",()=>A.bT(A.kS(void 0)))
s($,"zo","tM",()=>A.bT(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zm","tK",()=>A.bT(A.rf(null)))
s($,"zl","tJ",()=>A.bT(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"zq","tO",()=>A.bT(A.rf(void 0)))
s($,"zp","tN",()=>A.bT(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"zr","q4",()=>A.vC())
s($,"zc","q3",()=>$.tW())
s($,"zb","tD",()=>A.vM(!1,B.i,t.y))
s($,"zv","tS",()=>A.v6(4096))
s($,"zt","tQ",()=>new A.lR().$0())
s($,"zu","tR",()=>new A.lQ().$0())
s($,"zs","tP",()=>A.hb("^[\\-\\.0-9A-Z_a-z~]*$"))
s($,"zx","dU",()=>A.os(B.f3))
s($,"zy","tU",()=>{var r=A.yc()
return!A.uO(A.u9(A.vt("document") in r))})
s($,"zw","tT",()=>{var r,q,p,o,n,m=t.S
m=A.A(m,m)
for(r=B.cx.ga7().gp(0);r.l();){q=r.gn()
p=q.a
for(q=A.vp(q.b).gp(0),o=p.length;q.l();){n=q.d
if(0>=o)return A.a(p,0)
m.m(0,n,p.charCodeAt(0))}}return m})
s($,"zd","tE",()=>A.td(0.6544984694978736))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.ck,ArrayBuffer:A.dz,ArrayBufferView:A.en,DataView:A.fZ,Float32Array:A.cQ,Float64Array:A.cR,Int16Array:A.h_,Int32Array:A.cS,Int8Array:A.h0,Uint16Array:A.cT,Uint32Array:A.eo,Uint8ClampedArray:A.ep,CanvasPixelArray:A.ep,Uint8Array:A.cm})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ax.$nativeSuperclassTag="ArrayBufferView"
A.eR.$nativeSuperclassTag="ArrayBufferView"
A.eS.$nativeSuperclassTag="ArrayBufferView"
A.cl.$nativeSuperclassTag="ArrayBufferView"
A.eT.$nativeSuperclassTag="ArrayBufferView"
A.eU.$nativeSuperclassTag="ArrayBufferView"
A.aU.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$8=function(a,b,c,d,e,f,g,h){return this(a,b,c,d,e,f,g,h)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$10=function(a,b,c,d,e,f,g,h,i,j){return this(a,b,c,d,e,f,g,h,i,j)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.yt
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()