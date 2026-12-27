const e=/* @__PURE__ */ new Map,t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;function r(i,a,c=``,l={}){let u=Object.entries(l).map(([e,t])=>({name:e,check:r(`${i}: ${e}`,t)})),d=[],f=a.split(` `).map(e=>{let t=e.indexOf(`:`);return t<0?e:(d.push([e.slice(0,t),`${i}: ${e.slice(0,t)}`,e.slice(t+1).split(`|`)]),e.slice(0,t))}),p,m=i;for(let t=2;e.has(m)&&n.get(m)!==a;t++)m=`${i} (${t})`;return e.set(m,f),n.set(m,a),d.length&&t.set(m,Object.fromEntries(d.map(([e,,t])=>[e,t]))),e=>{if(typeof e==`object`&&e){p??=/* @__PURE__ */ new Set([...f,...c.split(` `)]);for(let t in e)if(!p.has(t))throw Error(s(i,t,f));for(let t=0;t<d.length;t++){let n=e[d[t][0]];if(typeof n==`string`)o(d[t][1],n,d[t][2]);else if(Array.isArray(n))for(let e=0;e<n.length;e++)typeof n[e]==`string`&&o(d[t][1],n[e],d[t][2])}for(let t=0;t<u.length;t++)Array.isArray(e[u[t].name])||u[t].check(e[u[t].name])}}}function i(e){let t=0,n=0,r,i=i=>{n=++t<500?0:t<1500?60:1020,i!==r&&(e(i),r=i)};return e=>{--n<0&&i(e)}}function a(t,n){let r={};for(let i of e.get(t))n[i]!==void 0&&(r[i]=n[i]);return r}function o(e,t,n){if(!n.includes(t)){let r=c(String(t),n);throw Error(`${e} "${t}"${r?`, did you mean "${r}"?`:`?`} (have: ${n.join(`, `)})`)}return t}function s(e,t,n){let r=c(t,n);return`${e}: no option "${t}"${r&&`, did you mean "${r}"?`} (have: ${n.join(` `)})`}function c(e,t){let n=``,r=.4;for(let i of t){let t=l(e.toLowerCase(),i.toLowerCase());t<r&&(r=t,n=i)}return n}function l(e,t){let n=[Array.from({length:t.length+1},(e,t)=>t)];for(let r=1;r<=e.length;r++){n.push([r]);for(let i=1;i<=t.length;i++)n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,n[r-1][i-1]+(e[r-1]===t[i-1]?0:1)),r>1&&i>1&&e[r-1]===t[i-2]&&e[r-2]===t[i-1]&&(n[r][i]=Math.min(n[r][i],n[r-2][i-2]+1))}let r=n[e.length][t.length]/Math.max(e.length,t.length);return e.startsWith(t)||t.startsWith(e)?Math.min(r,.3):r}const u=/* @__PURE__ */ new Map;function d(e,t,n){e=Math.max(1,Math.round(+e||0)),t=Math.max(1,Math.round(+t||0));let r=n!==void 0&&n>0?+n:Math.min(e,t)/360,i=`${e}x${t}@${r}`,a=u.get(i);if(a)return a;let o=e*t/230400;return a=Object.freeze({w:e,h:t,k:r,area:o,px:(e,t=1)=>e===0?0:Math.sign(e)*Math.max(t,Math.round(Math.abs(e)*r)),len:e=>e*r,count:(e,t=1)=>Math.max(t,Math.round(e*o)),fx:t=>Math.round(t*e),fy:e=>Math.round(e*t)}),u.size>64&&u.clear(),u.set(i,a),a}let f=d(640,360);const p=/* @__PURE__ */ new Int32Array(3),m=[];function h(e,t,n){let r=d(e,t,n);if(!p[1]&&p[0]>0&&r.k!==1&&!p[2]){p[2]=1;let e=`setFrame(${r.w}, ${r.h}): the frame was asked ${p[0]} time(s) before it was set, and answered 640 × 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;m.push(e),typeof console<`u`&&console.warn(`[pixelcore] ${e}`)}return p[1]=1,f=r}function g(){return p[1]||p[0]++,f}function _(){return f}const v=(e,t)=>Math.round(e)===f.w&&Math.round(t)===f.h?f:d(e,t);function y(e){if(e==null)return p[1]||p[0]++,f;if(typeof e==`number`)return e>0?d(f.w,f.h,e):f;if(Array.isArray(e)||ArrayBuffer.isView(e)){let t=e;return t.length>=2&&t[0]>0&&t[1]>0?v(t[0],t[1]):f}if(typeof e!=`object`&&typeof e!=`function`)return f;if(typeof e.px==`function`&&typeof e.k==`number`)return e;if(e.unit!==void 0&&e.unit!==null&&e.unit!==e&&typeof e.unit!=`function`){let t=e.unit;if(typeof t!=`number`||t>0)return y(t)}return e.view&&e.view!==e&&typeof e.view==`object`&&e.view.length>=2?y(e.view):e.viewW>0&&e.viewH>0?v(e.viewW,e.viewH):typeof e.width==`number`&&typeof e.height==`number`&&e.width>0&&e.height>0&&e.albedo===void 0?v(e.width,e.height):(p[1]||p[0]++,f)}function b(e,t){return!(e>0)||!(t>0)?(p[1]||p[0]++,f.k):e===f.w&&t===f.h?f.k:Math.min(e,t)/360}const x=(e,t)=>typeof e==`number`?t(e):typeof e==`function`?(...n)=>x(e(...n),t):S(e)?Array.from(e,e=>x(e,t)):e,S=e=>Array.isArray(e)||ArrayBuffer.isView(e);function C(e,t,n){if(typeof e==`number`)return t===`0`?n(e):e;if(typeof e==`function`)return t[0]===`*`?e:(...r)=>C(e(...r),t,n);let r=t.indexOf(`.`),i=r<0?t:t.slice(0,r),a=S(e);if(i===`*`)return a?typeof e[0]==`number`?C(e,t.slice(r+1),n):Array.from(e,e=>C(e,t.slice(r+1),n)):e;if(a&&!/^\d+$/.test(i))return Array.from(e,e=>typeof e==`object`?C(e,t,n):e);if(!a&&(!e||typeof e!=`object`||![Object.prototype,null].includes(Object.getPrototypeOf(e)))||e[i]===void 0)return e;let o=a?Array.from(e):{...e};return o[i]=r<0?x(e[i],n):C(e[i],t.slice(r+1),n),o}function w(e,t,n,r=[],i=[]){let a=y(n),o={...e};if(a.k===1)return o;for(let e of t)o=C(o,e,a.len);for(let e of r)o=C(o,e,a.px);for(let e of i)o=C(o,e,e=>e>1?Math.max(1,e*a.k):e);return o}function T(e,t){return!(t>0)||!(e>0)?e:t/Math.max(1,Math.round(t/e))}function E(e,t=0){if(!(e>0))return 0;let n=60/e,r=t>0,i=r?Math.round(t*60):0;if(!r||Math.abs(t*60-i)<1e-4){if(n<1.34)return 60;let e=2*Math.floor(n/2),t=2*Math.ceil(n/2);for(;e>0&&i%e;)e-=2;for(;i%t&&t<2*n;)t+=2;let r=e>0?n/e:9,a=i%t?9:t/n;if(Math.min(r,a)<=1.75)return 60/(r<a?e:t)}return r?Math.max(1,Math.round(t*e))/t:e}const D=Object.freeze({clean:Object.freeze({show:0,reach:.3,grain:8,rough:2}),dust:Object.freeze({show:.8,reach:.32,grain:Object.freeze([10,7]),rough:3}),smoke:Object.freeze({show:1,reach:.36,grain:Object.freeze([15,10]),rough:5}),mist:Object.freeze({show:.9,reach:.36,grain:Object.freeze([20,10]),rough:3}),rain:Object.freeze({show:.6,reach:.28,grain:Object.freeze([4,13,-.35]),rough:3}),snow:Object.freeze({show:.8,reach:.32,grain:Object.freeze([13,6]),rough:4}),spray:Object.freeze({show:.9,reach:.36,grain:Object.freeze([13,7]),rough:7}),water:Object.freeze({show:.8,reach:.36,grain:Object.freeze([24,9]),rough:3,hue:190})}),O=Object.freeze({halo:Object.freeze([.12,.78]),beam:Object.freeze([.1,.72]),steps:Object.freeze([5,8]),dense:.7,late:1.6,heart:.5,mantle:.5,core:.62,tone:Object.freeze([.45,.62]),behind:Object.freeze([.85,.7]),least:Object.freeze([.69,.83]),most:Object.freeze([.4,.6]),turn:6,deep:.1,seam:6,power:1.1}),k=Object.freeze([O.halo,O.beam].map((e,t)=>e[0]+.5*(e[1]-e[0])/O.steps[t])),A=O,j=Math.PI/180,M=Math.log(1.25),N=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function P(e,t){let n=Math.max(0,e[0]),r=Math.max(0,e[1]),i=Math.max(0,e[2]),a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i);t[0]=.2104542553*a+.793617785*o-.0040720468*s,t[1]=1.9779984951*a-2.428592205*o+.4505937099*s,t[2]=.0259040371*a+.7827717662*o-.808675766*s}const F=/* @__PURE__ */ new Float64Array(3);function ee(e,t,n,r=/* @__PURE__ */ new Float64Array(6)){let i=Math.max(e,t,n,1e-6);F[0]=e/i,F[1]=t/i,F[2]=n/i,P(F,F);let a=Math.hypot(F[1],F[2]),o=a<.004?240:(Math.atan2(F[2],F[1])/j+360)%360,s=(o>30&&o<110?Math.max(30,o-A.turn):o)*j,c=Math.max(a,.03+(A.deep-.03)*N(.02,.08,a)),l=Math.max(.95*a,.015);return r[0]=c*Math.cos(s),r[1]=c*Math.sin(s),r[2]=l*Math.cos(o*j),r[3]=l*Math.sin(o*j),r[4]=N(.012,.05,a),r[5]=F[0],r}const I=e=>e>1e-4?Math.exp(Math.round(Math.log(7*e)/M)*M):0,L=e=>Math.min(A.power,1.5*e/(e+.5));function R(e,t,n=0){let r=typeof e==`number`&&Number.isFinite(e);return t[n]=r?.05*Math.cos(e*j):0,t[n+1]=r?.05*Math.sin(e*j):0,t}const z=()=>/* @__PURE__ */ new Float64Array(10);Object.freeze([0,0]);let B=``;function te(e){return!e||typeof e==`object`?e||null:Object.hasOwn(D,e)?D[e]:(B!==e&&(B=e,console.warn(`[air] no such air: '${e}'. A scene's air holds one of ${Object.keys(D).join(`, `)}, or a row { show, reach, grain, rough, hue }.`)),null)}const V=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},H=/* @__PURE__ */ new Map,U=/* @__PURE__ */ new Map,W=/* @__PURE__ */ new WeakMap;function ne(e,t){H.set(e,t),U.delete(e),se.delete(e)}function G(e){return[V(e>>16&255),V(e>>8&255),V(e&255)]}const K=/* @__PURE__ */ new Float64Array(3);function re(e,t,n){let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);K[0]=.2104542553*r+.793617785*i-.0040720468*a,K[1]=1.9779984951*r-2.428592205*i+.4505937099*a,K[2]=.0259040371*r+.7827717662*i-.808675766*a}const ie=r(`createPaletteLUTBuilder`,`size maxDitherDist chromaWeight deadZone`);function ae(e,t={}){ie(t);let n=typeof performance<`u`?()=>performance.now():()=>0,r=t.size??64,i=t.maxDitherDist??.25,a=t.deadZone??.08,o=t.chromaWeight??4,s=Math.min(256,e.length);if(s<1)throw Error(`[palette] empty palette`);let c=n(),l=/* @__PURE__ */ new Uint8Array(1024),u=new Float64Array(s*3);for(let t=0;t<s;t++){let n=e[t],r=n>>16&255,i=n>>8&255,a=n&255;l[t*4]=r,l[t*4+1]=i,l[t*4+2]=a,l[t*4+3]=255,re(V(r),V(i),V(a)),u[t*3]=K[0],u[t*3+1]=K[1],u[t*3+2]=K[2]}let d=Array.from({length:s},(e,t)=>t).sort((e,t)=>u[e*3]-u[t*3]),f=new Float64Array(s),p=new Float64Array(s),m=new Float64Array(s),h=new Int32Array(s);for(let e=0;e<s;e++){let t=d[e];f[e]=u[t*3],p[e]=u[t*3+1],m[e]=u[t*3+2],h[e]=t}let g=new Int32Array(s+1),_=[],v=[];for(let e=0;e<s;e++){g[e]=_.length;for(let t=0;t<s;t++){if(t===e)continue;let n=u[e*3]-u[t*3],r=(u[e*3+1]-u[t*3+1])*o,a=(u[e*3+2]-u[t*3+2])*o,s=n*n+r*r+a*a;if(s>1e-10&&s<=i*i){let n=u[t*3]-u[e*3],r=u[t*3+1]-u[e*3+1],i=u[t*3+2]-u[e*3+2];_.push(t),v.push(n,r,i,n*n+r*r+i*i)}}}g[s]=_.length;let y=Int32Array.from(_),b=Float64Array.from(v),x=new Float64Array(r);for(let e=0;e<r;e++){let t=(e+.5)/r;x[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}let S=new Uint8Array(r*r*r*4),C={size:r,data:S,palette:l,count:s,buildMs:0},w=0,T=!1,E=n()-c;function D(e){let t=e*r*r*4,n=x[e];for(let e=0;e<r;e++){let i=x[e],o=-1;for(let e=0;e<r;e++,t+=4){let r=x[e],c=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*n),l=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*n),d=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*n),_=.2104542553*c+.793617785*l-.0040720468*d,v=1.9779984951*c-2.428592205*l+.4505937099*d,C=.0259040371*c+.7827717662*l-.808675766*d,w=0,T=s;for(;w<T;){let e=w+T>>1;f[e]<_?w=e+1:T=e}let E=w,D=w-1,O=0,k=1/0;if(o>=0){let e=u[o*3]-_,t=v-u[o*3+1],n=C-u[o*3+2];k=(e*e+t*t+n*n)*(1+1e-12)+1e-300}for(;;){let e=!1;if(E<s){let t=f[E]-_;if(t*t<k){let n=v-p[E],r=C-m[E],i=t*t+n*n+r*r;i<k&&(k=i,O=h[E]),E++,e=!0}else E=s}if(D>=0){let t=f[D]-_;if(t*t<k){let n=v-p[D],r=C-m[D],i=t*t+n*n+r*r;i<k&&(k=i,O=h[D]),D--,e=!0}else D=-1}if(!e)break}o=O;let A=O,j=0,M=k,N=u[O*3],P=u[O*3+1],F=u[O*3+2],ee=_-N,I=v-P,L=C-F;for(let e=g[O],t=g[O+1];e<t;e++){let t=e*4,n=b[t],r=b[t+1],i=b[t+2],a=ee*n+I*r+L*i;if(a<=0)continue;let o=a/b[t+3];o>.5&&(o=.5);let s=N+n*o-_,c=P+r*o-v,l=F+i*o-C,u=s*s+c*c+l*l;u<M-1e-9&&(M=u,A=y[e],j=o)}j<a&&(j=0),S[t]=O,S[t+1]=A,S[t+2]=Math.round(j*510),S[t+3]=255}}}function O(){let e=e=>Math.min(r-1,e*r/255|0);for(let t=0;t<s;t++){let n=e(l[t*4]),i=e(l[t*4+1]),a=e(l[t*4+2]);for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n+s,l=i+o,u=a+e;if(c<0||l<0||u<0||c>=r||l>=r||u>=r)continue;let d=(c+r*(l+r*u))*4;S[d]===t&&(S[d+2]=0)}let o=(n+r*(i+r*a))*4;S[o]=t,S[o+1]=t,S[o+2]=0}}return{lut:C,get done(){return T},get progress(){return T?1:w/(r+1)},step(e=1/0){if(T)return!0;let t=n();do D(w++);while(w<r&&n()-t<e);return w>=r&&(O(),T=!0),E+=n()-t,C.buildMs=E,T}}}function oe(e,t={}){let n=ae(e,t);return n.step(1/0),n.lut}const se=/* @__PURE__ */ new Map,ce=()=>new Promise(e=>{if(typeof MessageChannel<`u`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e(void 0)},t.port2.postMessage(0)}else setTimeout(e,0)}),le=r(`prebuildPaletteLUT`,`sliceMs`);function ue(e,t={}){le(t);let n=typeof e==`string`?U.get(e):W.get(e);if(n)return Promise.resolve(n);let r=se.get(e);if(r)return r.promise;let i=typeof e==`string`?H.get(e):e;if(!i)return Promise.resolve(null);let a=ae(i),o=t.sliceMs??4,s=(async()=>{for(;!a.done;){if(await ce(),se.get(e)!==c)return typeof e==`string`?q(e):a.lut;a.step(o)}return de(e,a.lut),a.lut})(),c={builder:a,promise:s};return se.set(e,c),s}function de(e,t){se.delete(e),typeof e==`string`?U.set(e,t):W.set(e,t)}function q(e){let t=se.get(e);if(t)return t.builder.step(1/0),de(e,t.builder.lut),t.builder.lut;if(typeof e==`string`){let t=U.get(e);if(!t){let n=H.get(e);if(!n)return null;t=oe(n),U.set(e,t)}return t}let n=W.get(e);return n||(n=oe(e),W.set(e,n)),n}const fe=e=>`#`+e.toString(16).padStart(6,`0`);function pe(e,t,n=`registerRamps`){let r=t&&typeof t==`object`?t.length:0;if(!(r>=1&&r<=16))throw Error(`${n}: ${e}: give an array of 1 to 16 colours 0xRRGGBB (got ${Array.isArray(t)?r:typeof t})`);let i=[],a=-1;for(let o=0;o<r;o++){let r=t[o];if(!Number.isInteger(r)||r<0||r>0xffffff)throw Error(`${n}: ${e}: step ${o} is ${r}, not a colour 0xRRGGBB`);let s=tt(r)[0];if(s<a-5e-4)throw Error(`${n}: ${e}: step ${o} (${fe(r)}) is darker than step ${o-1} (${fe(i[o-1])}); give the steps dark to light`);a=s,i.push(r)}return i}function me(e,t){for(let n=0;n<e.length;n++){let r=0;for(;r<t.length&&t[r]!==e[n];)r++;if(r===t.length)return n}return-1}function he(e,t,n){e.fill(0,t*68,(t+1)*68),e[t*68]=n.length,n.forEach((n,r)=>{let i=t*68+(r+1)*4;e[i]=(n>>16&255)/255,e[i+1]=(n>>8&255)/255,e[i+2]=(n&255)/255,e[i+3]=tt(n)[0]})}const ge=(e,t)=>{let n=e?e[t]:null,r=typeof n==`string`?H.get(n):n;return r&&r.length?r:null};function _e(e,t){for(let n of[`palette`,`paletteB`]){let r=ge(t,n),i=r?me(e,r):-1;if(i>=0)return`step ${i} (${fe(e[i])}) is not in ${typeof t[n]==`string`?`the palette "${t[n]}" (env.${n})`:`env.${n}`}`}return``}function et(){let e=/* @__PURE__ */ new Map,t=[[]],n=/* @__PURE__ */ new Float32Array(2244),r=/* @__PURE__ */ new WeakMap,i=(e,t,n,r,i)=>{let a=me(t,n);if(a<0||o.loose)return;let s=r[i];throw Error(`ramp "${e}": step ${a} (${fe(t[a])}) is not in ${typeof s==`string`?`the palette "${s}" (env.${i})`:`env.${i}`}. A px held to a ramp is written as it is, so every step must be a palette entry: add it to that palette or take the ramp from it (scripts/tone.mjs fit takes it in by itself).`)},a=(n,a,o)=>{let s=ge(a,o);if(!s)return;let c=r.get(s)||0;if((n&~c)!==0){for(let[r,l]of e){let e=1<<l-1;(n&e)!==0&&(c&e)===0&&(i(r,t[l],s,a,o),c|=e)}r.set(s,c)}},o={size:0,version:0,texels:n,loose:!1,add(a,s=null){let c=Object.keys(a||{}),l=c.map(e=>pe(e,a[e])),u=e.size;for(let t of c)e.has(t)||u++;if(u>32)throw Error(`registerRamps: ${u} ramps in all, at most 32`);for(let e of[`palette`,`paletteB`]){let t=ge(s,e);t&&c.forEach((n,r)=>i(n,l[r],t,s,e))}let d=!1;c.forEach((r,i)=>{let a=l[i],o=e.get(r)??e.size+1,s=t[o];s&&s.length===a.length&&s.every((e,t)=>e===a[t])||(e.set(r,o),t[o]=a,d=!0,he(n,o,a))}),d&&(o.size=e.size,o.version++,r=/* @__PURE__ */ new WeakMap)},id(t){let n=e.get(t);if(n===void 0)throw Error(`fx.style: no ramp "${t}" is registered (have: ${[...e.keys()].join(`, `)||`none`}); call r.registerRamps({ ${t}: [0x…, …] }) first`);return n},check(e,t){a(e,t,`palette`),a(e,t,`paletteB`)}};return o}function tt(e){return re(V(e>>16&255),V(e>>8&255),V(e&255)),[K[0],K[1],K[2]]}function nt(e,t,n){let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3,o=e=>{let t=e<=.0031308?e*12.92:1.055*Math.max(0,e)**(1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(t*255)))};return o(4.0767416621*r-3.3077115913*i+.2309699292*a)<<16|o(-1.2684380046*r+2.6097574011*i-.3413193965*a)<<8|o(-.0041960863*r-.7034186147*i+1.707614701*a)}r(`rampFrom`,`spread`),r(`buildPalette`,`ramps colors grey exact merge`,`names`),r(`paletteBudget`,`near twin`),r(`paletteBudget: spec`,`ramps colors grey exact merge names`),r(`transitionPalettes`,`keep twin maxTwin max names`),r(`airRamps`,`levels fogAt lamps add sky`),r(`gradeColor`,`exposure tint shoulder contrast saturation`,`dither ditherFar bands`),r(`litRamp`,`fill steps levels from to litClamp fog fogAmount grade`,``,{grade:`exposure tint shoulder contrast saturation dither ditherFar bands`});const rt=255/112,it=Object.freeze({rim:1,cast:2,shafts:4}),at=[1,0,0,0,0,0,1,1,1,1,1],ot=(/* @__PURE__ */ new Float32Array(704)).map((e,t)=>at[t%11]),st=(e,t,n,r,i,a,o,s,c)=>e+64*(t+32*(n+32*(r+32*(i+2*(a+8*(o+64*(s+32*c))))))),ct=st(16,0,0,0,0,0,16,16,0),lt=/* @__PURE__ */ new Map([[ct,0]]);let ut=1,dt=1;const ft=/* @__PURE__ */ new Int32Array(2),pt=/* @__PURE__ */ new Int32Array(2),mt=[[]],ht=/* @__PURE__ */ new Map;let gt=/* @__PURE__ */ new WeakMap;const _t=/* @__PURE__ */ new Map,J=/* @__PURE__ */ new Uint8Array(256),en=/* @__PURE__ */ new Int32Array(2);function tn(e,t){let n=e&&typeof e==`object`?gt.get(e):void 0,r=n===void 0?null:mt[n];if(r&&r.length===e.length){let t=0;for(;t<r.length&&r[t]===e[t];)t++;if(t===r.length)return n}let i=pe(t,e,`materialId`),a=i.join(),o=ht.get(a);if(o===void 0){if(mt.length>127)throw RangeError(`materialId: more than 127 distinct ramps in the materials of one page`);o=mt.length,mt.push(i),ht.set(a,o)}return gt.set(e,o),o}function nn(e){let t=e.ramp,n=e.contrast;if(t===!0)throw TypeError(`materialId: ramp: true is for a painter that knows its ramp (paintSurface); here give the colours, dark to light`);if(t==null||t===!1){if(n!=null&&n!==1)throw RangeError("materialId: contrast is how far the light moves a px along its ramp: give `ramp` with it");return 0}if(e.unlit)throw TypeError("materialId: a px of an unlit material shows the tone it is painted with, no light picks its step: leave out `unlit` or `ramp`");let r=n==null?16:Math.round(n*16);if(!(r>=1&&r<=127))throw RangeError(`materialId: contrast ${n} is outside 1/16 … 7.9 (1 = as the light falls, 2 = twice as far along the ramp)`);if(typeof t!=`object`||typeof t[0]!=`object`)return tn(t,`ramp`)<<7|r;if(t.length>3)throw RangeError(`materialId: ramp: ${t.length} ramps, at most 3 (one for each colour of light)`);let i=0;for(let e=t.length-1;e>=0;e--)i=i*128+tn(t[e],t.length>1?`ramp ${e+1}`:`ramp`);return i*128+r}const rn=(e,t,n)=>{let r=e==null?t:+e;return Math.max(0,Math.min(n*16,Math.round((r===r?r:t)*16)))},an=i(r(`materialId`,`receive gloss transl reflect unlit cycle lamps key rim cast shafts ramp contrast`));function on(e){if(an(e),typeof e==`number`){if(!(e>=0&&e<64))throw RangeError(`materialId: id ${e} is outside 0..63`);return e|0}if(!e)return 0;let t=rn(e.receive,1,2),n=rn(e.gloss,0,1),r=rn(e.transl,0,1),i=rn(e.reflect,0,1),a=rn(e.lamps,1,2),o=rn(e.key,1,1),s=(e.rim===!1?it.rim:0)+(e.cast===!1?it.cast:0)+(e.shafts===!1?it.shafts:0),c=e.cycle||0;if(!(Number.isInteger(c)&&c>=0&&c<=4))throw RangeError(`materialId: cycle ${e.cycle} is not 1..4 (the place in env.cycles, counted from 1; 0 = none)`);let l=st(t,n,r,i,+!!e.unlit,c,a,o,s),u=e.ramp===void 0&&e.contrast===void 0?0:nn(e),d=u?_t.get(u):lt;d||_t.set(u,d=/* @__PURE__ */ new Map);let f=d.get(l);if(f!==void 0)return f;if(ut>=64)throw RangeError(`materialId: more than 64 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less; each different ramp is one: give the whole ramp, not slices of it)`);let p=ut++,m=p*11;if(ot[m]=t/16,ot[m+1]=n/16,ot[m+2]=r/16,ot[m+3]=i/16,ot[m+4]=+!!e.unlit,ot[m+5]=c,ot[m+6]=a/16,ot[m+7]=o/16,ot[m+8]=s&it.rim?0:1,ot[m+9]=s&it.cast?0:1,ot[m+10]=s&it.shafts?0:1,s&it.cast&&(ft[p>>5]|=1<<(p&31)),s&it.shafts&&(pt[p>>5]|=1<<(p&31)),u){let e=Math.floor(u/128);for(let t=0;t<3;t++)J[p*4+t]=e%128,e=Math.floor(e/128);J[p*4+3]=u%128,en[p>>5]|=1<<(p&31)}return d.set(l,p),dt++,p}function sn(e){let t=[];for(let n=0;n<3;n++){let r=J[e*4+n];r&&t.push(mt[r].slice())}return t}const cn=()=>en;function ln(e,t,n,r,i,a,o,s,c){let l=0,u=0,d=-1;for(let f=o;f<c;f++)for(let o=(f*i+a)*2,c=(f*i+s)*2;o<c;o+=2){let i=n[o];if(i===d)continue;let a=1<<(i&31),s=i<32;if(((s?t[0]&~l:t[1]&~u)&a)===0)d=i;else if(r[o*2]!==0&&(s?l|=a:u|=a,d=i,(t[0]&~l)===0&&(t[1]&~u)===0)){e[0]|=l,e[1]|=u;return}}e[0]|=l,e[1]|=u}function un(e){let t=/* @__PURE__ */ new Int32Array(2),n=e instanceof Uint8Array;for(let r=0;r<e.length;r+=n?2:1){let n=on(e[r]);t[n>>5]|=1<<(n&31)}return t}function dn(e,t){let n=e.map(e=>tt(e)),r=.002,i=0,a=0,o=0;for(let s of t){let t=tt(s)[0],c=0;for(;c<e.length-1&&n[c+1][0]<=t;)c++;let l=n[c],u=n[Math.min(c+1,e.length-1)],d=u[0]>l[0]?Math.max(0,Math.min(1,(t-l[0])/(u[0]-l[0]))):0,f=G(nt(l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d,l[2]+(u[2]-l[2])*d)),p=G(s),m=[0,1,2].map(e=>Math.log((p[e]+r)/(f[e]+r)));i+=t*(m[0]-m[1]),a+=t*(m[2]-m[1]),o+=t}return o>0?[i/o,a/o]:[0,0]}function fn(e){let t=tt(e[e.length-1>>1]),n=tt(e[e.length>>1]);return nt((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2)}function pn(e=null){let t=/* @__PURE__ */ new Float32Array(8704);if(e){for(let n=1;n<ut;n++)if(e[n>>5]>>(n&31)&1)for(let e=0;e<3;e++){let r=J[n*4+e];r&&he(t,r,mt[r])}}else for(let e=1;e<mt.length;e++)he(t,e,mt[e]);return t}const mn=()=>ut,hn=()=>dt,gn=e=>e===`cast`?ft:pt,_n=`bool materialOff(ivec2 mask, int id) { return (((id < 32 ? mask.x : mask.y) >> (id & 31)) & 1) == 1; }
`;function er(){for(let e=1;e<ut;e++)if(ot[e*11+4]>.5)return!0;return!1}function tr(e=/* @__PURE__ */ new Uint8Array(1024)){for(let t=0;t<64;t++){let n=t*11,r=ot;e[t*4]=Math.round(r[n]*112),e[t*4+1]=Math.round(r[n+1]*255),e[t*4+2]=Math.round(r[n+2]*255),e[t*4+3]=Math.round(r[n+3]*255);let i=(64+t)*4;e[i]=r[n+4]>.5?255:J[t*4]?64:0,e[i+1]=r[n+5],e[i+2]=Math.round(r[n+6]*112),e[i+3]=Math.round(r[n+7]*16)*8+(r[n+8]?0:it.rim)+(r[n+9]?0:it.cast)+(r[n+10]?0:it.shafts);for(let n=1;n<3;n++){let r=J[t*4+n],i=r?dn(mt[J[t*4]],mt[r]):null,a=(128+t)*4+(n-1)*2;for(let t=0;t<2;t++)e[a+t]=i?Math.max(1,Math.min(255,Math.round(128+32*i[t]))):0}let a=J[t*4],o=a?fn(mt[a]):0,s=(192+t)*4;e[s]=o>>16,e[s+1]=o>>8&255,e[s+2]=o&255,e[s+3]=a?J[t*4+3]:0}return e}function nr(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`,desynchronized:!0});if(!t)throw Error(`WebGL2 is required but not available`);let n=t.getExtension(`EXT_color_buffer_float`),r=t.getExtension(`EXT_color_buffer_half_float`),i=t.getExtension(`OES_texture_float_linear`),a=t.getExtension(`WEBGL_debug_renderer_info`),o={floatTargets:!!(n||r),floatLinear:!!i,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxDrawBuffers:t.getParameter(t.MAX_DRAW_BUFFERS),renderer:String(a?t.getParameter(a.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),software:!1,timerExt:t.getExtension(`EXT_disjoint_timer_query_webgl2`)};return o.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(o.renderer),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.PACK_ALIGNMENT,1),ir(t),{gl:t,caps:o}}const rr=/* @__PURE__ */ new WeakMap;function ir(e){let t=rr.get(e);if(t)return t.bytes=0,t.sizes=/* @__PURE__ */ new WeakMap,t.kinds.clear(),t;let n=t={bytes:0,sizes:/* @__PURE__ */ new WeakMap,kinds:/* @__PURE__ */ new Map};rr.set(e,n);let r=t=>{let r=e[t].bind(e);try{e[t]=e=>{if(e){let t=n.sizes.get(e);if(t){n.bytes-=t.b,n.sizes.delete(e);let r=n.kinds.get(t.k);r&&(r.n--,r.bytes-=t.b,r.n<=0&&n.kinds.delete(t.k))}}r(e)}}catch{}};return r(`deleteTexture`),r(`deleteRenderbuffer`),n}function ar(e,t){switch(t){case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:return 8;case e.RGBA32F:return 16;case e.R8:return 1;case e.RG8:case e.R16F:return 2;case e.RGB8:return 3;default:return 4}}function or(e,t,n,r){let i=rr.get(e)||ir(e);i.sizes.set(t,{b:n,k:r}),i.bytes+=n;let a=i.kinds.get(r);a?(a.n++,a.bytes+=n):i.kinds.set(r,{n:1,bytes:n})}function sr(e,t){switch(t){case e.RGBA8:return`RGBA8`;case e.RGBA16F:return`RGBA16F`;case e.RGBA16UI:return`RGBA16UI`;case e.RG8:return`RG8`;case e.R8:return`R8`;case e.RG16F:return`RG16F`;case e.R16F:return`R16F`;case e.RGBA32F:return`RGBA32F`;case e.R11F_G11F_B10F:return`R11F_G11F_B10F`;case e.RGB8:return`RGB8`;default:return`0x`+t.toString(16)}}const cr=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function lr(e,t,n,r=`program`){let i=dr(e,e.VERTEX_SHADER,t,r+`.vs`),a=dr(e,e.FRAGMENT_SHADER,n,r+`.fs`),o=e.createProgram();if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let t=e.getProgramInfoLog(o);throw e.deleteProgram(o),Error(`[gl] link failed for ${r}: ${t}`)}e.deleteShader(i),e.deleteShader(a);let s={},c={},l=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let t=0;t<l;t++){let n=e.getActiveUniform(o,t);if(!n)continue;let r=n.name.replace(/\[0\]$/,``),i=e.getUniformLocation(o,n.name);s[r]=i,c[r]=fr(e,n.type,n.size,i)}let u={},d=e.getProgramParameter(o,e.ACTIVE_ATTRIBUTES);for(let t=0;t<d;t++){let n=e.getActiveAttrib(o,t);n&&(u[n.name]=e.getAttribLocation(o,n.name))}return{program:o,loc:s,attr:u,use(){e.useProgram(o)},set(e){for(let t in e){let n=c[t];n&&n(e[t])}}}}const ur=/* @__PURE__ */ new WeakMap;function dr(e,t,n,r){let i=e.createShader(t),a=ur.get(e);if(a){let e=/^\s*#version[^\n]*\n/.exec(n);e&&(n=e[0]+a+(a.endsWith(`
`)?``:`
`)+n.slice(e[0].length))}if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)||``,a=n.split(`
`).map((e,t)=>String(t+1).padStart(4)+`: `+e).join(`
`);throw e.deleteShader(i),Error(`[gl] compile failed for ${r}:
${t}
${a}`)}return i}function fr(e,t,n,r){let i=n>1;switch(t){case e.FLOAT:return i?t=>e.uniform1fv(r,t):t=>e.uniform1f(r,t);case e.FLOAT_VEC2:return t=>e.uniform2fv(r,t);case e.FLOAT_VEC3:return t=>e.uniform3fv(r,t);case e.FLOAT_VEC4:return t=>e.uniform4fv(r,t);case e.INT:case e.BOOL:return i?t=>e.uniform1iv(r,t):t=>e.uniform1i(r,t);case e.INT_VEC2:case e.BOOL_VEC2:return t=>e.uniform2iv(r,t);case e.INT_VEC3:case e.BOOL_VEC3:return t=>e.uniform3iv(r,t);case e.INT_VEC4:case e.BOOL_VEC4:return t=>e.uniform4iv(r,t);case e.FLOAT_MAT2:return t=>e.uniformMatrix2fv(r,!1,t);case e.FLOAT_MAT3:return t=>e.uniformMatrix3fv(r,!1,t);case e.FLOAT_MAT4:return t=>e.uniformMatrix4fv(r,!1,t);case e.SAMPLER_2D:case e.SAMPLER_3D:case e.SAMPLER_2D_ARRAY:case e.INT_SAMPLER_2D:case e.UNSIGNED_INT_SAMPLER_2D:{let n=t===e.SAMPLER_3D?e.TEXTURE_3D:t===e.SAMPLER_2D_ARRAY?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D;return t=>{typeof t==`number`?e.uniform1i(r,t):(e.activeTexture(e.TEXTURE0+t.unit),e.bindTexture(t.target||n,t.tex),e.uniform1i(r,t.unit))}}default:return()=>{throw Error(`[gl] unsupported uniform type 0x`+t.toString(16))}}}const pr=r(`createTexture`,`width height depth internalFormat format type filter wrap data`);function mr(e,t){pr(t);let n=e.createTexture(),r=t.depth?e.TEXTURE_3D:e.TEXTURE_2D,i=t.internalFormat??e.RGBA8,a=t.format??e.RGBA,o=t.type??e.UNSIGNED_BYTE,s=t.filter??e.NEAREST,c=t.wrap??e.CLAMP_TO_EDGE;return e.bindTexture(r,n),t.depth?(e.texImage3D(r,0,i,t.width,t.height,t.depth,0,a,o,t.data??null),e.texParameteri(r,e.TEXTURE_WRAP_R,c)):e.texImage2D(r,0,i,t.width,t.height,0,a,o,t.data??null),e.texParameteri(r,e.TEXTURE_MIN_FILTER,s),e.texParameteri(r,e.TEXTURE_MAG_FILTER,s),e.texParameteri(r,e.TEXTURE_WRAP_S,c),e.texParameteri(r,e.TEXTURE_WRAP_T,c),or(e,n,t.width*t.height*(t.depth||1)*ar(e,i),`${t.width}x${t.height}${t.depth?`x`+t.depth:``} ${sr(e,i)}`),n}const hr=r(`createTarget`,`width height depth attachments`);function gr(e,t){hr(t);let n=t.attachments??[{}],r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r);let i=n.map((n,r)=>{let i=mr(e,{width:t.width,height:t.height,...n});return e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,i,0),i}),a=null;t.depth&&(a=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,a),a&&or(e,a,t.width*t.height*4,`${t.width}x${t.height} depth`));let o=e.checkFramebufferStatus(e.FRAMEBUFFER);if(o!==e.FRAMEBUFFER_COMPLETE)throw Error(`[gl] framebuffer incomplete: 0x`+o.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null);let s=i.map((t,n)=>e.COLOR_ATTACHMENT0+n);return{fbo:r,tex:i,depth:a,width:t.width,height:t.height,bind(){e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(0,0,t.width,t.height),e.drawBuffers(s)},dispose(){e.deleteFramebuffer(r),i.forEach(t=>e.deleteTexture(t)),a&&e.deleteRenderbuffer(a)}}}function _r(e){e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}function ei(e,t){return t.floatTargets?{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function ti(e,t){let n=t.timerExt,r={},i=[],a=[],o=[],s=null;return{results:r,get pendingCount(){return a.length},get poolSize(){return i.length},begin(t){if(!n||s||a.length>=64)return;let r=i.length?i.pop():e.createQuery();if(!r)return;e.beginQuery(n.TIME_ELAPSED_EXT,r),s=r;let c=o.length?o.pop():{name:``,q:null};c.name=t,c.q=r,a.push(c)},end(){n&&s&&(e.endQuery(n.TIME_ELAPSED_EXT),s=null)},poll(){if(!n||a.length===0)return r;let t=e.getParameter(n.GPU_DISJOINT_EXT),c=0;for(let n=0;n<a.length;n++){let l=a[n],u=l.q;u!==s&&e.getQueryParameter(u,e.QUERY_RESULT_AVAILABLE)?(t||(r[l.name]=e.getQueryParameter(u,e.QUERY_RESULT)/1e6),i.push(u),l.q=null,o.push(l)):a[c++]=l}return a.length=c,r},dispose(){s&&=(e.endQuery(n.TIME_ELAPSED_EXT),null);for(let t of a)t.q&&e.deleteQuery(t.q);for(let t of i)e.deleteQuery(t);a.length=0,i.length=0,o.length=0}}}const ni=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),ri=[`FRONT`,`HERO`,`ACTOR`,`SURFACE`,`WALL`],ii=e=>Number.isInteger(e)?e.toFixed(1):String(e),ai=.97,oi=e=>Math.max(1,Math.min(255,Math.round(e*255))),si=e=>e&&e.length>=2?oi(Math.min(e[0],e[1]))*256+oi(Math.max(e[0],e[1])):0,ci=e=>e/255,li=r(`createDepthModel`,`playMin playMax behind frameZ fullFg bgStart skyZ airZ tol`);function ui(e=ni,t={}){li(t);let n=[];for(let t of Object.keys(e)){let r=e[t];if(!r||typeof r.z!=`number`||!(r.z>0&&r.z<=1))throw Error(`depth band ${t}: z must be in (0, 1]`);n.push({name:t,z:r.z,parallax:typeof r.parallax==`number`?r.parallax:1})}for(let e of ri)if(!n.some(t=>t.name===e))throw Error(`depth model needs a ${e} band`);n.sort((e,t)=>e.z-t.z);let r={},i={};for(let e of n)r[e.name]=e.z,i[e.name]=e.parallax;let a=r.WALL,o=r.FRONT,s=n.filter(e=>e.z>a&&e.parallax!==1&&e.z<.97);n.filter(e=>e.z>=.97);let c=s.length?s[s.length-1].z:a,l=(e,t)=>(e+t)/2,u=t.bgStart??(s.length?l(a,s[0].z):l(a,1)),d=s.length>1?l(s[0].z,s[1].z):2,f=s.length>2?l(s[1].z,s[2].z):2,p=[];for(let e=0;e<n.length;e++){let t=n[e],r=n[e+1];if(!r){p.push([1/0,t.parallax]);break}r.parallax!==t.parallax&&p.push([l(t.z,r.z),t.parallax])}let m=e=>{for(let[t,n]of p)if(e<t)return n;return p[p.length-1][1]},h=ii(p[p.length-1][1]);for(let e=p.length-2;e>=0;e--)h=`(z) < ${ii(p[e][0])} ? ${ii(p[e][1])} : ${h}`;let g={playMin:t.playMin??o-.05,playMax:t.playMax??a,behind:t.behind??a+.02,frameZ:t.frameZ??.18,fullFg:t.fullFg??o-.02,skyZ:t.skyZ??.97,airZ:t.airZ??.5,tol:t.tol??.045},_=Math.round(r.HERO*255),v=Math.round(r.ACTOR*255),y=[`#define Z_FRONT ${ii(o)}`,`#define Z_WALL ${ii(a)}`,`#define Z_FAR ${ii(c)}`,`#define Z_SURFACE ${ii(r.SURFACE)}`,`#define PLAY_Z_MIN ${ii(g.playMin)}`,`#define PLAY_Z_MAX ${ii(g.playMax)}`,`#define Z_BEHIND ${ii(g.behind)}`,`#define Z_FRAME ${ii(g.frameZ)}`,`#define Z_FULL_FG ${ii(g.fullFg)}`,`#define Z_BG_START ${ii(u)}`,`#define Z_BG_SPLIT1 ${ii(d)}`,`#define Z_BG_SPLIT2 ${ii(f)}`,`#define Z_AIR ${ii(g.airZ)}`,`#define CLS_TOL ${ii(g.tol)}`,`#define ZB_ACTOR_MIN ${ii(_-1)}`,`#define ZB_ACTOR_MAX ${ii(v+1)}`,`#define ZB_HERO_MAX ${ii(_+1.5)}`,`#define PARALLAX_OF(z) (${h})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(i),bands:Object.freeze(n),...g,bgStart:u,bgSplit1:d,bgSplit2:f,far:c,zToByte:oi,byteToZ:ci,parallaxOf:m,glsl:y,parallaxGlsl:h})}const di=ui(),fi=di.Z;di.PARALLAX,di.playMin,di.playMax;const pi=(e,t)=>e<16&&(t===0||e===1);function mi(e,t,n){let r=Math.ceil(e/16),i=Math.ceil(t/16),{lo:a,hi:o,block:s}=n,c=new Int32Array(r*i).fill(-1),l=new Uint16Array(r*i*16),u=new Int32Array(r*i),d=!1,f=[],p=0xffffffff,m=(e,t)=>{let n=e&255,r=t>>>24,i=e>>>8&255;if(n<a||n>o||pi(r,i)||i===0&&n>s)return n;let c=Math.imul(t^Math.imul(e&65535,0x9e3779b1),0x5bd1e995);return((c^c>>>15)>>>1)+256};function h(n,i,d){let f=n%r*16,p=Math.floor(n/r)*16;if(!i||!d)return l.fill(65535,n*16,n*16+16),c[n]=1;let m=Math.min(16,e-f),h=Math.min(16,t-p),g=625341585,_=625341585,v=0;for(let t=0;t<h;t++){let r=0;for(let n=0,c=(p+t)*e+f;n<m;n++,c++){let e=i[c],l=e&255;if(_=Math.imul(_^l,0x5bd1e995),_^=_>>>15,l<a||l>o)continue;let u=d[c],f=u>>>24,p=e>>>8&255;pi(f,p)||p===0&&l>s||(r|=1<<n,g=Math.imul(g^u,0x5bd1e995),g^=g>>>15,g=Math.imul(g^e&65535^t<<20^n<<24,0x5bd1e995),g^=g>>>13)}l[n*16+t]=r,v|=r}return u[n]=_,c[n]=v===0?0:g&0x3fffffff||1}return{cols:r,rows:i,at(e,t,n,i){let a=t*r+e;return c[a]<0?h(a,n,i):c[a]},covers(n,i,a,o,s,u){if(n=Math.max(0,n),i=Math.max(0,i),a=Math.min(e,a),o=Math.min(t,o),a<=n||o<=i)return!1;for(let e=i>>4;e<=o-1>>4;e++)for(let t=n>>4;t<=a-1>>4;t++){let d=e*r+t;if((c[d]<0?h(d,s,u):c[d])===0)continue;let f=Math.max(0,n-t*16),p=(1<<Math.min(16,a-t*16))-1&~((1<<f)-1);for(let t=Math.max(i,e*16);t<Math.min(o,e*16+16);t++)if((l[d*16+(t&15)]&p)!==0)return!0}return!1},touch(n,a,o,s,l,g){let _=!1;d=!1;for(let v=Math.max(0,a>>4);v<=Math.min(i-1,s-1>>4);v++)for(let i=Math.max(0,n>>4);i<=Math.min(r-1,o-1>>4);i++){let y=v*r+i,b=c[y],x=u[y];if(b<0)continue;let S=h(y,l,g);if(!l||!g){_=!0;continue}let C=f[y];if(!C){if(S===b&&u[y]===x)continue;C=f[y]=(/* @__PURE__ */ new Uint32Array(256)).fill(p),S===b?d=!0:_=!0}for(let r=Math.max(a,v*16),c=Math.min(s,t,v*16+16);r<c;r++)for(let t=Math.max(n,i*16),a=Math.min(o,e,i*16+16);t<a;t++){let n=r*e+t,i=(r&15)*16+(t&15),a=C[i],o=m(l[n],g[n]);a!==o&&(C[i]=o,o>255||a>255&&a!==p?_=!0:d=!0)}}return _},get moved(){return d}}}const hi=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,gi=(e,t)=>e.replace(/^\s*#version[^\n]*\n/,e=>`${e}#define ${t} 1
`),_i=`
#ifdef HDR8
float flagOut(float f) { return f / 15.0; }
float flagIn(float a) { return floor(a * 15.0 + 0.5); }
#else
float flagOut(float f) { return f; }
float flagIn(float a) { return a; }
#endif
`,ea=(e,t)=>t.floatTargets?e:gi(e,`HDR8`),ta=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, …)
`,na=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ra=`
float okL(vec3 c) {
  vec3 lms = vec3(dot(c, vec3(0.4122214708, 0.5363325363, 0.0514459929)), dot(c, vec3(0.2119034982, 0.6806995451, 0.1073969566)),
                  dot(c, vec3(0.0883024619, 0.2817188376, 0.6299787005)));
  return dot(pow(max(lms, vec3(0.0)), vec3(1.0 / 3.0)), vec3(0.2104542553, 0.7936177850, -0.0040720468));
}
`,ia=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,aa=`
const int ORDERED8_B2[4] = int[4](0, 2, 3, 1);
int ordered8(ivec2 q) { return BAYER4[(q.y & 3) * 4 + (q.x & 3)] * 4 + ORDERED8_B2[((q.y >> 2) & 1) * 2 + ((q.x >> 2) & 1)]; }
`,oa=`
int lutEntry(sampler3D lut, vec3 s, float thr, float width) {
  int n = textureSize(lut, 0).x;
  vec4 e = texelFetch(lut, min(ivec3(s * float(n)), ivec3(n - 1)), 0);
  float t = e.b * 0.5;                                    // 0 .. 0.5
  float p = width > 0.0 ? max(0.0, 0.5 - (0.5 - t) / width) : 0.0;
  return int((p > thr ? e.g : e.r) * 255.0 + 0.5);
}
`,sa=`
float hash21(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  ivec2 ip = ivec2(i);
  float a = hash21(ip), b = hash21(ip + ivec2(1, 0));
  float c = hash21(ip + ivec2(0, 1)), d = hash21(ip + ivec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,ca=`
bool thinLine(vec2 p, vec2 a, vec2 b, bool firstIsB) {
  const float TIE = 1.0 / 1024.0;
  vec2 d = b - a;
  vec2 m = 0.5 * (a + b);
  bool xMajor = abs(d.x) >= abs(d.y);
  // "u" = major axis, "v" = minor axis
  float pu = xMajor ? p.x : p.y, pv = xMajor ? p.y : p.x;
  float au = xMajor ? a.x : a.y, av = xMajor ? a.y : a.x;
  float bu = xMajor ? b.x : b.y, bv = xMajor ? b.y : b.x;
  float du = bu - au, dv = bv - av;
  float mv = xMajor ? m.y : m.x;
  float lo = min(au, bu), hi = max(au, bu);
  if (ceil(lo - 0.5) + 0.5 > hi) return all(equal(floor(p), floor(m)));   // no pixel centre in range
  if (pu < lo || pu > hi) return false;
  float v = du != 0.0 ? av + (pu - au) * (dv / du) : av;
  float vr = floor(v + 0.5);                 // nearest pixel boundary
  float row = floor(v);
  if (abs(v - vr) < TIE) {                   // through a pixel corner: rows vr-1 and vr tie
    float toward = mv - v;
    if (abs(toward) < TIE) toward = (firstIsB ? bv : av) - v;
    if (abs(toward) < TIE) toward = 1.0;
    row = toward > 0.0 ? vr : vr - 1.0;
  }
  return row == floor(pv);
}
float distL1(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a, q = p - a;
  float best = min(abs(q.x) + abs(q.y), abs(q.x - d.x) + abs(q.y - d.y));
  if (d.x != 0.0) { vec2 e = q - d * clamp(q.x / d.x, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  if (d.y != 0.0) { vec2 e = q - d * clamp(q.y / d.y, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  return best;
}
bool thinChain(vec2 p, vec2 a, vec2 b) {
  // sampled slightly up-left so a segment exactly on a pixel boundary takes the pixel that starts there
  return distL1(p - vec2(1.0 / 256.0, 1.0 / 512.0), a, b) <= 0.5;
}
`,la=`
#define MAX_CLS 8
uniform float u_clsZ[MAX_CLS];   // nominal z per class; world and unused slots hold -10
uniform int u_clsWorld;          // index of the world class
uniform int u_clsSky;            // index of the screen-anchored sky class, or -1
uniform int u_clsCount;
int scrollClass(float zb) {
  if (zb >= 254.5 && u_clsSky >= 0) return u_clsSky;
  float z = zb / 255.0;
  int best = u_clsWorld;
  float bd = CLS_TOL;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    float d = abs(z - u_clsZ[i]);
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
`,ua=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`,da=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,fa=`#version 300 es
precision highp float;
precision highp int;
${da}
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;
layout(location = 2) in vec4 a_color;
layout(location = 3) in uvec4 a_style;
layout(location = 4) in vec4 a_outline;
layout(location = 5) in float a_param;
layout(location = 6) in float a_foot;
uniform vec2 u_origin;    // world px of buffer coordinate (0,0)  (= integer camera - pad)
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_color;
flat out ivec4 v_style;
flat out float v_mat;
flat out vec3 v_outline;
flat out float v_param;
flat out float v_foot;

void main() {
  int type = int(a_style.z & 15u);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0, g1 = a_g1;
  vec2 pos;
  const float PAD = 1.5;
  if (type == T_RECT) {
    g0 -= u_origin.xyxy;
    if ((a_style.w & 64u) != 0u) g1.zw -= u_origin;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == T_RECT_ROT || type == T_ELLIPSE) {
    g0.xy -= u_origin;
    vec2 ax = g1.xy, ay = vec2(-g1.y, g1.x);
    vec2 h = g0.zw + PAD;
    pos = g0.xy + ax * (h.x * s.x) + ay * (h.y * s.y);
  } else if (type == T_LINE || type == T_CAPSULE) {
    g0 -= u_origin.xyxy;
    vec2 a = g0.xy, b = g0.zw;
    vec2 d = b - a;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = (type == T_LINE ? 0.5 : max(g1.x, g1.y)) + PAD;
    pos = mix(a - t * r, b + t * r, c.x) + n * (r * s.y);
  } else if (type == T_CIRCLE) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + PAD) * s;
  } else {
    g0 -= u_origin.xyxy;
    g1 -= u_origin.xyxy;
    vec2 lo = min(min(g0.xy, g0.zw), min(g1.xy, g1.zw));
    vec2 hi = max(max(g0.xy, g0.zw), max(g1.xy, g1.zw));
    pos = mix(lo - PAD, hi + PAD, c);
  }
  v_g0 = g0;
  v_g1 = g1;
  v_color = a_color;
  v_style = ivec4(a_style);
  v_outline = a_outline.rgb;
  v_mat = a_outline.a > 0.99 ? 0.0 : a_outline.a;   // 255 = an outline without a material
  v_param = a_param;
  v_foot = a_foot - u_origin.y;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,pa=`${hi}
${da}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_color;
flat in ivec4 v_style;
flat in float v_mat;
flat in vec3 v_outline;
flat in float v_param;
flat in float v_foot;
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;   // material id, ao (of dynamic primitives: 1 = lit as one mark, o_aux.ba is the way from its middle, px)

const vec2 BIAS = vec2(1.0 / 256.0, 1.0 / 512.0);
const float SLACK = 1.0 / 4096.0;
const float BEVEL_W = 2.0;
${ca}

// Exact signed distance to a tapered capsule (hull of two discs). g = unit gradient,
// rl = local radius (for the shading dome). Requires |b-a| > |ra-rb| (batch.js guarantees it).
float sdCapsule(vec2 p, vec2 a, vec2 b, float ra, float rb, out vec2 g, out float rl) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 t = ab / len;
  vec2 n = vec2(-t.y, t.x);
  vec2 q = p - a;
  float y = dot(q, t);
  float xs = dot(q, n);
  float x = abs(xs);
  float sx = xs < 0.0 ? -1.0 : 1.0;
  float s = (ra - rb) / len;
  float c = sqrt(max(0.0, 1.0 - s * s));
  float k = c * y - s * x;
  float d;
  vec2 gl;
  if (k < 0.0) {
    float l = length(vec2(x, y));
    d = l - ra;
    gl = l > 1e-5 ? vec2(x, y) / l : vec2(0.0);
    rl = ra;
  } else if (k > c * len) {
    vec2 e = vec2(x, y - len);
    float l = length(e);
    d = l - rb;
    gl = l > 1e-5 ? e / l : vec2(0.0);
    rl = rb;
  } else {
    d = c * x + s * y - ra;
    gl = vec2(c, s);
    rl = mix(ra, rb, clamp(k / max(c * len, 1e-5), 0.0, 1.0));
  }
  g = n * (gl.x * sx) + t * gl.y;
  return d;
}

float capsuleD(vec2 p) {
  vec2 g; float rl;
  return sdCapsule(p, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
}

float ellipseF(vec2 q, vec2 r) { vec2 k = q / r; return dot(k, k); }

void main() {
  vec2 p = gl_FragCoord.xy;       // buffer px centre (y down)
  vec2 pb = p + BIAS;
  int flags = v_style.z;
  int type = flags & 15;
  int shade = (flags >> 4) & 3;
  bool wantOutline = (flags & 64) != 0;
  bool assist = (flags & 128) != 0;
  int flags1 = v_style.w;

  float d = 0.0;        // signed distance (<= 0 inside), exact enough for the 1 px bands
  vec2 g = vec2(0.0);   // outward unit gradient
  float R = v_param;    // dome half-width
  bool edge = false;    // pixel has a 4-neighbour outside the shape

  if (type == T_RECT) {
    vec2 lo = v_g0.xy, hi = v_g0.zw;
    if (p.x < lo.x || p.y < lo.y || p.x >= hi.x || p.y >= hi.y) discard;
    vec2 dq = max(lo - p, p - hi);
    vec2 sg = vec2(p.x * 2.0 < lo.x + hi.x ? -1.0 : 1.0, p.y * 2.0 < lo.y + hi.y ? -1.0 : 1.0);
    if (dq.x > dq.y) { d = dq.x; g = vec2(sg.x, 0.0); } else { d = dq.y; g = vec2(0.0, sg.y); }
    edge = p.x - 1.0 < lo.x || p.y - 1.0 < lo.y || p.x + 1.0 >= hi.x || p.y + 1.0 >= hi.y;
  } else if (type == T_RECT_ROT) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = pb - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 dq = abs(ql) - v_g0.zw;
    if (max(dq.x, dq.y) > SLACK) discard;
    if (dq.x > dq.y) { d = dq.x; g = ax * (ql.x < 0.0 ? -1.0 : 1.0); }
    else { d = dq.y; g = ay * (ql.y < 0.0 ? -1.0 : 1.0); }
    float m = max(abs(ax.x), abs(ax.y));
    edge = max(dq.x, dq.y) + m > SLACK;
  } else if (type == T_LINE) {
    if (!((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, (flags1 & 32) != 0))) discard;
    wantOutline = false;
  } else if (type == T_CAPSULE) {
    float rl;
    d = sdCapsule(pb, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
    R = rl;
    if (d > SLACK) {
      if (!(assist && ((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, false)))) discard;
      d = 0.0; g = vec2(0.0); edge = true;
    } else if (wantOutline) {
      edge = capsuleD(pb + vec2(1.0, 0.0)) > SLACK || capsuleD(pb - vec2(1.0, 0.0)) > SLACK
          || capsuleD(pb + vec2(0.0, 1.0)) > SLACK || capsuleD(pb - vec2(0.0, 1.0)) > SLACK;
    }
  } else if (type == T_CIRCLE) {
    vec2 q = p - v_g0.xy;
    float r = v_g0.z, r2 = r * r;
    float l2 = dot(q, q);
    if (l2 > r2) discard;
    float l = sqrt(l2);
    d = l - r;
    g = l > 1e-5 ? q / l : vec2(0.0);
    R = r;
    vec2 qa = abs(q) + 1.0;   // the farther of the two neighbours on each axis
    edge = qa.x * qa.x + q.y * q.y > r2 || q.x * q.x + qa.y * qa.y > r2;
  } else if (type == T_ELLIPSE) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = p - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 r = v_g0.zw;
    float f = ellipseF(ql, r);
    if (f > 1.0) discard;
    float k1 = sqrt(f);
    vec2 gq = ql / (r * r);
    float k2 = length(gq);
    d = k2 > 1e-6 ? k1 * (k1 - 1.0) / k2 : -min(r.x, r.y);
    vec2 gl = k2 > 1e-6 ? gq / k2 : vec2(0.0);
    g = ax * gl.x + ay * gl.y;
    R = min(r.x, r.y);
    if (shade == 1) { d = (k1 - 1.0) * R; }   // dome from the implicit function: smooth on any aspect
    // neighbours along world x / y expressed in the ellipse frame
    vec2 ex = vec2(ax.x, ay.x), ey = vec2(ax.y, ay.y);
    edge = ellipseF(ql + ex, r) > 1.0 || ellipseF(ql - ex, r) > 1.0
        || ellipseF(ql + ey, r) > 1.0 || ellipseF(ql - ey, r) > 1.0;
  } else {
    // convex polygon: 3 or 4 half-planes; flags1 bits 0..3 mark edges that are real silhouette
    // edges (fan-internal edges do not outline or bevel)
    vec2 V[4] = vec2[4](v_g0.xy, v_g0.zw, v_g1.xy, v_g1.zw);
    int n = type == T_TRI ? 3 : 4;
    float dmax = -1e9, dext = -1e9, band = -1e9;
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      vec2 va = V[i];
      vec2 vb = V[i + 1 == n ? 0 : i + 1];
      vec2 e = vb - va;
      float l = length(e);
      if (l < 1e-6) continue;
      vec2 nn = vec2(e.y, -e.x) / l;
      float di = dot(pb - va, nn);
      dmax = max(dmax, di);
      if (((flags1 >> i) & 1) != 0) {
        if (di > dext) { dext = di; g = nn; }
        band = max(band, di + max(abs(nn.x), abs(nn.y)));
      }
    }
    if (dmax > SLACK) discard;
    d = min(dext, 0.0);
    edge = band > SLACK;
  }

  vec3 col = v_color.rgb;
  float emis = float(v_style.y);
  if (wantOutline && edge) { col = v_outline; emis = 0.0; }

  vec2 nrm = vec2(0.0);
  if (shade == 1) nrm = g * clamp(1.0 + d / max(R, 0.5), 0.0, 1.0);
  else if (shade == 2) nrm = g * clamp(1.0 + d / min(max(R, 0.5), BEVEL_W), 0.0, 1.0);
  else if (shade == 3 && (flags & 64) == 0) nrm = (floor(v_outline.rg * 255.0 + 0.5) - 128.0) / 127.0;
  if (type == T_RECT) nrm += v_g1.xy;   // Batch.facet(): the block's own normal (0, 0 in every other rect)
  if (v_foot > -1.0e8 && nrm == vec2(0.0)) nrm = vec2(0.0, 1.0);   // it stands on a floor (pinZ): upright, it faces the viewer
  bool one = v_foot < -1.0e8 && (type == T_RECT ? (flags1 & 64) != 0 : shade == 0 && (type == T_CIRCLE ? v_g0.z <= ${32 .toFixed(1)} : type == T_ELLIPSE && max(v_g0.z, v_g0.w) <= ${32 .toFixed(1)}));
  vec4 facing = one ? vec4(0.0, 0.0, clamp(floor(p - (type == T_RECT ? v_g1.zw : v_g0.xy) + 0.5), -127.0, 127.0)) : vec4(0.0, 0.0, nrm * 127.0);

  float zb = float(v_style.x);
  if (v_foot > -1.0e8) zb = clamp(zb - max(floor(v_foot - p.y), 0.0), min(zb, ceil(PLAY_Z_MIN * 255.0)), zb);
  float z = zb / 255.0;
  o_albedo = vec4(col, v_color.a);
  o_aux = vec4(z, emis / 255.0, (facing.zw + 128.0) / 255.0);
  o_mat = vec4(v_mat, one ? 1.0 : 0.0, 0.0, 0.0);
  gl_FragDepth = z;
}
`,ma=oi(fi.ACTOR),ha=-1e9,ga=8388608,_a=32<<24,eo=.75,to=(e,t)=>e>>16&255|e&65280|(e&255)<<16|t<<24,no=e=>e===!0?255:e<0?0:e>255?255:e|0,Y=e=>{let t=e.z;return t===void 0?-1:oi(t)},ro=e=>{let t=e.emis;return t===void 0?-1:no(t)},io=/* @__PURE__ */ new Float64Array(2),ao=e=>1+Math.round((e<0?0:e>255?255:e)*14/255),oo=e=>e.emisGI===void 0?e.noGI===void 0?-2:e.noGI?0:-1:e.emisGI===null||e.emisGI===!1||e.emisGI<0?-1:e.emisGI>255?255:e.emisGI|0,so=e=>e===void 0?128:Math.round(Math.max(-1,Math.min(1,e))*127)+128,co=`_m _zb _occ _emis _shade _outline _egi _mat _n`,lo=r(`r.batch.style`,`z occ emis shade:flat|round|bevel nx ny outline emisGI noGI mat`,co),uo=i(lo),fo=r(`makeStyle for r.fx.style`,`z blend lit gain air on absorb onMat ramp thin mark parallax`,co),po=[`blend`,`lit`,`gain`,`air`,`on`,`absorb`,`onMat`,`ramp`,`thin`,`mark`,`parallax`],mo=[`occ`,`emis`,`shade`,`nx`,`ny`,`outline`,`emisGI`,`noGI`,`mat`];let X=!1;function ho(e,t){(mo.some(e=>e in t)||!Object.keys(t).some(e=>po.includes(e))?lo:fo)(t),!X&&t.outline>=0&&t.outline!==null&&t.outline!==!1&&(t.nx!==void 0||t.ny!==void 0)&&(X=!0,console.warn(`[pixelcore] ${e}: a style holds an outline or nx, ny, not both: the outline stays, the px face the viewer`))}function Z(e){ho(`makeStyle`,e);let t={...e},n=0;e.z!==void 0&&(n|=1,t._zb=oi(e.z)),e.occ!==void 0&&(n|=2,t._occ=no(e.occ)),e.emis!==void 0&&(n|=4,t._emis=no(e.emis)),e.shade!==void 0&&(n|=8,t._shade=e.shade===`round`?1:e.shade===`bevel`?2:0),e.outline!==void 0&&(n|=16,t._outline=e.outline===null||e.outline===!1||e.outline<0?-1:e.outline|0);let r=oo(e);return r!==-2&&(n|=32,t._egi=r),e.mat!==void 0&&(n|=64,t._mat=on(e.mat)),(e.nx!==void 0||e.ny!==void 0)&&(n|=128,t._n=so(e.nx)|so(e.ny)<<8),t._m=n,Object.freeze(t)}var go=class{constructor(e=4096){this._cap=e,this._defZB=ma,this._buf=new ArrayBuffer(e*48),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=/* @__PURE__ */ new Float32Array(256),this._sx=/* @__PURE__ */ new Float32Array(128),this._sy=/* @__PURE__ */ new Float32Array(128),this._sw=/* @__PURE__ */ new Float64Array(128),this._lb=/* @__PURE__ */ new Float64Array(384),this.hasEmissive=!1,this.hasMarks=!1,this.mats=/* @__PURE__ */ new Int32Array(2),this._uploaded=0,this._box=/* @__PURE__ */ new Int32Array(4),this._loud=/* @__PURE__ */ new Uint8Array,this._s=/* @__PURE__ */ new Int32Array(13),this._foot=(/* @__PURE__ */ new Float32Array(1)).fill(ha),this._rows=new Float32Array(e),this._stands=!1,this._s[4]=-1,this._s[8]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._rbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=oi(e)}resetStyle(){return this._s[0]=this._defZB,this._s[7]=0,this._s[2]=0,this._s[3]=0,this._s[4]=-1,this._s[8]=-1,this._s[9]=0,this._s[11]=0,this._foot[0]=ha,this._restyle(),this}pinZ(e,t=ha){return this._s[11]=e|0,this._foot[0]=e>0?t:ha,this._restyle(),this}style(e){if(!e)throw Error(`batch.style: needs a style; resetStyle() puts the plain one back`);let t=e._m;if(t!==void 0){let n=e;return t&1&&(this._s[0]=n._zb),t&2&&(this._s[7]=n._occ),t&4&&(this._s[2]=n._emis),t&8&&(this._s[3]=n._shade),t&128&&(this._s[3]=3,this._s[12]=n._n),t&16&&(this._s[4]=n._outline),t&32&&(this._s[8]=n._egi),t&64&&(this._s[9]=n._mat),this._restyle(),this}let n=e,r=this._s;uo(n);let i=n.occ,a=n.shade,o=n.outline,s=n.emisGI;if(`z`in n){let e=Y(n);e>=0&&(r[0]=e)}if(i!==void 0&&(r[7]=no(i)),`emis`in n){let e=ro(n);e>=0&&(r[2]=e)}if(a!==void 0&&(r[3]=a===`round`?1:a===`bevel`?2:0),(`nx`in n&&n.nx!==void 0||`ny`in n&&n.ny!==void 0)&&(r[3]=3,r[12]=so(n.nx)|so(n.ny)<<8),o!==void 0&&(r[4]=o===null||o===!1||o<0?-1:o),s!==void 0)r[8]=s===null||s===!1||s<0?-1:s>255?255:s|0;else{let e=n.noGI;e!==void 0&&(r[8]=e?0:-1)}let c=n.mat;return c!==void 0&&(r[9]=on(c)),this._restyle(),this}styleZ(e,t){return this.style(e),this._s[0]=t|0,this._restyle(),this}_restyle(){this._s[1]=this._s[8]>=0?ao(this._s[8]):this._s[7],this._s[5]=((this._s[11]||this._s[0])|this._s[2]<<8|this._s[3]<<20|(this._s[4]>=0?4194304:0))>>>0,this._s[10]=this._s[9]<<24|(this._s[3]===3?this._s[12]:0),this._s[6]=this._s[4]>=0?to(this._s[4],this._s[9]>0?this._s[9]:255):this._s[10]}_next(){this.count===this._cap&&this._grow(),(this._s[8]<0?this._s[2]!==0:this._s[8]>0)&&(this.hasEmissive=!0);let e=this._s[9];e>0&&(this.mats[e>>5]|=1<<(e&31));let t=this._foot[0],n=this.count*12;return this._rows[this.count++]=t,t>ha&&(this._stands=!0),n}_grow(){let e=this._cap*2,t=new ArrayBuffer(e*48);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e;let n=new Float32Array(e);n.set(this._rows),this._rows=n}hash(){let e=this._u,t=this.count*12,n=0x811c9dc5^this.count,r=0;for(let i=0;i<t;i++){let t=e[i];n=Math.imul(n^t,16777619),r=r+Math.imul(t^i,0x9e3779b1)|0}if(this._stands)for(let e=0;e<this.count;e++)n=Math.imul(n^(this._rows[e]|0),16777619);return(n^r>>>7^Math.imul(r,0x85ebca6b))&0x3fffffff}lightHash(e,t,n){let r=this._u,i=this.count,a=this._box,{data:o,cols:s}=e,c=625341585,l=0;for(let u=0,d=0;u<i;u++,d+=12)if(!pi(r[d+8]>>>24,r[d+9]>>>8&255)&&(l++===0&&(this._loud.length===o.length?this._loud.fill(0):this._loud=new Uint8Array(o.length)),this._cover(d,t,n,e))){for(let e=a[1]>>4;e<=a[3]-1>>4;e++)for(let t=a[0]>>4;t<=a[2]-1>>4;t++)this._loud[e*s+t]=1;for(let e=d;e<d+12;e++)c=Math.imul(c^r[e],0x5bd1e995),c^=c>>>15;this._stands&&(c=Math.imul(c^(this._rows[u]|0),0x5bd1e995))}if(l===i)return c&0x3fffffff;let u=0;for(let d=0,f=0;d<i;d++,f+=12){if(!pi(r[f+8]>>>24,r[f+9]>>>8&255)){u++;continue}if(!this._cover(f,t,n,e))continue;let i=!1,p=!1;for(let e=a[1]>>4;e<=a[3]-1>>4&&!p;e++)for(let t=a[0]>>4;t<=a[2]-1>>4;t++){if(l>0&&this._loud[e*s+t]!==0){p=!0;break}o[e*s+t]!==0&&(i=!0)}if(p||i&&e.covers(a[0],a[1],a[2],a[3])){c=Math.imul(c^u,0x5bd1e995);for(let e=f;e<f+12;e++)c=Math.imul(c^r[e],0x5bd1e995),c^=c>>>15;this._stands&&(c=Math.imul(c^(this._rows[d]|0),0x5bd1e995))}}return c&0x3fffffff}_cover(e,t,n,r){let i=this._f,a=this._u[e+9]>>>16&15,o=this._box,s=i[e],c=i[e+1],l=i[e+2],u=i[e+3],d=s,f=c,p=s,m=c,h=1.5,g=1.5;if(a===0)p=l,m=u,h=g=-.5,--d,--f;else if(a===1||a===5){let t=Math.abs(i[e+4]),n=Math.abs(i[e+5]),r=l+1.5,a=u+1.5;h=t*r+n*a,g=n*r+t*a}else a===4?h=g=l+1.5:(d=Math.min(s,l),f=Math.min(c,u),p=Math.max(s,l),m=Math.max(c,u),a===2||a===3?h=g=1.42*((a===2?.5:Math.max(i[e+4],i[e+5]))+1.5):(d=Math.min(d,i[e+4],i[e+6]),f=Math.min(f,i[e+5],i[e+7]),p=Math.max(p,i[e+4],i[e+6]),m=Math.max(m,i[e+5],i[e+7])));return d-=h,f-=g,p+=h,m+=g,o[0]=Math.max(0,Math.ceil(d)-t),o[1]=Math.max(0,Math.ceil(f)-n),o[2]=Math.min(r.cols*16,Math.ceil(p)-t),o[3]=Math.min(r.rows*16,Math.ceil(m)-n),o[0]<o[2]&&o[1]<o[3]}loudIn(e,t,n,r,i){let a=this._u,o=this._box;for(let s=0,c=0;s<this.count;s++,c+=12)if(!pi(a[c+8]>>>24,a[c+9]>>>8&255)&&this._cover(c,n,r,i)){for(let n=0;n<t*4;n+=4)if(o[0]<e[n+2]&&o[2]>e[n]&&o[1]<e[n+3]&&o[3]>e[n+1])return!0}return!1}clear(){return this.count=0,this.hasEmissive=!1,this.hasMarks=!1,this._stands=!1,this.mats[0]=this.mats[1]=0,this}rect(e,t,n,r,i,a=0){if(n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r),n===0||r===0)return this;let o=this._next(),s=this._f,c=this._u;return a===0?(s[o]=e,s[o+1]=t,s[o+2]=e+n,s[o+3]=t+r,s[o+4]=0,s[o+5]=0,s[o+6]=0,s[o+7]=0,c[o+9]=this._s[5]>>>0):(s[o]=e+n*.5,s[o+1]=t+r*.5,s[o+2]=n*.5,s[o+3]=r*.5,s[o+4]=Math.cos(a),s[o+5]=Math.sin(a),s[o+6]=0,s[o+7]=0,c[o+9]=(this._s[5]|65536)>>>0),c[o+8]=to(i,this._s[1]),c[o+10]=this._s[6],s[o+11]=(n<r?n:r)*.5,this}pixel(e,t,n){let r=this._next(),i=this._f,a=this._u;return e=Math.floor(e),t=Math.floor(t),i[r]=e,i[r+1]=t,i[r+2]=e+1,i[r+3]=t+1,i[r+4]=0,i[r+5]=0,i[r+6]=0,i[r+7]=0,a[r+8]=to(n,this._s[1]),a[r+9]=(this._s[5]&-4194305)>>>0,a[r+10]=this._s[10],i[r+11]=.5,this}rectAt(e,t,n,r,i,a,o){let s=this.count;if(this.rect(e,t,n,r,i).count===s)return this;let c=s*12;return this._f[c+6]=a,this._f[c+7]=o,this._u[c+9]=(this._u[c+9]|0x40000000)>>>0,this.hasMarks=!0,this}facet(e,t,n,r,i,a){let o=this.count;if(this.rect(e,t,n,r,i).count===o)return this;let s=o*12;return this._f[s+4]=((a&255)-128)/127,this._f[s+5]=((a>>8)-128)/127,this}line(e,t,n,r,i,a){if(!(i>=0&&i<=4096))throw RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${i} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return i>=1.5?this.capsule(e,t,n,r,i*.5,i*.5,a):(this._thin(e,t,n,r,to(a,this._s[1]),this._s[5]),this)}_thin(e,t,n,r,i,a){let o=n-e,s=r-t,c=0;if(Math.abs(o)>=Math.abs(s)?o<0:s<0){let i=e;e=n,n=i,i=t,t=r,r=i,c=_a}let l=this._next(),u=this._f,d=this._u;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=r,u[l+4]=0,u[l+5]=0,u[l+6]=0,u[l+7]=0,d[l+8]=i,d[l+9]=(a&-0xc00001|2<<16|c)>>>0,d[l+10]=this._s[10],u[l+11]=.5}capsule(e,t,n,r,i,a,o){return this._capsule(e,t,n,r,i,a,to(o,this._s[1]),this._s[5],this._s[6],0,!0),this}_capsule(e,t,n,r,i,a,o,s,c,l,u){i<0&&(i=0),a<0&&(a=0);let d=i>a?i:a;if(d<eo){u&&this._thin(e,t,n,r,o,(s|l)>>>0);return}let f=n-e,p=r-t,m=i-a;if(f*f+p*p<=m*m+1e-6){i>=a?this._circle(e,t,i,o,s,c):this._circle(n,r,a,o,s,c);return}let h=this._next(),g=this._f,_=this._u;g[h]=e,g[h+1]=t,g[h+2]=n,g[h+3]=r,g[h+4]=i,g[h+5]=a,g[h+6]=0,g[h+7]=0,_[h+8]=o,_[h+9]=(s|3<<16|l|(u&&(i<eo||a<eo)?ga:0))>>>0,_[h+10]=c,g[h+11]=d}circle(e,t,n,r){return n<eo?this.pixel(e,t,r):(this._circle(e,t,n,to(r,this._s[1]),this._s[5],this._s[6]),this)}_circle(e,t,n,r,i,a){let o=this._next(),s=this._f,c=this._u;this.hasMarks=!0,s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=0,s[o+4]=0,s[o+5]=0,s[o+6]=0,s[o+7]=0,c[o+8]=r,c[o+9]=(i|4<<16)>>>0,c[o+10]=a,s[o+11]=n}ellipse(e,t,n,r,i,a){n<.5&&(n=.5),r<.5&&(r=.5);let o=this._next(),s=this._f,c=this._u;return this.hasMarks=!0,s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=r,s[o+4]=i?Math.cos(i):1,s[o+5]=i?Math.sin(i):0,s[o+6]=0,s[o+7]=0,c[o+8]=to(a,this._s[1]),c[o+9]=(this._s[5]|5<<16)>>>0,c[o+10]=this._s[6],s[o+11]=n<r?n:r,this}tri(e,t,n,r,i,a,o){let s=(n-e)*(a-t)-(i-e)*(r-t);if(s===0)return this;let c=n-e,l=r-t,u=i-n,d=a-r,f=e-i,p=t-a,m=Math.sqrt(c*c+l*l)+Math.sqrt(u*u+d*d)+Math.sqrt(f*f+p*p),h=to(o,this._s[1]);return io[1]=Math.abs(s)/m,s>0?this._poly3(e,t,n,r,i,a,h,7):this._poly3(e,t,i,a,n,r,h,7),this}quad(e,t,n,r,i,a,o,s,c){let l=e*r-n*t+(n*a-i*r)+(i*s-o*a)+(o*t-e*s);if(l===0)return this;let u=n-e,d=r-t,f=i-n,p=a-r,m=o-i,h=s-a,g=e-o,_=t-s,v=Math.sqrt(u*u+d*d)+Math.sqrt(f*f+p*p)+Math.sqrt(m*m+h*h)+Math.sqrt(g*g+_*_),y=to(c,this._s[1]);return io[1]=Math.abs(l)/v,l>0?this._poly4(e,t,n,r,i,a,o,s,y,15):this._poly4(e,t,o,s,i,a,n,r,y,15),this}_poly3(e,t,n,r,i,a,o,s){let c=this._next(),l=this._f,u=this._u;l[c]=e,l[c+1]=t,l[c+2]=n,l[c+3]=r,l[c+4]=i,l[c+5]=a,l[c+6]=i,l[c+7]=a,u[c+8]=o,u[c+9]=(this._s[5]|7<<16|s<<24)>>>0,u[c+10]=this._s[6],l[c+11]=io[1]}_poly4(e,t,n,r,i,a,o,s,c,l){let u=this._next(),d=this._f,f=this._u;d[u]=e,d[u+1]=t,d[u+2]=n,d[u+3]=r,d[u+4]=i,d[u+5]=a,d[u+6]=o,d[u+7]=s,f[u+8]=c,f[u+9]=(this._s[5]|6<<16|l<<24)>>>0,f[u+10]=this._s[6],d[u+11]=io[1]}_load(e){let t=e.length;if(t===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<t&&(this._scratch=new Float32Array(t*2)),this._scratch.set(e),t>>1;let n=e[0];if(typeof n==`number`)return this._scratch.length<t&&(this._scratch=new Float32Array(t*2)),this._scratch.set(e),t>>1;let r=t;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let i=this._scratch;if(n.length!==void 0)for(let t=0;t<r;t++){let n=e[t];i[t*2]=n[0],i[t*2+1]=n[1]}else for(let t=0;t<r;t++){let n=e[t];i[t*2]=n.x,i[t*2+1]=n.y}return r}poly(e,t){let n=this._load(e);if(n<3)return this;let r=this._scratch,i=0,a=0;for(let e=0,t=n-1;e<n;t=e++){i+=r[t*2]*r[e*2+1]-r[e*2]*r[t*2+1];let n=r[e*2]-r[t*2],o=r[e*2+1]-r[t*2+1];a+=Math.sqrt(n*n+o*o)}if(i===0)return this;let o=to(t,this._s[1]),s=Math.abs(i)/a;if(i<0)for(let e=0,t=n-1;e<t;e++,t--){let n=r[e*2];r[e*2]=r[t*2],r[t*2]=n,n=r[e*2+1],r[e*2+1]=r[t*2+1],r[t*2+1]=n}let c=this._s[5],l=this._s[6],u=1;for(;u+2<n;){let e=6|u===1|(u+2===n-1?8:0),t=u*2,i=this._next(),a=this._f,d=this._u;a[i]=r[0],a[i+1]=r[1],a[i+2]=r[t],a[i+3]=r[t+1],a[i+4]=r[t+2],a[i+5]=r[t+3],a[i+6]=r[t+4],a[i+7]=r[t+5],d[i+8]=o,d[i+9]=(c|6<<16|e<<24)>>>0,d[i+10]=l,a[i+11]=s,u+=2}if(u+1<n){let e=u*2,t=this._next(),n=this._f,i=this._u;n[t]=r[0],n[t+1]=r[1],n[t+2]=r[e],n[t+3]=r[e+1],n[t+4]=r[e+2],n[t+5]=r[e+3],n[t+6]=r[e+2],n[t+7]=r[e+3],i[t+8]=o,i[t+9]=(c|7<<16|(6|u===1)<<24)>>>0,i[t+10]=l,n[t+11]=s}return this}strip(e,t,n){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let i=this._scratch,a=this._sx,o=this._sy;for(let e=0;e<r;e++)a[e]=i[e*2],o[e]=i[e*2+1];if(typeof t==`number`)return this.polyline(a,o,r,t,n);let s=typeof t==`function`?r:t.length;this._sw.length<(s>r?s:r)&&(this._sw=new Float64Array((s>r?s:r)*2));let c=this._sw;if(typeof t==`function`){let e=1/(r-1);c[0]=t(0);for(let n=1;n<r;n++)c[n]=t(n*e)}else c.set(t);return this.polyline(a,o,r,c,n)}polyline(e,t,n,r,i,a=0){if(n<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(t)){let n=e.length>t.length?e.length:t.length;this._sx.length<n&&(this._sx=new Float32Array(n*2),this._sy=new Float32Array(n*2)),this._sx.set(e),this._sy.set(t),e=this._sx,t=this._sy}if(typeof r!=`number`&&!ArrayBuffer.isView(r)){let e=r.length;this._sw.length<e&&(this._sw=new Float64Array(e*2)),this._sw.set(r),r=this._sw}let o=to(i,this._s[1]),s=(this._s[5]&-4194305)>>>0,c=n>2?268435456:0,l=typeof r==`number`?null:r;return io[0]=typeof r==`number`?r:0,this._s[4]>=0?(this._chainXY(e,t,n,a,l,to(this._s[4],this._s[1]),(s&-65281)>>>0,c,0,!0),this._chainXY(e,t,n,a,l,o,s,c,1,!1)):this._chainXY(e,t,n,a,l,o,s,c,0,!0),this}_chainXY(e,t,n,r,i,a,o,s,c,l){let u=((o|s)&-0xc00001)>>>0,d=io[0]*.5-c,f=Math.max(0,i===null?d:i[r]*.5-c);for(let p=0;p+1<n;p++){let n=r+p,m=Math.max(0,i===null?d:i[n+1]*.5-c),h=e[n],g=t[n],_=e[n+1],v=t[n+1],y=f>m?f:m,b=_-h,x=v-g,S=f-m;if(y<eo){if(l){let e=0;if(Math.abs(b)>=Math.abs(x)?b<0:x<0){let t=h;h=_,_=t,t=g,g=v,v=t,e=_a}let t=this._next(),n=this._f,r=this._u;n[t]=h,n[t+1]=g,n[t+2]=_,n[t+3]=v,n[t+4]=0,n[t+5]=0,n[t+6]=0,n[t+7]=0,r[t+8]=a,r[t+9]=(u|2<<16|e)>>>0,r[t+10]=this._s[10],n[t+11]=.5}}else if(b*b+x*x<=S*S+1e-6){let e=this._next(),t=this._f,n=this._u;this.hasMarks=!0,t[e]=f>=m?h:_,t[e+1]=f>=m?g:v,t[e+2]=y,t[e+3]=0,t[e+4]=0,t[e+5]=0,t[e+6]=0,t[e+7]=0,n[e+8]=a,n[e+9]=(o|4<<16)>>>0,n[e+10]=this._s[10],t[e+11]=y}else{let e=this._next(),t=this._f,n=this._u;t[e]=h,t[e+1]=g,t[e+2]=_,t[e+3]=v,t[e+4]=f,t[e+5]=m,t[e+6]=0,t[e+7]=0,n[e+8]=a,n[e+9]=(o|3<<16|s|(l&&(f<eo||m<eo)?ga:0))>>>0,n[e+10]=this._s[10],t[e+11]=y}f=m}}lines(e,t,n=-1,r=0){if(!ArrayBuffer.isView(e)){let t=e.length;this._lb.length<t&&(this._lb=new Float64Array(t*2)),this._lb.set(e),e=this._lb}if(!(t>0))return this;t=Math.ceil(t);let i=this._s[1],a=this._s[5],o=this._s[6],s=this._s[10],c=(a&-0xc00001)>>>0,l=n>=0,u=l?to(n|0,i):0;for(;this.count+t>this._cap;)this._grow();let d=this._f,f=this._u,p=this._foot[0];(this._s[8]<0?this._s[2]!==0:this._s[8]>0)&&(this.hasEmissive=!0),p>ha&&(this._stands=!0),this._s[9]>0&&(this.mats[this._s[9]>>5]|=1<<(this._s[9]&31)),this._rows.fill(p,this.count,this.count+t);for(let n=0,p=this.count*12;n<t;n++,p+=12){let t=(r+n)*6,m=e[t],h=e[t+1],g=e[t+2],_=e[t+3],v=e[t+4]*.5,y=l?u:to(e[t+5]|0,i),b=g-m,x=_-h;if(v<eo){let e=0;if(Math.abs(b)>=Math.abs(x)?b<0:x<0){let t=m;m=g,g=t,t=h,h=_,_=t,e=_a}d[p]=m,d[p+1]=h,d[p+2]=g,d[p+3]=_,d[p+4]=0,d[p+5]=0,d[p+6]=0,d[p+7]=0,f[p+8]=y,f[p+9]=(c|2<<16|e)>>>0,f[p+10]=s,d[p+11]=.5}else b*b+x*x<=1e-6?(this.hasMarks=!0,d[p]=m,d[p+1]=h,d[p+2]=v,d[p+3]=0,d[p+4]=0,d[p+5]=0,d[p+6]=0,d[p+7]=0,f[p+8]=y,f[p+9]=(a|4<<16)>>>0,f[p+10]=o,d[p+11]=v):(d[p]=m,d[p+1]=h,d[p+2]=g,d[p+3]=_,d[p+4]=v,d[p+5]=v,d[p+6]=0,d[p+7]=0,f[p+8]=y,f[p+9]=(a|3<<16)>>>0,f[p+10]=o,d[p+11]=v)}return this.count+=t,this}init(e){this._gl=e,this._prog=lr(e,fa,pa,`batch`),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),this._rbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._rbo),e.vertexAttribPointer(6,1,e.FLOAT,!1,4,0),e.vertexAttribDivisor(6,1),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let t=(t,n,r,i,a,o=!1)=>{e.enableVertexAttribArray(t),o?e.vertexAttribIPointer(t,n,r,48,a):e.vertexAttribPointer(t,n,r,i,48,a),e.vertexAttribDivisor(t,1)};t(0,4,e.FLOAT,!1,0),t(1,4,e.FLOAT,!1,16),t(2,4,e.UNSIGNED_BYTE,!0,32),t(3,4,e.UNSIGNED_BYTE,!1,36,!0),t(4,4,e.UNSIGNED_BYTE,!0,40),t(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,t,n,r){let i=this._gl,a=this.count;return this.lastCount=a,!i||!this._prog||a===0?0:(i.bindVertexArray(this._vao),i.bindBuffer(i.ARRAY_BUFFER,this._vbo),i.bufferData(i.ARRAY_BUFFER,this._cap*48,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._u,0,a*12),this._stands?(i.bindBuffer(i.ARRAY_BUFFER,this._rbo),i.bufferData(i.ARRAY_BUFFER,this._cap*4,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._rows,0,a),i.enableVertexAttribArray(6)):(i.disableVertexAttribArray(6),i.vertexAttrib1f(6,ha)),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,t),i.uniform2f(this._prog.loc.u_bufSize,n,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,a),i.bindVertexArray(null),this._uploaded=a,a)}redraw(e,t,n,r){let i=this._gl,a=this._uploaded<this.count?this._uploaded:this.count;return!i||!this._prog||a===0?0:(i.bindVertexArray(this._vao),this._stands||i.vertexAttrib1f(6,ha),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,t),i.uniform2f(this._prog.loc.u_bufSize,n,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,a),i.bindVertexArray(null),a)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._rbo&&e.deleteBuffer(this._rbo),this._prog=null,this._vao=null,this._vbo=null,this._rbo=null,this._gl=null)}};const _o=`${hi}
${_i}
${na}
${ia}
${oa}
${la}
uniform sampler2D u_hdr;
uniform sampler2D u_bloom;
uniform sampler2D u_aux;
uniform sampler2D u_albedo;  // material colour (sRGB) for the landed share of the bloom
uniform vec4 u_land;         // x = landed share of the bloom on surfaces, y = gain on albedo, z = cap (× plain add)
uniform sampler3D u_lutA;
uniform sampler3D u_lutB;
uniform sampler2D u_palA;
uniform sampler2D u_palB;
uniform vec2 u_invBuf;
uniform vec4 u_grade[2];     // [0] exposure, contrast, saturation, dither · [1] env.dof: focus z, range, strength (0 = off), 1 / range
uniform vec3 u_tint;
#ifdef HDR8
uniform float u_skyGain;     // the light of the sky (env.sky.gain, less the darkness behind the play plane)
#endif
uniform vec4 u_opts;         // shoulder, palette mix, snap (0/1/2 = off / A / A+B), bloom gain
uniform vec4 u_post;         // bloom quantum (0 = smooth), dither behind the play plane, framing band z (0 = none), hdr.a flags point light (0/1)
uniform ivec2 u_clsAnchor[MAX_CLS];
uniform int u_lensN;         // lenses this frame (passes/fx.js FxBatch.lenses, three vec4 each)
uniform vec4 u_lens[24];
uniform sampler2D u_mat;     // gMat: r = material id    (these three are read only while a material cycles)
uniform sampler2D u_matTab;  // the material table; row 1 g = cycle
uniform sampler2D u_cycle;   // palette entry → the entry it shows now, one row per cycle
uniform int u_cycles;
uniform vec4 u_screen;       // env.screen: vignette (0 = off), its levels, colour split px (0 = off), where the split begins
uniform vec4 u_window;       // what the screen shows of the view (the punch-in): centre px, 1 / half size
uniform vec4 u_vig;          // the vignette: centre in view px, 1 / its radius along x and y
uniform vec4 u_vigCol;       // the colour it gives the px to: linear rgb, 1 when it is not black
uniform vec4 u_flash;        // r.flash 'camera': sRGB colour × its share, share of the picture that stays (1 = no flash)
out vec4 o;

// LENS. s = the way what lies here has moved; the px then shows what lies at P − s. Shifts of overlapping lenses add up.
bool lensNear(ivec2 p, float z) { float zb = floor(texelFetch(u_aux, p, 0).r * 255.0 + 0.5); return zb > 0.5 && zb < z - 0.5; }
ivec2 lensSrc(ivec2 P) {
  const float TAU = 6.2831853;
  ivec2 hi = textureSize(u_aux, 0) - 1;
  vec2 sum = vec2(0.0);
  float zr = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= u_lensN) break;
    vec4 A = u_lens[i * 3], B = u_lens[i * 3 + 1], C = u_lens[i * 3 + 2];
    vec2 q = vec2(P) - A.xy, s = vec2(0.0);
    if (B.x > 3.5) {                                      // heat: rows slip sideways, columns stand higher or lower; its pattern climbs
      vec2 h = A.zw - abs(q);
      float m = min(h.x, h.y);
      if (m < 0.0) continue;
      float f = B.w > 0.0 ? min(m / (B.w * min(A.z, A.w)), 1.0) : 1.0, g = C.w * 0.618 + 0.35 * sin(TAU * q.x / (C.z * 4.3) + C.w);
      s.x = B.y * f * (0.7 * sin(TAU * (q.y / (C.z * 0.34) + B.z + g)) + 0.3 * sin(TAU * (q.y / (C.z * 0.13) + 2.0 * B.z + 1.7 * g)));
      s.y = fract(B.x) * 32.0 * f * (0.65 * sin(TAU * (q.x / C.z - B.z + C.w * 0.377)) + 0.35 * sin(TAU * (q.x / (C.z * 0.43) + 2.0 * B.z + g)));
    } else if (B.x < 0.5) {                               // ring: pushed out, most in the middle of the band
      float d = length(vec2(q.x, q.y / C.z)), t = (d - A.z) / max(0.5 * A.w, 0.5);    // C.z: height / width of the ring
      if (d < 0.5 || abs(t) >= 1.0) continue;
      s = q / d * B.y * (0.5 + 0.5 * cos(0.5 * TAU * t));
    } else if (B.x < 1.5 || B.x > 2.5) {                  // disc: grown about its centre · swirl: turned about it
      vec2 u = q / A.zw;
      float d = length(u);
      if (d >= 1.0) continue;
      float f = B.w > 0.0 ? min((1.0 - d) / B.w, 1.0) : 1.0;
      f = f * f * (3.0 - 2.0 * f);
      if (B.x < 1.5) s = u * B.y * f;
      else {
        float g = B.y * f * (1.0 + 0.25 * sin(TAU * (B.z - d))), cs = cos(g), sn = sin(g);
        s = (u - vec2(cs * u.x + sn * u.y, cs * u.y - sn * u.x)) * A.zw;
      }
    } else {                                              // wave: columns up and down
      vec2 h = A.zw - abs(q);
      float m = min(h.x, h.y);
      if (m < 0.0) continue;
      float f = B.w > 0.0 ? min(m / (B.w * min(A.z, A.w)), 1.0) : 1.0, x = float(P.x) + C.y;
      s.y = B.y * f * (0.65 * sin(TAU * (fract(x / C.z) - B.z + C.w * 0.618)) + 0.35 * sin(TAU * (fract(x / (C.z * 0.43)) + 2.0 * B.z + C.w * 0.377)));
    }
    s = floor(s + 0.5);
    if (s == vec2(0.0)) continue;
    if (C.x > 0.5) {
      if (lensNear(P, C.x) || lensNear(clamp(P - ivec2(s), ivec2(0), hi), C.x)) continue;
      zr = max(zr, C.x);
    }
    sum += s;
  }
  ivec2 src = clamp(P - ivec2(sum), ivec2(0), hi);
  return zr > 0.5 && lensNear(src, zr) ? P : src;
}

// the vignette's level at the px P of the screen, d radii from its centre: 0 .. 1 in whole steps with a dithered seam
float vignette(ivec2 P, float d) {
  float n = u_screen.y, t = smoothstep(0.5, 1.35, d);
  return clamp(floor(t * n + 0.5 + (bayer4(P) - 0.5) * 0.5), 0.0, n) / n;
}

#ifdef RAMPS
uniform sampler2D u_tag;     // the fx pass's ramp tag: R = ramp id + 64 behind the play plane, G = anchor x | y << 2 | class nibble << 4
uniform sampler2D u_ramps;   // palette.js RampSet.texels: row = ramp id, texel 0 = steps, texel k = sRGB + Oklab L of step k
${ra}
vec3 rampSnap(sampler2D tab, int id, float L, float thr, float width) {
  int n = int(texelFetch(tab, ivec2(0, id), 0).r + 0.5);
  vec4 lo = texelFetch(tab, ivec2(1, id), 0), hi = lo;
  for (int k = 2; k <= 16; k++) {                 // the last step no lighter than L, and the next one
    if (k > n) break;
    hi = texelFetch(tab, ivec2(k, id), 0);
    if (hi.a > L) break;
    lo = hi;
  }
  float u = hi.a > lo.a ? clamp((L - lo.a) / (hi.a - lo.a), 0.0, 1.0) : 0.0;
  float t = min(u, 1.0 - u);                              // 0 .. 0.5 from the nearer step, as in snap()
  float p = width > 0.0 ? max(0.0, 0.5 - (0.5 - t) / width) : 0.0;
  bool up = (u > 0.5) != (p > thr);
  return up ? hi.rgb : lo.rgb;
}
#endif
#ifdef SURF
uniform sampler2D u_held;    // gfx/material.js MATERIAL_RAMPS: column = material id; rgb = its ramps (0 = none)
uniform sampler2D u_own;     // those ramps, laid out as u_ramps is
uniform int u_tagged;        // 1 = the fx pass wrote u_tag this frame, 0 = it did not, -1 = the picture before any snap is asked for
#endif

// env.dof: how far out of focus a px of depth byte zb is, 0 … 1 (0 behind the play plane, on sky and empty px).
float dofW(float zb) {
  if (zb < 0.5 || zb > Z_BEHIND * 255.0) return 0.0;
  return clamp((abs(zb / 255.0 - u_grade[1].x) - u_grade[1].y) * u_grade[1].w, 0.0, 1.0);
}

// light → sRGB before the snap: exposure and tint, less what the vignette takes, the shoulder sh (1: none), contrast, saturation. top: the
// lightest it may get, over 1 where only its lightness is asked for
vec3 graded(vec3 c, float keep, float sh, float top) {
  c = max(c * u_grade[0].x * u_tint, vec3(0.0));
  if (keep < 1.0) c *= keep;
  if (sh < 0.999) c = mix(c, sh + (1.0 - sh) * (1.0 - exp(-(c - sh) / (1.0 - sh))), step(vec3(sh), c));
  vec3 s = linearToSrgb(min(c, vec3(top)));
  s = (s - 0.5) * u_grade[0].y + 0.5;
  s = mix(vec3(luma(s)), s, u_grade[0].z);
  return clamp(s, 0.0, top);
}

void main() {
  ivec2 P = ivec2(gl_FragCoord.xy), px = u_lensN > 0 ? lensSrc(P) : P;   // px: where this px takes the picture from
  vec2 uv = (vec2(px) + 0.5) * u_invBuf;
  float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
  bool frame = u_post.z > 0.0 && zb > 0.5 && zb < u_post.z * 255.0;
  vec3 bloom = textureLod(u_bloom, uv, 0.0).rgb * u_opts.w;
  ivec2 split = ivec2(0);
  if (u_screen.z > 0.0) {
    float away = length((vec2(P) - 0.5 - u_window.xy) * u_window.zw);   // 1 at the middle of the screen's sides, 1.41 in its corners
    split.x = int(ceil(u_screen.z * clamp((away * 0.70710678 - u_screen.w) / (1.0 - u_screen.w), 0.0, 1.0)));
    if (split.x > 0) {
      vec2 k = vec2(split) * u_invBuf;
      bloom.r = textureLod(u_bloom, uv + k, 0.0).r * u_opts.w;
      bloom.b = textureLod(u_bloom, uv - k, 0.0).b * u_opts.w;
    }
  }
  if (u_post.x > 0.0) {                                   // two flat levels: ≥ ½ quant → quant, ≥ 1½ quant → 2 quant
    float bl = max(max(bloom.r, bloom.g), bloom.b);
    bloom *= bl > 1e-5 ? min(floor(bl / u_post.x + 0.5), 2.0) * u_post.x / bl : 0.0;
  }
  vec4 hdr = texelFetch(u_hdr, px, 0);                    // a = 1: lit by a point light (composite) → no dither
  hdr.a = flagIn(hdr.a);
#ifdef SURF
  int own = 0;                                            // the ramp it keeps to
  if (hdr.a > 3.5) {
    int b = int(hdr.a - 3.5);                             // composite.glsl.js: 1 = lit by a lamp, + 2 · which of its ramps
    hdr.a = float(b & 1);
    if (u_tagged >= 0) own = int(texelFetch(u_held, ivec2(int(texelFetch(u_mat, px, 0).r * 255.0 + 0.5), 0), 0)[b >> 1] * 255.0 + 0.5);
  }
#endif
  bool glows = false;                                     // an unlit SKY px in the glow of something: its tone + what the glow adds to a plain sky
#ifdef HDR8
  if (u_post.w > 0.5 && hdr.a > 1.5) {                    // its colour with the grade undone (composite.glsl.js unlitTone) may be over 1, where 8 bits end: taken from its paint again
    vec3 t = texelFetch(u_albedo, px, 0).rgb;
    if (zb > 254.5 && u_skyGain != 1.0) t = linearToSrgb(min(srgbToLinear(t) * u_skyGain, vec3(1.0)));
    vec3 u = srgbToLinear(clamp((t - 0.5) / max(u_grade[0].y, 1.0e-3) + 0.5, 0.0, 1.0)) / (max(u_grade[0].x, 1.0e-3) * max(u_tint, vec3(1.0e-3)));
    // (as it was stored: it is that colour; else haze or an fx mark lies over it)
    hdr.rgb = mix(hdr.rgb * max(u, vec3(1.0)), u, step(abs(hdr.rgb - min(u, vec3(1.0))), vec3(1.01 / 255.0)));
  }
#endif
  if (u_post.w > 0.5 && hdr.a > 1.5) {                    // a = 2: an UNLIT material px (fixed tone): no bloom, no dither
    glows = zb > 254.5 && max(max(bloom.r, bloom.g), bloom.b) > 0.0;
    if (glows) hdr.a = 0.0; else frame = true;
  }
  if (u_grade[1].z > 0.0) {                               // env.dof (see the header)
    float w = dofW(zb);
    if (w > 0.0) {
      int c0 = scrollClass(zb);
      ivec2 hi = textureSize(u_hdr, 0) - 1;
      vec3 sum = hdr.rgb;
      float n = 1.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        if (i == 0 && j == 0) continue;
        ivec2 q = clamp(px + ivec2(i, j), ivec2(0), hi);
        float qz = floor(texelFetch(u_aux, q, 0).r * 255.0 + 0.5);
        if (dofW(qz) <= 0.0 || scrollClass(qz) != c0) continue;
        sum += texelFetch(u_hdr, q, 0).rgb; n += 1.0;
      }
      hdr.rgb = mix(hdr.rgb, sum / n, w * u_grade[1].z);
    }
  }
  if (split.x > 0) {                                      // env.screen.chroma: red from the right, blue from the left
    ivec2 hi = textureSize(u_hdr, 0) - 1;
    hdr.r = texelFetch(u_hdr, min(px + split, hi), 0).r;
    hdr.b = texelFetch(u_hdr, max(px - split, ivec2(0)), 0).b;
  }
  if (u_land.x > 0.0 && zb > 0.5 && zb < 254.5) {
    vec4 ax = texelFetch(u_aux, px, 0);
    if (ax.g < 0.002) {                                   // a lit surface (not an emitter): the glow lands on its material
      vec3 alb = srgbToLinear(texelFetch(u_albedo, px, 0).rgb);
      bloom = mix(bloom, min(bloom * alb * u_land.y, bloom * u_land.z), u_land.x);
    }
  }
  float taken = 0.0;                                      // env.screen.vignette: the share of the px it has taken
  if (u_screen.x > 0.0) taken = u_screen.x * vignette(P, length((vec2(P) - 0.5 - u_vig.xy) * u_vig.zw));
  float stays = (1.0 - taken * u_vigCol.a) * u_flash.a;   // (a flash or a coloured vignette of half or more takes the px over, as a later mark does)
  bool keeps = false;                                     // it shows a step of its own ramp: by its lightness before the shoulder, so that light 1 shows every step as painted
#ifdef RAMPS
  ivec2 tag = ivec2(texelFetch(u_tag, px, 0).rg * 255.0 + 0.5);
#ifdef SURF
  if (u_tagged < 1) tag = ivec2(0);
  keeps = own > 0 && !frame && (tag.x & 63) == 0 && tag.y != 255 && stays > 0.5;
#endif
#endif
  vec3 s = graded(hdr.rgb + (frame || glows ? vec3(0.0) : bloom), 1.0 - taken, frame || glows || keeps ? 1.0 : u_opts.x, keeps ? 64.0 : 1.0);
  if (glows) s = clamp(s + graded(hdr.rgb + bloom, 1.0 - taken, u_opts.x, 1.0) - graded(hdr.rgb, 1.0 - taken, u_opts.x, 1.0), 0.0, 1.0);
  // (its colour comes in as light after the grade: at a share of 1 the px is that colour, whatever the exposure)
  taken *= u_vigCol.a;
  if (taken > 0.0) s = linearToSrgb(min(srgbToLinear(s) + u_vigCol.rgb * taken, vec3(1.0)));
  if (u_flash.a < 1.0) s = s * u_flash.a + u_flash.rgb;

  int cls = scrollClass(zb);
#ifdef RAMPS
  if ((tag.x & 63) > 0 && stays > 0.5) {
    if ((tag.y & 128) != 0) cls = (tag.y >> 4) & 7;
    s = rampSnap(u_ramps, tag.x & 63, okL(srgbToLinear(s)), bayer4(px + ivec2(tag.y & 3, (tag.y >> 2) & 3)), (tag.x & 64) != 0 ? u_post.y : u_grade[0].w);
  } else
#endif
#ifdef SURF
  if (keeps) {
    s = rampSnap(u_own, own, okL(srgbToLinear(s)), bayer4(px + u_clsAnchor[cls]), u_post.w > 0.5 && hdr.a > 0.5 ? 0.0 : zb > Z_BEHIND * 255.0 ? u_post.y : u_grade[0].w);
  } else
#endif
  if (u_opts.z > 0.5) {
    float thr = bayer4(px + u_clsAnchor[cls]);
    float width = frame || (u_post.w > 0.5 && hdr.a > 0.5) ? 0.0 : zb > Z_BEHIND * 255.0 ? u_post.y : u_grade[0].w;
    int i = lutEntry(u_lutA, s, thr, width);
    if (u_cycles > 0 && stays > 0.5) {     // (what takes a px off its ramp takes it out of its ring)
      int c = int(texelFetch(u_matTab, ivec2(int(texelFetch(u_mat, px, 0).r * 255.0 + 0.5), 1), 0).g * 255.0 + 0.5);
      if (c > 0) i = int(texelFetch(u_cycle, ivec2(i, c - 1), 0).r * 255.0 + 0.5);
    }
    vec3 a = texelFetch(u_palA, ivec2(i, 0), 0).rgb;
    if (u_opts.z > 1.5) a = mix(a, texelFetch(u_palB, ivec2(lutEntry(u_lutB, s, thr, width), 0), 0).rgb, u_opts.y);
    s = a;
  }
  o = vec4(s, float(cls) / 255.0);
}
`,es=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15,ramp:16}),ts=`${hi}
${na}
${la}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_tex;     // the texture being inspected (scene / sun / gi / shafts / linear)
uniform vec2 u_invBuf;
uniform int u_view;
uniform float u_gain;
uniform vec4 u_lview;        // lightStops view: x unused, y = stops black → white, z = log2 of the light shown white
out vec4 o;
vec3 tone(vec3 c) { return linearToSrgb(c / (1.0 + c)); }   // Reinhard, so HDR values stay readable
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec4 t = textureLod(u_tex, uv, 0.0);
  vec3 c;
  if (u_view == 1) c = alb.rgb;
  else if (u_view == 2) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - aux.r);                 // near = white
  else if (u_view == 3) c = t.g > 0.998 ? vec3(128.0 / 255.0, 128.0 / 255.0, 0.5) : vec3(aux.b, aux.a, 0.5);     // flat = grey, and so is a mark lit as one (batch.glsl.js)
  else if (u_view == 4) c = alb.rgb * min(aux.g * 4.0, 1.0) + vec3(aux.g > 0.0 ? 0.0 : 0.02);
  else if (u_view == 5) c = mix(alb.rgb * 0.2, vec3(1.0), alb.a);                               // occluders white
  else if (u_view == 6) c = mix(tone(t.rgb * u_gain), vec3(0.10, 0.16, 0.36), t.a * 0.7);       // occluders blue
  else if (u_view == 7) c = vec3(t.r);                                                          // sun visibility (shadow × cookie)
  else if (u_view == 13) c = vec3(t.g);                                                         // the shadow term alone
  else if (u_view == 14) {
    float id = floor(t.r * 255.0 + 0.5);
    c = zb < 0.5 ? vec3(0.0) : id < 0.5 ? vec3(0.12) : 0.55 + 0.45 * cos(6.2831853 * (id * 0.381966 + vec3(0.0, 0.33, 0.67)));
  }
  else if (u_view == 15) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(t.g > 0.998 ? 1.0 : 1.0 - t.g);
  else if (u_view == 16) {
    int id = int(t.r * 255.0 + 0.5) & 63;
    c = id == 0 ? vec3(0.12) : 0.55 + 0.45 * cos(6.2831853 * (float(id) * 0.381966 + vec3(0.0, 0.33, 0.67)));
  }
  else if (u_view == 8) c = tone(t.rgb * u_gain);
  else if (u_view == 9) c = tone(t.rgb * u_gain);
  else if (u_view == 11) {
    // the light view: light × u_gain (the renderer passes 0.5: light 2 = white); ABOVE white a diagonal hatch whose
    // density is the stop: 1 line in 4 for light 2–4, 2 in 4 for 4–8, 3 in 4 for 8 and more. A pool brighter than 2
    // shows its shape as hatch bands instead of a flat white floor.
    vec3 x = max(t.rgb * u_gain, vec3(0.0));
    c = linearToSrgb(min(x, vec3(1.0)));
    float m = max(max(x.r, x.g), x.b);
    if (m >= 1.0) {
      float k = min(floor(log2(m)), 2.0);
      if (float((px.x + px.y) & 3) <= k) c *= 0.72;
    }
  }
  else if (u_view == 12) {
    // 'lightstops': light in STOPS, never clips. Every doubling is one equal step of grey (u_lview.y stops from black to
    // white, white at light 2^u_lview.z), hue kept: light 1 ≈ 0.67, 2 ≈ 0.78, 4 ≈ 0.89, 8 = white, 1/8 ≈ 0.33.
    vec3 x = max(t.rgb, vec3(0.0));
    float m = max(max(x.r, x.g), x.b);
    float v = clamp((log2(max(luma(x), 1.0e-6)) - u_lview.z) / u_lview.y + 1.0, 0.0, 1.0);
    c = m > 1.0e-6 ? v * linearToSrgb(x / m) : vec3(0.0);     // the hue as the eye reads it (sRGB), value in stops
  }
  else c = linearToSrgb(clamp(t.rgb * u_gain, 0.0, 1.0));
  o = vec4(c, float(scrollClass(zb)) / 255.0);
}
`;Object.freeze([[`palette`,`null`,`registered palette name or a STABLE colour array; null = no snap`,`24–96 colours as hue ramps`],[`paletteB / paletteMix`,`null / 0`,`second palette and cross-fade 0..1`,``],[`cycles [{colors, period, dir, step}]`,`– (none)`,`up to 4 rings of palette colours that turn (what flows, blinks or fills): a px of materialId({ cycle: n }) painted colors[k] shows colors[k − 1] a step later. period = seconds a turn (1; whole turns per env.loop), dir 1 / −1; step = where the ring stands, in place of the clock. Works on the finished colour, moves no light (gfx/material.js)`,`3–8 colours, period 0.5–4`],[`screen {vignette, chroma, scan}`,`– (none)`,`the picture as a camera or a tube shows it, still in palette colours: vignette {amount 0.4, levels 3, color black, x y the middle, radius half the screen} the picture away from a centre goes over to a colour, chroma {px 1, edge 0.6} red and blue apart, scan {dim 0.7} scan lines at a whole scale ≥ 2 and in recorded files (gfx/passes/present.js). Not light: rigid.mjs turns the first two off`,`amount .3–.6, px 1–2, dim .6–.8`],[`grade.exposure`,`1`,`multiplies the lit image before the shoulder`,`0.8–1.2`],[`grade.contrast`,`1`,`contrast about 0.5 (sRGB)`,`0.9–1.1`],[`grade.saturation`,`1`,`0 = grey`,`0.75–1.1`],[`grade.tint`,`[1,1,1]`,`multiplies the image (keep ~neutral: tint shifts every material)`,``],[`grade.shoulder`,`0.6`,`identity below, soft roll-off to 1 above`,`0.5–0.8`],[`grade.dither`,`0.03`,`width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1×. Past 0.06 with a palette set the renderer says so once (ditherNotice)`,`0–0.06`],[`grade.ditherFar`,`0`,`the same behind the play plane [bg]`,`0`],[`grade.bands`,`0`,`> 0: light quantised to that many perceptual bands before shading`,`0`],[`sky.top / sky.bottom`,`[.03,.03,.03] / [.05,.05,.05]`,`sky gradient (unlit; × sky.gain) [bg]`,``],[`sky.gain`,`1`,`sky brightness. The grade squeezes the bright tones of a painted sky like all others (shoulder); painted with mat { unlit: true } or { ramp } it shows them as painted, and this moves them [bg]`,`0.5–1.5`],[`sky.glow {x,y,radius,color}`,`.5, .1, .6, black`,`glow blob (x, y view fractions; radius of the view height) [bg]`,`radius 0.45–0.6`],[`sky.glow {levels,dither,radiusY,ramp}`,`3 when sky.glow is given, else 0; 0.2, = radius, –`,`the glow as 1–4 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)`,`levels 3, dither 0.2`],[`well {x, y?, parallax}`,`–, –, 0.25`,`anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]`,``],[`ambient.near / ambient.far`,`[.3,.3,.3] / [.4,.4,.4]`,`fill at z = FRONT → at the last background band`,`near 0.05–0.3, far 0.1–0.45`],[`ambient.bg1 / bg2 / bg3`,`–`,`a background band's own constant ambient [bg]`,``],[`ambient.ceiling`,`– (silent)`,`true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it — the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not`,`true while lighting a scene`],[`ambient.form`,`0`,`the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 − form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]`,`0.4–0.7 with relief normals`],[`fgLight`,`0.1`,`share of key / GI the framing foreground (z < frameZ) gets`,`0–0.2`],[`sun.enabled`,`true`,`key light on`,``],[`sun.dir`,`[0.35, 0.94]`,`direction the light TRAVELS (x right, y down)`,`mostly down`],[`sun.at {x, y, reach}`,`– (off)`,`the sun stands IN the picture, at view px (x, y): behind the play plane every px takes the key from THERE, so masses left of it are lit on their right side and masses right of it on their left. reach = px at which the key has fallen to half (0: as strong everywhere). The play plane keeps sun.dir, its shadows run along it: point sun.dir from the sun to the middle of the play band. Baked shade must run the same way: paintLobes reads it; castKeyShade, bakeCast and bakeRim take the dir of each mass. Where the scene scrolls, x and y are the view at each px's home camera [bg, rigid]`,`a low sun, a moon, a window`],[`sun.color / sun.intensity`,`white / 1 (0.6 without a sun block)`,`key light`,`intensity 0–1.6`],[`sun.wrap`,`0.6`,`normal wrap of the key (face + wrap·N·L)`,`0.3–0.9; relief 0.9–1`],[`sun.face`,`1`,`share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face × nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face × the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })`,`noon 0.35–0.5; 1 elsewhere`],[`sun.shadowLength / softness / bias / slack / maxDist`,`90 / .5 / .012 / .75 / 48`,`depth-offset shadows (shadowLength and maxDist are px that scale with the frame)`,``],[`sun.casterMin / casterClamp / farFade / shadowStrength`,`.24 / Z.HERO / [WALL+.015, bgStart] / 1`,`who casts; receivers fade before the background`,``],[`sun.cast {dist, floor, floorFar, near, spread, soak, topDist}`,`160, .2, .55, [40,88], .06, [2.5,6], = dist`,`play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 × spread × distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)`,`floor 0.18–0.25, floorFar ~0.55`],[`sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}`,`140, 0 (off), 0, .55, .5, [1,.25], 12, 0`,`dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)`,`contrast ≤ 0.3, speed 0`],[`sun.cookie {kind, aspect, farAspect}`,`'dapple', 1.5, 3`,"kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind × speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed × its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which",`contrast 0.3–0.45, scale 200–300, speed 4–10, far 0.5–0.8`],[`sun.cast {casterDist, self}`,`48, true`,"FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light — the key never shades it with its own body — and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45°, 28 at 60°, 13 at 75°, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra",`casterDist 12–64`],[`sun.cast.casterThrow`,`1 (0 with a casterDist of your own)`,"px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px × casterThrow, a prop 9 px tall 9 px × casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall × casterThrow from its foot (beside its length only its thickness × casterThrow). keyLight() writes cot(elevation), 0.25 … 3 (1.28 at 38°, 1 at 45°, 0.58 at 60°; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false",`0.25–3; 0 for the plain sweep`],[`sun.cast.actorDist`,`– (no cap of its own)`,`px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px × the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)`,`12–32 × the frame unit`],[`sun.farShadowAir`,`1`,`share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]`,`0.2–0.5`],[`fog.keepShade`,`0`,`share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]`,`0.4–0.7`],[`rim {plane, minThick}`,`false, 10`,`the rim as a LIT PLANE (plane: true — ask for this one): an edge that faces the light along x is round(width × |dir.x|) px wide, one that faces it along y round(width × |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. A painted mass is measured without what moves, so a figure at a thin bar lights nothing and one before a lit edge leaves no gap in it. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3`,`width 2, minThick 8–14, gain 1–2.5`],[`sun.farWell / farWellRange`,`0 / [.05,.35]`,`farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]`,`0; 1 with a well`],[`sun.farShadow`,`– (off)`,`key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]`,`0.1–0.25`],[`litClamp`,`0.7`,`the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1–1.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1–1.1 its pool sits near white and takes the ramp's own top steps)`,`0.42–0.7 lamps (on white 0.6–0.8); 1–1.1 sunlit white`],[`warmCap {clamp, knee, ratio}`,`off (clamp .45, knee .6, ratio [1.15,1.6])`,`light whose r/g is in ratio stops at clamp through a shoulder`,``],[`emissiveGain`,`0.5`,`self-brightness of emissive pixels (albedo × emis × 4 × gain)`,`0.25–1`],[`gi.intensity`,`1`,`scale of the bounce / emitter light`,`0.6–1.4`],[`gi.emissiveGain`,`1`,`how strongly emissive pixels light the scene`,`1–3 (small emitters need more)`],[`gi.bgGain`,`0.3`,`emitters on background layers, relative`,``],[`gi.lightGain`,`0.35`,`gain of what addLight() and emit() give the GI`,``],[`gi.sky / gi.skyBelow`,`[0,0,0] / 1`,`skylight radiance and its share from below (world-space sky map)`,`outdoors 0.1–0.25; closed 0`],[`gi.far`,`0.55`,`constant GI behind the play plane = sky × far [bg]`,``],[`gi.depthFalloff / normal / dirSign`,`2 / .7 / 1`,`GI behind the wall, normal response, direction sign`,``],[`gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity`,`.008 / 1 / 4 / .02 / .5 / .1 / 0`,`transport details (passes/gi.js)`,`solidDepth 6–12 in caves`],[`gi.cadence / cadenceFrom / lowPool / edgeFade`,`2 / 0 / 1 / 0`,`perf knobs`,``],[`gi.sceneScale`,`1`,`multiplies all that gives light to the GI, emissive px and lamps alike`,``],[`gi.lowShadows`,`true`,`tier 'low' only: solids stop the bounce of a lamp; false = they do not`,``],[`fog {near, far, density, start}`,`[.21]×3, [.52]×3, .825 (0 without a block), .46`,`depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]`,`bg1 ~20–25 %, bg2 ~45 %, bg3 ~75 %`],[`fog.hue`,`0`,`share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]`,`0.4–0.6 high-key daylight`],[`fog.form`,`0`,`share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]`,`0.4–0.7 with relief normals behind`],[`fog {heightFalloff, baseY, heightRange, mist, mistScale, emissiveCut}`,`0, view bottom, view height, 0, 90, 0`,`height fog, quantised mist that stands still (mist that moves: createLobes with lie(), lobes/lie.js), far emitters cut through [bg]`,`mist ≤ 0.05`],[`shafts.enabled / mode / dir / origin`,`true when env.shafts is given, else off / auto / sun.dir / –`,`god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]`,`parallel`],[`shafts.color / intensity / gain`,`[1,1,1] / .75 / 1`,`haze colour and strength [bg]`,`intensity 0.3–1`],[`shafts.sky`,`1`,`share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0–0.2 keeps it on the far layers only [bg]`,`0–0.2 over a painted sky`],[`shafts.decay / density / zNear / zFar / zFrame`,`.985 / 1.5 / .5 / .95 / .2`,`march reach and the volume's depth range [bg]`,`decay 0.96–0.99`],[`shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum`,`.4 / .15 / .4 / 20 / .9 / 1 / 0`,`volume definition [bg]`,``],[`shafts.samples`,`512 high, 216 med, 125 low`,`samples along a ray, at least 27; fewer are cheaper and coarser [bg]`,``],[`shafts.source {x, y, radius, radiusY, power} / sources[≤2]`,`sky.glow`,`bright source region; radiusY ≫ radius + power 2 = flat-topped column [bg]`,``],[`shafts.sources[] {worldX, worldY, weight}`,`= its x, y, .5`,`a further source at px of the sky layer, as env.well stands; weight = its strength beside the first [bg]`,``],[`shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}`,`{36, .26, 0, .1, 0, 0}`,`beam structure (frozen at t = 0 when rigid) [bg]`,`contrast ≤ 0.3`],[`shafts.streak {swayPeriod, breathePeriod}`,`24, 6.5`,`seconds a turn of sway (px the pattern rocks) and of breathe (share the beams swell by); a whole number of turns in a loop [bg]`,``],[`shafts.levels / levelTop`,`3 / .9`,`haze resolved to flat levels with binary beam edges at full res [bg]`,`levels 3`],[`shafts.bars {x, y, count, width, pitch, vary, widen, length, edge, seed, dir, z}`,`– (off) / {view middle, 0, 3, 14, width × 2.5, .3, 0, 0 (no end), 0 (hard), 0, shafts.dir or sun.dir, zNear}`,`the shafts as a few slanted BARS of light instead of a haze (an object, or true for the defaults): the middle of the group starts at layer px (x, y) and travels along dir; width and pitch are px ACROSS the light; widen = px of width gained per px travelled; length > 0 steps the level down to nothing over that many px; edge = px of ordered-dither edge. Whole levels (shafts.levels up to levelTop × intensity × 0.4 × color), drawn in each layer's own px; what is behind z receives, the play plane in front of zNear cuts them along the light (occlusion .7, midOcclusion 0, softness 0 by default here) and takes none. Palette tones: airRamps. View: haze [bg, rigid]`,`count 2–4, intensity 0.3–0.8`],[`shafts.peak / peakNear / peakRange`,`1 / 1 / [.45,.95]`,`frozen-light resolve: mean vs brightest moment per layer pixel [bg]`,``],[`shafts.noise / motes / fps / anchor / overlay`,`0 / 0 / 12 / world / –`,`dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]`,``],[`bloom.enabled / threshold / knee / intensity`,`true / .95 / .5 / 1.6`,`glow source and strength`,`threshold 0.9–1.2, intensity 1–3`],[`bloom.radius / halo / tight / emissive / sky / max / gain`,`10 / .1 / 1.4 / .8 / .1 / 6 / 1`,`shape of the glow (a wide halo on small emitters draws a flat "soap bubble")`,`radius 10, halo 0.1`],[`bloom.quant / hyst / half / dither / ditherFar`,`.05 / .2 / 0 / 0 / 0`,`glow as flat levels with hysteresis (no flicker between palette steps)`,`quant 0.05; 0 while env.palette is null, or the levels stand as flat discs round lamps over dark ground`],[`bloom.land / landGain / landMax`,`.85 / 4 / 1.5`,`share of the glow that lands on a surface as light on its material (× albedo × landGain, ≤ landMax × the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)`,`land .85; 0 only for a lens-glare look`],[`bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}`,`{1.8, 8, 10, .02, .04, true, 0, 0}`,`a light's presence in the air: wide smooth halo round 'point' and 'spot' lights' emitters`,`gain ≤ 2, radius 6–10`],[`lights.enabled / k`,`true / 3`,`analytic surface term of addLight kinds point / spot / tube / spark / glow / pools`,`k 2–4`],[`lights.falloff / cutoff / steps`,`.55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]`,`u = e^(−d / (falloff·radius)) → value through steps; cut at cutoff·radius`,``],[`lights.levels / fade`,`0 / .4`,`flat levels of the falloff (0 smooth, −1 three hard steps); fade end. Flat levels on a standing light = hard concentric discs`,`levels 0`],[`lights.color / tint / tintNear`,`own / [1,1,1] / [1,1,1]`,`one colour for every point / spark light; multiplier; extra tint near the light`,``],[`lights.soak / shadow / free / normal / stride`,`28 / 6 / 3 / .3 / 2`,`occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)`,`speckle: shadow 2, soak 40; figures by a lamp: shadow 12–16`],[`lights.floor {z, slant}`,`off; Z.WALL / .5`,`THE PLAY PLANE IS A FLOOR SEEN FROM ABOVE AT A SLANT (three-quarter, isometric). A px then stands one px over the floor for every depth byte it is nearer than z: paint the floor at z, a wall px h px over its foot at z − h / 255 (paintSurface({ z: (F) => … }), batch.pinZ(byte, footY)). Every lamp lights a px where its foot stands: shadows lie on the ground and climb a wall straight up. slant = px down the picture per px of floor (.5 = the 2:1 of isometric art). The occ byte of a floor px is its FOOTPRINT: what stands there, whatever is painted over it. 0 = nothing. 1–127 = nothing either: no part of a light is held back, there is no half shade (1–15 on a glowing px is its emisGI step). 128–254 = something 128 + h stands h px high, 0 to 126: light that passes over it goes on, so a table top is lit by a lamp above it and a crate throws a short shadow. 255 = it has no end; write it for whatever is taller than 126 px, or to stop every lamp. Heights count for the lamps that hang (point, glow, spark, plain); to a spot, a tube and the global light all from 128 up has no end. A face turned from the lamp stays dark, however low its body. A lamp says how high it hangs: addLight({ lift }). A normal is the way a face looks along the floor: [0, 0] = up. soak, shadow, free, normal and stride then default to 6, 3, .5, .85 and 1.5`,`penumbra .1–.2; sun.cast.dist 0`],[`lights.penumbra`,`0`,`soft occluder shadows: two more rays to the light's edges (± penumbra × distance) — the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3× the march cost of point / glow lights)`,`0.15–0.25 by shelves, beams, props`],[`air`,`what the weather or mist kits of the scene hold (life.lights), else nothing`,`WHAT THE AIR HOLDS, said once: 'clean' | 'dust' | 'smoke' | 'mist' | 'rain' | 'snow' | 'spray' | 'water' (gfx/air.js AIR_KINDS), or a row of your own { show 0..1, reach, grain [across, down, lean] px, rough px, hue }. Every lamp then shows in it: a beam under a spot, a glow round a point or a tube, as px of the lamp's two clean tones that get fewer outward among what floats there, over a ground a little lighter in its own hue; what stands behind shows through. In clean air none does, and it costs nothing`,`dust in a workshop, water under the sea, clean for a clear night with rain on the ground only`],[`lights.scatter {gain, levels, hue, seam, z}`,`{.35, the steps, 1, 6, half way from the walkable surfaces to the back wall}`,"how lamps show in the air, whatever it holds (addLight scatter: one lamp by its own amount). gain = how strong: beside a lamp of intensity 1 the light is whole at .35; less of it has fewer px, not darker ones. levels left out = the steps of gfx/air.js; n = n even tones (at most 64) and 0 = a smooth beam, which only ADD the lamp's light: smooth it goes on until it is too faint to see, some three radii off, bent by lights.wobble, and dies away across a spot over the px of its `edge` (20 … 31 for a soft cone); hue, for these two = how far the light takes on the hue of what stands behind it where it is faint against that (0: the lamp's colour is only added and a blue night turns brown). seam = px of ordered dither between two tones. It is air at the lamp's own plane, seen in front of every px farther than z that is no solid: the back wall, the layers behind it, the sky; and before its lamp's own housing (addLight front). Their own light stays as it is, and in a pan the beam moves with the play plane, past them (rigid.mjs --noair, as for rain). Solids cut wedges into it",`gain .2–.7; palette: airRamps { lamps } tones of the wall, of each far layer and of the sky, or tone.mjs fit`],[`lights.shadowMin`,`0`,`least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)`,`0.25–0.45`],[`lights.dither / wobble / wobbleScale`,`.02 / .4 / 9`,`world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead`,`dither ≤ 0.02, wobble 0.1–0.4`],[`lights.breath / breathPeriod / arrive / budget`,`.02 / 4.2 / 9 (0 in a loop) / 12`,`slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)`,`breath ≤ 0.03`],[`loop`,`the loop the scene states (inspect().loop, read by createApp into r.loop), else 0 (off)`,`seamless-loop length in seconds; the light then repeats with it and asks for no setting of its own: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it, every drift (sun.cookie.speed, shafts.streak.speed, shaft noise and motes) stops, lights are there at once (lights.arrive 0) and darkFar is not eased. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s`,`only for a page without createApp, or a light that repeats faster than the page`],[`lights.spark {k, reach, lit, self, levels, dither, wobble}`,`{.5, 1.5, .12, .2, 3, .1, .35}`,`small carried light; weak on the HERO band (its carrier)`,`levels 3`],[`lights.glow {k, reach}`,`{1, .6}`,`kind 'glow': own colour, lit scenes too`,``],[`lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}`,`{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}`,`'plain' lights as pools of light in a dark scene`,`k 2–2.5`],[`dark / darkGain`,`0 / 1`,`darkness of the play plane + foreground (× setDarkMap map)`,`0–0.95`],[`darkAmbient`,`0.6`,`share of the fill that dims with darkness (rest = floor that keeps form)`,`0.6–0.85`],[`darkFar / darkFarGain / darkFarRate`,`= dark / 1 / 3.5`,`constant darkness behind the play plane, the painted sky included, eased per second [bg]`,``],[`toe`,`–`,`[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift`,`K 5`],[`toeAlbedo`,`–`,`[gain, refLuma, low]: toe follows albedo (dark keeps form)`,`[0.3, 0.014, 0]`],[`actorLight`,`–`,`least light an actor-band pixel (HERO … ACTOR) receives`,`open-shade level`],[`frame`,`–`,`[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour — no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)`,`the palette's darkest ink; z .1–.18`],[`areas / areaGlow {color, gain, levels, spread, height}`,`– / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}`,"columns of glow rising from world points, in each layer's own px; `levels`: the shares from the core outward, 3 to 8 of them. Where two areas overlap the brighter counts, they do not add [bg]",`a spill that dies away softly: [1,.8,.6,.44,.3,.18,.09,.04]`],[`areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level, on}`,`≤ 8; color / gain = areaGlow's, column, 1, 0, 1, every depth`,`one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w × h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f², bg3 f³, sky f⁴); onMaterial = share that lands × the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles); on: [z0, z1] = only px in that depth range take it, as in addLight() (every depth): one cloud bank and not the sky behind it, a wall and not the water before it [bg]`,`pool w 80–160; falloff 0.6–0.8; onMaterial 0.5–1`],[`areaGlow {shape, falloff, onMaterial}`,`'column', 1, 0`,`what an area takes that has none of its own [bg]`,``],[`areaGlow.sky`,`1`,`share of every area that shows on open sky (z 1). 0 = a painted sky keeps its own tones, and the glow shows only on what stands before it: clouds round a low sun, smoke over a fire [bg]`,`0 with a painted sky`],[`areaGlow.wobble`,`0.25`,`how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]`,`0.15–0.3`],[`lamps [{plane, x, y, kind, color, radius, intensity, dir, angle}]`,`≤ 32; –, –, –, 'point', white, 64, 1, down, 25`,`lamps that STAND ON A LAYER behind the play plane: plane = that layer's name, x, y (a tube's ends too) in its own px. kind 'point', 'spot' or 'tube', with edge, cookie, soft, aspect and on as in addLight(), under the falloff of env.lights; what is painted solid on that layer (occ ≥ 128) throws its shadow there, and the layer's haze lies over the light. Worked out once, and again when a lamp, env.lights or the layer's px change: for lights that stand still. No breath, arrival, scatter, bounce or bloom: paint the glass emissive [rigid]`,`radius 30–90`],[`rim {dir, width, color, gain, emissive, glow, fg}`,`– (off); sun.dir, 1, sun.color, 1, 0, 0, true`,`light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1–4 px) is a background layer or the sky adds albedo × color × gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane`,`gain 0.4–1.5, width 1; glow ≤ 1`],[`rim {line, solid, bloom}`,`false, 0.5, false`,"the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo × color × gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo × color × gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim",`solid 0.4–0.8; gain 1–3`],[`fog.layers {bg1, bg2, bg3: {density, amount, color}}`,`– (the one fog curve)`,`a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near → fog.far). One haze step per plane [bg, rigid]`,`amount .2 / .45 / .7`],[`occlusion {fill, key}`,`0.6, 0.3`,`how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]`,`fill 0.4–0.8, key 0.2–0.4`],[`dof {focus, range, strength}`,`– (off); the middle of the play band, its half depth + .02, 0.6`,`depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 × 3 neighbours of the same scroll layer by strength × how far its z lies outside focus ± range (full at 2 × range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here`,`strength 0.4–0.8`],[`sun.cast.enabled / rim.enabled / dof.enabled / areaGlow.enabled / lights.scatter.enabled / lights.spark.enabled`,`true`,`false switches that block off and leaves its numbers in the env`,``]]);const ns=`x y color intensity radius kind:plain|point|spark|glow|spot|tube|pane soft aspect gi important name on lift scatter land front width z dir angle edge cookie x0 y0 x1 y1 across up rows blur below above`,rs=i(r(`r.addLight`,ns,`layer emis`)),is=Object.entries({env:`palette paletteB paletteMix cycles screen grade sky well ambient fgLight sun litClamp warmCap emissiveGain gi fog shafts bloom lights air:clean|dust|smoke|mist|rain|snow|spray|water loop dark darkGain darkAmbient darkFar darkFarGain darkFarRate toe toeAlbedo actorLight frame areas areaGlow lamps rim occlusion dof`,"env.screen":`vignette chroma scan`,"env.screen.vignette":`amount levels color radius x y`,"env.screen.chroma":`px edge`,"env.screen.scan":`dim`,"env.frame":`color z`,"env.grade":`exposure contrast saturation tint shoulder dither ditherFar bands`,"env.warmCap":`clamp knee ratio`,"env.well":`x y parallax`,"env.sky":`top bottom gain glow`,"env.sky.glow":`x y radius color levels dither radiusY ramp`,"env.ambient":`near far bg1 bg2 bg3 ceiling form`,"env.sun":`enabled dir at color intensity wrap face shadowLength softness bias slack maxDist casterMin casterClamp farFade shadowStrength cast cookie farShadow farShadowAir farWell farWellRange`,"env.sun.cast":`enabled dist floor floorFar near spread soak topDist casterDist self casterThrow actorDist`,"env.sun.cookie":`scale contrast speed coverage softness wind fps far kind:dapple|cloud aspect farAspect`,"env.fog":`near far density start hue form keepShade heightFalloff baseY heightRange mist mistScale emissiveCut layers`,"env.fog.layers":`bg1 bg2 bg3`,"env.gi":`intensity emissiveGain bgGain lightGain sky skyBelow far depthFalloff normal dirSign absorption bounce solidDepth emitMin opaqueAt emitterOpacity bgOpacity cadence cadenceFrom lowPool lowShadows edgeFade sceneScale`,"env.shafts":`enabled mode:radial|parallel dir origin color intensity gain sky samples decay density zNear zFar zFrame occlusion midOcclusion softness sourceDepth farGain glowWeight skyLum source sources streak levels levelTop bars peak peakNear peakRange noise motes fps anchor overlay`,"env.shafts.streak":`scale count contrast speed parallax sway swayPeriod breathe breathePeriod`,"env.shafts.bars":`x y count width pitch vary widen length edge seed dir z`,"env.bloom":`enabled threshold knee intensity radius halo tight emissive sky max gain quant hyst half dither ditherFar land landGain landMax glow`,"env.bloom.glow":`gain radius window threshold knee points step stepDither`,"env.lights":`enabled k falloff cutoff steps levels fade color tint tintNear soak shadow shadowMin free normal stride floor penumbra scatter dither wobble wobbleScale breath breathPeriod arrive budget spark glow pool`,"env.lights.floor":`z slant`,"env.lights.scatter":`enabled gain levels hue seam z`,"env.lights.spark":`enabled k reach lit self levels dither wobble`,"env.lights.glow":`k reach`,"env.lights.pool":`enabled k reach min own normal levels dither wobble`,"env.areaGlow":`enabled color gain levels spread shape falloff onMaterial height sky wobble`,"env.rim":`enabled plane minThick dir width color gain emissive glow fg line solid bloom`,"env.occlusion":`fill key`,"env.dof":`enabled focus range strength`,"env.sun.at":`x y reach`,"env.shafts.source":`x y radius radiusY power`,"env.shafts.sources":`x y worldX worldY radius radiusY weight`,"env.cycles":`colors period dir step`,"env.fog.layers.bg1":`density amount color`,"env.fog.layers.bg2":`density amount color`,"env.fog.layers.bg3":`density amount color`,"env.areas":`x y w h color gain shape:pool|column falloff onMaterial level on`,"env.lamps":`plane ${ns}`}).map(([e,t])=>({path:e.split(`.`).slice(1),check:r(e,t,e===`env.areas`?`owner`:``)}));function as(e){rs(e)}const os=i(e=>{for(let{path:t,check:n}of is){let r=e;for(let e of t)r=r&&typeof r==`object`?r[e]:void 0;if(Array.isArray(r))for(let e of r)n(e);else n(r)}});function ss(e){os(e)}function cs(e,t){let n=e&&e.loop>0?+e.loop:0;return n>0&&t>0?n/Math.max(1,Math.round(n/t)):t}const ls=(e,t)=>e&&e.loop>0?0:t;function us(e,t,n){let r=e&&e.loop>0?+e.loop:0,i=Math.max(.5,t);if(!(r>0))return 6.2831853*Math.floor(n*10+1e-6)/(10*i);let a=Math.max(1,Math.round(r*10)),o=Math.max(1,Math.round(r/i)),s=n/r;return 6.2831853*(Math.floor((s-Math.floor(s))*a+1e-6)*o%a)/a}r(`keyLight`,`azimuth elevation behind rim color intensity length face actor caster throw unit`);const ds=Object.freeze({lights:.02,grade:.06});function fs(e){if(!e||!e.palette)return``;let t=e.lights?+e.lights.dither:NaN,n=e.grade?+e.grade.dither:NaN,r=[];return t>ds.lights&&r.push(`lights.dither ${t} is over ${ds.lights}`),n>ds.grade&&r.push(`grade.dither ${n} is over ${ds.grade}`),r.length?`dither: ${r.join(` and `)} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither ≤ ${ds.lights} and grade.dither ≤ ${ds.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1–0.4, not by a wider dither.`:``}const ps=`${hi}
${ia}
${aa}
uniform sampler2D u_prev;
uniform ivec2 u_scroll[8];
uniform vec4 u_plane[8];     // x = turn of the order (0 … 63), y = window start, z = 1 / window length
uniform vec2 u_lc;           // level 0 … 1, cell size in px
out vec4 o;
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(u_prev, px, 0);
  int cls = min(int(a.a * 255.0 + 0.5), 7);
  ivec2 q = ivec2(floor((vec2(px + u_scroll[cls]) + 0.5) / u_lc.y));
  int i = (ordered8(q) + int(u_plane[cls].x)) & 63;
  float lv = clamp((u_lc.x - u_plane[cls].y) * u_plane[cls].z, 0.0, 1.0);
  if ((float(i) + 0.5) / 64.0 < lv) discard;              // crossed: the current environment's px stays
  o = a;
}`;function ms(){for(let e=1;e<mn();e++)if(ot[e*11+5]>0)return!0;return!1}const hs=/* @__PURE__ */ new Uint32Array(32),gs=/* @__PURE__ */ new Uint8Array(32),_s=/* @__PURE__ */ new Float64Array(1),ec=(e,t,n,r)=>{if(typeof t.step==`number`){let e=Math.floor(t.step)%n;return e<0?e+n:e||0}let i=t.period===void 0?1:+t.period;return function(e,t,n){let r=Math.floor(n/t*e+1e-6)%e;return r<0?r+e:r}(n,cs(e,i>0?i:1),r[0])};function tc(e,t){for(let n=0;n<256;n++)if(e[n*4+3]&&(e[n*4]<<16|e[n*4+1]<<8|e[n*4+2])===t)return n;return-1}function nc(e,t,n){let r=e.cycles,i=7;for(let a=0;a<4;a++){let o=r&&r[a],s=o&&o.colors;if(i=Math.imul(i^a+1,16777619),s){for(let e=0;e<s.length&&e<hs.length;e++)i=Math.imul(i^s[e],16777619);i=Math.imul(i^(o.dir<0?64:0)^(n[a]>1?ec(e,o,n[a],t):0),16777619)}}return i}function rc(e,t,n,r,i,a){let o=t.cycles;_s[0]=n;for(let n=0;n<4;n++){let s=n*256,c=o&&o[n],l=c&&c.colors;for(let t=0;t<256;t++)e[s+t]=t;if(a&&(a[n]=0),!l)continue;let u=0;for(let e=0;e<l.length&&u<hs.length;e++){let t=l[e]>>>0,a=tc(r,t),o=!1;for(let e=0;e<u;e++)hs[e]===t&&(o=!0);a<0||o?i&&i(n+1,t,o?`is in the ring twice`:`is not in env.palette`):(hs[u]=t,gs[u++]=a)}if(a&&(a[n]=u),u<2)continue;let d=ec(t,c,u,_s),f=c.dir<0?u-d:d;for(let t=0;t<256;t++){if(!r[t*4+3])continue;let n=r[t*4]<<16|r[t*4+1]<<8|r[t*4+2];for(let r=0;r<u;r++)if(hs[r]===n){e[s+t]=gs[(r+u-f)%u];break}}}return e}function ic(e,t,n,r=null,i=null){let a=[],o=(e,n=1)=>Math.round(t[e*4]*n)<<16|Math.round(t[e*4+1]*n)<<8|Math.round(t[e*4+2]*n);for(let e=0;e<256;e++)a.push(t[e*4+3]?tt(o(e)):null);let s=e=>Math.min(63,Math.floor(e*64)),c=[];for(let e of[i,r])if(e)for(let n=1;n<=e.size;n++){let r=e.texels,i=r[n*68],a=1;for(;a<=i&&tc(t,Math.round(r[n*68+a*4]*255)<<16|Math.round(r[n*68+a*4+1]*255)<<8|Math.round(r[n*68+a*4+2]*255))>=0;)a++;i>0&&a>i&&c.push({X:r,at:n*68,n:i})}e.set(t);for(let r=0;r<256;r++){if(!a[r])continue;let i=tt(o(r,n)),l=-1,u=0,d=null;for(let e=0;e<2&&l<0;e++)for(let n=0;n<c.length&&l<0;n++){let{X:i,at:a,n:o}=c[n];for(let n=o;n>=1&&l<0;n--){let o=a+n*4,c=!0;for(let n=0;n<3;n++){let a=t[r*4+n]/255;(e?s(a)!==s(i[o+n]):Math.abs(a-i[o+n])>.001)&&(c=!1)}c&&(l=a,u=n,d=i)}}let f=1/0;if(d&&l>=0)for(let t=u;t>=1;t--){let n=l+t*4,a=Math.abs(d[n+3]-i[0]);if(a<f){f=a;for(let t=0;t<3;t++)e[r*4+t]=Math.round(d[n+t]*255)}}else for(let n=0;n<256;n++){let o=a[n];if(!o)continue;let s=(o[0]-i[0])**2+(o[1]-i[1])**2+(o[2]-i[2])**2;if(s<f){f=s;for(let i=0;i<3;i++)e[r*4+i]=t[n*4+i]}}}return e}function ac(e,t,n){let r=n.width,i=n.height,a=gr(e,{width:r,height:i,attachments:[{filter:e.LINEAR}]}),o=gr(e,{width:r,height:i,attachments:[{filter:e.LINEAR}]}),s=(n,a=!1)=>{let o=a?gi(gi(_o,`RAMPS`),`SURF`):n?gi(_o,`RAMPS`):_o,s=lr(e,cr,ea(o,t),a?`grade surfaces`:n?`grade ramps`:`grade`),c=s.loc;return e.useProgram(s.program),e.uniform1i(c.u_hdr,0),e.uniform1i(c.u_bloom,1),e.uniform1i(c.u_aux,2),e.uniform1i(c.u_palA,3),e.uniform1i(c.u_palB,4),e.uniform1i(c.u_lutA,5),e.uniform1i(c.u_lutB,6),e.uniform1i(c.u_albedo,7),e.uniform2f(c.u_invBuf,1/r,1/i),e.uniform1i(c.u_mat,10),e.uniform1i(c.u_matTab,11),e.uniform1i(c.u_cycle,12),n&&(e.uniform1i(c.u_tag,8),e.uniform1i(c.u_ramps,9)),a&&(e.uniform1i(c.u_held,13),e.uniform1i(c.u_own,14)),s},c=s(!1),l=null,u=null,d=-1,f=null,p=null,m=null,h=null,g=-1,_=lr(e,cr,ts,`debugview`),v=_.loc;e.useProgram(_.program),e.uniform1i(v.u_albedo,0),e.uniform1i(v.u_aux,1),e.uniform1i(v.u_tex,2),e.uniform2f(v.u_invBuf,1/r,1/i);let y=mr(e,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),b=mr(e,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),x=null,S=null,C=/* @__PURE__ */ new Float32Array(2),w=/* @__PURE__ */ new Float32Array(4),T=/* @__PURE__ */ new Float32Array(1),E=/* @__PURE__ */ new Float32Array(4),D=/* @__PURE__ */ new Float32Array(4),O=/* @__PURE__ */ new Float32Array(4),k=/* @__PURE__ */ new Float32Array(4),A=/* @__PURE__ */ new Set,j=(e,t,n)=>{let r=`[lut] env.cycles[${e-1}]: #${t.toString(16).padStart(6,`0`)} ${n}, so it does not turn`;A.has(r)||(A.add(r),console.warn(r))},M=null,N=[],P=0,F=/* @__PURE__ */ new Map,ee=/* @__PURE__ */ new Set;function I(t){if(t==null)return null;let n=F.get(t);if(n!==void 0)return n;let r=q(t);if(!r)return ee.has(t)||(ee.add(t),console.warn(`[lut] palette "${String(t)}" is not registered — passing colours through`)),null;let i=r.size,a={lut:mr(e,{width:i,height:i,depth:i,data:r.data}),pal:mr(e,{width:256,height:1,data:r.palette}),bytes:r.palette,size:i,buildMs:r.buildMs};return F.set(t,a),e.bindTexture(e.TEXTURE_3D,null),e.bindTexture(e.TEXTURE_2D,null),a}function L(t,n){e.uniform1fv(t.u_clsZ,n.z),e.uniform1i(t.u_clsWorld,n.world),e.uniform1i(t.u_clsSky,n.sky),e.uniform1i(t.u_clsCount,n.count)}return{target:a,scratch:o,get texture(){return a.tex[0]},resolve:I,setRamps:function(t){l||=s(!0),d!==t.version&&(u&&e.deleteTexture(u),u=mr(e,{width:17,height:33,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:t.texels}),e.bindTexture(e.TEXTURE_2D,null),d=t.version)},setSurfaces(t){h=t,t&&(f||=s(!0,!0),g!==hn()&&(g=hn(),p&&(e.deleteTexture(p),e.deleteTexture(m)),p=mr(e,{width:64,height:1,data:J}),m=mr(e,{width:17,height:128,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,data:pn()}),e.bindTexture(e.TEXTURE_2D,null)))},scanTable(t,n,r,i){P++;let a=0;for(let e=0;e<N.length;e++){let o=N[e];if(o.pal===t&&o.dim===n&&o.version===r.version&&o.a===i[0]&&o.b===i[1])return o.used=P,o.tex;o.used<N[a].used&&(a=e)}N.length<4&&(a=N.push({tex:mr(e,{width:256,height:1}),pal:null,dim:0,version:-1,a:0,b:0,used:0})-1);let o=N[a];return o.pal=t,o.dim=n,o.version=r.version,o.a=i[0],o.b=i[1],o.used=P,e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,256,1,e.RGBA,e.UNSIGNED_BYTE,ic(/* @__PURE__ */ new Uint8Array(1024),t.bytes,n,r,o.a|o.b?{size:127,texels:pn(i)}:null)),o.tex},setCycles(t,n,r,i,a){let o=t.cycles,s=o&&o.length&&i&&a&&ms()?I(r):null;s?(M||={tex:mr(e,{width:256,height:4,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE}),bytes:/* @__PURE__ */ new Uint8Array(1024),kept:/* @__PURE__ */ new Uint8Array(4),key:0,pal:null,mat:null,tab:null},M.mat=i,M.tab=a,(M.pal!==s||M.key!==nc(t,n,M.kept))&&(rc(M.bytes,t,n[0],s.bytes,j,M.kept),M.pal=s,M.key=nc(t,n,M.kept),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,M.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,256,4,e.RED,e.UNSIGNED_BYTE,M.bytes),e.activeTexture(e.TEXTURE0))):M&&(M.mat=null)},render(t,n,r,i,o,s,d=a,g=null,_=null){let v=s?I(i.palette):null,x=v&&i.opts[1]>0?I(i.paletteB):null,S=h?f:null,C=S||(s&&_&&l?l:null),T=(C||c).loc;d.bind(),e.disable(e.BLEND),e.useProgram((C||c).program),C&&(e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,_||b),e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,u||b)),S&&(e.uniform1i(T.u_tagged,s?+!!_:-1),e.activeTexture(e.TEXTURE13),e.bindTexture(e.TEXTURE_2D,p),e.activeTexture(e.TEXTURE14),e.bindTexture(e.TEXTURE_2D,m)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,v?v.pal:b),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,x?x.pal:b),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,v?v.lut:y),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,x?x.lut:y),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,g||b);let O=s&&M!==null&&M.mat!==null?M:null;e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,O?O.mat:S?h:b),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,O?O.tab:b),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,O?O.tex:b),e.uniform1i(T.u_cycles,+!!O),e.uniform1i(T.u_lensN,i.lensCount|0),i.lensCount>0&&e.uniform4fv(T.u_lens,i.lenses),e.uniform4fv(T.u_screen,i.screen),e.uniform4fv(T.u_window,i.window);let A=i.vig,j=i.window;k[0]=A[0]===A[0]?A[0]:j[0],k[1]=A[1]===A[1]?A[1]:j[1],k[2]=A[2]>0?1/A[2]:j[2],k[3]=A[3]>0?1/A[3]:j[3],e.uniform4fv(T.u_vig,k),e.uniform4fv(T.u_vigCol,i.vigCol),e.uniform4fv(T.u_flash,i.flash),D[0]=g&&i.land?i.land[0]:0,D[1]=i.land?i.land[1]:0,D[2]=i.land?i.land[2]:0,e.uniform4fv(T.u_land,D),e.uniform4fv(T.u_grade,i.grade),e.uniform3fv(T.u_tint,i.tint),T.u_skyGain&&e.uniform1fv(T.u_skyGain,i.light,3,1),w[0]=i.opts[0],w[1]=i.opts[1],w[2]=v?x?2:1:0,w[3]=i.opts[3],e.uniform4fv(T.u_opts,w);let N=i.post;return E[0]=N?N[0]:0,E[1]=N?N[1]:i.grade[3],E[2]=i.frame?i.frame[3]:0,i.ctx&&i.ctx.bloomQuantized&&(E[0]=0),E[3]=+!!i.ptQ,e.uniform4fv(T.u_post,E),e.uniform2iv(T.u_clsAnchor,o.anchor),L(T,o),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),C&&(e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,null)),(O||S)&&(e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,null),d.tex[0]},renderDebug(t,n,r,i,o,s=1,c=a){return c.bind(),e.disable(e.BLEND),e.useProgram(_.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,r),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(v.u_view,es[t]||es.linear),T[0]=s,e.uniform1fv(v.u_gain,T),O[0]=1,O[1]=9,O[2]=3,e.uniform4fv(v.u_lview,O),L(v,o),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),c.tex[0]},get spreadReady(){return!!x},spreadHold(){x||(x=gr(e,{width:r,height:i,attachments:[{filter:e.NEAREST}]}),S=lr(e,cr,ps,`spread`),e.useProgram(S.program),e.uniform1i(S.loc.u_prev,0)),e.bindFramebuffer(e.READ_FRAMEBUFFER,a.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.fbo),e.disable(e.SCISSOR_TEST),e.blitFramebuffer(0,0,r,i,0,0,r,i,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},spreadKeep(t,n,r,i){x&&(a.bind(),e.disable(e.BLEND),e.useProgram(S.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x.tex[0]),e.uniform2iv(S.loc.u_scroll,r),e.uniform4fv(S.loc.u_plane,i),C[0]=t,C[1]=n,e.uniform2fv(S.loc.u_lc,C),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3))},dispose(){a.dispose(),o.dispose(),x&&(x.dispose(),e.deleteProgram(S.program),x=null,S=null),e.deleteProgram(c.program),l&&e.deleteProgram(l.program),f&&e.deleteProgram(f.program),p&&(e.deleteTexture(p),e.deleteTexture(m)),M&&e.deleteTexture(M.tex);for(let t of N)e.deleteTexture(t.tex);u&&e.deleteTexture(u),e.deleteProgram(_.program),e.deleteTexture(y),e.deleteTexture(b);for(let t of F.values())t&&(e.deleteTexture(t.lut),e.deleteTexture(t.pal));F.clear()}}}const oc=[`low`,`med`,`high`];function sc(e){let t={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:``,from:0,everFast:!1},n=/* @__PURE__ */ new Float64Array(12);n[2]=1/0,n[5]=18.5,n[3]=18.5,n[6]=2e4,n[8]=2e3;function r(){t.n=0,t.slow=0,t.fast=0,n[1]=0,n[7]=0}function i(e,r){e>t.hold&&(t.hold=e);let i=r+750*e/45;i>n[9]&&(n[9]=i)}function a(a,o,s){e.apply(oc[a],o),t.hold=0,n[9]=0,i(45,s),r(),t.slowWins=0,t.everFast=!1,t.changes++,t.last=o}function o(r,i,o=!1){let s=oc.indexOf(e.tier());s<=t.floor||(t.probing&&(t.probing=!1,t.backoff=Math.min(16,t.backoff*2)),a(o?t.floor:s-1,`slow`,r),t.verify=!0,t.from=s,n[11]=i)}function s(r,i){if(!t.verify||(t.verify=!1,i<=.85*n[11]))return!0;let o=oc.indexOf(e.tier());return i>250&&(i=250),i<n[2]&&(n[2]=i),n[3]=Math.max(n[5],n[2]*1.3),o<t.ceil&&a(Math.min(t.ceil,Math.max(o+1,t.from)),`same`,r),!1}return{get on(){return t.on},set(e,a=0){if(!e){t.on=!1,t.probing=!1;return}let o=typeof e==`object`?e:{},s=oc.indexOf(o.floor??`low`),c=oc.indexOf(o.ceil??`high`);t.floor=s<0?0:s,t.ceil=Math.max(t.floor,c<0?2:c),n[5]=typeof o.slowMs==`number`&&o.slowMs>0?o.slowMs:18.5,n[6]=typeof o.upAfterMs==`number`&&o.upAfterMs>=0?o.upAfterMs:2e4,n[8]=typeof o.windowMs==`number`&&o.windowMs>0?o.windowMs:2e3,t.win=Math.max(3,(typeof o.windowFrames==`number`?o.windowFrames:120)|0),t.downWins=Math.max(1,(typeof o.downWindows==`number`?o.downWindows:2)|0),t.on||(r(),t.slowWins=0,t.backoff=1,t.probing=!1,t.skip=!0,t.verify=!1,t.everFast=!1,n[4]=0,n[2]=1/0,n[3]=n[5],n[10]=0,t.hold=0,n[9]=0,i(30,a)),t.on=!0},get floorIndex(){return t.floor},get ceilIndex(){return t.ceil},frame(i){if(!t.on)return;let a=i-n[0];if(n[0]=i,t.skip){t.skip=!1;return}if(!(a>0)||a>2e4)return;if(t.hold>0){if(i<n[9]){t.hold--;return}t.hold=0}if(t.n++,n[7]+=a,n[1]+=a>250?250:a,a>n[3]&&t.slow++,a<(n[2]<1/0?Math.max(66,n[2]*1.3):66)&&(t.fast++,t.everFast=!0),t.fast===0&&(t.n>=3&&n[7]>=1e3||t.n>=2&&n[7]>=3e3||!t.everFast&&a>=2e3)){let e=n[7]/t.n;n[10]=e,n[4]=0,r(),t.slowWins=0,s(i,e)&&o(i,e,!0);return}if(t.n<3||t.n<t.win&&n[7]<n[8])return;let c=n[1]/t.n,l=t.slow>t.n*.1,u=n[7],d=u/t.n;n[10]=d,oc.indexOf(e.tier())<=t.floor&&c<n[2]&&(n[2]=c),n[3]=n[2]<1/0?Math.max(n[5],n[2]*1.3):n[5],r(),s(i,d)&&(l?(n[4]=0,++t.slowWins<t.downWins||(t.slowWins=0,o(i,d))):(t.slowWins=0,n[4]+=u,t.probing&&n[4]>8e3&&(t.probing=!1,t.backoff=1)))},newScene(o){if(r(),t.slowWins=0,t.verify=!1,t.hold=0,n[9]=0,i(45,o),!t.on)return;let s=oc.indexOf(e.tier());s<t.ceil&&n[4]>=n[6]*t.backoff&&(n[4]=0,t.probing=!0,a(s+1,`probe`,o))},hold(e,n){t.on&&i(e,n)},hidden(){t.skip=!0},info(e){return{tier:e,floor:oc[t.floor],ceil:oc[t.ceil],slowWindows:t.slowWins,probing:t.probing,changes:t.changes,last:t.last,thresholdMs:n[3],goodMs:n[4],avgMs:n[10],windowFrames:t.n,held:t.hold}}}}const cc=`${hi}
${na}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${ua}
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  o_mat = vec4(0.0);
  vec2 lp = vec2(ivec2(gl_FragCoord.xy) + u_scroll), hc;
  vec2 v = homeView(lp, u_par, u_camRange, hc) + 0.5;     // home view px (pixel centre)
  float t = clamp(v.y / u_view.y, 0.0, 1.0);
  vec3 c = mix(u_top, u_bottom, t);
  // the glow where it is in the pixel's home view (a well on the far layer: a fixed place on that layer)
  vec2 gc = u_glow.xy - floor(hc * u_glowPar);
  float g = clamp(1.0 - length(v - gc) / max(u_glow.z, 1.0), 0.0, 1.0);
  c += u_glowColor * (g * g * (3.0 - 2.0 * g));
  o_albedo = vec4(linearToSrgb(clamp(c, 0.0, 1.0)), 0.0);
  o_aux = vec4(1.0, 0.0, 128.0 / 255.0, 128.0 / 255.0);
  gl_FragDepth = 1.0;
}
`,lc=`${hi}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_mat;    // material id, ao, shade of a live layer's own mass (bound only when u_hasMat = 1)
uniform int u_hasMat;
uniform ivec2 u_off;        // buffer px of the chunk's texel (0,0)
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  vec4 aux = texelFetch(u_aux, t, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  if (zb < 0.5) discard;
  o_albedo = texelFetch(u_albedo, t, 0);
  o_aux = aux;
  o_mat = u_hasMat != 0 ? min(texelFetch(u_mat, t, 0), vec4(1.0, 254.0 / 255.0, 1.0, 1.0)) : vec4(0.0);   // (ao 255 is a mark of the batch: batch.glsl.js)
  gl_FragDepth = zb / 255.0;
}
`,uc=new Float32Array([0,0,0,0]),dc=new Float32Array([0,0,128/255,128/255]),fc=new Float32Array([1]),pc=new Float32Array([0,0,0,0]),Q=e=>(e%4+4)%4;function mc(e,t,n){let r=n.width,i=n.height,a=n.depth||di,o=a.bgStart,s=Math.round(a.playMin*255),c={lo:s,hi:254,block:Math.ceil((a.playMax+.02)*255)},l={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE},u=gr(e,{width:r,height:i,depth:!0,attachments:[{},{},{}]}),d=mr(e,{width:1,height:1,...l,data:/* @__PURE__ */ new Uint8Array(2)}),f=null,p=!1;function m(){e.activeTexture(e.TEXTURE0),f?e.bindTexture(e.TEXTURE_2D,f):f=mr(e,{width:r,height:i}),e.readBuffer(e.COLOR_ATTACHMENT1),e.copyTexSubImage2D(e.TEXTURE_2D,0,0,0,0,0,r,i),e.readBuffer(e.COLOR_ATTACHMENT0)}let h=lr(e,cr,cc,`sky`),g=lr(e,`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,lc,`layer`);e.useProgram(g.program),e.uniform1i(g.loc.u_albedo,0),e.uniform1i(g.loc.u_aux,1),e.uniform1i(g.loc.u_mat,2),e.uniform1i(g.loc.u_hasMat,0),e.uniform2f(g.loc.u_bufSize,r,i);let _=[],v=null,y=null,b=0,x=!1,S=/* @__PURE__ */ new Int32Array(2),C=/* @__PURE__ */ new Int32Array(2),w=/* @__PURE__ */ new Int32Array(2);function T(e,t,n,r,i){let a=cn(),o=e.src;if((a[0]|a[1])===0)return!1;let s=!1;for(let c=Math.floor(n/128);c<=Math.floor((i-1)/128);c++)for(let l=Math.floor(t/128);l<=Math.floor((r-1)/128);l++){let u=(c*e.cols+l)*2,d=l*128,f=c*128,p=Math.min(e.w,d+128),m=Math.min(e.h,f+128),h=e.mats[u],g=e.mats[u+1];C[0]=C[1]=0,ln(C,a,o.mat,o.aux,e.w,Math.max(t,d),Math.max(n,f),Math.min(r,p),Math.min(i,m)),w[0]=h&~C[0],w[1]=g&~C[1],(w[0]|w[1])!==0&&ln(C,w,o.mat,o.aux,e.w,d,f,p,m),(C[0]!==h||C[1]!==g)&&(e.mats[u]=C[0],e.mats[u+1]=C[1],s=!0)}return s}function E(){S.fill(0);for(let e of _)for(let t=0;t<e.mats.length;t+=2)S[0]|=e.mats[t],S[1]|=e.mats[t+1]}let D=/* @__PURE__ */ new Set,O=[],k=0,A=0,j=/* @__PURE__ */ new Float64Array(2),M=/* @__PURE__ */ new Int32Array(64),N=/* @__PURE__ */ new Int32Array(64),P={cols:0,rows:0},F=0;function ee(e,t,n,r,i){let a=e.x-Math.floor(j[0]*e.px)+1,o=e.y-Math.floor(j[1]*e.py)+1,s=F===16,c=(s?F-1:F++)*4;M[c]=s?Math.min(M[c],t+a):t+a,M[c+1]=s?Math.min(M[c+1],n+o):n+o,M[c+2]=s?Math.max(M[c+2],r+a):r+a,M[c+3]=s?Math.max(M[c+3],i+o):i+o}let I=0,L=[],R={count:1,world:0,sky:-1,epoch:0,far:-1,farPar:/* @__PURE__ */ new Float32Array(2),camRange:/* @__PURE__ */ new Float32Array(2),scroll:/* @__PURE__ */ new Int32Array(16),par:/* @__PURE__ */ new Float32Array(16),z:(/* @__PURE__ */ new Float32Array(8)).fill(-10),frac:/* @__PURE__ */ new Float64Array(16),anchor:/* @__PURE__ */ new Int32Array(16),kind:/* @__PURE__ */ new Uint8Array(8),px:/* @__PURE__ */ new Float64Array(8),py:/* @__PURE__ */ new Float64Array(8),lx:/* @__PURE__ */ new Float64Array(8),ly:/* @__PURE__ */ new Float64Array(8)},z=!1,B=/* @__PURE__ */ new Float32Array(3),te=/* @__PURE__ */ new Float32Array(6),V={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function H(){for(let t of _)for(let n of t.chunks)n.tex&&e.deleteTexture(n.tex),n.aux&&e.deleteTexture(n.aux),n.mat&&e.deleteTexture(n.mat);_=[]}function U(){let e=[{kind:0,z:a.Z.SURFACE,px:1,py:1,lx:0,ly:0}],t=!1,n=null;for(let r of L)(r.px!==1||r.py!==1)&&(r.z>=a.skyZ&&(t=!0),r.z>o&&(!n||r.z>n.z)&&(n=r),e.push({kind:1,z:r.z,px:r.px,py:r.py,lx:r.x,ly:r.y}));for(let t of O)t.px===1&&t.py===1||e.some(e=>e.kind===1&&e.px===t.px&&e.py===t.py&&Math.abs(e.z-t.z)<a.tol)||e.push({kind:1,z:t.z,px:t.px,py:t.py,lx:0,ly:0});if(!t&&!n&&e.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),e.sort((e,t)=>e.z-t.z),e.length>8)for(z||(z=!0,console.warn(`[gbuffer] more than 6 parallax layers: the farthest share the world scroll class`));e.length>8;){let t=e.length-1;for(;t>=0&&e[t].kind!==1;)t--;e.splice(t,1)}R.count=e.length,R.sky=-1,R.far=-1,R.epoch++,R.z.fill(-10);for(let t=0;t<e.length;t++){let r=e[t];R.kind[t]=r.kind,R.px[t]=r.px,R.py[t]=r.py,R.lx[t]=r.lx,R.ly[t]=r.ly,R.par[t*2]=r.px,R.par[t*2+1]=r.py,r.kind===0?R.world=t:r.kind===2&&(R.sky=t),r.kind===1&&(R.z[t]=r.z,n&&r.z===n.z&&(R.far=t))}R.far>=0&&!t&&(R.sky=R.far),R.farPar[0]=R.far>=0?R.px[R.far]:1,R.farPar[1]=R.far>=0?R.py[R.far]:1,R.camRange[0]=n&&R.farPar[0]>0?Math.max(0,Math.round((n.w-(r-2))/R.farPar[0])):0,R.camRange[1]=n&&R.farPar[1]>0?Math.max(0,Math.round((n.h-(i-2))/R.farPar[1])):0}function W(e,t,n,r,i,a){for(let o=r;o<a;o++){let r=o*t;for(let t=n;t<i;t++)if(e[r+t]&255)return 1}return 0}function ne(e,t,n,r,i,a){for(let o=r;o<a;o++){let r=o*t;for(let t=n;t<i;t++){let n=e[r+t];if(n&65280){let e=n&255;if(e>=s&&e<=254)return!0}}}return!1}function G(e,t){return e.byteOffset&3?null:new Uint32Array(e.buffer,e.byteOffset,t)}function K(e){let t=e.src;t?e.of===t.aux&&e.rgba32&&e.rgba32.buffer===t.albedo.buffer||(e.of=t.aux,e.aux32=G(t.aux,e.w*e.h),e.rgba32=G(t.albedo,e.w*e.h)):e.aux32=e.rgba32=e.of=null}function re(e,t,n,r){let i=[],a=/* @__PURE__ */ new Map;for(let o=0;o<n;o++){let n=/* @__PURE__ */ new Map,s=0;for(;s<t;){if(!(e[o*t+s]&1)){s++;continue}let c=s;for(;c<t&&e[o*t+c]&1&&c-s<r;)c++;let l=s*4096+c,u=a.get(l);if(u&&u[3]<r)u[3]++,n.set(l,u);else{let e=[s,o,c-s,1];i.push(e),n.set(l,e)}s=c}a=n}return i}function ie(t,n,r){let i=t.src;if(!i)return;e.pixelStorei(e.UNPACK_ROW_LENGTH,t.w),e.pixelStorei(e.UNPACK_SKIP_PIXELS,n.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,n.cy);let a=r?r.get(n.cw*8192+n.ch):null;if(a&&a.length){let t=a.pop();n.tex=t[0],n.aux=t[1],e.bindTexture(e.TEXTURE_2D,n.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RGBA,e.UNSIGNED_BYTE,i.albedo),e.bindTexture(e.TEXTURE_2D,n.aux),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RGBA,e.UNSIGNED_BYTE,i.aux),V.reused++}else n.tex=mr(e,{width:n.cw,height:n.ch,data:i.albedo}),n.aux=mr(e,{width:n.cw,height:n.ch,data:i.aux}),V.created++;let o=i.mat;o&&o.length>=t.w*t.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),n.mat?(e.bindTexture(e.TEXTURE_2D,n.mat),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.cw,n.ch,e.RG,e.UNSIGNED_BYTE,o)):n.mat=mr(e,{width:n.cw,height:n.ch,...l,data:o}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),x=!0,T(t,n.cx,n.cy,n.cx+n.cw,n.cy+n.ch)),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),V.uploads++}function ae(e){if(v&&!v.has(e.name)&&e.src){for(let t of e.chunks)if(!t.tex)return;e.src=e.aux32=e.rgba32=e.of=null}}function oe(e){e.target&&e.target.dispose(),e.target=null,e.t=null,e.shown=!1}function se(e,t,n){let a=e.x-Math.floor(t[0]*e.px)+1,o=e.y-Math.floor(t[1]*e.py)+1;return a<r+n&&o<i+n&&a+e.w>-n&&o+e.h>-n}function ce(e,t){let n=0x811c9dc5;for(let r=0;r<O.length;r++){let i=O[r];i.shown&&se(i,e,t)&&(n=Math.imul(n^i.epoch,16777619),n=Math.imul(n^Math.floor(e[0]*i.px),16777619),n=Math.imul(n^Math.floor(e[1]*i.py),16777619))}return n&0x3fffffff}function le(e,t,n,r,i){let a=e.x-Math.floor(j[0]*e.px),o=e.y-Math.floor(j[1]*e.py);for(let s of _){if(s===e)continue;let c=a-s.x+Math.floor(j[0]*s.px),l=o-s.y+Math.floor(j[1]*s.py);if(K(s),s.light.covers(t+c,n+l,r+c,i+l,s.aux32,s.rgba32))return!0}for(let e of O){let s=a-e.x+Math.floor(j[0]*e.px),c=o-e.y+Math.floor(j[1]*e.py);if(e.shown&&t+s<e.w&&n+c<e.h&&r+s>0&&i+c>0)return!0}return!1}function ue(e){let t=0x811c9dc5;for(let n=0;n<_.length;n++){let r=_[n];t=Math.imul(t^Math.floor(e[0]*r.px),16777619),t=Math.imul(t^Math.floor(e[1]*r.py),16777619)}return t&0x3fffffff}let de={data:/* @__PURE__ */ new Uint8Array,cols:0,rows:0,covers(e,t,n,r){for(let i=0;i<_.length;i++){let a=_[i];if(a.light.covers(e-a.ox,t-a.oy,n-a.ox,r-a.oy,a.aux32,a.rgba32))return!0}for(let i=0;i<O.length;i++){let a=O[i],o=a.bx+q[3],s=a.by+q[3];if(a.shown&&e<o+a.w&&t<s+a.h&&n>o&&r>s)return!0}return!1}},q=(/* @__PURE__ */ new Int32Array(4)).fill(-1);function fe(e,t){let n=r+2*t,a=i+2*t,o=Math.ceil(n/16),s=Math.ceil(a/16);de.data.length===o*s?de.data.fill(0):de.data=new Uint8Array(o*s),de.cols=o,de.rows=s;let c=de.data,l=(e,t,n,r)=>{for(let i=Math.max(0,t>>4);i<=Math.min(s-1,t+r-1>>4);i++)for(let t=Math.max(0,e>>4);t<=Math.min(o-1,e+n-1>>4);t++)c[i*o+t]=1};for(let r=0;r<_.length;r++){let i=_[r],o=i.light,s=i.ox=i.x-Math.floor(e[0]*i.px)+1+t,c=i.oy=i.y-Math.floor(e[1]*i.py)+1+t,u=Math.max(0,Math.floor(-s/16)),d=Math.min(o.cols-1,Math.floor((n-1-s)/16)),f=Math.max(0,Math.floor(-c/16)),p=Math.min(o.rows-1,Math.floor((a-1-c)/16));for(let e=f;e<=p;e++)for(let t=u;t<=d;t++)o.at(t,e,i.aux32,i.rgba32)!==0&&l(s+t*16,c+e*16,16,16)}for(let e=0;e<O.length;e++)O[e].shown&&l(O[e].bx+t,O[e].by+t,O[e].w,O[e].h)}function pe(e){let t=e[0],n=e[1];for(let e=0;e<R.count;e++){if(R.kind[e]===2){R.frac[e*2]=0,R.frac[e*2+1]=0,R.anchor[e*2]=0,R.anchor[e*2+1]=0,R.scroll[e*2]=-1,R.scroll[e*2+1]=-1;continue}let r=t*R.px[e],i=n*R.py[e],a=Math.floor(r),o=Math.floor(i);R.frac[e*2]=Math.round((r-a)*4096)/4096,R.frac[e*2+1]=Math.round((i-o)*4096)/4096,R.scroll[e*2]=a-R.lx[e]-1,R.scroll[e*2+1]=o-R.ly[e]-1,R.anchor[e*2]=Q(R.scroll[e*2]),R.anchor[e*2+1]=Q(R.scroll[e*2+1])}}function me(t,n,r,i,a){let o=0;for(let s=0;s<O.length;s++){let c=O[s],l=c.t,u=c.x-Math.floor(t*c.px)+1+a,d=c.y-Math.floor(n*c.py)+1+a,f=c.shown&&!!l&&u<r&&d<i&&u+c.w>0&&d+c.h>0;a===0&&(c.bx=u,c.by=d,c.seen=f),f&&l&&(o===0&&(e.useProgram(g.program),e.uniform2f(g.loc.u_bufSize,r,i),e.uniform1i(g.loc.u_hasMat,1)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l.albedo),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.aux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,l.mat),e.uniform4f(g.loc.u_rect,u,d,u+c.w,d+c.h),e.uniform2i(g.loc.u_off,u,d),e.drawArrays(e.TRIANGLE_STRIP,0,4),o++)}return o}function he(t,n,r,i,a){let o=0;for(let s=0;s<t.chunks.length;s++){let c=t.chunks[s];if(!c.tex)continue;let l=n+c.cx,u=r+c.cy;l>=i||u>=a||l+c.cw<=0||u+c.ch<=0||(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,c.tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,c.aux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,c.mat||d),e.uniform1i(g.loc.u_hasMat,+!!c.mat),e.uniform4f(g.loc.u_rect,l,u,l+c.cw,u+c.ch),e.uniform2i(g.loc.u_off,l,u),e.drawArrays(e.TRIANGLE_STRIP,0,4),o++)}return o}function ge(t,n,r,i,a){if(!_.length)return 0;let o=0;e.useProgram(g.program),e.uniform2f(g.loc.u_bufSize,r,i);for(let e=0;e<_.length;e++){let s=_[e];o+=he(s,s.x-Math.floor(t*s.px)+1+a,s.y-Math.floor(n*s.py)+1+a,r,i)}return o}function _e(e){for(let t=0;t<_.length;t++)if(_[t].name===e)return _[t];return null}function et(e){if(e.px!==1||e.py!==1){for(let t=0;t<R.count;t++)if(R.kind[t]===1&&R.z[t]===Math.fround(e.z)&&R.px[t]===e.px&&R.py[t]===e.py)return t}return R.world}return{target:u,get albedo(){return u.tex[0]},get aux(){return u.tex[1]},get mat(){return u.tex[2]},get hasMat(){return x||O.length>0},heldNow(e){let t=!1;e[0]=S[0],e[1]=S[1];for(let n=0;n<O.length;n++){let r=O[n];r.shown&&(r.mats?(e[0]|=r.mats[0],e[1]|=r.mats[1]):t=!0)}return t},get still(){return p&&f?f:u.tex[1]},get wideTarget(){return y},classes:R,setLayers:function(n,r){let i=/* @__PURE__ */ new Map;for(let t of _)for(let n of t.chunks){if(n.mat&&=(e.deleteTexture(n.mat),null),!n.tex||!n.aux)continue;let t=n.cw*8192+n.ch,r=i.get(t);r||i.set(t,r=[]),r.push([n.tex,n.aux])}_=[],x=!1,v=r&&r.keep?new Set(r.keep):null;let a=Math.min(t.maxTextureSize,4096),o=Math.max(1,Math.floor(a/128));V.reused=0,V.created=0,V.uploads=0,V.bytes=0,V.fullBytes=0,V.chunks=0;for(let e of n||[]){let t=e&&e.width|0,n=e&&e.height|0;if(!(t>0&&n>0)||!e.albedo||!e.aux||e.albedo.length<t*n*4||e.aux.length<t*n*4){r&&r.restore&&e&&e.albedo==null&&e.aux==null||console.warn(`[gbuffer] skipping malformed layer "${e&&e.name}"`);continue}let s=Math.ceil(t/128),l=Math.ceil(n/128),u=new Uint8Array(s*l),d=G(e.aux,t*n),f=0;for(let e=0;e<l;e++)for(let r=0;r<s;r++){let i=d?W(d,t,r*128,e*128,Math.min(t,r*128+128),Math.min(n,e*128+128)):1;u[e*s+r]=i,i&1&&f++}let p=[];if(f>=.8*s*l){for(let e=0;e<n;e+=a)for(let r=0;r<t;r+=a)p.push({tex:null,aux:null,cx:r,cy:e,cw:Math.min(a,t-r),ch:Math.min(a,n-e)});for(let e=0;e<u.length;e++)u[e]|=4}else for(let[e,r,i,a]of re(u,s,l,o)){let o=e*128,c=r*128;p.push({tex:null,aux:null,cx:o,cy:c,cw:Math.min(t,o+i*128)-o,ch:Math.min(n,c+a*128)-c});for(let t=r;t<r+a;t++)for(let n=e;n<e+i;n++)u[t*s+n]|=4}let m={name:e.name,z:e.z,px:e.parallax?e.parallax[0]:1,py:e.parallax?e.parallax[1]:1,x:e.x||0,y:e.y||0,w:t,h:n,chunks:p,src:e,cols:s,rows:l,cells:u,rev:++A,light:mi(t,n,c),aux32:null,rgba32:null,of:null,ox:0,oy:0,mats:new Int32Array(s*l*2)};for(let e of p)V.bytes+=e.cw*e.ch*8,ie(m,e,i);V.fullBytes+=t*n*8,V.chunks+=p.length,_.push(m)}for(let t of i.values())for(let n of t)e.deleteTexture(n[0]),e.deleteTexture(n[1]);for(let e of _){K(e);for(let t=0;t<e.light.rows;t++)for(let n=0;n<e.light.cols;n++)e.light.at(n,t,e.aux32,e.rgba32)}F=0;for(let e of _)ae(e);E(),V.layers=_.length,_.sort((e,t)=>t.z-e.z),L=(n||[]).map(e=>({z:e.z,px:e.parallax?e.parallax[0]:1,py:e.parallax?e.parallax[1]:1,x:e.x||0,y:e.y||0,w:e.width|0,h:e.height|0})),U(),I++,e.bindTexture(e.TEXTURE_2D,null)},get pending(){return 0},updateLayerRect:function(t,n,r,i,a){let o=_e(t);if(!o){let e=`unknown `+t;return D.has(e)||(D.add(e),console.warn(`[gbuffer] updateLayerRect("${t}"): no such layer in the set given to setLayers (${_.length?_.map(e=>e.name).join(`, `):`none`}) — nothing was drawn. A layer that is empty when the scene is baked is left out: bake with the layer's \`keep: true\` (or bakeScene's \`keepEmpty: true\`) to paint it later.`)),!1}let s=o.src;if(!s)return D.has(t)||(D.add(t),console.warn(`[gbuffer] updateLayerRect("${t}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let c=Math.max(0,Math.floor(n)),u=Math.max(0,Math.floor(r)),d=Math.min(o.w,Math.ceil(n+i)),f=Math.min(o.h,Math.ceil(r+a));if(d<=c||f<=u)return!0;o.rev=++A,K(o),o.light.touch(c,u,d,f,o.aux32,o.rgba32)||o.light.moved&&le(o,c,u,d,f)?I++:o.light.moved&&ee(o,c,u,d,f);let p=!1,m=G(s.aux,o.w*o.h);for(let e=Math.floor(u/128);e<=Math.floor((f-1)/128);e++)for(let t=Math.floor(c/128);t<=Math.floor((d-1)/128);t++){let n=e*o.cols+t,r=o.cells[n]&4,i=t*128,a=e*128,s=Math.min(o.w,i+128)-i,c=Math.min(o.h,a+128)-a,l=m?W(m,o.w,i,a,i+s,a+c):1;if(o.cells[n]=l|r,!r&&l&1){let e={tex:null,aux:null,cx:i,cy:a,cw:s,ch:c};ie(o,e,null),p=!0,o.chunks.push(e),o.cells[n]|=4,V.chunks++,V.bytes+=s*c*8}}e.pixelStorei(e.UNPACK_ROW_LENGTH,o.w);for(let t=0;t<o.chunks.length;t++){let n=o.chunks[t];if(!n.tex||!n.aux)continue;let r=Math.max(c,n.cx),i=Math.max(u,n.cy),a=Math.min(d,n.cx+n.cw),m=Math.min(f,n.cy+n.ch);if(a<=r||m<=i)continue;e.pixelStorei(e.UNPACK_SKIP_PIXELS,r),e.pixelStorei(e.UNPACK_SKIP_ROWS,i),e.bindTexture(e.TEXTURE_2D,n.tex),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RGBA,e.UNSIGNED_BYTE,s.albedo),e.bindTexture(e.TEXTURE_2D,n.aux),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RGBA,e.UNSIGNED_BYTE,s.aux);let h=s.mat;h&&h.length>=o.w*o.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),n.mat?(e.bindTexture(e.TEXTURE_2D,n.mat),e.texSubImage2D(e.TEXTURE_2D,0,r-n.cx,i-n.cy,a-r,m-i,e.RG,e.UNSIGNED_BYTE,h)):(e.pixelStorei(e.UNPACK_SKIP_PIXELS,n.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,n.cy),n.mat=mr(e,{width:n.cw,height:n.ch,...l,data:h}),x=!0,T(o,n.cx,n.cy,n.cx+n.cw,n.cy+n.ch),p=!0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),T(o,r,i,a,m)&&(p=!0))}return p&&E(),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.bindTexture(e.TEXTURE_2D,null),V.rectUploads++,!0},setLive:function(e){let t=()=>{let e=``;for(let t=0;t<R.count;t++)e+=`${R.kind[t]},${R.z[t]},${R.px[t]},${R.py[t]};`;return e};O=e;let n=t();return U(),t()!==n},freeLive:oe,refreshLive:function(t){let n=0,r=!1;for(let i=0;i<O.length;i++){let a=O[i];if(a.dirty&&!a.failed){a.dirty=!1,r=!0;try{if(!a.target||!a.t){let t=a.target=gr(e,{width:a.w,height:a.h,depth:a.depth,attachments:[{},{},a.shade?{}:l]});a.t={fbo:t.fbo,albedo:t.tex[0],aux:t.tex[1],mat:t.tex[2],w:a.w,h:a.h,fresh:!0}}if(t(),a.target.bind(),a.t.fresh||!a.keep){for(let t=0;t<3;t++)e.clearBufferfv(e.COLOR,t,pc);a.depth&&(e.depthMask(!0),e.clearBufferfv(e.DEPTH,0,fc),e.depthMask(!1))}a.draw(e,a.t),a.t.fresh=!1,a.shown=!0,a.epoch=++k,n++}catch(e){a.failed=!0,a.shown=!1,console.warn(`[gbuffer] live layer "${a.name}": draw() threw, the layer is switched off.`,e)}e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0)}}return r&&t(),n},liveHash:ce,emissiveInView:function(e,t=0){for(let n=0;n<_.length;n++){let a=_[n],o=a.x-Math.floor(e[0]*a.px)+1,s=a.y-Math.floor(e[1]*a.py)+1,c=Math.max(0,Math.floor((-t-o)/128)),l=Math.min(a.cols-1,Math.floor((r+t-1-o)/128)),u=Math.max(0,Math.floor((-t-s)/128)),d=Math.min(a.rows-1,Math.floor((i+t-1-s)/128));for(let e=u;e<=d;e++)for(let t=c;t<=l;t++){let n=e*a.cols+t,r=a.cells[n];if(r&1){if(!(r&8)){let i=a.src,o=i?G(i.aux,a.w*a.h):null,s=!o||ne(o,a.w,t*128,e*128,Math.min(a.w,t*128+128),Math.min(a.h,e*128+128));r=a.cells[n]=r|8|(s?2:0)}if(r&2)return!0}}}for(let n=0;n<O.length;n++){let r=O[n];if(r.shown&&se(r,e,t)&&(!r.glows||r.glows()))return!0}return!1},lightSeen:function(e,t){let n=ue(e),r=O.length?ce(e,t):0;for(let e=0;e<_.length;e++)K(_[e]);return(q[0]!==n||q[1]!==I||q[2]!==r||q[3]!==t)&&(q[0]=n,q[1]=I,q[2]=r,q[3]=t,fe(e,t)),de},askBatch:function(e,t,n){if(F!==0){for(let e=0;e<F*4;e++)N[e]=M[e]+n;P.cols=Math.ceil((r+2*n)/16),P.rows=Math.ceil((i+2*n)/16),e.loudIn(N,F,Math.floor(t[0])-1-n,Math.floor(t[1])-1-n,P)&&I++,F=0}},get lightStamp(){return I},scrollHash:ue,render:function(t,n){let a=j[0]=t.camF[0],o=j[1]=t.camF[1],s=0;pe(t.camF),u.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,uc),e.clearBufferfv(e.COLOR,1,dc),e.clearBufferfv(e.COLOR,2,pc),e.clearBufferfv(e.DEPTH,0,fc),e.useProgram(h.program),e.uniform2f(h.loc.u_view,r-2,i-2),e.uniform3fv(h.loc.u_top,t.skyTop),e.uniform3fv(h.loc.u_bottom,t.skyBottom),e.uniform3fv(h.loc.u_glowColor,t.skyGlowColor),B[0]=t.skyGlow[0]*(r-2),B[1]=t.skyGlow[1]*(i-2),B[2]=t.skyGlow[2]*(i-2),e.uniform3fv(h.loc.u_glow,B);let c=R.sky>=0?R.sky:R.world;e.uniform2i(h.loc.u_scroll,R.scroll[c*2],R.scroll[c*2+1]);let l=R.kind[c]===2;return te[0]=l?1:R.px[c],te[1]=l?1:R.py[c],te[2]=l?0:R.camRange[0],te[3]=l?0:R.camRange[1],te[4]=t.skyGlowPar||0,te[5]=t.skyGlowParY||0,e.uniform2fv(h.loc.u_par,te,0,2),e.uniform2fv(h.loc.u_camRange,te,2,2),e.uniform2fv(h.loc.u_glowPar,te,4,2),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),s++,s+=ge(a,o,r,i,0),(p=!!n&&t.rimCol[3]>.5&&t.rimP[2]>.5)&&m(),n&&O.length&&(s+=me(a,o,r,i,0)),n&&n.flush(Math.floor(a)-1,Math.floor(o)-1,r,i)>0&&s++,e.disable(e.DEPTH_TEST),e.depthMask(!1),s},renderWide:function(t,n,a){y&&b===a||(y&&y.dispose(),y=gr(e,{width:r+2*a,height:i+2*a,depth:!0,attachments:[{},{}]}),b=a);let o=t.camF[0],s=t.camF[1],c=r+2*a,l=i+2*a;y.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,uc),e.clearBufferfv(e.COLOR,1,dc),e.clearBufferfv(e.DEPTH,0,fc),e.bindVertexArray(null);let u=ge(o,s,c,l,a);return n&&O.length&&(u+=me(o,s,c,l,a)),n&&n.redraw(Math.floor(o)-1-a,Math.floor(s)-1-a,c,l)>0&&u++,e.disable(e.DEPTH_TEST),e.depthMask(!1),u},planeOf:_e,classOf:et,drawPlane:function(t,n,r,i){i.bind(),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.clearBufferfv(e.COLOR,0,uc),e.clearBufferfv(e.COLOR,1,dc),e.bindVertexArray(null),e.useProgram(g.program),e.uniform2f(g.loc.u_bufSize,i.width,i.height),he(t,-n,-r,i.width,i.height)},freeWide(){y&&(y.dispose(),y=null,b=0)},stats:V,layerNames:()=>_.map(e=>e.name).concat(O.map(e=>e.name)),scrollClasses(){let e=[];for(let t of _)e.push({name:t.name,z:t.z,px:t.px,py:t.py,x:t.x,y:t.y,w:t.w,h:t.h,cls:et(t),kind:t.px===1&&t.py===1?`world`:`layer`});for(let t of O){let n=t.px===1&&t.py===1,r=R.world,i=a.tol;if(!n)for(let e=0;e<R.count;e++)R.kind[e]===1&&R.px[e]===t.px&&R.py[e]===t.py&&Math.abs(R.z[e]-t.z)<i&&(i=Math.abs(R.z[e]-t.z),r=e);e.push({name:t.name,z:t.z,px:t.px,py:t.py,x:t.x,y:t.y,w:t.w,h:t.h,cls:r,kind:n?`world`:`layer`,live:!0})}return R.sky>=0&&e.push({name:`sky`,z:1,px:R.kind[R.sky]===2?0:R.px[R.sky],py:R.kind[R.sky]===2?0:R.py[R.sky],x:0,y:0,w:0,h:0,cls:R.sky,kind:`sky`}),e},describe:()=>_.map(e=>({name:e.name,w:e.w,h:e.h,kept:!!e.src,chunks:e.chunks.map(e=>[e.cx,e.cy,e.cw,e.ch,+!!e.tex])})),dispose(){H();for(let e of O)oe(e);y&&y.dispose(),u.dispose(),e.deleteTexture(d),f&&e.deleteTexture(f),e.deleteProgram(h.program),e.deleteProgram(g.program)}}}const hc=i(r(`brush`,`z occ emis nx ny ztest mat ao`)),gc=i(r(`blit`,`flipX zShift`));var _c=class{constructor(e,t){this.w=e|0,this.h=t|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=oi(fi.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.lift=0,this.relief=null,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null,this.quiet=null}brush(e){return hc(e),e.z!==void 0&&(this.zb=e.z>=.97?255:oi(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=on(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),this.matId===0&&this.ao===0||this.mat||(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||=new Uint8Array(this.w*this.h*2)}inside(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}has(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h&&this.aux[(t*this.w+e)*4]!==0}zAt(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h?this.aux[(t*this.w+e)*4]:0}colorAt(e,t){if(!this.inside(e,t))return 0;let n=(t*this.w+e)*4;return this.albedo[n]<<16|this.albedo[n+1]<<8|this.albedo[n+2]}isEdge(e,t,n,r){return this.has(e,t)&&!this.has(e+n,t+r)}matAt(e,t){return this.mat&&e>=0&&t>=0&&e<this.w&&t<this.h?this.mat[(t*this.w+e)*2]:0}aoAt(e,t){return this.mat&&e>=0&&t>=0&&e<this.w&&t<this.h?this.mat[(t*this.w+e)*2+1]:0}clearAbove(e,t,n=8){let r=0;for(;r<n&&!this.has(e,t-1-r);)r++;return r}put(e,t,n){if(e|=0,t|=0,e<0||t<0||e>=this.w||t>=this.h)return;let r=(t*this.w+e)*4,i=this.aux[r],a=this.relief,o=this.zb,s=this.lift;if(this.ztest&&i!==0&&i<o){let e=a===null?0:a[r>>2];if(e>>8!==i||o+s>i+(e&255)-128){this.rejected++;return}s+=o-i,o=i}let c=this.albedo,l=this.aux;c[r]=n>>16&255,c[r+1]=n>>8&255,c[r+2]=n&255,c[r+3]=this.occ,l[r]=o,l[r+1]=this.emis,l[r+2]=this.nx,l[r+3]=this.ny,s===0?a!==null&&(a[r>>2]=0):(a??(this.relief=new Uint16Array(this.w*this.h)))[r>>2]=o<<8|s+128;let u=this.mat;u!==null&&(u[r>>1]=this.matId,u[(r>>1)+1]=this.ao)}tint(e,t,n){if(!this.has(e,t))return;let r=(t*this.w+e)*4;this.albedo[r]=n>>16&255,this.albedo[r+1]=n>>8&255,this.albedo[r+2]=n&255}setEmis(e,t,n){this.has(e,t)&&(this.aux[(t*this.w+e)*4+1]=n&255)}setNormal(e,t,n,r){if(!this.has(e,t))return;let i=(t*this.w+e)*4;this.aux[i+2]=Math.round(n*127+128),this.aux[i+3]=Math.round(r*127+128)}setMat(e,t,n){if(!this.has(e,t))return;let r=on(n);(r!==0||this.mat)&&(this.needMat()[(t*this.w+e)*2]=r)}setAo(e,t,n,r=!1){if(!this.has(e,t))return;let i=n<0?0:n>255?255:n|0;if(i===0&&!this.mat)return;let a=this.needMat(),o=(t*this.w+e)*2+1;a[o]=r&&a[o]>i?a[o]:i}erase(e,t){if(!this.inside(e,t))return;let n=(t*this.w+e)*4;this.albedo[n]=this.albedo[n+1]=this.albedo[n+2]=this.albedo[n+3]=0,this.aux[n]=this.aux[n+1]=0,this.aux[n+2]=this.aux[n+3]=128,this.mat&&(this.mat[n>>1]=0,this.mat[(n>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,t,n,r,i){e|=0,t|=0,n|=0,r|=0;let a=Math.max(0,e),o=Math.max(0,t),s=Math.min(this.w,e+n),c=Math.min(this.h,t+r);for(let e=o;e<c;e++)for(let t=a;t<s;t++)this.put(t,e,i);return this}hline(e,t,n,r){if(t<e){let n=e;e=t,t=n}for(let i=e|0;i<=(t|0);i++)this.put(i,n,r);return this}vline(e,t,n,r){if(n<t){let e=t;t=n,n=e}for(let i=t|0;i<=(n|0);i++)this.put(e,i,r);return this}line(e,t,n,r,i,a=1){if(!(a>=0&&a<=1024))throw RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${a} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+t+n+r))throw RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${t}) → (${n}, ${r})`);if(a>1.5)return this.capsule(e,t,n,r,a/2,a/2,i);e=Math.round(e),t=Math.round(t),n=Math.round(n),r=Math.round(r);let o=Math.abs(n-e),s=-Math.abs(r-t),c=e<n?1:-1,l=t<r?1:-1,u=o+s;for(;this.put(e,t,i),e!==n||t!==r;){let n=2*u;n>=s&&(u+=s,e+=c),n<=o&&(u+=o,t+=l)}return this}disc(e,t,n,r){return this.ellipse(e,t,n,n,r)}ellipse(e,t,n,r,i){if(n<=0||r<=0)return this;if(!(n<=4096&&r<=4096))throw RangeError(`PixelBuf.ellipse: radius ${Math.max(n,r)} (a colour passed as a size?)`);let a=Math.max(0,Math.floor(e-n)),o=Math.min(this.w-1,Math.ceil(e+n)),s=Math.max(0,Math.floor(t-r)),c=Math.min(this.h-1,Math.ceil(t+r));for(let l=s;l<=c;l++)for(let s=a;s<=o;s++){let a=(s+.5-e)/n,o=(l+.5-t)/r;a*a+o*o<=1&&this.put(s,l,i)}return this}ellipseRot(e,t,n,r,i,a){if(n<=0||r<=0)return this;let o=Math.cos(i),s=Math.sin(i);if(!(n<=4096&&r<=4096))throw RangeError(`PixelBuf.ellipseRot: radius ${Math.max(n,r)} (a colour passed as a size?)`);let c=Math.sqrt(n*n*o*o+r*r*s*s),l=Math.sqrt(n*n*s*s+r*r*o*o),u=Math.max(0,Math.floor(t-l)),d=Math.min(this.h-1,Math.ceil(t+l)),f=Math.max(0,Math.floor(e-c)),p=Math.min(this.w-1,Math.ceil(e+c));for(let i=u;i<=d;i++)for(let c=f;c<=p;c++){let l=c+.5-e,u=i+.5-t,d=(l*o+u*s)/n,f=(-l*s+u*o)/r;d*d+f*f<=1&&this.put(c,i,a)}return this}paintRotated(e,t,n,r,i,a){let o=Math.cos(n),s=Math.sin(n),c=Math.abs(r*o)+Math.abs(i*s),l=Math.abs(r*s)+Math.abs(i*o),u=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c)),f=Math.max(0,Math.floor(t-l)),p=Math.min(this.h-1,Math.ceil(t+l));for(let n=f;n<=p;n++)for(let c=u;c<=d;c++){let l=c+.5-e,u=n+.5-t,d=l*o+u*s,f=-l*s+u*o;if(d<-r||d>r||f<-i||f>i)continue;let p=a(d,f,c,n);p>=0&&this.put(c,n,p)}return this}capsule(e,t,n,r,i,a,o){let s=Math.max(i,a);if(!(s<=4096))throw RangeError(`PixelBuf.capsule: radius ${s} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,n)-s)),l=Math.min(this.w-1,Math.ceil(Math.max(e,n)+s)),u=Math.max(0,Math.floor(Math.min(t,r)-s)),d=Math.min(this.h-1,Math.ceil(Math.max(t,r)+s)),f=n-e,p=r-t,m=f*f+p*p||1e-6;for(let n=u;n<=d;n++)for(let r=c;r<=l;r++){let s=r+.5-e,c=n+.5-t,l=(s*f+c*p)/m;l=l<0?0:l>1?1:l;let u=s-f*l,d=c-p*l,h=i+(a-i)*l;u*u+d*d<=h*h&&this.put(r,n,o)}return this}poly(e,t){let n=e.length;if(n<3)return this;let r=1/0,i=-1/0;for(let t of e)t[1]<r&&(r=t[1]),t[1]>i&&(i=t[1]);let a=Math.max(0,Math.floor(r)),o=Math.min(this.h-1,Math.ceil(i)),s=[];for(let r=a;r<=o;r++){let i=r+.5;s.length=0;for(let t=0,r=n-1;t<n;r=t++){let n=e[t][1],a=e[r][1];(n<=i&&a>i||a<=i&&n>i)&&s.push(e[t][0]+(i-n)/(a-n)*(e[r][0]-e[t][0]))}s.sort((e,t)=>e-t);for(let e=0;e+1<s.length;e+=2){let n=Math.ceil(s[e]-.5),i=Math.floor(s[e+1]-.5);for(let e=n;e<=i;e++)this.put(e,r,t)}}return this}tri(e,t,n,r,i,a,o){return this.poly([[e,t],[n,r],[i,a]],o)}strip(e,t,n){let r=e.length;for(let i=0;i+1<r;i++){let a=i/(r-1),o=(i+1)/(r-1),s=typeof t==`function`?t(a):t,c=typeof t==`function`?t(o):t,l=typeof n==`function`?n(a,e[i][0],e[i][1]):n;s<=1.5&&c<=1.5?this.line(e[i][0],e[i][1],e[i+1][0],e[i+1][1],l,1):this.capsule(e[i][0],e[i][1],e[i+1][0],e[i+1][1],s/2,c/2,l)}return this}paintRect(e,t,n,r,i){let a=Math.max(0,e|0),o=Math.max(0,t|0),s=Math.min(this.w,e+n|0),c=Math.min(this.h,t+r|0);for(let e=o;e<c;e++)for(let t=a;t<s;t++){let n=i(t,e);n>=0&&this.put(t,e,n)}return this}recolorRect(e,t,n,r,i){let a=Math.max(0,e|0),o=Math.max(0,t|0),s=Math.min(this.w,e+n|0),c=Math.min(this.h,t+r|0),l=this.albedo,u=this.aux,d=this.w;for(let e=o;e<c;e++)for(let t=a;t<s;t++){let n=(e*d+t)*4;if(u[n]===0)continue;let r=i(t,e,l[n]<<16|l[n+1]<<8|l[n+2]);r>=0&&(l[n]=r>>16&255,l[n+1]=r>>8&255,l[n+2]=r&255)}return this}computeNormals(e,t,n,r,i=2,a=10){let o=Math.max(0,e|0),s=Math.max(0,t|0),c=Math.min(this.w,e+n|0),l=Math.min(this.h,t+r|0),u=this.aux,d=this.w,f=this.h;for(let e=s;e<l;e++)for(let t=o;t<c;t++){let n=(e*d+t)*4,r=u[n];if(r===0)continue;let o=0,s=0;for(let n=-i;n<=i;n++)for(let c=-i;c<=i;c++){if(c===0&&n===0)continue;let i=t+c,l=e+n,p=!0;if(i>=0&&l>=0&&i<d&&l<f){let e=u[(l*d+i)*4];p=e===0||e>r+a}if(p){let e=1/Math.hypot(c,n);o+=c*e*e,s+=n*e*e}}let c=Math.hypot(o,s);if(c>1e-4){let e=Math.min(1,c/i)/c;u[n+2]=Math.round(o*e*127+128),u[n+3]=Math.round(s*e*127+128)}}return this}blit(e,t,n,r={}){gc(r);let i=!!r.flipX,a=r.zShift|0,o=e.mat,s=o?this.needMat():this.mat;for(let r=0;r<e.h;r++){let c=r+n;if(!(c<0||c>=this.h))for(let n=0;n<e.w;n++){let l=(i?e.w-1-n:n)+t;if(l<0||l>=this.w)continue;let u=(r*e.w+n)*4,d=e.aux[u];if(d===0)continue;let f=Math.max(1,Math.min(255,d+a)),p=(c*this.w+l)*4,m=this.aux[p];m!==0&&m<f||(this.albedo[p]=e.albedo[u],this.albedo[p+1]=e.albedo[u+1],this.albedo[p+2]=e.albedo[u+2],this.albedo[p+3]=e.albedo[u+3],this.aux[p]=f,this.aux[p+1]=e.aux[u+1],this.aux[p+2]=i?256-e.aux[u+2]:e.aux[u+2],this.aux[p+3]=e.aux[u+3],s&&(s[p>>1]=o?o[u>>1]:0,s[(p>>1)+1]=o?o[(u>>1)+1]:0))}}return this}toLayer(e,t,n=[1,1],r=0,i=0){let a={name:e,z:t,parallax:n,x:r,y:i,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};if(this.mat)a.mat=this.mat;else{let e=null;Object.defineProperty(a,"mat",{get:()=>e??this.mat??void 0,set:t=>{e=t},enumerable:!1,configurable:!0})}return a}};const el=`${hi}
${na}
${ta}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform vec2 u_gain;     // x = emissive gain on the play plane, y = gain of background emitters
out vec4 o;
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  float z = zb / 255.0;
  if (zb < 0.5 || zb > 254.5 || z < PLAY_Z_MIN) { o = vec4(0.0); return; }   // empty, sky, framing foreground
  // play range [FRONT-0.05, WALL]: full gain; behind it the gain falls to bgGain within 0.06 z
  float back = smoothstep(PLAY_Z_MAX + 0.005, PLAY_Z_MAX + 0.06, z);
  float emis = aux.g * 4.0;                                   // 255 → 4× albedo radiance
  float ob = floor(alb.a * 255.0 + 0.5);
  bool own = ob > 0.5 && ob < 15.5;                           // batch.js emisGI: its own light level, no occlusion
  if (own) emis = emis > 0.0 ? (ob - 1.0) * (4.0 / 14.0) : 0.0;
  vec3 rad = srgbToLinear(alb.rgb) * (emis * mix(u_gain.x, u_gain.y, back));
  float occ = z <= PLAY_Z_MAX + 0.02 ? (own ? 0.0 : alb.a) : (emis > 0.0 ? -1.0 : 0.0);
  o = vec4(rad, occ);
}
`,tl=`${hi}
flat in vec4 v_light;
flat in vec3 v_rad;
flat in vec2 v_half;
out vec4 o;
void main() {
  vec2 q = gl_FragCoord.xy - v_light.xy;
  float hh = dot(v_half, v_half);
  if (hh > 0.0) q -= v_half * clamp(dot(q, v_half) / hh, -1.0, 1.0);   // to the nearest point of the segment
  float r2 = dot(q, q) / (v_light.z * v_light.z);
  if (r2 > 1.0) discard;
  // soft: radiance (1 − ρ²)² × 3 (the same flux as the flat disc): no rim where the fluence would step
  float w = v_light.w > 0.5 ? 3.0 * (1.0 - r2) * (1.0 - r2) : 1.0;
  o = vec4(v_rad * w, 0.0);
}
`,nl=.3,rl=(e,t)=>e.lampGain>0&&t.kind>0&&t.kind<4,il=e=>Math.min(4,Math.max(1.5,e*.04)),al=e=>Math.min(32,Math.max(4,e*.3));function ol(e,t){let n=Math.sqrt(e.ux*e.ux+e.uy*e.uy),r=Math.sqrt(e.vx*e.vx+e.vy*e.vy),i=Math.max(n,r,1),a=Math.min(32,Math.max(8,.4*Math.abs(e.ux*e.vy-e.uy*e.vx)/i)),o=Math.max(0,.5-a/i);return t[0]=(n>=r?e.ux:e.vx)*o,t[1]=(n>=r?e.uy:e.vy)*o,a}const sl=/* @__PURE__ */ new Float64Array(2);function cl(e,t){let n=il(t),r=Math.max(n,t/9);return Math.min(1,Math.asin(n/r)/Math.atan((e+n)/r))}function ll(e,t,n){let r=n.width,i=n.height,a=gr(e,{width:r,height:i,attachments:[{...ei(e,t),filter:e.NEAREST}]}),o=lr(e,cr,el,`extract`);e.useProgram(o.program),e.uniform1i(o.loc.u_albedo,0),e.uniform1i(o.loc.u_aux,1);let s=lr(e,`#version 300 es
precision highp float;
layout(location = 0) in vec4 a_light;   // x, y (buffer px), disc radius, 1 = soft (radiance falls off to the rim)
layout(location = 1) in vec3 a_rad;     // linear radiance
layout(location = 2) in vec2 a_half;    // half segment of a tube (px), 0 for a disc
uniform vec2 u_bufSize;
flat out vec4 v_light;
flat out vec3 v_rad;
flat out vec2 v_half;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  vec2 pos = a_light.xy + c * (abs(a_half) + a_light.z + 1.0);
  v_light = a_light;
  v_rad = a_rad;
  v_half = a_half;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,tl,`extract.light`);e.useProgram(s.program),e.uniform2f(s.loc.u_bufSize,r,i);let c=/* @__PURE__ */ new Float32Array(2304),l=[e.COLOR_ATTACHMENT0],u=0,d=e.createVertexArray(),f=e.createBuffer();return e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,c.byteLength,e.STREAM_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,36,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,36,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.FLOAT,!1,36,28),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{target:a,get texture(){return a.tex[0]},render(t,n,l,p,m,h=0){if(u=0,a.bind(),e.disable(e.BLEND),e.useProgram(o.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.uniform2fv(o.loc.u_gain,l.gain),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),m<=0)return 1;let g=0;for(let e=0;e<m&&g<256;e++){let t=p[e];if(!(t.intensity>0)||!(t.radius>0))continue;let n=t.gi;if(n!==void 0&&!(n>0)||rl(l,t))continue;let a=t.kind,o=t.shape,s=a===4,u=a===5,d=s||!u&&!!t.soft,f=a===6?ol(o,sl):d?al(t.radius):il(t.radius),m=t.x+h,_=t.y+h,v=t.intensity*l.lightGain*t.radius/f*(n===void 0?1:n),y=0,b=0;if(s)o.far>0?(m+=o.dx*o.far,_+=o.dy*o.far):(m+=o.dx*nl*t.radius,_+=o.dy*nl*t.radius),v*=o.share*o.lit;else if(u)y=o.hx,b=o.hy,v*=cl(Math.sqrt(y*y+b*b),t.radius);else if(a===6&&(y=sl[0]*o.share,b=sl[1]*o.share,m+=o.hx-o.dx*f,_+=o.hy-o.dy*f,!((v*=o.lit*o.share*f/(f+Math.sqrt(y*y+b*b)))>0)))continue;let x=Math.abs(y),S=Math.abs(b),C=m+x<f+1?f+1-x:m-x>r-1-f?r-1-f+x:m,w=_+S<f+1?f+1-S:_-S>i-1-f?i-1-f+S:_;if(C!==m||w!==_){let e=1-Math.sqrt((C-m)*(C-m)+(w-_)*(w-_))/t.radius;if(e<=0)continue;v*=e*e,m=C,_=w}let T=g*9;c[T]=m,c[T+1]=_,c[T+2]=f,c[T+3]=+!!d,c[T+4]=t.color[0]*v,c[T+5]=t.color[1]*v,c[T+6]=t.color[2]*v,c[T+7]=y,c[T+8]=b,g++}return u=g,g===0?1:(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.colorMask(!0,!0,!0,!1),e.useProgram(s.program),e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferSubData(e.ARRAY_BUFFER,0,c,0,g*9),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,g),e.bindVertexArray(null),e.colorMask(!0,!0,!0,!0),e.disable(e.BLEND),2)},get lightsDrawn(){return u},copyFrom(t,n){e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fbo),e.readBuffer(e.COLOR_ATTACHMENT0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.drawBuffers(l),e.blitFramebuffer(n,n,n+r,n+i,0,0,r,i,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},dispose(){a.dispose(),e.deleteProgram(o.program),e.deleteProgram(s.program),e.deleteVertexArray(d),e.deleteBuffer(f)}}}const ul=e=>e.toFixed(3),dl=e=>`vec2(${e.map(ul).join(`, `)})`,fl=`
#define MAX_POINTS 16
#define PT_TAPS 72
uniform sampler2D u_scene;  // a = play-plane occluder (point-light visibility)
uniform sampler2D u_aux;    // r = depth byte (0 = empty): of the frame, or of the one layer of LAMP_MAP_FS
uniform vec4 u_misc;        // x = share of the shaft haze added over SKY px (env.shafts.sky), y = lights.penumbra, z = share of the shafts
                            // and area glow that lands on a px in full baked key shade (sun.farShadowAir; 1 = all), w = share of the
                            // haze taken off such a px (fog.keepShade; 0 = none)
uniform int u_ptCount;
// The arrays of the lights and the areas stand in uniform blocks: as plain uniforms they took this shader to 257 vectors, and a phone
// may offer 224 (MAX_FRAGMENT_UNIFORM_VECTORS). The order is the order of the buffer (composite.js lampBlock).
layout(std140) uniform Lamps {
  vec4 u_ptPos[MAX_POINTS];    // xy = buffer px, z = falloff length (px; < 0: a soft light, no core), w = cutoff (px)
  vec4 u_ptCol[MAX_POINTS];    // rgb = colour × intensity (× lights.tint), a = kind: 1 point, 1e-3 glow, 2 spot, 3 tube, 4 pane, < 0 spark, 0 pool
  vec4 u_ptExt[MAX_POINTS];    // x = aspect (pool height / width), of a spot the px from its glass back to the tip of its cone (0 = it
                                     // starts at a point), y = scatter + 2 × front, or −1 − that for a soft light (flat-topped bell, no
                                     // core), z = depth range (near byte × 256 + far byte, 0 = all), w = a spot's cookie and rim (composite.js)
  vec4 u_ptShape[MAX_POINTS];  // spot: axis x, y, cos(half angle), cookie width and phase; tube: half segment x, y, 1 / tubeSpan;
                                     // else, on a floor: x = its bounce (share of its colour × px), y = px round it that are level.
                                     // A PANE: Pos = the corner x, y of its picture, blur there, more blur across; Ext = more blur up, ±(the row
                                     // it ends at + 8192), depth range + 65536 × (way to the light in 1 / 256 turns), its band (−1: all open);
                                     // Shape = px → its place across (xy) and up (zw) the picture
  vec4 u_ptAir[MAX_POINTS];    // a lamp's two tones in the air (gfx/air.js airTones): Oklab a, b of its body, a, b of its core …
  vec4 u_ptAir2[MAX_POINTS];   // … how much of a hue it has, its lightness at full strength, how strong the air shows it (airStrength), airPower of that
};
uniform vec3 u_ptT;         // falloff thresholds on u, descending
uniform vec3 u_ptV;         // value of each step × lights.k
uniform vec4 u_ptOpt;       // x shadowMin (least share passing other solids), y soakOwn px, z soakOther px, w free px
uniform vec2 u_ptN;         // x normal strength, y march stride px
uniform vec4 u_floor;       // env.lights.floor: x = depth byte of the floor (0 = off), y = px down the picture per px of floor,
                            // zw = u_plan texel of buffer px (0, 0)
uniform sampler2D u_plan;   // the scene's caster mask (sun.js casterMap; RG8): g = what stands on the floor there
uniform sampler2D u_masks;  // the callers' cookie bitmaps in view, RG8, a band of MASK_MAX + 1 rows each (composite.js maskBand)
uniform vec3 u_ptNear;      // extra tint of the surface term inside the first step (gone halfway to the second)
uniform vec4 u_ptQ;         // x levels (0 smooth, < 0 three hard steps), y fade end (fraction of the last threshold),
                            // z spark light on its carrier's pixels (0..1), w unused
uniform vec4 u_scat;        // the air's share of lights with scatter: x = gain, y = flat levels (0 = smooth, −1 = the steps of gfx/air.js), z = px of
                            // ordered seam between two of them, w = depth byte beyond which a px shows it
uniform vec4 u_airK;        // what floats in the air: xy = 1 / px of a clump across and down, z = px it goes to the right per px down, w = px by which it moves an edge
uniform vec4 u_airH;        // x = 1 / reach of a glow (share of the radius), zw = Oklab a, b of the air's own hue (0: none)
uniform vec4 u_ptDith;      // x = width of the world-anchored dither on a point light's smooth falloff (share of the value; 0 = off),
                            // y = flat levels of the spark's falloff (0 = smooth), z = dither between those levels
                            // (share of a level), w = how far faint lit air takes the hue of what stands behind it (lights.scatter.hue)
uniform vec4 u_ptW;         // x = wobble of a point light's falloff (share of the value), y = wobble of the spark's,
                            // z = normal strength of pools (< 0: the point lights'), w = 1 / cell size of the wobble noise (px)
uniform vec4 u_poolQ;       // pools of plain lights: x = flat levels (0 = smooth), y = dither between levels, z = wobble, w unused
vec3 g_air = vec3(0.0);     // what the air in front of this px scatters of the lamps, where that is only added (lights.scatter.levels 0 … n) …
vec2 g_airT = vec2(0.0);    // … and in steps, of the lamp whose step the px has: x = strength × light there, y = its weight (0: none)
vec4 g_airC = vec4(0.0);    // that tone: Oklab a, b, how much of a hue, the lamp's lightness
float g_airS = 0.0;         // the strength of that step, 0 … 1, + 1 in the lamp's brighter tone
float g_grain = 0.0;        // noise of what floats in the air at this px, −0.5 … 0.5
float g_order = 0.5;        // the px's place in the ordered pattern of the lit air
float g_across = 0.0;       // where in a spot's cone the px is: 0 its axis … 1 its side
float g_gloss = 0.0;        // gloss of this px's material (the lamps add their highlight to g_spec)
float g_thin = 0.0;         // transl of this px's material: that share of what a lamp sheds on its far side comes through
vec3 g_spec = vec3(0.0);
vec3 g_edge = vec3(0.0);    // light of lamps that stand behind this px, where it is an edge of its body (backLit)
vec3 g_bounce = vec3(0.0);  // on a floor seen from above: the lamps' bounce (extract.js ownBounce)
// two flat levels of a highlight: the cosine between the px's normal and the half vector of view and light
float glossLevel(vec2 n, vec3 toL) {
  float sp = dot(vec3(n, sqrt(max(1.0 - dot(n, n), 0.0))), normalize(normalize(toL) + vec3(0.0, 0.0, 1.0)));
  return sp >= 0.985 ? 1.0 : sp >= 0.94 ? 0.5 : 0.0;
}
float g_poolK = 1.0;        // pools (lights with u_ptCol.a == 0) × the darkness of the receiving pixel (darkness map)
float g_dith = 0.5;         // world-anchored Bayer threshold of this pixel (falloff dither)
float g_wob = 0.0;          // world-anchored low-frequency noise of this pixel, −0.5 … 0.5 (irregular falloff contours)
vec2 g_mid = vec2(0.0);     // px from the middle of the round mark this px is of (batch.glsl.js): how far a lamp is, is asked there
float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(hash21(ivec2(int(i), 77)), hash21(ivec2(int(i) + 1, 77)), u);
}

// What stands at buffer px q. On a floor (u_floor) the scene's own footprints count too where a figure drawn in front of
// them, or the end of the view, hides them from the frame.
float standsAt(ivec2 q, ivec2 hi) {
  float c = texelFetch(u_scene, clamp(q, ivec2(0), hi), 0).a;
  if (u_floor.x > 0.5) {
    ivec2 m = q + ivec2(u_floor.zw);
    if (all(greaterThanEqual(m, ivec2(0))) && all(lessThan(m, textureSize(u_plan, 0)))) c = max(c, texelFetch(u_plan, m, 0).g);
  }
  return c;
}

// On a floor: how high over it the light's ray runs at this px, and how far it climbs to the lamp. A footprint of byte
// 128 + h stands h px high, and a ray above it goes on. Under 0, and for byte 255, a footprint has no end
vec2 g_ray = vec2(-1.0, 0.0);

// Transmittance of the play-plane solids between this pixel and a light (see the header).
float pointVis(vec2 p, vec2 lp, float dist, bool solid) {
  float n = clamp(ceil(dist / u_ptN.y), 1.0, float(PT_TAPS));
  vec2 dv = (lp - p) / n;
  float s = dist / n, own = 0.0, other = 0.0;
  bool inOwn = solid;
  ivec2 hi = textureSize(u_scene, 0) - 1;
  for (int i = 0; i < PT_TAPS; i++) {
    if (float(i) >= n - 0.5) break;
    float c = standsAt(ivec2(p + dv * (float(i) + 0.75)), hi);
    if (g_ray.x >= 0.0 && c < 0.998 && floor(c * 255.0 + 0.5) - 128.0 <= g_ray.x + g_ray.y * (float(i) + 0.75) / n) c = 0.0;
    if (inOwn) { if (c >= 0.5) own += s; else inOwn = false; }
    else if (c >= 0.5) { other += s; if (other > u_ptOpt.w + 4.0 * u_ptOpt.z) { other = 1.0e6; break; } }
  }
  if (u_floor.x > 0.5) own = max(own - 3.0, 0.0);           // (the foot of a face lies on the stepped rim of its own footprint)
  return exp(-own / u_ptOpt.y) * max(exp(-max(other - u_ptOpt.w, 0.0) / u_ptOpt.z), u_ptOpt.x);
}

// A CALLER'S COOKIE (kind 6), 1, 0.5 or 0 at a px ac across and al along the beam. Its band: the first row holds the size
// in chars and where the rows begin and end (px × 8, low byte first; end 0 = where the light ends), the rows below it the
// bitmap, r = what a char lets through, g = the most any char of its column does: a ray in the air crosses all rows, so
// that is what the air there shows (ray), before the rows and behind them too
float maskLevel(int pk, int q, float A, float ac, float al, float dist, float reach, out float ray) {
  int b = ((pk >> 9) & 255) * 65;
  ivec2 size = ivec2(texelFetch(u_masks, ivec2(0, b), 0).rg * 255.0 + 0.5);
  float from = dot(texelFetch(u_masks, ivec2(1, b), 0).rg, vec2(31.875, 8160.0));
  float to = dot(texelFetch(u_masks, ivec2(2, b), 0).rg, vec2(31.875, 8160.0));
  if (to <= 0.0) to = reach;
  float N = float((pk >> 3) & 63), y = ((A > 1.5707963 ? dist : al) - from) / (to - from);
  bool rows = y >= 0.0 && y < 1.0;
  // the first char on the left of a beam that points down (the rim, just past the cone, takes its outermost char)
  float x = fract(clamp(0.5 - 0.5 * atan(ac, al) / A, 0.0, 0.99999) * N - float(q & 4095) / 4096.0);
  ivec2 c = min(ivec2(vec2(x, clamp(y, 0.0, 1.0)) * vec2(size)), size - 1);
  // a char under a px wide or high: the mean of the whole, in half steps
  float w = float(q >> 12) / 255.0, mean = w > 0.75 ? 1.0 : w > 0.2 ? 0.5 : 0.0, wide = 2.0 * A * dist / (N * float(size.x));
  ray = wide < 1.0 ? mean : floor(texelFetch(u_masks, ivec2(c.x, b + 1), 0).g * 2.0 + 0.5) * 0.5;
  if (!rows) return 0.0;
  return min(wide, (to - from) / float(size.y)) < 1.0 ? mean : floor(texelFetch(u_masks, ivec2(c.x, b + 1 + c.y), 0).r * 2.0 + 0.5) * 0.5;
}

// PANE: what of the opening's picture lies on a px: 1, 0.5 or 0. q: how far it lies across and up the picture, 0 … 1 inside, inv: a px of the
// screen → that, blur: px its edges are soft there, band: the picture's in u_masks (−1: all of it is open). A picture finer than the px is averaged
float paneLevel(int band, vec2 q, vec4 inv, float blur) {
  int b = band * 65;
  vec2 size = band < 0 ? vec2(1.0) : texelFetch(u_masks, ivec2(0, b), 0).rg * 255.0;
  vec2 px = abs(inv.xz) + abs(inv.yw);
  float w = ${.67.toFixed(2)} * (blur >= ${.75.toFixed(2)} ? blur : any(greaterThan(px * size, vec2(1.0))) ? 0.5 : 0.0);
  if (any(lessThan(q, -w * px)) || any(greaterThan(q, 1.0 + w * px))) return 0.0;
  float s = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 t = q + w * (float(i) * inv.xz + float(j) * inv.yw);
    if (any(lessThan(t, vec2(0.0))) || any(greaterThanEqual(t, vec2(1.0)))) continue;
    s += band < 0 ? 1.0 : texelFetch(u_masks, ivec2(int(t.x * size.x), b + 1 + int(min((1.0 - t.y) * size.y, size.y - 0.5))), 0).r;
  }
  return s > ${(9*.72).toFixed(2)} ? 1.0 : s > ${(9*.28).toFixed(2)} ? 0.5 : 0.0;
}

// SPOT: what the cone and its cookie let through at v = px − lamp (dist = |v|): 1, 0.5 or 0. pkf, sh: as composite.js
// packs them (cookie kind | count << 3 | seed << 9 | rim × 2 << 17; axis, cos of the half angle, width and phase).
// reach = lp.w, where the light ends. air: the same for the light in the air there, where only a cookie's columns show,
// as rays from the lamp; what it has across them (a lattice's rows, rings) falls on a surface and nowhere else.
float spotLevel(float pkf, vec4 sh, vec2 v, float dist, float reach, out float air) {
  int pk = int(pkf + 0.5), kind = pk & 7;
  float al = dot(v, sh.xy), ac = sh.x * v.y - sh.y * v.x;    // px along the axis and across it
  float sa = sqrt(max(1.0 - sh.z * sh.z, 0.0));
  float e = sa * al - sh.z * abs(ac), hw = float(pk >> 17) * 0.25;   // px inside the cone's edge; half the rim
  if (sh.z > 0.0) hw = min(hw, 0.25 * dist * sa);            // (near the lamp a thin beam is not all rim)
  air = 0.0;
  g_across = clamp(1.0 - e / max(dist * sa, 1.0), 0.0, 1.0);
  // in steps the side of the beam is broken by what floats there, near the lamp by less than its own width
  bool steps = u_scat.y < -0.5;
  float torn = steps ? min(2.0 * u_airK.w, 0.6 * dist * sa) * g_grain + (g_order - 0.5) * min(u_scat.z, 0.5 * dist * sa) : 0.0;
  if (e < -hw && e + torn < 0.0) return 0.0;
  float lv = e < -hw ? 0.0 : e < hw ? 0.5 : 1.0, la = steps ? step(0.0, e + torn) : u_scat.y < 0.5 && hw > 0.0 ? smoothstep(-hw, hw, e) : lv;   // (smooth air: a smooth rim)
  air = la;
  if (kind == 0) return lv;
  if (kind == 6) { float ray, m = maskLevel(pk, int(sh.w + 0.5), atan(sa, sh.z), ac, al, dist, reach, ray); air = la * ray; return lv * m; }
  int q = int(sh.w + 0.5);
  float N = float((pk >> 3) & 63), w = float(q >> 12) / 255.0, ph = float(q & 4095) / 4096.0, hf = 0.5 * w;
  if (w < 0.002) { air = 0.0; return 0.0; }
  if (w > 0.998) return lv;
  // cell = px of one cell of the pattern here. Where a part of it is under a px (a leaf: a cell under 5 px), close to the
  // lamp, there is no pattern, only the light the cells let through on average, in half steps
  float A = atan(sa, sh.z), cell = kind == 3 ? reach / N : 2.0 * A * dist / N;
  if (cell * min(w, 1.0 - w) < 1.0 || (kind == 4 && cell < 5.0)) { float m = w > 0.75 ? 1.0 : 0.5; air = la * m; return lv * m; }
  if (kind == 3) return abs(fract(dist / cell - ph) - 0.5) < hf ? lv : 0.0;   // rings round the lamp, N in its reach
  float x = (atan(ac, al) / A * 0.5 + 0.5) * N;              // 0 … N across the beam, by angle: a cell's edge is a ray
  float col = abs(fract(x + ph) - 0.5);                      // from the middle of a column of the pattern
  // (a grille's two rows show both their columns; leaves let rays of uneven width through)
  bool ray = kind == 4 ? vnoise1(x * 1.7 + float((pk >> 9) & 255) * 3.1 + 0.4 * sin(6.2831853 * ph)) < 0.5 + (w - 0.5) * 0.65
           : (kind == 5 ? min(col, 0.5 - col) : col) < hf;
  air = ray ? la : 0.0;
  if (kind == 1) return ray ? lv : 0.0;                                // bars: blinds, slats
  // rows across the beam grow with the distance as its width does: a cell stays square (a slot: three times as long)
  float y = log(max(al, 0.25 * dist)) / log(1.0 + 2.0 * A / N * (kind == 5 ? 3.0 : 1.0));
  if (kind == 2) return max(col, abs(fract(y) - 0.5)) < hf ? lv : 0.0;   // grid: a lattice
  if (kind == 5) {                                           // slots: a grille, every other row half a cell over
    float r = floor(y);
    return abs(fract(x + ph + 0.5 * mod(r, 2.0)) - 0.5) < hf && abs(y - r - 0.5) < 0.38 ? lv : 0.0;
  }
  // leaves: in each cell a pointed leaf |v| < .42 (1 − u²) at a turn of its own, rocking with phase (one phase = one
  // sway); what is between them is lit. k = their size for a lit share of w (as far down as .2), m = px from the nearest
  float s = sqrt(-log(w)), k = min(s * (1.04 - 0.155 * s), 1.05), m = 9.0;
  ivec2 c0 = ivec2(floor(vec2(x, y)));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 c = c0 + ivec2(i, j);
    float h = hash21(c + ivec2(((pk >> 9) & 255) * 131, 0)), h2 = fract(h * 57.31);
    float t = fract(h * 113.17) * 6.2831853 + 0.5 * sin(6.2831853 * (ph + h2)), sz = k * (0.75 + 0.35 * h);
    vec2 r = vec2(x, y) - (vec2(c) + 0.5 + (vec2(h, h2) - 0.5) * 0.7), a = vec2(cos(t), sin(t));
    float u = dot(r, a) / sz;
    if (abs(u) < 1.0) m = min(m, abs(r.y * a.x - r.x * a.y) - 0.42 * sz * (1.0 - u * u));
  }
  m *= cell;
  return m > 1.0 ? lv : m > -1.0 ? 0.5 * lv : 0.0;
}

// SCATTER: the light of a lamp that the air in front of a px sends to the eye, whatever the px's albedo. a = its strength here,
// 0 … 1, falloff × the solids between: resolved to the steps of gfx/air.js, or (levels n) to n even tones that are added, so a
// beam and the wedges cut into it are flat areas with an ordered seam of world px between them.
// Smooth (levels 0) it has no last tone to end in, so it dies away to nothing at the light's reach (lp.w).
float airFall(float d, vec4 lp) {
  float a = exp(-d / lp.z);
  if (abs(u_scat.y) > 0.5) return a;
  float z = exp(-lp.w / lp.z);
  return max(a - z, 0.0) / (1.0 - z);
}
float airGrain(vec2 w) {
  if (u_airK.w <= 0.0) return 0.0;
  vec2 q = vec2(w.x - u_airK.z * w.y, w.y) * u_airK.xy;
  return 0.6 * vnoise(q) + 0.4 * vnoise(q * 2.3 + 17.7) - 0.5;
}
const vec2 AIR_BEAM = ${dl(O.beam)}, AIR_HALO = ${dl(O.halo)};
void scatterAir(int i, vec3 rgb, float a, float kind) {
  float n = u_scat.y, f = u_ptPos[i].z;
  if (n > -0.5) { g_air += rgb * (n < 0.5 ? a * (1.0 + g_wob * u_ptW.x) : clamp(floor(a * n + 0.5 + (g_dith - 0.5) * min(n * a * u_scat.z / f, 1.0)), 0.0, n) / n); return; }
  bool beam = kind > 1.5 && kind < 2.5;
  float r = beam ? 1.0 : u_airH.x;
  f /= r; a = pow(a, r);                                     // (px over which it falls to 1 / e: a halo ends sooner than the light on surfaces)
  vec4 B = u_ptAir2[i];
  // light one sees through: outward the same light in fainter steps, of a beam a heart in a fainter mantle, with straight sides. What floats there and an
  // ordered seam move the borders between them. Where lamps meet each px belongs to the stronger one
  float push = 1.0 + (2.0 * g_grain * min(u_airK.w, 0.5 * f) + (g_order - 0.5) * min(u_scat.z, f)) / f, at = a * B.w * push;
  vec2 run = beam ? AIR_BEAM : AIR_HALO;
  float m = beam ? ${ul(O.steps[1])} : ${ul(O.steps[0])};
  bool heart = !beam || g_across < ${ul(O.heart)} * push, core = heart && at > ${ul(O.core)};
  float s = floor(min(1.0, (at - run.x) / (run.y - run.x)) * m + 0.5) / m * (heart ? 1.0 : ${ul(O.mantle)}), v = a * B.z * s;
  if (s <= 0.0 || v <= g_airT.y) return;
  g_airT = vec2(a * B.z, v);
  g_airC = vec4(core ? u_ptAir[i].zw : u_ptAir[i].xy, B.xy);
  g_airS = s + (core ? 1.0 : 0.0);
}

// Falloff: u = e^(−d/falloff)·vis·N → value (see the header).
float pointValue(float u) {
  if (u_ptQ.x < -0.5) return u >= u_ptT.x ? u_ptV.x : u >= u_ptT.y ? u_ptV.y : u >= u_ptT.z ? u_ptV.z : 0.0;
  float end = u_ptT.z * u_ptQ.y;
  float v = u >= u_ptT.x ? u_ptV.x
          : u >= u_ptT.y ? mix(u_ptV.y, u_ptV.x, (u - u_ptT.y) / (u_ptT.x - u_ptT.y))
          : u >= u_ptT.z ? mix(u_ptV.z, u_ptV.y, (u - u_ptT.z) / (u_ptT.y - u_ptT.z))
          : u_ptV.z * clamp((u - end) / max(u_ptT.z - end, 1.0e-4), 0.0, 1.0);
  if (u_ptQ.x > 0.5) v = floor(v / u_ptV.x * u_ptQ.x + 0.5) * (u_ptV.x / u_ptQ.x);
  return v;
}

// TUBE: surface light at p of the segment lp.xy ± tb.xy, tb.z = 1 / tubeSpan (see the header). rgb = its colour × strength,
// sc = what the air scatters of it (that of its nearest point). front, open: as in pointLight.
// a px that stands BEFORE a lamp (nearer to the viewer than the lamp's own depth) has it at its back: none of its light on its face,
// some where its normal turns toward the lamp (to: unit vector), and some on the edge of its body (edgeTo): three px at most,
// where what comes next on the way to the lamp stands farther back. So a figure without normals has a lit outline too
float backLit(vec2 n, vec2 to) { return 1.5 * smoothstep(0.2, 0.75, dot(n, to)); }
float edgeTo(vec2 p, vec2 to, float zb) {
  ivec2 hi = textureSize(u_aux, 0) - 1;
  for (int k = 1; k <= 3; k++) {
    float q = floor(texelFetch(u_aux, clamp(ivec2(p + to * float(k)), ivec2(0), hi), 0).r * 255.0 + 0.5);
    if (q < 0.5 || q > zb + 3.0) return k == 1 ? 1.0 : k == 2 ? 0.7 : 0.35;
  }
  return 0.0;
}
// eb: how much of an edge the px is, −1 = it does not stand before the lamp
vec3 tubeLight(int id, vec2 p, vec2 n, bool solid, vec4 lp, vec3 rgb, vec3 tb, float uMin, float sc, float front, bool open, float eb) {
  float h = length(tb.xy);
  vec2 T = tb.xy / h, rel = p - lp.xy;
  float t0 = dot(rel, T), dp = length(rel - T * t0);          // px along the tube from its middle, px off its line
  float rr = min(lp.w, lp.z * log(1.0 / uMin));
  float near = length(vec2(dp, max(abs(t0) - h, 0.0)));
  if (near >= rr) return vec3(0.0);
  if (!open && near >= front) sc = 0.0;
  // the stretch of the tube in reach, a … a + w (centred on the px while it is inside: no beads along the tube)
  float half_ = sqrt(max(rr * rr - dp * dp, 0.0)), a = max(-h, t0 - half_), w = min(h, t0 + half_) - a;
  float nk = u_ptN.x, nr = max(0.5, min(nk, 0.75)), end = u_ptT.z * u_ptQ.y, s = 0.0, vs = 0.0, top = 0.0;
  bool bumpy = dot(n, n) > 0.001;
  for (int g = 0; g < 3; g++) {
    vec2 dg = T * (a + w * (float(g) + 0.5) / 3.0) - rel;    // to the middle of this third: its shadow ray
    float far = length(dg), run = far - front;
    float vis = front < 0.5 ? pointVis(p, p + dg, far, solid) : run > 0.0 ? pointVis(p, p + dg * (run / far), run, solid) : 1.0;
    vs += vis;
    if (vis <= 0.0) continue;
    for (int j = 0; j < 3; j++) {
      vec2 dk = T * (a + w * (float(g * 3 + j) + 0.5) / ${9 .toFixed(1)}) - rel;
      float r = length(dk), u = exp(-r / lp.z);
      if (g_thin > 0.0) u *= max(g_thin * (1.0 + nk * abs(dot(n, dk)) / max(r, 1.0)), eb > -0.5 ? max(backLit(n, dk / max(r, 1.0)), eb) : clamp(1.0 + nk * dot(n, dk) / max(r, 1.0), 1.0 - nr, 1.0 + nr));
      else if (eb > -0.5) u *= max(backLit(n, dk / max(r, 1.0)), eb);
      else if (bumpy && r > 1.0) u *= clamp(1.0 + nk * dot(n, dk / r), 1.0 - nr, 1.0 + nr);
      if (u < uMin) continue;
      u *= vis; top = max(top, u);
      s += u >= u_ptT.x ? u_ptV.x
         : u >= u_ptT.y ? mix(u_ptV.y, u_ptV.x, (u - u_ptT.y) / (u_ptT.x - u_ptT.y))
         : u >= u_ptT.z ? mix(u_ptV.z, u_ptV.y, (u - u_ptT.z) / (u_ptT.y - u_ptT.z))
         : u_ptV.z * clamp((u - end) / max(u_ptT.z - end, 1.0e-4), 0.0, 1.0);
    }
  }
  if (sc > 0.0) scatterAir(id, rgb * sc, airFall(near, lp) * vs / 3.0, 3.0);
  float v = s * w * tb.z * ${(1/9).toFixed(9)};
  // flat levels (lights.levels) resolve the sum: per tap they would only blur
  if (u_ptQ.x > 0.5) v = floor(v / u_ptV.x * u_ptQ.x + 0.5) * (u_ptV.x / u_ptQ.x);
  else if (u_ptQ.x < -0.5) v = v >= 0.5 * (u_ptV.x + u_ptV.y) ? u_ptV.x : v >= 0.5 * (u_ptV.y + u_ptV.z) ? u_ptV.y : v >= 0.5 * u_ptV.z ? u_ptV.z : 0.0;
  v *= 1.0 + (g_dith - 0.5) * u_ptDith.x + g_wob * u_ptW.x;
  if (g_gloss > 0.0) g_spec += rgb * (vs / 3.0 * glossLevel(n, vec3(T * clamp(t0, -h, h) - rel, max(lp.z, 1.0))));
  return rgb * mix(vec3(1.0), u_ptNear, smoothstep(0.5 * (u_ptT.y + u_ptT.x), u_ptT.x, top)) * v;
}

// Surface light of all analytic lights (rgb). carrier: the pixel belongs to the HERO band (a spark barely lights the one
// who carries it). lit: the px takes surface light. air: 2 = beams may stand in front of it (they go to g_air), 1 = only where
// it is a lamp's own housing (front), 0 = none. A px behind the play plane has beams alone. The caller works both out once: do
// not test u_scat again in here (see rimPlane, issue #3).
vec3 pointLight(vec2 p, vec2 n, bool solid, bool carrier, float zb, bool lit, float air) {
  vec3 sum = vec3(0.0);
  // A FLOOR SEEN FROM ABOVE (env.lights.floor): a px stands rise px over the floor, one per depth byte it is nearer. It is
  // lit where its FOOT is: distance and shadow run along the floor from there to the lamp's foot (lp, which composite.js
  // has moved down by the lamp's lift ex.w), so a shadow lies on the ground and climbs a wall straight up
  bool onFloor = u_floor.x > 0.5;
  float rise = onFloor ? max(u_floor.x - zb, 0.0) : 0.0, flat_ = onFloor ? u_floor.y : 1.0, tall = onFloor ? inversesqrt(max(1.0 - flat_ * flat_, 0.04)) : 0.0;
  // (a face asks from 2.5 px in front of its foot: the rim of a slanted footprint goes in steps)
  vec2 ahead = onFloor ? vec2(n.x, n.y * flat_) * 2.5 : vec2(0.0);
  if (onFloor) { p.y += rise; p += ahead; solid = standsAt(ivec2(p), textureSize(u_scene, 0) - 1) >= 0.5; }
  // where the px looks, for the bounce: (0, 0) is up, but what stands on no footprint and gives no normal (a figure) shows its front
  vec3 look = rise > 1.5 && !solid && dot(n, n) < 0.001 ? vec3(0.0, 1.0, 0.0) : vec3(n, sqrt(max(1.0 - dot(n, n), 0.0)));
  float uMin = u_ptQ.x < -0.5 ? u_ptT.z : u_ptT.z * u_ptQ.y;
  bool open = air > 1.5 && !solid, stepped = air > 0.5 && u_scat.y < -0.5;
  float grain = g_grain, order = g_order;                    // what breaks the light in the air, at the px's place in the world
  for (int i = 0; i < MAX_POINTS; i++) {
    if (i >= u_ptCount) break;
    vec4 lp = u_ptPos[i], ex = u_ptExt[i], col = u_ptCol[i];
    bool lands = lit && ex.z > -0.5;                       // (land: false: a light for the air alone)
    float ez = ex.z > -0.5 ? ex.z : -1.0 - ex.z, za = floor(ez / 65536.0), zr = ez - za * 65536.0;
    if (zr > 0.5) { float zn = floor(zr / 256.0); if (zb < zn - 0.5 || zb > zr - zn * 256.0 + 0.5) continue; }   // on
    if (col.a > 3.5) {
      // light from afar: as strong all over what it falls on, no falloff, no march
      float end = abs(ex.y) - 8192.0;
      if (!lands || (ex.y > 0.5 && p.y < end) || (ex.y < -0.5 && p.y >= end)) continue;
      vec2 rel = p - g_mid - lp.xy, at = vec2(dot(rel, u_ptShape[i].xy), dot(rel, u_ptShape[i].zw)), to = vec2(cos(za * 0.02454369), sin(za * 0.02454369));
      float lv = paneLevel(int(floor(ex.w + 0.5)), at, u_ptShape[i], lp.z + lp.w * at.x + ex.x * at.y);
      if (lv <= 0.0) continue;
      if (g_gloss > 0.0) g_spec += col.rgb * (lv * glossLevel(n, vec3(to, 0.6)));
      if (dot(n, n) > 0.001) lv *= clamp(1.0 + u_ptN.x * dot(n, to), 0.5, 1.5);
      sum += col.rgb * (lv * u_ptV.x);                     // (as bright as a lamp of the same intensity at its core)
      continue;
    }
    bool before = zb < za - 0.5;                           // z: the px stands between the lamp and the viewer
    // FRONT: px round the lamp that are its own housing: its beam stands before them, and they stop none of its light
    float sf = ex.y < -0.5 ? -1.0 - ex.y : ex.y, front = floor(sf * 0.5);
    bool seen = open && (za < 0.5 || zb > za + 1.5);       // (a lamp with a depth of its own lights the air behind it)
    float sc = seen || (air > 0.5 && front > 0.5) ? (sf - 2.0 * front) * u_scat.x : 0.0;
    if (!lands && sc <= 0.0) continue;
    if (stepped && sc > 0.0) {
      g_grain = grain; g_order = order;
      if (front > 0.5) { vec2 at = floor(p - lp.xy); g_grain = airGrain(at); g_order = bayer4(ivec2(at)); }   // (a lamp on a body: it rides with it)
    }
    g_ray.x = -1.0;
    vec2 pm = before ? p : p - g_mid;                      // (what stands before the lamp is lit at its edges: px by px)
    vec2 d = lp.xy - pm, tip = -d, q = lp.xy;              // d: to where the light comes from · tip: from the tip of a spot's cone to the px
    if (col.a > 2.5) {
      vec2 hx = u_ptShape[i].xy, dn = d + hx * clamp(-dot(d, hx) / dot(hx, hx), -1.0, 1.0);     // to the tube's nearest point
      float eb = before ? edgeTo(p, dn / max(length(dn), 1.0), zb) : -1.0;
      vec3 spec = g_spec, tl = tubeLight(i, pm, n, solid, lp, col.rgb, u_ptShape[i].xyz, uMin, sc, front, seen, eb);
      if (lands) { sum += tl; if (eb > 0.0) g_edge += tl * eb; } else g_spec = spec;
      continue;
    }
    bool spot = col.a > 1.5;
    if (spot && ex.x > 0.0) {
      // WIDE: the tip lies ex.x px behind the glass, and the glass across the axis with the lamp's place in its middle. The light
      // of a px leaves it where the ray from the tip does; behind the glass there is none
      float al = dot(tip, u_ptShape[i].xy);
      if (al < 0.0) continue;
      tip += u_ptShape[i].xy * ex.x; d = -tip * (al / (al + ex.x)); q = pm + d;
    }
    float dist = length(d);
    if (!seen && dist >= front) sc = 0.0;
    float up = spot ? 0.0 : (ex.w - rise) * tall;          // on a floor: how far the lamp hangs over this px
    // distance in the pool's own shape (aspect = height / width); on a floor by its slant, and up to the lamp
    float de = length(vec3(d.x, d.y / ((spot ? 1.0 : ex.x) * flat_), up));
    if (de >= lp.w) continue;
    float ray = 1.0, cut = spot ? spotLevel(ex.w, u_ptShape[i], tip, length(tip), lp.w, ray) : 1.0;
    sc *= ray;
    if (sc <= 0.0 && (cut <= 0.0 || !lands)) continue;
    float u;
    if (ex.y < -0.5) {
      // soft: NO CORE — the light of a lamp that stands a little IN FRONT of the surface (height h): flat on top,
      // peaks at the SECOND step, a long gentle tail, u' = T.y · (1 + (s / h)²)^−1.5 with s = d / D, D = −ln(T.z) ·
      // falloff (where the plain falloff reaches the third step) and h chosen so u' = T.z at s = 1. The light's own
      // position is no brighter than the plateau round it: a light can stand ON a wall or land on a floor
      float s = de / (-log(u_ptT.z) * lp.z);
      float h2 = 1.0 / (pow(u_ptT.z / u_ptT.y, -2.0 / 3.0) - 1.0);
      u = u_ptT.y * pow(1.0 + s * s / h2, -1.5);
    } else u = exp(-de / lp.z);
    if (u < uMin && sc <= 0.0) continue;
    // form: point lights and sparks with lights.normal; pools with their own strength (rims that face the light are lit)
    float nk = col.a == 0.0 && u_ptW.z >= 0.0 ? u_ptW.z : u_ptN.x;
    float nr = max(0.5, min(nk, 0.75));
    // on a floor n is the way a face looks along the floor (0, 0 = up): a face that looks up as well turns from a lamp under it
    vec3 dn = vec3(d.x, d.y / flat_, min(up, 0.0));
    float nn = 1.0;
    if (dot(n, n) > 0.001 && dist > 1.0) {
      float sky = sqrt(max(1.0 - dot(n, n), 0.0)), facing = (dot(n, dn.xy) + sky * dn.z) / length(dn);
      nn = clamp(1.0 + nk * facing, 1.0 - nr, 1.0 + nr);
      if (dn.z < 0.0) nn *= mix(1.0, smoothstep(0.0, 0.6, facing), sky);     // (a pitched roof over a lantern)
    }
    float eb = 0.0;
    if (before) { vec2 to = d / max(dist, 1.0); eb = edgeTo(p, to, zb); nn = max(backLit(n, to), eb); }
    if (g_thin > 0.0) nn = max(nn, g_thin * (before ? 1.5 : dist > 1.0 ? 1.0 + nk * abs(dot(n, d)) / dist : 1.0));
    u *= nn;
    // on a floor the bounce of a lamp goes where its light goes: smooth, out to the lamp's reach, none on a side turned away
    float bo = onFloor && lands && col.a < 1.5 ? u_ptShape[i].x : 0.0;
    if (bo > 0.0) {
      vec3 to = vec3(d.x + ahead.x, (d.y + ahead.y) / flat_, up);
      float w = 1.0 - de * de / (lp.w * lp.w);
      bo *= w * w / max(de, u_ptShape[i].y) * smoothstep(-0.35, 0.0, dot(look, to) / max(length(to), 1.0));
    }
    if (u < uMin && sc <= 0.0 && bo < 0.002) continue;
    // (a face turned from the lamp has its own body in the way, however low that is)
    if (onFloor && col.a < 1.5 && dot(n, dn.xy) + sqrt(max(1.0 - dot(n, n), 0.0)) * up > 0.0) g_ray = vec2(rise, ex.w - rise);
    vec2 dq = d;                                           // the march: to the light, or as far as its housing
    float run = dist;
    if (front > 0.5) { run -= front; dq *= max(run, 0.0) / dist; q = pm + dq; }
    float vis = run > 0.0 ? pointVis(p, q, run, solid) : 1.0;
    if (u_misc.y > 0.0 && col.a > 0.0 && run > 0.0) {
      // penumbra: two more rays to the light's edges (± penumbra × distance, across the ray): the shadow of a solid
      // gets a half-tone band that widens with its distance from the receiver instead of a stepped hard wedge
      vec2 pr = vec2(-dq.y, dq.x) * u_misc.y;
      vis = (vis + pointVis(p, q + pr, length(dq + pr), solid) + pointVis(p, q - pr, length(dq - pr), solid)) * (1.0 / 3.0);
    }
    if (bo > 0.0) g_bounce += col.rgb * (bo * vis);
    // (a px in the air has no body of its own: what the march let through is what the air in front of it gets)
    if (sc > 0.0) { scatterAir(i, col.rgb * sc, airFall(de, lp) * vis, col.a); if (!lands || u < uMin || cut <= 0.0) continue; }
    if (u < uMin) continue;                                // (it came this far for its bounce)
    u *= vis;
    // gloss: the lamp's own colour where the surface mirrors it toward the viewer (never a spark on its carrier)
    if (g_gloss > 0.0 && !before && !(col.a < 0.0 && carrier)) g_spec += col.rgb * (vis * cut * glossLevel(n, vec3(d, max(abs(lp.z), 1.0))) * (col.a == 0.0 ? g_poolK : 1.0));
    float v = pointValue(u);
    if (col.a < 0.0 && carrier) v *= u_ptQ.z;
    if (col.a > 0.0) {
      // a point light: the smooth falloff is dithered in WORLD space — where the palette would draw a closed contour
      // arc on a bare surface it draws an ordered-dither seam that stays on the surface — and bent by the wobble
      v *= 1.0 + (g_dith - 0.5) * u_ptDith.x + g_wob * u_ptW.x;
    } else {
      // a spark MOVES: flat levels, so the moving pool changes pixels at two or three ring edges instead of along every
      // palette contour; the edges are bent by the world-fixed wobble and carry a narrow ordered seam. Pools of plain
      // lights STAND: their own levels / dither / wobble (lights.pool.*; levels 0 = smooth, the palette resolves the
      // falloff per material).
      bool pl = col.a == 0.0;
      float lvN = pl ? u_poolQ.x : u_ptDith.y;
      v *= 1.0 + g_wob * (pl ? u_poolQ.z : u_ptW.y);
      if (lvN > 0.5) v = floor(v / u_ptV.x * lvN + 0.5 + (g_dith - 0.5) * (pl ? u_poolQ.y : u_ptDith.z)) * (u_ptV.x / lvN);
      if (pl) v *= g_poolK;
    }
    if (cut < 1.0) v *= cut;
    // optional extra tint next to the light (lights.tintNear), plain light colour further out
    sum += col.rgb * mix(vec3(1.0), u_ptNear, smoothstep(0.5 * (u_ptT.y + u_ptT.x), u_ptT.x, u)) * v;
    if (eb > 0.0) g_edge += col.rgb * (v * eb);
  }
  return sum;
}
`,pl=`${hi}
${_i}
#define MAX_AREAS 8
${na}
${ra}
${ta}
${ia}
${sa}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${la}
${ua}
${fl}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll (world px on the play plane)
uniform vec2 u_clsPar[MAX_CLS];       // per scroll class: parallax
uniform vec2 u_camRange;              // camera travel of the scene (px)
uniform vec2 u_farPar;                // parallax of the far layer (the frozen light's own space)
uniform vec4 u_frz;                   // frozen light: xy = 1 / atlas size (half-res texels), z = on
uniform vec4 u_frzBand[MAX_CLS];      // per scroll class: band y (texels), width, height, 1 = the class has a band
uniform int u_frzCls;                 // >= 0: every pixel reads THIS class's band at its position there (overlay mode)
uniform vec4 u_giFar;                 // rgb = constant GI behind the play plane, a = rigid background on
uniform sampler2D u_albedo;
uniform sampler2D u_sunTex;
uniform sampler2D u_giTex;
uniform sampler2D u_giDir;
uniform sampler2D u_shaftsTex;
uniform vec2 u_invBuf;
uniform vec2 u_camera;      // integer world px of buffer pixel (1,1)
uniform vec3 u_ambNear;
uniform vec3 u_ambFar;
uniform vec3 u_sunColor;    // colour × intensity
uniform vec3 u_ambNearF;    // ambient / sun colour for pixels BEHIND the play plane: dimmed by the scene's constant
uniform vec3 u_ambFarF;     //   darkness only (env.darkFar), never by env.dark, so the background does not re-tone
uniform vec3 u_sunColorF;   //   when the darkness of the place an actor stands in changes
uniform vec4 u_sun;         // toLight.x, toLight.y, wrap, face (share of the key a camera-facing px gets)
uniform vec4 u_sunAt;       // env.sun.at: the sun's place in home-view px, z > 0 = on, w = 1 / reach²
uniform vec4 u_gi;          // intensity, depthFalloff, normal strength, direction source (0 gradient, ±1 texture)
uniform vec4 u_light;       // fgLight, emissiveGain, bands, skyGain
uniform vec3 u_fogNear;
uniform vec3 u_fogFar;
uniform vec4 u_fog;         // density, start, heightFalloff, mist
uniform vec4 u_fog2;        // height base y (world px), 1/height range, 1/mist scale, w unused
uniform vec3 u_shaft;       // zNear, zFar, gain
uniform vec4 u_shaftCol;    // rgb = shaft colour × intensity × 0.4 (what the pass multiplies its amount by), a = beam contrast
uniform vec4 u_shaftQ;      // x levels (0 = smooth, as rendered), y amount of the top level, z far-sun well lo, w far-sun well hi
uniform vec4 u_barA;        // env.shafts.bars: x count (0 = off), y width px (across the light), z pitch px, w widening per px travelled
uniform vec4 u_barB;        // xy = unit direction the light travels, zw = layer px where the middle of the group starts
uniform vec4 u_barC;        // x length px (0 = no end), y width variation (0..1), z seed, w ordered-dither edge px (0 = hard)
uniform vec4 u_barD;        // x = depth of the bars' plane (px behind it receive), y levels, z amount of the top level, w unused
uniform vec4 u_far;         // x farWell (0..1), y lit-clamp, z unused, w fog.form (share of the key's modelling kept through fog)
uniform vec4 u_warm;        // warm cap: x clamp, y shoulder knee (fraction of the clamp), zw r/g ratio range (z >= w: off)
uniform vec4 u_beamA;       // x 1/scale (0 = threshold the half-res beams instead), yzw = octave phases
uniform vec4 u_beamB;       // xy = toward the light (parallel) or origin px (radial), zw = lateral origin px
uniform vec4 u_beamC;       // x radial (0/1), y reference radius, z breathe amplitude, w breathe phase
uniform vec4 u_frame;       // rgb = colour to output for z < a (already grade-inverted), a = env.frame's z (0 = off)
uniform vec4 u_far2;        // x = 1: behind the play plane the occ byte is KEY SHADE (env.sun.farShadow), y = key share in
                            // full shade, z = ambient.form (the fill models normals: up-facing lighter), w = fog.hue
uniform vec4 u_actor;       // rgb = least light an actor pixel receives (linear), a = on
uniform vec4 u_toe;         // rgb = the darkest a lit pixel gets (linear), a = on
uniform int u_areaCount;
layout(std140) uniform Areas {
  vec4 u_area[MAX_AREAS];      // xy = world px of the glow's base (centre), z = half width px, w = height px
  vec4 u_areaCol[MAX_AREAS];   // rgb = linear light added at the core level (colour × gain × level), a = onMaterial share
  vec4 u_areaK[MAX_AREAS];     // x = shape (0 column, 1 pool) + 2 × depth range (near byte × 256 + far byte, 0 = all), y = share kept per background band further back,
                                     // z = wobble of a pool's edge, w unused
};
uniform vec3 u_areaLv[8];   // the levels from the core outward: share of u_areaCol, radius, height of its column
uniform int u_areaNl;       // how many there are (3 unless env.areaGlow.levels names more)
uniform float u_areaSky;    // share of every area that shows on open sky (areaGlow.sky)
uniform vec4 u_rim;         // xy = whole-px step toward the rim light, z = width px (1 … 4), w = 1: the foreground takes it too (2: against the play plane as well)
uniform vec4 u_rimCol;      // rgb = rim colour × gain (linear), a = 1 when env.rim is on
uniform vec4 u_rimK;        // x = share of the neighbour's own emissive light, y = share of the area glow there, z = 0 (albedo × rim) or 1 + rim.solid (the line), w = luminance the rim stops under (0 = none)
uniform vec4 u_rimP;        // the rim as a LIT PLANE (rim.plane): xy = px wide on an edge facing the light along x / y, signed toward the
                            // light (0 = that axis takes none), z = least member thickness px (0 = off: the edge / line rim), w unused
uniform ivec4 u_rimExt;     // the play layers' extent in buffer px, inclusive (x0, y0, x1, y1): a neighbour outside it is never an open edge
uniform vec4 u_fogL[3];     // rgb = flat fog colour of bg1 / bg2 / bg3 (dimmed by the scene's darkness), a = 1 when set
uniform vec4 u_fogLK[3];    // x = 0 the one curve, 1 own density (y), 2 own fog share (y)
uniform sampler2D u_darkMap; // R8 darkness map of the scene: one texel per tile, world space; 1 = env.dark in full
uniform vec4 u_darkRect;    // xy = world px of the map's top-left corner, zw = 1 / the map's size in px
uniform vec4 u_dark;        // x = env.dark (what a map value of 1 stands for), y = darkAmbient, z = the sky scale the GI pass
                            // traced with (one per scene), w = 1 while a map is set (0: the uniforms are already dimmed)
uniform vec3 u_giSky;       // env.gi.sky × that sky scale: the most skylight a GI texel can hold
uniform vec4 u_skyA;        // rgb = sky top (linear), a = flat levels of the well (0 = off: the sky pass's gradient as written)
uniform vec4 u_skyB;        // rgb = sky bottom, a = dither between two levels (share of a level)
uniform vec4 u_skyG;        // rgb = glow colour, a = 1: u_skyRamp holds the colour of each level
uniform vec4 u_skyP;        // xy = glow centre (home view px), zw = 1 / radius x, y (px)
uniform vec4 u_skyQ;        // xy = parallax the glow centre scrolls with per axis, z = view height px, w unused
uniform vec3 u_skyRamp[4];  // linear colour of level 1 … 4 (u_skyG.a = 1)
uniform vec4 u_toe2;        // x = how far the toe follows the albedo (0 = off), y = 1 / reference albedo luma, z = fog cut per unit
                            // of a background pixel's emissive (0 = off), w = lower limit of the albedo term (−1 … 0)
uniform vec4 u_ambL[3];     // rgb = ambient of bg1 / bg2 / bg3 pixels (already dimmed by the scene's darkness), a = 1 when set
uniform sampler2D u_mat;    // gMat: r = material id, g = ao
uniform sampler2D u_matTab; // MAT_MAX × 4: gfx/material.js materialBytes
uniform sampler2D u_lampTex;        // env.lamps: what they give the px of each background layer, in its own px (LAMP_MAP_FS)
uniform sampler2D u_still;          // u_aux as the painted layers left it, before anything that moves was drawn (gbuffer.js still); u_aux itself without rim.plane
uniform vec4 u_lampBand[MAX_CLS];   // per scroll class: xy = first layer px of its band, z = the band's row in the map, w = rows (0 = no lamps)
uniform float u_lampK;              // the map's scale (0 = none)
uniform vec4 u_matK;        // x = 1 while materials or ao are in use, y = occlusion.fill, z = occlusion.key, w = luminance the gloss stops under (0 = none)
uniform vec4 u_unlit;       // undo of the grade for an unlit px: x = 1 / contrast, yzw = 1 / (exposure × tint)
uniform int u_mode;
out vec4 o;
uniform float u_giRange;    // 0 = u_giTex holds linear fluence; > 0 = RGBA8 sqrt-encoded (rgb·rgb·range)

vec3 giFetch(vec2 uv) {
  vec3 g = textureLod(u_giTex, uv, 0.0).rgb;
  return u_giRange > 0.0 ? g * g * u_giRange : g;
}

vec3 bandLight(vec3 L, float n, float thr) {
  float l = max(max(L.r, L.g), L.b);
  if (l <= 1e-5) return L;
  float s = sqrt(l);                                        // band on a perceptual axis
  float q = max(floor(s * n + 0.5 + (thr - 0.5) * 0.6), 0.0) / n;
  return L * (q * q / l);
}

// Shaft light at this pixel; amt = raw amount (0 … ~1) for the far-sun term.
// Frozen (u_frz.z): the band of a scroll layer read at the layer position llp (px), beams measured there too;
// else the per-frame pass at the screen position.
vec3 shaftLight(vec2 uv, vec2 llp, vec4 band, out float amt) {
  vec4 sh;
  if (u_frz.z > 0.5) {
    if (band.w < 0.5) { amt = 0.0; return vec3(0.0); }
    vec2 t = clamp((llp + 1.5) * 0.5, vec2(0.5), band.yz - 0.5);
    sh = textureLod(u_shaftsTex, (t + vec2(0.0, band.x)) * u_frz.xy, 0.0);
  } else sh = textureLod(u_shaftsTex, uv, 0.0);
  amt = sh.a;
  if (u_barA.x > 0.5) {
    // env.shafts.bars: a few slanted bars in the px's OWN layer (rigid), in whole levels. sh.a is the transmittance
    // from this px toward the light (shafts.js): under a half, something stands in the bar here and it is cut.
    vec2 rel = llp + 0.5 - u_barB.zw;                       // layer px centre, from where the group starts
    float s = dot(rel, u_barB.xy);                          // px travelled along the light
    float a = dot(rel, vec2(u_barB.y, -u_barB.x)) + 0.5 * (u_barA.x - 1.0) * u_barA.z;   // px across it, bar 0 at 0
    float dth = u_barC.w > 0.0 ? (bayer4(ivec2(llp)) - 0.5) * u_barC.w : 0.0;
    float i = clamp(floor(a / u_barA.z + 0.5), 0.0, u_barA.x - 1.0);
    float hw = 0.5 * u_barA.y * (1.0 + u_barC.y * (hash21(ivec2(int(i) + 31, int(u_barC.z) + 113)) * 2.0 - 1.0)) + 0.5 * u_barA.w * max(s, 0.0);
    float lv = u_barD.y;
    if (u_barC.x > 0.0) lv = clamp(ceil(u_barD.y * (1.0 - (s + dth) / u_barC.x)), 0.0, u_barD.y);
    bool on = s + dth >= 0.0 && abs(a - i * u_barA.z) + dth < hw && sh.a >= 0.5;
    amt = on ? lv / u_barD.y : 0.0;
    return u_shaftCol.rgb * (amt * u_barD.z * u_shaft.z);
  }
  if (u_shaftQ.x < 0.5 || sh.a <= 1e-5) return sh.rgb * u_shaft.z;
  float q = min(floor(sh.a / u_shaftQ.y * u_shaftQ.x + 0.5), u_shaftQ.x + 1.0) * (u_shaftQ.y / u_shaftQ.x);
  float fb;
  if (u_beamA.x > 0.0) {
    // the pass's beam pattern (shafts.js stage 2) re-evaluated per full-res pixel and made binary
    vec2 p = u_frz.z > 0.5 ? llp + 1.5 : gl_FragCoord.xy;
    float a;
    if (u_beamC.x > 0.5) { vec2 rel = p - u_beamB.xy; a = atan(rel.x, rel.y) * u_beamC.y; }
    else a = dot(p - u_beamB.zw, vec2(-u_beamB.y, u_beamB.x));
    a *= u_beamA.x;
    float b = 0.46 * vnoise1(a + u_beamA.y) + 0.24 * vnoise1(a * 2.37 + u_beamA.z) + 0.30 * vnoise1(a * 0.41 + u_beamA.w);
    fb = 1.0 + u_shaftCol.a * (b >= 0.5 ? 1.0 : -1.0);
    if (u_beamC.z > 0.0) fb *= 1.0 + u_beamC.z * sin(u_beamC.w + 12.566 * vnoise1(a * 0.37 + 5.3));
  } else {
    float base = luma(u_shaftCol.rgb) * sh.a;
    float beam = base > 1e-6 ? luma(sh.rgb) / base : 1.0;   // 1 ± contrast (+ motes) as rendered at half res
    fb = 1.0 + u_shaftCol.a * (beam >= 1.0 ? 1.0 : -1.0);
  }
  return u_shaftCol.rgb * (q * fb * u_shaft.z);
}

// linear rgb → Oklab, and back (what lies outside the gamut is cut at 0)
vec3 okOf(vec3 c) {
  vec3 l = pow(max(vec3(dot(c, vec3(0.4122214708, 0.5363325363, 0.0514459929)), dot(c, vec3(0.2119034982, 0.6806995451, 0.1073969566)), dot(c, vec3(0.0883024619, 0.2817188376, 0.6299787005))), vec3(0.0)), vec3(1.0 / 3.0));
  return vec3(dot(l, vec3(0.2104542553, 0.7936177850, -0.0040720468)), dot(l, vec3(1.9779984951, -2.4285922050, 0.4505937099)), dot(l, vec3(0.0259040371, 0.7827717662, -0.8086757660)));
}
vec3 okTo(vec3 q) {
  vec3 l = vec3(q.x + 0.3963377774 * q.y + 0.2158037573 * q.z, q.x - 0.1055613458 * q.y - 0.0638541728 * q.z, q.x - 0.0894841775 * q.y - 1.2914855480 * q.z);
  l = l * l * l;
  return max(vec3(dot(l, vec3(4.0767416621, -3.3077115913, 0.2309699292)), dot(l, vec3(-1.2684380046, 2.6097574011, -0.3413193965)), dot(l, vec3(-0.0041960863, -0.7034186147, 1.7076147010))), vec3(0.0));
}

// What the lit air adds over c, the px behind it (CPU twin: gfx/air.js layLitAir). In steps: a lit px lies between c and the lamp's tone, which has
// the light and dark of c. Bright ground swallows it.
// Only added (levels 0 … n), an amber lamp's light over a dark blue makes a brown before it makes a glow: so where it is faint against c
// it takes on c's own hue (its brightness unchanged), where it is strong its own.
vec3 airOver(vec3 c) {
  if (g_airT.y > 0.0) {
    vec3 q = okOf(c);
    float y = luma(c), shown = g_airT.x / (g_airT.x + 0.7 * y * (1.0 + 4.0 * y)), core = g_airS > 1.0 ? 1.0 : 0.0, s = (g_airS - core) * smoothstep(0.1, 0.5, shown);
    vec4 k = core > 0.5 ? vec4(${[1].flatMap(e=>[O.tone[e],O.behind[e],O.least[e],O.most[e]]).map(ul).join(`, `)}) : vec4(${[0].flatMap(e=>[O.tone[e],O.behind[e],O.least[e],O.most[e]]).map(ul).join(`, `)});
    float top = g_airC.w, x = min(1.0, top / 0.8) * max(k.z, k.x + k.y * q.x), room = max(0.01, k.w * (1.0 - top));
    float L = max(q.x, min(0.97, max(q.x + 0.03, x > top ? top + room * (1.0 - exp((top - x) / room)) : x)));
    vec2 tone = g_airC.xy * min(1.0, (1.0 - L) / max(0.02, 1.0 - top)) + q.yz * (0.45 - 0.33 * g_airC.z);   // (no lighter colour is as rich as the lamp's own)
    if (abs(u_airH.z) + abs(u_airH.w) > 0.0) tone = mix(u_airH.zw, tone, s);       // (faint light has the hue of the water it came through)
    return okTo(vec3(mix(q.x, L, ${ul(O.dense)} * s), mix(q.yz, tone, pow(s, ${ul(O.late)})))) - c;   // (a step lies between the ground and that tone, its hue behind its light)
  }
  float a = luma(g_air), b = luma(c);
  return a > 0.0 && b > 0.0 ? mix(g_air, c * (a / b), u_ptDith.w * b / (a + b)) : g_air;
}

// What haze (l: shafts, a glow in the sky) adds over c (CPU twin: gfx/air.js hazeOver). As bright as light that is only added; but where the
// light has a colour of its own it keeps it, so a little gold over blue is a dull gold and not the grey between the two.
vec3 hazeOver(vec3 c, vec3 l) {
  float a = luma(l), b = luma(c), top = max(max(l.r, l.g), l.b);
  if (a <= 0.0 || b <= 0.0) return l;
  float own = smoothstep(0.1, 0.5, 1.0 - min(min(l.r, l.g), l.b) / top), w = a / (a + b * (1.0 - 0.6 * own));
  return (a + b) * mix(c / b, l / a, w) - c;
}

// Area glow at the layer position lp of a pixel of scroll class cls (see the header): flat levels per area, the
// brightest area per channel. mat = what the landed share (onMaterial) is multiplied by (the layer's albedo × 4; 1 on
// sky px), zb = the px's depth byte: which areas land there at all (on), and how many bands behind the back wall it is
// (falloff: 0 the wall, 1 … 3 bg1 … bg3, 4 the sky).
vec3 areaGlow(vec2 lp, int cls, vec3 mat, float zb) {
  vec3 g = vec3(0.0);
  vec2 par = u_clsPar[cls];
  float z = zb / 255.0, band = zb > 254.5 ? 4.0 : z <= Z_BG_START ? 0.0 : z < Z_BG_SPLIT1 ? 1.0 : z < Z_BG_SPLIT2 ? 2.0 : 3.0;
  for (int i = 0; i < MAX_AREAS; i++) {
    if (i >= u_areaCount) break;
    vec4 pt = u_area[i], k = u_areaK[i];
    float on = floor(k.x * 0.5), zn = floor(on / 256.0);
    if (on > 0.5 && (zb < zn - 0.5 || zb > on - zn * 256.0 + 0.5)) continue;   // area.on: only px in that depth range
    // the point's place on this layer: where it lines up with the play plane at the point's home camera
    vec2 hc = clamp(pt.xy - VIEW_HALF, vec2(0.0), u_camRange);
    vec2 d = lp + 0.5 - (pt.xy - hc * (vec2(1.0) - par));
    float lv = 0.0;
    if (k.x - 2.0 * on > 0.5) {
      // a pool: nested flat ellipses round the point (pt.zw = half width, half height); the edge is bent by a
      // noise of the pixel's own layer position, so the levels are patches of light and not clean discs
      float e = length(d / pt.zw);
      if (e >= 1.5) continue;
      // (the noise is offset by the point's own place, never by its index in the list: an area keeps its edge when
      // others are added, dropped or reordered, and two identical areas are one)
      // (k.w: the noise cell of a frame that is not 640 × 360-class, 1 / px; 0 = the 9 px cell)
      if (k.z > 0.0) e *= 1.0 + k.z * ((k.w > 0.0 ? vnoise(lp * k.w + pt.xy * vec2(0.37, 0.61)) : vnoise(lp * (1.0 / 9.0) + pt.xy * vec2(0.37, 0.61))) - 0.5);
      for (int j = 0; j < 8; j++) { if (j >= u_areaNl) break; if (e < u_areaLv[j].y) { lv = u_areaLv[j].x; break; } }
    } else {
      float ax = abs(d.x) / pt.z, up = -d.y / pt.w;        // up: 0 at the base, 1 at the top of the glow
      if (up < -0.1 || up >= 1.0 || ax >= 1.0) continue;
      up = max(up, 0.0);
      // nested tapering columns, each one flat
      for (int j = 0; j < 8; j++) { if (j >= u_areaNl) break; if (ax < u_areaLv[j].y * pow(max(1.0 - up / u_areaLv[j].z, 0.0), 0.6)) { lv = u_areaLv[j].x; break; } }
    }
    vec4 col = u_areaCol[i];
    vec3 c = col.rgb * lv;
    if (k.y != 1.0 && band > 0.5) c *= pow(k.y, band);     // weaker on every band further back
    if (col.a > 0.0) c *= mix(vec3(1.0), mat, col.a);      // the share that lands on the layer's material
    g = max(g, c);
  }
  return band > 3.5 ? g * u_areaSky : g;
}

// is buffer px q beyond the play layers' own extent (the world's end)? What shows there is not behind an edge.
bool rimBeyond(ivec2 q) { return q.x < u_rimExt.x || q.y < u_rimExt.y || q.x > u_rimExt.z || q.y > u_rimExt.w; }

// ---- the rim as a LIT PLANE (rim.plane; see the header)
#define RIM_T 24
// rimPlane: this px is of the painted scene, so its mass is measured there, without what moves. A figure that stands under a
// thin bar does not make it thick, and one before a wall's lit top takes nothing from it: no rim follows it about
bool g_still = false;
// is buffer px q OPEN to a rim receiver: a background layer or the sky (fgAll: anything behind the foreground)?
bool rimOpen(ivec2 q, ivec2 hi, bool fgAll, out vec4 na) {
  na = g_still ? texelFetch(u_still, clamp(q, ivec2(0), hi), 0) : texelFetch(u_aux, clamp(q, ivec2(0), hi), 0);
  if (rimBeyond(q)) return false;                           // past the end of the world: not an edge
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  return nzb > 0.5 && (fgAll ? nz >= PLAY_Z_MIN : nz > Z_BEHIND);
}
// One px axis: s = the whole-px step toward the light along it, w = px the rim is wide there, T = least thickness.
// true = px is within w px of an open px that way AND its mass is ≥ T px into the mass and ≥ T px along the edge, on
// the px's own row and on the row T px in.
bool rimAxis(ivec2 px, ivec2 s, int w, int T, ivec2 hi, bool fgAll, out ivec2 q, out vec4 na) {
  int k = 0;
  for (int i = 1; i <= 4; i++) {
    if (i > w) break;
    if (rimOpen(px + s * i, hi, fgAll, na)) { k = i; break; }
  }
  if (k == 0) return false;
  q = clamp(px + s * k, ivec2(0), hi);
  vec4 t;
  // The thickness is counted INSIDE the world: a px beyond the play layers' extent is neither open nor mass, so it
  // ends a run and adds nothing to it (a member that only touches the world's end is as thin as it shows)
  for (int j = 1; j <= RIM_T; j++) {                         // into the mass (away from the light)
    if (j > T - k) break;
    if (rimBeyond(px - s * j) || rimOpen(px - s * j, hi, fgAll, t)) return false;
  }
  // along the edge: the member's width on the px's own row AND on the row T px into the mass. A thin member standing
  // under a thin one (a strand or a post under a bar, a comb of strands) is deep on its own column and long on the
  // bar's row, yet narrow on the far row: neither is a mass
  ivec2 p = abs(s.yx);
  for (int r = 0; r < 2; r++) {
    ivec2 o = r == 0 ? px : px - s * max(T - k, 0);
    int run = 1;
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o + p * j) || rimOpen(o + p * j, hi, fgAll, t)) break; run++; }
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o - p * j) || rimOpen(o - p * j, hi, fgAll, t)) break; run++; }
    if (run < T) return false;
  }
  return true;
}
// Rim colour is gated once by the callers of rimLight (u_rimCol.a > 0.5). Do not repeat that compare inside these
// two functions: on ANGLE D3D11 it makes FXC recurse until the GPU process overflows its stack, so composite fails
// to link (issue #3).
vec3 rimPlane(ivec2 px, float z) {
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 hi = textureSize(u_aux, 0) - 1, q;
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  int T = int(u_rimP.z + 0.5), wx = int(abs(u_rimP.x) + 0.5), wy = int(abs(u_rimP.y) + 0.5);
  vec4 na;
  g_still = texelFetch(u_still, px, 0).r == texelFetch(u_aux, px, 0).r;
  bool hit = wy > 0 && rimAxis(px, ivec2(0, u_rimP.y > 0.0 ? 1 : -1), wy, T, hi, fgAll, q, na);
  if (!hit) hit = wx > 0 && rimAxis(px, ivec2(u_rimP.x > 0.0 ? 1 : -1, 0), wx, T, hi, fgAll, q, na);
  if (!hit) return vec3(0.0);
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  vec3 r = u_rimCol.rgb;
  if (nz <= Z_BEHIND) return r;
  // (not through something that moves and stands before that neighbour now: the colour there is its own)
  if (u_rimK.x > 0.0 && na.g > 0.0 && texelFetch(u_aux, q, 0).r == na.r) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
  if (u_rimK.y > 0.0 && u_areaCount > 0) {
    int nc = scrollClass(nzb);
    r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), nzb) * u_rimK.y;
  }
  return r;
}


// Rim light of a play-plane or foreground px (env.rim; see the header): its colour when a neighbour toward the light
// is behind the play plane, plus what bleeds through from that neighbour. × the receiver's albedo by the caller.
vec3 rimLight(ivec2 px, float z) {
  if (u_rimP.z > 0.5) return rimPlane(px, z);              // rim.plane: the lit plane instead of the edge
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 st = ivec2(u_rim.xy), hi = textureSize(u_aux, 0) - 1;
  if (rimBeyond(px)) return vec3(0.0);                     // a px that is itself past the world's end has no edge
  // the world ends at the play layers' extent: a neighbour past it is read at the nearest px inside, so the face the
  // world's end cuts meets only its own mass (no rim) and an edge that runs up to the end keeps its rim to the last px
  ivec2 lo = max(ivec2(0), u_rimExt.xy), up = min(hi, u_rimExt.zw);
  // rim.fg 'all': a foreground px stands against whatever is behind the foreground (the play plane too)
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  for (int k = 1; k <= 4; k++) {
    if (float(k) > u_rim.z + 0.5) break;
    ivec2 q = clamp(px + st * k, lo, up);
    vec4 na = texelFetch(u_aux, q, 0);
    float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
    if (nzb < 0.5 || (fgAll ? nz < PLAY_Z_MIN : nz <= Z_BEHIND)) continue;   // still the play plane / foreground: look one px further
    vec3 r = u_rimCol.rgb;
    if (nz <= Z_BEHIND) return r;                          // (fg 'all') a play-plane neighbour: the rim colour, no bleed
    if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
    if (u_rimK.y > 0.0 && u_areaCount > 0) {
      int nc = scrollClass(nzb);
      r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), nzb) * u_rimK.y;
    }
    return r;
  }
  return vec3(0.0);
}

// The rim on its receiver: c + rim × albedo, of which the share rim.solid is the light's own colour whatever the
// albedo; then held under the bloom threshold (u_rimK.w > 0), unless the px was over it before the rim.
vec3 rimAdd(vec3 c, vec3 albedo, vec3 r) {
  vec3 v = c + r * mix(albedo, vec3(1.0), max(u_rimK.z - 1.0, 0.0));
  if (u_rimK.w > 0.0) {
    float cap = max(u_rimK.w, luma(c)), m = luma(v);
    if (m > cap) v *= cap / m;
  }
  return v;
}

// an unlit px: the tone t (sRGB) with the grade undone
vec3 unlitTone(vec3 t) { return srgbToLinear(clamp((t - 0.5) * u_unlit.x + 0.5, 0.0, 1.0)) * u_unlit.yzw; }

// a px of material id that keeps to a ramp, under a light: its lightness goes as far along the ramp as the light takes the ramp's
// middle. which: the ramp the colour of the light asks for, 0 … 2
vec3 onRamp(vec3 albedo, vec3 light, int id, out float which) {
  vec4 own = texelFetch(u_matTab, ivec2(id, 3), 0), of = texelFetch(u_matTab, ivec2(id, 2), 0) * 255.0;
  vec3 mid = srgbToLinear(own.rgb), v = albedo * light + mid * 0.002;      // (its hue still counts under a thick veil)
  float to = clamp(okL(albedo) + (okL(mid * light) - okL(mid)) * own.a * 15.9375, 0.0, 1.0) / max(okL(v), 1.0e-4);     // (black paint on a black ramp: 0 / 0)
  which = 0.0;
  if (of.r > 0.5) {
    vec3 q = log(max(light, vec3(1.0e-4)));
    vec2 hue = vec2(q.r - q.g, q.b - q.g);
    float d = length(hue), e = distance(hue, (of.rg - 128.0) / 32.0);
    if (e < d) { d = e; which = 1.0; }
    if (of.b > 0.5 && distance(hue, (of.ba - 128.0) / 32.0) < d) which = 2.0;
  }
  return v * (to * to * to);
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec3 albedo = srgbToLinear(alb.rgb);
  // the pixel's own layer, its home view and the far-layer position its frozen light comes from
  int cls = scrollClass(zb);
  vec2 lp = vec2(px + u_clsScroll[cls]), homeCam;
  vec2 hv = homeView(lp, u_clsPar[cls], u_camRange, homeCam);
  // frozen light: read in the pixel's own layer (rigid on every layer), or — overlay mode — in one layer's
  // space for every pixel
  int lc = u_frzCls >= 0 ? u_frzCls : cls;
  float shAmt;
  vec3 shafts = shaftLight(uv, vec2(px + u_clsScroll[lc]), u_frzBand[lc], shAmt);
  bool rigid = u_giFar.a > 0.5;

  if (zb < 0.5) { o = vec4(0.0, 0.0, 0.0, 0.0); return; }

  float z = zb / 255.0;
  // the px's material row and baked occlusion (id 0, ao 0 = plain shading)
  vec4 mrow = vec4(1.0, 0.0, 0.0, 0.0);
  float mao = 0.0;
  bool munlit = false, mrim = true, lone = false;
  int mheld = 0;                                            // the material of a px that keeps to a ramp
  float mkey = 1.0, mlamps = 1.0;                           // the px's own share of the key and of the lamps
  if (u_matK.x > 0.5) {
    vec2 mb = texelFetch(u_mat, px, 0).rg;
    int mid = int(mb.r * 255.0 + 0.5);
    if (zb < 254.5) mao = mb.g;                             // (of its material the sky takes unlit and ramp alone)
    if (mao > 0.998) { mao = 0.0; lone = true; g_mid = floor(aux.ba * 255.0 + 0.5) - 128.0; }   // a round mark of the batch: its facing is the way from its middle
    if (mid > 0) {
      mrow = texelFetch(u_matTab, ivec2(mid, 0), 0);
      mrow.x *= ${rt.toFixed(7)};
      vec4 m2 = texelFetch(u_matTab, ivec2(mid, 1), 0);
      int mk = int(m2.a * 255.0 + 0.5);                     // key × 16 over the switches that are off (material.js MAT_OFF)
      munlit = m2.r > 0.5; mheld = !munlit && m2.r > 0.2 ? mid : 0; mlamps = m2.b * ${rt.toFixed(7)}; mkey = float(mk >> 3) / 16.0; mrim = (mk & ${it.rim}) == 0;
    }
  }
  // (an unlit material wins over the framing band: its own tone, not the band's)
  if (u_frame.a > 0.0 && z < u_frame.a) if (!munlit) {      // framing band: one fixed tone (env.frame, nearer than its z)
    vec3 fc = u_frame.rgb, fr = vec3(0.0);
    if (u_rimCol.a > 0.5 && mrim) { fr = rimLight(px, z); fc = rimAdd(fc, albedo, fr); }   // env.rim: the edge of the flat band that faces the light
    // a rim-LINE px is never dithered, on the flat frame as on the play plane (alpha 1 = the grade leaves it alone)
    o = vec4(u_mode != 0 ? vec3(0.0) : fc, u_rimK.z > 0.5 && max(max(fr.r, fr.g), fr.b) > 0.0 ? 1.0 : 0.0);
    o.a = flagOut(o.a);
    return;
  }
  vec2 n = lone ? vec2(0.0) : (aux.ba * 255.0 - 128.0) / 127.0;
  float nl = dot(n, n);
  vec2 world = u_camera + gl_FragCoord.xy - 1.5;            // integer world px
  bool behind = z > Z_BEHIND;                               // background layers
  // darkness of the PLACE: play plane and foreground only, read at the pixel's world position
  float dk = 0.0;
  if (u_dark.w > 0.5 && !behind) {
    dk = u_dark.x * textureLod(u_darkMap, (world + 0.5 - u_darkRect.xy) * u_darkRect.zw, 0.0).r;
    g_poolK = smoothstep(0.05, 0.30, dk);
  }
  g_dith = bayer4(ivec2(world - g_mid));

  // ---- the lamps of the play plane (addLight), in ONE call for every px: the shader holds their code once. Their surface
  // light is for the play plane and the foreground, never behind it (it would slide). Their beams stand in the air at
  // their own plane, in front of the layers behind and of the sky too
  vec3 ptL = vec3(0.0);
  bool actor = zb >= ZB_ACTOR_MIN && zb <= ZB_ACTOR_MAX;
  float beams = u_scat.x > 0.0 ? (zb > u_scat.w ? 2.0 : 1.0) : 0.0;     // (1: a nearer px has them where it is a lamp's housing)
  if (u_ptCount > 0 && (beams > 1.5 || !behind)) {
    if (beams > 0.5 && u_scat.y < -0.5) { g_grain = airGrain(world); g_order = bayer4(ivec2(world)); }
    if (u_ptW.x > 0.0 || u_ptW.y > 0.0) {
      vec2 wq = (world - g_mid) * u_ptW.w;
      g_wob = 0.62 * vnoise(wq) + 0.38 * vnoise(wq * 2.3 + 31.7) - 0.5;
    }
    if (!behind) { g_gloss = mrow.y; g_thin = mrow.z; }
    ptL = pointLight(gl_FragCoord.xy, behind ? vec2(0.0) : n, !behind && z >= PLAY_Z_MIN - 0.004 && alb.a >= 0.5, actor && zb < ZB_HERO_MAX, zb, !behind, beams);
  }

  if (zb > 254.5) {                                         // sky: unlit backdrop + air light
    vec3 skyC = albedo;
    if (u_skyA.a > 0.5 && !munlit && mheld == 0) {
      // the well in flat levels: the sky pass's own expression at the pixel's home view, elliptical, resolved to
      // u_skyA.a levels whose edges are an ordered dither in the sky's own layer
      vec2 v = hv + 0.5;
      vec2 gc = u_skyP.xy - floor(homeCam * u_skyQ.xy);
      vec3 base = mix(u_skyA.rgb, u_skyB.rgb, clamp(v.y / u_skyQ.z, 0.0, 1.0));
      // only the sky pass's OWN px: what it wrote here is this gradient + its round glow (gbuffer.glsl.js SKY_FS). A px
      // that holds anything else was painted on the sky layer or drawn there by a kit, and keeps its albedo
      float g0 = clamp(1.0 - length(v - gc) * u_skyP.z, 0.0, 1.0);
      vec3 own = linearToSrgb(clamp(base + u_skyG.rgb * (g0 * g0 * (3.0 - 2.0 * g0)), 0.0, 1.0));
      vec3 dv = abs(own - alb.rgb);
      if (max(max(dv.r, dv.g), dv.b) < 2.5 / 255.0) {
        // (no perfect rings round a sun: a noise of the sky's own px moves the edge of a level by a few px)
        float g = clamp(1.0 - length((v - gc) * u_skyP.zw) + 8.0 * u_skyP.z * (vnoise(lp * 0.13) - 0.5), 0.0, 1.0);
        g = g * g * (3.0 - 2.0 * g);
        float lv = clamp(floor(g * u_skyA.a + 0.5 + (bayer4(ivec2(lp)) - 0.5) * u_skyB.a), 0.0, u_skyA.a);
        skyC = lv < 0.5 ? base : u_skyG.a > 0.5 ? u_skyRamp[int(min(lv, 4.0)) - 1] : base + hazeOver(base, u_skyG.rgb * (lv / u_skyA.a));
      }
    }
    // (a tone that is to stay as it is painted: only sky.gain moves it)
    float skyW = 0.0;
    if (munlit) skyC = unlitTone(u_light.w == 1.0 ? alb.rgb : linearToSrgb(min(skyC * u_light.w, vec3(1.0))));
    else if (mheld > 0) skyC = onRamp(skyC, vec3(u_light.w), mheld, skyW);
    else skyC *= u_light.w;
    vec3 air = hazeOver(skyC, shafts * u_misc.x);           // env.shafts.sky: the haze over a painted sky (1 = all of it)
    if (u_areaCount > 0) air += areaGlow(lp, cls, vec3(1.0), zb);
    vec3 c = skyC + air;
    c += airOver(c); air += g_airT.x > 0.0 ? airOver(vec3(0.0)) : g_air;   // (the 'haze' view shows the light in the air as it is)
    // a = 1 in a beam: its flat tones are not dithered, on the sky as on a wall
    o = vec4(u_mode == 1 ? vec3(0.0) : u_mode == 2 ? vec3(1.0) : u_mode == 3 ? air : c, munlit ? 2.0 : mheld > 0 ? 4.0 : g_airT.x > 0.0 || max(max(g_air.r, g_air.g), g_air.b) > 0.02 ? 1.0 : 0.0);
    o.a = flagOut(o.a);
    return;
  }

  // ---- light
  float fgW = mix(u_light.x, 1.0, smoothstep(Z_FRAME, Z_FULL_FG, z));
  vec3 L = mix(behind ? u_ambNearF : u_ambNear, behind ? u_ambFarF : u_ambFar, clamp((z - Z_FRONT) / (Z_FAR - Z_FRONT), 0.0, 1.0));
  int li = z < Z_BG_SPLIT1 ? 0 : z < Z_BG_SPLIT2 ? 1 : 2;   // background band of a px beyond Z_BG_START (bg1 … bg3)
  if (behind) {                                             // a far layer's own ambient (env.ambient.bg1 … bg3)
    if (z > Z_BG_START && u_ambL[li].a > 0.5) L = u_ambL[li].rgb;
  }
  L *= 1.0 - u_dark.y * dk;                                 // the fill keeps a floor in the dark (darkAmbient)
  // ambient.form: the fill comes from the sky, so a facet that faces up gets more of it and one that faces down less —
  // the form a mass keeps where no key reaches it (in shade, behind the play plane where the GI is one constant)
  if (u_far2.z > 0.0 && nl > 0.001) L *= max(1.0 - u_far2.z * n.y, 0.0);
  // baked contact / crevice occlusion dims the fill, and the key less (env.occlusion)
  float aoKey = 1.0;
  if (mao > 0.0) { L *= 1.0 - mao * u_matK.y; aoKey = 1.0 - mao * u_matK.z; }
  vec3 Lfill = L;

  float sunVis = textureLod(u_sunTex, uv, 0.0).r;
  if (behind && u_far.x > 0.0) sunVis *= mix(1.0, smoothstep(u_shaftQ.z, u_shaftQ.w, shAmt), u_far.x);
  // key shade baked into a background layer (paint/surface.js castKeyShade / paintKeyShade write the occ byte there):
  // a function of the layer's own px, so rigid
  if (behind && u_far2.x > 0.5) sunVis *= mix(1.0, u_far2.y, alb.a);
  // how deep this px sits in that baked shade, for what is added after the key (haze, shafts, pools); an emitter's
  // occ byte is its GI level, never shade
  float shade = behind && u_far2.x > 0.5 && aux.g <= 0.0 ? alb.a : 0.0;
  // sun.face < 1: a camera-facing px gets that share of the key, a facet tilted toward the light more, one rolling away
  // less (its face share × nz) — high suns light tops and ledges, faces stay in half light (face 1 = 1 + wrap·N·L)
  float face = u_sun.w < 0.999 ? mix(1.0, sqrt(max(1.0 - nl, 0.0)), 1.0 - u_sun.w) * u_sun.w : 1.0;
  vec2 toSun = u_sun.xy;
  if (behind && u_sunAt.z > 0.5) {                          // the sun stands in the picture: the px's own way to it (home view: rigid)
    vec2 d = u_sunAt.xy - hv - 0.5; float d2 = dot(d, d);
    toSun = d * inversesqrt(max(d2, 1.0)); sunVis /= 1.0 + d2 * u_sunAt.w;
  }
  float sunN = clamp(face + u_sun.z * dot(n, toSun), 0.0, 2.0);
  vec3 sunK = (behind ? u_sunColorF : u_sunColor) * (sunVis * fgW * (1.0 - dk) * aoKey * mkey);
  L += sunK * sunN;
  vec3 sunMod = sunK * (sunN - u_sun.w);                   // the key's MODELLING: lit facets +, shaded facets − (fog.form)

  bool giConst = rigid && behind;                           // constant skylight behind the play plane
  vec3 gi = giConst ? u_giFar.rgb / max(u_gi.x, 1.0e-4) : giFetch(uv - g_mid * u_invBuf);
  // darkness map: the GI was traced with ONE sky scale for the scene; give this pixel the skylight of its own place
  // (alpha: the scene's share of the GI, below 1 where the marks of effects shine; their light is no skylight)
  if (u_dark.w > 0.5 && !giConst) gi += min(gi * textureLod(u_giTex, uv, 0.0).a, u_giSky) * ((1.0 - dk) / max(u_dark.z, 1.0e-3) - 1.0);
  float giD = z <= Z_WALL ? 1.0 : exp(-(z - Z_WALL) * u_gi.y * 3.0);
  float giN = 1.0;
  if (!giConst && nl > 0.001 && u_gi.z > 0.0) {
    vec2 dir; float conf;
    if (u_gi.w != 0.0) {
      dir = textureLod(u_giDir, uv, 0.0).rg * u_gi.w;       // toward the dominant light
      float dl = length(dir);
      conf = clamp(dl * 4.0, 0.0, 1.0);
      dir = dl > 1e-5 ? dir / dl : vec2(0.0);
    } else {
      vec2 e = 2.0 * u_invBuf;
      float gx = luma(giFetch(uv + vec2(e.x, 0.0))) - luma(giFetch(uv - vec2(e.x, 0.0)));
      float gy = luma(giFetch(uv + vec2(0.0, e.y))) - luma(giFetch(uv - vec2(0.0, e.y)));
      dir = vec2(gx, gy);
      float gl = length(dir);
      conf = clamp(gl / (luma(gi) * 0.2 + 1e-4), 0.0, 1.0);   // relative change over 4 px
      dir = gl > 1e-7 ? dir / gl : vec2(0.0);
    }
    giN = clamp(1.0 + u_gi.z * conf * dot(n, dir), 0.0, 2.0);
  }
  L += gi * (u_gi.x * giD * giN * fgW) + g_bounce * (u_gi.x * giD * fgW);

  if (u_light.z > 0.5) L = bandLight(L, u_light.z, bayer4(ivec2(lp)));
  // actors keep a least light: the tones of a character survive in a dark scene
  if (u_actor.a > 0.5 && actor) L = max(L, u_actor.rgb);

  // the lamps' surface light as this px takes it
  if (!behind) { float k = fgW * aoKey * mlamps; ptL *= k; g_spec *= k; g_edge *= k; }
  if (u_lampK > 0.0 && behind) {                            // the lamps of the px's own layer: read at its layer px, so rigid
    vec4 lb = u_lampBand[cls];
    ivec2 lt = ivec2(lp - lb.xy);
    if (lt.x >= 0 && lt.y >= 0 && lt.y < int(lb.w) && lt.x < textureSize(u_lampTex, 0).x) {
      vec4 lm = texelFetch(u_lampTex, ivec2(lt.x, lt.y + int(lb.z)), 0);
      if (abs(z - lm.a) < CLS_TOL) ptL = lm.rgb * (u_lampK * aoKey * mlamps);   // (a: the depth of the layer they stand on)
    }
  }
  // receive: the share of the key, the bounce and the lamps a material takes on top of its fill
  if (mrow.x != 1.0) { L = Lfill + (L - Lfill) * mrow.x; ptL *= mrow.x; }

  // Non-emissive light stays under litClamp; with env.warmCap, warm light (r/g in the ratio range) stops at the warm
  // clamp through a shoulder (identity below the knee), so what it lights keeps its material and form
  vec3 lit = albedo * (L + ptL);
  float m = max(max(lit.r, lit.g), lit.b);
  float warm = u_warm.z < u_warm.w ? smoothstep(u_warm.z, u_warm.w, lit.r / max(lit.g, 1e-4)) : 0.0;
  float cap = mix(u_far.y, min(u_far.y, u_warm.x), warm);
  float knee = cap * mix(1.0, u_warm.y, warm);
  if (m > knee) lit *= (cap - knee > 1.0e-4 ? knee + (cap - knee) * (1.0 - exp(-(m - knee) / (cap - knee))) : cap) / m;
  // A px that keeps to its ramp (material.js): the light moves its tone, by as much as it moves the MIDDLE of the ramp, times the
  // contrast. So all px of a material move alike under one light: its marks keep their distance in deep shade, and the edge of a
  // pool runs clean through them. No cap and no toe: the ramp has its own ends. What follows (glow, gloss, rim, haze, veils) lies over
  // the tone, and the grade shows the step nearest to it in lightness, on the ramp the colour of the light asks for: which, 0 … 2.
  float which = 0.0;
  if (mheld > 0) lit = onRamp(albedo, L + ptL, mheld, which);
  // toe: nothing lit sinks under env.toe (see the header)
  if (u_toe.a > 0.5 && mheld == 0) {
    float tl = max(max(u_toe.r, u_toe.g), u_toe.b), ml = max(max(lit.r, lit.g), lit.b);
    // u_toe.a = 1: soft maximum (the darks all land ON the toe). u_toe.a = 1 + K (K ≥ 1.5): the lift fades as
    // e^(−l / (K·toe)) — slope 1 − 1/K at black, so tones darker than the toe keep most of their separation.
    // toeAlbedo: the lift is scaled by the albedo, its shape is not
    float tk = u_toe2.x > 0.0 ? 1.0 + u_toe2.x * clamp(luma(albedo) * u_toe2.y - 1.0, u_toe2.w, 1.0) : 1.0;
    lit += u_toe.rgb * (tk * (u_toe.a > 1.5 ? exp(-ml / ((u_toe.a - 1.0) * max(tl, 1.0e-5))) : (sqrt(ml * ml + tl * tl) - ml) / max(tl, 1.0e-5)));
  }
  lit += albedo * (aux.g * 4.0 * u_light.y);
  // transl: light through the px (the key its front does not get; the area glow of its own layer position)
  if (mrow.z > 0.0) {
    vec3 thr = sunK * clamp(1.0 - sunN, 0.0, 1.0);
    if (u_areaCount > 0) thr += areaGlow(lp, cls, vec3(1.0), zb);
    lit += albedo * thr * mrow.z;
  }
  // the edge of a body before a lamp: light that comes round it, whatever its paint (a dark outline shows it too)
  lit += g_edge * 0.12;
  // gloss: the light's own colour in flat levels, under the bloom threshold
  if (mrow.y > 0.0) {
    vec3 sp = g_spec + sunK * glossLevel(n, vec3(toSun, 1.0));
    if (max(max(sp.r, sp.g), sp.b) > 0.0) {
      vec3 v = lit + sp * mrow.y;
      if (u_matK.w > 0.0) { float cp = max(u_matK.w, luma(lit)), mv = luma(v); if (mv > cp) v *= cp / mv; }
      lit = v;
    }
  }
  // env.rim: light from behind on the silhouette edge that faces it (play plane and foreground only)
  vec3 rimL = vec3(0.0);
  if (u_rimCol.a > 0.5 && !behind && !munlit && mrim) { rimL = rimLight(px, z); lit = rimAdd(lit, albedo, rimL); }
  // unlit: the albedo is the final tone (the grade undone); nothing above reaches it
  if (munlit) lit = unlitTone(alb.rgb);
  // the line is never dithered (a seam between two palette entries would dot it)
  bool rimLine = u_rimK.z > 0.5 && max(max(rimL.r, rimL.g), rimL.b) > 0.0;

  // ---- depth fog (never on the play plane)
  float d = clamp((z - u_fog.y) / max(1.0 - u_fog.y, 1e-3), 0.0, 1.0);
  float f = behind ? 1.0 - exp(-2.0 * u_fog.x * d * d) : 0.0;
  // a background band's own fog (env.fog.layers): its density on the same curve, or its share outright
  bool fogBand = behind && z > Z_BG_START;
  if (fogBand && u_fogLK[li].x > 0.5) f = u_fogLK[li].x > 1.5 ? u_fogLK[li].y : 1.0 - exp(-2.0 * u_fogLK[li].y * d * d);
  // height: at the pixel's home world y when rigid (the world row it sits behind when it crosses the centre)
  if (u_fog.z != 0.0) f *= exp(-u_fog.z * max((u_fog2.x - (rigid ? hv.y + homeCam.y : world.y)) * u_fog2.y, 0.0));
  if (u_fog.w > 0.0 && f > 0.0) {
    // the pixel's own layer space: mist bands move with the layer they fog, not with the play plane
    vec2 wp = rigid ? floor(lp * 0.5) : floor(((gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z))) * 0.5);   // 2×2 layer blocks
    // (it stands still: a drifting quantised field re-forms its bands. Mist that moves is a thing of the scene: lobes/lie.js)
    float mn = 0.65 * vnoise(wp * (2.0 * u_fog2.z)) + 0.35 * vnoise(wp * (5.4 * u_fog2.z) + 17.0);
    mn = floor(mn * 6.0 + 0.5) / 6.0;                       // quantised → flat pixel-art bands
    f = clamp(f * (1.0 + u_fog.w * (mn * 2.0 - 1.0) * 2.0), 0.0, 1.0);
  }
  if (u_toe2.z > 0.0 && behind) f *= 1.0 - clamp(aux.g * 4.0 * u_toe2.z, 0.0, 1.0);   // a far emitter's own glow reaches through the haze
  // fog.keepShade: a px in baked key shade takes less of the haze (the dark end of a far plane survives a day haze)
  if (u_misc.w > 0.0 && shade > 0.0) f *= 1.0 - u_misc.w * shade;
  vec3 fogCol = mix(u_fogNear, u_fogFar, d);
  if (fogBand && u_fogL[li].a > 0.5) fogCol = u_fogL[li].rgb;
  // fog.hue: the haze takes on the material's own hue (its luma unchanged), so a warm far mass in bright daylight stays
  // warm and lighter instead of going to the fog's grey
  if (u_far2.w > 0.0 && f > 0.0) fogCol *= mix(vec3(1.0), clamp(albedo / max(luma(albedo), 1.0e-3), vec3(0.0), vec3(2.5)), u_far2.w);
  vec3 c = mix(lit, fogCol, f);
  // fog.form: the fog veils the body but keeps this share of the key's modelling (lit ledges, shaded flanks) — a
  // function of the pixel's own normal and depth, so it stays rigid
  if (u_far.w > 0.0 && f > 0.0 && !munlit) c = max(c + albedo * sunMod * (f * u_far.w), vec3(0.0));

  // ---- shafts live between zNear..zFar: the play plane occludes them, far layers are washed
  float shW = smoothstep(u_shaft.x, u_shaft.y, z);
  if (u_barA.x > 0.5) shW = z > u_barD.x ? 1.0 : 0.0;       // bars: one plane; what is behind it receives the whole level
  // sun.farShadowAir: shafts and sun pools do not undo a baked shade
  float through = u_misc.z < 1.0 && shade > 0.0 ? mix(1.0, u_misc.z, shade) : 1.0;
  vec3 air = hazeOver(c, shafts * (shW * through));
  if (u_areaCount > 0 && z >= Z_AIR) air += areaGlow(lp, cls, min(albedo * 4.0, vec3(2.0)), zb) * through;
  c += air;
  c += airOver(c); air += g_airT.x > 0.0 ? airOver(vec3(0.0)) : g_air;   // (the beams stand in front of the layer, shade and all)

  if (u_mode == 1) c = fogCol * f;
  else if (u_mode == 2) c = L + ptL + rimL;
  else if (u_mode == 3) c = air;
  // a = 1 where a point light lights the surface: the grade pass does not dither there
  vec3 lampL = max(ptL, g_air);
  o = vec4(c, rimLine || g_airT.x > 0.0 || max(max(lampL.r, lampL.g), lampL.b) > 0.02 ? 1.0 : 0.0);
  if (munlit) o.a = 2.0;                                    // a fixed tone: the grade adds no bloom and no dither
  else if (mheld > 0) o.a += 4.0 + 2.0 * which;             // it keeps to its ramp: that one (lut.glsl.js SURF)
  o.a = flagOut(o.a);
}
`,ml=`${hi}
${ia}
${sa}
${fl}
uniform ivec4 u_at;
uniform float u_scale;      // the map holds the light × this
out vec4 o;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_at.xy, lp = t + u_at.zw;
  vec4 aux = texelFetch(u_aux, t, 0);
  g_dith = bayer4(lp);
  if (u_ptW.x > 0.0) { vec2 wq = vec2(lp) * u_ptW.w; g_wob = 0.62 * vnoise(wq) + 0.38 * vnoise(wq * 2.3 + 31.7) - 0.5; }
  o = vec4(pointLight(vec2(t) + 0.5, (aux.ba * 255.0 - 128.0) / 127.0, texelFetch(u_scene, t, 0).a >= 0.5, false, floor(aux.r * 255.0 + 0.5), true, 0.0) * u_scale, 0.0);
}
`,hl=Object.freeze({normal:0,fog:1,light:2,haze:3}),gl=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,_l=e=>e<=0?0:e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;Object.freeze({plain:0,point:1,spark:2,glow:3,spot:4,tube:5,pane:6});const eu=Object.freeze([`plain`,`point`,`spark`,`glow`,`spot`,`tube`,`pane`]),tu=e=>e===1||e===4||e===5||e===6,nu=Object.freeze({bars:[1,6,.5],grid:[2,4,.8],rings:[3,6,.5],leaves:[4,7,.6],slots:[5,7,.4]}),ru=[6,1,1],iu=2*Math.PI,au=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,ou=(e,t,n)=>e<t?t:e>n?n:e,su=(e,t)=>{let n=Math.round((e-Math.floor(e))*t);return(n>=t?0:n)/t},cu=Math.log(O.power/k[1]);function lu(e,t,n,r){let i=t*e.pt[2];if(r||!(n>0)||e.scat[1]>.5)return i;let a=Math.max(1,t*e.pt[1]);return Math.exp(-i/a)<=(e.ptQ[0]<-.5?e.ptT[2]:e.ptT[2]*e.ptQ[1])?Math.max(i,e.scat[1]<0?cu*a+2*e.airK[3]+e.scat[2]:5.5*a):i}const uu=(e,t,n)=>!n||t.kind===6?0:n.scatter>=0?n.scatter:tu(t.kind)&&!t.soft?e.airShow:0,du=(e,t,n)=>!!e.soft||t===5||t===4&&!!n&&((n.cookie&7)==3||(n.cookie&7)==6),fu=(e,t)=>e>0&&t>.17?.5*Math.min(512,e)*t/Math.sqrt(1-t*t):0,pu=()=>({on:0,z:0,land:!0,scatter:0,front:0,back:0,lift:0,dx:0,dy:1,share:0,ca:1,cookie:0,detail:0,hx:0,hy:0,mx:0,my:0,mask:null,lit:1,from:0,to:0,far:0,ux:0,uy:0,vx:0,vy:0,b0:0,bu:0,bv:0,side:0,row:0}),mu=/* @__PURE__ */ new WeakMap;function hu(e){if(!Array.isArray(e))return ed(),null;let t=mu.get(e);if(t!==void 0)return t;let n=e.length,r=e.reduce((e,t)=>Math.max(e,typeof t==`string`?t.length:65),0);if(n<1||n>64||r<1||r>64)return ed(),mu.set(e,null),null;let i=new Uint8Array(r*n*2),a=0;for(let t=0;t<r;t++){let o=0;for(let s=0;s<n;s++){let n=e[s][t]===`#`?255:e[s][t]===`+`?128:0;i[(s*r+t)*2]=n,n>o&&(o=n),a+=n}for(let e=0;e<n;e++)i[(e*r+t)*2+1]=o}return t={w:r,h:n,data:i,lit:a/(r*n*255),id:++_u},mu.set(e,t),t}let gu=!1,_u=0;function ed(){gu||(gu=!0,console.warn(`[renderer] addLight: a cookie's rows are 1 … 64 strings of 1 … 64 chars ('#' lit, '+' half, else dark): the spot shines without one.`))}function td(e,t,n){if(e.on=si(t.on),e.z=t.z>0?oi(t.z):0,e.land=t.land!==!1&&t.land!==0,e.lift=Math.max(0,au(t.lift,0)),e.scatter=t.scatter===void 0||t.scatter===null?-1:ou(au(t.scatter,0),0,1),e.front=Math.round(ou(au(t.front,0),0,255)),e.back=0,e.dx=0,e.dy=1,e.share=0,e.ca=1,e.cookie=0,e.detail=0,e.hx=0,e.hy=0,e.mask=null,e.lit=1,e.from=0,e.to=0,e.far=0,n===4){let n=su(au(t.dir,Math.PI/2)/iu,65536)*iu;e.dx=Math.cos(n),e.dy=Math.sin(n),e.share=ou(au(t.angle,25),1,180)/180,e.ca=Math.cos(e.share*Math.PI),e.back=fu(au(t.width,0),e.ca);let r=Math.round(ou(au(t.edge,2),0,31)*2),i=t.cookie,a=0;if(i){let t=i.rows?hu(i.rows):null,n=t?ru:!i.rows&&Object.hasOwn(nu,i.kind)?nu[i.kind]:null;if(n){let r=Math.round(ou(au(i.count,n[1]),1,63)),o=t?0:Math.abs(Math.round(au(i.seed,1)))&255;a=n[0]|r<<3|o<<9,e.detail=Math.round(ou(t?t.lit:au(i.width,n[2]),0,1)*255)*4096+Math.round(su(au(i.phase,0),4096)*4096)}else i.rows||function(e){let t=String(e);od.has(t)||(od.add(t),console.warn(`[renderer] addLight: no spot cookie "${t}" (${Object.keys(nu).join(`, `)}; your own: rows: ['.##.', '####']): the spot shines without one.`))}(i.kind);if(t){let n=i.span,r=0,a=0;n&&(r=+n[0],a=Math.min(+n[1],8191),r=r>0?r:0),e.mask=t,e.lit=t.lit,a>r&&(e.from=r,e.to=a,e.far=(r+a)*.5)}}e.cookie=a+r*131072}else if(n===5){let n=au(t.x,0),r=au(t.y,0),i=au(t.x0,n),a=au(t.y0,r),o=au(t.x1,n),s=au(t.y1,r);e.hx=(o-i)*.5,e.hy=(s-a)*.5,e.mx=(i+o)*.5,e.my=(a+s)*.5}else if(n===6){let n=t.across??nd,r=t.up??nd,i=t.blur??nd,a=t.rows?hu(t.rows):null,o=su(au(t.dir,Math.PI/2)/iu,256)*iu;if(e.ux=au(+n[0],0),e.uy=au(+n[1],0),e.vx=au(+r[0],0),e.vy=au(+r[1],0),e.mx=au(t.x,0)+(e.ux+e.vx)*.5,e.my=au(t.y,0)+(e.uy+e.vy)*.5,e.b0=au(+i[0],0),e.bu=au(+i[1],0),e.bv=au(+i[2],0),e.side=t.below>-1e9?1:t.above>-1e9?-1:0,e.row=e.side>0?t.below-e.my:e.side<0?t.above-e.my:0,e.dx=Math.cos(o),e.dy=Math.sin(o),e.share=1,a&&(e.mask=a,e.lit=a.lit),e.side!==0){let t=0,n=0,r=0;for(let i=0;i<36;i++){let a=(i%6-2.5)/6,o=(Math.floor(i/6)-2.5)/6,s=a*e.uy+o*e.vy;s>=e.row==e.side>0&&(t++,n+=a*e.ux+o*e.vx,r+=s)}e.share=t/36,t>0&&(e.hx=n/t,e.hy=r/t)}}}const nd=Object.freeze([0,0,0]),rd=e=>Math.max(e.b0,e.b0+e.bu,e.b0+e.bv,e.b0+e.bu+e.bv,0),id=e=>{let t=Math.abs(e.ux*e.vy-e.uy*e.vx);return t>1e-6?t:0},ad=e=>.5*Math.max(Math.hypot(e.ux+e.vx,e.uy+e.vy),Math.hypot(e.ux-e.vx,e.uy-e.vy)),od=/* @__PURE__ */ new Set;function sd(e,t,n,r,i,a){let o=Math.min(e,n,t*Math.log(1/a)),s=2*o/9,c=0;for(let e=0;e<9;e++){let n=Math.exp(-Math.abs((e+.5)*s-o)/t);c+=n>=r[0]?i[0]:n>=r[1]?i[1]+(i[0]-i[1])*(n-r[1])/(r[0]-r[1]):n>=r[2]?i[2]+(i[1]-i[2])*(n-r[2])/(r[1]-r[2]):i[2]*ou((n-a)/Math.max(r[2]-a,1e-4),0,1)}return c*s/i[0]}const cd=.25;function ld(e,t,n){let r=n.width,i=n.height,a={...ei(e,t),filter:e.NEAREST},o=gr(e,{width:r,height:i,attachments:[a]}),s=gr(e,{width:r,height:i,attachments:[a]}),c=typeof e.getUniformBlockIndex==`function`,l=e=>c?e:e.replace(/layout\(std140\) uniform \w+ \{\n([\s\S]*?)\n\};/g,(e,t)=>t.replace(/^ {2}vec4 /gm,`uniform vec4 `)),u=lr(e,cr,l(ea(pl,t)),`composite`),d=u.loc;e.useProgram(u.program),e.uniform1i(d.u_albedo,0),e.uniform1i(d.u_aux,1),e.uniform1i(d.u_sunTex,2),e.uniform1i(d.u_giTex,3),e.uniform1i(d.u_shaftsTex,4),e.uniform1i(d.u_giDir,5),e.uniform1i(d.u_scene,6),e.uniform1i(d.u_darkMap,7),e.uniform1i(d.u_mat,8),e.uniform1i(d.u_matTab,9),e.uniform1i(d.u_plan,10),e.uniform1i(d.u_masks,11),e.uniform1i(d.u_lampTex,12),e.uniform1i(d.u_still,13);let f=/* @__PURE__ */ new Uint8Array(1024),p=/* @__PURE__ */ new Float32Array(4),m=/* @__PURE__ */ new Float32Array(4),h=mr(e,{width:64,height:4,data:tr(f)}),g=hn(),_=()=>{let t=hn();t!==g&&(g=t,e.bindTexture(e.TEXTURE_2D,h),e.texSubImage2D(e.TEXTURE_2D,0,0,0,64,4,e.RGBA,e.UNSIGNED_BYTE,tr(f)))};e.uniform2f(d.u_invBuf,1/r,1/i);let v=/* @__PURE__ */ new Float32Array(4),y=/* @__PURE__ */ new Float32Array(4),b=/* @__PURE__ */ new Float32Array(4),x=/* @__PURE__ */ new Float32Array(384),S=e=>x.subarray(e*16*4,(e+1)*16*4),C=t=>{if(!c)return null;let n=e.createBuffer();return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,t,e.DYNAMIC_DRAW),e.bindBuffer(e.UNIFORM_BUFFER,null),n},w=(t,n,r)=>{if(!c)return;let i=e.getUniformBlockIndex(t,n);i!==e.INVALID_INDEX&&e.uniformBlockBinding(t,i,r)},T=C(x.byteLength),E=C(384),D=null;w(u.program,`Lamps`,0),w(u.program,`Areas`,1);let O=S(4),k=S(5),A=S(0),j=S(1),M=S(2),N=S(3),P=/* @__PURE__ */ new Float32Array(16),F=/* @__PURE__ */ new Float32Array(64),R=/* @__PURE__ */ new Float32Array(64),z=/* @__PURE__ */ new Float32Array(256),B=/* @__PURE__ */ new Float32Array(256),te=/* @__PURE__ */ new Float32Array(256),V=/* @__PURE__ */ new Float32Array(256),H=/* @__PURE__ */ new Float32Array(48),U=/* @__PURE__ */ new Float32Array(48),W=/* @__PURE__ */ new Float32Array(48),ne=(/* @__PURE__ */ new Int32Array(48)).fill(-1e9),G=0,K=NaN,re=null,ie=!0;function ae(e,t,n,r){let i=-1,a=0,o=-1,s=576;for(let r=0;r<48;r++){if(G-ne[r]>30){i<0&&(i=r);continue}let c=H[r]-e,l=U[r]-t,u=c*c+l*l;if(u<4)return ne[r]!==G&&(W[r]=Math.min(1,W[r]+n),ne[r]=G,H[r]=e,U[r]=t),W[r];ne[r]!==G&&u<s&&(s=u,o=r),ne[r]<ne[a]&&(a=r)}if(r)return-1;if(o>=0)return W[o]=Math.min(1,W[o]+n),ne[o]=G,H[o]=e,U[o]=t,W[o];if(i<0&&ne[a]===G)return 1;let c=i>=0?i:a;return H[c]=e,U[c]=t,W[c]=ie||n>=1?1:Math.min(1,n),ne[c]=G,W[c]}let oe={candidates:0,used:0,budget:12,slots:16,dropped:0,droppedIdx:/* @__PURE__ */ new Int16Array(64),overCap:0,beams:0},se=/* @__PURE__ */ new Float32Array(4),ce=/* @__PURE__ */ new Int16Array(64),le=/* @__PURE__ */ new Float32Array(64),ue=/* @__PURE__ */ new Set,de=/* @__PURE__ */ new Float32Array(64),q=0,fe=e=>e.name||`${eu[e.kind]||`plain`} at view ${Math.round(e.x-1)},${Math.round(e.y-1)}`;function pe(e,t,n,r){if(ue.size>96)return;let i=[],a=0;for(let n=0;n<2;n++)for(let r=0;r<t;r++){let t=e[oe.droppedIdx[r]];if(!t.name!=(n===1))continue;let o=fe(t);ue.has(o)||(ue.add(o),a++,i.length<4&&i.push(`"${o}" ${Math.round(de[r]*100)} %`))}a!==0&&console.warn(`[renderer] light budget: ${n} analytic lights reach the view and ${r} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${i.join(`, `)}${a>i.length?`, +${a-i.length} more`:``}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max 16). stats.lightBudget lists them.`)}let me=/* @__PURE__ */ new Float32Array(3),he=/* @__PURE__ */ new Float32Array(4),ge=/* @__PURE__ */ new Int32Array(16),_e=/* @__PURE__ */ new Float32Array(4),et=(/* @__PURE__ */ new Float32Array(8)).fill(-10),tt=(/* @__PURE__ */ new Float32Array(16)).fill(1),nt=/* @__PURE__ */ new Float32Array(2),rt=new Float32Array([1,1]),it={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.LINEAR},at=mr(e,{width:1,height:1,data:new Uint8Array([255]),...it}),ot=mr(e,{width:1,height:1,data:/* @__PURE__ */ new Uint8Array(4)}),st=null,ct=0,lt=0,ut=-1,dt=/* @__PURE__ */ new Float32Array(4),ft=/* @__PURE__ */ new Float32Array(4),pt={tex:at,u:dt,rect:ft};function mt(t){let n=t.darkMap;return!n||!n.on||!n.data||!(n.cols>0&&n.rows>0)||n.data.length<n.cols*n.rows?!1:(n.version===ut&&st||(e.activeTexture(e.TEXTURE7),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!st||n.cols!==ct||n.rows!==lt?(st&&e.deleteTexture(st),st=mr(e,{width:n.cols,height:n.rows,data:n.data,...it}),ct=n.cols,lt=n.rows):(e.bindTexture(e.TEXTURE_2D,st),e.texSubImage2D(e.TEXTURE_2D,0,0,0,ct,lt,e.RED,e.UNSIGNED_BYTE,n.data)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),ut=n.version),!0)}let ht=null,gt=/* @__PURE__ */ new Uint8Array(6),_t=Array.from({length:16},()=>({mask:null,from:0,to:0,used:-1}));function J(t){let n=0;for(let e=0;e<16;e++){let r=_t[e];if(r.mask===t.mask&&r.from===t.from&&r.to===t.to)return r.used=G,e;r.used<_t[n].used&&(n=e)}let r=_t[n],i=t.mask,a={internalFormat:e.RG8,format:e.RG};if(r.used===G)return-1;r.mask=i,r.from=t.from,r.to=t.to,r.used=G;let o=Math.round(t.from*8),s=Math.round(t.to*8);return gt[0]=i.w,gt[1]=i.h,gt[2]=o&255,gt[3]=o>>8,gt[4]=s&255,gt[5]=s>>8,e.activeTexture(e.TEXTURE11),ht?e.bindTexture(e.TEXTURE_2D,ht):ht=mr(e,{width:64,height:1040,...a}),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texSubImage2D(e.TEXTURE_2D,0,0,n*65,3,1,a.format,e.UNSIGNED_BYTE,gt),e.texSubImage2D(e.TEXTURE_2D,0,0,n*65+1,i.w,i.h,a.format,e.UNSIGNED_BYTE,i.data),e.pixelStorei(e.UNPACK_ALIGNMENT,4),n}let en=/* @__PURE__ */ new Float32Array(4),tn=/* @__PURE__ */ new Float32Array(4),nn=/* @__PURE__ */ new Float32Array(4),rn=/* @__PURE__ */ new Float32Array(4),an=/* @__PURE__ */ new Float32Array(4),on=/* @__PURE__ */ new Float32Array(12),sn=on,cn=on.subarray(0,4),ln=on.subarray(4,8),un=on.subarray(8,12),dn=/* @__PURE__ */ new Float64Array(6);function fn(e,t,n,r,i,a){let o=t.ptTint,s=dn[2],c=Math.max(1,dn[3]*t.pt[1]),l=n.aspect,u=lu(t,dn[3],dn[5],du(n,r,i)),d=Math.min(1.999,dn[5])+(i&&t.floor[0]<.5?2*i.front:0);if(z[e]=dn[0],z[e+1]=dn[1],z[e+2]=c,z[e+3]=u,te[e]=l>0?l:1,te[e+1]=n.soft?-1-d:d,te[e+2]=i?i.on+(t.floor[0]<.5?65536*i.z:0):0,te[e+3]=0,i&&!i.land&&(te[e+2]=-1-te[e+2]),V[e]=0,V[e+1]=0,V[e+2]=0,V[e+3]=0,i&&r===4){if(te[e]=i.back,te[e+3]=i.cookie,V[e]=i.dx,V[e+1]=i.dy,V[e+2]=i.ca,V[e+3]=i.detail,i.mask){let t=J(i);te[e+3]=t<0?(i.cookie>>17)*131072:i.cookie+t*512}}else if(i&&r===6){let t=i.ux*i.vy-i.uy*i.vx,n=Math.abs(t)>1e-6?1/t:0,r=Math.round(Math.atan2(-i.dy,-i.dx)/iu*256)&255;z[e]=dn[0]-(i.ux+i.vx)*.5,z[e+1]=dn[1]-(i.uy+i.vy)*.5,z[e+2]=i.b0,z[e+3]=i.bu,te[e]=i.bv,te[e+1]=i.side*(Math.round(dn[1]+i.row)+8192),te[e+2]=i.on+65536*r,te[e+3]=i.mask?J(i):-1,V[e]=i.vy*n,V[e+1]=-i.vx*n,V[e+2]=-i.uy*n,V[e+3]=i.ux*n}else i&&r===5&&(te[e]=1,te[e+1]=d,V[e]=i.hx,V[e+1]=i.hy,V[e+2]=1/sd(Math.sqrt(i.hx*i.hx+i.hy*i.hy),c,u,t.ptT,t.ptV,t.ptQ[0]<-.5?t.ptT[2]:t.ptT[2]*t.ptQ[1]));B[e]=a[0]*s*o[0],B[e+1]=a[1]*s*o[1],B[e+2]=a[2]*s*o[2],B[e+3]=dn[4]}let pn=/* @__PURE__ */ new Map;function mn(e,t){for(let n=0;n<e;n++){let e=n*4,r=M[e+1],i=r<-.5?-1-r:r,a=i-2*Math.floor(i/2),o=j[e],s=j[e+1],c=j[e+2],l=Math.max(o,s,c);if(!(a>0&&l>0)||j[e+3]>3.5){k[e+2]=k[e+3]=0;continue}let u=Math.round(63*Math.sqrt(o/l)),d=Math.round(63*Math.sqrt(s/l)),f=Math.round(63*Math.sqrt(c/l)),p=u<<12|d<<6|f,m=pn.get(p);m||pn.set(p,m=ee((u/63)**2,(d/63)**2,(f/63)**2));for(let t=0;t<4;t++)O[e+t]=m[t];k[e]=m[4],k[e+1]=m[5],k[e+2]=I((.2126*o+.7152*s+.0722*c)*a*t),k[e+3]=L(k[e+2])}}function gn(e){let t=e.ctx,n=t&&t.lights,a=e.pt;if(!n||!t.scene||a[0]<=0)return 0;let o=e.ptBreath[0],s=e.ptBreath[1],c=e.camI[0],l=e.camI[1],u=e.pool,d=e.floor[0]>.5,f=a[3]>=1?Math.min(16,a[3]):12,p=e.time[0],m=p>K?(p-K)*60:p===K?0:1e6,h=e.ptArrive>=0?e.ptArrive:9,g=h>0?m/h:1;t.env!==re&&(re=t.env,ie=!0,ne.fill(-1e9)),G++,K=p;for(let e=0;e<n.length;e++){let t=n[e];tu(t.kind)&&t.intensity>0&&t.radius>0&&ae(t.x+c,t.y+l,g,!0)}t.pointRampFrame=t.frame;let _=0,v=0,y=0;for(let t=0;t<n.length;t++){let a=n[t];if(!(a.intensity>0)||!(a.radius>0)||a.kind===0&&!(u[0]>0&&a.intensity>=u[2]&&a.radius>=24))continue;let f=a.intensity,p=a.radius,m=a.kind>3?a.kind-2:1,h=1;if(tu(a.kind)){let e=ae(a.x+c,a.y+l,g,!1),t=e*e*(3-2*e);a.ramp=t,f*=t,o>0&&a.kind!==6&&(h=1+o*Math.sin(s+(a.x+c)*.731+(a.y+l)*.377),f*=h)}if(a.kind===2){let t=e.spark;if(!((f=t[0]*Math.min(1.6,Math.max(a.intensity,t[2]*Math.min(1,a.intensity*10))))>.004))continue;p=a.radius*t[1],m=-1}else if(a.kind===3){if(f=a.intensity*e.glowL[0],p=a.radius*e.glowL[1],m=.001,!(f>.004))continue}else if(a.kind===0&&(f=u[0]*Math.min(1.5,a.intensity),p=a.radius*u[1],m=0,!(f>.004)))continue;let b=a.kind===5,x=a.kind===6,S=a.shape,C=uu(e,a,S),w=x?rd(S)+1:lu(e,p,C,du(a,a.kind,S)),T=b?Math.abs(S.hx):x?(Math.abs(S.ux)+Math.abs(S.vx))*.5:0,E=b?Math.abs(S.hy):x?(Math.abs(S.uy)+Math.abs(S.vy))*.5:a.kind<4&&a.aspect>1?w*(a.aspect-1):0;if(a.x+T<-w||a.y+E<-w||a.x-T>r+w||a.y-E>i+w)continue;if(_>=64){v++;continue}let D=a.x-r*.5,O=a.y-i*.5;if(b){let e=ou(-(D*S.hx+O*S.hy)/(S.hx*S.hx+S.hy*S.hy),-1,1);D+=S.hx*e,O+=S.hy*e}F[_]=Math.sqrt(D*D+O*O)-p+(a.kind===2?-4096:a.kind===3?2048:a.kind===0?4096:0)+(a.important?-8192:0),ce[_]=t;let k=Math.min(a.x+T+w,r+w-(a.x-T)),A=Math.min(a.y+E+w,i+w-(a.y-E));le[_]=Math.min(1,Math.min(k,A)/Math.max(48,w*.5)),R[_]=le[_]*(tu(a.kind)?Math.min(1,a.intensity*2):1);let j=e.ptColor[3]>.5&&(tu(a.kind)||a.kind===2||a.kind===0&&!(u[3]>.5))?e.ptColor:a.color;dn[0]=a.x,dn[1]=a.y,dn[2]=f,dn[3]=p,dn[4]=m,dn[5]=C/h,dn[5]>0&&y++,fn(_*4,e,a,a.kind,S,j),d&&S&&!x&&(z[_*4+1]+=S.lift,a.kind<4&&(te[_*4+3]=S.lift,V[_*4]=rl(e,a)?(a.gi??1)*e.lampGain*a.radius/Math.PI*(a.kind===1?1:a.intensity/f):0,V[_*4+1]=a.soft?al(a.radius):il(a.radius))),_++}let b=_>f,x=0,S=0;for(let e=0;e<_;e++){let t=1,n=F[e];if(b){let r=0;for(let t=0;t<_;t++){if(t===e)continue;let i=(n-F[t])*(1/96)+.5;i>0&&(r+=R[t]*(i<1?i:1))}if((t=f-r)<cd&&le[e]>=1&&(de[S]=Math.max(0,t),oe.droppedIdx[S++]=ce[e]),!(t>.004))continue;t>1&&(t=1)}let r=x<16?x:15;if(x>=16&&n>=P[r]){b&&t<cd||(de[S]=0,oe.droppedIdx[S++]=ce[e]);continue}for(;r>0&&P[r-1]>n;){P[r]=P[r-1];for(let e=0;e<4;e++)A[r*4+e]=A[(r-1)*4+e],j[r*4+e]=j[(r-1)*4+e],M[r*4+e]=M[(r-1)*4+e],N[r*4+e]=N[(r-1)*4+e];r--}P[r]=n;let i=r*4,a=e*4;A[i]=z[a],A[i+1]=z[a+1],A[i+2]=z[a+2],A[i+3]=z[a+3],j[i]=B[a]*t,j[i+1]=B[a+1]*t,j[i+2]=B[a+2]*t,j[i+3]=B[a+3],M[i]=te[a],M[i+1]=te[a+1],M[i+2]=te[a+2],M[i+3]=te[a+3],N[i]=V[a],N[i+1]=V[a+1],N[i+2]=V[a+2],N[i+3]=V[a+3],x<16&&x++}ie=!1,oe.candidates=_,oe.used=x,oe.dropped=S,oe.overCap=v,oe.beams=y;let C=0;for(let e=0;e<S;e++){let t=n[oe.droppedIdx[e]];C=Math.imul(C^oe.droppedIdx[e]+1,16777619),C=Math.imul(C^Math.round(t.x),16777619),C=Math.imul(C^Math.round(t.y),16777619)}return S>0&&C!==q&&pe(n,S,_,f),q=C,v>0&&!ue.has(`#over`)&&(ue.add(`#over`),console.warn(`[renderer] light budget: more than 64 analytic lights reach the view; ${v} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),x}function _n(t,n){let r=n.ptV,i=n.pt[0];me[0]=r[0]*i,me[1]=r[1]*i,me[2]=r[2]*i,e.uniform3fv(t.u_ptT,n.ptT),e.uniform3fv(t.u_ptV,me),e.uniform4fv(t.u_ptOpt,n.ptOpt),e.uniform4fv(t.u_ptQ,n.ptQ),e.uniform3fv(t.u_ptNear,n.ptNear),e.uniform2fv(t.u_ptN,n.ptN),e.uniform4fv(t.u_ptDith,n.ptDith),e.uniform4fv(t.u_ptW,n.ptW)}let er=[0,1].map(()=>({sig:0,used:0,on:!1,target:null,band:/* @__PURE__ */ new Float32Array(32)})),nr=null,rr=0,ir=a.internalFormat===e.RGBA8?.25:1,ar=null,or=pu(),sr=/* @__PURE__ */ new Float32Array(4),ur=/* @__PURE__ */ new Float32Array(1),dr=new Int32Array(ur.buffer),fr=null,pr=[z,B,te,V].map(e=>new Int32Array(e.buffer,0,4)),hr=new Float32Array([1,1,1]),_r=[`pt`,`ptT`,`ptV`,`ptOpt`,`ptN`,`ptQ`,`ptNear`,`ptDith`,`ptW`],ti={count:0,bakes:0,ms:0},ni=/* @__PURE__ */ new Set,ri=e=>{ni.size<24&&!ni.has(e)&&(ni.add(e),console.warn(`[renderer] env.lamps: ${e}`))};function ii(e,t,n=!1){let r=t.kind===`spot`?4:t.kind===`tube`?5:1;if(td(or,t,r),dn[0]=r===5?or.mx:au(t.x,0),dn[1]=r===5?or.my:au(t.y,0),dn[2]=au(t.intensity,1),dn[3]=au(t.radius,64),dn[5]=0,!(dn[2]>0&&dn[3]>0))return!1;let i=r===5&&or.hx*or.hx+or.hy*or.hy<.25;return dn[4]=r===4?2:r===5&&!i?3:1,fr=or.mask,n||(or.mask=null),fn(0,e,t,i?1:r,or,e.ptColor[3]>.5?e.ptColor:t.color??hr),!0}let ai=()=>B[3]>2.5?z[3]+Math.abs(V[1]):B[3]>1.5?z[3]:z[3]*Math.max(1,te[0]);function oi(t,n,r,i,o){let s=performance.now(),u=e.getParameter(e.MAX_TEXTURE_SIZE),d=[];n.length>r&&ri(`${n.length} lamps, and a scene can have ${r}: the others are left out.`);for(let e=0;e<r;e++){let r=n[e],a=i.planeOf(r.plane);if(!a){ri(`no layer is called "${r.plane}" (${i.layerNames().join(`, `)}): lamp ${r.name||e} is left out.`);continue}if(!(a.z>di.behind)||a.z>=di.skyZ){ri(`"${a.name}" ${a.z>=di.skyZ?`is the sky, which takes no light`:`is not behind the play plane, where renderer.addLight() puts the lamps`}: lamp ${r.name||e} is left out.`);continue}if(!ii(t,r))continue;let o=z[0]-a.x,s=z[1]-a.y,c=z[3]+(B[3]>2.5?Math.abs(V[0]):0),l=ai(),u=Math.max(0,Math.floor(o-c)),f=Math.max(0,Math.floor(s-l)),p=Math.min(a.w,Math.ceil(o+c)),m=Math.min(a.h,Math.ceil(s+l));if(p<=u||m<=f)continue;let h=d.find(e=>e.p===a),g=i.classOf(a);if(h){h.x0=Math.min(h.x0,u),h.y0=Math.min(h.y0,f),h.x1=Math.max(h.x1,p),h.y1=Math.max(h.y1,m),h.list.push(e);continue}if(g===i.classes.world&&(a.px!==1||a.py!==1)){ri(`more parallax layers than the engine keeps apart: no lamp on "${a.name}".`);continue}let _=d.find(e=>e.ci===g);_?ri(`"${a.name}" and "${_.p.name}" scroll as one: only "${_.p.name}" has lamps. Give one of them a parallax or a z of its own.`):d.push({p:a,ci:g,x0:u,y0:f,x1:p,y1:m,row:0,list:[e]})}o.band.fill(0),o.on=!1,ti.count=0;let f=0,p=0,m=0;for(let e of d)(e.x1-e.x0>u||p+e.y1-e.y0>u)&&(ri(`the lamps of "${e.p.name}" reach over more px than one texture holds (${u}): some of it stays dark.`),e.x1=Math.min(e.x1,e.x0+u),e.y1=Math.min(e.y1,e.y0+u-p)),e.row=p,p+=e.y1-e.y0,f=Math.max(f,e.x1-e.x0),m=Math.max(m,e.y1-e.y0);if(!(f>0&&m>0))return;o.target&&o.target.width===f&&o.target.height===p||(o.target&&o.target.dispose(),o.target=gr(e,{width:f,height:p,attachments:[a]})),ar||(ar=lr(e,cr,l(ml),`lamps`),w(ar.program,`Lamps`,0),D=C(x.byteLength),e.useProgram(ar.program),e.uniform1i(ar.loc.u_aux,1),e.uniform1i(ar.loc.u_scene,6),e.uniform1i(ar.loc.u_plan,10),e.uniform1i(ar.loc.u_masks,11),e.uniform1i(ar.loc.u_ptCount,1),e.uniform1f(ar.loc.u_scale,ir));let h=ar.loc,g=gr(e,{width:f,height:m,attachments:[{},{}]});e.useProgram(ar.program),_n(h,t),e.uniform4fv(h.u_misc,t.misc),e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,at);for(let r of d){if(r.y1<=r.y0)continue;i.drawPlane(r.p,r.x0,r.y0,g),o.target.bind(),e.enable(e.SCISSOR_TEST),e.scissor(0,r.row,f,r.y1-r.y0),sr[3]=r.p.z,e.clearBufferfv(e.COLOR,0,sr),e.useProgram(ar.program),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,g.tex[1]),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,t.far2[0]>.5?ot:g.tex[0]),e.uniform4i(h.u_at,0,r.row,r.x0,r.y0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let i of r.list){ii(t,n[i],!0),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,ht||at),z[0]-=r.p.x+r.x0,z[1]-=r.p.y+r.y0;let a=z[3]+(B[3]>2.5?Math.abs(V[0]):0),o=ai(),s=Math.max(0,Math.floor(z[0]-a)),l=Math.max(0,Math.floor(z[1]-o)),u=Math.min(r.x1-r.x0,Math.ceil(z[0]+a)),d=Math.min(r.y1-r.y0,Math.ceil(z[1]+o));u<=s||d<=l||(e.scissor(s,r.row+l,u-s,d-l),c?(e.bindBufferBase(e.UNIFORM_BUFFER,0,D),e.bufferSubData(e.UNIFORM_BUFFER,0,z,0,4),e.bufferSubData(e.UNIFORM_BUFFER,256,B,0,4),e.bufferSubData(e.UNIFORM_BUFFER,512,te,0,4),e.bufferSubData(e.UNIFORM_BUFFER,768,V,0,4)):(e.uniform4fv(h.u_ptPos,z,0,4),e.uniform4fv(h.u_ptCol,B,0,4),e.uniform4fv(h.u_ptExt,te,0,4),e.uniform4fv(h.u_ptShape,V,0,4)),e.drawArrays(e.TRIANGLES,0,3),ti.count++)}e.disable(e.BLEND),e.disable(e.SCISSOR_TEST);let a=r.ci*4,s=r.ci===i.classes.world;o.band[a]=r.x0+(s?r.p.x:0),o.band[a+1]=r.y0+(s?r.p.y:0),o.band[a+2]=r.row,o.band[a+3]=r.y1-r.y0}g.dispose(),o.on=!0,ti.bakes++,ti.ms=performance.now()-s}return{target:o,scratch:s,pointStats:oe,lampStats:ti,syncLamps:function(e,t,n){if(nr=null,!t||!t.length||!(e.pt[0]>0))return;let r=Math.min(t.length,32),i=Math.imul(0x811c9dc5^n.classes.epoch,16777619);for(let t=0;t<_r.length;t++){let n=e[_r[t]];for(let e=0;e<n.length;e++)ur[0]=n[e],i=Math.imul(i^dr[0],16777619)}ur[0]=e.misc[1],i=Math.imul(i^dr[0],16777619),i=Math.imul(i^(e.far2[0]>.5?2:1),16777619);for(let a=0;a<r;a++){let r=n.planeOf(t[a].plane);if(!r||!ii(e,t[a]))i=Math.imul(i^3,16777619);else{i=Math.imul(i^r.rev,16777619);for(let e=0;e<4;e++)for(let t=0;t<4;t++)i=Math.imul(i^pr[e][t],16777619);fr&&(i=Math.imul(i^fr.id,16777619),ur[0]=or.from,i=Math.imul(i^dr[0],16777619),ur[0]=or.to,i=Math.imul(i^dr[0],16777619))}}i=i&0x3fffffff|1,rr++;let a=er[0],o=er[1],s=a.sig===i?a:o.sig===i?o:a.used<=o.used?a:o;s.sig!==i&&(oi(e,t,r,n,s),s.sig=i),s.used=rr,s.on&&(nr=s)},get texture(){return o.tex[0]},get dark(){return pt.tex=dt[3]>.5&&st?st:at,pt},get materials(){return e.activeTexture(e.TEXTURE9),_(),e.activeTexture(e.TEXTURE0),h},render(t,n,a=0,s=o){s.bind(),e.disable(e.BLEND),e.useProgram(u.program);let l=gn(n);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.gAlbedo),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,t.gAux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,t.sun),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,t.gi),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.shafts),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.giDir||t.gi),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,l>0?n.ctx.scene:t.gAlbedo);let f=n.darkU[3]>.5&&mt(n);e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,f&&st?st:at);let g=t.gMat;e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,g||at),e.activeTexture(e.TEXTURE9),_(),e.bindTexture(e.TEXTURE_2D,h);let S=n.matK;p[0]=g&&t.matOn?1:0,p[1]=S?S[1]:.6,p[2]=S?S[2]:.3,p[3]=S?S[3]:0,e.uniform4fv(d.u_matK,p);{let t=n.grade,r=n.tint,i=Math.max(.001,t[0]);m[0]=1/Math.max(.001,t[1]),m[1]=1/(i*Math.max(.001,r[0])),m[2]=1/(i*Math.max(.001,r[1])),m[3]=1/(i*Math.max(.001,r[2])),e.uniform4fv(d.u_unlit,m)}if(f){let t=n.darkMap,r=t.tile>0?t.tile:8;dt[0]=n.darkU[0],dt[1]=n.darkU[1],dt[2]=n.darkU[2],dt[3]=1,ft[0]=t.x,ft[1]=t.y,ft[2]=1/(t.cols*r),ft[3]=1/(t.rows*r),e.uniform4fv(d.u_darkRect,ft),e.uniform3fv(d.u_giSky,n.giSkyL)}else dt[0]=0,dt[1]=0,dt[2]=1,dt[3]=0;e.uniform4fv(d.u_dark,dt);let C=n.floor[0]>.5&&l>0?n.ctx.casters:null;e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,C?C.tex:at),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,ht||at),_e[0]=n.floor[0],_e[1]=n.floor[1],_e[2]=C?n.camI[0]-1-C.x:0,_e[3]=C?n.camI[1]-1-C.y:0,e.uniform4fv(d.u_floor,_e),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,nr&&nr.target?nr.target.tex[0]:at),e.activeTexture(e.TEXTURE13),e.bindTexture(e.TEXTURE_2D,t.gStill||t.gAux),e.uniform1f(d.u_lampK,nr?1/ir:0),nr&&e.uniform4fv(d.u_lampBand,nr.band),e.uniform4fv(d.u_toe2,n.toe2),e.uniform4fv(d.u_ambL,n.ambL),e.uniform4fv(d.u_warm,n.warm);let w=n.skyLv;if(w[0]>.5){let t=r-2,a=i-2,o=(w[2]>0?w[2]:n.skyGlow[2])*a;en[0]=n.skyTop[0],en[1]=n.skyTop[1],en[2]=n.skyTop[2],en[3]=w[0],tn[0]=n.skyBottom[0],tn[1]=n.skyBottom[1],tn[2]=n.skyBottom[2],tn[3]=w[1],nn[0]=n.skyGlowColor[0],nn[1]=n.skyGlowColor[1],nn[2]=n.skyGlowColor[2],nn[3]=w[3],rn[0]=n.skyGlow[0]*t,rn[1]=n.skyGlow[1]*a,rn[2]=1/Math.max(1,n.skyGlow[2]*a),rn[3]=1/Math.max(1,o),an[0]=n.skyGlowPar||0,an[1]=n.skyGlowParY||0,an[2]=a,an[3]=0,e.uniform4fv(d.u_skyB,tn),e.uniform4fv(d.u_skyG,nn),e.uniform4fv(d.u_skyP,rn),e.uniform4fv(d.u_skyQ,an),w[3]>.5&&e.uniform3fv(d.u_skyRamp,n.skyRamp)}else en[3]=0;e.uniform4fv(d.u_skyA,en),e.uniform2f(d.u_camera,n.camI[0],n.camI[1]);let D=n.cls;D?(e.uniform1fv(d.u_clsZ,D.z),e.uniform1i(d.u_clsWorld,D.world),e.uniform1i(d.u_clsSky,D.sky),e.uniform1i(d.u_clsCount,D.count),e.uniform2iv(d.u_clsScroll,D.scroll),e.uniform2fv(d.u_clsPar,D.par),e.uniform2fv(d.u_camRange,D.camRange),e.uniform2fv(d.u_farPar,D.farPar)):(e.uniform1fv(d.u_clsZ,et),e.uniform1i(d.u_clsWorld,0),e.uniform1i(d.u_clsSky,-1),e.uniform1i(d.u_clsCount,1),ge[0]=n.camI[0]-1,ge[1]=n.camI[1]-1,e.uniform2iv(d.u_clsScroll,ge),e.uniform2fv(d.u_clsPar,tt),e.uniform2fv(d.u_camRange,nt),e.uniform2fv(d.u_farPar,rt));let P=!!t.frozen&&!!D&&n.frz[2]>.5;he[0]=P?n.frz[0]:0,he[1]=P?n.frz[1]:0,he[2]=+!!P,he[3]=0,e.uniform4fv(d.u_frz,he),P&&e.uniform4fv(d.u_frzBand,n.frzBand),e.uniform1i(d.u_frzCls,P&&n.frzOverlay&&D.far>=0?D.far:-1),e.uniform4fv(d.u_giFar,n.giFar),e.uniform3fv(d.u_ambNear,f?n.ambNear0:n.ambNear),e.uniform3fv(d.u_ambFar,f?n.ambFar0:n.ambFar),e.uniform3fv(d.u_sunColor,f?n.sunColor0:n.sunColor),e.uniform3fv(d.u_ambNearF,n.farAmbNear),e.uniform3fv(d.u_ambFarF,n.farAmbFar),e.uniform3fv(d.u_sunColorF,n.farSun),e.uniform4fv(d.u_sun,n.sun),e.uniform4fv(d.u_sunAt,n.sunAt),v[0]=n.gi[0],v[1]=n.gi[1],v[2]=n.gi[2],v[3]=t.giDir?n.gi[3]:0,e.uniform4fv(d.u_gi,v),e.uniform4fv(d.u_light,n.light),e.uniform3fv(d.u_fogNear,n.fogNear),e.uniform3fv(d.u_fogFar,n.fogFar),e.uniform4fv(d.u_fog,n.fog),y[0]=n.fog2[0]===n.fog2[0]?n.fog2[0]:n.camI[1]+(i-2),y[1]=n.fog2[1],y[2]=n.fog2[2],e.uniform4fv(d.u_fog2,y),e.uniform3fv(d.u_shaft,n.shaft),e.uniform4fv(d.u_shaftCol,n.shaftCol),e.uniform4fv(d.u_shaftQ,n.shaftQ),n.barA[0]>.5&&(e.uniform4fv(d.u_barB,n.barB),e.uniform4fv(d.u_barC,n.barC),e.uniform4fv(d.u_barD,n.barD)),e.uniform4fv(d.u_barA,n.barA),e.uniform4fv(d.u_far,n.far),e.uniform4fv(d.u_far2,n.far2),e.uniform4fv(d.u_misc,n.misc);let F=P?n.frzBeam:n.ctx&&n.ctx.shaftBeam;F&&F[0]>.5?(sn[0]=F[1],sn[1]=F[2],sn[2]=F[3],sn[3]=F[4],sn[4]=F[5],sn[5]=F[6],sn[6]=F[7],sn[7]=F[8],sn[8]=F[9],sn[9]=F[10],sn[10]=F[11],sn[11]=F[12]):sn[0]=0,e.uniform4fv(d.u_beamA,cn),e.uniform4fv(d.u_beamB,ln),e.uniform4fv(d.u_beamC,un);let ee=n.frame;if(ee[3]>0){let e=n.grade,t=n.tint,r=Math.max(.001,e[1]),i=Math.max(.001,e[0]);for(let e=0;e<3;e++){let n=(_l(ee[e])-.5)/r+.5;b[e]=gl(Math.min(1,Math.max(0,n)))/(i*Math.max(.001,t[e]))}b[3]=ee[3]}else b[3]=0;e.uniform4fv(d.u_frame,b),e.uniform1i(d.u_ptCount,l),e.uniform4fv(d.u_actor,n.actor),e.uniform4fv(d.u_toe,n.toe);let I=Math.min(8,n.areaCount|0);if(e.uniform1i(d.u_areaCount,I),c&&(e.bindBufferBase(e.UNIFORM_BUFFER,0,T),e.bindBufferBase(e.UNIFORM_BUFFER,1,E)),I>0&&(c?(e.bufferSubData(e.UNIFORM_BUFFER,0,n.area),e.bufferSubData(e.UNIFORM_BUFFER,128,n.areaCol),e.bufferSubData(e.UNIFORM_BUFFER,256,n.areaK)):(e.uniform4fv(d.u_area,n.area),e.uniform4fv(d.u_areaCol,n.areaCol),e.uniform4fv(d.u_areaK,n.areaK)),e.uniform3fv(d.u_areaLv,n.areaLv),e.uniform1i(d.u_areaNl,n.areaNl),e.uniform1f(d.u_areaSky,n.areaSky)),e.uniform4fv(d.u_rimCol,n.rimCol),n.rimCol[3]>.5){e.uniform4fv(d.u_rim,n.rim),e.uniform4fv(d.u_rimK,n.rimK),e.uniform4fv(d.u_rimP,n.rimP);let t=n.playExt;e.uniform4i(d.u_rimExt,t[0]-n.camI[0]+1,t[1]-n.camI[1]+1,t[2]-n.camI[0]+1,t[3]-n.camI[1]+1)}return e.uniform4fv(d.u_fogL,n.fogL),e.uniform4fv(d.u_fogLK,n.fogLK),l>0&&(_n(d,n),e.uniform4fv(d.u_poolQ,n.poolQ),se.set(n.scat),(oe.beams===0||n.noAir)&&(se[0]=0),e.uniform4fv(d.u_scat,se),se[0]>0&&mn(l,se[0]),c?(e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferSubData(e.UNIFORM_BUFFER,0,x)):(e.uniform4fv(d.u_ptPos,A),e.uniform4fv(d.u_ptCol,j),e.uniform4fv(d.u_ptExt,M),e.uniform4fv(d.u_ptShape,N),e.uniform4fv(d.u_ptAir,O),e.uniform4fv(d.u_ptAir2,k)),e.uniform4fv(d.u_airK,n.airK),e.uniform4fv(d.u_airH,n.airH)),e.uniform1f(d.u_giRange,t.giRange|0),e.uniform1i(d.u_mode,a),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE13),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE11),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),s.tex[0]},dispose(){o.dispose(),s.dispose(),st&&e.deleteTexture(st);for(let e of er)e.target&&e.target.dispose();ar&&e.deleteProgram(ar.program),c&&(e.deleteBuffer(T),e.deleteBuffer(E)),D&&e.deleteBuffer(D),e.deleteTexture(ot),ht&&e.deleteTexture(ht),e.deleteTexture(at),e.deleteTexture(h),e.deleteProgram(u.program)}}}const ud=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;       // x: line radius, y: gain
layout(location = 2) in vec4 a_color;    // sRGB rgb + alpha
layout(location = 3) in uvec4 a_flags;   // type, blend (0 alpha, 1 add), lit (bit 0) + on material (bit 1), z byte (0 = no depth test)
layout(location = 4) in vec4 a_g2;
layout(location = 5) in vec4 a_g3;
layout(location = 6) in vec4 a_g4;
layout(location = 7) in vec4 a_g5;
uniform vec2 u_origin;
uniform vec2 u_bufSize;
#ifdef FX_HELD
flat out ivec4 v_held;       // ramp id, thin level, layer anchor (x | y << 3, mod 8), class nibble | 16 = behind the play plane
#endif
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_g2;
flat out vec4 v_g3;
flat out vec4 v_g4;
flat out vec4 v_g5;
flat out vec4 v_color;
flat out ivec4 v_flags;
void main() {
  ivec4 fl = ivec4(a_flags);
  vec4 g5 = a_g5;
#ifdef FX_HELD
  int anchor = int(floor(g5.x / 65536.0));
  v_held = ivec4(fl.y >> 2, fl.z >> 2, anchor, (fl.x >> 4) | (float(fl.w) / 255.0 > Z_BEHIND ? 16 : 0));
  fl = ivec4(fl.x & 15, fl.y & 3, fl.z & 3, fl.w);
  g5.x -= float(anchor) * 65536.0;
#endif
  int type = fl.x;
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0;
  vec2 pos;
  if (type == 1 || (type >= 10 && type != 14)) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == 2) {
    g0 -= u_origin.xyxy;
    vec2 d = g0.zw - g0.xy;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = max(a_g1.x, 0.5) + 1.5;
    pos = mix(g0.xy - t * r, g0.zw + t * r, c.x) + n * (r * s.y);
  } else if (type == 4) {
    g0 -= u_origin.xyxy;
    vec2 cc = a_g1.zw - u_origin;
    pos = gl_VertexID == 0 ? g0.xy : gl_VertexID == 1 ? g0.zw : cc;
  } else if (type == 5) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z * vec2(1.0, max(a_g1.z, 1e-3)) + 1.0) * s;
  } else if (type == 14) {
    g0 -= u_origin.xyxy;
    vec4 yy = vec4(g0.y, g0.w, g0.y - a_g4.x, g0.w - a_g4.y);
    pos = vec2(mix(min(g0.x, g0.z), max(g0.x, g0.z), c.x),
               mix(min(min(yy.x, yy.y), min(yy.z, yy.w)), max(max(yy.x, yy.y), max(yy.z, yy.w)), c.y)) + s;
  } else if (type == 6 || type == 7) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.zw + 1.0) * s;
    if (a_g4.w >= 2048.0) {                              // over a ground line: g0.yw = its rows, g4.yz = the level of the mist
      g0.w -= u_origin.y;
      pos.y = s.y < 0.0 ? min(a_g4.y, a_g4.z) - u_origin.y - 4.0 * mod(a_g4.w, 1024.0) : max(g0.y, g0.w) + 1.0;
    } else if (a_g4.w > 0.0 && s.y < 0.0) pos.y -= 4.0 * mod(a_g4.w, 1024.0);   // what stands on its far edge
  } else if (type == 9) {
    g0 -= u_origin.xyxy;
    float R = max(a_g4.x, a_g4.y) + abs(a_g4.z) + 1.0;
    pos = mix(min(g0.xy, g0.zw) - R, max(g0.xy, g0.zw) + R, c);
  } else if (type == 8) {
    g0.xy -= u_origin;
    float hw = g0.w + a_g2.y * 1.3 + 1.0;
    int sd = int(a_g1.x + 0.5);                          // the way it runs: 0 down, 1 right, 2 up, 3 left
    if (sd == 1) pos = vec2(mix(g0.x - 1.0, g0.x + g0.z + 1.0, c.x), g0.y + hw * s.y);
    else if (sd == 2) pos = vec2(g0.x + hw * s.x, mix(g0.y - g0.z - 1.0, g0.y + 1.0, c.y));
    else if (sd == 3) pos = vec2(mix(g0.x - g0.z - 1.0, g0.x + 1.0, c.x), g0.y + hw * s.y);
    else pos = vec2(g0.x + hw * s.x, mix(g0.y - 1.0, g0.y + g0.z + 1.0, c.y));
  } else {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + 1.0) * s;
  }
  v_g0 = g0;
  v_g1 = a_g1;
  v_g2 = a_g2;
  v_g3 = a_g3;
  v_g4 = a_g4;
  v_g5 = g5;
  v_color = a_color;
  v_flags = fl;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,dd=`${hi}
${na}
${ca}
${ia}
${aa}
${sa}
#ifdef FX_HELD
flat in ivec4 v_held;
#endif
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_g2;
flat in vec4 v_g3;
flat in vec4 v_g4;
flat in vec4 v_g5;
flat in vec4 v_color;
flat in ivec4 v_flags;
uniform sampler2D u_aux;
uniform sampler2D u_mat;      // gMat: r = material id
uniform sampler2D u_matTab;   // the material table (a = reflect)
uniform sampler2D u_sun;
uniform sampler2D u_giTex;
uniform vec2 u_invBuf;
uniform vec3 u_ambient;
uniform vec3 u_sunColor;
uniform vec4 u_gi;          // x = GI intensity
uniform float u_giRange;    // > 0: u_giTex is RGBA8 sqrt-encoded (rgb·rgb·range)
uniform sampler2D u_darkMap; // the composite's darkness map (world space; see composite.glsl.js DARKNESS)
uniform vec4 u_darkRect;    // xy = world px of the map's top-left, zw = 1 / map size in px
uniform vec4 u_dark;        // x = env.dark, y = darkAmbient, w = 1 when a map is on
uniform vec3 u_farNear;     // the light behind the play plane (constant per depth, renderer E.far*): ambient near …
uniform vec3 u_farFar;      // … and far,
uniform vec4 u_farBand[3];  // ambient.bg1 / bg2 / bg3, a = 1 when set,
uniform vec3 u_farKey;      // the key on a flat px,
uniform vec4 u_farGi;       // the constant GI, a = how fast it falls off behind the wall
uniform vec2 u_origin;      // world px of buffer px (0, 0) (shared with the vertex shader)
uniform vec2 u_camF;        // the frame's float camera (layer anchoring: floor(camF · parallax), as the G-buffer does)
uniform float u_floorZ;     // env.lights.floor: depth byte of the floor
uniform vec4 u_tones[64];   // veilStyle tones, a set after the other: sRGB, a = tones in the set
uniform int u_partN;        // FxBatch.part(): places the veils give way,
uniform vec4 u_part[24];    // centre (buffer px) and 1 / radii,
uniform float u_partK[24];  // how far each is open
uniform sampler2D u_scene;  // the frame before this pass (blend 'mix', shimmer, refract); a 1×1 stand-in when nothing reads it
#ifdef FX_HELD
layout(location = 0) out vec4 o;
layout(location = 1) out vec4 o_tag;   // the ramp tag (see the header)
uniform int u_cover;                   // 1 = a surface of the frame keeps to a ramp: say which px a mark covers
float g_share = -1.0;                  // what a mark that writes whole px (blend 'mix', SHIMMER, REFRACT) hides of one
#else
out vec4 o;
#endif
float g_cover = 1.0;        // the mark's own alpha at this px

// linear rgb ↔ Oklab (blend 'mix'). The matrices are Björn Ottosson's Oklab (published as public domain / MIT).
vec3 toOklab(vec3 c) {
  c = max(c, vec3(0.0));
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(l, 1.0 / 3.0); m = pow(m, 1.0 / 3.0); s = pow(s, 1.0 / 3.0);
  return vec3(0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
              1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
              0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 fromOklab(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return max(vec3(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                  -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                  -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s), vec3(0.0));
}
// caustic: F2 − F1 and F3 − F1 of a cellular field whose feature points circle (radius 0.3 cell) with phase; causticAt
// samples it at layer px lp (warped by a coarse noise so the net is organic)
vec2 causticF(vec2 u, float phase, int seed) {
  vec2 i = floor(u);
  float f1 = 9.0, f2 = 9.0, f3 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    float h1 = hash21(c + ivec2(seed * 31, 0)), h2 = hash21(c + ivec2(0, seed * 31 + 7919));
    float ang = 6.2831853 * (phase + h1);
    vec2 q = vec2(c) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(ang), sin(ang + 6.2831853 * h2));
    float d = length(q - u);
    if (d < f1) { f3 = f2; f2 = f1; f1 = d; } else if (d < f2) { f3 = f2; f2 = d; } else if (d < f3) f3 = d;
  }
  return vec2(f2 - f1, f3 - f1);
}

// value noise whose lattice repeats every w cells in x and y (w = 0: no repeat) — a drift of w cells is seamless
float vnoiseW(vec2 p, float w) {
  vec2 i = floor(p), f = p - i, j = i + 1.0;
  f = f * f * (3.0 - 2.0 * f);
  if (w > 0.5) { i -= w * floor(i / w); j -= w * floor(j / w); }   // float mod: defined for negative cells too
  ivec2 i0 = ivec2(i), i1 = ivec2(j);
  float a = hash21(i0), b = hash21(ivec2(i1.x, i0.y)), c = hash21(ivec2(i0.x, i1.y)), d = hash21(i1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 causticAt(vec2 lp, vec2 cell, float phase, int seed) {
  vec2 u = lp / cell;
  u += (vec2(vnoiseW(lp / (cell * 2.7), 0.0), vnoiseW(lp / (cell * 2.7) + 19.7, 0.0)) - 0.5) * 0.7;
  return causticF(u, phase, seed);
}
// the light of a lit mark at depth z behind the play plane
vec3 farLight(float z) {
  int li = z < Z_BG_SPLIT1 ? 0 : z < Z_BG_SPLIT2 ? 1 : 2;
  vec3 L = z > Z_BG_START && u_farBand[li].a > 0.5 ? u_farBand[li].rgb : mix(u_farNear, u_farFar, clamp((z - Z_FRONT) / (Z_FAR - Z_FRONT), 0.0, 1.0));
  return L + u_farKey + u_farGi.rgb * exp((Z_WALL - z) * u_farGi.a);
}
// world px of buffer px → the px of a layer with parallax par (the layer's own position: rigid under camera moves)
vec2 layerPx(vec2 p, float par) {
  vec2 w = u_origin + floor(p);
  return w - (u_origin + 1.0) + floor(u_camF * par);
}
// the hem: px it waves by (0 = none), shine, which edge (1 the lower), core
vec4 veilHem() {
  float h = abs(v_g5.y);
  if (h < 2.0) return vec4(0.0, 0.0, 1.0, v_g5.y);
  float core = mod(h, 2.0), code = (h - core) * 0.5, px = mod(code, 256.0);
  return vec4(px, (code - px) / 4096.0, sign(v_g5.y), core);
}
// g2.z = levels + 16 · (wrap + 1024 · tone set)
float veilWrap() { return mod(floor(v_g2.z / 16.0), 1024.0); }
// the style's grain and streaks (packed in g2.w)
float veilGrain() { return v_g2.w < 4.0 ? v_g2.w : mod(v_g2.w, 4.0); }
float veilStreaks() { return v_g2.w < 4.0 ? 0.0 : floor(v_g2.w / 4.0) / 63.0; }
float g_hem = 1.0e6;        // px from the hem line at the last px veilShape() was asked about (a curtain's own px only)
// how much of a curtain is left t px from its edge: the edge lifted by a slow noise, rays of uneven height above it.
// d = px of the sheet from the edge at rest, H = its height, x = the drifting layer px along it
float curtain(float d, float H, float x, float wavePx) {
  float w = veilWrap(), cx = max(v_g2.x, 1.0), k = w > 0.5 ? max(2.0, floor(w / 8.0 + 0.5)) : 0.0, u = x / (k > 0.0 ? w * cx / k : 8.0 * cx);
  float t = d - wavePx * (0.7 * vnoiseW(vec2(u, 3.5), k) + 0.3 * vnoiseW(vec2(u * 3.0, 7.5), k * 3.0));
  g_hem = t;
  if (t < 0.0) return 0.0;
  float fall = 1.0 - min(t / max(H * (0.45 + 0.55 * vnoiseW(vec2(u * 2.0, 11.5), k * 2.0)), 1.0), 1.0);
  // folds: the grain leaves stretches of the sheet, hem and all, faint or dark
  return fall * (0.4 + 0.6 * fall) * clamp((vnoiseW(vec2(u, 15.5), k) - 0.32 * veilGrain()) / 0.3 + 0.15, 0.0, 1.0);
}
// veil shape: 1 inside … 0 outside, edge (share of the radius) wide; fade = thinning along a plume (0 elsewhere)
float veilShape(vec2 p, vec2 lp, out float along) {
  along = 0.0;
  if (v_flags.x == 7 && v_g4.w >= 2048.0) return abs(p.x - v_g0.x) < v_g0.z ? 1.0 : 0.0;      // a piece of a ground line
  float e;
  vec4 hem = veilHem();
  if (hem.x > 0.0) {
    float d, H, side;
    if (v_flags.x == 9) {
      vec2 a = v_g0.xy, ax = v_g0.zw - a, nrm = vec2(-ax.y, ax.x);
      float l2 = max(dot(ax, ax), 1e-4), len = sqrt(l2);
      nrm /= len;
      vec2 q = p - a;
      float s = dot(q, ax) / l2, sc = clamp(s, 0.0, 1.0), r = max(mix(v_g4.x, v_g4.y, sc), 0.5);
      float n = (dot(q, nrm) - v_g4.z * sc * sc) * (nrm.y < 0.0 ? -1.0 : 1.0) * hem.z;
      d = r - n; H = 2.0 * r;
      side = min(s, 1.0 - s) * len / max(v_g3.x * r, 1e-3);
      along = sc * v_g4.w;
    } else {
      vec2 c = p - v_g0.xy;
      float hy = v_flags.x == 7 ? v_g0.w : v_g0.w * sqrt(max(1.0 - c.x * c.x / max(v_g0.z * v_g0.z, 1e-3), 0.0));
      d = hy - c.y * hem.z; H = 2.0 * hy;
      side = (v_g0.z - abs(c.x)) / max(v_g3.x * min(v_g0.z, v_g0.w), 1e-3);
    }
    if (side <= 0.0 || d < 0.0 || d > H) return 0.0;
    return min(side, 1.0) * curtain(d, H, lp.x + v_g1.z, hem.x);
  }
  if (v_flags.x == 9) {
    vec2 a = v_g0.xy, ax = v_g0.zw - a;
    float l2 = max(dot(ax, ax), 1e-4), len = sqrt(l2);
    vec2 q = p - a, nrm = vec2(-ax.y, ax.x) / len;
    float s = dot(q, ax) / l2, sc = clamp(s, 0.0, 1.0);
    float r = max(mix(v_g4.x, v_g4.y, sc), 0.5);
    float dp = abs(dot(q, nrm) - v_g4.z * sc * sc) / r;
    float da = s < 0.0 ? -s * len / max(v_g4.x, 0.5) : s > 1.0 ? (s - 1.0) * len / max(v_g4.y, 0.5) : 0.0;
    e = (1.0 - length(vec2(dp, da))) / max(v_g3.x, 1e-3);
    along = sc * v_g4.w;
  } else {
    if (v_flags.x == 7) {
      // box: a rim of the same thickness on every side (edge × the smaller half size), so a long bank fades only at
      // its ends, not across its whole length
      vec2 d = v_g0.zw - abs(p - v_g0.xy);
      e = min(d.x, d.y) / max(v_g3.x * min(v_g0.z, v_g0.w), 1e-3);
    } else {
      vec2 q = (p - v_g0.xy) / max(v_g0.zw, vec2(1e-3));
      e = (1.0 - length(q)) / max(v_g3.x, 1e-3);
    }
  }
  return clamp(e, 0.0, 1.0);
}
// a sheet that stands on a line, the piece over one run of columns: how dense it is at p, where its noise is read (px along the
// sheet, px up it), and how many px of the sheet one column covers
float pathShape(vec2 p, out vec2 at, out float run) {
  at = vec2(0.0); run = 1.0;
  float dx = v_g0.z - v_g0.x;
  if (p.x < min(v_g0.x, v_g0.z) || p.x >= max(v_g0.x, v_g0.z)) return 0.0;
  float f = clamp((p.x - v_g0.x) / dx, 0.0, 1.0), foot = mix(v_g0.y, v_g0.w, f), h = mix(v_g4.x, v_g4.y, f);
  float d = h < 0.0 ? p.y - foot : foot - p.y, H = abs(h);
  if (d < 0.0 || d > H) return 0.0;
  at = vec2(mix(v_g4.z, v_g4.w, f) + v_g1.z, v_g1.w - d);
  run = max(abs((v_g4.w - v_g4.z) / dx), 1e-3);
  float s = curtain(d, H, at.x, veilHem().x) * max(mix(v_g1.x, v_g3.z, f), 0.0), m = (v_g0.w - v_g0.y) / dx;
  if (v_g5.w > 0.5) { float b = floor(v_g5.w / 4096.0); s *= smoothstep(0.0, 1.0, mix(v_g5.w - b * 4096.0, b, f) / 4095.0); }   // toward a turn or an end
  if (v_g3.x > 0.0) s *= smoothstep(0.0, 1.0, g_hem / (v_g3.x * max(H, 1.0)));
  // the bright edge is as thick across a steep line as across a level one, and no longer than the line itself
  bool on = veilHem().y > 0.0 && (h < 0.0 ? p.y < max(v_g0.y, v_g0.w) + 2.0 : p.y > min(v_g0.y, v_g0.w) - 2.0);
  g_hem = on ? g_hem / sqrt(1.0 + m * m) : 1.0e6;
  return s;
}
// veil density at buffer px p / layer px lp — 0..1
float veilDensity(vec2 p, vec2 lp) {
  float along = 0.0, run = 0.0;
  bool path = v_flags.x == 14;
  vec2 at;
  float sh = path ? pathShape(p, at, run) : veilShape(p, lp, along);
  if (sh <= 0.0) return 0.0;
  if (v_flags.x != 9 && !path && v_g4.x > 0.0) {
    float keep = 1.0;
    for (int i = 0; i < 24; i++) {
      if (i >= u_partN) break;
      vec2 q = (p - u_part[i].xy) * u_part[i].zw;
      float d = dot(q, q);
      if (d < 1.0) keep *= 1.0 - v_g4.x * u_partK[i] * smoothstep(0.0, 0.7, 1.0 - d);
    }
    sh = min(sh, 1.0) * keep;                          // (the noise below breaks the new rim like the veil's own)
    if (sh <= 0.0) return 0.0;
  }
  vec2 u = path ? at : lp + v_g1.zw;
  float w = veilWrap();
  if (v_g5.w != 0.0 && !path) { float cs = cos(v_g5.w), sn = sin(v_g5.w); u = vec2(cs * u.x - sn * u.y, sn * u.x + cs * u.y); w = 0.0; }
  u /= max(v_g2.xy, vec2(1.0));
  vec3 n3 = vec3(vnoiseW(u, w), vnoiseW(u * 2.0 + 17.3, w * 2.0), vnoiseW(u * 4.0 + 41.7, w * 4.0));
  float n;
  if (path) {                                        // an octave finer than two columns goes: it would flicker as the sheet turns
    vec3 px = max(v_g2.x, 1.0) / run * vec3(1.0, 0.5, 0.25);
    n = 0.5 + dot((n3 - 0.5) * smoothstep(vec3(0.8), vec3(2.0), px), vec3(0.55, 0.3, 0.15));
  } else n = n3.x * 0.55 + n3.y * 0.3 + n3.z * 0.15;
  n = smoothstep(0.22, 0.78, n);                     // full contrast: the noise really carves
  float g = veilGrain(), st = veilStreaks();
  if (st > 0.0) sh *= (1.0 - 0.88 * st * (1.0 - n)) * (1.0 + 0.3 * st);   // streaks: lighter and darker, never a hole
  // grain 0: the shape alone; 1: noise carves holes in the body and breaks the rim
  float dn = clamp(sh * (1.0 + 0.5 * g) - g * (1.0 - n) * 0.9 - along, 0.0, 1.0);
  // core: a solid body inside the rim (full where sh = 1); its border (sh ≈ 0.4–0.85) wobbles with the noise, never a
  // ruled inset line
  float core = veilHem().w;
  if (core > 0.0) dn = max(dn, core * clamp((sh - 0.62 + 0.45 * (n - 0.5)) / 0.12, 0.0, 1.0) * (1.0 - along));
  return dn;
}

// A VEIL THAT LIES ON THE GROUND (veilStyle low, ground: g4.w = low + 1024 · kind, g4.yz), at buffer px p / layer px lp.
// On a floor seen from above one looks DOWN through it: from the px at p, h px over its foot, up to the eye, past what stands
// over the floor in front of it, a row lower for every px of height and ever thinner. Three samples of that way, each a third
// of all there is. From the side the way is level, and what counts is the height over the mist's own ground
float lyingDensity(vec2 p, vec2 lp) {
  float low = mod(v_g4.w, 1024.0), h;
  if (v_g4.w >= 2048.0) {
    float f = (p.x - v_g0.x + v_g0.z) / (2.0 * v_g0.z);
    if (p.y > mix(v_g0.y, v_g0.w, f)) return 0.0;
    h = mix(v_g4.y, v_g4.z, f) - u_origin.y - p.y;
    return exp(-max(h, 0.0) / low) * veilDensity(p, lp);
  }
  float zb = floor(texelFetch(u_aux, ivec2(p), 0).r * 255.0 + 0.5);
  h = max(v_g4.w >= 1024.0 ? v_g4.y - v_g4.z * zb - u_origin.y - p.y : (v_g4.y > 0.5 ? v_g4.y : u_floorZ) - zb, 0.0);
  float left = exp(-h / low), sum = 0.0;
  if (left < 0.02) return 0.0;
  for (int i = 0; i < 3; i++) {
    vec2 d = vec2(0.0, h + low * (i == 0 ? 0.18 : i == 1 ? 0.69 : 1.79));
    sum += veilDensity(p + d, lp + d);
  }
  return left * sum / 3.0;
}

#ifdef FX_HELD
void shade() {
#else
void main() {
#endif
  vec2 p = gl_FragCoord.xy;
  int type = v_flags.x;
  float a = v_color.a, on = 1.0;
  if ((v_flags.z & 2) != 0) {
    // on material: only where the px's material reflects, by its reflect share
    int mid = int(texelFetch(u_mat, ivec2(p), 0).r * 255.0 + 0.5);
    on = mid > 0 ? texelFetch(u_matTab, ivec2(mid, 0), 0).a : 0.0;
    if (on <= 0.0) discard;
  }
  float shadeMul = 1.0;
  vec3 ink = v_color.rgb;
  if (type == 10) {
    // SHIMMER: whole-px sideways shift of the frame, rows anchored to the layer
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g2.w);
    float rowH = max(v_g2.x, 1.0);
    int row = int(floor(lp.y / rowH)), sd = int(v_g1.w);
    float h0 = hash21(ivec2(row, sd + 3));
    float seg = v_g2.y > 0.5 ? floor((lp.x + h0 * v_g2.y) / v_g2.y) : 0.0;
    float h1 = hash21(ivec2(row, int(seg) * 13 + sd)), h2 = hash21(ivec2(int(seg) * 7 + sd, row + 911));
    float w = 0.65 * sin(6.2831853 * (v_g1.z + h1)) + 0.35 * sin(6.2831853 * (2.0 * v_g1.z + h2));
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.z * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float dx = floor(v_g1.x * rim * w + 0.5);
    if (abs(dx) < 0.5) discard;
    ivec2 px = ivec2(p), src = px + ivec2(int(dx), 0);
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.x >= bs.x) discard;
    if (v_flags.w > 0) {
      float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5), zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
      if ((zb > 0.5 && zb < float(v_flags.w) - 0.5) || (zs > 0.5 && zs < float(v_flags.w) - 0.5)) discard;
    }
    o = vec4(texelFetch(u_scene, src, 0).rgb, 1.0) * on;
#ifdef FX_HELD
    g_share = 0.0;
#endif
    return;
  }
  if (type == 13) {
    // REFRACT: the frame moved by whole px. Rows stay inside the rect (nothing above the waterline or under the floor is
    // pulled in); both px must lie on the play plane, no nearer than the style's z, and inside its receiver band
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    ivec2 px = ivec2(p), bs = textureSize(u_scene, 0);
    ivec2 src = ivec2(px.x - int(v_g1.x), clamp(px.y - int(v_g1.z), int(v_g0.y), int(v_g0.w) - 1));
    if (src.x < 0 || src.y < 0 || src.x >= bs.x || src.y >= bs.y) discard;
    vec2 zz = floor(vec2(texelFetch(u_aux, px, 0).r, texelFetch(u_aux, src, 0).r) * 255.0 + 0.5);
    float lo = max(PLAY_Z_MIN * 255.0, float(v_flags.w)) - 0.5, hi = Z_BEHIND * 255.0;
    if (v_g5.x > 0.5) {
      float zn = floor(v_g5.x / 256.0);
      lo = max(lo, zn - 0.5); hi = min(hi, v_g5.x - zn * 256.0 + 0.5);
    }
    if (min(zz.x, zz.y) < lo || max(zz.x, zz.y) > hi) discard;
    o = vec4(texelFetch(u_scene, src, 0).rgb, 1.0) * on;
#ifdef FX_HELD
    g_share = 0.0;
#endif
    return;
  }
  vec3 mirrorC = vec3(1.0);
  if (type == 12) {
    // MIRROR: the frame above the waterline, flipped into the band below it, broken into rows
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    // q = (along the line, across it): the line runs along x (axis y) or along y (axis x)
    bool ax = v_g3.z > 0.5;
    vec2 q = ax ? p.yx : p.xy;
    vec2 lo = ax ? v_g0.yx : v_g0.xy, hi2 = ax ? v_g0.wz : v_g0.zw;
    float wl = floor(v_g1.x + 0.5) - (ax ? u_origin.x : u_origin.y);   // the mirror line in buffer rows (columns)
    // the rect lies past the line (below a floor line, right of a pane's edge) or wholly before it: it shows the other
    // side. A rect that STRADDLES the line counts as past it (its rows before the line draw nothing)
    bool past = hi2.y > wl;
    float d = past ? floor(q.y) - wl : wl - 1.0 - floor(q.y);
    if (d < 0.0) discard;
    float rowH = max(v_g2.x, 1.0), row = floor(d / rowH);
    float t = clamp(d / max(v_g4.z > 0.5 ? v_g4.z : past ? hi2.y - max(lo.y, wl) : min(hi2.y, wl) - lo.y, 1.0), 0.0, 1.0);
    // which throw of the breaks this is: one for all (a whole phase), or (g5.w = n) for each break its own, 0 .. n round and round
    ivec2 key = ivec2(int(row), int(v_g1.w) + 5003);
    if (v_g5.w < 0.5) key.x += int(floor(v_g1.z)) * 7919;
    float runL = floor(v_g4.w);
    ivec2 brk = key;
    if (runL > 0.5) {                                                  // breaks in runs along the line, each row's of its own length and start
      float at = floor(q.x) + (ax ? u_origin.y : u_origin.x) - floor(fract(v_g4.w) * 4096.0 + 0.5);
      int cell = int(floor((at + hash21(key + ivec2(0, 6133)) * runL) / max(runL * (0.5 + hash21(key + ivec2(0, 3301))), 1.0)));
      brk = key + ivec2(cell * 131 + 17, 0);
    }
    if (v_g5.w > 0.5) brk.x += int(mod(floor(v_g1.z + hash21(brk + ivec2(0, 4111))), v_g5.w)) * 7919;
    float h1 = hash21(brk + ivec2(0, runL > 0.5 ? 2203 : 0)), h2 = hash21(brk + ivec2(0, runL > 0.5 ? 9311 : 9187));
    if (h1 < v_g2.z * t) discard;                                      // dropped rows show the surface as it is
    float dx = floor((h2 * 2.0 - 1.0) * v_g2.y * (0.3 + 0.7 * t) + 0.5) + v_g3.w;
    float al = floor(q.x) + dx;
    if (v_g4.y > 1.5) { float sm = max(floor(v_g4.y * t + 0.5), 1.0); al = floor(al / sm) * sm + floor(sm * 0.5); }
    float off = floor(d * max(v_g2.w, 0.05));
    float ac = past ? wl - 1.0 - off : wl + off;
    ivec2 src = ax ? ivec2(int(ac), int(al)) : ivec2(int(al), int(ac));
    a *= 1.0 - clamp(v_g4.x, 0.0, 1.0) * t;
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.y < 0 || src.x >= bs.x || src.y >= bs.y) discard;
    float zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
    if (zs < 0.5) discard;                                             // nothing there to reflect
    if (v_g3.x > 0.5 || v_g3.y > 0.5) { if (zs < v_g3.x - 0.5 || zs > v_g3.y + 0.5) discard; }
    mirrorC = texelFetch(u_scene, src, 0).rgb;
  } else if (type == 0) {
    float d = length(p - v_g0.xy) / max(v_g0.z, 1e-3);
    if (d >= 1.0) discard;
    a *= pow(1.0 - d, v_g0.w);
  } else if (type == 1) {
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
  } else if (type == 2) {
    if (v_g1.x <= 0.0) {
      if (!thinLine(p, v_g0.xy, v_g0.zw, false)) discard;
    } else {
      vec2 pb = p + vec2(1.0 / 256.0, 1.0 / 512.0);
      vec2 ab = v_g0.zw - v_g0.xy, q = pb - v_g0.xy;
      float h = clamp(dot(q, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 e = q - ab * h;
      if (dot(e, e) > v_g1.x * v_g1.x) discard;
    }
  } else if (type == 5) {
    vec2 q = p - v_g0.xy;
    q.y /= max(v_g1.z, 1e-3);
    float d2 = dot(q, q), ri = max(v_g0.z - v_g0.w, 0.0);
    if (d2 > v_g0.z * v_g0.z || (ri > 0.0 && d2 <= ri * ri)) discard;
  } else if (type == 3) {
    vec2 q = p - v_g0.xy;
    if (dot(q, q) > v_g0.z * v_g0.z) discard;
  } else if (type == 6 || type == 7 || type == 9 || type == 14) {
    vec2 lp = layerPx(p, v_g3.y);
    float levels = max(mod(v_g2.z, 16.0), 1.0);
    bool lies = type <= 7 && v_g4.w > 0.0;
    float dn = lies ? lyingDensity(p, lp) : veilDensity(p, lp);
    if (g_hem < 2.0) { dn = min(dn * 1.15, 1.0); shadeMul = 1.0 + veilHem().y; }   // (a curtain's bright edge)
    float th = bayer4(ivec2(lp)) - 0.5;
    float lv = clamp(floor(dn * levels + 0.5 + th * v_g3.w), 0.0, levels);
    if (lv < 0.5) discard;
    a *= lv / levels;
    int set = int(v_g2.z / 16384.0);
    if (set > 0) {                                                     // the tone of its own thickness, thin → dense
      float n = u_tones[(set - 1) * 4].a;
      ink = u_tones[(set - 1) * 4 + int(floor((lv - 1.0) / max(levels - 1.0, 1.0) * (n - 1.0) + 0.5))].rgb;
    }
    if (v_g3.z != 0.0 && type != 14) {
      // lit side: the density falls toward the light → this px is on the edge that faces it
      vec2 L = vec2(cos(v_g1.x), sin(v_g1.x)) * max(2.0, min(v_g2.x, v_g2.y) * 0.35);
      float g = dn - (lies ? lyingDensity(p + L, lp + L) : veilDensity(p + L, lp + L));
      float side = clamp(floor(g * 4.0 + 0.5 + th * 0.6), -1.0, 1.0);
      shadeMul *= 1.0 + v_g3.z * side;
    }
  } else if (type == 8) {
    float rowH = max(floor(v_g2.w), 1.0), from = fract(v_g2.w) / 0.99;
    int sd = int(v_g1.x + 0.5);                          // 0 down, 1 right, 2 up, 3 left
    bool sideways = sd == 1 || sd == 3;
    float y = sd == 0 ? p.y - v_g0.y : sd == 2 ? v_g0.y - p.y : sd == 1 ? p.x - v_g0.x : v_g0.x - p.x;
    if (y < 0.0 || y >= v_g0.z) discard;
    float row = floor(y / rowH), t = (row * rowH) / max(v_g0.z, 1.0);   // 0 at the root … 1 at the tip
    ivec2 key = ivec2(int(row), int(v_g1.z));
    key.x += 7919 * int(v_g5.w > 0.5 ? mod(floor(v_g1.w + hash21(key + ivec2(0, 4111))), v_g5.w) : v_g1.w);
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < mix(from, v_g2.x, t)) discard;                           // breaks: from the root's share to the tip's
    float hw = max(0.5, v_g0.w * (1.0 - v_g2.z * t) * (0.6 + 0.8 * h2));
    float cx = (sideways ? v_g0.y : v_g0.x) + (h2 - 0.5) * 2.0 * v_g2.y * (0.3 + t);
    if (abs(floor(sideways ? p.y : p.x) + 0.5 - cx) > hw) discard;
    a *= 1.0 - 0.6 * t;
  } else if (type == 11) {
    // CAUSTIC: net lines + knots, broken by grain, thinned (dithered) by the rim and the top → bottom fade
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g3.z), cell = max(v_g2.xy, vec2(2.0));
    int sd = int(v_g1.w);
    // the field at this px and one px right / down: distance to a border in PX = value / gradient (any cell aspect)
    vec2 F = causticAt(lp, cell, v_g1.z, sd);
    vec2 Fx = causticAt(lp + vec2(1.0, 0.0), cell, v_g1.z, sd) - F, Fy = causticAt(lp + vec2(0.0, 1.0), cell, v_g1.z, sd) - F;
    float dl = F.x / max(length(vec2(Fx.x, Fy.x)), 1e-4), dk = F.y / max(length(vec2(Fx.y, Fy.y)), 1e-4);
    float wl = v_g1.x * 0.5;
    bool knot = dk < wl * 2.2;
    if (dl >= wl && !knot) discard;
    if (!knot && vnoiseW(lp / (cell * 1.3) + vec2(float(sd) * 3.1, 5.0), 0.0) < v_g2.z) discard;
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.w * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float ty = clamp((p.y - v_g0.y) / max(v_g0.w - v_g0.y, 1.0), 0.0, 1.0);
    float keep = rim * mix(v_g3.x, v_g3.y, ty);
    if (keep < 0.999 && keep <= vnoiseW(lp / (cell * 0.6) + 31.7, 0.0)) discard;   // whole stretches drop out
    a *= knot ? 1.0 : 0.55;
  }
  ivec2 px = ivec2(p);
  if (v_flags.w > 0 || v_g5.x > 0.5) {
    float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
    // hidden behind anything nearer in the G-buffer
    if (v_flags.w > 0 && zb > 0.5 && zb < float(v_flags.w) - 0.5) discard;
    // receiver band: only on px of that depth band (empty px never match)
    if (v_g5.x > 0.5) {
      float zn = floor(v_g5.x / 256.0), zf = v_g5.x - zn * 256.0;
      if (zb < 0.5 || zb < zn - 0.5 || zb > zf + 0.5) discard;
    }
  }
  a *= on;
  g_cover = a;
  vec3 c = srgbToLinear(ink) * v_g1.y * shadeMul * mirrorC;
  float z = float(v_flags.w) / 255.0;
  if ((v_flags.z & 1) != 0 && z > Z_BEHIND) c *= farLight(z);
  else if ((v_flags.z & 1) != 0) {
    vec2 uv = p * u_invBuf;
    vec3 gi = textureLod(u_giTex, uv, 0.0).rgb;
    if (u_giRange > 0.0) gi = gi * gi * u_giRange;
    // the darkness of the PLACE dims the fill (darkAmbient share) and the key, as on the play plane
    float dk = u_dark.w > 0.5 ? u_dark.x * textureLod(u_darkMap, (u_origin + p - u_darkRect.xy) * u_darkRect.zw, 0.0).r : 0.0;
    c *= u_ambient * (1.0 - u_dark.y * dk) + u_sunColor * textureLod(u_sun, uv, 0.0).r * (1.0 - dk) + gi * u_gi.x;
  }
  if (v_flags.y == 2) {
    // 'mix': the hue-safe air mix over the frame copy (paint/air.js mixAir: the same numbers)
    vec3 B = toOklab(texelFetch(u_scene, px, 0).rgb), V = toOklab(c);
    float t = clamp(a, 0.0, 1.0), cb = length(B.yz), cv = length(V.yz);
    float cosd = cb > 0.02 && cv > 0.02 ? dot(B.yz, V.yz) / (cb * cv) : 1.0;
    float k = clamp(0.5 - cosd, 0.0, 1.0);
    vec2 ab = mix(mix(B.yz, V.yz, t), V.yz * (0.35 + 0.65 * t), k);
    o = vec4(fromOklab(vec3(mix(B.x, V.x, t), ab)), 1.0);
#ifdef FX_HELD
    g_share = t;
#endif
    return;
  }
  o = vec4(c * a, v_flags.y != 0 ? 0.0 : a * (1.0 - v_g5.z));
}
#ifdef FX_HELD
void main() {
  // a thinned area: px drop out in the shared 8 × 8 order, in px of the mark's own layer
  if (v_held.y > 0 && ordered8(ivec2(gl_FragCoord.xy) + ivec2(v_held.z & 7, v_held.z >> 3)) < v_held.y) discard;
  shade();
  if (v_held.x > 0) {
    if (g_cover < 1.0 / 64.0) discard;                         // the vanishing rim of a glow: no light, so no ramp either
    int behind = v_held.w >> 4, cls = v_held.w & 15;
    o_tag = vec4(float(v_held.x | (behind << 6)) / 255.0, float((v_held.z & 3) | (((v_held.z >> 3) & 3) << 2) | (cls << 4)) / 255.0, 0.0, 1.0);
  } else {
    bool over = (u_cover > 0 && g_share >= 0.0 ? g_share : o.a) >= 0.5;
    o_tag = vec4(0.0, over && u_cover > 0 ? 1.0 : 0.0, 0.0, over ? 1.0 : 0.0);
  }
}
#endif
`,fd=Object.freeze([`ring`,`disc`,`wave`,`swirl`,`heat`]),pd=(e,t,n)=>e/(t*(1-1.1*n+.36*n*n)),md=/* @__PURE__ */ new Float64Array(7),hd=(e,t)=>{let n=t<=0?0:t>=1?255:t*255+.5|0;return(e>>16&255|e&65280|(e&255)<<16|n<<24)>>>0},gd=e=>{let t=(Math.imul(e|0,668265261)^723304097)>>>0;return t=Math.imul(t^t>>>15,739982445)>>>0,(((t=Math.imul(t^t>>>12,695872825)>>>0)^t>>>15)>>>0)/4294967296},_d=1<<24,ef=(e,t,n,r,i)=>e===1?(r-t)*(i-n):e===2||e===8?0:e===0||e===3||e===5?Math.PI*r*r:_d,tf=/* @__PURE__ */ new Float32Array(4),nf=i(r(`r.fx.style`,`z blend:add|alpha|mix lit gain air on absorb onMat ramp thin mark parallax`,`_m _zb _occ _emis _shade _outline _egi _mat _n`)),rf=i(r(`fx.mirrorStyle`,`row jitter gap stretch src seed axis:x|y dx fade smear depth run from roll`)),af=i(r(`fx.shimmerStyle`,`row cell edge parallax seed`)),of=i(r(`fx.causticStyle`,`cell width grain edge fade parallax seed`)),sf=i(r(`fx.streakStyle`,`gap from jitter taper row dir:left|down|up|right roll`)),cf=i(r(`fx.veilStyle`,`levels cell grain edge dither shade light parallax wrap seed streaks core turn:axis hem soft part low ground:floor tones`));var lf=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*104),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this.env=null,this.groundAt=null,this._on=0,this._clear=0,this.skipAir=!1,this._vs=/* @__PURE__ */ new Float32Array(24),this._bends=/* @__PURE__ */ new Float64Array(64),this._cuts=/* @__PURE__ */ new Float64Array(256),this._ss=/* @__PURE__ */ new Float32Array(8),this._hs=/* @__PURE__ */ new Float32Array(5),this._cs=/* @__PURE__ */ new Float32Array(10),this._ms=/* @__PURE__ */ new Float32Array(16),this._readsScene=!1,this.ramps=null,this.view=null,this.tagged=0,this._thin=0,this._rampBit=0,this._extra=!1,this._par=(/* @__PURE__ */ new Float64Array(2)).fill(NaN),this._placeKey=(/* @__PURE__ */ new Float64Array(3)).fill(-1),this._placeCode=0,this._used=0,this._held=!1,this.cover=!1,this._covered=!1,this._runs=/* @__PURE__ */ new WeakMap,this._run0={frame:0,n:0},this._run=this._run0,this._frame=0,this._heldProg=null,this._tag=null,this._tagFbo=null,this._tagOf=null,this.lenses=/* @__PURE__ */ new Float32Array(96),this.lensCount=0,this._lensSaid=!1,this._parts=/* @__PURE__ */ new Float32Array(96),this._partK=/* @__PURE__ */ new Float32Array(24),this._partU=/* @__PURE__ */ new Float32Array(96),this.partCount=0,this._toneKeys=/* @__PURE__ */ new Int32Array(64),this._toneU=/* @__PURE__ */ new Float32Array(256),this._toneN=0,this._toneSaid=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this._thin=0,this._rampBit=0,this._extra=!1,this._par[0]=this._par[1]=NaN,this._placeKey[2]=-1,this._run=this._run0,this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e.fill(0,9);let t=this._ss;t[0]=.6,t[1]=1,t[2]=.6,t[3]=1,t[4]=0,t[5]=0,t[6]=0;let n=this._hs;n[0]=1,n[1]=32,n[2]=.3,n[3]=1,n[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let i=this._ms;i[0]=1,i[1]=1,i[2]=.35,i[3]=1,i[4]=0,i[5]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0}mirrorStyle(e){rf(e);let t=this._ms;if(e.row!==void 0&&(t[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(t[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(t[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(t[3]=Math.max(.05,e.stretch)),e.src!==void 0){let n=e.src;n&&n.length>=2?(t[4]=Math.max(1,oi(Math.min(n[0],n[1]))),t[5]=Math.max(1,oi(Math.max(n[0],n[1])))):(t[4]=0,t[5]=0)}return e.seed!==void 0&&(t[6]=e.seed|0),e.axis!==void 0&&(t[7]=+(e.axis===`x`)),e.dx!==void 0&&(t[8]=Math.round(e.dx)),e.fade!==void 0&&(t[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(t[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(t[11]=Math.max(0,e.depth)),e.run!==void 0&&(t[12]=Math.max(0,Math.min(255,Math.round(e.run)))),e.from!==void 0&&(t[13]=Math.round(e.from)&4095),e.roll!==void 0&&(t[14]=e.roll?e.roll[1]:0,t[15]=e.roll?e.roll[0]:0),this}mirror(e,t,n,r,i,a=0xffffff,o=1,s=0){if(!(n>0)||!(r>0)||!(o>0))return this;let c=this._ms,l=this._put(12,e,t,e+n,t+r,i,a,o,Math.floor(s),c[6]);if(l<0)return this;let u=this._f;return c[14]>0&&(u[l+6]=c[15],u[l+25]=c[14]),u[l+10]=c[0],u[l+11]=c[1],u[l+12]=c[2],u[l+13]=c[3],u[l+14]=c[4],u[l+15]=c[5],u[l+16]=c[7],u[l+17]=c[8],u[l+18]=c[9],u[l+19]=c[10],u[l+20]=c[11],u[l+21]=c[12]>0?c[12]+c[13]/4096:0,this._readsScene=!0,this}shimmerStyle(e){af(e);let t=this._hs;return e.row!==void 0&&(t[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(t[1]=Math.max(0,e.cell)),e.edge!==void 0&&(t[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(t[3]=e.parallax),e.seed!==void 0&&(t[4]=e.seed|0),this}causticStyle(e){of(e);let t=this._cs;return e.cell!==void 0&&(typeof e.cell==`number`?(t[0]=e.cell,t[1]=e.cell):(t[0]=e.cell[0],t[1]=e.cell[1])),e.width!==void 0&&(t[2]=Math.max(.5,e.width)),e.grain!==void 0&&(t[3]=e.grain),e.edge!==void 0&&(t[4]=e.edge),e.fade!==void 0&&(t[5]=e.fade[0],t[6]=e.fade[1]),e.parallax!==void 0&&(t[7]=e.parallax),e.seed!==void 0&&(t[8]=e.seed|0),this}shimmer(e,t,n,r,i=1,a=0){if(!(n>0)||!(r>0)||!(i>=.5)||this.skipAir)return this;let o=this._put(10,e,t,e+n,t+r,i,0,1,a,this._hs[4]);if(o<0)return this;let s=this._f,c=this._hs;return s[o+10]=c[0],s[o+11]=c[1],s[o+12]=c[2],s[o+13]=c[3],this._readsScene=!0,this}refract(e,t,n,r,i,a){let o=Math.floor(e),s=Math.floor(t),c=Math.floor(e+n),l=Math.floor(t+r),u=Math.round(i),d=Math.round(a);return!(c>o)||!(l>s)||u===0&&d===0&&this._rampBit===0||this._put(13,o,s,c,l,u,0xffffff,1,d)>=0&&(this._readsScene=!0),this}caustic(e,t,n,r,i,a=1,o=0){if(!(n>0)||!(r>0)||!(a>0))return this;let s=this._cs,c=this._put(11,e,t,e+n,t+r,s[2],i,a,o,s[8]);if(c<0)return this;let l=this._f;return l[c+10]=s[0],l[c+11]=s[1],l[c+12]=s[3],l[c+13]=s[4],l[c+14]=s[5],l[c+15]=s[6],l[c+16]=s[7],this}veilStyle(e){cf(e);let t=this._vs;e.cell!==void 0&&(typeof e.cell==`number`?(t[0]=e.cell,t[1]=e.cell):(t[0]=e.cell[0],t[1]=e.cell[1])),e.levels!==void 0&&(t[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(t[3]=e.grain),e.edge!==void 0&&(t[4]=e.edge),e.parallax!==void 0&&(t[5]=e.parallax),e.shade!==void 0&&(t[6]=e.shade),e.dither!==void 0&&(t[7]=e.dither),e.light!==void 0&&(t[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(t[9]=Math.max(0,Math.min(1023,Math.round(e.wrap)))),e.seed!==void 0&&(t[10]=e.seed|0),e.core!==void 0&&(t[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(t[12]=e.turn===`axis`?NaN:+e.turn||0),e.part!==void 0&&(t[14]=Math.max(0,Math.min(1,e.part))),e.soft!==void 0&&(t[23]=Math.max(0,+e.soft||0)),e.streaks!==void 0&&(t[15]=Math.round(Math.max(0,Math.min(1,e.streaks))*63));let n=e.hem;if(n!==void 0){let e=typeof n==`number`?n:n[0],r=typeof n==`number`?.6:n[1],i=Math.min(255,Math.round(Math.abs(e)));t[13]=i>0||typeof n!=`number`?(e<0?-2:2)*(i+256*Math.round(Math.max(0,Math.min(3,r))*16)):0}if(e.tones!==void 0&&(t[20]=e.tones&&e.tones.length?this._toneSet(e.tones):0),e.low!==void 0&&(t[16]=Math.max(0,Math.min(1e3,e.low))),e.ground!==void 0){let n=e.ground,r=n.rows,i=n.line,a=n.rise;t[17]=i?2:+!!r,i?(t[18]=i[0],t[19]=i[1],t[21]=a?a[0]:0,t[22]=a?a[1]:0):r?(t[19]=(r[1][0]-r[0][0])/(255*(r[0][1]-r[1][1])),t[18]=r[0][0]+t[19]*255*r[0][1]):t[18]=n.z===void 0?0:oi(n.z)}return this}streakStyle(e){sf(e);let t=this._ss;return e.gap!==void 0&&(t[0]=e.gap),e.from!==void 0&&(t[5]=Math.max(0,Math.min(1,e.from))),e.jitter!==void 0&&(t[1]=e.jitter),e.taper!==void 0&&(t[2]=e.taper),e.row!==void 0&&(t[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(t[4]=e.dir===`right`?1:e.dir===`up`?2:e.dir===`left`?3:0),e.roll!==void 0&&(t[6]=e.roll?e.roll[1]:0,t[7]=e.roll?e.roll[0]:0),this}style(e){nf(e),e.air!==void 0&&(this._air=!!e.air),e.on!==void 0&&(this._on=si(e.on)),e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let t=this._flags;e.blend!==void 0&&(t=t&-769|(e.blend===`add`?256:e.blend===`mix`?512:0)),e.lit!==void 0&&(t=t&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(t=t&-131073|(e.onMat?131072:0));let n=e.z;return n!==void 0&&(t=t&0xffffff|(n>0?oi(n):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=t>>>0,(e.ramp!==void 0||e.thin!==void 0||e.parallax!==void 0||e.mark!==void 0)&&this._styleHeld(e),this}_styleHeld(e){let t=e.parallax,n=e.thin;if(t!==void 0&&(t===null||typeof t==`number`?this._par[0]=this._par[1]=t??NaN:(this._par[0]=t[0],this._par[1]=t[1])),e.ramp!==void 0){let t=e.ramp?(this.ramps||=et()).id(e.ramp):0;this._flags=(this._flags&-64513|t<<10)>>>0,this._rampBit=t>0?1<<t-1:0}if(n!==void 0&&(this._thin=n>0?Math.min(1,n):0),this._extra=this._rampBit!==0||this._thin>0,this._thin>0&&(n!==void 0||e.mark!==void 0)){let t=this._runs.get(e);t||this._runs.set(e,t={frame:-1,n:0}),t.frame!==this._frame&&(t.frame=this._frame,t.n=0),e.mark!==void 0&&(t.n=e.mark|0),this._run=t}}clear(){return this.count=0,this._readsScene=!1,this._used=0,this._held=!1,this.lensCount=0,this.partCount=0,this._toneN=0,this._run0.frame=++this._frame,this._run0.n=0,this}_addLens(e,t,n,r,i,a,o=0,s=null){let c=fd.indexOf(e);if(c<0)throw Error(`r.lens: no kind "${e}" (${fd.join(`, `)})`);let l=md;s?(l[0]=`z`in s?s.z:NaN,l[1]=`parallax`in s?s.parallax:NaN,l[2]=`cell`in s?s.cell:NaN,l[3]=`edge`in s?s.edge:NaN,l[4]=`squash`in s?s.squash:NaN,l[5]=`up`in s?s.up:NaN,l[6]=s.seed?s.seed:0):l.fill(NaN);let u=c===4?l[5]===l[5]?Math.max(0,Math.min(31,l[5])):1:0;if(this.skipAir||!(r>0)||!(i>0)||!(a>=.5||a<=-.5||u>=.5))return;if(this.lensCount>=8){this._lensSaid||(this._lensSaid=!0,console.warn(`[fx] r.lens: more than 8 in one frame; the ones past that are left out`));return}let d=this.lenses,f=this.lensCount++*12,p=this.view?this.view.camF:null,m=p?p[0]:0,h=p?p[1]:0,g=l[0],_=l[1],v=l[2],y=l[3]===l[3]?Math.max(0,Math.min(1,l[3])):c===3?1:.3;d[f]=Math.floor(t)-Math.floor(m)+1,d[f+1]=Math.floor(n)-Math.floor(h)+1,d[f+2]=r,d[f+3]=i,d[f+4]=c+u/32,d[f+5]=c===3?pd(a,Math.min(r,i),y):c===0?Math.max(-i/4,Math.min(i/4,a)):a,d[f+6]=o-Math.floor(o),d[f+7]=y,d[f+8]=g>0?Math.max(1,Math.min(255,Math.round(g*255))):0,d[f+9]=Math.floor(m*(_===_?_:1))-1,d[f+10]=c===0?l[4]>0?Math.max(.05,Math.min(20,l[4])):1:v===v?Math.max(2,v):32,d[f+11]=l[6]|0}_next(){if(this.count===this._cap){let e=this._cap*2,t=new ArrayBuffer(e*104);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e}return this.count++*26}_thinned(e){let t=e===_d?0:this._run.n++;if(e<=24)return gd(t)<this._thin?-1:0;let n=Math.round(this._thin*64);return n>63?-1:n}_miss(){return this._thin>0&&this._run.n++,this}_place(e){let t=this._par[0],n=this._par[1];t!==t&&(e===6||e===7||e===9||e===14?t=n=this._vs[5]:e===10?t=n=this._hs[3]:e===11&&(t=n=this._cs[7]));let r=this._flags>>>24,i=this._placeKey;if(r===i[2]&&(t===i[0]?n===i[1]:t!==t&&i[0]!==i[0]))return this._placeCode;i[0]=t,i[1]=n,i[2]=r;let a=this.view;if(!a)return this._placeCode=0;let o=a.classes(),s=r/255,c=-1;if(t===t)for(let e=0;e<o.count&&c<0;e++)o.kind[e]!==2&&o.px[e]===t&&o.py[e]===n&&(c=e);else if(s>a.behind){let e=a.tol;if(r===255&&o.sky>=0)c=o.sky;else for(let t=0;t<o.count;t++)o.kind[t]===1&&Math.abs(s-o.z[t])<e&&(e=Math.abs(s-o.z[t]),c=t);c>=0?(t=o.px[c],n=o.py[c]):t=n=a.parallaxOf(s)}else t=n=1,r>0&&(c=o.world);let l=Math.floor(a.camF[0]*t)-(c>=0?o.lx[c]:0)-1,u=Math.floor(a.camF[1]*n)-(c>=0?o.ly[c]:0)-1;return this._placeCode=l&7|(u&7)<<3|(c>=0?(8|c)<<6:0)}_put(e,t,n,r,i,a,o,s,c=0,l=0){if(this._air&&this.skipAir)return-1;let u=this._next(),d=this._f,f=this._u;d[u]=t,d[u+1]=n,d[u+2]=r,d[u+3]=i,d[u+4]=a,d[u+5]=this._gain,d[u+6]=c,d[u+7]=l,f[u+8]=hd(o,s),f[u+9]=(this._flags|e)>>>0;for(let e=10;e<26;e++)d[u+e]=0;return d[u+22]=this._on,d[u+24]=this._clear,(this._flags&768)==512&&(this._readsScene=!0),this._extra?this._hold(u,e):u}_hold(e,t){let n=this._f,r=this._u,i=0;if(this._thin>0){if((i=this._thinned(Math.round(ef(t,n[e],n[e+1],n[e+2],n[e+3]))))<0)return this.count--,-1;if(i===0&&this._rampBit===0)return e}let a=this._place(t);return r[e+9]=(r[e+9]|a>>6<<4|i<<18)>>>0,n[e+22]+=(a&63)*65536,this._used|=this._rampBit,this._held=!0,e}veil(e,t,n,r,i,a=1,o=0,s=0){return this._veil(6,e,t,n,r,i,a,o,s)}part(e,t,n,r=n,i=1){if(!(n>0)||!(r>0)||!(i>0))return this;if(this.partCount>=24)return this._partSaid||(this._partSaid=!0,console.warn(`[fx] part: more than 24 in one frame; the ones past that are left out`)),this;let a=this.partCount++,o=a*4,s=this._parts;return s[o]=e,s[o+1]=t,s[o+2]=1/n,s[o+3]=1/r,this._partK[a]=i<1?i:1,this}veilRect(e,t,n,r,i,a=1,o=0,s=0){return this._veil(7,e+n/2,t+r/2,n/2,r/2,i,a,o,s)}plume(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=0){if(!(s>0)||!(i>0||a>0))return this;let f=this._veilRec(9,e,t,n,r,o,s,u,d);if(f>=0){let o=this._f;o[f+18]=i,o[f+19]=a,o[f+20]=c,o[f+21]=l,o[f+25]!==o[f+25]&&(o[f+25]=Math.atan2(n-e,r-t))}return this}veilPath(e,t,n,r=1,i=0,a=0){if(!(r>0))return this;let o=this._pieces(e,t),s=this._cuts;for(let t=0;t<o;t+=4){let o=s[t],c=o+5,l=s[t+1],u=s[t+2],d=this._veilRec(14,e[o]|0,e[o+1]|0,e[c]|0,e[c+1]|0,n,r,i,a);if(d<0)continue;let f=this._f,p=e[c]-e[o],m=e[c+1]-e[o+1],h=e[c+2]-e[o+2],g=e[c+3]-e[o+3],_=e[c+4]-e[o+4];f[d]=e[o]+p*l,f[d+1]=e[o+1]+m*l,f[d+2]=e[o]+p*u,f[d+3]=e[o+1]+m*u,f[d+4]=e[o+4]+_*l,f[d+16]=e[o+4]+_*u,f[d+18]=e[o+2]+h*l,f[d+19]=e[o+2]+h*u,f[d+20]=e[o+3]+g*l,f[d+21]=e[o+3]+g*u,f[d+25]=s[t+3]}return this}_pieces(e,t){let n=this._vs[23];this._cuts.length<12*t&&(this._cuts=new Float64Array(24*t)),this._bends.length<2*t+2&&(this._bends=new Float64Array(4*t+2));let r=this._cuts,i=this._bends,a=0,o=2,s=0;if(n>0){i[0]=e[0];for(let n=0,r=0;n+1<t;n++,r+=5){let t=e[r+5]-e[r];if(Math.abs(t)<.001)continue;let n=t>0?1:-1;s!==0&&n!==s&&(i[o]=e[r],o+=2),s=n}i[o]=e[(t-1)*5],o+=2;for(let e=0;e<o;e+=2)i[e+1]=Math.max(1e-6,Math.min(n,.5*Math.min(e?Math.abs(i[e]-i[e-2]):1e12,e+2<o?Math.abs(i[e+2]-i[e]):1e12)));s=o=0}for(let c=0,l=0;c+1<t;c++,l+=5){let t=e[l],c=e[l+5]-t;if(Math.abs(c)<.001)continue;let u=c>0?1:-1;if(s!==0&&u!==s&&(o+=2),s=u,!(e[l+4]>0||e[l+5+4]>0)||e[l+2]===0&&e[l+5+2]===0)continue;if(!(n>0)){r[a]=l,r[a+1]=0,r[a+2]=1,r[a+3]=0,a+=4;continue}let d=i[o],f=i[o+1],p=i[o+2],m=i[o+3],h=(d+u*f-t)/c,g=(p-u*m-t)/c;for(let e=0,n=1;e<1;e=n){n=1,h>e+1e-6&&h<n&&(n=h),g>e+1e-6&&g<n&&(n=g);let i=t+c*e,o=t+c*n,s=Math.round(4095*Math.max(0,Math.min(1,(i-d)*u/f,(p-i)*u/m))),_=Math.round(4095*Math.max(0,Math.min(1,(o-d)*u/f,(p-o)*u/m)));(s>0||_>0)&&(r[a]=l,r[a+1]=e,r[a+2]=n,r[a+3]=0,(s<4095||_<4095)&&(r[a+3]=s+4096*_),a+=4)}}return a}_toneSet(e){let t=Math.min(4,e.length),n=this._toneKeys,r=this._toneU;for(let i=0;i<this._toneN;i++){let a=r[i*4*4+3]===t?0:5;for(;a<t&&n[i*4+a]===e[a];)a++;if(a===t)return i+1}if(this._toneN===16)return this._toneSaid||(this._toneSaid=!0,console.warn(`[fx] veilStyle tones: more than 16 different sets in one frame; the ones past that take the last`)),16;let i=this._toneN++;for(let a=0;a<t;a++){let o=n[i*4+a]=e[a],s=(i*4+a)*4;r[s]=(o>>16&255)/255,r[s+1]=(o>>8&255)/255,r[s+2]=(o&255)/255,r[s+3]=t}return i+1}_veilRec(e,t,n,r,i,a,o,s,c){let l=this._vs,u=this._put(e,t,n,r,i,0,a,o,s,c);if(u<0)return u;let d=this._f;return d[u+4]=l[8],d[u+7]=c+l[10]*997,d[u+10]=l[0],d[u+11]=l[1],d[u+12]=l[2]+16*(l[9]+1024*l[20]),d[u+13]=l[15]>0?Math.min(3.99,Math.max(0,l[3]))+4*l[15]:l[3],d[u+14]=l[4],d[u+15]=l[5],d[u+16]=l[6],d[u+17]=l[7],d[u+23]=l[13]<0?l[13]-l[11]:l[13]+l[11],d[u+25]=l[12]!==l[12]&&e!==9?0:l[12],u}_veil(e,t,n,r,i,a,o,s,c){if(!(o>0)||!(r>0)||!(i>0))return this;let l=this._veilRec(e,t,n,r,i,a,o,s,c),u=this._f,d=this._vs;return l<0||(u[l+18]=d[14],d[16]>0&&(d[17]<2||e===7)&&(u[l+19]=d[18],u[l+20]=d[19],u[l+21]=d[16]+1024*d[17],d[17]===2&&(u[l+1]=d[18],u[l+3]=d[19],u[l+19]-=d[21],u[l+20]-=d[22]))),this}streak(e,t,n,r,i,a=1,o=0,s=0){if(!(a>0)||!(n>0)||!(r>0))return this._miss();let c=this._put(8,e,t,n,r,this._ss[4],i,a,o|0,Math.floor(s));if(c<0)return this;let l=this._f,u=this._ss;return l[c+10]=u[0],l[c+11]=u[1],l[c+12]=u[2],l[c+13]=u[3]+.99*u[5],u[6]>0&&(l[c+7]=u[7],l[c+25]=u[6]),this}tri(e,t,n,r,i,a,o,s=1){return s>0&&this._put(4,e,t,n,r,0,o,s,i,a),this}quad(e,t,n,r,i,a,o,s,c,l=1){return l<=0||(this._put(4,e,t,n,r,0,c,l,i,a),this._put(4,e,t,i,a,0,c,l,o,s)),this}poly(e,t,n=1,r=e.length>>1){if(n<=0||r<3)return this;let i=e[0],a=e[1];for(let o=1;o+1<r;o++)this._put(4,i,a,e[o*2],e[o*2+1],0,t,n,e[o*2+2],e[o*2+3]);return this}band(e,t,n,r,i,a,o,s=1){let c=n-e,l=r-t,u=Math.sqrt(c*c+l*l);if(s<=0||u<1e-6)return this;let d=-l/u,f=c/u,p=i*.5,m=a*.5;return this.quad(e+d*p,t+f*p,n+d*m,r+f*m,n-d*m,r-f*m,e-d*p,t-f*p,o,s)}ring(e,t,n,r,i,a=1,o=1){return a>0&&n>0&&r>0?(this._put(5,e,t,n,r,0,i,a,o>0?o:1,0),this):this._miss()}star(e,t,n,r,i=1,a=1){if(!(i>0))return this._miss();let o=this._thin,s=this._extra;if(o>0){if(this._thinned(0)<0)return this;this._thin=0,this._extra=this._rampBit!==0}let c=Math.floor(e),l=Math.floor(t),u=a>=2?2:1,d=Math.max(0,Math.round(n));if(this.rect(c,l,u,u,r,i),d>=1){let e=Math.ceil(d/2),t=d-e;if(this.rect(c-e,l,e,u,r,i).rect(c+u,l,e,u,r,i),this.rect(c,l-e,u,e,r,i).rect(c,l+u,u,e,r,i),t>0){let n=i*.5;this.rect(c-d,l,t,u,r,n).rect(c+u+e,l,t,u,r,n),this.rect(c,l-d,u,t,r,n).rect(c,l+u+e,u,t,r,n)}}return this._thin=o,this._extra=s,this}ellipse(e,t,n,r,i,a=1){return n>0&&r>0?this.ring(e,t,n,n,i,a,r/n):this._miss()}glow(e,t,n,r,i=1,a=2){return n>0&&i>0?(this._put(0,e,t,n,a,0,r,i),this):this._miss()}rect(e,t,n,r,i,a=1){return n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r),n>0&&r>0&&a>0?(this._put(1,e,t,e+n,t+r,0,i,a),this):this._miss()}line(e,t,n,r,i,a,o=1){if(o<=0)return this._miss();if(i<1.5){let i=n-e,s=r-t;if(Math.abs(i)>=Math.abs(s)?i<0:s<0){let i=e;e=n,n=i,i=t,t=r,r=i}this._put(2,e,t,n,r,0,a,o)}else this._put(2,e,t,n,r,i*.5,a,o);return this}circle(e,t,n,r,i=1){return i<=0?this._miss():n<.75?this.point(e,t,1,r,i):(this._put(3,e,t,n,0,0,r,i),this)}point(e,t,n,r,i=1){if(i<=0)return this._miss();let a=n<1?1:Math.round(n),o=Math.floor(e-(a-1)*.5),s=Math.floor(t-(a-1)*.5);return this._put(1,o,s,o+a,s+a,0,r,i),this}pixel(e,t,n,r=1){return this.point(e,t,1,n,r)}points(e,t){if(this._air&&this.skipAir)return this;let n=this._flags,r=this._gain,i=this._extra,a=this._run,o=a.n;for(let s=0,c=0;s<t;s++,c+=6){let t=e[c+4];if(!(t>0))continue;let l=this._next(),u=this._f,d=this._u,f=e[c+2],p=1;if(e[c+5]>=.5&&f*.5>=.75)p=3,u[l]=e[c],u[l+1]=e[c+1],u[l+2]=f*.5,u[l+3]=0;else{let t=e[c+5]>=.5||f<1?1:Math.round(f),n=(t-1)*.5,r=Math.floor(e[c]-n),i=Math.floor(e[c+1]-n);u[l]=r,u[l+1]=i,u[l+2]=r+t,u[l+3]=i+t}u[l+4]=0,u[l+5]=r,u[l+6]=0,u[l+7]=0,d[l+8]=hd(e[c+3]|0,t),d[l+9]=(n|p)>>>0;for(let e=10;e<26;e++)u[l+e]=0;u[l+22]=this._on,u[l+24]=this._clear,(n&768)==512&&(this._readsScene=!0),i&&(a.n=o+s,this._hold(l,p))}return i&&(a.n=o+t),this}lines(e,t,n=0){if(this._air&&this.skipAir)return this;let r=this._flags,i=this._gain,a=this._extra,o=this._run,s=o.n;for(let c=0,l=n*7;c<t;c++,l+=7){let t=e[l+6];if(!(t>0))continue;let n=e[l+4],u=e[l],d=e[l+1],f=e[l+2],p=e[l+3];if(n<1.5){let e=f-u,t=p-d;if(Math.abs(e)>=Math.abs(t)?e<0:t<0){let e=u;u=f,f=e,e=d,d=p,p=e}}let m=this._next(),h=this._f,g=this._u;h[m]=u,h[m+1]=d,h[m+2]=f,h[m+3]=p,h[m+4]=n<1.5?0:n*.5,h[m+5]=i,h[m+6]=0,h[m+7]=0,g[m+8]=hd(e[l+5]|0,t),g[m+9]=(r|2)>>>0;for(let e=10;e<26;e++)h[m+e]=0;h[m+22]=this._on,h[m+24]=this._clear,(r&768)==512&&(this._readsScene=!0),a&&(o.n=s+c,this._hold(m,2))}return a&&(o.n=s+t),this}init(e,t){this._gl=e,this._bufW=t.width,this._bufH=t.height,this._sceneCopy=null,this._heldProg=null,this._tag=null,this._tagFbo=null,this._tagOf=null,this.tagged=0,this._prog=this._build(e,!1),this._dummy=mr(e,{width:1,height:1,data:/* @__PURE__ */ new Uint8Array(4)}),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,104,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,104,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,104,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,104,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,104,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,104,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,104,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,104,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}_build(e,t){let n=t?lr(e,gi(ud,`FX_HELD`),gi(dd,`FX_HELD`),`fx held`):lr(e,ud,dd,`fx`);return e.useProgram(n.program),e.uniform1i(n.loc.u_aux,0),e.uniform1i(n.loc.u_sun,1),e.uniform1i(n.loc.u_giTex,2),e.uniform1i(n.loc.u_darkMap,3),e.uniform1i(n.loc.u_scene,4),e.uniform1i(n.loc.u_mat,5),e.uniform1i(n.loc.u_matTab,6),e.uniform2f(n.loc.u_bufSize,this._bufW,this._bufH),e.uniform2f(n.loc.u_invBuf,1/this._bufW,1/this._bufH),n}prepare(){this._gl&&!this._heldProg&&(this._heldProg=this._build(this._gl,!0))}get tagTex(){return this.tagged!==0||this._covered?this._tag:null}_bindTagged(e,t){if(this._tagOf!==t.tex[0]){this._freeTag(e),this._tag=mr(e,{width:t.width,height:t.height,internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE}),this._tagFbo=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this._tagFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex[0],0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,this._tag,0);let n=e.checkFramebufferStatus(e.FRAMEBUFFER);if(n!==e.FRAMEBUFFER_COMPLETE)throw Error(`[fx] tag framebuffer incomplete: 0x`+n.toString(16));e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),this._tagOf=t.tex[0]}else e.bindFramebuffer(e.FRAMEBUFFER,this._tagFbo);e.viewport(0,0,t.width,t.height),e.clearBufferfv(e.COLOR,1,tf)}_freeTag(e){this._tagFbo&&e.deleteFramebuffer(this._tagFbo),this._tag&&e.deleteTexture(this._tag),this._tagFbo=null,this._tag=null,this._tagOf=null}flush(e,t,n){let r=this._gl,i=this.count,a=this._held||this.cover;if(this.lastCount=i,this.tagged=0,this._covered=!1,!r||!this._prog||i===0)return 0;a&&this.prepare();let o=a?this._heldProg:this._prog,s=this._readsScene?this._copyScene(r,e):null;if(a?(this._bindTagged(r,e),this.tagged=this._used,this._covered=this.cover):e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(o.program),a&&r.uniform1i(o.loc.u_cover,+!!this.cover),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,t.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,t.gi),r.uniform2f(o.loc.u_origin,n.camI[0]-1,n.camI[1]-1),r.uniform2f(o.loc.u_camF,n.camF[0],n.camF[1]),r.uniform1f(o.loc.u_floorZ,n.floor[0]),this._toneN>0&&r.uniform4fv(o.loc.u_tones,this._toneU),r.uniform1i(o.loc.u_partN,this.partCount),this.partCount>0){let e=this._parts,t=this._partU;for(let r=0;r<this.partCount*4;r+=4)t[r]=e[r]-n.camI[0]+1,t[r+1]=e[r+1]-n.camI[1]+1,t[r+2]=e[r+2],t[r+3]=e[r+3];r.uniform4fv(o.loc.u_part,t),r.uniform1fv(o.loc.u_partK,this._partK)}r.uniform3fv(o.loc.u_ambient,n.ambNear),r.uniform3fv(o.loc.u_sunColor,n.sunColor);let c=n.sun[3],l=n.farSun,u=n.giFar;r.uniform3fv(o.loc.u_farNear,n.farAmbNear),r.uniform3fv(o.loc.u_farFar,n.farAmbFar),r.uniform4fv(o.loc.u_farBand,n.ambL),r.uniform3f(o.loc.u_farKey,l[0]*c,l[1]*c,l[2]*c),r.uniform4f(o.loc.u_farGi,u[0],u[1],u[2],n.gi[1]*3),r.uniform4fv(o.loc.u_gi,n.gi),r.uniform1f(o.loc.u_giRange,t.giRange|0);let d=t.dark;return d&&d.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,d.tex),r.uniform4fv(o.loc.u_dark,d.u),r.uniform4fv(o.loc.u_darkRect,d.rect)):r.uniform4f(o.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,s||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,t.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,t.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*104,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,i*26),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,i),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),i}_copyScene(e,t){let n=this._sceneCopy;if(!n||n.width!==t.width||n.height!==t.height){n&&n.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),i=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),a=r===e.FLOAT?i>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};n=this._sceneCopy=gr(e,{width:t.width,height:t.height,attachments:[a]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,n.fbo),e.blitFramebuffer(0,0,t.width,t.height,0,0,t.width,t.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),n.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&=(this._sceneCopy.dispose(),null),this._dummy&&=(e.deleteTexture(this._dummy),null),this._freeTag(e),this.tagged=0,this._heldProg&&=(e.deleteProgram(this._heldProg.program),null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}};const uf=`${hi}
flat in vec4 v_rect;
flat in vec4 v_src;
flat in vec4 v_clip;
flat in vec4 v_color;
uniform sampler2D u_atlas;   // R8, texel > 0 = set
out vec4 o;
void main() {
  vec2 p = gl_FragCoord.xy;
  if (p.x < v_clip.x || p.y < v_clip.y || p.x >= v_clip.z || p.y >= v_clip.w) discard;
  if (v_src.z > 0.0) {
    ivec2 t = ivec2(floor((p - v_rect.xy) / v_src.z)) + ivec2(v_src.xy);
    if (texelFetch(u_atlas, t, 0).r < 0.5) discard;
  }
  o = vec4(v_color.rgb * v_color.a, v_color.a);
}
`,df=1024;var ff=class{constructor(e,t,n=1024){this.width=e,this.height=t,this._cap=n,this._buf=new ArrayBuffer(n*52),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=t,this._atlasH=256,this._atlas=new Uint8Array(df*this._atlasH),this._entries=/* @__PURE__ */ new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,t=new ArrayBuffer(e*52);new Uint32Array(t).set(this._u),this._buf=t,this._f=new Float32Array(t),this._u=new Uint32Array(t),this._cap=e}return this.count++*13}_put(e,t,n,r,i,a,o,s,c){let l=this._next(),u=this._f;u[l]=e,u[l+1]=t,u[l+2]=n,u[l+3]=r,u[l+4]=i,u[l+5]=a,u[l+6]=o,u[l+7]=0,u[l+8]=this._cx0,u[l+9]=this._cy0,u[l+10]=this._cx1,u[l+11]=this._cy1;let d=c<=0?0:c>=1?255:c*255+.5|0;this._u[l+12]=(s>>16&255|s&65280|(s&255)<<16|d<<24)>>>0}rect(e,t,n,r,i,a=1){n<0&&(e+=n,n=-n),r<0&&(t+=r,r=-r);let o=Math.round(e),s=Math.round(t),c=Math.round(e+n),l=Math.round(t+r);return c>o&&l>s&&a>0&&this._put(o,s,c-o,l-s,0,0,0,i,a),this}px(e,t,n,r=1){return r>0&&this._put(Math.round(e),Math.round(t),1,1,0,0,0,n,r),this}bitmap(e,t,n,r,i,a,o=1,s=1){if(!e||o<=0||t<=0||n<=0)return this;let c=this._entries.get(e);if((!c||c.w!==t||c.h!==n)&&!(c=this._add(e,t,n)))return this;let l=s<1?1:Math.round(s);return this._put(Math.round(r),Math.round(i),t*l,n*l,c.x,c.y,l,a,o),this}clip(e,t,n,r){return this._cx0=Math.round(e),this._cy0=Math.round(t),this._cx1=Math.round(e+n),this._cy1=Math.round(t+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let t=this._entries.get(e);return t&&this._copy(e,t),this}_add(e,t,n){if(t>df||e.length<t*n)return console.warn(`[ui] bitmap too large or shorter than w*h — skipped`),null;for(this._shelfX+t>df&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+n>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn(`[ui] bitmap atlas is full`)),null;let e=new Uint8Array(df*this._atlasH*2);e.set(this._atlas),this._atlas=e,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:t,h:n};return this._shelfX+=t,n>this._shelfH&&(this._shelfH=n),this._entries.set(e,r),this._copy(e,r),r}_copy(e,t){let n=this._atlas;for(let r=0;r<t.h;r++){let i=(t.y+r)*df+t.x;for(let a=0;a<t.w;a++)n[i+a]=e[r*t.w+a]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,df),r.pixelStorei(r.UNPACK_SKIP_PIXELS,t.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,t.y),r.texSubImage2D(r.TEXTURE_2D,0,t.x,t.y,t.w,t.h,r.RED,r.UNSIGNED_BYTE,n),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=gr(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let t=this._prog=lr(e,`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_rect;     // x, y, w, h (view px, integers)
layout(location = 1) in vec4 a_src;      // atlas x, y, bitmap scale (0 = solid rect), unused
layout(location = 2) in vec4 a_clip;     // x0, y0, x1, y1
layout(location = 3) in vec4 a_color;    // sRGB rgb + alpha
uniform vec2 u_viewSize;
flat out vec4 v_rect;
flat out vec4 v_src;
flat out vec4 v_clip;
flat out vec4 v_color;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = a_rect.xy + a_rect.zw * c;
  v_rect = a_rect;
  v_src = a_src;
  v_clip = a_clip;
  v_color = a_color;
  gl_Position = vec4(pos / u_viewSize * 2.0 - 1.0, 0.0, 1.0);
}
`,uf,`ui`);e.useProgram(t.program),e.uniform1i(t.loc.u_atlas,0),e.uniform2f(t.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,52,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,52,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,52,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,52,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,df,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=mr(e,{width:df,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,t=this._prog,n=this.target,r=this.count;return this.lastCount=r,!e||!t||!n||(n.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(t.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*52,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*13),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}};const pf=`${hi}
#define MAX_CLS 8
uniform sampler2D u_final;     // BUF, RGBA8, LINEAR; a = scroll class / 255
uniform sampler2D u_ui;        // VIEW, RGBA8 premultiplied, LINEAR
uniform vec4 u_view;           // x, y of the view's top-left (device px, y down), scale, flip height (0 = no flip)
uniform vec2 u_bufSize;
uniform vec2 u_viewSize;
uniform vec2 u_frac[MAX_CLS];
uniform vec2 u_shake;          // displacement of the world image, view px
uniform vec3 u_zoom;           // punch-in: xy = view px of the window's top-left, z = whole factor (1 = off)
uniform int u_clsCount;
uniform int u_clsWorld;
out vec4 o;

#ifdef SCAN
${oa}
uniform vec4 u_scan;           // light left on a scan line, share of palette B, palettes set (0 none, 1 A, 2 A + B), 1 = every row
uniform sampler3D u_lutA;
uniform sampler2D u_palA;
uniform sampler3D u_lutB;
uniform sampler2D u_palB;
uniform sampler2D u_dimA;      // what every entry of palette A becomes (lut.js scanEntries)
// a finished colour with less light, still a palette entry: the entry's own (a step of its ramp), or, for a colour between
// two palettes, the nearest in each
vec3 dimmed(vec3 c) {
  if (u_scan.z > 0.5) {
    int i = lutEntry(u_lutA, c, 1.0, 0.0);
    if (all(lessThan(abs(texelFetch(u_palA, ivec2(i, 0), 0).rgb - c), vec3(4.5 / 255.0)))) return texelFetch(u_dimA, ivec2(i, 0), 0).rgb;
  }
  c *= u_scan.x;
  if (u_scan.z < 0.5) return c;
  vec3 a = texelFetch(u_palA, ivec2(lutEntry(u_lutA, c, 1.0, 0.0), 0), 0).rgb;
  return u_scan.z > 1.5 ? mix(a, texelFetch(u_palB, ivec2(lutEntry(u_lutB, c, 1.0, 0.0), 0), 0).rgb, u_scan.y) : a;
}
#endif

vec2 sharp(vec2 t, float s) {
  vec2 seam = floor(t + 0.5);
  return seam + clamp((t - seam) * s, -0.5, 0.5);
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  if (u_view.w > 0.0) fc.y = u_view.w - fc.y;
  vec2 v = (fc - u_view.xy) / u_view.z;            // continuous view px, (0,0) = top-left
  // Where the world image is sampled. Device pixels the shake pulls in from outside the view show
  // what the view's outermost device pixel shows (the edge repeats; the pad row is not used for
  // this: at a scene boundary it lies outside the baked layers).
  float zs = u_view.z * u_zoom.z;                  // device px per px of the world image
  vec2 edge = vec2(0.5 / zs);
  vec2 vw = clamp(u_zoom.xy + (v - u_shake) / u_zoom.z, edge, u_viewSize - edge);
  ivec2 hi = ivec2(u_bufSize) - 1;
  // nearest class whose own shifted sample really is of that class
  vec2 hitTs = vec2(0.0), weakTs = vec2(0.0), worldTs = vec2(0.0);
  bool found = false, weak = false;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    vec2 ts = sharp(vw + u_frac[i], zs);
    int c = int(texelFetch(u_final, clamp(ivec2(floor(ts)) + 1, ivec2(0), hi), 0).a * 255.0 + 0.5);
    if (i == u_clsWorld) worldTs = ts;
    if (c == i) { hitTs = ts; found = true; break; }
    if (c > i) { weakTs = ts; weak = true; }              // class i is absent here: something farther shows
  }
  // Disocclusion (a farther layer's own sample is hidden behind a nearer one in the buffer):
  // show what lies beside the occluder's edge in the occluder's own frame — the sample of the
  // FARTHEST class that still saw through to something farther — instead of smearing the occluder.
  vec2 ts = found ? hitTs : weak ? weakTs : worldTs;
  vec3 col = textureLod(u_final, (ts + 1.0) / u_bufSize, 0.0).rgb;
  vec4 ui = textureLod(u_ui, sharp(v, u_view.z) / u_viewSize, 0.0);
#ifdef SCAN
  if (u_scan.w > 0.5 || int(floor(fc.y - u_view.y)) % int(u_view.z) == int(u_view.z) - 1) { col = dimmed(col); ui.rgb *= u_scan.x; }
#endif
  o = vec4(col * (1.0 - ui.a) + ui.rgb, 1.0);
}
`;function mf(e,t,n){let r=r=>{let i=lr(e,cr,r?gi(pf,`SCAN`):pf,r?`present scan`:`present`),a=i.loc;return e.useProgram(i.program),e.uniform1i(a.u_final,0),e.uniform1i(a.u_ui,1),e.uniform2f(a.u_bufSize,n.width,n.height),e.uniform2f(a.u_viewSize,t.width,t.height),r&&(e.uniform1i(a.u_lutA,2),e.uniform1i(a.u_palA,3),e.uniform1i(a.u_lutB,4),e.uniform1i(a.u_palB,5),e.uniform1i(a.u_dimA,6)),i},i=r(!1),a=null,o=null,s=/* @__PURE__ */ new Float32Array(4),c=mr(e,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),l=/* @__PURE__ */ new Float32Array(16),u=/* @__PURE__ */ new Float32Array(16),d=/* @__PURE__ */ new Float32Array(4),f=/* @__PURE__ */ new Float32Array(2),p=new Float32Array([0,0,1]),m={scale:1,x:0,y:0,w:t.width,h:t.height,canvasW:0,canvasH:0,integer:!0};function h(t,n,l,u,m,h,g,_,v,y,b=null,x=!1){b&&!a&&(a=r(!0),o=mr(e,{width:1,height:1,depth:1,data:/* @__PURE__ */ new Uint8Array(4)}));let S=b?a:i,C=S.loc;if(e.disable(e.BLEND),e.useProgram(S.program),b){let t=b.a,n=t?b.b:null;e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_3D,t?t.lut:o),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,t?t.pal:c),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_3D,n?n.lut:o),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n?n.pal:c),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,t&&b.table?b.table:c),s[0]=b.dim,s[1]=b.mix,s[2]=t?n?2:1:0,s[3]=+!!x,e.uniform4fv(C.u_scan,s)}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n||c),d[0]=m,d[1]=h,d[2]=g,d[3]=_,e.uniform4fv(C.u_view,d),e.uniform2fv(C.u_frac,u),f[0]=v,f[1]=y,e.uniform2fv(C.u_shake,f),e.uniform3fv(C.u_zoom,p),e.uniform1i(C.u_clsCount,l.count),e.uniform1i(C.u_clsWorld,l.world),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),b&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE0))}return{layout:m,zoom:p,setZoom(e,n=t.width/2,r=t.height/2){let i=Math.min(8,Math.max(1,Math.round(+e||1))),a=t.width/i,o=t.height/i;p[2]=i,p[0]=i>1?Math.min(Math.floor(t.width-a),Math.max(0,Math.round(n-a/2))):0,p[1]=i>1?Math.min(Math.floor(t.height-o),Math.max(0,Math.round(r-o/2))):0},render(n,r,i,a,o,s,c,u,d,f=null){let g=s>0?s:Math.floor(Math.min(a/t.width,o/t.height));g<1&&(g=Math.min(a/t.width,o/t.height));let _=Number.isInteger(g),v=Math.round(t.width*g),y=Math.round(t.height*g),b=Math.floor((a-v)/2),x=Math.floor((o-y)/2);m.scale=g,m.x=b,m.y=x,m.w=v,m.h=y,m.canvasW=a,m.canvasH=o,m.integer=_;let S=g*p[2];for(let e=0;e<i.count*2;e++){let t=u?i.frac[e]:0;l[e]=_?Math.round(t*S)/S:t}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,a,o),e.disable(e.SCISSOR_TEST),e.clearBufferfv(e.COLOR,0,c),e.enable(e.SCISSOR_TEST),e.scissor(Math.max(0,b),Math.max(0,o-x-y),v,y);let C=d?d[0]:0,w=d?d[1]:0;_&&(C=Math.round(C*g)/g,w=Math.round(w*g)/g),h(n,r,i,l,b,x,g,o,C,w,_&&g>=2?f:null),e.disable(e.SCISSOR_TEST)},compose(e,t,n,r,i=null,a=u){r.bind(),h(e,t,n,u,0,0,1,0,Math.round(a[0]),Math.round(a[1]),i,!0)},dispose(){e.deleteProgram(i.program),a&&e.deleteProgram(a.program),o&&e.deleteTexture(o),e.deleteTexture(c)}}}const hf={high:16,med:12,low:8},gf=e=>Math.min(16,Math.max(4,Math.round(8*e))),_f=e=>Math.round(e.Z.SURFACE*255)+1;_f(di);const ep=e=>Number.isInteger(e)?e.toFixed(1):String(e),tp=200/255,np=e=>Math.min(48,Math.max(6,Math.round(24*e)));function rp(e,t,n,r,i,a,o,s,c,l){if(r=Math.max(0,r|0),i=Math.max(0,i|0),a=Math.min(t,a|0),o=Math.min(n,o|0),a<=r||o<=i)return 0;let u=0;for(let n=i;n<o;n++)for(let i=r,o=(n*t+r)*2+1;i<a;i++,o+=2)e[o]<128&&(e[o]=0);for(let d=0;d<2;d++){let f=d===0,p=f?i:r,m=f?o:a,h=Math.max(0,(f?r:i)-s-1),g=Math.min(f?t:n,(f?a:o)+s+1),_=f?r:i,v=f?a:o,y=f?2:2*t;for(let n=p;n<m;n++){let r=-1,i=0;for(let a=h,o=f?(n*t+h)*2:(h*t+n)*2;a<g;a++,o+=y){let t=e[o+1];if(t<128)continue;let n=e[o],d=t>=152&&t<=200&&n>=c&&n<=l;if(d&&r>=0&&a-r>1&&a-r-1<=s)for(let t=Math.max(r+1,_),s=o-(a-t)*y;t<a&&t<v;t++,s+=y){let t=e[s];e[s+1]!==64&&Math.abs(t-n)<=8&&Math.abs(t-i)<=8&&(e[s+1]=64,u++)}d?(r=a,i=n):r=-1}}}return u}let ip=/* @__PURE__ */ new Int32Array(4096);function ap(e,t,n,r,i,a,o,s,c,l){r=Math.max(0,r|0),i=Math.max(0,i|0),a=Math.min(t,a|0),o=Math.min(n,o|0);let u=t,d=n,f=0,p=0,m=t,h=n,g=0,_=0,v=0,y=r>0?r:-1,b=i>0?i:-1,x=a<t?a-1:-1,S=o<n?o-1:-1;for(let l=i;l<o;l++)for(let i=r,o=(l*t+r)*2;i<a;i++,o+=2){let r=e[o+1],a=e[o];if(r>=128||r&2||a<s||a>c)continue;let C=i>0&&e[o-1]<128&&!!(e[o-1]&2)||l>0&&e[o-2*t+1]<128&&!!(e[o-2*t+1]&2);if(C&&r!==72&&i!==y&&i!==x&&l!==b&&l!==S){e[o+1]=r|2,i<m&&(m=i),l<h&&(h=l),i>=g&&(g=i+1),l>=_&&(_=l+1);continue}let w=0,T=0,E=C,D=a,O=a;for(ip[T++]=o>>1,e[o+1]=r|1;w<T;){let r=ip[w++],i=r%t,a=(r-i)/t;for(let r=0;r<4;r++){let o=r===0?i-1:r===1?i+1:i,l=r===2?a-1:r===3?a+1:a;if(o<0||l<0||o>=t||l>=n){E=!0;continue}let u=l*t+o,d=u*2,f=e[d+1],p=e[d];if(p<s||p>c||(f>=128?f<152||f>200:f&2))E=!0;else{if(f<128){if(f&1||E&&f===0)continue;if(T>=ip.length){let e=new Int32Array(ip.length*2);e.set(ip),ip=e}ip[T++]=u,e[d+1]=f|1}p<D?D=p:p>O&&(O=p),O-D>16&&(E=!0)}}}if(!E){let t=-1;for(let n=0;n<T;n++){let r=ip[n];(e[r*2+1]&252)!=64&&(t<0||r<t)&&(t=r)}(E=t<0||O-e[t*2]>8||e[t*2]-D>8)||(v+=T)}for(let n=0;n<T;n++){let r=ip[n],i=r*2+1,a=e[i]&252,o=a===64?64:E?0:72,s=r%t,c=(r-s)/t;e[i]=o|2,s<m&&(m=s),c<h&&(h=c),s>=g&&(g=s+1),c>=_&&(_=c+1),o!==a&&(s<u&&(u=s),c<d&&(d=c),s>=f&&(f=s+1),c>=p&&(p=c+1))}}for(let n=h;n<_;n++)for(let r=m,i=(n*t+m)*2+1;r<g;r++,i+=2){let t=e[i];t<128&&t&2&&(e[i]=t&252)}return l&&(l[0]=u,l[1]=d,l[2]=f,l[3]=p),v}const op=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06],sp=e=>`(${e} > ${ep(40/255)} && ${e} < ${ep(88/255)})`,cp=`
uniform sampler2D u_gMat;     // r = material id
uniform ivec2 u_noCast;
${_n}bool noCast(ivec2 q) { return u_noCast != ivec2(0) && materialOff(u_noCast, int(texelFetch(u_gMat, q, 0).r * 255.0 + 0.5)); }
`,lp=e=>`z >= ${ep(e.playMin-.004)} && z <= ${ep(e.playMax+.02)}`,up=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (64 / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${e}) ? t.g : 0.0; return vec2(a, a); }
  return ${sp(`t.g`)} ? vec2(${ep(176/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${ep(tp)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,dp=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAlbedo;  // a = occluder opacity
uniform sampler2D u_gAux;     // r = z byte
uniform sampler2D u_mapOcc;   // world px: g = the scene's own solid
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2 u_toLight;
out vec4 o_color;
${cp}
float solidAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z >= 0) { if (q.x < 0 || q.y < 0 || q.x > hi.x || q.y > hi.y) return 0.0; }
  else q = clamp(q, ivec2(0), hi);
  float z = texelFetch(u_gAux, q, 0).r, a = texelFetch(u_gAlbedo, q, 0).a;
  if (!(${e} && a >= 0.5) || noCast(q)) return 0.0;
  if (u_mapRect.z >= 0 && texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).g > 0.5) return 0.0;
  return a;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_gAux, 0) - 1;
  float own = solidAt(ip, hi), m = own;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${ep(tp)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,fp=(e,t,n,r)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${e}
#define NEAR ${e>=12?8:4}
uniform sampler2D u_gAux;     // r = z byte, g = emissive, ba = normal
uniform sampler2D u_occ;      // the FRAME's play-plane solids, dilated (r = within ${r} px toward the light, g = here)
uniform sampler2D u_map;      // WORLD px, the scene's play layer: r = z byte, g = occluder opacity
uniform sampler2D u_mapOcc;   // WORLD px, the scene's solids dilated like u_occ (g under 0.5: 0, or the mark of a slot in a form caster)
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2  u_camera;       // integer world px of buffer pixel (1,1)
uniform vec2  u_toLight;      // unit vector receiver -> light (screen space, y down)
uniform vec4  u_shadow;       // x shadowLength, y bias, z slack, w softness
uniform vec4  u_range;        // x maxDist, y casterMin, z fadeZ0, w fadeZ1
uniform float u_strength;     // shadow strength
uniform float u_clampZ;       // casters nearer than this cast as if they were at this depth
uniform vec4  u_cookie;       // x 1/scale, y contrast, z threshold, w edge softness
uniform vec4  u_drift;        // xy = drift of octave A, zw = drift of octave B (noise units)
uniform vec4  u_cast;         // x march px (0 = off), y floor, z spread (tan), w cookie strength on far layers
uniform vec2  u_soak;         // px of own body above a solid receiver: x = still lit, y = still half tone
uniform vec3  u_castFar;      // x umbra floor far from the caster, y / z = caster distances (px) of the two steps toward it
uniform float u_castTop;      // px marched from the lit top of a slab (<= u_cast.x)
uniform vec2  u_form;         // x = px a form caster (occ OCC_CAST) throws its shadow, y = 1: every solid is one (cast.self false)
uniform float u_formRun;      // px of shadow a form caster throws per px of its own body along the light (0 = no such limit)
uniform float u_actor;        // px a mover (a frame px that is not the play layer's own) throws its shadow (1e4 = no cap)
uniform vec4  u_cloud;        // x = 1: the cookie is CLOUD SHADOW, y = aspect on the play plane, z = on the planes behind, w = half-tone band (noise units)
out vec4 o_color;

${cp}

float parallaxOf(float z) { return PARALLAX_OF(z); }
${la}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${ep(.596078431372549)} && v < ${ep(tp)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${sp(`v`)}; }

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}
float cellF1(vec2 p) {            // distance to the nearest feature point, in cell units
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = i + ivec2(x, y);
    vec2 o = vec2(float(x), float(y)) + vec2(h21(c), h21(c + ivec2(7919, 104729))) - u;
    d = min(d, dot(o, o));
  }
  return sqrt(d);
}

float cookie(vec2 cp) {
  vec2 q = cp * u_cookie.x;
  // domain warp → irregular patches; cell flecks break their rims into leaf-gap dapples
  vec2 wv = vec2(vnoise(q * 1.9 + u_drift.zw + 13.1), vnoise(q * 1.9 - u_drift.zw + 71.9)) - 0.5;
  float n = 0.58 * vnoise(q + wv * 0.9 + u_drift.xy) + 0.28 * vnoise(q * 2.3 - wv * 0.7 + u_drift.zw)
          + 0.14 * vnoise(q * 5.3 + u_drift.xy * 2.1);
  float cell = cellF1(q * 6.5 + wv * 2.5 + u_drift.zw * 2.3);
  float m = n + (0.38 - cell) * 0.20;
  float c = smoothstep(u_cookie.z - u_cookie.w, u_cookie.z + u_cookie.w, m);
  return 1.0 - u_cookie.y * (1.0 - c);
}

// CLOUD SHADOW at the layer position lp of a px (see the header): large masses in two flat levels, translated by
// whole px. behind: a plane behind the play plane shows the field at its own scale and speed (× its parallax).
float cloudCookie(vec2 lp, vec2 par, bool behind, int c) {
  float pk = behind ? clamp(par.x, 0.2, 1.0) : 1.0;
  vec2 p = lp - floor(u_drift.xy * pk);
  vec2 q = vec2(p.x, p.y * (behind ? u_cloud.z : u_cloud.y)) * (u_cookie.x / pk) + float(c) * vec2(7.31, 3.17);
  float n = 0.60 * vnoise(q) + 0.27 * vnoise(q * 2.07 + 17.3) + 0.13 * vnoise(q * 4.3 + 41.7);
  float lv = n >= u_cookie.z + u_cloud.w ? 1.0 : n >= u_cookie.z - u_cloud.w ? 0.5 : 0.0;
  return 1.0 - u_cookie.y * (1.0 - lv);
}

// One caster of the depth-offset shadow: depth zo at t px toward the light → 0..1 (far-end ramp included).
float occl(float zo, float z, float t, bool solid) {
  float gap = z - max(zo, u_clampZ);                       // front decoration casts like an actor would
  if (zo < u_range.y || gap <= u_shadow.y) return 0.0;     // framing fg / empty / not nearer
  // dressing that sits ON a slab (tufts, lips at FRONT depth) shades the slab's hidden top, not its face
  if (solid && zo < u_clampZ - 0.002) return 0.0;
  float reach = gap * u_shadow.x;                          // this occluder's shadow length
  // far-end ramp: at least 4 px wide when soft, so the half-tone band below is ≥ 2 px
  float w = u_shadow.w > 0.0 ? max(4.0, u_shadow.w * (2.0 + 0.6 * reach)) : 1.0e-3;
  return clamp((reach + u_shadow.z - t) / w, 0.0, 1.0);
}

// Depth-offset shadow, 0 = lit … 1 = shadowed, resolved to {0, 0.5, 1} (no dither).
float shadowTerm(ivec2 ip, float z, ivec2 size, bool solid) {
  float len = u_shadow.x;
  float maxT = min((z - u_range.y) * len + u_shadow.z, u_range.x);
  if (maxT < 1.0) return 0.0;
  bool hasMap = u_mapRect.z >= 0;
  float sh = 0.0;
  for (int i = 0; i < STEPS; i++) {
    // every pixel of the first NEAR px, then spreading out to maxT
    float k = float(i - NEAR + 1) / float(STEPS - NEAR);
    float t = i < NEAR ? float(i + 1) : float(NEAR) + (maxT - float(NEAR)) * k * sqrt(k);
    if (t > maxT) break;
    ivec2 q = ip + ivec2(floor(u_toLight * t + 0.5));
    if (hasMap) {
      // the scene's own casters, at the tap's world position (the same at every camera) …
      float zm = texelFetch(u_map, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
      sh = max(sh, occl(zm, z, t, solid));
      // … and whatever the frame drew there (actors, moving props); nothing outside the buffer. A px that is not the
      // play layer's own is a MOVER: it shades no farther than u_actor px
      if (q.x >= 0 && q.y >= 0 && q.x < size.x && q.y < size.y) {
        float zf = texelFetch(u_gAux, q, 0).r;
        if ((t <= u_actor || abs(zf - zm) < 0.002) && !noCast(q)) sh = max(sh, occl(zf, z, t, solid));
      }
    } else { q = clamp(q, ivec2(0), size - 1); if (!noCast(q)) sh = max(sh, occl(texelFetch(u_gAux, q, 0).r, z, t, solid)); }   // z byte / 255 = z; 0 = empty
  }
  return sh < 0.25 ? 0.0 : sh < 0.75 ? 0.5 : 1.0;
}

// Play-plane solids at buffer px q: x = any solid within ${r} px toward the light, y = solid here. The scene's
// own from the world mask (exists outside the view too), the frame's from u_occ (inside the buffer only).
vec2 occAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).rg;
  vec2 o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).rg;
  if (q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).rg);
  return o;
}
// The same for a CASTER d px from its receiver: with a caster map the frame's own solids (u_occ: the movers) count
// only within u_actor px.
float casterAt(ivec2 q, ivec2 hi, float d) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).r;
  float o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
  if (d <= u_actor && q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).r);
  return o;
}

// The exact px from a march sample to the caster its dilated value saw (0 … ${r-1}; a solid, or a slot of a form
// caster): the march steps ${r} px at a time, so without it the distance to a caster would depend on where in a
// stride the receiver sits.
float aheadTo(ivec2 q, ivec2 hi) {
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${sp(`v`)}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light ×
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to 16 px, in 16 even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${ep(.7215686274509804)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${ep(16)}));
  bool along = true;
  for (int j = 1; j <= 16; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(q + ivec2(floor(u_toLight * (a + r) + 0.5)), hi).y)) { along = false; break; }
  }
  if (along) return true;
  // AN UPRIGHT. The ray came in at the body's FOOT (no body 2 px under the face): what stands for the caster's height
  // is the body straight above the foot, whatever the light's side angle. A pole 2 px thick under a side key has
  // 2 px of body along the light and its whole height above its foot.
  ivec2 face = q + ivec2(floor(u_toLight * a + 0.5));
  if (isBody(occAt(face + ivec2(0, 1), hi).y) && isBody(occAt(face + ivec2(0, 2), hi).y)) return false;
  for (int j = 1; j <= 16; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(face - ivec2(0, int(r)), hi).y)) return false;
  }
  return true;
}

// Play-plane cast shadow → sun visibility in {floor, half tone, 1}. here = the solid under this px (its opacity; 0 =
// none; the slot mark on a px painted over a form caster): on a FORM CASTER — its own face, a mark on it, or an
// actor standing in front of it — the march first leaves that body.
float castTerm(ivec2 ip, ivec2 size, bool solid, float here) {
  ivec2 hi = size - 1;
  float fl = u_cast.y, half_ = 0.5 * (1.0 + fl);
  float lvl = 1.0, start = 1.0, spread = u_cast.z, reach = u_cast.x, base = 0.0;
  bool form = isBody(here);
  if (form) {
    if (solid) spread = 0.0;                               // (its own face: one ray, like a slab's)
  } else if (solid) {
    // the face of a slab: how much of its own body lies between this pixel and the light?
    float run = float(${Math.max(r,8)} + 1);                 // (soak is whole px at any frame size: at least 8 px looked at)
    for (int k = 1; k <= ${Math.max(r,8)}; k++) {
      if (occAt(ip + ivec2(floor(u_toLight * float(k) + 0.5)), hi).y < 0.5) { run = float(k); break; }
    }
    if (run > u_soak.y + 0.5) return fl;
    lvl = run <= u_soak.x + 0.5 ? 1.0 : half_;
    start = run; spread = 0.0;
    if (lvl > 0.99) reach = min(reach, u_castTop);
  }
  vec2 p0 = vec2(ip) + 0.5, perp = vec2(-u_toLight.y, u_toLight.x);
  float ta = 1.0e4, tb = 1.0e4;                            // px to the first caster on each ray
  bool own = form;                                         // still inside the form caster this px belongs to
  for (int i = 0; i < 24; i++) {
    float t = start + float(i * ${r});
    vec2 c = p0 + u_toLight * t;
    if (own) {
      if (isBody(occAt(ivec2(floor(c)), hi).y)) continue;  // its own body (a mark painted on it too): not its shadow
      own = false; base = t - 1.0;                         // left it here: the cast distance counts from this point
      // … at the exact px, not the sample: a form caster's reach is a hard length, and measured from a sample it
      // would end one stride sooner or later from column to column (a comb along the shadow's far end)
      for (int k = 1; k < ${r}; k++) {
        float tk = t - float(k);
        if (tk < start || isBody(occAt(ivec2(floor(p0 + u_toLight * tk)), hi).y)) break;
        base = tk - 1.0;
      }
    }
    if (t - base > reach) break;
    // the fan's half width at this distance (the caster a sample sees lies up to a stride on: half a stride is
    // added). While it is under half a px at the sample itself the two rays are ONE: a penumbra narrower than a px
    // cannot be drawn, and two rays a fraction of a px apart land in different px on every second column, which
    // rings a short shadow with a flat half-tone px. So a shadow is crisp near its caster and soft from where the
    // band is a whole px wide (0.5 / spread px from the receiver: 8 px at the default spread)
    bool fan = spread * (t - base) >= 0.5;
    vec2 lat = fan ? perp * (spread * (t - base + float(${r/2}))) : vec2(0.0);
    // (a form caster shades no farther than u_form.x px and than its own body allows, a mover no farther than
    // u_actor px: all counted from the RECEIVER, t, not from where the ray left the receiver's own body, or one thin
    // caster above a tall form caster would shade the whole column of it; past that the ray goes on to the next caster)
    if (ta > 9.0e3) { ivec2 q = ivec2(floor(c + lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) ta = t; }
${t>1?`    if (!fan) tb = ta;
    else {
      if (tb > 9.0e3) { ivec2 q = ivec2(floor(c - lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) tb = t; }
      // a form caster thinner than the fan stands BETWEEN the two rays (a pole, a rail): a ray down the middle finds
      // it, within the reach of a form caster only. One ray of three: its shadow goes on as a half tone, in one piece
      if (min(ta, tb) > 9.0e3 && t <= u_form.x + float(${r})) { ivec2 q = ivec2(floor(c)); float o = casterAt(q, hi, t); if (isForm(o) && formHit(q, hi, t)) ta = t; }
    }
    if (max(ta, tb) < 9.0e3) break;`:`    tb = ta;
    if (ta < 9.0e3) break;`}
  }
  float blk = (ta < 9.0e3 ? 1.0 : 0.0) + (tb < 9.0e3 ? 1.0 : 0.0);
  if (blk < 0.5) return lvl;
  // The umbra lightens with the distance to its caster, in flat steps: black-ish right under a
  // ledge, softer a storey below it — skylight wraps round what is far above. cast.floorFar = cast.floor: one floor.
  float th = (blk > 1.5 ? max(ta, tb) : min(ta, tb)) - (form ? base : start);
  float fd = th < u_castFar.y ? fl : th < u_castFar.z ? 0.5 * (fl + u_castFar.x) : u_castFar.x;
  return min(lvl, blk > 1.5 ? fd : 0.5 * (1.0 + fd));
}

void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(u_gAux, 0);
  float z = texelFetch(u_gAux, ip, 0).r;
  if (z < 0.002 || z > 0.985) { o_color = vec4(1.0); return; }    // empty or sky: fully lit

  float far = smoothstep(u_range.z, u_range.w, z);                  // 0 play plane … 1 background layers
  float strength = u_strength * (1.0 - far);
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${ep(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${ep(_f(n))}) < 0.5);
  }
  float sh = strength > 0.001 ? shadowTerm(ip, z, size, solid) * strength : 0.0;
  float lit = 1.0 - sh;
  if (castOn) lit = min(lit, castTerm(ip, size, solid, occAt(ip, size - 1).y));

  // cookie in the pixel's own layer space, displaced along the light by depth; off on the far layers
  float ckAmt = mix(1.0, u_cast.w, far);
  float ck = 1.0;
  if (u_cookie.y * ckAmt > 0.001) {
    if (u_cloud.x > 0.5) {
      // cloud shadow: at the px's own layer position (the layer's integer scroll), so it is rigid on every plane
      int c = scrollClass(floor(z * 255.0 + 0.5));
      ck = mix(1.0, cloudCookie(vec2(ip + u_clsScroll[c]), u_clsPar[c], z > Z_BEHIND, c), ckAmt);
    } else {
      vec2 lp = (gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z));
      vec2 cp = lp + u_toLight * (z - ${ep(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`,pp=e=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_albedo;   // the layer: a = occluder opacity
uniform sampler2D u_aux;      // r = z byte
uniform sampler2D u_map;      // the scene's own mask: r = z byte, g = occluder opacity
uniform ivec2 u_off;          // map texel of the layer's texel (0,0)
out vec4 o_color;
${cp}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), t = ip - u_off;
  float z = texelFetch(u_aux, t, 0).r, a = texelFetch(u_albedo, t, 0).a;
  if (!(${e} && a >= 0.5) || noCast(t)) discard;
  vec2 m = texelFetch(u_map, ip, 0).rg;
  if (m.g >= 0.5 && m.r < z) discard;
  o_color = vec4(z, a, 0.0, 1.0);
  gl_FragDepth = z;
}`,mp=Object.freeze({}),hp={tex:null,x:0,y:0},gp=[2.5,6],_p=[40,88],em=[.35,.94],tm=[1,.25],nm=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,rm=63.75,im=`
uniform sampler2D u_skyMap;
uniform vec4 u_skyCol;        // rgb = env.gi.sky x scale (linear radiance); a > 0.5: the map is in use
uniform ivec2 u_skyOff;       // buffer px -> map texel
// add the baked sky light to a pixel's fluence Fo and to its first moment M (luminance-weighted direction)
void addSky(inout vec3 Fo, inout vec2 M) {
  if (u_skyCol.a < 0.5) return;
  ivec2 q = clamp(ivec2(gl_FragCoord.xy) + u_skyOff, ivec2(0), textureSize(u_skyMap, 0) - 1);
  vec4 sm = texelFetch(u_skyMap, q, 0);
  vec3 S = u_skyCol.rgb * (sm.r * sm.r);
  Fo += S;
  M += (sm.gb * 255.0 - 128.0) * (luma(S) / 127.0);
}
`,am=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${im}
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 uv = (gl_FragCoord.xy + u_par) * 0.5 * u_c0Inv;
  vec4 c = textureLod(u_c0, uv, 0.0);
  vec2 d = vec2(0.0);
#ifdef DIR
  d = textureLod(u_c0dir, uv, 0.0).rg;
#endif
  if (u_skyCol.a > 0.5) {
    vec3 Fo = decOut(c.rgb);
    vec2 M = d * luma(Fo);
    addSky(Fo, M);
    c.rgb = encOut(Fo);
    d = M / (luma(Fo) + 1e-5);
    float l = length(d);
    if (l > 1.0) d /= l;
  }
  o_fluence = vec4(c.rgb, 1.0);
#ifdef DIR
  o_dir = vec4(d, 0.0, 1.0);
#endif
}
`,om=`
uniform sampler2D u_field;
uniform vec2 u_size;
uniform vec2 u_invSize;
bool probePos(ivec2 pi, float s, vec2 poff, float maxReloc, out vec2 X, out vec2 dd) {
  vec2 xn = (vec2(pi) + 0.5) * s + poff;
  ivec2 px = clamp(ivec2(floor(xn)), ivec2(0), ivec2(u_size) - 1);
  vec4 f = texelFetch(u_field, px, 0);
  X = vec2(px) + 0.5;
  dd = f.rg * DMAX;
  if (f.g > 0.0) return true;
  if (f.b + f.a == 0.0) return false;
  vec2 off = floor(f.ba * 255.0 + 0.5) - 128.0;
  if (dot(off, off) > maxReloc * maxReloc) return false;
  px += ivec2(off);
  X = vec2(px) + 0.5;
  dd = texelFetch(u_field, px, 0).rg * DMAX;
  return true;
}
`,sm=`
${om}
uniform float u_s;         // this cascade: probe spacing, lattice offset, relocation reach
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_NUi;       // probes per axis, upper cascade
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_visTest;
out vec4 o_link;

bool visible(vec2 a, vec2 b) {
  vec2 dv = b - a;
  float len = length(dv);
  if (len < 0.75) return true;
  vec2 dir = dv / len;
  float t = 0.0;
  for (int i = 0; i < 20; i++) {
    float d = textureLod(u_field, (a + dir * t) * u_invSize, 0.0).g * DMAX;
    if (d < 0.75) return false;
    t += max(d - 0.5, 1.0);
    if (t >= len) return true;
  }
  return false;
}

void main() {
  ivec2 pi = ivec2(gl_FragCoord.xy);
  vec2 X, dd;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) { o_link = vec4(0.0); return; }
  vec2 u = (X - u_poffU) / u_sU - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  ivec2 i0 = ivec2(fl);
  float w[4];
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = i0 + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    w[k] = 0.0;
    if (bw <= 0.0 || ip.x < 0 || ip.y < 0 || ip.x >= u_NUi.x || ip.y >= u_NUi.y) continue;
    vec2 P, d2;
    if (!probePos(ip, u_sU, u_poffU, u_maxRelocU, P, d2)) continue;
    if (u_visTest > 0.5 && !visible(X, P)) continue;
    w[k] = bw;
  }
  float r0 = w[0] + w[1];
  float r1 = w[2] + w[3];
  float tot = r0 + r1;
  o_link = vec4(r0 > 0.0 ? w[1] / r0 : 0.0, r1 > 0.0 ? w[3] / r1 : 0.0,
                tot > 0.0 ? r1 / tot : 0.0, tot > 0.0 ? 1.0 : 0.5);
}
`,cm=`
${om}
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_N;           // probes per axis
uniform ivec2 u_fcOff;       // texel offset of probe (0,0): cascade 0 sits in a padded texture
uniform int u_T;             // direction tiles per axis (2^c)
uniform float u_s;           // probe spacing (px)
uniform vec2 u_poff;         // lattice offset (world anchoring)
uniform float u_maxReloc;
uniform float u_t0;          // interval start
uniform float u_t1;          // interval end incl. overlap (1e9 on the top cascade)
uniform vec2 u_winA;         // (start, 1/width) of the fade-in ramp  (hand-over from cascade c-1)
uniform vec2 u_winB;         // (start, 1/width) of the fade-out ramp (hand-over to cascade c+1)
uniform float u_angStep;     // TAU / rays
uniform float u_minStep;
uniform float u_hit;         // 0.5 + minStep/4: a 1 px wall is then thicker than any step across it
uniform int u_maxSteps;
uniform vec3 u_sky;
uniform float u_skyBelow;
uniform float u_sigma;       // absorption per px (distance falloff)
uniform vec2 u_absorb;       // absorbing fraction of an emitter pixel: x = play plane, y = emit-only
#ifndef TOP
uniform sampler2D u_upper;
#ifdef UDIR
uniform sampler2D u_upperDir; // first angular moment per stored direction of the upper cascade
#endif
uniform sampler2D u_link;
uniform vec2 u_NU;           // probes per axis of the upper cascade
uniform int u_TU;            // its tiles per axis
uniform vec2 u_invTexU;
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_tB;          // nominal end of this interval = start of the upper one
uniform vec2 u_upShift;      // probe-index offset into the upper cascade's texture when that one was
                             // rendered on an earlier frame with another lattice base (cadence)
#endif
#ifdef EMIT
uniform vec2 u_emitFade;     // (start, 1/width) of the ramp over which this light ends, cells from the probe
#endif
layout(location = 0) out vec4 o_rad;
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

const int MEDIUM_STEPS = 64;
float g_taps;
vec2 g_P[4];                 // lattice positions of the 4 parent probes
float g_pw[4];               // their normalised merge weights (all 0: nobody above)

float ramp(float t, vec2 w) {
  float x = clamp((t - w.x) * w.y, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

// Share of the emissive medium at p that the parent cascade will deliver to this probe: each
// parent fades in with ITS distance to p, so the hand-over sums to exactly one.
float fadeOut(vec2 p) {
#if defined(TOP) || defined(BFIX)
  return 0.0;
#else
  float u = 0.0;
  for (int i = 0; i < 4; i++) u += g_pw[i] * ramp(distance(p, g_P[i]), u_winB);
  return u;
#endif
}

vec3 sky(vec2 dir) { return u_sky * mix(u_skyBelow, 1.0, clamp(0.5 - dir.y, 0.0, 1.0)); }

// March O + dir·[tStart, tMax]. Solids terminate the ray (surface radiance, T = 0); the emissive
// medium emits/absorbs with the interval windows; leaving the buffer returns the sky (T = 0).
// tBase = distance of O from the probe (windows and absorption are measured from the probe).
vec4 march(vec2 O, vec2 dir, float tStart, float tMax, float tBase) {
  vec2 tb = (mix(vec2(0.0), u_size, step(vec2(0.0), dir)) - O) / dir;
  float tExit = min(tb.x, tb.y);
  float tEnd = min(tMax, tExit);
  float t = tStart;
  vec3 LA = vec3(0.0), LB = vec3(0.0);
  float TA = 1.0, TB = 1.0;          // transmittance for everything behind (absorption only)
  float EA = 1.0, EB = 1.0;          // self-occlusion INSIDE the emitter the ray is crossing (its emission
                                     // saturates at its radiance); reset when the ray leaves it
  bool done = t >= tEnd;
  if (!done) {
    // u_maxSteps bounds the steps through EMPTY space (a ray that needs more is skimming a wall).
    // Steps inside an emitter are 1 px by construction and do not count: a ray may cross a
    // 30 px sign and go on (up to MEDIUM_STEPS such steps), instead of dying inside it.
    int budget = u_maxSteps;
    for (int i = 0; i < u_maxSteps + MEDIUM_STEPS; i++) {
      vec2 p = O + dir * t;
      vec2 d = textureLod(u_field, p * u_invSize, 0.0).rg * DMAX;
      g_taps += 1.0;
      if (d.y < u_hit) {
#ifdef EMIT
        return vec4(LA, 0.0);
#endif
        vec4 s = textureLod(u_surf, (p + dir * 0.75) * u_invSize, 0.0);
        g_taps += 1.0;
        return vec4(LA + dec(s.rgb / max(s.a, 0.25)) * (TA * exp(-u_sigma * (t + tBase))), 0.0);
      }
      float st = max(min(d.x - 1.0, d.y - 0.5), u_minStep);
      bool inside = false;
      if (d.x < 2.0) {
        st = min(st, 1.0);
        if (d.x < 1.25) {
          vec4 v = textureLod(u_vol, p * u_invSize, 0.0);
          g_taps += 1.0;
#ifdef EMIT
          inside = true;
          float te = t + tBase;
          float we = ramp(te, u_winA) * (1.0 - ramp(te, u_emitFade)) * exp(-u_sigma * te) * min(st, tEnd - t);
          LA += v.rgb * we;
          LB += v.rgb * (we * (1.0 - fadeOut(p)));
#else
          float va = abs(v.a);
          if (va > 0.001) {
            inside = true;
            // An emitter pixel EMITS like a surface of opacity va (a ray through one emitter
            // saturates at its radiance) but ABSORBS light from behind — other emitters
            // included — only with the fraction u_absorb.x (play plane) / u_absorb.y (emit-only
            // background emitters, v.a < 0).
            float tt = t + tBase;
            vec3 S = dec(v.rgb) * (exp(-u_sigma * tt) / va);
            float a = min(va * min(st, tEnd - t), 1.0);    // the last step is clipped to the interval
            float f = v.a > 0.0 ? u_absorb.x : u_absorb.y;
            float wA = ramp(tt, u_winA);
            float aA = a * wA;
            float aB = aA * (1.0 - fadeOut(p));
            float kA = 1.0 - aA * f, kB = 1.0 - aB * f;
            LA += S * (TA * EA * aA); TA *= kA; EA *= (1.0 - aA) / max(kA, 1e-4);
            LB += S * (TB * EB * aB); TB *= kB; EB *= (1.0 - aB) / max(kB, 1e-4);
            if (TB < 0.01) return vec4(LB, 0.0);
          }
#endif
        }
      }
      t += st;
      if (t >= tEnd) { done = true; break; }
      if (!inside) {
        EA = 1.0; EB = 1.0;
        if (--budget <= 0) break;
      }
    }
    if (!done) return vec4(LA, 0.0);        // out of steps (skimming a wall): treat as blocked
  }
  if (tExit <= tMax) return vec4(LA + sky(dir) * TA, 0.0);
  return vec4(LB, TB);
}

void main() {
  ivec2 fc = ivec2(gl_FragCoord.xy) - u_fcOff;
  ivec2 tile = fc / u_N;
  ivec2 pi = fc - tile * u_N;
  int bin = tile.y * u_T + tile.x;
  vec2 X, dd;
  g_taps = 1.0;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) {
#ifdef C0
    o_rad = vec4(0.0);
#else
    o_rad = vec4(0.0, 0.0, 0.0, encTaps(g_taps));
#endif
#ifdef DIR
    o_dir = vec4(0.0, 0.0, g_taps, 0.0);
#endif
    return;
  }
  float safe = min(dd.x - 1.0, dd.y - 0.5);    // radius around the probe known to be empty

#ifndef TOP
  vec4 lk = texelFetch(u_link, pi, 0);
  g_taps += 1.0;
  bool hasUp = lk.a > 0.75;
  vec2 ui = floor((X - u_poffU) / u_sU - 0.5);
  float hu = hasUp ? 1.0 : 0.0;
  g_pw[0] = hu * (1.0 - lk.b) * (1.0 - lk.r); g_pw[1] = hu * (1.0 - lk.b) * lk.r;
  g_pw[2] = hu * lk.b * (1.0 - lk.g);         g_pw[3] = hu * lk.b * lk.g;
  for (int k = 0; k < 4; k++) g_P[k] = (ui + vec2(float(k & 1), float(k >> 1)) + 0.5) * u_sU + u_poffU;
#ifdef BFIX
  for (int k = 0; k < 4; k++) {
    if (g_pw[k] > 0.0) {
      vec2 d2;
      probePos(ivec2(ui) + ivec2(k & 1, k >> 1), u_sU, u_poffU, u_maxRelocU, g_P[k], d2);
      g_taps += 1.0;
    }
  }
#else
  vec2 tapA = clamp(ui + vec2(lk.r, 0.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
  vec2 tapB = clamp(ui + vec2(lk.g, 1.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
#endif
#endif

  vec3 sum = vec3(0.0);
  vec2 dsum = vec2(0.0);
  for (int k = 0; k < 4; k++) {
    int r = bin * 4 + k;
    float ang = (float(r) + 0.5) * u_angStep;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec3 rad;
    vec2 mom;                                   // luminance-weighted direction of this ray's light
#ifdef TOP
    rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
    mom = dir * luma(rad);
#else
    vec2 org = vec2(float(r % u_TU), float(r / u_TU)) * u_NU;
#ifdef BFIX
    if (hasUp) {
      rad = vec3(0.0);
      mom = vec2(0.0);
      vec2 a = X + dir * u_t0;
      for (int j = 0; j < 4; j++) {
        if (g_pw[j] <= 0.0) continue;
        vec2 seg = g_P[j] + dir * u_tB - a;
        float len = max(length(seg), 1e-3);
        vec4 m = march(a, seg / len, max(0.0, safe - u_t0), len, u_t0);
        vec2 mm = dir * luma(m.rgb);
        if (m.a > 0.0) {
          vec2 tuv = (org + clamp(ui + vec2(float(j & 1), float(j >> 1)) + u_upShift, vec2(0.0), u_NU - 1.0) + 0.5) * u_invTexU;
          vec3 up = m.a * dec(textureLod(u_upper, tuv, 0.0).rgb);
          g_taps += 1.0;
#ifdef UDIR
          mm += m.a * textureLod(u_upperDir, tuv, 0.0).rg;
          g_taps += 1.0;
#else
          mm += dir * luma(up);
#endif
          m.rgb += up;
        }
        rad += m.rgb * g_pw[j];
        mom += mm * g_pw[j];
      }
    } else {
      rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
      mom = dir * luma(rad);
    }
#else
    vec4 m = march(X, dir, max(u_t0, safe), u_t1, 0.0);
    mom = dir * luma(m.rgb);
    if (m.a > 0.0 && hasUp) {
      vec3 up = m.a * dec(mix(textureLod(u_upper, (org + tapA) * u_invTexU, 0.0).rgb,
                              textureLod(u_upper, (org + tapB) * u_invTexU, 0.0).rgb, lk.b));
      g_taps += 2.0;
#ifdef UDIR
      mom += m.a * mix(textureLod(u_upperDir, (org + tapA) * u_invTexU, 0.0).rg,
                       textureLod(u_upperDir, (org + tapB) * u_invTexU, 0.0).rg, lk.b);
      g_taps += 2.0;
#else
      mom += dir * luma(up);
#endif
      m.rgb += up;
    }
    rad = m.rgb;
#endif
#endif
    sum += rad;
    dsum += mom;
  }
#ifdef C0
  o_rad = vec4(enc(sum * 0.25), 1.0);          // a = valid probe (mip chain → fill of solid pixels)
#else
  o_rad = vec4(enc(sum * 0.25), encTaps(g_taps));
#endif
#ifdef DIR
  o_dir = vec4(dsum * 0.25, g_taps, 1.0);
#endif
}
`,lm=`
${om}
uniform sampler2D u_c0;      // LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;   // LINEAR_MIPMAP_LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform float u_solidDepth;
uniform float u_s;
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_N;
uniform ivec2 u_c0Off;       // texel of probe (0,0) in the padded cascade-0 texture (keeps its
uniform vec2 u_c0Inv;        // mip chain aligned to the world: no crawl in the fill when panning)
uniform vec2 u_guard;        // output (buffer) px -> scene px
${im}
layout(location = 0) out vec4 o_fluence;

void fetchProbe(vec2 pos, out vec3 F, out vec2 V) {
#ifdef HALF
  vec2 u = (pos - u_poff) / u_s - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  vec3 accF = vec3(0.0); vec2 accV = vec2(0.0); float wsum = 0.0;
  vec3 anyF = vec3(0.0); vec2 anyV = vec2(0.0); float anyW = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = ivec2(fl) + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (ip.x < 0 || ip.y < 0 || ip.x >= u_N.x || ip.y >= u_N.y) continue;
    vec2 P, dd;
    if (!probePos(ip, u_s, u_poff, u_maxReloc, P, dd)) continue;
    vec3 c = dec(texelFetch(u_c0, ip + u_c0Off, 0).rgb);
    vec2 v = vec2(0.0);
#ifdef DIR
    v = texelFetch(u_c0dir, ip + u_c0Off, 0).rg;
#endif
    float aw = bw + 1e-4;
    anyF += c * aw; anyV += v * aw; anyW += aw;
    if (textureLod(u_field, mix(pos, P, 0.333) * u_invSize, 0.0).g * DMAX < 0.75) continue;   // wall between
    if (textureLod(u_field, mix(pos, P, 0.667) * u_invSize, 0.0).g * DMAX < 0.75) continue;
    accF += c * bw; accV += v * bw; wsum += bw;
  }
  if (wsum > 1e-4) { F = accF / wsum; V = accV / wsum; }
  else if (anyW > 0.0) { F = anyF / anyW; V = anyV / anyW; }
  else { F = vec3(0.0); V = vec2(0.0); }
#else
  ivec2 ip = ivec2(pos - u_guard) + u_c0Off;
  F = dec(texelFetch(u_c0, ip, 0).rgb);
  V = vec2(0.0);
#ifdef DIR
  V = texelFetch(u_c0dir, ip, 0).rg;
#endif
#endif
}

void main() {
  vec2 fc = gl_FragCoord.xy + u_guard;                               // scene px
  ivec2 px = ivec2(fc);
  vec4 f = texelFetch(u_field, px, 0);
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  float att = 1.0;
  if (f.g > 0.0) {
    fetchProbe(fc, F, V);
  } else if (f.b + f.a > 0.0) {
    float depth = length(floor(f.ba * 255.0 + 0.5) - 128.0);        // px to the nearest free pixel
    att = exp(-max(depth - 1.0, 0.0) / u_solidDepth);
    if (att > 0.003) {
      vec2 uv = ((fc - u_poff) / u_s + vec2(u_c0Off)) * u_c0Inv;   // this pixel in cascade-0 texture space
      // lod = log2(3·depth): the coarser of the two blended levels then always reaches a free
      // pixel. Capped at 32 px blocks: that is how far the mip chain is aligned to the world.
      float cap = 5.0 - log2(u_s);
      float lod = log2(3.0 * depth / u_s);
      vec4 c = textureLod(u_c0, uv, min(lod, cap));
      if (c.a > 1e-4) {
        F = dec(c.rgb / c.a);
#ifdef DIR
        V = textureLod(u_c0dir, uv, min(lod, cap)).rg / c.a;
#endif
        if (lod > cap) att *= min(c.a * 8.0, 1.0);  // deeper than the cap: fade out with coverage
      }
    }
  }
  // what the cascades found (attenuated inside solids) plus the scene's baked sky light; the direction is the
  // luminance-weighted mean of both (without the map this is V / luma(F))
  vec3 Fo = F * att;
  vec2 M = V * att;
  addSky(Fo, M);
  o_fluence = vec4(encOut(Fo), 1.0);
#ifdef DIR
  M /= luma(Fo) + 1e-5 * max(att, 1e-3);
  float l = length(M);
  o_dir = vec4(l > 1.0 ? M / l : M, 0.0, 1.0);
#endif
}
`,um=`
uniform sampler2D u_c0;        // the scene's fluence (this size)
uniform sampler2D u_c0dir;
uniform sampler2D u_emit;      // the light of effects (cells, LINEAR)
uniform sampler2D u_emitDir;
uniform vec2 u_emitOff;        // px -> cells: (px + off) / 2
uniform vec2 u_emitInv;
layout(location = 0) out vec4 o_fluence;
layout(location = 1) out vec4 o_dir;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 F = texelFetch(u_c0, p, 0).rgb;
  vec2 D = texelFetch(u_c0dir, p, 0).rg;
  vec2 uv = (gl_FragCoord.xy + u_emitOff) * 0.5 * u_emitInv;
#ifdef POOL
  vec3 E = textureLod(u_emit, uv, 1.0).rgb * 0.127 + textureLod(u_emit, uv, 2.0).rgb * 0.25
         + textureLod(u_emit, uv, 3.0).rgb * 0.51 + textureLod(u_emit, uv, 4.0).rgb + textureLod(u_emit, uv, 5.0).rgb * 2.0;
  vec2 M = vec2(0.0);
#else
  vec3 E = textureLod(u_emit, uv, 0.0).rgb;
  vec2 M = textureLod(u_emitDir, uv, 0.0).rg * luma(E);
#endif
  float own = luma(F), add = luma(E);
  if (!(add > 0.0)) { o_fluence = vec4(F, 1.0); o_dir = vec4(D, 0.0, 1.0); return; }   // out of reach: the scene's bytes
  o_fluence = vec4(F + E, own / (own + add));
  o_dir = vec4((D * own + M) / (own + add), 0.0, 1.0);
}
`,dm={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14,u_emitDir:15},fm={high:{s0:1,L0:1,n:5,wide:!1,fix:`bilinear`,overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:`bilinear`,overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},pm=[1,32,16,8,4,2,1],mm=[1,16,8,4,2,1],hm=[1,8,4,2,1],gm=Object.freeze({}),_m=/* @__PURE__ */ new Float32Array(4),eh=(e,t)=>(e%t+t)%t,th={n:4,per:[1,1,1,1],ph:[0,0,0,0],perMove:null,moveAt:0,reach:15,maxSteps:[6,10,24,72],minStep:[1,1,1,1],fade:.3};function nh(){let e=/* @__PURE__ */ new Float32Array(3072),t=new Uint32Array(e.buffer),n=(/* @__PURE__ */ new Float32Array(256)).map((e,t)=>G(t)[2]),r=/* @__PURE__ */ new Float64Array(7),i=/* @__PURE__ */ new Float64Array(4),a=/* @__PURE__ */ new Float64Array(1),o=/* @__PURE__ */ new Float32Array(512),s=(/* @__PURE__ */ new Float32Array(512)).fill(1),c=new Uint32Array(s.buffer),l=/* @__PURE__ */ new Float32Array,u=l,d=!1,f=/* @__PURE__ */ new Int16Array,p=0,m=0,h=0,g=0,_=!1,v={data:e,scale:s,n:0,power:0,sig:0,lost:0,asked:!1,begin(e,t,n,r){v.n=0,v.lost=0,v.asked=!1,a[0]=0,_=!1,i[0]=e-48,i[1]=t-48,i[2]=e+n+48,i[3]=t+r+48},add(e,t,i,a,o=1){v.asked=!0,r[0]=e,r[1]=t,r[2]=o,r[6]=a,typeof i==`number`?(r[3]=n[i>>16&255],r[4]=n[i>>8&255],r[5]=n[i&255]):(r[3]=i[0],r[4]=i[1],r[5]=i[2]),b()},addPoints(e,t,i=1){v.asked=!0;for(let a=0,o=0;a<t;a++,o+=6){let t=e[o+3];r[0]=e[o],r[1]=e[o+1],r[2]=e[o+2],r[6]=e[o+4]*i,r[3]=n[t>>16&255],r[4]=n[t>>8&255],r[5]=n[t&255],b()}},finish(){let e=v.n*6;v.power=a[0],a[0]>48?y():d&&=(s.fill(1),!1);let n=Math.imul(0x811c9dc5^e,16777619);for(let r=0;r<e;r++)n=Math.imul(n^t[r],16777619);if(d)for(let e=0;e<v.n;e++)n=Math.imul(n^c[e],16777619);v.sig=n&0x3fffffff}};function y(){let t=Math.floor(i[0]/16)-4,n=Math.floor(i[1]/16)-4,r=Math.floor(i[2]/16)-t+6,a=Math.floor(i[3]/16)-n+6,c=r*a;l.length<c?(l=new Float32Array(c+2*(r+a)),u=new Float32Array(l.length)):l.fill(0);for(let i=0;i<2;i++){for(let a=0;a<v.n;a++){let c=e[a*6]/16-.5-t,u=e[a*6+1]/16-.5-n,d=Math.floor(c),f=Math.floor(u),p=c-d,m=u-f,h=f*r+d;if(i===0){let e=o[a];l[h]+=e*(1-p)*(1-m),l[h+1]+=e*p*(1-m),l[h+r]+=e*(1-p)*m,l[h+r+1]+=e*p*m}else{let e=(l[h]*(1-p)+l[h+1]*p)*(1-m)+(l[h+r]*(1-p)+l[h+r+1]*p)*m;s[a]=e>48?48/e:1}}if(i>0)break;for(let e=0;e<2;e++){let t=e===0?1:r,n=e===0?l:u,i=e===0?u:l;i.fill(0);for(let e=3*t;e<c-3*t;e++)i[e]=n[e-t]+n[e]+n[e+t]+.6*(n[e-2*t]+n[e+2*t])+.15*(n[e-3*t]+n[e+3*t])}}d=!0}function b(){let t=Math.round(r[0]*16)/16,n=Math.round(r[1]*16)/16,s=Math.round(Math.min(32,Math.max(1,r[2]))*16)/16,c=Math.round(r[6]*s*1024)/1024;if(!(c>.004&&t>i[0]&&n>i[1]&&t<i[2]&&n<i[3]))return;let l=v.n;if(l>=512){if(_||C(),(l=S(Math.floor(t/16)-h,Math.floor(n/16)-g)-1)<0){v.lost++;return}let i=l*6;o[l]+=c,e[i+2]=Math.max(e[i+2],s),e[i+3]+=r[3]*c,e[i+4]+=r[4]*c,e[i+5]+=r[5]*c}else{let i=l*6;o[l]=c,e[i]=t,e[i+1]=n,e[i+2]=s,e[i+3]=r[3]*c,e[i+4]=r[4]*c,e[i+5]=r[5]*c,v.n++}a[0]+=c}let x=(e,t)=>(Math.floor(t/16)-g)*p+Math.floor(e/16)-h;function S(e,t){let n=f[t*p+e];for(let r=Math.max(0,t-1);n===0&&r<=Math.min(m-1,t+1);r++)for(let t=Math.max(0,e-1);n===0&&t<=Math.min(p-1,e+1);t++)n=f[r*p+t];return n}function C(){_=!0,h=Math.floor(i[0]/16),g=Math.floor(i[1]/16),p=Math.floor(i[2]/16)-h+1,m=Math.floor(i[3]/16)-g+1,f.length<p*m?f=new Int16Array((p+1)*(m+1)):f.fill(0);for(let t=511;t>=0;t--)f[x(e[t*6],e[t*6+1])]=t+1}return v}const rh=r(`createGIPass`,`tiers quality:high|med|low cellPx marks`);function ih(e,t,n,r={}){rh(r);let i=Math.max(16,n.width|0),a=Math.max(16,n.height|0),o=!!t.floatTargets,s={...ei(e,t),filter:e.LINEAR},c={internalFormat:e.RGBA8UI,format:e.RGBA_INTEGER,type:e.UNSIGNED_BYTE},l=function(e){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
const float DMAX = ${rm.toFixed(2)};
const float TAU = 6.283185307179586;
${e?`
vec3 enc(vec3 v) { return v; }
vec3 dec(vec3 v) { return v; }
vec3 encOut(vec3 v) { return v; }
vec3 decOut(vec3 v) { return v; }
float encTaps(float n) { return n; }
const float ALPHA_MIN = 0.003;
`:`
vec3 enc(vec3 v) { return sqrt(clamp(v * (1.0 / ${64 .toFixed(1)}), 0.0, 1.0)); }
vec3 dec(vec3 v) { return v * v * ${64 .toFixed(1)}; }
vec3 encOut(vec3 v) { return sqrt(clamp(v * (1.0 / ${16 .toFixed(1)}), 0.0, 1.0)); }
vec3 decOut(vec3 v) { return v * v * ${16 .toFixed(1)}; }
float encTaps(float n) { return n / 255.0; }
const float ALPHA_MIN = 0.006;
`}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`}(o),u=o?`#define DIR
`:``,d=r.cellPx===2?2:1,f=r.marks===!0,p=d===2?`#define COV
`:``,m=0,h=i,g=a,_=1,v={};function y(t,n,r=``,i=`scene`,a=cr){let o=v[t];if(o)return o;(o=lr(e,a,l+r+n,`gi.`+t)).use();for(let t in dm)o.loc[t]!=null&&e.uniform1i(o.loc[t],dm[t]);return o.sizeInt=/uniform ivec2 u_size/.test(n),o.space=i,o.sizeEpoch=0,v[t]=o,o}function x(t){if(t.use(),t.sizeEpoch===_)return;t.sizeEpoch=_;let n=t.space===`buf`?i:h,r=t.space===`buf`?a:g;t.loc.u_size!=null&&(t.sizeInt?e.uniform2i(t.loc.u_size,n,r):e.uniform2f(t.loc.u_size,n,r)),t.loc.u_invSize!=null&&e.uniform2f(t.loc.u_invSize,1/n,1/r)}function S(t,n){e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n)}let C=/* @__PURE__ */ new Int32Array(4),w=/* @__PURE__ */ new Float32Array(4);function T(t){if(!f){_r(e);return}let n=Math.max(0,Math.floor(C[0]/t)-1),r=Math.max(0,Math.floor(C[1]/t)-1);e.enable(e.SCISSOR_TEST),e.scissor(n,r,Math.ceil(C[2]/t)+2-n,Math.ceil(C[3]/t)+2-r),_r(e),e.disable(e.SCISSOR_TEST)}function E(t,n){w[0]=Math.max(0,Math.floor(C[0]/n.s)-1),w[1]=Math.max(0,Math.floor(C[1]/n.s)-1),w[2]=Math.min(n.nx,Math.ceil(C[2]/n.s)+2),w[3]=Math.min(n.ny,Math.ceil(C[3]/n.s)+2),e.uniform4fv(t.loc.u_rect,w),e.bindVertexArray(null),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n.T*n.T)}let D={internalFormat:e.RG16F,format:e.RG,type:e.HALF_FLOAT,filter:e.LINEAR},O=gr(e,{width:i,height:a,attachments:o?[s,D]:[s]}),k=mr(e,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),A=Math.ceil(i/2)+1,j=Math.ceil(a/2)+1,M=null,N=null,P=null,F=y(`prep`,`
uniform sampler2D u_scene;     // rgb = linear emitted radiance, a = occluder opacity (< 0: emit-only background emitter)
uniform sampler2D u_albedo;    // gAlbedo (sRGB) for the bounce, or a 1x1 grey
uniform sampler2D u_prev;      // last frame's output fluence (buffer size)
uniform ivec2 u_size;          // scene size (buffer + 2 · guard)
uniform ivec2 u_prevShift;     // integer camera delta since last frame - guard
uniform ivec2 u_prevSize;      // size of u_prev
uniform ivec2 u_albOff;        // scene px -> u_albedo texel
uniform float u_bounce;        // env.gi.bounce (1 = physically plausible), 0 = off
uniform float u_sceneScale;
uniform float u_emitMin;       // emission below this (max channel) is ignored
uniform float u_opq;           // 1 / radiance at which an emitter pixel becomes opaque
uniform float u_edgeFade;      // 1 / width (px) of the band along the scene edge in which emission fades in (0 = off)
layout(location = 0) out vec4 o_surf;
layout(location = 1) out vec4 o_vol;

// premultiplied emission + emission opacity of one non-solid pixel; z = 1 when it is an
// emit-only (background) emitter
// Emission fades in over the outermost px of the scene (the far side of the guard band): an emitter that scrolls
// into the scene then raises the far light over several frames of camera travel instead of in one.
float edgeGain(ivec2 q) {
  if (u_edgeFade <= 0.0) return 1.0;
  vec2 d = min(vec2(q) + 0.5, vec2(u_size - q) - 0.5);
  return clamp(min(d.x, d.y) * u_edgeFade, 0.0, 1.0);
}

vec4 medium(vec4 s, ivec2 q, out float bg) {
  vec3 e = max(s.rgb, 0.0) * (u_sceneScale * edgeGain(q));
  float l = max(e.r, max(e.g, e.b));
  float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
#ifdef COV
  // half-resolution scene (HALF_DOWN): rgb = the radiance of the emitting part of the 2x2 block, |a| = 0.05 +
  // 0.4 x the share of the block it covers, sign = emit-only. Opacity x coverage is the block's mean medium.
  a *= clamp((abs(s.a) - 0.05) * 2.5, 0.0, 1.0);
  a = 1.0 - (1.0 - a) * (1.0 - a);          // a ray crosses 2 px of it per cell
  bg = s.a < -0.01 ? a : 0.0;
#else
  bg = s.a < -0.25 ? a : 0.0;
#endif
  return vec4(e * a, a);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(u_scene, p, 0);
  if (c.a >= 0.5) {
    vec3 e = max(c.rgb, 0.0) * (u_sceneScale * edgeGain(p));
    if (u_bounce > 0.0) {
      ivec2 q = p + u_prevShift;
      if (q.x >= 0 && q.y >= 0 && q.x < u_prevSize.x && q.y < u_prevSize.y) {
        vec3 alb = texelFetch(u_albedo, clamp(p + u_albOff, ivec2(0), textureSize(u_albedo, 0) - 1), 0).rgb;
        alb = alb * alb * (0.305 + 0.695 * alb);          // cheap sRGB → linear
        // Flatland Lambert: radiance = albedo · irradiance / 2, irradiance = 2 · (fluence that
        // arrives from the open side). The fluence next to a wall already contains the wall's
        // own radiance in half of its directions; solving that out gives the factor below and
        // keeps the feedback loop stable for any albedo ≤ 1.
        vec3 k = alb * u_bounce;
        e += 2.0 * k / (1.0 + k) * max(decOut(texelFetch(u_prev, q, 0).rgb) - 0.5 * e, 0.0);
      }
    }
    o_surf = vec4(enc(e), 1.0);
    o_vol = vec4(0.0);
    return;
  }
  // free pixel: normalised 3x3 binomial of the medium (solid neighbours neither give nor take)
  float bg;
  vec4 acc = medium(c, p, bg) * 4.0;
  float nb = bg * 4.0;           // emit-only share of the opacity
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      vec4 s = texelFetch(u_scene, q, 0);
      if (s.a < 0.5) { acc += w * medium(s, q, bg); nb += w * bg; n += w; }
    }
  }
  acc /= n;
  o_surf = vec4(0.0);
  // a pixel whose medium is purely emit-only is stored with a negative opacity
  o_vol = vec4(enc(acc.rgb), nb >= acc.a * n * 0.999 ? -acc.a : acc.a);
}
`,p),ee=y(`seed`,`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`),I=y(`jfa`,`
uniform usampler2D u_seeds;
uniform ivec2 u_fsize;     // size of the seed texture
uniform int u_step;
out uvec4 o_seed;
const int NONE = 1 << 20;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uint flag = texelFetch(u_seeds, p, 0).r & 0x80u;
  ivec2 bestA = ivec2(NONE);          // offsets from p
  ivec2 bestB = ivec2(NONE);
  int dA = 0x3FFFFFFF;
  int dB = 0x3FFFFFFF;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 o = ivec2(i, j) * u_step;
      ivec2 q = p + o;
      if (q.x < 0 || q.y < 0 || q.x >= u_fsize.x || q.y >= u_fsize.y) continue;
      uvec4 v = texelFetch(u_seeds, q, 0);
      ivec2 ca = ivec2(NONE);
      if ((v.r & 0x80u) != flag) ca = o;              // q itself is of the opposite solidity
      else if ((v.r & 0x7Fu) != 0u) ca = o + ivec2(int(v.r & 0x7Fu), int(v.g)) - 64;
      if (abs(ca.x) <= 63 && abs(ca.y) <= 63) {
        int d = ca.x * ca.x + ca.y * ca.y;
        if (d < dA) { dA = d; bestA = ca; }
      }
      if (v.b != 0u) {
        ivec2 cb = o + ivec2(int(v.b), int(v.a)) - 64;
        if (abs(cb.x) <= 63 && abs(cb.y) <= 63) {
          int d = cb.x * cb.x + cb.y * cb.y;
          if (d < dB) { dB = d; bestB = cb; }
        }
      }
    }
  }
  bool hasA = dA < 0x3FFFFFFF, hasB = dB < 0x3FFFFFFF;
  o_seed = uvec4(flag | (hasA ? uint(bestA.x + 64) : 0u), hasA ? uint(bestA.y + 64) : 0u,
                 hasB ? uint(bestB.x + 64) : 0u, hasB ? uint(bestB.y + 64) : 0u);
}
`),L=y(`dist`,`
uniform usampler2D u_seeds;
uniform float u_reach;     // distance the flood is guaranteed to have covered (unreached = this far)
out vec4 o_field;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uvec4 v = texelFetch(u_seeds, p, 0);
  bool hasA = (v.r & 0x7Fu) != 0u;
  vec2 a = vec2(float(v.r & 0x7Fu), float(v.g)) - 64.0;        // offset to the nearest pixel of the other solidity
  float dE = v.b == 0u ? u_reach : min(length(vec2(float(v.b), float(v.a)) - 64.0), u_reach);
  if ((v.r & 0x80u) != 0u) {
    vec2 off = hasA ? a : vec2(-128.0);
    o_field = vec4(dE / DMAX, 0.0, (off + 128.0) / 255.0);
  } else {
    float dS = hasA ? min(length(a), u_reach) : u_reach;
    o_field = vec4(dE / DMAX, dS / DMAX, 128.0 / 255.0, 128.0 / 255.0);
  }
}
`);function R(){return M||(M={prep:gr(e,{width:h,height:g,attachments:[s,s]}),vol2:null,jfa:[gr(e,{width:h,height:g,attachments:[c]}),gr(e,{width:h,height:g,attachments:[c]})],field:gr(e,{width:h,height:g,attachments:[{filter:e.LINEAR}]})},gn++,pn=``,ni.live.includes(`shared`)||ni.live.push(`shared`),M)}function z(){M&&(M.prep.dispose(),M.vol2&&M.vol2.dispose(),M.jfa[0].dispose(),M.jfa[1].dispose(),M.field.dispose(),M=null,pn=``)}let B={},te={},V={};function H(e){return V[e]||(V[e]=te[e]||{...fm[e],...r.tiers&&r.tiers[e]})}function U(e){return B[e]||W(e)}function W(t){let n=H(t),r=e=>n.sp&&n.sp[e]>0?n.sp[e]|0:n.s0*(1<<e),c=n.altFrom==null?99:Math.max(1,n.altFrom|0),l=String(n.fix),d=l===`bilinear`?0:/^bilinear:\d+$/.test(l)?+l.slice(9):99,p=/^bilinear<\d+$/.test(l)?+l.slice(9):0,m=e=>e>=d||e<p,h=e=>n.L0*(4**(e+1)-1)/3,g=e=>n.overlap*r(e+1),_=[];for(let t=0;t<n.n;t++){let l=r(t),u=1<<t,d=t===n.n-1,p=l===1?i:Math.ceil(i/l)+1,v=l===1?a:Math.ceil(a/l)+1,b=t<=1&&o,x=t===0&&o&&n.n>1,S=m(t)&&!d,C=t>0&&m(t-1),w=`casc`+(d?`T`:``)+(b?`D`:``)+(x?`U`:``)+(S?`B`:``);_.push({c:t,s:l,T:u,nx:p,ny:v,top:d,tw:p*u,th:v*u,shift:l===1?0:-.5,maxReloc:l===1?0:.75*l,t0:t===0?0:h(t-1),tB:h(t),t1:d?n.end||1e9:h(t)+g(t),bfix:S,winA:t===0||C?[-1e6,1]:[h(t-1),1/g(t-1)],winB:d||S?[1e9,1]:[h(t),1/g(t)],angStep:Math.PI*2/4**(t+1),rays:4**(t+1),minStep:n.minStep[Math.min(t,n.minStep.length-1)],maxSteps:n.maxSteps[Math.min(t,n.maxSteps.length-1)],prog:y(w+(t===0?`0`:``),cm,(d?`#define TOP
`:``)+(t===0?`#define C0
`:``)+(b?`#define DIR
`:``)+(x?`#define UDIR
`:``)+(S?`#define BFIX
`:``)+(f?`#define EMIT
`:``),`scene`,f?`#version 300 es
precision highp float;
precision highp int;
uniform ivec2 u_N;           // probes per axis (one tile)
uniform int u_T;             // tiles per axis
uniform vec4 u_rect;
void main() {
  ivec2 tile = ivec2(gl_InstanceID % u_T, gl_InstanceID / u_T);
  vec2 p = vec2(tile * u_N) + mix(u_rect.xy, u_rect.zw, vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)));
  gl_Position = vec4(p / vec2(u_N * u_T) * 2.0 - 1.0, 0.0, 1.0);
}
`:cr),pad:t===0?32/l:0,target:gr(e,{width:p*u+(t===0?32/l:0),height:v*u+(t===0?32/l:0),attachments:b?[s,t===0?s:D]:[s]}),link:d?null:gr(e,{width:p,height:v,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(n.per&&n.per[t])|0||(t>=c?2:1)),ph:n.ph&&n.ph[t]!=null?n.ph[t]|0:t&1,perM:n.perMove?Math.max(1,n.perMove[t]|0):0,phM:n.phMove&&n.phMove[t]!=null?n.phMove[t]|0:t&1,U:null})}for(let e=0;e<n.n;e++){let t=_[e],r=e+1<n.n?_[e+1]:null;t.U=new Float32Array([t.t0,t.t1,t.winA[0],t.winA[1],t.winB[0],t.winB[1],t.angStep,t.minStep,.5+.25*t.minStep,t.tB,r?1/r.tw:0,r?1/r.th:0,t.maxReloc,t.s])}for(let t of _[0].target.tex)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(32/_[0].s))),e.generateMipmap(e.TEXTURE_2D);let v=_[0].s!==1,b={name:t,def:n,casc:_,altFrom:c,moveAt:n.perMove?Math.max(0,+n.moveAt||0):0,jfa:n.reach===31?mm:n.reach===15?hm:pm,reach:n.reach===31?31.75:n.reach===15?15:rm,visTest:n.visTest==null||!!n.visTest,pLink:y(`link`,sm),pWide:n.wide?y(`volwide`,`
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_size;
out vec4 o_vol;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(u_surf, p, 0).a >= 0.5) { o_vol = vec4(0.0); return; }
  vec4 c = texelFetch(u_vol, p, 0);
  vec4 acc = vec4(dec(c.rgb), abs(c.a)) * 4.0;
  float ab = max(c.a, 0.0) * 4.0;      // absorbing share (a < 0 = emit-only)
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j) * 2;
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      if (texelFetch(u_surf, p + ivec2(i, j), 0).a >= 0.5) continue;
      if (texelFetch(u_surf, q, 0).a >= 0.5) continue;
      vec4 s = texelFetch(u_vol, q, 0);
      acc += w * vec4(dec(s.rgb), abs(s.a));
      ab += w * max(s.a, 0.0);
      n += w;
    }
  }
  acc /= n;
  o_vol = vec4(enc(acc.rgb), ab > 0.0 ? acc.a : -acc.a);
}
`):null,pFinal:y(`final`+(v?`H`:``),lm,u+(v?`#define HALF
`:``)),lastUsed:ln};return B[t]=b,ni.live.includes(t)||ni.live.push(t),b}function ne(e){let t=B[e];if(t){for(let e of t.casc)e.target.dispose(),e.link&&e.link.dispose();delete B[e],pn===e&&(pn=``)}}let G=null,K=0;function re(){if(G)return G;let n=gr(e,{width:A,height:j,attachments:[{...ei(e,t),filter:e.NEAREST},{}]}),r=ih(e,t,{width:A,height:j},{cellPx:2,quality:`high`,tiers:{high:H(`med`).sub||{}}});return y(`halfDown`,`
uniform sampler2D u_scene;
uniform sampler2D u_albedo;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (the 2 px cells are world-fixed)
uniform float u_sceneScale;
uniform float u_emitMin;
uniform float u_opq;
layout(location = 0) out vec4 o_scene;
layout(location = 1) out vec4 o_alb;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  ivec2 amax = textureSize(u_albedo, 0) - 1;
  vec3 es = vec3(0.0), as = vec3(0.0), af = vec3(0.0), ea = vec3(0.0);
  float ns = 0.0, nf = 0.0, sa = 0.0, sbg = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec4 s = texelFetch(u_scene, q, 0);
      vec3 al = texelFetch(u_albedo, min(q, amax), 0).rgb;
      vec3 e = max(s.rgb, 0.0);
      if (s.a >= 0.5) { es += e; as += al; ns += 1.0; continue; }
      af += al; nf += 1.0;
      float l = max(e.r, max(e.g, e.b)) * u_sceneScale;
      float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
      ea += e * a; sa += a;
      if (s.a < -0.25) sbg += a;
    }
  }
  if (ns > 0.0) {
    o_scene = vec4(es / ns, 1.0);
    o_alb = vec4(as / ns, 1.0);
  } else if (sa > 0.0) {
    vec3 e = ea / sa;                                            // radiance of the emitting part
    float a1 = clamp(max(e.r, max(e.g, e.b)) * u_sceneScale * u_opq, 1e-3, 1.0);
    float cov = clamp(sa * 0.25 / a1, 0.0, 1.0);
    o_scene = vec4(e, (sbg >= sa * 0.999 ? -1.0 : 1.0) * (0.05 + 0.4 * cov));
    o_alb = vec4(af / max(nf, 1.0), 0.0);
  } else {
    o_scene = vec4(0.0);
    o_alb = vec4(nf > 0.0 ? af / nf : vec3(0.5), 0.0);
  }
}
`,``,`buf`),y(`halfUp`,am,u,`buf`),G={down:n,pass:r,ctx:{gl:e,caps:t,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:`high`,timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,lightStill:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ni.live.includes(`half`)||ni.live.push(`half`),G}function ie(){G&&=(G.down.dispose(),G.pass.dispose(),null)}let ae=e=>e===`med`&&H(`med`).half===!0;function oe(t,n,r,i,a,s,c){let l=re();K=ln;let u=eh(i,2),d=eh(a,2);if(!c){let i=v.halfDown;l.down.bind(),x(i),S(dm.u_scene,n),S(dm.u_albedo,t.gAlbedo||k),e.uniform2i(i.loc.u_par,u,d),e.uniform1f(i.loc.u_sceneScale,r.sceneScale==null?1:+r.sceneScale),e.uniform1f(i.loc.u_emitMin,r.emitMin==null?.02:+r.emitMin),e.uniform1f(i.loc.u_opq,1/Math.max(.001,r.opaqueAt==null?.5:+r.opaqueAt)),_r(e)}let f=l.ctx;f.scene=l.down.tex[0],f.gAlbedo=l.down.tex[1],f.env=t.env,f.time=t.time,f.camera.x=Math.floor(i/2)+1,f.camera.y=Math.floor(a/2)+1,f.fieldStatic=t.fieldStatic===!0,f.sceneStatic=t.sceneStatic===!0,f.lightStill=c,f.giFull=t.giFull===!0,f.skyScale=typeof t.skyScale==`number`?t.skyScale:1;let p=!s&&pt(t),m,h;if(f.skyOff=!!p,s){let e=l.pass.bakeSky(f);m=e?e.tex:null,h=e?e.dir:null}else m=l.pass.render(f),h=l.pass.directionTex;let g=l.pass.debug.stats;if(!s&&c&&g.skipped===`quiet`)return`quiet`;let _=v.halfUp;return e.disable(e.BLEND),(s?P:O).bind(),x(_),S(dm.u_c0,m),o&&S(dm.u_c0dir,h),e.uniform2f(_.loc.u_par,u,d),e.uniform2f(_.loc.u_c0Inv,1/A,1/j),ht(_,p,t,r,i,a),_r(e),s||(ni.traced=g.traced,ni.fieldSkipped=g.fieldSkipped,ni.jumped=g.jumped,pn=``),`none`}function se(t){let n=t?`emitMark`:`emitMarkPool`,r=t?`#define WALLS
`:``,i=v[n];return i||((i=lr(e,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
layout(location = 0) in vec3 a_at;     // x, y in cells, the spline's unit in cells
layout(location = 1) in vec3 a_rgb;    // radiance x cells²
uniform vec2 u_emitInv;                // 1 / size in cells
flat out vec3 v_at;
flat out vec3 v_rgb;

uniform sampler2D u_scene;
uniform ivec2 u_emitPx;
bool wall(ivec2 c) {
#ifdef WALLS
  ivec2 b = c * 2 + u_emitPx, m = textureSize(u_scene, 0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 q = b + ivec2(i, j);
    if (q.x >= 0 && q.y >= 0 && q.x < m.x && q.y < m.y && texelFetch(u_scene, q, 0).a >= 0.5) return true;
  }
#endif
  return false;
}
float spline(float x) { x = abs(x); return x < 1.0 ? 2.0 / 3.0 - x * x * (1.0 - 0.5 * x) : x < 2.0 ? (2.0 - x) * (2.0 - x) * (2.0 - x) / 6.0 : 0.0; }
float weight(ivec2 c, vec3 at) { return spline((float(c.x) + 0.5 - at.x) / at.z) * spline((float(c.y) + 0.5 - at.y) / at.z); }

void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  float share = 1.0;
#ifdef WALLS
  // the part of the mark that stands free (a mark on the floor shines as bright as one in the air)
  int R = int(min(ceil(2.0 * a_at.z), 6.0));
  ivec2 m = ivec2(floor(a_at.xy));
  float all = 0.0, free = 0.0;
  for (int j = -R; j <= R; j++) for (int i = -R; i <= R; i++) {
    ivec2 q = m + ivec2(i, j);
    float w = weight(q, a_at);
    if (w <= 0.0) continue;
    all += w;
    if (!wall(q)) free += w;
  }
  share = free > 0.0 ? max(free / all, 0.25) : 1.0;
#endif
  v_at = a_at;
  v_rgb = a_rgb / (a_at.z * a_at.z * share);
  gl_Position = vec4((a_at.xy + c * (2.0 * a_at.z + 0.5)) * u_emitInv * 2.0 - 1.0, 0.0, 1.0);
}
`.replace(`
`,`
`+r),l+r+`
flat in vec3 v_at;
flat in vec3 v_rgb;

uniform sampler2D u_scene;
uniform ivec2 u_emitPx;
bool wall(ivec2 c) {
#ifdef WALLS
  ivec2 b = c * 2 + u_emitPx, m = textureSize(u_scene, 0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 q = b + ivec2(i, j);
    if (q.x >= 0 && q.y >= 0 && q.x < m.x && q.y < m.y && texelFetch(u_scene, q, 0).a >= 0.5) return true;
  }
#endif
  return false;
}
float spline(float x) { x = abs(x); return x < 1.0 ? 2.0 / 3.0 - x * x * (1.0 - 0.5 * x) : x < 2.0 ? (2.0 - x) * (2.0 - x) * (2.0 - x) / 6.0 : 0.0; }
float weight(ivec2 c, vec3 at) { return spline((float(c.x) + 0.5 - at.x) / at.z) * spline((float(c.y) + 0.5 - at.y) / at.z); }

#ifdef WALLS
layout(location = 0) out vec4 o_surf;     // (black: added to EMIT_WALLS' first output in the same target)
layout(location = 1) out vec4 o_vol;
#else
layout(location = 0) out vec4 o_vol;
#endif
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  float w = weight(c, v_at);
  if (w <= 0.0 || wall(c)) discard;
#ifdef WALLS
  // the way from the mark to this cell is free: the glow of a mark does not reach through a thin wall
  vec2 d = gl_FragCoord.xy - v_at.xy;
  int n = int(min(ceil(max(abs(d.x), abs(d.y))), 12.0));
  for (int k = 1; k < n; k++) if (wall(ivec2(floor(v_at.xy + d * (float(k) / float(n)))))) discard;
  o_surf = vec4(0.0);
#endif
  o_vol = vec4(v_rgb * w, w);
}
`,`gi.`+n)).use(),i.loc.u_scene!=null&&e.uniform1i(i.loc.u_scene,dm.u_scene),v[n]=i,i)}function ce(t,n,r,i,a){ar[0]=1/i,ar[1]=1/a,e.uniform2fv(t.loc.u_emitInv,ar),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(n),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND)}let le={gAlbedo:null,gAlbedoWide:null,fieldStatic:!1,skyOff:!0,skyMap:null,skyScale:1},ue=/* @__PURE__ */ new Uint32Array(4),de=new Float32Array([1,1,128/255,128/255]),q=null,fe=0,pe=!1,me=0,he=0,ge=0,_e=``,et=-1,tt=0,nt=/* @__PURE__ */ new Float64Array(1);function rt(){if(q)return q;let t=e=>Math.ceil((e+96+64-1)/64)*32,n=e.createVertexArray(),r=e.createBuffer(),o=/* @__PURE__ */ new Float32Array(3072);e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,o.byteLength,e.STREAM_DRAW);for(let t=0;t<2;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,3,e.FLOAT,!1,24,t*12),e.vertexAttribDivisor(t,1);return e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),q={w:t(i),h:t(a),vao:n,vbo:r,data:o,box:/* @__PURE__ */ new Float32Array(4),sum:gr(e,{width:i,height:a,attachments:[s,D]}),traced:null,pool:null},pe=!1,ai(),q}function it(){q&&(e.deleteVertexArray(q.vao),e.deleteBuffer(q.vbo),q.sum.dispose(),q.traced&&q.traced.dispose(),q.pool&&q.pool.dispose(),q=null,pe=!1)}function at(r){if(r.traced)return r.traced;let o=Math.min(160,128*b(n.viewWidth||i-2,n.viewHeight||a-2));return r.traced=ih(e,t,{width:r.w,height:r.h},{cellPx:2,marks:!0,tiers:{high:{...th,end:o/2}}}),r.traced}function ot(t){return t.pool||(t.pool=gr(e,{width:t.w,height:t.h,attachments:[s]}),e.bindTexture(e.TEXTURE_2D,t.pool.tex[0]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,5),e.generateMipmap(e.TEXTURE_2D)),t.pool}function st(t,n,r,i,a){let o=J===`low`,s=r.lowPool==null?1:Math.max(0,+r.lowPool||0);if(o&&!(s>0))return!1;let c=Math.floor((i-48)/64)*64,l=Math.floor((a-48)/64)*64;fe=ln;let u=pe&&t.fieldStatic===!0&&t.giFull!==!0&&me===n.sig&&he===c&&ge===l&&ct===i&&lt===a&&_e===J&&nt[0]===an[on];if(u&&et===tt)return!0;let d=rt();if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),!u){pe=!1;let u=ft(d.data,d.box,n,r,i,a,c,l,o?6*s:1);if(ni.marks=u,u===0)return!1;if(e.bindBuffer(e.ARRAY_BUFFER,d.vbo),e.bufferSubData(e.ARRAY_BUFFER,0,d.data,0,u*6),e.bindBuffer(e.ARRAY_BUFFER,null),o){let t=ot(d),n=se(!1);t.bind(),e.clearBufferfv(e.COLOR,0,_m),n.use(),ce(n,d.vao,u,d.w,d.h),S(dm.u_emit,t.tex[0]),e.generateMipmap(e.TEXTURE_2D)}else{let e=m>0;at(d).traceMarks(e?t.sceneWide:t.scene,c-i+(e?m:0),l-a+(e?m:0),r,c/2,l/2,d.vao,u,d.box)}pe=!0,me=n.sig,he=c,ge=l,ct=i,lt=a,_e=J,nt[0]=an[on]}let f=o?y(`emitAddPool`,um,`#define POOL
`,`buf`):y(`emitAdd`,um,``,`buf`);d.sum.bind(),x(f),S(dm.u_c0,O.tex[0]),S(dm.u_c0dir,O.tex[1]);let p=o?d.pool:d.traced.debug.out;return S(dm.u_emit,p.tex[0]),o||S(dm.u_emitDir,p.tex[1]),e.uniform2f(f.loc.u_emitOff,i-c,a-l),ar[0]=1/d.w,ar[1]=1/d.h,e.uniform2fv(f.loc.u_emitInv,ar),_r(e),e.activeTexture(e.TEXTURE0),et=tt,!0}let ct=0,lt=0,ut={n:1,sig:-1,data:/* @__PURE__ */ new Float32Array(6),scale:/* @__PURE__ */ new Float32Array(1)};function dt(e,t,n,r){fe=ln,q&&(J===`low`?q.pool:q.traced)||(ut.data[0]=n+i/2,ut.data[1]=r+a/2,ut.data[2]=1,st(e,ut,t,n,r))}function ft(e,t,n,r,o,s,c,l,u){let d=n.data,f=(r.lightGain==null?.35:+r.lightGain||0)*5*u,p=o-48,m=s-48,h=o+i+48,g=s+a+48,_=0;t[0]=t[1]=1e6,t[2]=t[3]=-1e6;for(let r=0,i=0;r<n.n;r++,i+=6){let a=d[i],o=d[i+1],s=Math.min(a-p,h-a,o-m,g-o)/16;if(!(s>0))continue;let u=_++*6,v=Math.min(1,s)*n.scale[r]*f;e[u]=(a-c)*.5,e[u+1]=(o-l)*.5,e[u+2]=Math.max(1.5,d[i+2]*.25),e[u+3]=d[i+3]*v,e[u+4]=d[i+4]*v,e[u+5]=d[i+5]*v;let y=2*e[u+2];t[0]=Math.min(t[0],e[u]-y),t[1]=Math.min(t[1],e[u+1]-y),t[2]=Math.max(t[2],e[u]+y),t[3]=Math.max(t[3],e[u+1]+y)}return _}function pt(e){let t=e.skyMap;return o&&t&&t.tex&&t.w>0&&t.h>0?t:null}let mt=/* @__PURE__ */ new Float32Array(4);function ht(t,n,r,i,a,o){if(t.loc.u_skyCol==null)return;let s=i.sky,c=typeof r.skyScale==`number`?r.skyScale:1;mt[0]=n&&s?(+s[0]||0)*c:0,mt[1]=n&&s?(+s[1]||0)*c:0,mt[2]=n&&s?(+s[2]||0)*c:0,mt[3]=+!!n,e.uniform4fv(t.loc.u_skyCol,mt),S(dm.u_skyMap,n?n.tex:k),e.uniform2i(t.loc.u_skyOff,n?a-(n.x|0):0,n?o-(n.y|0):0)}function gt(){if(N)return N;N={jfa:[gr(e,{width:A,height:j,attachments:[c]}),gr(e,{width:A,height:j,attachments:[c]})],field:gr(e,{width:A,height:j,attachments:[{filter:e.LINEAR}]}),light:gr(e,{width:A+16,height:j+16,attachments:o?[s,s]:[s]}),emit:gr(e,{width:A+16,height:j+16,attachments:[s]})};for(let t of[...N.light.tex,N.emit.tex[0]])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(16))),e.generateMipmap(e.TEXTURE_2D);return y(`lowSeed`,`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (keeps the coarse grid world-fixed)
uniform ivec2 u_guard;     // buffer px -> scene texel
out uvec4 o_seed;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  float a = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      a = max(a, texelFetch(u_scene, q + u_guard, 0).a);
    }
  }
  o_seed = uvec4(a >= 0.5 ? 0x80u : 0u, 0u, 0u, 0u);
}
`,``,`buf`),y(`lowEmit`,`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;
uniform ivec2 u_guard;
uniform vec2 u_fcOff;      // texel offset of cell (0,0) in the padded texture
uniform float u_sceneScale;
uniform float u_emitMin;
out vec4 o_emit;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy - u_fcOff) * 2 - u_par;
  vec3 e = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec3 c = max(texelFetch(u_scene, q + u_guard, 0).rgb, 0.0) * u_sceneScale;
      if (max(c.r, max(c.g, c.b)) >= u_emitMin) e += c;
    }
  }
  o_emit = vec4(enc(e * 0.25), 1.0);
}
`,``,`buf`),y(`lowLight`,`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[32];     // x, y (buffer px), radius, intensity · lightGain
uniform vec3 u_lcol[32];
uniform vec4 u_lext[32];     // xy = half segment of a tube (px), z = radius px of a soft disc (0 = the disc below), w = 1 for a tube
uniform vec3 u_sky;
uniform float u_sigma;
uniform float u_shadows;
uniform sampler2D u_emit;     // half-res emission (LOW_EMIT), LINEAR_MIPMAP_LINEAR, same padded layout as this target
uniform vec2 u_emitInv;
uniform float u_pool;         // gain of the emissive glow pool (0 = off)
layout(location = 0) out vec4 o_rad;        // rgb = enc(fluence), a = 1 valid cell
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

uniform vec2 u_fcOff;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_size;

float solidDist(vec2 pos) { return textureLod(u_fieldL, (pos + u_par) * 0.5 * u_invLow, 0.0).g * (DMAX * 2.0); }

void main() {
  vec2 fc = gl_FragCoord.xy - u_fcOff;
  vec2 pos = fc * 2.0 - u_par;                    // cell centre in buffer px
  float ds = texelFetch(u_fieldL, ivec2(fc), 0).g * (DMAX * 2.0);
  if (ds == 0.0 || pos.x < 0.0 || pos.y < 0.0 || pos.x > u_size.x || pos.y > u_size.y) {
    o_rad = vec4(0.0);
#ifdef DIR
    o_dir = vec4(0.0);
#endif
    return;
  }
  vec3 F = u_sky * (0.6 * (0.35 + 0.65 * smoothstep(0.0, 28.0, ds)));   // crude openness
  vec2 V = vec2(0.0);
  if (u_pool > 0.0) {
    // Emissive pixels (glowing caps, light fittings, signs): no cascades here, so their light is the emission blurred over
    // 4 / 8 / 16 / 32 px blocks. A small emitter of radiance R and width w gives a block of size b the mean
    // R·w²/b²; weights proportional to b make the sum fall off as 1/d like the 2D light of the cascade tiers
    // (R·w / (2π·d) for w of 2-3 px). Unshadowed: a pool, not a light.
    vec2 uv = gl_FragCoord.xy * u_emitInv;
    vec3 pool = dec(textureLod(u_emit, uv, 1.0).rgb) * 0.127 + dec(textureLod(u_emit, uv, 2.0).rgb) * 0.25
              + dec(textureLod(u_emit, uv, 3.0).rgb) * 0.51 + dec(textureLod(u_emit, uv, 4.0).rgb) * 1.0;
    F += pool * u_pool;
  }
  for (int i = 0; i < u_n; i++) {
    vec4 L = u_lpos[i], X = u_lext[i];
    vec2 dv = L.xy - pos;
    float a = X.z > 0.0 ? X.z : clamp(L.z * 0.04, 1.5, 4.0);    // the disc extract.js splats
    float line = 1.0;
    if (X.w > 0.5) {
      // a tube: ∫ 1 / r along it ÷ that sum at radius / 9 off its middle (extract.js tubeShare), marched to its nearest
      // point; × 1 / d below makes the point light's falloff of it
      float h = length(X.xy), t = dot(-dv, X.xy) / h, dp = max(length(dv + X.xy * (t / h)), a), d0 = L.z / 9.0;
      dv += X.xy * (clamp(t, -h, h) / h);
      line = (asinh((h - t) / dp) + asinh((h + t) / dp)) * max(length(dv), a) / (2.0 * asinh(h / d0) * d0);
    }
    float d = length(dv);
    float reach = L.z * 4.0;
    if (d >= reach) continue;
    float fall = L.w * L.z / (3.14159265 * max(d, a)) * exp(-u_sigma * d);
    fall *= line;
    if (X.z > 0.0 && d < a) {                                    // inside a soft disc its own radiance shows, 3 (1 − ρ²)²
      float q = 1.0 - d * d / (a * a);
      fall += L.w * L.z * 3.0 * q * q / a;
    }
    fall *= smoothstep(reach, reach * 0.5, d);
    float sh = 1.0;
    vec2 dir = dv / max(d, 1e-3);
    if (u_shadows > 0.5 && d > 6.0) {
      // sphere-traced soft shadow (closest-approach estimate, light radius 3 px); the last
      // 3 px before the light are not tested so that lights resting on the ground still shine
      float t = 1.0, ph = 1e9, k = d / 3.0;
      bool reached = false;
      for (int j = 0; j < 24; j++) {
        float h = solidDist(pos + dir * t) - 1.5;
        if (h <= 0.0) { sh = 0.0; reached = true; break; }
        float y = h * h / (2.0 * ph);
        // closest approach between this sample and the previous one; when the nearest surface
        // is the one the ray is leaving (y ~ h) fall back to the plain h / t estimate
        if (y < 0.9 * h && y < t - 0.5) sh = min(sh, k * sqrt(h * h - y * y) / (t - y));
        else sh = min(sh, k * h / t);
        ph = h;
        t += max(h, 2.0);
        if (t >= d - 3.0) { reached = true; break; }
      }
      if (!reached) sh = 0.0;
      sh = clamp(sh, 0.0, 1.0);
      sh = sh * sh * (3.0 - 2.0 * sh);
    }
    vec3 c = u_lcol[i] * (fall * sh);
    F += c;
    V += dir * luma(c);
  }
  o_rad = vec4(enc(F), 1.0);
#ifdef DIR
  o_dir = vec4(V, 0.0, 1.0);
#endif
}
`,u,`buf`),y(`lowFinal`,`
uniform sampler2D u_scene;
uniform sampler2D u_fieldL;
uniform sampler2D u_c0;       // half-res light (rgb·valid, valid), LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Off;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_c0Inv;
uniform float u_solidDepth;
uniform ivec2 u_guard;        // buffer px -> scene texel
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 cu = (gl_FragCoord.xy + u_par) * 0.5;      // this pixel in half-res cell coordinates
  vec2 uv = (cu + u_c0Off) * u_c0Inv;
  float lod = 0.0, att = 1.0;
  if (texelFetch(u_scene, ivec2(gl_FragCoord.xy) + u_guard, 0).a >= 0.5) {
    vec4 f = texelFetch(u_fieldL, ivec2(cu), 0);
    float depth = f.b + f.a == 0.0 ? 1e3 : max(length(floor(f.ba * 255.0 + 0.5) - 128.0) * 2.0 - 1.0, 1.0);
    att = exp(-(depth - 1.0) / u_solidDepth);
    lod = log2(1.5 * depth);
  }
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  if (att > 0.003) {
    vec4 c = textureLod(u_c0, uv, min(lod, 4.0));
    if (c.a < 0.05 && lod < 1.0) { lod = 1.5; c = textureLod(u_c0, uv, lod); }   // free pixel in a blocked cell
    if (c.a > 1e-4) {
      F = dec(c.rgb / c.a);
#ifdef DIR
      V = textureLod(u_c0dir, uv, min(lod, 4.0)).rg / c.a;
#endif
      if (lod > 4.0) att *= min(c.a * 8.0, 1.0);
    }
  } else {
    att = 0.0;
  }
  o_fluence = vec4(encOut(F * att), 1.0);
#ifdef DIR
  V /= luma(F) + 1e-5;
  float l = length(V);
  o_dir = vec4(l > 1.0 ? V / l : V, 0.0, 1.0);
#endif
}
`,u,`buf`),ni.live.includes(`low`)||ni.live.push(`low`),N}function _t(){N&&=(N.jfa[0].dispose(),N.jfa[1].dispose(),N.field.dispose(),N.light.dispose(),N.emit.dispose(),null)}let J=r.quality===`med`||r.quality===`low`?r.quality:`high`,en=0,tn=0,nn=0,rn=!1,an=/* @__PURE__ */ new Float64Array(3),on=2;an[0]=NaN,an[1]=NaN;let sn=0,cn=!1,ln=0,un=!1,dn=0,fn=0,pn=``,mn=0,hn=0,gn=0,_n=0,er=``,tr=0,nr=0,rr=0,ir=!1,ar=/* @__PURE__ */ new Float32Array(2),or=/* @__PURE__ */ new Float32Array(4),sr=/* @__PURE__ */ new Float32Array(8),ur=/* @__PURE__ */ new Float32Array(2),dr=/* @__PURE__ */ new Float32Array(128),fr=/* @__PURE__ */ new Float32Array(96),pr=/* @__PURE__ */ new Float32Array(128),hr=/* @__PURE__ */ new Float32Array(3),ti=/* @__PURE__ */ new Uint8Array(16),ni={fieldSkipped:!1,lights:0,jumped:!1,skipped:`none`,traced:0,live:[],moving:!1,skyMap:!1,marks:0},ri={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function ii(e){let t=e.sky;an[2]=(e.bounce==null?1:+e.bounce)*1.37+(e.sceneScale==null?1:+e.sceneScale)*2.11+(e.emitMin==null?.02:+e.emitMin)*31.7+(e.opaqueAt==null?.5:+e.opaqueAt)*5.3+(e.skyBelow==null?1:+e.skyBelow)*7.9+(e.absorption==null?.008:+e.absorption)*113.1+(e.solidDepth==null?4:+e.solidDepth)*.61+(e.emitterOpacity==null?.1:+e.emitterOpacity)*17.3+(e.bgOpacity==null?0:+e.bgOpacity)*23.9+(e.lightGain==null?.35:+e.lightGain)*3.3+(e.edgeFade==null?0:e.edgeFade*.0731)+(e.lowPool==null?0:e.lowPool*.0519)+(e.lowShadows===!1?.77:0)+(e.cadence==null?2:+e.cadence)*.013+(e.cadenceFrom==null?0:+e.cadenceFrom)*.0171+(t?(+t[0]||0)*41.3+(+t[1]||0)*57.1+(+t[2]||0)*71.9:0)}function ai(){ni.live.length=0;for(let e in B)ni.live.push(e);G&&ni.live.push(`half`),N&&ni.live.push(`low`),M&&ni.live.push(`shared`),q&&ni.live.push(`marks`)}function oi(){for(let e in B)(e!==J||ae(J))&&ln-B[e].lastUsed>300&&ne(e);N&&J!==`low`&&ln-nr>300&&_t(),G&&!ae(J)&&ln-K>300&&ie(),M&&(J===`low`||ae(J))&&ln-rr>300&&z(),q&&ln-fe>300&&it(),ai()}function si(e){e!==m&&(m=e,h=i+2*e,g=a+2*e,_++,z(),ci())}function ci(){un=!1,_n=0,tr=0,an[1]=NaN,pn=``,tn=0,nn=0,an[0]=NaN,sn=0,pe=!1;for(let e in B)for(let t of B[e].casc)t.valid=!1;G&&G.pass.resetHistory()}function li(t,n,r,i){I.use(),e.uniform2i(I.loc.u_fsize,n,r);let a=0;for(let n=0;n<i.length;n++)t[1-a].bind(),f&&n===0&&e.clearBufferuiv(e.COLOR,0,ue),S(dm.u_seeds,t[a].tex[0]),e.uniform1i(I.loc.u_step,i[n]),T(1),a=1-a;return t[a].tex[0]}function ui(t,n,r,i){e.uniform2i(t.loc.u_N,n.nx,n.ny),e.uniform1fv(t.loc.u_s,n.U,13,1),ar[0]=n.shift-eh(r,n.s)+m,ar[1]=n.shift-eh(i,n.s)+m,e.uniform2fv(t.loc.u_poff,ar),e.uniform1fv(t.loc.u_maxReloc,n.U,12,1)}function di(t,n,r,i){e.uniform1fv(t.loc.u_sU,n.U,13,1),ar[0]=n.shift-eh(r,n.s)+m,ar[1]=n.shift-eh(i,n.s)+m,e.uniform2fv(t.loc.u_poffU,ar),e.uniform1fv(t.loc.u_maxRelocU,n.U,12,1)}function fi(t,n,r,c,l,u,p,_,v,y){let b=c.casc,C=b.length,w=R();c.pWide&&!w.vol2&&(w.vol2=gr(e,{width:h,height:g,attachments:[s]}));let D=un&&!y?Math.max(0,r.bounce==null?1:+r.bounce):0,A=y?null:pt(t),j=!y&&(!!A||t.skyOff===!0);if(ni.skyMap=!!A,c.lastUsed=ln,rr=ln,l&&l.begin(`gi.prep`),!ri.prep&&!f){w.prep.bind(),x(F),S(dm.u_scene,n);let o=m>0&&t.gAlbedoWide?t.gAlbedoWide:null;S(dm.u_albedo,o||t.gAlbedo||k),S(dm.u_prev,O.tex[0]),e.uniform2i(F.loc.u_prevShift,u-dn-m,p-fn-m),e.uniform2i(F.loc.u_prevSize,i,a),e.uniform2i(F.loc.u_albOff,o?0:-m,o?0:-m);let s=c.def.legacy?0:Math.min(m,r.edgeFade==null?0:Math.max(0,+r.edgeFade));sr[0]=D,sr[1]=r.sceneScale==null?1:+r.sceneScale,sr[2]=r.emitMin==null?.02:+r.emitMin,sr[3]=1/Math.max(.001,r.opaqueAt==null?.5:+r.opaqueAt),sr[4]=s>0?1/s:0,e.uniform1fv(F.loc.u_bounce,sr,0,1),e.uniform1fv(F.loc.u_sceneScale,sr,1,1),e.uniform1fv(F.loc.u_emitMin,sr,2,1),e.uniform1fv(F.loc.u_opq,sr,3,1),e.uniform1fv(F.loc.u_edgeFade,sr,4,1),_r(e)}let M=w.prep.tex[1];S(dm.u_surf,w.prep.tex[0]),S(dm.u_vol,M),c.pWide&&(ri.prep||(w.vol2.bind(),x(c.pWide),_r(e)),M=w.vol2.tex[0],S(dm.u_vol,M)),l&&l.end();let N=!y&&(v||t.fieldStatic===!0)&&pn===c.name&&mn===u&&hn===p;if(ni.fieldSkipped=N,!N&&!ri.field){l&&l.begin(`gi.field`),w.jfa[0].bind(),f&&e.clearBufferuiv(e.COLOR,0,ue),ee.use(),T(1);let t=li(w.jfa,h,g,c.jfa);w.field.bind(),f&&e.clearBufferfv(e.COLOR,0,de),L.use(),S(dm.u_seeds,t),sr[5]=c.reach,e.uniform1fv(L.loc.u_reach,sr,5,1),T(1),l&&l.end(),pn=c.name,mn=u,hn=p,gn++}S(dm.u_field,w.field.tex[0]);let I=r.cadence==null?2:r.cadence|0,z=r.cadenceFrom==null?-1:Math.max(1,r.cadenceFrom|0),B=c.def.legacy?en:tn+nn,te=!y&&(cn||sn>0)&&c.moveAt>0;ni.moving=te;let V=0;for(let e=0;e<C;e++){let t=b[e],n=z>=0?e>=z?2:1:te&&t.perM>0?t.perM:t.per,r=te&&t.perM>0?t.phM:t.ph;ti[e]=y||_||I<2||!t.valid||n<2||(B+r)%n===0?1:0,ti[e]&&!(ri.casc||ri.mask&1<<e)&&(V|=1<<e)}if(y||(ni.traced=V),!ri.link){l&&l.begin(`gi.link`);let t=c.pLink,n=!1;for(let r=0;r<C-1;r++){let i=b[r],a=b[r+1];ti[r]&&i.linkEpoch!==gn&&(n||=(x(t),!0),i.link.bind(),e.uniform1f(t.loc.u_visTest,c.visTest||!i.bfix?1:0),ui(t,i,u,p),e.uniform2i(t.loc.u_NUi,a.nx,a.ny),di(t,a,u,p),T(i.s),i.linkEpoch=gn)}l&&l.end()}l&&l.begin(`gi.casc`);let H=r.sky,U=typeof t.skyScale==`number`?t.skyScale:1;hr[0]=H?(+H[0]||0)*U:0,hr[1]=H?(+H[1]||0)*U:0,hr[2]=H?(+H[2]||0)*U:0,y?(hr[0]=1,hr[1]=1,hr[2]=1):j&&(hr[0]=0,hr[1]=0,hr[2]=0);let W=r.skyBelow==null?1:+r.skyBelow,ne=(r.absorption==null?.008:Math.max(0,+r.absorption||0))*d,G=r.emitterOpacity==null?.1:Math.min(1,Math.max(0,+r.emitterOpacity||0)),K=r.bgOpacity==null?0:Math.min(1,Math.max(0,+r.bgOpacity||0));or[0]=W,or[1]=ne,or[2]=G,or[3]=K,f&&(ur[0]=c.def.end*c.def.fade,ur[1]=1/(c.def.end*(1-c.def.fade)));for(let t=C-1;t>=0;t--){if(!(V&1<<t))continue;let n=b[t],r=n.prog;if(n.target.bind(),x(r),ui(r,n,u,p),t===0){let t=eh(Math.floor(u/n.s),n.pad),i=eh(Math.floor(p/n.s),n.pad);e.clearBufferfv(e.COLOR,0,_m),o&&e.clearBufferfv(e.COLOR,1,_m),e.viewport(t,i,n.nx,n.ny),e.uniform2i(r.loc.u_fcOff,t,i)}else f&&(e.clearBufferfv(e.COLOR,0,_m),t===1&&e.clearBufferfv(e.COLOR,1,_m)),e.uniform2i(r.loc.u_fcOff,0,0);if(e.uniform1i(r.loc.u_T,n.T),e.uniform1fv(r.loc.u_t0,n.U,0,1),e.uniform1fv(r.loc.u_t1,n.U,1,1),e.uniform2fv(r.loc.u_winA,n.U,2,2),e.uniform2fv(r.loc.u_winB,n.U,4,2),e.uniform1fv(r.loc.u_angStep,n.U,6,1),e.uniform1fv(r.loc.u_minStep,n.U,7,1),e.uniform1fv(r.loc.u_hit,n.U,8,1),e.uniform1i(r.loc.u_maxSteps,n.maxSteps),e.uniform3fv(r.loc.u_sky,hr),e.uniform1fv(r.loc.u_skyBelow,or,0,1),e.uniform1fv(r.loc.u_sigma,or,1,1),f?e.uniform2fv(r.loc.u_emitFade,ur):e.uniform2fv(r.loc.u_absorb,or,2,2),!n.top){let i=b[t+1];S(dm.u_upper,i.target.tex[0]),t===0&&o&&S(dm.u_upperDir,i.target.tex[1]),S(dm.u_link,n.link.tex[0]),e.uniform2f(r.loc.u_NU,i.nx,i.ny),e.uniform1i(r.loc.u_TU,i.T),e.uniform2fv(r.loc.u_invTexU,n.U,10,2),di(r,i,u,p),e.uniform1fv(r.loc.u_tB,n.U,9,1),e.uniform2f(r.loc.u_upShift,i.valid?Math.floor(u/i.s)-i.lx:0,i.valid?Math.floor(p/i.s)-i.ly:0)}f?E(r,n):_r(e),n.lx=Math.floor(u/n.s),n.ly=Math.floor(p/n.s),n.valid=!0}l&&l.end(),l&&l.begin(`gi.final`);let re=b[0],ie=c.pFinal;if((y?P:O).bind(),f&&(e.clearBufferfv(e.COLOR,0,_m),e.clearBufferfv(e.COLOR,1,_m)),x(ie),S(dm.u_c0,re.target.tex[0]),ri.final||e.generateMipmap(e.TEXTURE_2D),o&&(S(dm.u_c0dir,re.target.tex[1]),ri.final||e.generateMipmap(e.TEXTURE_2D)),ui(ie,re,u,p),e.uniform2i(ie.loc.u_c0Off,eh(Math.floor(u/re.s),re.pad),eh(Math.floor(p/re.s),re.pad)),ar[0]=1/(re.nx+re.pad),ar[1]=1/(re.ny+re.pad),e.uniform2fv(ie.loc.u_c0Inv,ar),e.uniform2f(ie.loc.u_guard,m,m),sr[6]=Math.max(.05,(r.solidDepth==null?4:+r.solidDepth)/d),e.uniform1fv(ie.loc.u_solidDepth,sr,6,1),ht(ie,A,t,r,u,p),ri.final||T(1),l&&l.end(),y){for(let e=0;e<C;e++)b[e].valid=!1;pn=``}}function pi(t,n,r,i,a,s){let c=gt();nr=ln;let l=eh(a,2),u=eh(s,2);i&&i.begin(`gi.field`);let d=v.lowSeed;c.jfa[0].bind(),x(d),S(dm.u_scene,n),e.uniform2i(d.loc.u_par,l,u),e.uniform2i(d.loc.u_guard,m,m),_r(e);let f=li(c.jfa,A,j,hm);c.field.bind(),L.use(),S(dm.u_seeds,f),e.uniform1f(L.loc.u_reach,15),_r(e),i&&i.end(),i&&i.begin(`gi.final`);let p=t.lights,h=p?Math.min(typeof t.lightCount==`number`?t.lightCount:p.length,p.length):0,g=r.lightGain==null?.35:+r.lightGain,_=0;for(let e=0;e<h&&_<32;e++){let n=p[e];if(!n||!(n.intensity>0)||!(n.radius>0))continue;let r=n.gi??1;if(!(r>0)||rl(t,n))continue;let i=n.color,a=n.shape,o=n.kind===4,s=n.kind===5;if(dr[_*4]=n.x,dr[_*4+1]=n.y,dr[_*4+2]=n.radius,dr[_*4+3]=n.intensity*g*r,pr[_*4]=0,pr[_*4+1]=0,pr[_*4+2]=0,pr[_*4+3]=0,o)a.far>0?(dr[_*4]+=a.dx*a.far,dr[_*4+1]+=a.dy*a.far):(dr[_*4]+=a.dx*nl*n.radius,dr[_*4+1]+=a.dy*nl*n.radius),dr[_*4+3]*=a.share*a.lit,pr[_*4+2]=al(n.radius);else if(s)pr[_*4]=a.hx,pr[_*4+1]=a.hy,pr[_*4+3]=1;else if(n.kind===6){let e=al(n.radius);dr[_*4]+=a.hx-a.dx*e,dr[_*4+1]+=a.hy-a.dy*e,dr[_*4+3]*=a.lit*a.share,pr[_*4+2]=e}fr[_*3]=i?i[0]:1,fr[_*3+1]=i?i[1]:1,fr[_*3+2]=i?i[2]:1,_++}ni.lights=_;let y=v.lowLight,b=eh(Math.floor(a/2),16),C=eh(Math.floor(s/2),16),w=r.lowPool==null?1:Math.max(0,+r.lowPool||0);if(w>0){let t=v.lowEmit;c.emit.bind(),e.clearBufferfv(e.COLOR,0,_m),e.viewport(b,C,A,j),x(t),S(dm.u_scene,n),e.uniform2i(t.loc.u_par,l,u),e.uniform2i(t.loc.u_guard,m,m),e.uniform2f(t.loc.u_fcOff,b,C),e.uniform1f(t.loc.u_sceneScale,r.sceneScale==null?1:+r.sceneScale),e.uniform1f(t.loc.u_emitMin,r.emitMin==null?.02:+r.emitMin),_r(e),S(dm.u_emit,c.emit.tex[0]),e.generateMipmap(e.TEXTURE_2D)}else S(dm.u_emit,c.emit.tex[0]);c.light.bind(),e.clearBufferfv(e.COLOR,0,_m),o&&e.clearBufferfv(e.COLOR,1,_m),e.viewport(b,C,A,j),x(y),e.uniform2f(y.loc.u_fcOff,b,C),S(dm.u_fieldL,c.field.tex[0]),e.uniform2f(y.loc.u_par,l,u),e.uniform2f(y.loc.u_invLow,1/A,1/j),e.uniform1i(y.loc.u_n,_),e.uniform4fv(y.loc.u_lpos,dr),e.uniform3fv(y.loc.u_lcol,fr),e.uniform4fv(y.loc.u_lext,pr);let T=r.sky,E=typeof t.skyScale==`number`?t.skyScale:1;hr[0]=T?(+T[0]||0)*E:0,hr[1]=T?(+T[1]||0)*E:0,hr[2]=T?(+T[2]||0)*E:0,e.uniform3fv(y.loc.u_sky,hr),e.uniform1f(y.loc.u_sigma,r.absorption==null?.008:Math.max(0,+r.absorption||0)),e.uniform1f(y.loc.u_shadows,r.lowShadows===!1?0:1),e.uniform2f(y.loc.u_emitInv,1/(A+16),1/(j+16)),e.uniform1f(y.loc.u_pool,w),_r(e);let D=v.lowFinal;O.bind(),x(D),S(dm.u_scene,n),S(dm.u_c0,c.light.tex[0]),e.generateMipmap(e.TEXTURE_2D),o&&(S(dm.u_c0dir,c.light.tex[1]),e.generateMipmap(e.TEXTURE_2D)),e.uniform2f(D.loc.u_par,l,u),e.uniform2f(D.loc.u_c0Off,b,C),e.uniform2f(D.loc.u_c0Inv,1/(A+16),1/(j+16)),e.uniform2i(D.loc.u_guard,m,m),e.uniform1f(D.loc.u_solidDepth,Math.max(.05,r.solidDepth==null?4:+r.solidDepth)),_r(e),i&&i.end(),pn=``,ni.traced=0,ni.fieldSkipped=!1}let mi={directionTex:o?O.tex[1]:null,encoding:o?{type:`linear`,range:1}:{type:`sqrt`,range:16},profile:!1,render(e){let t=mi.renderScene(e),n=e&&e.scene&&o?e.emit:null;if(n&&n.asked){let t=e.env&&e.env.gi||gm,r=e.camera,i=(r?Math.floor(+r.x||0):0)-1,a=(r?Math.floor(+r.y||0):0)-1;if(n.n>0&&st(e,n,t,i,a)){let e=q;return mi.directionTex=e.sum.tex[1],e.sum.tex[0]}n.n===0&&(dt(e,t,i,a),pe=!1,ni.marks=0)}else pe=!1,ni.marks=0;return o&&(mi.directionTex=O.tex[1]),t},traceMarks:function(t,n,r,o,s,c,l,u,d){let f=U(`high`),p=R(),m=y(`emitWalls`,`
uniform sampler2D u_scene;    // the light scene, full resolution (a >= 0.5: solid)
uniform ivec2 u_emitPx;       // its texel at the corner of cell (0, 0) (outside of it: free)
layout(location = 0) out vec4 o_surf;
layout(location = 1) out vec4 o_vol;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 + u_emitPx, m = textureSize(u_scene, 0);
  float s = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 q = b + ivec2(i, j);
    if (q.x >= 0 && q.y >= 0 && q.x < m.x && q.y < m.y && texelFetch(u_scene, q, 0).a >= 0.5) s = 1.0;
  }
  o_surf = vec4(0.0, 0.0, 0.0, s);
  o_vol = vec4(0.0);
}
`),h=se(!0),g=f.def.end+1;C[0]=Math.max(0,Math.floor(d[0]-g)),C[1]=Math.max(0,Math.floor(d[1]-g)),C[2]=Math.min(i,Math.ceil(d[2]+g)),C[3]=Math.min(a,Math.ceil(d[3]+g)),p.prep.bind(),e.clearBufferfv(e.COLOR,0,_m),e.clearBufferfv(e.COLOR,1,_m),x(m),S(dm.u_scene,t),e.uniform2i(m.loc.u_emitPx,n,r),T(1),h.use(),e.uniform2i(h.loc.u_emitPx,n,r),ce(h,l,u,i,a),fi(le,t,o,f,null,s,c,!0,!1,!1)},renderScene(t){if(!t||!t.scene)return O.tex[0];let n=t.quality;n!==J&&(n===`high`||n===`med`||n===`low`)&&(J=n);let r=t.env&&t.env.gi||gm,i=t.camera,a=(i?Math.floor(+i.x||0):0)-1,s=(i?Math.floor(+i.y||0):0)-1,c=mi.profile&&t.timer?t.timer:null,l=t.sceneWide&&t.guard>0&&mi.wantsGuard(J)?t.guard|0:0;l!==m&&si(l),ln++,J===`low`?nr=ln:ae(J)?K=ln:(rr=ln,B[J]&&(B[J].lastUsed=ln)),ln&63||oi();let u=l>0?t.sceneWide:t.scene,d=typeof t.skyScale==`number`?t.skyScale:1,f=J===`low`?null:pt(t);ii(r);let p=an[2]+d*.917+(f?.0613+(f.rev|0)%4096*37e-5:0)+(t.skyOff===!0?.0291:0),h=r.sky;if(t.sceneEmpty===!0&&!(d>0&&h&&(h[0]>0||h[1]>0||h[2]>0))){ir||(O.bind(),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,_m),o&&e.clearBufferfv(e.COLOR,1,_m),ir=!0,tt++);for(let e in B)for(let t of B[e].casc)t.valid=!1;return un=!0,dn=a,fn=s,_n=0,tr=0,pn=``,ni.skipped=`empty`,ni.traced=0,ni.fieldSkipped=!0,O.tex[0]}ir=!1;let g=typeof t.time==`number`?t.time:NaN,_=g-an[0];if(rn=un&&(_<0||_>.25),an[0]=g,rn){un=!1,tn=0,nn=0;for(let e in B)for(let t of B[e].casc)t.valid=!1}let v=un&&a===dn&&s===fn&&p===an[1]&&J===er,y=t.sceneStatic===!0&&v;if(y&&t.giFull!==!0){if(_n>=12)return ni.skipped=`static`,O.tex[0];_n++}else _n=0;an[1]=p,er=J,rn||(_===0?nn++:(tn++,nn=0));let b=J===`low`||ae(J)?0:U(J).moveAt;b>0&&un&&!rn&&Math.max(Math.abs(a-dn),Math.abs(s-fn))>=b?sn=6:sn>0&&sn--;let x=v&&t.lightStill===!0&&t.giFull!==!0;if(!x)tr=0;else if(tr<120)tr++;else if(!ae(J))return ni.skipped=`quiet`,O.tex[0];if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),en++,ni.skipped=`none`,J===`low`)pi(t,u,r,c,a,s);else if(ae(J))ni.skipped=oe(t,u,r,a,s,!1,x);else{let e=U(J);if(fi(t,u,r,e,c,a,s,y||t.giFull===!0||rn,!1,!1),rn&&!e.def.legacy)for(let n=1;n<3;n++)un=!0,dn=a,fn=s,fi(t,u,r,e,c,a,s,!0,!0,!1)}return ni.jumped=rn,ni.skipped===`none`&&tt++,un=!0,dn=a,fn=s,e.activeTexture(e.TEXTURE0),O.tex[0]},bakeSky(t){if(!t)return P&&=(P.dispose(),null),G&&G.pass.bakeSky(null),null;let n=t.quality===`med`||t.quality===`low`||t.quality===`high`?t.quality:J;if(!o||!t.scene||n===`low`)return null;let r=t.env&&t.env.gi||gm,c=t.camera,l=(c?Math.floor(+c.x||0):0)-1,u=(c?Math.floor(+c.y||0):0)-1,d=t.sceneWide&&t.guard>0&&mi.wantsGuard(n)?t.guard|0:0;return d!==m&&si(d),P||=gr(e,{width:i,height:a,attachments:[s,D]}),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),ae(n)?oe(t,d>0?t.sceneWide:t.scene,r,l,u,!0,!1):fi(t,d>0?t.sceneWide:t.scene,r,U(n),null,l,u,!0,!1,!0),e.activeTexture(e.TEXTURE0),{tex:P.tex[0],dir:P.tex[1]}},lowPool(){return!0},wantsGuard(e){return(e===`high`||e===`med`)&&H(e).guard!==!1},setQuality(e){(e===`high`||e===`med`||e===`low`)&&(J=e,e===`low`?(gt(),nr=ln):ae(e)?(re(),K=ln):(U(e).lastUsed=ln,R(),rr=ln),ai())},resetHistory:ci,dispose(){for(let t in v)e.deleteProgram(v[t].program);for(let e in B)ne(e);_t(),ie(),z(),it(),O.dispose(),P&&=(P.dispose(),null),e.deleteTexture(k)},debug:{width:i,height:a,isFloat:o,stats:ni,skip:ri,get quality(){return J},get guard(){return m},get frame(){return en},get tier(){return J===`low`?null:ae(J)?re().pass.debug.tier:U(J)},get half(){return G?G.pass:null},get low(){return N},get marks(){return q},out:O,get targets(){let e=R();return{prep:e.prep,vol2:e.vol2,jfa:e.jfa,field:e.field,out:O}},freeIdle:oi,expire(){for(let e in B)B[e].lastUsed=-1e9;nr=-1e9,rr=-1e9,K=-1e9,oi()},jfaSteps:pm,useLegacy(e){cn!==!!e&&(cn=!!e,ci())},get legacy(){return cn},get moveHold(){return sn},defineTier(e,t){t?te[e]={...fm[e],...t}:delete te[e],delete V[e],ne(e),e===`med`&&ie(),ci()},taps(){if(ae(J))return G?G.pass.debug.taps():[];let t=J===`low`?null:B[J];if(!t||!o)return[];let n=e.createFramebuffer(),r=[];e.bindFramebuffer(e.FRAMEBUFFER,n);for(let n of t.casc){let t=n.target.width,i=n.target.height,a=new Float32Array(t*i*4);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.target.tex[+(n.c===0)],0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,0,t,i,e.RGBA,e.FLOAT,a);let o=0;for(let e=n.c===0?2:3;e<a.length;e+=4)o+=a[e];r.push(Math.round(o))}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n),r}}};return mi}const ah=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,oh=`${ah}
uniform sampler2D u_tex;      // bakeSky fluence (r = openness), buffer size
uniform sampler2D u_dir;      // bakeSky direction (rg)
uniform ivec2 u_org;          // map texel of view px (0, 0)
uniform vec2 u_view;          // view size in px
uniform vec2 u_ramp;          // 1 / ramp width per axis (px)
uniform int u_pad;            // buffer px of view px 0
out vec4 o;
void main() {
  ivec2 v = ivec2(gl_FragCoord.xy) - u_org;
  vec2 c = vec2(v) + 0.5;
  vec2 e = min(c, u_view - c) * u_ramp;                       // 0 at the edge of the view, 1 inside the ramp
  float w = clamp(e.x, 0.0, 1.0) * clamp(e.y, 0.0, 1.0);
  float op = max(texelFetch(u_tex, v + u_pad, 0).r, 0.0);
  vec2 d = texelFetch(u_dir, v + u_pad, 0).rg;
  o = vec4(op, op * d.x, op * d.y, 1.0) * w;
}
`,sh=`${ah}
uniform sampler2D u_acc;
out vec4 o;
void main() {
  vec4 a = texelFetch(u_acc, ivec2(gl_FragCoord.xy), 0);
  if (a.a <= 1.0e-6) { o = vec4(0.0, 128.0 / 255.0, 128.0 / 255.0, 0.0); return; }
  float op = a.r / a.a;
  vec2 d = a.r > 1.0e-7 ? a.gb / a.r : vec2(0.0);
  float l = length(d);
  if (l > 1.0) d /= l;
  o = vec4(sqrt(clamp(op, 0.0, 1.0)), (d * 127.0 + 128.0) / 255.0, 1.0);
}
`;function ch(e,t,n,r={}){let i=r.pad??1,a=n.width-2*i,o=n.height-2*i,s=!!t.floatTargets,c=Math.min(t.maxTextureSize,8192),l=null,u=null,d=null,f=null,p=/* @__PURE__ */ new Int32Array(4),m=/* @__PURE__ */ new Float32Array(2),h=/* @__PURE__ */ new Float32Array(4),g={tex:null,x:0,y:0,w:0,h:0,rev:0},_=!1;function v(){l||(l=lr(e,cr,oh,`sky.add`),l.use(),e.uniform1i(l.loc.u_tex,0),e.uniform1i(l.loc.u_dir,1),u=lr(e,cr,sh,`sky.resolve`),u.use(),e.uniform1i(u.loc.u_acc,0))}return{ok:s,get map(){return g.tex?g:null},get building(){return _},get bytes(){return(d?d.width*d.height*4:0)+(f?f.width*f.height*8:0)},begin(t,n,r,i,a,o){if(!s||!(r>0&&i>0)||r>c||i>c)return!1;v();let l=!!d&&d.width===r&&d.height===i&&g.x===t&&g.y===n;if(!(a&&l&&g.tex))d&&(d.width!==r||d.height!==i)&&(d.dispose(),d=null),d||=gr(e,{width:r,height:i,attachments:[{}]}),o&&l||(g.tex=null),g.x=t,g.y=n,g.w=r,g.h=i,p[0]=0,p[1]=0,p[2]=r,p[3]=i;else{let e=a,t=Math.max(0,Math.floor(e[0])),n=Math.max(0,Math.floor(e[1]));p[0]=t,p[1]=n,p[2]=Math.max(0,Math.min(r,Math.ceil(e[0]+e[2]))-t),p[3]=Math.max(0,Math.min(i,Math.ceil(e[1]+e[3]))-n)}return f&&(f.width!==r||f.height!==i)&&(f.dispose(),f=null),(f||=gr(e,{width:r,height:i,attachments:[{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}]})).bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(p[0],p[1],p[2],p[3]),e.clearBufferfv(e.COLOR,0,h),e.disable(e.SCISSOR_TEST),_=!0,!0},add(t,n,r,s,c,u){if(!_||!f||!l)return;let d=r-g.x,h=s-g.y,v=Math.max(p[0],d),y=Math.max(p[1],h),b=Math.min(p[0]+p[2],d+a),x=Math.min(p[1]+p[3],h+o);b<=v||x<=y||(f.bind(),e.enable(e.SCISSOR_TEST),e.scissor(v,y,b-v,x-y),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),l.use(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.uniform2i(l.loc.u_org,d,h),m[0]=a,m[1]=o,e.uniform2fv(l.loc.u_view,m),m[0]=1/Math.max(1,c),m[1]=1/Math.max(1,u),e.uniform2fv(l.loc.u_ramp,m),e.uniform1i(l.loc.u_pad,i),_r(e),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST))},finish(){!_||!f||!d||!u?_=!1:(d.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(p[0],p[1],p[2],p[3]),u.use(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,f.tex[0]),_r(e),e.disable(e.SCISSOR_TEST),f.dispose(),f=null,_=!1,g.tex=d.tex[0],g.rev=g.rev+1|0)},cancel(){f&&=(f.dispose(),null),_=!1},release(){f&&=(f.dispose(),null),d&&=(d.dispose(),null),g.tex=null,g.w=0,g.h=0,_=!1},dispose(){f&&f.dispose(),d&&d.dispose(),f=null,d=null,g.tex=null,_=!1,l&&e.deleteProgram(l.program),u&&e.deleteProgram(u.program),l=null,u=null}}}const lh={high:512,med:216,low:125},uh=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAux;
uniform sampler2D u_gAlbedo;
uniform ivec2 u_anchor;      // world-anchoring offset (0/1 per axis)
uniform vec4  u_z;           // x zNear, y zFar, z zFrame, w farGain
uniform vec4  u_glow;        // xy centre (buffer px), z 1/radius x (px), w glow weight
uniform vec4  u_glowB;       // x 1/radius y (px), y weight of source 2 (0 = none), zw centre of source 2 (buffer px)
uniform vec2  u_glowC;       // source 2: 1/radius x, 1/radius y
uniform vec4  u_glowD;       // source 3 (a third sky gap): x weight (0 = none), yz centre (buffer px)
uniform vec2  u_glowE;       // source 3: 1/radius x, 1/radius y
uniform float u_glowPow;     // exponent on d²: 1 = gaussian, 2 = flat-topped with steeper sides
uniform vec4  u_k;           // x kOcc, y kSky, z skyLum, w 1/KMAX
uniform float u_midOcc;      // extinction scale of layers inside the volume
uniform sampler2D u_gMat;    // r = material id
uniform ivec2 u_open;        // the ids of materials with shafts: false, 32 to a word: such px are not there for the light (0, 0: none)
out vec4 o_color;
${_n}
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  float S = 0.0, K = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = clamp(base + ivec2(i, j), ivec2(0), size - 1);
    if (u_open != ivec2(0) && materialOff(u_open, int(texelFetch(u_gMat, p, 0).r * 255.0 + 0.5))) continue;
    float z = texelFetch(u_gAux, p, 0).r;
    if (z < 0.002) z = 1.0;                                   // empty = sky
    vec2 d = (vec2(p) + 0.5 - u_glow.xy) * vec2(u_glow.z, u_glowB.x);
    float gs = exp(-pow(dot(d, d), u_glowPow));
    if (u_glowB.y > 0.0) { vec2 d2 = (vec2(p) + 0.5 - u_glowB.zw) * u_glowC; gs = min(gs + u_glowB.y * exp(-dot(d2, d2)), 1.0); }
    if (u_glowD.x > 0.0) { vec2 d3 = (vec2(p) + 0.5 - u_glowD.yz) * u_glowE; gs = min(gs + u_glowD.x * exp(-dot(d3, d3)), 1.0); }
    float g = mix(1.0, gs, u_glow.w);
    if (u_k.z > 0.0) {
      vec3 a = texelFetch(u_gAlbedo, p, 0).rgb;
      g *= mix(1.0, dot(a * a, vec3(0.2126, 0.7152, 0.0722)), u_k.z);
    }
    if (z >= u_z.y) { S += g; K += u_k.y; }
    else if (z > u_z.x) {
      float r = (z - u_z.x) / (u_z.y - u_z.x);
      S += g * u_z.w * r * r; K += u_k.x * u_midOcc * (1.0 - r) * (1.0 - r);
    } else if (z >= u_z.z) { K += u_k.x; }
  }
  o_color = vec4(S * 0.25, sqrt(K * 0.25 * u_k.w), 0.0, 1.0);
}`,dh=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAPS ${e}
uniform sampler2D u_src;      // mask (stage 0) or (L, T) of the previous stage
uniform vec2  u_srcTexel;     // 1 / size of the anchored half-res textures
uniform vec2  u_anchor;       // world-anchoring offset of those textures (buffer px)
uniform vec2  u_fragOff;      // buffer px = gl_FragCoord.xy * 2 + u_fragOff
uniform vec3  u_light;        // radial: xy = origin (buffer px), z = 1 · parallel: xy = unit vector toward the light, z = 0
uniform vec4  u_march;        // x step (px), y decay per tap, z emission per tap (stage 0), w KMAX
uniform float u_soft;         // penumbra: cone width per px of distance (stages 1, 2 read mips)
${t===2?`
uniform vec3  u_color;        // colour × intensity
uniform vec4  u_streak;       // x 1/scale, y contrast, z dust amount, w motes amount
uniform vec4  u_phase;        // xyz = beam octave phases, w = dust phase
uniform vec4  u_ref;          // x reference radius (px), yz = lateral origin of the beam pattern (px), w time (s)
uniform vec2  u_breathe;      // x amplitude, y phase (2π t / period)
uniform float u_turn;         // 2π / the loop, or 0: in a loop the motes twinkle and sway in whole turns of it and do not rise
uniform vec2  u_camera;
uniform float u_bars;         // 1 = env.shafts.bars: output the transmittance toward the light, no beam structure

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(h21(ivec2(int(i), 77)), h21(ivec2(int(i) + 1, 77)), u);
}
float vnoise2(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}
float turns(float w) { return u_turn > 0.0 ? u_turn * max(1.0, floor(w / u_turn + 0.5)) : w; }`:``}
out vec4 o_color;
void main() {
  vec2 bufPx = gl_FragCoord.xy * 2.0 + u_fragOff;
  vec2 toL; float maxT;
  if (u_light.z > 0.5) { vec2 d = u_light.xy - bufPx; maxT = length(d); toL = d / max(maxT, 1.0e-3); }
  else { toL = u_light.xy; maxT = 1.0e9; }
  float L = 0.0, T = 1.0, w = 1.0;
  for (int j = 0; j < TAPS; j++) {
    float t = (float(j)${t===0?` + 0.5`:``}) * u_march.x;
    if (t > maxT) break;
${t===0?`
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, 0.0);`:`
    // cone: segments farther from the pixel are read from a wider footprint (mip) → penumbrae widen with distance
    float lod = j == 0 ? 0.0 : log2(max(u_soft * (t + 0.5 * u_march.x), 1.0));
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, lod);`}
${t===0?`
    L += T * w * s.r * u_march.z;
    T *= exp(-s.g * s.g * u_march.w * u_march.x);`:`
    L += T * w * s.r;
    T *= s.g;`}
    w *= u_march.y;
  }
${t===2?`
  // ---- beam structure: 1D noise of the lateral coordinate (constant along each ray)
  float a, r;
  if (u_light.z > 0.5) { vec2 rel = bufPx - u_light.xy; r = length(rel); a = atan(rel.x, rel.y) * u_ref.x; }
  else { vec2 rel = bufPx - u_ref.yz; a = dot(rel, vec2(-toL.y, toL.x)); r = 400.0 - dot(rel, toL); }
  a *= u_streak.x;
  float b = 0.46 * vnoise1(a + u_phase.x) + 0.24 * vnoise1(a * 2.37 + u_phase.y) + 0.30 * vnoise1(a * 0.41 + u_phase.z);
  float beam = smoothstep(0.30, 0.70, b);
  float f = 1.0 + u_streak.y * (beam * 2.0 - 1.0);
  // per-beam breathing: same slow period everywhere, phase varies smoothly across the beams
  if (u_breathe.x > 0.0) f *= 1.0 + u_breathe.x * sin(u_breathe.y + 12.566 * vnoise1(a * 0.37 + 5.3));
  // ---- dust density: very low frequency, sliding slowly down the beams
  f *= 1.0 + u_streak.z * (vnoise2(vec2(a * 0.7 + 9.0, r * 0.009 - u_phase.w)) - 0.5) * 1.6;
  // ---- motes: sparse soft specks that twinkle inside the light
  float m = 0.0;
  if (u_streak.w > 0.0) {
    vec2 mp = (bufPx + u_camera * 0.6 + vec2(sin(u_ref.w * turns(0.23)) * 3.0, u_turn > 0.0 ? 0.0 : -u_ref.w * 1.6)) / 11.0;
    ivec2 ci = ivec2(floor(mp)); float hs = h21(ci);
    if (hs < 0.28) {
      vec2 c = 0.2 + 0.6 * vec2(h21(ci + ivec2(13, 57)), h21(ci + ivec2(91, 7)));
      float tw = 0.5 + 0.5 * sin(u_ref.w * turns(0.7 + hs * 7.0) + hs * 140.0);
      m = smoothstep(1.7, 0.4, length(fract(mp) - c) * 11.0) * tw * tw * tw * u_streak.w * 3.0;
    }
  }
  if (u_bars > 0.5) { L = T; f = 1.0; m = 0.0; }
  o_color = vec4(u_color * max(L * (f + m), 0.0), L);`:`
  o_color = vec4(L, T, 0.0, 1.0);`}
}`,fh=[.5,-.35],ph=[.35,.94],mh=[1,1,1],hh=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,gh=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
${_i}
uniform sampler2D u_hdr;
uniform sampler2D u_gAux;
uniform ivec2 u_anchor;      // world-anchoring offset 0..7
uniform vec4  u_p;           // x threshold, y 1/knee, z emissive weight, w sky weight
uniform float u_max;
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = base + ivec2(i, j);
    if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) continue;
    vec4 h = textureLod(u_hdr, (vec2(p) + 0.5) / vec2(size), 0.0);
    vec3 c = h.rgb;
    vec2 ze = texelFetch(u_gAux, p, 0).rg;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    // (a = 2: an unlit px, 4 and more: one that keeps to its ramp. Its value is a tone, not light: only its emissive byte blooms)
    float k = flagIn(h.a) > 1.5 ? 0.0 : clamp((lum - u_p.x) * u_p.y, 0.0, 1.0);
    float w = max(k * k * (3.0 - 2.0 * k), clamp(ze.g * u_p.z, 0.0, 1.0));
    if (ze.r > 0.985 || ze.r < 0.002) w *= u_p.w;
    acc += min(max(c, vec3(0.0)), vec3(u_max)) * w;
  }
  o_color = vec4(acc * 0.25, 1.0);
}`,_h=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,eg=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows — the smooth glow is added here
${_h}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,tg=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

${ia}
${la}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 → 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${_h}
layout(location = 0) out vec4 o_color;
layout(location = 1) out vec4 o_level;
// states 0..3 = levels 0, ½ (only with u_q.z), 1, 2 quanta; a state holds x in [LO, HI)
const float LVL[4] = float[4](0.0, 0.5, 1.0, 2.0);
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), size = textureSize(u_src, 0);
  vec3 b = texelFetch(u_src, ip, 0).rgb;
  float bl = max(max(b.r, b.g), b.b), x = bl / u_q.x;
  // the pixel's own layer: its Bayer threshold moves the level edges (a dithered seam on the layer, not a ring)
  float zb = floor(texelFetch(u_gAux, ip, 0).r * 255.0 + 0.5);
  bool far = zb > u_dw.w;
  float thr = bayer4(ip + u_clsAnchor[scrollClass(zb)]);
  x += (thr - 0.5) * (far ? u_dw.x : u_dw.y);
  bool hf = u_q.z > 0.5;
  float t0 = hf ? 0.25 : 0.5, t1 = hf ? 0.75 : 0.5;         // without the half level state 1 is empty
  int st = x < t0 ? 0 : x < t1 ? 1 : x < 1.5 ? 2 : 3;
  ivec2 pp = ip + u_shift;
  if (u_shift.x < 9000 && pp.x >= 0 && pp.y >= 0 && pp.x < size.x && pp.y < size.y) {
    int prev = int(floor(texelFetch(u_prev, pp, 0).r * 3.0 + 0.5));
    if (prev != 1 || hf) {
      // the remembered state holds while x stays within its range widened by the hysteresis
      float lo = prev == 0 ? -1.0 : prev == 1 ? t0 : prev == 2 ? t1 : 1.5;
      float hi = prev == 0 ? t0 : prev == 1 ? t1 : prev == 2 ? 1.5 : 1.0e9;
      float mlo = u_q.y * (prev == 3 ? 1.0 : hf ? 0.5 : 1.0), mhi = u_q.y * (prev == 2 ? 1.0 : hf ? 0.5 : 1.0);
      if (x >= lo - mlo && x < hi + mhi) st = prev;
    }
  }
  float lvl = LVL[st];
  vec3 gw = glowAt();
  if (far && u_dw.z > 0.0) {                                 // the lights' glow over a far layer: ordered steps, layer-anchored
    float gm = max(max(gw.r, gw.g), gw.b);
    gw *= gm > 1.0e-5 ? floor(gm / u_dw.z + 0.5 + (thr - 0.5) * u_gsd) * u_dw.z / gm : 0.0;
  }
  o_color = vec4((bl > 1.0e-5 ? b * (lvl * u_q.x / bl) : vec3(0.0)) + gw, 1.0);
  o_level = vec4(float(st) / 3.0, 0.0, 0.0, 1.0);
}`,ng=Object.freeze({}),rg=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,ig=1<<29,ag=Object.freeze([`final`,`prelut`,`albedo`,`depth`,`normal`,`emissive`,`occluder`,`scene`,`sun`,`gi`,`shafts`,`fog`,`light`,`lightstops`,`hdr`,`bloom`,`ramp`,`scan`,`haze`,`material`,`occlusion`,`shadow`]);Object.freeze([`sun`,`gi`,`shafts`,`bloom`]);const og={sun:function(e,t,n){let r=b(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=n.depth||di,a=lp(i),o=_f(i),s=gf(r),c=np(r),l=Math.ceil((i.playMin-.004)*255),u=Math.floor((i.playMax+.02)*255),d=i.bgStart-.02,f=i.bgStart+.01,p=[i.Z.WALL+.015,i.bgStart],m=gr(e,{width:n.width,height:n.height,attachments:[{filter:e.NEAREST}]}),h=gr(e,{width:n.width,height:n.height,attachments:[{internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST}]}),g=lr(e,cr,dp(a,s),`sun.dilate`),_=lr(e,cr,up(a,s),`sun.mapDilate`),v={},y=`high`,x={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST},S=Math.min(t&&t.maxTextureSize||4096,8192),C=null,w=null,T=0,D=0,O=0,k=0,A=!1,j=NaN,M=NaN,N=/* @__PURE__ */ new Int32Array(64),P=0,F=new Int32Array([0,0,-1,-1]),ee=/* @__PURE__ */ new Int32Array(4),I=mr(e,{width:1,height:1,data:new Uint8Array([0,0]),...x}),L={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:I,unit:2},u_mapRect:F,u_toLight:/* @__PURE__ */ new Float32Array(2),u_gMat:{tex:I,unit:3},u_noCast:gn(`cast`)},R={u_map:{tex:null,unit:0},u_toLight:L.u_toLight},z={u_gAux:{tex:null,unit:0},u_occ:{tex:h.tex[0],unit:1},u_map:{tex:I,unit:2},u_mapOcc:{tex:I,unit:3},u_gMat:{tex:I,unit:4},u_noCast:L.u_noCast,u_mapRect:F,u_camera:/* @__PURE__ */ new Float32Array(2),u_toLight:L.u_toLight,u_shadow:/* @__PURE__ */ new Float32Array(4),u_range:/* @__PURE__ */ new Float32Array(4),u_strength:1,u_clampZ:i.Z.HERO,u_cookie:/* @__PURE__ */ new Float32Array(4),u_drift:/* @__PURE__ */ new Float32Array(4),u_cast:/* @__PURE__ */ new Float32Array(4),u_soak:/* @__PURE__ */ new Float32Array(2),u_castFar:/* @__PURE__ */ new Float32Array(3),u_castTop:192,u_form:/* @__PURE__ */ new Float32Array(2),u_formRun:1,u_actor:1e4,u_cloud:/* @__PURE__ */ new Float32Array(4),u_clsScroll:/* @__PURE__ */ new Int32Array(16),u_clsPar:(/* @__PURE__ */ new Float32Array(16)).fill(1),u_clsZ:(/* @__PURE__ */ new Float32Array(8)).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},B=(/* @__PURE__ */ new Float32Array(8)).fill(-10),te=(/* @__PURE__ */ new Float32Array(16)).fill(1),V=/* @__PURE__ */ new Int32Array(16),H=null,U=0,W=null,ne=()=>W||={copy:lr(e,`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;
out vec4 o_color;
void main() { o_color = texelFetch(u_map, ivec2(gl_FragCoord.xy), 0); }`,`sun.maskCopy`),solid:lr(e,`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,pp(a),`sun.liveSolid`),shade:lr(e,`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gMat;     // b = share of the key taken
out vec4 o_color;
void main() {
  float k = texelFetch(u_gMat, ivec2(gl_FragCoord.xy), 0).b;
  if (k <= 0.0) discard;
  o_color = vec4(1.0 - k, 1.0 - k, 1.0, 1.0);
}`,`sun.liveShade`)},G={u_off:/* @__PURE__ */ new Int32Array(2),u_rect:/* @__PURE__ */ new Float32Array(4),u_bufSize:/* @__PURE__ */ new Float32Array(2)},K={u_map:{tex:null,unit:0}},re={u_albedo:{tex:null,unit:0},u_aux:{tex:null,unit:1},u_map:{tex:null,unit:2},u_gMat:{tex:null,unit:3},u_noCast:L.u_noCast,...G},ie={u_gMat:{tex:null,unit:0},u_rect:G.u_rect,u_bufSize:G.u_bufSize},ae=new Float32Array([1]),oe=(e,t,n,r,i,a)=>{let o=G;o.u_off[0]=e,o.u_off[1]=t,o.u_rect[0]=e,o.u_rect[1]=t,o.u_rect[2]=e+n,o.u_rect[3]=t+r,o.u_bufSize[0]=i,o.u_bufSize[1]=a},se=(e,t,n,r)=>{if(P>=16){A=!0;return}let i=P++*4;N[i]=e,N[i+1]=t,N[i+2]=n,N[i+3]=r},ce=e=>e.shown&&e.casts&&e.px===1&&e.py===1&&e.x<O+T&&e.y<k+D&&e.x+e.w>O&&e.y+e.h>k;function le(t){let n=t.live,r=0,i=0;if(n)for(let e=0;e<n.length;e++)ce(n[e])&&(i++,r=Math.imul(r^t.liveRev*64+e+1,16777619)&0x3fffffff|1);if(r!==U&&(U=r,A=!0),r===0||!n)return H&&=(H.dispose(),null),!1;H&&i>1!=(H.depth!==null)&&(H.dispose(),H=null),H||(H=gr(e,{width:T,height:D,depth:i>1,attachments:[x]}),A=!0);for(let e=0;e<n.length;e++){let t=n[e];t.castEpoch!==t.epoch&&ce(t)&&(t.castEpoch=t.epoch,se(t.x-O,t.y-k,t.w,t.h))}return!0}function ue(t,n){let r=ne(),i=H;i.bind(),e.enable(e.SCISSOR_TEST);for(let a=0,o=n?1:P;a<o;a++){let o=n?0:Math.max(0,N[a*4]),s=n?0:Math.max(0,N[a*4+1]),c=n?T:Math.min(T,N[a*4]+N[a*4+2]),l=n?D:Math.min(D,N[a*4+1]+N[a*4+3]);if(!(c<=o||l<=s)){e.scissor(o,s,c-o,l-s),K.u_map.tex=C,r.copy.use(),r.copy.set(K),_r(e),i.depth&&(e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.DEPTH,0,ae));for(let n=0;n<t.length;n++){let i=t[n],a=i.x-O,u=i.y-k;!i.t||!ce(i)||a>=c||u>=l||a+i.w<=o||u+i.h<=s||(oe(a,u,i.w,i.h,T,D),re.u_albedo.tex=i.t.albedo,re.u_aux.tex=i.t.aux,re.u_map.tex=C,re.u_gMat.tex=i.t.mat,r.solid.use(),r.solid.set(re),e.drawArrays(e.TRIANGLE_STRIP,0,4))}i.depth&&(e.disable(e.DEPTH_TEST),e.depthMask(!1))}}e.disable(e.SCISSOR_TEST)}function de(t,r){let i=n.width,a=n.height,o=0,s=0;for(let e=0;e<t.length;e++){let n=t[e];n.shade&&n.seen&&n.shown&&(i=Math.min(i,n.bx),a=Math.min(a,n.by),o=Math.max(o,n.bx+n.w),s=Math.max(s,n.by+n.h))}if(o<=i||s<=a)return;let c=ne().shade;c.use(),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.DST_COLOR,e.ZERO),oe(i,a,o-i,s-a,n.width,n.height),ie.u_gMat.tex=r,c.set(ie),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.disable(e.BLEND)}let q=t=>{let n=t in hf?t:`high`;return v[n]||(v[n]=lr(e,`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,fp(hf[n],n===`low`?1:2,i,s),`sun.`+n))};return q(y),{render(t){let n=(t.env||{}).sun||{},a=n.cookie||{},o=n.cast||mp;if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0),n.enabled===!1||!t.gAux)return m.bind(),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),m.tex[0];let c=n.dir||em,l=+c[0]||0,u=+c[1]||0,v=Math.hypot(l,u);v<1e-6?(l=0,u=1):(l/=v,u/=v),z.u_toLight[0]=-l,z.u_toLight[1]=-u;let b=t.camera;z.u_camera[0]=b?Math.floor(b.x):0,z.u_camera[1]=b?Math.floor(b.y):0;let x=nm(n.shadowLength,90*r),S=n.farFade||p;z.u_shadow[0]=x,z.u_shadow[1]=nm(n.bias,.012),z.u_shadow[2]=nm(n.slack,.75),z.u_shadow[3]=Math.max(0,nm(n.softness,.5)),z.u_range[0]=nm(n.maxDist,48*r),z.u_range[1]=nm(n.casterMin,.24),z.u_range[2]=Math.min(nm(S[0],p[0]),d),z.u_range[3]=Math.min(Math.max(nm(S[1],p[1]),z.u_range[2]+.001),f),z.u_clampZ=nm(n.casterClamp,i.Z.HERO),z.u_strength=x>0?Math.min(1,Math.max(0,nm(n.shadowStrength,1))):0;let ee=o.enabled!==!1&&!!t.gAlbedo,U=o.soak||gp;z.u_cast[0]=ee?Math.min(24*s,Math.max(0,nm(o.dist,160*r))):0,z.u_cast[1]=Math.min(1,Math.max(0,nm(o.floor,.2))),z.u_cast[2]=Math.max(0,nm(o.spread,.06)),z.u_cast[3]=Math.min(1,Math.max(0,nm(a.far,0))),z.u_soak[0]=Math.max(0,nm(U[0],2.5)),z.u_soak[1]=Math.max(z.u_soak[0],nm(U[1],6));let W=o.near||_p;z.u_castFar[0]=Math.min(1,Math.max(z.u_cast[1],nm(o.floorFar,.55))),z.u_castFar[1]=Math.max(0,nm(W[0],40*r)),z.u_castFar[2]=Math.max(z.u_castFar[1],nm(W[1],88*r)),z.u_castTop=Math.max(0,Math.min(z.u_cast[0],nm(o.topDist,z.u_cast[0]))),z.u_form[0]=Math.max(0,Math.min(z.u_cast[0],nm(o.casterDist,48*r))),z.u_form[1]=+(o.self===!1),z.u_formRun=Math.max(0,nm(o.casterThrow,typeof o.casterDist==`number`?0:1)),z.u_actor=Math.max(0,nm(o.actorDist,1e4));let ne=Math.max(4,nm(a.scale,140*r)),G=Math.min(.98,Math.max(.02,nm(a.coverage,.55))),K=E(nm(a.fps,12),t.loop),re=+t.time||0,ie=K>0?Math.floor(re*K+1e-6)/K:re,ae=a.wind||tm,oe=Math.hypot(ae[0],ae[1])||1,se=ls(t,nm(a.speed,0))*ie/ne;z.u_cookie[0]=1/ne,z.u_cookie[1]=Math.min(1,Math.max(0,nm(a.contrast,0))),z.u_cookie[2]=.5+(.5-G)*.55,z.u_cookie[3]=.004+.03*Math.max(0,nm(a.softness,.5)),z.u_drift[0]=-(ae[0]/oe)*se,z.u_drift[1]=-(ae[1]/oe)*se,z.u_drift[2]=ae[1]/oe*se*.6+11.3,z.u_drift[3]=-(ae[0]/oe)*se*.45+4.7;let ce=a.kind===`cloud`;if(z.u_cloud[0]=+!!ce,ce){let e=ls(t,nm(a.speed,0))*re;z.u_cookie[2]=function(e){let t=Math.min(1,Math.max(0,e))*10,n=Math.min(9,Math.floor(t));return op[n]+(op[n+1]-op[n])*(t-n)}(G),z.u_cloud[1]=Math.min(8,Math.max(.25,nm(a.aspect,1.5))),z.u_cloud[2]=Math.min(8,Math.max(.25,nm(a.farAspect,3))),z.u_cloud[3]=.03*Math.max(0,nm(a.softness,.5)),z.u_drift[0]=ae[0]/oe*e,z.u_drift[1]=ae[1]/oe*e;let n=t.cls;n?(z.u_clsScroll=n.scroll,z.u_clsPar=n.par,z.u_clsZ=n.z,z.u_clsWorld=n.world,z.u_clsSky=n.sky,z.u_clsCount=n.count):(V[0]=z.u_camera[0]-1,V[1]=z.u_camera[1]-1,z.u_clsScroll=V,z.u_clsPar=te,z.u_clsZ=B,z.u_clsWorld=0,z.u_clsSky=-1,z.u_clsCount=1)}let fe=!!C&&!!w,pe=fe&&le(t);pe&&(A||P>0)&&ue(t.live,A);let me=pe&&H?H.tex[0]:C;if(fe&&w&&(A||j!==z.u_toLight[0]||M!==z.u_toLight[1]))A=!1,P=0,j=z.u_toLight[0],M=z.u_toLight[1],R.u_map.tex=me,w.bind(),_.use(),_.set(R),_r(e);else if(fe&&w&&P>0){R.u_map.tex=me,w.bind(),_.use(),_.set(R),e.enable(e.SCISSOR_TEST);for(let t=0;t<P;t++){let n=Math.max(0,N[t*4]-s),r=Math.max(0,N[t*4+1]-s),i=Math.min(T,N[t*4]+N[t*4+2]+s),a=Math.min(D,N[t*4+1]+N[t*4+3]+s);i<=n||a<=r||(e.scissor(n,r,i-n,a-r),_r(e))}e.disable(e.SCISSOR_TEST),P=0}F[0]=z.u_camera[0]-1-O,F[1]=z.u_camera[1]-1-k,F[2]=fe?T-1:-1,F[3]=fe?D-1:-1;let he=fe&&w?w.tex[0]:I;z.u_gMat.tex=L.u_gMat.tex=t.gMat||I,z.u_cast[0]>.5&&(L.u_gAlbedo.tex=t.gAlbedo,L.u_gAux.tex=t.gAux,L.u_mapOcc.tex=he,h.bind(),g.use(),g.set(L),_r(e)),z.u_gAux.tex=t.gAux,z.u_map.tex=fe?me:I,z.u_mapOcc.tex=he,m.bind();let ge=q(t.quality||y);ge.use(),ge.set(z),_r(e),t.live&&t.live.length&&t.gMat&&de(t.live,t.gMat);for(let t=4;t>=0;t--)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null);return e.bindFramebuffer(e.FRAMEBUFFER,null),m.tex[0]},setCasterMap(t,n=0,r=0,i=0,a=0){return!t||!(n>0&&r>0)||n>S||r>S||t.length<n*r*2?(C&&e.deleteTexture(C),w&&w.dispose(),H&&H.dispose(),C=null,w=null,H=null,T=D=0,!1):(rp(t,n,r,0,0,n,r,c,l,u),ap(t,n,r,0,0,n,r,l,u),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!C||!w||n!==T||r!==D?(C&&e.deleteTexture(C),w&&w.dispose(),H&&=(H.dispose(),null),C=mr(e,{width:n,height:r,data:t,...x}),w=gr(e,{width:n,height:r,attachments:[x]}),T=n,D=r):(e.bindTexture(e.TEXTURE_2D,C),e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,r,e.RG,e.UNSIGNED_BYTE,t)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),O=i|0,k=a|0,A=!0,!0)},updateCasterMap(t,n,r,i,a,o,s=!0){if(!C||!w||n!==T||!t||t.length<T*D*2)return!1;if(Math.min(T,(r|0)+(a|0))<=Math.max(0,r|0)||Math.min(D,(i|0)+(o|0))<=Math.max(0,i|0))return!0;let d=s?c:0,f=Math.max(0,(r|0)-d),p=Math.max(0,(i|0)-d),m=Math.min(T,(r|0)+(a|0)+d),h=Math.min(D,(i|0)+(o|0)+d);return s&&(rp(t,T,D,f,p,m,h,c,l,u),ap(t,T,D,f,p,m,h,l,u,ee),ee[2]>ee[0]&&ee[3]>ee[1]&&(f=Math.min(f,ee[0]),p=Math.min(p,ee[1]),m=Math.max(m,ee[2]),h=Math.max(h,ee[3]))),e.bindTexture(e.TEXTURE_2D,C),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_ROW_LENGTH,T),e.pixelStorei(e.UNPACK_SKIP_PIXELS,f),e.pixelStorei(e.UNPACK_SKIP_ROWS,p),e.texSubImage2D(e.TEXTURE_2D,0,f,p,m-f,h-p,e.RG,e.UNSIGNED_BYTE,t),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),(s||H)&&se(f,p,m-f,h-p),!0},objZByte:o,get hasCasterMap(){return!!C},get casterMap(){return C?(hp.tex=C,hp.x=O,hp.y=k,hp):null},setQuality(e){y=e in hf?e:`high`,q(y)},get occluderTexture(){return h.tex[0]},dispose(){m.dispose(),h.dispose(),C&&e.deleteTexture(C),w&&w.dispose(),H&&H.dispose(),W&&(e.deleteProgram(W.copy.program),e.deleteProgram(W.solid.program),e.deleteProgram(W.shade.program)),e.deleteTexture(I),e.deleteProgram(g.program),e.deleteProgram(_.program);for(let t in v)e.deleteProgram(v[t].program)}}},gi:ih,shafts:function(e,t,n){let r=n.width,i=n.height,a=b(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.ceil(r/2),s=Math.ceil(i/2),c=o+1,l=s+1,u=ei(e,t),d={filter:e.LINEAR},f=gr(e,{width:c,height:l,attachments:[d]}),p=gr(e,{width:c,height:l,attachments:[{...u,...d}]}),m=gr(e,{width:c,height:l,attachments:[{...u,...d}]});for(let t of[p,m])e.bindTexture(e.TEXTURE_2D,t.tex[0]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D);e.bindTexture(e.TEXTURE_2D,null);let h=gr(e,{width:o,height:s,attachments:[{...u,...d}]}),g=lr(e,cr,uh,`shafts.mask`),_={},v=t=>_[t]||(_[t]=[0,1,2].map(n=>lr(e,`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,dh(t,n),`shafts.march${n}.${t}`))),y=`high`,x=e=>Math.max(3,Math.min(12,Math.round(Math.cbrt(e))));v(x(lh.high));let S={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_gMat:{tex:null,unit:2},u_open:gn(`shafts`),u_anchor:/* @__PURE__ */ new Int32Array(2),u_z:/* @__PURE__ */ new Float32Array(4),u_glow:/* @__PURE__ */ new Float32Array(4),u_k:/* @__PURE__ */ new Float32Array(4),u_midOcc:.15,u_glowB:/* @__PURE__ */ new Float32Array(4),u_glowC:/* @__PURE__ */ new Float32Array(2),u_glowD:/* @__PURE__ */ new Float32Array(4),u_glowE:/* @__PURE__ */ new Float32Array(2),u_glowPow:1},C={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/c,1/l]),u_anchor:/* @__PURE__ */ new Float32Array(2),u_fragOff:/* @__PURE__ */ new Float32Array(2),u_light:/* @__PURE__ */ new Float32Array(3),u_march:/* @__PURE__ */ new Float32Array(4),u_soft:0,u_color:/* @__PURE__ */ new Float32Array(3),u_streak:/* @__PURE__ */ new Float32Array(4),u_phase:/* @__PURE__ */ new Float32Array(4),u_ref:/* @__PURE__ */ new Float32Array(4),u_camera:/* @__PURE__ */ new Float32Array(2),u_breathe:/* @__PURE__ */ new Float32Array(2),u_turn:0,u_bars:0},w=/* @__PURE__ */ new Float32Array(13),T=null,D=null,O=null,k=null,A=null,j=null,M=[];return{render(t){let n=t.env||{},o=n.shafts||{},s=o.streak||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let c=hh(o.intensity,.75);if(o.enabled===!1||o.enabled===void 0&&!n.shafts||c<=0||!t.gAux)return w[0]=0,t.shaftBeam=w,h.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),h.tex[0];let l=t.camera,u=l?Math.floor(l.x):0,d=l?Math.floor(l.y):0,_=o.anchor===`screen`,b=_?0:u+1&1,T=_?0:d+1&1,D=t.loop>0?t.loop:0,O=+t.time||0,k=D>0?O-Math.floor(O/D)*D:O,A=E(hh(o.fps,12),D),j=A>0?Math.floor(k*A+1e-6)/A:k,M=hh(o.zNear,.5),N=Math.max(hh(o.zFar,.95),M+.01),P=!!o.bars,F=Math.min(1,Math.max(0,hh(o.occlusion,P?.7:.4))),ee=F*F*1,I=P?0:Math.min(1,1/Math.max(1,hh(o.sourceDepth,20*a))),L=o.source||n.sky&&n.sky.glow||null,R=n.well&&typeof n.well.x==`number`?n.well:null,z=R?hh(R.parallax,.25):0,B=t.cameraF?+t.cameraF.x||0:u,te=R?Math.floor(B*z):0,V=t.cameraF?+t.cameraF.y||0:d,H=R&&typeof R.y==`number`?R.y-Math.floor(V*z)+1:0;S.u_gAux.tex=t.gAux,S.u_gAlbedo.tex=t.gAlbedo||t.gAux,S.u_gMat.tex=t.gMat||t.gAux,S.u_anchor[0]=b,S.u_anchor[1]=T,S.u_z[0]=M,S.u_z[1]=N,S.u_z[2]=hh(o.zFrame,.2),S.u_z[3]=Math.max(0,hh(o.farGain,.9));let U=L?hh(L.radius,.6):.6;S.u_glow[0]=R?R.x-te+1:(L?hh(L.x,.5):.5)*r,S.u_glow[1]=H+(L?hh(L.y,0):0)*i,S.u_glow[2]=1/Math.max(1,U*i),S.u_glow[3]=L||R?Math.min(1,Math.max(0,hh(o.glowWeight,1))):0,S.u_glowB[0]=1/Math.max(1,(L?hh(L.radiusY,U):U)*i),S.u_glowPow=Math.min(4,Math.max(.5,L?hh(L.power,1):1));let W=o.sources&&o.sources.length?o.sources[0]:null;if(W&&S.u_glow[3]>0){let e=hh(W.radius,.3);S.u_glowB[1]=Math.max(0,hh(W.weight,.5)),S.u_glowB[2]=typeof W.worldX==`number`?W.worldX-Math.floor(B*(z||.25))+1:hh(W.x,.5)*r,S.u_glowB[3]=typeof W.worldY==`number`?W.worldY-Math.floor(V*(z||.25))+1:hh(W.y,0)*i,S.u_glowC[0]=1/Math.max(1,e*i),S.u_glowC[1]=1/Math.max(1,hh(W.radiusY,e)*i)}else S.u_glowB[1]=0;let ne=o.sources&&o.sources.length>1?o.sources[1]:null;if(ne&&S.u_glow[3]>0){let e=hh(ne.radius,.3);S.u_glowD[0]=Math.max(0,hh(ne.weight,.5)),S.u_glowD[1]=typeof ne.worldX==`number`?ne.worldX-Math.floor(B*(z||.25))+1:hh(ne.x,.5)*r,S.u_glowD[2]=typeof ne.worldY==`number`?ne.worldY-Math.floor(V*(z||.25))+1:hh(ne.y,0)*i,S.u_glowE[0]=1/Math.max(1,e*i),S.u_glowE[1]=1/Math.max(1,hh(ne.radiusY,e)*i)}else S.u_glowD[0]=0;S.u_k[0]=ee,S.u_k[1]=I,S.u_k[2]=t.gAlbedo?Math.max(0,hh(o.skyLum,0)):0,S.u_k[3]=1,S.u_midOcc=Math.max(0,hh(o.midOcclusion,P?0:.15)),f.bind(),g.use(),g.set(S),_r(e);let G=x(hh(o.samples,lh[t.quality]||lh[y]||lh.high)),K=v(G),re=Math.max(8,hh(o.density,1.5)*i)/(G*G*G),ie=Math.log(Math.min(1,Math.max(.5,hh(o.decay,.985))))*32/i,ae=P?!1:o.mode?o.mode===`radial`:!!o.origin;if(ae){let e=o.origin||fh;C.u_light[0]=hh(e[0],.5)*r,C.u_light[1]=hh(e[1],-.35)*i,C.u_light[2]=1}else{let e=o.dir||n.sun&&n.sun.dir||ph,t=+e[0]||0,r=+e[1]||0,i=Math.hypot(t,r);i<1e-6?(t=0,r=1):(t/=i,r/=i),C.u_light[0]=-t,C.u_light[1]=-r,C.u_light[2]=0}C.u_anchor[0]=b,C.u_anchor[1]=T;let oe=o.color||mh,se=c*.4;C.u_color[0]=hh(oe[0],1)*se,C.u_color[1]=hh(oe[1],1)*se,C.u_color[2]=hh(oe[2],1)*se;let ce=Math.max(3,s.count>0?r/s.count:hh(s.scale,36*a));C.u_streak[0]=1/ce,C.u_streak[1]=Math.min(1,Math.max(0,hh(s.contrast,.26))),C.u_streak[2]=Math.max(0,hh(o.noise,0)),C.u_streak[3]=Math.max(0,hh(o.motes,0));let le=ls(t,hh(s.speed,0))*j/ce+(R?0:u*hh(s.parallax,.1)/ce),ue=hh(s.sway,0)>0?hh(s.sway,0)*Math.sin(6.2831853*k/Math.max(1,cs(t,hh(s.swayPeriod,24))))/ce:0;C.u_phase[0]=le+ue+3.7,C.u_phase[1]=-le*1.7+ue*2.37+31.7,C.u_phase[2]=le*.45+ue*.41+7.3,C.u_phase[3]=ls(t,j*.06),C.u_turn=D>0?6.2831853/D:0,C.u_ref[0]=ae?Math.max(60,Math.hypot(C.u_light[0]-r/2,C.u_light[1]-i/2)):1,C.u_ref[1]=R?S.u_glow[0]:r/2,C.u_ref[2]=i/2,C.u_ref[3]=k,C.u_breathe[0]=Math.max(0,hh(s.breathe,0)),C.u_breathe[1]=6.2831853*k/Math.max(.5,cs(t,hh(s.breathePeriod,6.5))),w[0]=1,w[1]=C.u_streak[0],w[2]=C.u_phase[0],w[3]=C.u_phase[1],w[4]=C.u_phase[2],w[5]=C.u_light[0],w[6]=C.u_light[1],w[7]=C.u_ref[1],w[8]=C.u_ref[2],w[9]=C.u_light[2],w[10]=C.u_ref[0],w[11]=C.u_breathe[0],w[12]=C.u_breathe[1],t.shaftBeam=w,C.u_camera[0]=u,C.u_camera[1]=d;let de=Math.max(0,hh(o.softness,P?0:.4));C.u_soft=de,C.u_bars=+!!P;let q=re;for(let t=0;t<3;t++){let n=t===0?p:t===1?m:h;C.u_src.tex=t===0?f.tex[0]:t===1?p.tex[0]:m.tex[0],C.u_fragOff[0]=t===2?0:-b,C.u_fragOff[1]=t===2?0:-T,C.u_march[0]=q,C.u_march[1]=Math.exp(ie*q),C.u_march[2]=1-Math.exp(-I*re),C.u_march[3]=1,n.bind(),K[t].use(),K[t].set(C),_r(e),t<2&&de>0&&(e.bindTexture(e.TEXTURE_2D,n.tex[0]),e.generateMipmap(e.TEXTURE_2D)),q*=G}for(let t=2;t>=0;t--)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null);return e.bindFramebuffer(e.FRAMEBUFFER,null),h.tex[0]},outWidth:o,outHeight:s,canFreeze:!!t.floatTargets,freezeBegin(t){let n=1,r=0,i=[];for(let e of t)i.push(r),n=Math.max(n,e.w),r+=e.h+2;return r=Math.max(1,r),T&&T.width===n&&T.height===r||(T&&T.dispose(),T=gr(e,{width:n,height:r,attachments:[{...u,...d}]})),D&&D.width===n&&D.height===r||(D&&D.dispose(),D=gr(e,{width:n,height:r,attachments:[{...u},{...u}]})),O&&O.width===n&&O.height===r||(O&&O.dispose(),O=gr(e,{width:n,height:r,attachments:[{...u}]})),A||(A=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;         // atlas texel of the render's texel (0, 0)
layout(location = 0) out vec4 o_sum;
layout(location = 1) out vec4 o_cnt;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_sum = texelFetch(u_src, t, 0);
  o_cnt = vec4(1.0);
}`,`shafts.freezeAdd`),k=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,`shafts.freezeMax`),j=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_sum;
uniform sampler2D u_cnt;
uniform sampler2D u_max;
uniform float u_peak;
uniform vec2 u_range;        // share of its cameras a layer pixel must be lit in: below x it keeps the mean, above y the peak
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float n = texelFetch(u_cnt, t, 0).r;
  vec4 mean = n > 0.5 ? texelFetch(u_sum, t, 0) / n : vec4(0.0);
  vec4 mx = max(texelFetch(u_max, t, 0), mean);
  // mean / max = how steadily this layer pixel is lit over the cameras that show it: a pixel lit at most of them
  // takes its brightest moment, one the light only brushes past keeps the low average (the union stays narrow)
  float r = mx.a > 1.0e-5 ? mean.a / mx.a : 0.0;
  o_color = mix(mean, mx, u_peak * smoothstep(u_range.x, u_range.y, r));
}`,`shafts.freezeEnd`)),M=t.map((e,t)=>({y:i[t],w:e.w,h:e.h})),e.disable(e.SCISSOR_TEST),e.disable(e.BLEND),e.clearColor(0,0,0,0),D.bind(),e.clear(e.COLOR_BUFFER_BIT),O.bind(),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),i},freezeAdd(t,n,r){let i=M[t];D&&A&&i&&(D.bind(),e.enable(e.SCISSOR_TEST),e.scissor(0,i.y,i.w,i.h),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(A.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h.tex[0]),e.uniform1i(A.loc.u_src,0),e.uniform2i(A.loc.u_off,n,i.y+r),_r(e),O&&k&&(O.bind(),e.scissor(0,i.y,i.w,i.h),e.blendEquation(e.MAX),e.useProgram(k.program),e.uniform1i(k.loc.u_src,0),e.uniform2i(k.loc.u_off,n,i.y+r),_r(e),e.blendEquation(e.FUNC_ADD)),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null))},freezeEnd(t,n=.15,r=.6){if(D&&T&&j&&O){T.bind(),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(j.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,D.tex[0]),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,D.tex[1]),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,O.tex[0]),e.uniform1i(j.loc.u_sum,0),e.uniform1i(j.loc.u_cnt,1),e.uniform1i(j.loc.u_max,2),e.uniform2f(j.loc.u_range,n,Math.max(r,n+.001)),e.enable(e.SCISSOR_TEST);for(let n=0;n<M.length;n++){let r=M[n];e.scissor(0,r.y,r.w,r.h),e.uniform1f(j.loc.u_peak,t?Math.min(1,Math.max(0,+t[n]||0)):0),_r(e)}e.disable(e.SCISSOR_TEST),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}},freezeRelease(){D&&=(D.dispose(),null),O&&=(O.dispose(),null),M=[]},get frozenTexture(){return T?T.tex[0]:null},get frozenWidth(){return T?T.width:0},get frozenHeight(){return T?T.height:0},setQuality(e){y=e in lh?e:`high`,v(x(lh[y]))},get maskTexture(){return f.tex[0]},dispose(){f.dispose(),p.dispose(),m.dispose(),h.dispose(),T&&=(T.dispose(),null),D&&=(D.dispose(),null),O&&=(O.dispose(),null),k&&e.deleteProgram(k.program),A&&e.deleteProgram(A.program),j&&e.deleteProgram(j.program),e.deleteProgram(g.program);for(let t in _)for(let n of _[t])e.deleteProgram(n.program)}}},bloom:function(e,t,n){let r=n.depth||di,i=n.width,a=n.height,o=b(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.min(1,o),c=Math.ceil((i+8)/8)*8,l=Math.ceil((a+8)/8)*8,u=[{...ei(e,t),filter:e.LINEAR}];if(t.floatTargets)try{let t=[{internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.UNSIGNED_INT_10F_11F_11F_REV,filter:e.LINEAR}];gr(e,{width:4,height:4,attachments:t}).dispose(),u=t}catch{}let d=(t,n)=>gr(e,{width:t,height:n,attachments:u}),f=d(c/2,l/2),p=d(c/4,l/4),m=d(c/8,l/8),h=d(c/2,l/2),g=d(i,a),_=d(c/4,l/4),v=new Float32Array([2/c,2/l]),y=new Float32Array([4/c,4/l]),x=new Float32Array([8/c,8/l]),S=lr(e,cr,ea(gh,t),`bloom.extract`),C=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;
uniform vec2 u_srcTexel;
out vec4 o_color;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel;
  vec3 c = textureLod(u_src, uv, 0.0).rgb * 4.0;
  c += textureLod(u_src, uv + vec2(-1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2(-1.0,  1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0,  1.0) * u_srcTexel, 0.0).rgb;
  o_color = vec4(c * 0.125, 1.0);
}`,`bloom.down`),w=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;      // kernel scale (1 = σ ≈ 2.8 source texels ≈ 11 px)
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);   // exp(-k² · 0.255)
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel, d = u_srcTexel * 2.0 * u_spread;
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    c += textureLod(u_src, uv + vec2(float(i), float(j)) * d, 0.0).rgb * w; ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,`bloom.downblur`),T=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;

uniform sampler2D u_l1;
uniform sampler2D u_l2;
uniform sampler2D u_l3;
uniform vec2 u_t1;           // texel sizes of the three levels
uniform vec2 u_t2;
uniform vec2 u_t3;
uniform vec3 u_w;            // weights: tight L1, tight L2, halo L3 (intensity folded in)
out vec4 o_color;
vec3 tap4(sampler2D s, vec2 uv, vec2 h) {   // 4 bilinear taps at ±half a texel = 3×3 tent
  return 0.25 * (textureLod(s, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, -h.y), 0.0).rgb
               + textureLod(s, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, h.y), 0.0).rgb);
}
void main() {
  vec2 uv = gl_FragCoord.xy * u_t1;
  vec3 c = tap4(u_l1, uv, u_t1 * 0.5) * u_w.x + tap4(u_l2, uv, u_t2 * 0.5) * u_w.y + tap4(u_l3, uv, u_t3 * 0.5) * u_w.z;
  o_color = vec4(c, 1.0);
}`,`bloom.combine`),E=lr(e,cr,eg,`bloom.resolve`),D=lr(e,cr,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define GLOW_LIGHTS 6

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;
uniform vec2 u_thr;          // soft threshold on the luminance of L2: x = start, y = 1 / width
uniform vec4 u_vsize;        // xy = virtual full-res size (px), zw = anchoring offset (buffer px = uv · size − anchor)
uniform int u_winN;          // > 0: only the source inside a window round one of these lights; 0 = everywhere
uniform vec4 u_win[GLOW_LIGHTS];   // xy = buffer px of a point light, z = window radius px, w = weight
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);
void main() {
  vec2 uv = gl_FragCoord.xy * u_srcTexel, d = u_srcTexel * u_spread;   // same resolution as L2: a blur, not a downsample
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    vec2 tuv = uv + vec2(float(i), float(j)) * d;
    vec3 t = textureLod(u_src, tuv, 0.0).rgb;
    float k = clamp((dot(t, vec3(0.2126, 0.7152, 0.0722)) - u_thr.x) * u_thr.y, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    if (u_winN > 0) {
      vec2 p = tuv * u_vsize.xy - u_vsize.zw;
      float m = 0.0;
      for (int q = 0; q < GLOW_LIGHTS; q++) {
        if (q >= u_winN) break;
        m = max(m, u_win[q].w * (1.0 - smoothstep(0.6 * u_win[q].z, u_win[q].z, distance(p, u_win[q].xy))));
      }
      k *= m;
    }
    c += t * (k * w); ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,`bloom.glow`),O=new Float32Array([1/c,1/l,0,0]),k=/* @__PURE__ */ new Float32Array(2),A={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:/* @__PURE__ */ new Float32Array(2),u_vsize:new Float32Array([c,l,0,0]),u_winN:0,u_win:/* @__PURE__ */ new Float32Array(24)},j=lr(e,cr,tg,`bloom.quant`),M={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.NEAREST},N=null;try{N=[gr(e,{width:i,height:a,attachments:[u[0],M]}),gr(e,{width:i,height:a,attachments:[u[0],M]})]}catch{N=null}let P=0,F=NaN,ee=NaN,I={u_src:{tex:g.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:/* @__PURE__ */ new Int32Array(2),u_q:/* @__PURE__ */ new Float32Array(3),u_glow:{tex:_.tex[0],unit:2},u_glowP:O,u_glowAnchor:k,u_gAux:{tex:null,unit:3},u_dw:/* @__PURE__ */ new Float32Array(4),u_gsd:0,u_clsAnchor:/* @__PURE__ */ new Int32Array(16),u_clsZ:(/* @__PURE__ */ new Float32Array(8)).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},L=Math.round(r.behind*255)+.5,R={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:/* @__PURE__ */ new Int32Array(2),u_p:/* @__PURE__ */ new Float32Array(4),u_max:6},z={u_src:{tex:null,unit:0},u_srcTexel:v,u_spread:1,u_anchor:/* @__PURE__ */ new Float32Array(2)},B={u_src:z.u_src,u_srcTexel:v,u_anchor:z.u_anchor,u_addGlow:0,u_glow:{tex:_.tex[0],unit:2},u_glowP:O,u_glowAnchor:k},te={u_l1:{tex:f.tex[0],unit:0},u_l2:{tex:p.tex[0],unit:1},u_l3:{tex:m.tex[0],unit:2},u_t1:v,u_t2:y,u_t3:x,u_w:/* @__PURE__ */ new Float32Array(3)},V=()=>(g.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0]);return{render(t,n){let r=(t.env||{}).bloom||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let c=rg(r.intensity,1.6);if(r.enabled===!1||c<=0||!n||!t.gAux)return V();let l=t.camera,u=l?Math.floor(l.x):0,d=l?Math.floor(l.y):0,b=((u-1)%8+8)%8,x=((d-1)%8+8)%8;R.u_hdr.tex=n,R.u_gAux.tex=t.gAux,R.u_anchor[0]=b,R.u_anchor[1]=x,R.u_p[0]=rg(r.threshold,.95),R.u_p[1]=1/Math.max(.001,rg(r.knee,.5)),R.u_p[2]=Math.max(0,rg(r.emissive,.8)),R.u_p[3]=Math.max(0,rg(r.sky,.1)),R.u_max=Math.max(.1,rg(r.max,6)),f.bind(),S.use(),S.set(R),_r(e),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let M=Math.max(0,rg(r.halo,.1));z.u_src.tex=f.tex[0],z.u_srcTexel=v,p.bind(),C.use(),C.set(z),_r(e),z.u_src.tex=p.tex[0],z.u_srcTexel=y,z.u_spread=Math.min(40,Math.max(8*s,rg(r.radius,10*o)))/22,m.bind(),w.use(),w.set(z),_r(e);let H=r.glow||ng,U=Math.max(0,rg(H.gain,1.8))*c;if(O[2]=U,k[0]=b,k[1]=x,U>0){A.u_src.tex=p.tex[0],A.u_srcTexel=y,A.u_spread=Math.min(40,Math.max(6*s,rg(H.radius,8*o)))/11.2,A.u_thr[0]=Math.max(0,rg(H.threshold,.02)),A.u_thr[1]=1/Math.max(.001,rg(H.knee,.04)),A.u_vsize[2]=b,A.u_vsize[3]=x;let n=0,r=H.points===!1?null:t.lights,c=Math.max(4,rg(H.window,10*o)),l=t.pointRampFrame===t.frame;if(r)for(let e=0;e<r.length&&n<6;e++){let t=r[e];if(t.kind!==1&&t.kind!==4||t.soft||t.shape?.land===!1||!(t.intensity>0)||t.x<-48||t.y<-48||t.x>i+48||t.y>a+48)continue;let o=n*4,s=Math.min(2.5,Math.max(.5,t.radius/96));A.u_win[o]=t.x,A.u_win[o+1]=t.y,A.u_win[o+2]=c*s,A.u_win[o+3]=Math.min(1,t.intensity)*(l&&typeof t.ramp==`number`?t.ramp:1),n++}A.u_winN=n,r&&n===0?O[2]=0:(_.bind(),D.use(),D.set(A),_r(e))}let W=Math.max(0,rg(r.tight,1.4));te.u_w[0]=c*W*.6,te.u_w[1]=c*W*.9,te.u_w[2]=c*M*3.5,h.bind(),T.use(),T.set(te),_r(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let ne=Math.max(0,rg(r.quant,.05));if(z.u_src.tex=h.tex[0],z.u_srcTexel=v,z.u_anchor[0]=b,z.u_anchor[1]=x,B.u_addGlow=ne>0&&N?0:1,g.bind(),E.use(),E.set(B),_r(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),t.bloomQuantized=!1,ne>0&&N){let n=N[P],i=N[1-P],a=u-F,o=d-ee,s=!(Math.abs(a)<=64&&Math.abs(o)<=64);I.u_prev.tex=i.tex[1],I.u_shift[0]=s?1e4:a,I.u_shift[1]=s?0:o,I.u_q[0]=ne,I.u_q[1]=Math.min(.45,Math.max(0,rg(r.hyst,.2))),I.u_q[2]=+(rg(r.half,0)>0);let c=t.cls;return I.u_gAux.tex=t.gAux,I.u_dw[0]=c?Math.min(1,Math.max(0,rg(r.ditherFar,0))):0,I.u_dw[1]=c?Math.min(1,Math.max(0,rg(r.dither,0))):0,I.u_dw[2]=c&&O[2]>0?Math.max(0,rg(H.step,0)):0,I.u_dw[3]=L,I.u_gsd=Math.min(1,Math.max(0,rg(H.stepDither,0))),c&&(I.u_clsAnchor=c.anchor,I.u_clsZ=c.z,I.u_clsWorld=c.world,I.u_clsSky=c.sky,I.u_clsCount=c.count),n.bind(),j.use(),j.set(I),_r(e),F=u,ee=d,P=1-P,t.bloomQuantized=!0,e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),n.tex[0]}return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),g.tex[0]},resetHistory(){F=NaN,ee=NaN},dispose(){for(let e of[f,p,m,_,h,g])e.dispose();if(N)for(let e of N)e.dispose();for(let t of[S,C,w,T,E,j,D])e.deleteProgram(t.program)}}}},sg={sun:!0,gi:!1,shafts:!1,bloom:!1},$=(e,t)=>typeof e==`number`&&e===e?e:t,cg=(e,t,n,r,i)=>{t&&t.length>=3?(e[0]=t[0],e[1]=t[1],e[2]=t[2]):(e[0]=n,e[1]=r,e[2]=i)},lg=Object.freeze({}),ug=[1,.55,.25],dg=[.4,.72,1],fg=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,pg=e=>e<=.0031308?e*12.92:Math.min(1,1.055*e**(1/2.4)-.055),mg=.5,hg=Object.freeze([.2,.2,.2]),gg=Object.freeze([1,1,1]),_g=.5,e_=Object.freeze({width:2,minThick:10,solid:.3}),t_=e=>.2126*e[0]+.7152*e[1]+.0722*e[2];let n_=!1;function r_(){let e=e=>new Float32Array(e);return{camF:/* @__PURE__ */ new Float64Array(2),camI:/* @__PURE__ */ new Int32Array(2),time:/* @__PURE__ */ new Float64Array(1),loop:0,pageLoop:0,cycles:null,skyTop:e(3),skyBottom:e(3),skyGlowColor:e(3),skyGlow:e(3),ambNear:e(3),ambFar:e(3),sunColor:e(3),sun:e(4),sunAt:e(4),gi:e(4),light:e(4),fogNear:e(3),fogFar:e(3),fog:e(4),fog2:e(4),shaft:e(3),gain:e(2),lightGain:.35,lampGain:0,grade:e(8),tint:e(3),opts:e(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:e(3),farAmbFar:e(3),farSun:e(3),frame:e(4),shaftCol:e(4),shaftQ:e(4),barA:e(4),barB:e(4),barC:e(4),barD:e(4),far:e(4),far2:e(4),misc:e(4),matK:e(4),warm:e(4),pt:e(4),ptT:e(3),ptV:e(3),ptOpt:e(4),ptN:e(2),floor:e(2),scat:e(4),airK:e(4),airH:e(4),airShow:0,airHeld:null,airAmount:0,ptTint:e(3),ptColor:e(4),ptNear:e(3),ptQ:e(4),spark:e(4),pool:e(4),ptDith:e(4),ptBreath:e(2),glowL:e(2),ptW:e(4),poolQ:e(4),ptArrive:-1,actor:e(4),toe:e(4),area:e(32),areaCount:0,areaCol:e(32),areaK:e(32),areaLv:e(24),areaNl:3,areaSky:1,rim:e(4),rimCol:e(4),rimK:e(4),rimP:e(4),playExt:Int32Array.of(-536870912,-536870912,ig,ig),fogL:e(12),fogLK:e(12),post:e(4),land:e(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:e(4),frz:e(4),frzBand:e(32),frzOverlay:!1,frzBeam:e(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:e(4),giSkyL:e(3),ambNear0:e(3),ambFar0:e(3),sunColor0:e(3),skyLv:e(4),skyRamp:e(12),toe2:e(4),ambL:e(12),screen:e(4),vig:e(4),vigCol:e(4),scan:e(1),window:e(4),flash:e(4),lenses:null,lensCount:0,noScreen:!1}}const i_=[.635,.32,.15],a_=[1.1,.42,.15],o_=.85;function s_(e,t,n,r,i){let a=b(r,i);t.loop=e.loop>0?+e.loop:t.pageLoop,t.cycles=e.cycles??null;let o=e.sky||lg,s=o.glow||lg;cg(t.skyTop,o.top,.03,.03,.03),cg(t.skyBottom,o.bottom,.05,.05,.05),cg(t.skyGlowColor,s.color,0,0,0),t.skyGlow[0]=$(s.x,.5),t.skyGlow[1]=$(s.y,.1),t.skyGlow[2]=$(s.radius,.6);let c=e.ambient||lg;cg(t.ambNear,c.near,.3,.3,.3),cg(t.ambFar,c.far,.4,.4,.4);let l=e.sun||lg,u=l.enabled===!1?0:$(l.intensity,e.sun?1:.6);cg(t.sunColor,l.color,1,1,1),t.sunColor[0]*=u,t.sunColor[1]*=u,t.sunColor[2]*=u;let d=.35,f=.94;l.dir&&l.dir.length>=2&&(d=+l.dir[0]||0,f=+l.dir[1]||0);let p=Math.sqrt(d*d+f*f);p<1e-6?(d=0,f=1):(d/=p,f/=p),t.sun[0]=-d,t.sun[1]=-f,t.sun[2]=$(l.wrap,.6),t.sun[3]=Math.min(1,Math.max(0,$(l.face,1)));let m=l.at,h=m?$(m.reach,0):0;t.sunAt[0]=m?$(m.x??m[0],0):0,t.sunAt[1]=m?$(m.y??m[1],0):0,t.sunAt[2]=+!!m,t.sunAt[3]=h>0?1/(h*h):0;let g=e.gi||lg;t.gi[0]=$(g.intensity,1),t.gi[1]=$(g.depthFalloff,2),t.gi[2]=$(g.normal,.7),t.gi[3]=$(g.dirSign,1),t.gain[0]=$(g.emissiveGain,1),t.gain[1]=$(g.bgGain,.3)*t.gain[0],t.lightGain=$(g.lightGain,.35);let _=e.grade||lg;t.light[0]=$(e.fgLight,.1),t.light[1]=$(e.emissiveGain,.5),t.light[2]=$(_.bands,0),t.light[3]=$(o.gain,1);let v=e.fog||lg;cg(t.fogNear,v.near,.21,.21,.21),cg(t.fogFar,v.far,.52,.52,.52),t.fog[0]=e.fog?$(v.density,.825):0,t.fog[1]=$(v.start,.46),t.fog[2]=$(v.heightFalloff,0),t.fog[3]=$(v.mist,0),t.fog2[0]=$(v.baseY,NaN),t.fog2[1]=1/Math.max(1,$(v.heightRange,i)),t.fog2[2]=1/Math.max(4,$(v.mistScale,90*a));let y=e.shafts||lg;t.shaft[0]=$(y.zNear,.5),t.shaft[1]=Math.max($(y.zFar,.95),t.shaft[0]+.01),t.shaft[2]=y.enabled===!1||y.enabled===void 0&&!e.shafts?0:$(y.gain,1),t.frzOverlay=y.overlay===`far`;let x=e.bloom||lg;t.grade[0]=$(_.exposure,1),t.grade[1]=$(_.contrast,1),t.grade[2]=$(_.saturation,1),t.grade[3]=Math.min(1,Math.max(0,$(_.dither,.03)));let S=e.dof;if(S&&typeof S==`object`&&S.enabled!==!1){let e=Math.max(.005,$(S.range,(di.playMax-di.playMin)*.5+.02));t.grade[4]=$(S.focus,(di.playMin+di.playMax)*.5),t.grade[5]=e,t.grade[6]=Math.min(1,Math.max(0,$(S.strength,.6))),t.grade[7]=1/e}else t.grade[4]=0,t.grade[5]=0,t.grade[6]=0,t.grade[7]=0;cg(t.tint,_.tint,1,1,1),t.palette=e.palette??null,t.paletteB=e.paletteB??null,t.opts[0]=Math.min(1,Math.max(0,$(_.shoulder,.6))),t.opts[1]=t.paletteB===null?0:Math.min(1,Math.max(0,$(e.paletteMix,0))),t.opts[2]=0,t.opts[3]=x.enabled===!1?0:$(x.gain,1),n&&(t.ctx=n,n.cls=t.cls,n.loop=t.loop);let C=e.well;if(t.skyGlowPar=0,t.skyGlowParY=0,C&&typeof C.x==`number`){let e=$(C.parallax,.25);t.cls&&t.cls.far>=0?(t.skyGlow[0]=C.x/r,t.skyGlowPar=e,typeof C.y==`number`&&(t.skyGlow[1]+=C.y/i,t.skyGlowParY=e)):(t.skyGlow[0]=(C.x-Math.floor(t.camF[0]*e))/r,typeof C.y==`number`&&(t.skyGlow[1]=(C.y-Math.floor(t.camF[1]*e))/i))}let w=t.darkMap,T=!!(w&&w.on&&w.data),E=Math.min(1,Math.max(0,$(e.dark,0)*Math.max(0,$(e.darkGain,1)))),k=T?E*w.mean:E,A=1-k;t.dark=E;let j=E;if(typeof e.darkFar==`number`){let n=Math.min(1,Math.max(0,e.darkFar*Math.max(0,$(e.darkFarGain,1)))),r=t.time[0],i=r-t.darkT;t.darkEnv!==e||!(i>=0)||i>1||t.loop>0?t.darkNow=n:i>0&&(t.darkNow+=(n-t.darkNow)*(1-Math.exp(-i*Math.max(0,$(e.darkFarRate,3.5)))),Math.abs(n-t.darkNow)<.002&&(t.darkNow=n)),t.darkT=r,t.darkEnv=e,j=Math.round(t.darkNow*500)/500}t.darkFar=j;let M=1-j,N=Math.min(1,Math.max(0,$(e.darkAmbient,.6))),P=1-N*k;n&&(n.skyScale=A),t.darkU[0]=E,t.darkU[1]=N,t.darkU[2]=A,t.darkU[3]=+!!T,cg(t.giSkyL,g.sky,0,0,0),t.giSkyL[0]*=A,t.giSkyL[1]*=A,t.giSkyL[2]*=A;for(let e=0;e<3;e++)t.ambNear0[e]=t.ambNear[e],t.ambFar0[e]=t.ambFar[e],t.sunColor0[e]=t.sunColor[e],t.farAmbNear[e]=t.ambNear[e]*M,t.farAmbFar[e]=t.ambFar[e]*M,t.farSun[e]=t.sunColor[e]*M,t.ambNear[e]*=P,t.ambFar[e]*=P,t.sunColor[e]*=A,t.fogNear[e]*=M,t.fogFar[e]*=M;t.shaft[2]*=M,t.light[3]*=M;let F=Math.max(0,$(g.far,.55))*M*t.gi[0];cg(t.giFar,g.sky,0,0,0),t.giFar[0]*=F,t.giFar[1]*=F,t.giFar[2]*=F,t.giFar[3]=t.cls&&t.cls.far>=0?1:0;let ee=e.frame&&(e.frame.length>=3?e.frame:e.frame.color);ee&&ee.length>=3?(cg(t.frame,ee,0,0,0),t.frame[3]=Math.min(.5,Math.max(.01,$(e.frame.length>=3?void 0:e.frame.z,t.frameZ0??di.frameZ)))):t.frame[3]=0;let I=y.streak||lg,L=$(y.intensity,.75)*.4;cg(t.shaftCol,y.color,1,1,1),t.shaftCol[0]*=L,t.shaftCol[1]*=L,t.shaftCol[2]*=L,t.shaftCol[3]=Math.min(1,Math.max(0,$(I.contrast,.26)));let z=l.farWellRange||lg;t.shaftQ[0]=Math.max(0,Math.round($(y.levels,3))),t.shaftQ[1]=Math.max(.001,$(y.levelTop,.9)),t.shaftQ[2]=$(z[0],.05),t.shaftQ[3]=Math.max($(z[1],.35),t.shaftQ[2]+.001);let B=y.bars&&t.shaft[2]>0&&L>0?typeof y.bars==`object`?y.bars:lg:null;if(B){let e=B.dir||y.dir||l.dir,n=.35,i=.94;e&&e.length>=2&&(n=+e[0]||0,i=+e[1]||0);let o=Math.sqrt(n*n+i*i);o<1e-6?(n=0,i=1):(n/=o,i/=o);let s=Math.max(1,$(B.width,14*a));t.barA[0]=Math.min(16,Math.max(1,Math.round($(B.count,3)))),t.barA[1]=s,t.barA[2]=Math.max(s+1,$(B.pitch,s*2.5)),t.barA[3]=Math.max(0,$(B.widen,0)),t.barB[0]=n,t.barB[1]=i,t.barB[2]=$(B.x,r*.5)+1,t.barB[3]=$(B.y,0)+1,t.barC[0]=Math.max(0,$(B.length,0)),t.barC[1]=Math.min(.9,Math.max(0,$(B.vary,.3))),t.barC[2]=Math.round($(B.seed,0))&1023,t.barC[3]=Math.min(16,Math.max(0,$(B.edge,0))),t.barD[0]=$(B.z,t.shaft[0]),t.barD[1]=Math.max(1,t.shaftQ[0]),t.barD[2]=t.shaftQ[1],t.barD[3]=0}else t.barA[0]=0;let V=!!(e.shafts&&typeof e.shafts==`object`&&e.shafts.enabled!==!1);t.far[0]=V?Math.min(1,Math.max(0,$(l.farWell,0))):0,!V&&$(l.farWell,0)>0&&!n_&&(n_=!0,console.warn(`[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.`)),t.far[1]=Math.max(.05,$(e.litClamp,.7)),t.far[3]=Math.min(1,Math.max(0,$(v.form,0)));let H=l.farShadow;t.far2[0]=H==null||H===!1?0:1,t.far2[1]=Math.min(1,Math.max(0,typeof H==`number`?H:.15)),t.far2[2]=Math.min(1,Math.max(0,$((e.ambient||lg).form,0))),t.far2[3]=Math.min(1,Math.max(0,$(v.hue,0))),t.misc[0]=Math.max(0,$(y.sky,1)),t.misc[1]=Math.min(.5,Math.max(0,$((e.lights||lg).penumbra,0))),t.misc[2]=Math.min(1,Math.max(0,$(l.farShadowAir,1))),t.misc[3]=Math.min(1,Math.max(0,$(v.keepShade,0)));let U=e.occlusion||lg,W=e.bloom||lg;t.matK[1]=Math.min(1,Math.max(0,$(U.fill,.6))),t.matK[2]=Math.min(1,Math.max(0,$(U.key,.3))),t.matK[3]=W.enabled===!1?0:Math.max(.05,$(W.threshold,.95))*.98;let ne=e.warmCap;if(ne&&typeof ne==`object`){let e=ne.ratio||lg;t.warm[0]=Math.max(.05,$(ne.clamp,.45)),t.warm[1]=Math.min(1,Math.max(.1,$(ne.knee,.6))),t.warm[2]=$(e[0],1.15),t.warm[3]=$(e[1],1.6)}else t.warm[0]=1,t.warm[1]=1,t.warm[2]=0,t.warm[3]=0;let G=e.lights||lg,K=G.steps||lg;t.pt[0]=G.enabled===!1?0:Math.max(0,$(G.k,3)),t.pt[1]=Math.max(.01,$(G.falloff,.55)),t.pt[2]=Math.max(.1,$(G.cutoff,2)),t.pt[3]=Math.min(16,Math.max(0,Math.round($(G.budget,0))));for(let e=0;e<3;e++){let n=K[e];t.ptT[e]=n?$(n[0],i_[e]):i_[e],t.ptV[e]=n?$(n[1],a_[e]):a_[e]}let re=!!G.floor;t.ptOpt[0]=Math.min(1,Math.max(0,$(G.shadowMin,0))),t.ptOpt[1]=Math.max(.5,$(G.soak,(re?6:28)*a)),t.ptOpt[2]=Math.max(.25,$(G.shadow,(re?3:6)*a)),t.ptOpt[3]=Math.max(0,$(G.free,(re?.5:3)*a)),t.ptN[0]=$(G.normal,re?.85:.3),t.ptN[1]=Math.max(1,$(G.stride,re?1.5:2)),t.floor[0]=G.floor?oi($(G.floor.z,di.Z.WALL)):0,t.floor[1]=G.floor?Math.min(1,Math.max(.1,$(G.floor.slant,.5))):1;let ie=G.scatter||lg,ae=e.air?te(e.air):t.airHeld,oe=D.dust,se=ae??oe;t.airShow=ae?Math.min(1,Math.max(0,$(se.show,oe.show)))*(e.air?1:t.airAmount):0;let ce=se.grain??oe.grain,le=typeof ce==`number`?ce:ce[0];t.airK[0]=1/Math.max(1,$(le,10)),t.airK[1]=1/Math.max(1,$(ce[1],$(le,7))),t.airK[2]=$(ce[2],0),t.airK[3]=Math.max(0,$(se.rough,oe.rough)),t.scat[0]=t.pt[0]>0&&ie.enabled!==!1?Math.max(0,$(ie.gain,.35)):0,t.scat[1]=Math.min(64,Math.max(-1,Math.round($(ie.levels,-1)))),t.scat[2]=Math.max(0,$(ie.seam,O.seam)),t.scat[3]=Math.round($(ie.z,t.airZ??(di.Z.SURFACE+di.Z.WALL)/2)*255),t.airH[0]=1/Math.min(4,Math.max(.05,$(se.reach,oe.reach))),R(se.hue,t.airH,2),cg(t.ptTint,G.tint,1,1,1),G.color&&G.color.length>=3?(cg(t.ptColor,G.color,1,1,1),t.ptColor[3]=1):t.ptColor[3]=0,cg(t.ptNear,G.tintNear,1,1,1);let ue=G.spark||lg;if(t.ptQ[0]=Math.round($(G.levels,0)),t.ptQ[1]=Math.min(.95,Math.max(.05,$(G.fade,.4))),t.ptQ[2]=Math.min(1,Math.max(0,$(ue.self,.2))),t.ptQ[3]=0,t.spark[0]=t.pt[0]>0&&ue.enabled!==!1?Math.max(0,$(ue.k,.5)):0,t.spark[1]=Math.max(.2,$(ue.reach,1.5)),t.spark[2]=Math.min(1,Math.max(0,$(ue.lit,.12))),t.spark[3]=0,e.actorLight&&e.actorLight.length>=3?(cg(t.actor,e.actorLight,0,0,0),t.actor[3]=1):t.actor[3]=0,e.toe&&e.toe.length>=3){let n=$(e.toe[3],0);cg(t.toe,e.toe,0,0,0),t.toe[3]=n>0?1+Math.max(1.5,n):1}else t.toe[3]=0;let de=G.pool||lg,q=Math.min(1,Math.max(0,(E-.05)/.25));t.pool[0]=t.pt[0]>0&&de.enabled!==!1?Math.max(0,$(de.k,2.2))*(T?+(q>0):q*q*(3-2*q)):0,t.pool[1]=Math.max(.2,$(de.reach,1.8)),t.pool[2]=Math.max(0,$(de.min,.2)),t.pool[3]=de.own===!1?0:1,t.ptDith[0]=Math.min(1,Math.max(0,$(G.dither,.02))),t.ptDith[1]=Math.max(0,Math.round($(ue.levels,3))),t.ptDith[2]=Math.min(1,Math.max(0,$(ue.dither,.1))),t.ptDith[3]=Math.min(1,Math.max(0,$(ie.hue,1)));let fe=G.glow||lg;t.glowL[0]=t.pt[0]>0?Math.max(0,$(fe.k,1)):0,t.glowL[1]=Math.max(.1,$(fe.reach,.6)),t.ptW[0]=Math.min(1,Math.max(0,$(G.wobble,.4))),t.ptW[1]=Math.min(1,Math.max(0,$(ue.wobble,.35))),t.ptW[2]=Math.min(2,$(de.normal,.55)),t.ptW[3]=1/Math.max(2,$(G.wobbleScale,9*a)),t.poolQ[0]=Math.max(0,Math.round($(de.levels,0))),t.poolQ[1]=Math.min(1,Math.max(0,$(de.dither,0))),t.poolQ[2]=Math.min(1,Math.max(0,$(de.wobble,t.ptW[0]))),t.poolQ[3]=0,t.ptArrive=$(G.arrive,t.loop>0?0:-1),t.ptBreath[0]=Math.min(.1,Math.max(0,$(G.breath,.02))),t.ptBreath[1]=t.ptBreath[0]>0?us(t,$(G.breathPeriod,4.2),t.time[0]):0;let pe=s.ramp;if(t.skyLv[0]=t.cls&&t.cls.far>=0?Math.min(4,Math.max(0,Math.round($(s.levels,o.glow?3:0)))):0,t.skyLv[1]=Math.min(1,Math.max(0,$(s.dither,.2))),t.skyLv[2]=Math.max(0,$(s.radiusY,0)),t.skyLv[3]=pe&&pe.length>=t.skyLv[0]&&t.skyLv[0]>0?1:0,t.skyLv[3]>0)for(let e=0;e<4&&e<pe.length;e++){let n=pe[e]||lg;t.skyRamp[e*3]=$(n[0],0),t.skyRamp[e*3+1]=$(n[1],0),t.skyRamp[e*3+2]=$(n[2],0)}let me=e.toeAlbedo;t.toe2[0]=me&&me.length>=2?Math.min(.9,Math.max(0,$(me[0],0))):0,t.toe2[1]=me&&me.length>=2?1/Math.max(1e-4,$(me[1],.05)):0,t.toe2[2]=Math.max(0,$(v.emissiveCut,0)),t.toe2[3]=me?Math.min(0,Math.max(-1,$(me[2],-1))):-1;for(let e=0;e<3;e++){let n=e===0?c.bg1:e===1?c.bg2:c.bg3,r=e*4;n&&n.length>=3?(t.ambL[r]=$(n[0],0)*M,t.ambL[r+1]=$(n[1],0)*M,t.ambL[r+2]=$(n[2],0)*M,t.ambL[r+3]=1):t.ambL[r+3]=0}let he=e.areaGlow||lg,ge=he.enabled===!1?null:e.areas,_e=Math.max(0,$(he.gain,1)),et=0;if(ge&&ge.length&&_e>0){let e=he.color&&he.color.length>=3?he.color:hg,n=$(he.spread,1),r=Math.min(1,Math.max(0,$(he.wobble,.25)));for(let i=0;i<ge.length&&et<8;i++){let o=ge[i];if(!o||typeof o.x!=`number`||typeof o.y!=`number`)continue;let s=typeof o.level==`number`?Math.round(Math.min(1,Math.max(0,o.level))*8)/8:1;if(!(s>0))continue;let c=et*4,l=(o.shape??he.shape)===`pool`;t.area[c]=o.x,t.area[c+1]=o.y,l?(t.area[c+2]=Math.max(4,$(o.w,80*a)*.5*n),t.area[c+3]=Math.max(4,$(o.h,$(o.w,80*a))*.5)):(t.area[c+2]=Math.max(4,$(o.w,40*a)*.5*n),t.area[c+3]=Math.max(8,$(o.h,$(he.height,110*a))));let u=o.color&&o.color.length>=3?o.color:e,d=_e*M*Math.max(0,$(o.gain,1))*s;t.areaCol[c]=u[0],t.areaCol[c+1]=u[1],t.areaCol[c+2]=u[2],t.areaCol[c]*=d,t.areaCol[c+1]*=d,t.areaCol[c+2]*=d,t.areaCol[c+3]=Math.min(1,Math.max(0,$(o.onMaterial,$(he.onMaterial,0)))),t.areaK[c]=+!!l+2*si(o.on),t.areaK[c+1]=Math.min(1,Math.max(0,$(o.falloff,$(he.falloff,1)))),t.areaK[c+2]=l?r:0,t.areaK[c+3]=a===1?0:1/(9*a),et++}let i=he.levels||lg;if(i.length>8)throw Error(`env.areaGlow.levels: at most 8 shares, from the core outward (got ${i.length})`);t.areaNl=Math.max(3,i.length|0);for(let e=0;e<t.areaNl;e++){let n=t.areaNl===3?dg[e]:((e+1)/t.areaNl)**.83;t.areaLv[e*3]=$(i[e],ug[e]??0),t.areaLv[e*3+1]=n,t.areaLv[e*3+2]=t.areaNl===3&&e===0?.42:n}t.areaSky=Math.min(1,Math.max(0,$(he.sky,1)))}t.areaCount=et;let tt=e.rim,nt=tt&&typeof tt==`object`&&tt.enabled!==!1?Math.max(0,$(tt.gain,1)):0;if(nt>0||tt&&($(tt.emissive,0)>0||$(tt.glow,0)>0)&&tt.enabled!==!1){let e=d,n=f;tt.dir&&tt.dir.length>=2&&(+tt.dir[0]||+tt.dir[1])&&(e=+tt.dir[0]||0,n=+tt.dir[1]||0);let r=Math.max(Math.abs(e),Math.abs(n),1e-6);t.rim[0]=0-Math.round(e/r),t.rim[1]=0-Math.round(n/r),t.rim[2]=Math.min(4,Math.max(1,Math.round($(tt.width,1)))),t.rim[3]=tt.fg===!1?0:tt.fg===`all`?2:1;let i=tt.plane===!0;if(i){let r=Math.hypot(e,n)||1,i=Math.min(4,Math.max(1,$(tt.width,e_.width))),o=Math.round(i*Math.abs(e)/r),s=Math.round(i*Math.abs(n)/r);t.rimP[0]=e>0?0-o:o,t.rimP[1]=n>0?0-s:s,t.rimP[2]=Math.min(24,Math.max(1,Math.round($(tt.minThick,e_.minThick*a)))),t.rimP[3]=0,t.rim[3]=tt.fg===!0?1:tt.fg===`all`?2:0}else t.rimP[0]=0,t.rimP[1]=0,t.rimP[2]=0,t.rimP[3]=0;let o=tt.color&&tt.color.length>=3?tt.color:l.color&&l.color.length>=3?l.color:gg;t.rimCol[0]=o[0]*nt*M,t.rimCol[1]=o[1]*nt*M,t.rimCol[2]=o[2]*nt*M,t.rimCol[3]=1,t.rimK[0]=Math.max(0,$(tt.emissive,0)),t.rimK[1]=Math.max(0,$(tt.glow,0));let s=i||tt.line===!0||tt.line!==!1&&(tt.solid!==void 0||tt.bloom!==void 0);t.rimK[2]=s?1+Math.min(1,Math.max(0,$(tt.solid,i?e_.solid:_g))):0,t.rimK[3]=s&&tt.bloom!==!0&&x.enabled!==!1?Math.max(.05,$(x.threshold,.95))*.98:0}else t.rimCol[0]=0,t.rimCol[1]=0,t.rimCol[2]=0,t.rimCol[3]=0,t.rimK[0]=0,t.rimK[1]=0,t.rimK[2]=0,t.rimK[3]=0,t.rimP[2]=0;let rt=v.layers||lg;for(let e=0;e<3;e++){let n=e===0?rt.bg1:e===1?rt.bg2:rt.bg3,r=e*4,i=n&&n.color;i&&i.length>=3?(t.fogL[r]=$(i[0],0)*M,t.fogL[r+1]=$(i[1],0)*M,t.fogL[r+2]=$(i[2],0)*M,t.fogL[r+3]=1):t.fogL[r+3]=0,n&&typeof n.amount==`number`?(t.fogLK[r]=2,t.fogLK[r+1]=Math.min(1,Math.max(0,n.amount))):n&&typeof n.density==`number`?(t.fogLK[r]=1,t.fogLK[r+1]=Math.max(0,n.density)):(t.fogLK[r]=0,t.fogLK[r+1]=0)}t.post[0]=Math.max(0,$(x.quant,.05)),t.post[1]=Math.min(1,Math.max(0,$(_.ditherFar,0))),t.land[0]=Math.min(1,Math.max(0,$(x.land,o_))),t.land[1]=Math.max(0,$(x.landGain,4)),t.land[2]=Math.max(0,$(x.landMax,1.5));let it=e.screen||lg,at=t.noScreen?null:it.vignette,ot=t.noScreen?null:it.chroma,st=it.scan;t.screen[0]=at?Math.min(1,Math.max(0,$(at.amount,.4))):0,t.screen[1]=Math.min(8,Math.max(1,Math.round($(at&&at.levels,3))));let ct=at?at.radius:null,lt=at?at.color:null,ut=typeof lt==`number`;if(t.vig[0]=$(at&&at.x,NaN),t.vig[1]=$(at&&at.y,NaN),t.vig[2]=$(ct&&ct.length?ct[0]:ct,NaN),t.vig[3]=$(ct&&ct.length?ct[1]:ct,NaN),ut)for(let e=0;e<3;e++)t.vigCol[e]=fg((lt>>16-8*e&255)/255);else cg(t.vigCol,lt,0,0,0);t.vigCol[3]=+(t.vigCol[0]+t.vigCol[1]+t.vigCol[2]>0),t.screen[2]=ot?Math.min(8,Math.max(0,Math.round($(ot.px,1)))):0,t.screen[3]=Math.min(.95,Math.max(0,$(ot&&ot.edge,.6))),t.scan[0]=st?Math.min(1,Math.max(.01,$(st.dim,.7))):0}const c_=r(`createRenderer`,`width height depth passes nopasses quality:high|med|low scale autoResize subpixel profile gpuTiming debugGL guard skyMap shaftMarch letterbox`,``,{passes:`sun gi shafts bloom`}),l_=r(`r.preloadPalette`,`async sliceMs`),u_=r(`r.calibrate`,`budgetMs frames gapMs tiers:high|med|low apply auto measure`),d_=r(`r.bench`,`frames rounds`),f_=r(`r.setAutoQuality`,`floor:high|med|low ceil:high|med|low slowMs windowFrames windowMs downWindows upAfterMs`),p_=i(r(`r.fillAir`,`show reach grain rough hue`)),m_=i(r(`r.lens`,`z parallax seed edge cell squash up`)),h_=i(r(`r.setDarkMap`,`x y tile`)),g_=r(`r.addLiveLayer`,`x y w h z parallax draw glows casts shade keep depth mats`),__=r(`r.setLayers`,`keep casters`),e1=i(r(`r.setEnvironmentSpread`,`cell phase window`));function t1(e,t={}){c_(t);let n=Math.max(16,Math.round(t.width??640)),r=Math.max(16,Math.round(t.height??360)),i=n+2,a=r+2,o=t.depth,s=o?typeof o.glsl==`string`&&o.Z?o:ui(o):di,c=Object.freeze({width:i,height:a,depth:s,viewWidth:n,viewHeight:r,pad:1}),l=e=>Number.isInteger(e)?e.toFixed(1):String(e),u=`${s.glsl}#define VIEW_W ${l(n)}
#define VIEW_H ${l(r)}
#define VIEW_HALF vec2(${l(n/2)}, ${l(r/2)})
`,d=t.letterbox??[.027,.031,.039],f=new Float32Array([d[0],d[1],d[2],1]),p=t.autoResize!==!1,m=t.subpixel!==!1,h=!!t.debugGL,g=t.nopasses,_=g===!0||g===`1`||g===`true`||g===`all`,v=new Set(Array.isArray(g)?g.map(String):typeof g==`string`&&!_?g.split(`,`).map(e=>e.trim()):[]),y=e=>!(_||v.has(e)),x,S,C=new go;C.defaultZ=s.Z.ACTOR;let w=new lf,T=new ff(n,r),E,O,k,A,j,M,N,P,F=null,ee=t.passes||{},I=e=>({name:e,factory:ee[e]===!1||ee[e]===null?null:ee[e]||og[e],pass:null,failed:!1,white:sg[e]}),L={sun:I(`sun`),gi:I(`gi`),shafts:I(`shafts`),bloom:I(`bloom`)},R=r_();R.frameZ0=s.frameZ,R.airZ=(s.Z.SURFACE+s.Z.WALL)/2,w.ramps=et(),R.lenses=w.lenses,R.flash[3]=1;let z=/* @__PURE__ */ new Float32Array(3),B=!1,V=!0;w.view={camF:R.camF,classes:()=>E.classes,behind:s.behind,tol:s.tol,parallaxOf:s.parallaxOf};let H=lg,U=[],W=t.quality??`high`,ne=/* @__PURE__ */ new Float64Array(4),G=!1,K=!1,re=!1,ie=t.profile!==!1,ae=performance.now(),oe=t.scale??0,se=0,ce=0,le=/* @__PURE__ */ new Float32Array(2),de=Math.max(0,Math.min(128,(t.guard??48)|0)),q=null,fe=/* @__PURE__ */ new Set,pe,me=[],he=[],ge=Math.round((s.playMax+.02)*255),tt=/* @__PURE__ */ new Set,nt={layer:null,zb:0};function rt(e,t){let n=256,r=-1;for(let i=0;i<he.length;i++){let a=he[i],o=Math.floor(e-a.x),s=Math.floor(t-a.y);if(o<0||s<0||o>=a.width||s>=a.height)continue;let c=(s*a.width+o)*4,l=a.aux[c];l===0||l>ge||l>=n||(n=l,r=a.albedo[c+3],nt.layer=a,nt.zb=l)}return r}w.groundAt=(e,t)=>rt(e,t)<0?0:nt.zb;let it=null;function at(e,t,n){if(!it){let e=[];for(let t=-24;t<=24;t++)for(let n=-24;n<=24;n++)n*n+t*t<=576&&e.push([n,t]);e.sort((e,t)=>e[0]*e[0]+e[1]*e[1]-t[0]*t[0]-t[1]*t[1]||e[1]-t[1]||e[0]-t[0]),it=new Int8Array(e.flat())}e=Math.floor(e),t=Math.floor(t);for(let r=0;r<it.length;r+=2)if(rt(e+it[r],t+it[r+1])<128)return n[0]=e+it[r],n[1]=t+it[r+1],!0;return!1}let ot=0;function st(){let e=0,t=0,n=-1;if(he.length===0||R.ptOpt[0]>=.5)Z.lightsInSolid=0;else{for(let r=0;r<to;r++){let i=ga[r];i.intensity>0&&i.radius>0&&i.kind!==6&&(ct(i)<128||(e++,n<0&&(n=r),t=Math.imul(t^r+1,16777619),t=Math.imul(t^Math.round(i.x),16777619),t=Math.imul(t^Math.round(i.y),16777619)))}Z.lightsInSolid=e,e>0&&t!==ot&&tt.size<64&&lt(n),ot=t}}function ct(e){if(e.shape.front>0&&!(R.floor[0]>0))return-1;let t=rt(e.x,R.floor[0]>0?e.y+e.shape.lift:e.y);if(R.floor[0]>0&&t<255&&t-128<=e.shape.lift)return-1;if(e.kind!==5||t<128)return t;let n=e.shape.hx,r=e.shape.hy;return rt(e.x-n,e.y-r)>=128&&rt(e.x+n,e.y+r)>=128?t:-1}function lt(e){let t=[],n=0;for(let r=e;r<to;r++){let e=ga[r];if(!(e.intensity>0)||!(e.radius>0)||e.kind===6)continue;let i=ct(e);if(i<128)continue;let a=e.name||`${e.kind}@${Math.round(e.x)},${Math.round(e.y)}`;tt.has(a)||(tt.add(a),n++,t.length<4&&t.push(`${e.name?`"${e.name}"`:`#${r}`} (${eu[e.kind]||`plain`} at ${Math.round(e.x)},${Math.round(e.y)}: layer "${nt.layer.name}", occ ${i}, z ${(nt.zb/255).toFixed(2)})`))}n!==0&&console.warn(`[renderer] ${n} light(s) sit INSIDE a play-plane occluder: ${t.join(`, `)}${n>t.length?`, +${n-t.length} more`:``}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 — brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) — or move the light out of the solid (stats.lightsInSolid counts them). A lamp that passes in and out between solids: env.lights.shadowMin 1.`)}let ut=!1;function dt(){if(ut||!H.palette)return;let e=H.lights,t=H.grade;if(!(e&&e.dither>ds.lights||t&&t.dither>ds.grade))return;ut=!0;let n=fs(H);n&&console.warn(`[renderer] ${n}`)}let ft=!1;function pt(){let e=H.ambient?H.ambient.ceiling:void 0,t=typeof e==`number`&&e>0?e:mg,n=0;for(let e=0;e<to;e++){let t=ga[e];if(!(t.intensity>0)||!(t.radius>0))continue;let r=t_(t.color)*t.intensity;r>n&&(n=r)}let r=t_(R.ambNear),i=t_(R.sunColor)+n;!(i>1e-4)||!(r>t*i*1.02)?Z.ambientCeiling=0:(Z.ambientCeiling=Math.round(r/i*100)/100,!ft&&e&&(ft=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${r.toFixed(3)}) is ${Math.round(100*r/i)} % of the key (sun + the strongest light, luma ${i.toFixed(3)}); past ${Math.round(t*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05–0.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`)))}let mt=[],ht=1,gt=1,_t=/* @__PURE__ */ new Float64Array(4),J=new Uint32Array(_t.buffer),en=-1,tn=-1,nn=-1,rn=-1,an=-1,on=!1,ln=0,dn=!1,fn=!1,pn=/* @__PURE__ */ new Uint8Array(4),hn=t.shaftMarch===!0,_n=!0,tr=null,ir=-1,ar=!1,or=!1,sr=null,cr=null,lr=1,dr=0,fr=null,pr,hr=-1,_r=2,ei=!1,ni=!1,ri=0,ii=!1,ai=/* @__PURE__ */ new Float32Array(32),oi={gi:I(`gi`),bloom:I(`bloom`)},si=null,ci=null,li=-1,fi=-1,pi=-1,mi=/* @__PURE__ */ new Set,hi=()=>sr!==null&&lr<1&&sr!==H&&(rp.debugView===`final`||rp.debugView===`prelut`);function gi(){if(oi.gi.pass&&L.gi.pass){let e=L.gi.pass;L.gi.pass=oi.gi.pass,oi.gi.pass=e}if(oi.bloom.pass&&L.bloom.pass){let e=L.bloom.pass;L.bloom.pass=oi.bloom.pass,oi.bloom.pass=e}}function _i(){let e=fr||lg,t=ai,n=E.classes;pr=fr,hr=n.epoch,_r=Math.min(16,Math.max(1,Math.round($(e.cell,2))));for(let e=0;e<8;e++)t[e*4]=e*23&63,t[e*4+1]=0,t[e*4+2]=1,t[e*4+3]=0;let r=e.phase,i=e.window;if(!r&&!i)return;let a=(e,n)=>{let r=Math.min(.98,Math.max(0,$(n&&n[0],0))),i=Math.min(1,Math.max(r+1/64,$(n&&n[1],1)));t[e*4+1]=r,t[e*4+2]=1/(i-r)},o=e=>Math.round((e-Math.floor(e))*64)&63;if(typeof r==`number`)for(let e=0;e<8;e++)t[e*4]=t[e*4]+o(r)&63;if(Array.isArray(i))for(let e=0;e<8;e++)a(e,i);let s=E.scrollClasses(),c=/* @__PURE__ */ new Set;for(let e of s)c.add(e.name),r&&typeof r==`object`&&typeof r[e.name]==`number`&&(t[e.cls*4]=o(r[e.name])),i&&!Array.isArray(i)&&i[e.name]&&a(e.cls,i[e.name]);for(let e of[r,i])if(e&&typeof e==`object`&&!Array.isArray(e))for(let t in e)c.has(t)||mi.has(t)||(mi.add(t),console.warn(`[renderer] setEnvironmentSpread: no layer named "${t}" (layers: ${s.map(e=>e.name).join(`, `)}) — its phase / window is ignored.`))}function ea(){ei||(ei=!0,ns(oi.gi),ns(oi.bloom)),L.gi.pass&&!oi.gi.pass&&!oi.gi.failed&&ns(oi.gi,!0),L.bloom.pass&&!oi.bloom.pass&&!oi.bloom.failed&&ns(oi.bloom,!0),(fr!==pr||E.classes.epoch!==hr)&&_i()}let ta=null,na=t.skyMap!==!1,ra=-1,ia=``,aa=NaN,oa=0,sa=0,ca=!1,la=!1,ua=/* @__PURE__ */ new Int32Array(10),da=/* @__PURE__ */ new Int32Array(5),fa=0,pa=/* @__PURE__ */ new Int32Array(4),ma=oc,ha=sc({tier:()=>W,apply:(e,t)=>ps(e,t)}),ga=[],_a=[],eo=[],to=0,no=nh(),Y={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},ro=null,io=-1;function ao(e){if(ro===e&&io===mn()||(ro=e,io=mn(),!er()))return;let t=e&&e.grade||lg,n=[];$(t.saturation,1)!==1&&n.push(`grade.saturation ${t.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),e&&e.palette&&$(t.dither,.03)>.2&&n.push(`a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one`),n.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${n.join(`; `)}.`)}let oo=/* @__PURE__ */ new Int32Array(2),so=/* @__PURE__ */ new Int32Array(2),co=null,lo=null;function uo(){let e=cn();if(oo[0]=oo[1]=0,(e[0]|e[1])===0)return!1;let t=E.heldNow(oo);for(let t=0;t<2;t++)oo[t]=e[t]&(oo[t]|C.mats[t]);return(oo[0]|oo[1])!==0||t}function fo(e){if((co!==e.palette||lo!==e.paletteB)&&(co=e.palette,lo=e.paletteB,so.fill(0)),!(w.ramps.loose||(oo[0]&~so[0]|oo[1]&~so[1])===0)){for(let t=0;t<2;t++)for(let n=0;n<32;n++){if(!(oo[t]&~so[t]&1<<n))continue;let r=sn(t*32+n);for(let t=0;t<r.length;t++){let n=_e(r[t],e);if(n)throw Error(`a material that keeps to its ramp (mat: { ramp }): ${r.length>1?`ramp ${t+1}, `:``}${n}. Its px are written as they are, so every step has to be a palette entry: give the ramp to buildPalette too, or take it from the palette (scripts/tone.mjs fit takes it in by itself).`)}}for(let e=0;e<2;e++)so[e]|=oo[e]}}let po,mo,X={gl:null,caps:null,width:i,height:a,viewWidth:n,viewHeight:r,pad:1,gAlbedo:null,gAux:null,gMat:null,scene:null,env:lg,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:W,timer:null,lights:eo,lampGain:0,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,lightStill:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null,live:mt,liveRev:0,emit:no,get casters(){return L.sun.pass&&!L.sun.failed?L.sun.pass.casterMap??null:null}},ho={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},Z={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:ho,passMs:ho,gpuMs:null,giSkipped:`none`,calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,spread:{on:!1,level:1,cell:2,frames:0},lightFreezes:0,lightFreezeCams:0,castBuilds:0,castRects:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:``,bytes:0},autoTier:``,gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lamps:null,lightsInSolid:0,emits:0,emitPower:0,liveDraws:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function _o(){let e=Z.key,t=H.sun||lg,n=t.cookie||lg,r=t.cast||lg,i=H.shafts,a=t.enabled!==!1&&t_(R.sunColor)>1e-4;e.sun=a?Math.round(t_(R.sunColor)*1e3)/1e3:0,e.shadows=a&&$(t.shadowLength,90)>0?Math.min(1,Math.max(0,$(t.shadowStrength,1))):0,e.cast=a&&r.enabled!==!1&&$(r.dist,160)>0?1:0,e.cookie=a?Math.min(1,Math.max(0,$(n.contrast,0))):0,e.drift=e.cookie>0?Math.abs(ls(R,$(n.speed,0))):0,e.cloud=+(e.cookie>0&&n.kind===`cloud`),e.cookieFar=e.cookie>0?Math.min(1,Math.max(0,$(n.far,0))):0,e.shafts=i&&typeof i==`object`&&i.enabled!==!1?Math.max(0,$(i.intensity,.75)):0,e.rim=R.rimCol[3]>.5?R.rimP[2]>.5?3:R.rimK[2]>.5?2:1:0,e.farShadow=R.far2[0]}let es=/* @__PURE__ */ new Set,ts=/* @__PURE__ */ new Set;function ns(e,t=!1){if(e.pass=null,e.failed=!1,(t||y(e.name))&&e.factory){try{if(e.pass=e.factory(x,S,c),!e.pass||typeof e.pass.render!=`function`)throw Error(`factory did not return a pass`);typeof e.pass.setQuality==`function`&&e.pass.setQuality(W)}catch(t){e.pass=null,e.failed=!0,console.warn(`[renderer] ${e.name} pass could not be created — using a neutral texture.`,t)}lc()}}function rs(){Z.passesOff.length=0;for(let e of[`sun`,`gi`,`shafts`,`bloom`])(!L[e].pass||L[e].failed||fe.has(e))&&Z.passesOff.push(e)}function is(){let e=L.gi.pass;e&&!L.gi.failed&&typeof e.resetHistory==`function`&&e.resetHistory();let t=L.bloom.pass;t&&!L.bloom.failed&&typeof t.resetHistory==`function`&&t.resetHistory(),en=-1,tn=-1;let n=oi.gi.pass,r=oi.bloom.pass;n&&typeof n.resetHistory==`function`&&n.resetHistory(),r&&typeof r.resetHistory==`function`&&r.resetHistory(),li=-1,fi=-1}function os(){x.bindFramebuffer(x.FRAMEBUFFER,null),x.readPixels(0,0,1,1,x.RGBA,x.UNSIGNED_BYTE,pn)}function cs(e){rp._frame(),rp._frame(),os();let t=performance.now();for(let t=0;t<e;t++)rp._frame();os();let n=performance.now();return os(),(n-t-(performance.now()-n))/e}function us(e){W=e,X.quality=e;for(let t of[`sun`,`gi`,`shafts`,`bloom`]){let n=L[t];if(n.pass&&!n.failed&&typeof n.pass.setQuality==`function`)try{n.pass.setQuality(e)}catch(e){console.warn(`[renderer] ${t}.setQuality failed`,e)}}for(let t of[`gi`,`bloom`]){let n=oi[t];if(n.pass&&typeof n.pass.setQuality==`function`)try{n.pass.setQuality(e)}catch{}}let t=L.gi.pass;(e===`low`||!t||L.gi.failed||typeof t.wantsGuard==`function`&&!t.wantsGuard(e))&&!K&&E&&(E.freeWide(),q&&=(q.dispose(),null)),en=-1,tn=-1,or=!1}function ps(e,t){if(us(e),Z.autoTier=e,typeof rp.onAutoQuality==`function`)try{rp.onAutoQuality(e,t)}catch(e){console.warn(`[renderer] onAutoQuality threw`,e)}}function ms(e){ha.on&&ha.hold(e,performance.now())}function hs(){if(ar)return!0;if(uc!==-1&&H===tr&&gt===ir&&Z.frame&15)return!1;tr=H,ir=gt;let e=hc();return e!==uc&&(uc=e,!0)}function gs(){let e=ie?performance.now():0,t=cl(8)===!0;if(ar=t,!t){let e=L.shafts.pass;if(e&&!L.shafts.failed&&typeof e.freezeRelease==`function`)try{e.freezeRelease()}catch{}}ie&&(Z.lightFreezeMs=performance.now()-e),ms(8),or=!1}function _s(){let e=null;for(let t=0;t<U.length;t++){let n=U[t],r=n&&n.parallax;!n||r&&(r[0]!==1||r[1]!==1)||e&&n.name!==`play`||(e=n)}return e&&(e.width|0)>0&&(e.height|0)>0?e:null}function ec(){let e=H.gi||lg;return Math.round(($(e.skyBelow,1)*7.9+$(e.solidDepth,4)*.61+$(e.sceneScale,1)*2.11+de*.0131)*1e3)|0}function tc(e,t,n,r){let i=ua[2],a=ua[3],o=0,s=0,c=i,l=a;n>0&&r>0&&(o=Math.max(0,Math.floor(e)),s=Math.max(0,Math.floor(t)),c=Math.min(i,Math.ceil(e+n)),l=Math.min(a,Math.ceil(t+r))),da[4]&&(o=Math.min(o,da[0]),s=Math.min(s,da[1]),c=Math.max(c,da[2]),l=Math.max(l,da[3])),da[0]=o,da[1]=s,da[2]=c,da[3]=l,da[4]=1,fa=Z.frame}function nc(e,t=!1){let o=L.gi.pass,s=ta,c=na&&!!s&&s.ok&&!!o&&!L.gi.failed&&!fe.has(`gi`)&&typeof o.bakeSky==`function`;if(!c||W===`low`||E.pending>0){if(!c&&s&&(s.map||s.building))s.cancel(),s.release(),ra=-1,sa=0,oa=0,ca=!1;else if(s&&s.building&&W===`low`&&(s.cancel(),ra=-1,oa=sa,ca=!1,la=!1,o&&typeof o.bakeSky==`function`))try{o.bakeSky(null)}catch{}X.skyMap=null,Z.skyMap.ready=!1;return}let l=s,u=(H.gi||lg).sky;if(!l.building&&!(u&&(u[0]>0||u[1]>0||u[2]>0)))X.skyMap=null,Z.skyMap.ready=!1;else{if(ra!==gt||sa>0&&oa>=sa&&(aa!==ec()||ma.indexOf(W)>ma.indexOf(ia))){let e=ra!==gt;ra=gt,da[4]=0;let t=_s();if(l.cancel(),sa=0,oa=0,ca=!1,la=!1,!t||!l.begin(t.x|0,t.y|0,t.width|0,t.height|0,null,!e))l.release();else{let i=t.width|0,a=t.height|0,o=Math.max(0,i-n),s=Math.max(0,a-r),c=o>0?Math.ceil(o/(n-96))+1:1,l=s>0?Math.ceil(s/(r-96))+1:1;ua[0]=t.x|0,ua[1]=t.y|0,ua[2]=i,ua[3]=a,ua[4]=c,ua[5]=l,ua[6]=c>1?Math.max(1,Math.round(n-o/(c-1))):1,ua[7]=l>1?Math.max(1,Math.round(r-s/(l-1))):1,sa=c*l,ca=e,ia=W,aa=ec(),Z.skyMap.bakes++,Z.skyMap.views=sa,Z.skyMap.tier=W}}else da[4]&&sa>0&&oa>=sa&&(e||Z.frame-fa>=24)&&(da[4]=0,l.begin(ua[0],ua[1],ua[2],ua[3],null,!0)&&(oa=0,la=!1,ia=W,Z.skyMap.partial++));if(oa<sa&&l.building&&(e||!t)){let t=ua[4],s=ua[5],c=Math.max(0,ua[2]-n),u=Math.max(0,ua[3]-r),d=typeof o.wantsGuard!=`function`||o.wantsGuard(W)?de:0,f=R.camF[0],p=R.camF[1],m=R.camI[0],h=R.camI[1],g=R.gain[0],_=R.gain[1];R.gain[0]=0,R.gain[1]=0;let v=e?sa:1,y=!0;try{for(;oa<sa&&v>0;){let e=oa%t,f=oa/t|0,p=ua[0]+(t>1?Math.round(e*c/(t-1)):0),m=ua[1]+(s>1?Math.round(f*u/(s-1)):0);if(oa++,la){let e=p-ua[0],t=m-ua[1];if(e>=pa[0]+pa[2]||e+n<=pa[0]||t>=pa[1]+pa[3]||t+r<=pa[1])continue}if(v--,R.camF[0]=p,R.camF[1]=m,R.camI[0]=p,R.camI[1]=m,E.render(R,null),d>0){E.renderWide(R,null,d);let e=E.wideTarget;q&&q.target.width===i+2*d||(q&&q.dispose(),q=ll(x,S,{width:i+2*d,height:a+2*d})),q.render(e.tex[0],e.tex[1],R,_a,0,d),O.copyFrom(q.target,d),X.sceneWide=q.texture,X.gAlbedoWide=e.tex[0],X.guard=d}else O.render(E.albedo,E.aux,R,_a,0),X.sceneWide=null,X.gAlbedoWide=null,X.guard=0;X.gAlbedo=E.albedo,X.gAux=E.aux,X.scene=O.texture,X.env=H,X.camera.x=p,X.camera.y=m,X.cameraF.x=p,X.cameraF.y=m,X.quality=W;let h=o.bakeSky(X);if(!h){y=!1;break}l.add(h.tex,h.dir,p,m,ua[6],ua[7]),Z.skyMap.done=oa}}catch(e){y=!1,console.warn(`[renderer] sky map bake failed — the GI pass traces the sky per frame.`,e)}if(R.gain[0]=g,R.gain[1]=_,R.camF[0]=f,R.camF[1]=p,R.camI[0]=m,R.camI[1]=h,X.camera.x=m,X.camera.y=h,X.cameraF.x=f,X.cameraF.y=p,lc(),!y)l.cancel(),ca&&l.release(),oa=sa,ca=!1,la=!1,na=!1;else if(oa>=sa){l.finish(),ca=!1,la=!1;try{o.bakeSky(null)}catch{}}en=-1,tn=-1,ms(4),or=!1}X.skyMap=l.map,Z.skyMap.ready=!!X.skyMap,Z.skyMap.bytes=l.bytes}}function rc(){let i=nr(e);x=i.gl,S=i.caps,X.gl=x,X.caps=S,function(e,t){ur.set(e,t||``)}(x,u),N=mr(x,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),P=mr(x,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),E=mc(x,S,c),O=ll(x,S,c),q=null,ta=null;try{ta=ch(x,S,c,{pad:1})}catch(e){console.warn(`[renderer] sky map unavailable — the GI pass traces the sky per frame.`,e)}ra=-1,sa=0,oa=0,ca=!1,la=!1,da[4]=0,X.skyMap=null,k=ld(x,S,c),A=ac(x,S,c),j=mf(x,{width:n,height:r},c),M=null,C.init(x),w.init(x,c),w.ramps.size&&(w.prepare(),A.setRamps(w.ramps)),T.init(x),ns(L.sun),ns(L.gi),ns(L.shafts),ns(L.bloom),oi.gi.pass=null,oi.gi.failed=!1,oi.bloom.pass=null,oi.bloom.failed=!1,ei=!1,si=null,ci=null,li=-1,fi=-1,rs(),F=t.gpuTiming&&S.timerExt?ti(x,S):null,Z.gpuMs=F?F.results:null;let a=typeof rp.onContextRestored==`function`;for(let e of mt)e.target=null,e.t=null,e.shown=!1,e.dirty=!0,e.castEpoch=-1;E.setLive(mt),X.liveRev++,E.setLayers(U,a?{...pe||lg,restore:!0}:pe),R.cls=E.classes,uc=-1,gt++,R.frz[2]=0,R.frzTex=null,ht++,en=-1,tn=-1,Y.gAlbedo=E.albedo,Y.gAux=E.aux,Y.gMat=E.mat,Y.sun=N,Y.gi=P,Y.giDir=null,Y.shafts=P,po=P,mo=k.texture,re=!1,lc()}function ic(e){mt.splice(mt.indexOf(e),1),!K&&E&&E.freeLive(e)}function cc(){X.liveRev++,or=!1,!K&&E&&E.setLive(mt)&&(gt++,is())}function lc(){x.disable(x.BLEND),x.disable(x.DEPTH_TEST),x.disable(x.SCISSOR_TEST),x.disable(x.CULL_FACE),x.disable(x.STENCIL_TEST),x.depthMask(!1),x.colorMask(!0,!0,!0,!0),x.bindVertexArray(null),x.activeTexture(x.TEXTURE0)}let uc=-1,dc=[.45,.95],fc=/* @__PURE__ */ new Float64Array(1),pc=new Uint32Array(fc.buffer),Q=(e,t)=>(fc[0]=typeof t==`number`?t:t===!1?-1:t==null?-2:1,Math.imul(Math.imul(e^pc[0],16777619)^pc[1],16777619));function hc(){let e=H.shafts||lg,t=e.source||H.sky&&H.sky.glow||lg,n=e.streak||lg,r=H.well||lg,i=e.sources&&e.sources[0]||lg,a=e.dir||H.sun&&H.sun.dir||lg,o=e.origin||lg,s=e.color||lg;if(e.enabled===!1||!H.shafts||!($(e.intensity,.75)>0))return(795548981^gt)>>>0;let c=0x811c9dc5^gt;c=Q(c,e.enabled),c=Q(c,e.intensity),c=Q(c,e.decay),c=Q(c,e.density),c=Q(c,e.zNear),c=Q(c,e.zFar),c=Q(c,e.zFrame),c=Q(c,e.occlusion),c=Q(c,e.midOcclusion),c=Q(c,e.softness),c=Q(c,e.sourceDepth),c=Q(c,e.farGain),c=Q(c,e.glowWeight),c=Q(c,e.skyLum),c=Q(c,e.noise),c=Q(c,+(e.mode===`radial`)),c=Q(c,t.x),c=Q(c,t.y),c=Q(c,t.radius),c=Q(c,t.radiusY),c=Q(c,t.power),c=Q(c,i.worldX),c=Q(c,i.x),c=Q(c,i.y),c=Q(c,i.radius),c=Q(c,i.radiusY),c=Q(c,i.weight),c=Q(c,r.x),c=Q(c,r.y),c=Q(c,r.parallax),c=Q(c,i.worldY),c=Q(c,a[0]),c=Q(c,a[1]),c=Q(c,o[0]),c=Q(c,o[1]),c=Q(c,s[0]),c=Q(c,s[1]),c=Q(c,s[2]),c=Q(c,n.scale),c=Q(c,n.count),c=Q(c,n.contrast),c=Q(c,+!!e.bars),c=Q(c,e.peak),c=Q(c,e.peakNear),c=Q(c,(e.peakRange||lg)[0]),c=Q(c,(e.peakRange||lg)[1]);let l=e.sources&&e.sources[1]||lg;return c=Q(c,l.worldX),c=Q(c,l.worldY),c=Q(c,l.x),c=Q(c,l.y),c=Q(c,l.radius),c=Q(c,l.radiusY),(c=Q(c,l.weight))>>>0}let gc=null,_c=!1,el=-1,tl=-1,nl=-1,il=0,al=-1,ol=(e,t)=>{let n=[];for(let r=0;r<e;r+=t)n.push(r);return n.push(e),n},sl=(e,t)=>Math.round(e*t)>>1;function cl(e){let t=E.classes,n=L.shafts,r=n.pass,i=il>0&&al===gt;if(il>0&&il--,_c||(nl=gt),gc&&(gc.epoch!==gt||gc.pass!==r)&&(gc=null,uc=hc(),tr=H,ir=gt),!r||n.failed||fe.has(`shafts`)||t.far<0||!r.canFreeze||!(t.farPar[0]>0)||!(t.farPar[1]>0)){gc=null,el=gt,R.frz[2]=0,R.frzTex=null,R.frzBand.fill(0);return}let a=gc;if(!a){let e=t.farPar[0],n=t.farPar[1],i=r.outWidth,o=r.outHeight,c=Math.max(1,Math.round(2/e)),l=Math.max(1,Math.round(2/n)),u=Math.floor(t.camRange[0]/c),d=Math.floor(t.camRange[1]/l),f=u>0&&d>0,p=Math.max(1,Math.ceil((u+1)/(f?16:96))),m=Math.max(1,Math.ceil((d+1)/(f?10:96))),h=[];for(let e=0;e<t.count;e++)(e===t.world||t.kind[e]===1&&t.z[e]>s.bgStart-.02)&&h.push(e);a={epoch:gt,pass:r,ow:i,oh:o,bx:c,by:l,lx:ol(u,p),ly:ol(d,m),ids:h,camX1:u*c,camY1:d*l,ys:[],at:0,slices:0,tier:W},tl!==gt&&(R.frz[2]=0,R.frzTex=null,R.frzBand.fill(0))}let{ow:o,oh:c,bx:l,by:u,lx:d,ly:f,ids:p,camX1:m,camY1:h}=a,g=d.length*f.length,_=!(e>0)||_c||fn||dn||!i||dr!==0?g:Math.min(g,a.at+(e|0)),v=R.camF[0],y=R.camF[1],b=R.camI[0],x=R.camI[1],S=!0,C=!1;try{for(gc||=(a.ys=r.freezeBegin(p.map(e=>({w:o+sl(m,t.px[e]),h:c+sl(h,t.py[e])}))),a);a.at<_&&S;a.at++){let e=a.at%d.length,n=a.at/d.length|0,i=d[e]*l,o=f[n]*u;if(R.camF[0]=i,R.camF[1]=o,R.camI[0]=i,R.camI[1]=o,E.render(R,null),X.gAlbedo=E.albedo,X.gAux=E.aux,X.gMat=E.mat,X.env=H,X.time=0,X.dt=0,X.camera.x=i,X.camera.y=o,X.cameraF.x=i,X.cameraF.y=o,X.quality=a.tier,!(r.render(X)instanceof WebGLTexture)){S=!1;break}for(let e=0;e<p.length;e++)r.freezeAdd(e,sl(i,t.px[p[e]]),sl(o,t.py[p[e]]));a.at===0&&X.shaftBeam&&R.frzBeam.set(X.shaftBeam)}if(a.slices++,S&&a.at>=g){let e=H.shafts||lg,n=[];for(let r=0;r<p.length;r++)n.push(p[r]===t.far?$(e.peak,1):$(e.peakNear,1));let i=e.peakRange||lg;r.freezeEnd(n,$(i[0],dc[0]),$(i[1],dc[1])),R.frzBand.fill(0);for(let e=0;e<p.length;e++){let n=p[e]*4;R.frzBand[n]=a.ys[e],R.frzBand[n+1]=o+sl(m,t.px[p[e]]),R.frzBand[n+2]=c+sl(h,t.py[p[e]]),R.frzBand[n+3]=1}C=!0}}catch(e){S=!1,console.warn(`[renderer] light freeze failed — the shafts pass runs per frame.`,e)}if(R.camF[0]=v,R.camF[1]=y,R.camI[0]=b,R.camI[1]=x,X.quality=W,lc(),S&&!C)return!0;gc=null,el=gt,!S||!r.frozenTexture?(R.frz[2]=0,R.frzTex=null,R.frzBand.fill(0)):(R.frzTex=r.frozenTexture,R.frz[0]=1/r.frozenWidth,R.frz[1]=1/r.frozenHeight,R.frz[2]=1,tl=gt,Z.lightFreezes++,Z.lightFreezeCams=g)}let ul=-1,dl=null,fl=0,pl=0,ml=0,gl=0,_l=-1,tu=0,nu=!1,ru=[],iu=[],au=[],ou=!1,su=/* @__PURE__ */ new Set,cu=/* @__PURE__ */ new Int32Array(128),lu=0,uu=/* @__PURE__ */ new Int32Array(128),du=0,fu=!1,mu=/* @__PURE__ */ new Int32Array(256),hu=/* @__PURE__ */ new Int32Array(256),gu=/* @__PURE__ */ new Int32Array(256),_u=/* @__PURE__ */ new Float32Array(256),ed=0;function nd(){rd=ed;for(let e=0;e<rd;e++){let t=e*4,n=Math.floor(_u[t]-ml),r=Math.floor(_u[t+1]-gl);mu[t]=n,mu[t+1]=r,mu[t+2]=Math.ceil(_u[t]+_u[t+2]-ml)-n,mu[t+3]=Math.ceil(_u[t+1]+_u[t+3]-gl)-r}}let rd=0,od=0,sd=[``];function cd(){let e=pe?pe.casters:null;return typeof e==`string`&&e!==``&&e!==`all`?(sd[0]=e,sd):e===`all`||e===!0?`all`:Array.isArray(e)?e:null}let ud=e=>{let t=e&&e.parallax,n=e?e.width|0:0,r=e?e.height|0:0;return!!e&&(!t||t[0]===1&&t[1]===1)&&n>0&&r>0&&!!e.albedo&&!!e.aux&&e.albedo.length>=n*r*4&&e.aux.length>=n*r*4};function dd(e){e.length=0;let t=cd();if(!t){let t=_s();return t&&ud(t)&&e.push(t),!1}for(let n=0;n<U.length;n++){let r=U[n];if(!r||t!==`all`&&t.indexOf(r.name)<0)continue;if(!ud(r)){if(t!==`all`&&!su.has(r.name)){su.add(r.name);let e=r.parallax,t=e&&(e[0]!==1||e[1]!==1);console.warn(`[renderer] setLayers casters: layer '${r.name}' is left out of the shadow mask: ${t?`its parallax is [${e[0]}, ${e[1]}], and only a parallax-1 layer shares the play plane's px`:`its pixel arrays are not there (released, or empty)`}.`)}continue}let i=e.length;for(;i>0&&(+e[i-1].z||0)<(+r.z||0);)i--;e.splice(i,0,r)}if(t!==`all`)for(let e=0;e<t.length;e++){let n=t[e],r=!1;for(let e=0;e<U.length&&!r;e++)r=!!U[e]&&U[e].name===n;!r&&!su.has(n)&&(su.add(n),console.warn(`[renderer] setLayers casters: no layer is named '${n}' (the set has: ${U.map(e=>e&&e.name).join(`, `)}).`))}return!0}function fd(e,t,n,r,i){tu++;let a=null;for(let t=0;t<ru.length&&!a;t++)(ru[t].name||``)===e&&(a=ru[t]);if(!a)return;let o=(t|0)+(ou?(a.x|0)-ml:0),s=(n|0)+(ou?(a.y|0)-gl:0),c=md(o,s,r|0,i|0);c!==0&&(c===1?du=pd(uu,du,o,s,r|0,i|0):lu=pd(cu,lu,o,s,r|0,i|0))}function pd(e,t,n,r,i,a){let o=t*4,s=o===e.length?1/0:512;for(let c=0;c<t;c++){let t=c*4,l=Math.min(n,e[t]),u=Math.min(r,e[t+1]),d=Math.max(n+i,e[t]+e[t+2]),f=Math.max(r+a,e[t+1]+e[t+3]),p=(d-l)*(f-u)-e[t+2]*e[t+3]-i*a;p<s&&(s=p,o=t)}if(o<t*4){let t=Math.max(n+i,e[o]+e[o+2]),s=Math.max(r+a,e[o+1]+e[o+3]);n=Math.min(n,e[o]),r=Math.min(r,e[o+1]),i=t-n,a=s-r}else t++;return e[o]=n,e[o+1]=r,e[o+2]=i,e[o+3]=a,t}function md(e,t,n,r){let i=dl,a=ru.length;for(let e=0;e<a;e++)if(!ru[e].aux||ru[e].albedo!==iu[e])return 2;let o=Math.max(0,e),s=Math.max(0,t),c=Math.min(fl,e+n),l=Math.min(pl,t+r),u=gn(`cast`),d=(u[0]|u[1])!==0,f=0,p=0;if(!ou){let{albedo:e,aux:t}=ru[0],n=d?ru[0].mat:null;for(let r=s;r<l;r++)for(let a=(r*fl+o)*2,s=a+(c-o)*2;a<s;a+=2){if((p=n&&u[n[a]>>5]>>(n[a]&31)&1?hd(i,a,0,0):hd(i,a,t[a*2],e[a*2+3]))===2)return 2;f|=p}return f}for(let e=s;e<l;e++)for(let t=o,n=(e*fl+o)*2;t<c;t++,n+=2){let r=0,o=0;for(let n=0;n<a;n++){let i=ru[n],a=i.width|0,s=t+ml-(i.x|0),c=e+gl-(i.y|0);if(s<0||c<0||s>=a||c>=(i.height|0))continue;let l=(c*a+s)*4,f=i.aux[l],p=d&&i.mat?i.mat[l>>1]:0;f===0||r!==0&&f>r||u[p>>5]>>(p&31)&1||(r=f,o=i.albedo[l+3])}if((p=hd(i,n,r,o))===2)return 2;f|=p}return f}function hd(e,t,n,r){let i=e[t+1];return n===e[t]&&(r>=128?r===i:i<128)?0:r>=128||i>=128||fu?2:(e[t]=n,1)}function gd(e,t,n,r){let i=dl,a=Math.max(0,e),o=Math.max(0,t),s=Math.min(fl,e+n),c=Math.min(pl,t+r);if(s<=a||c<=o)return;let l=gn(`cast`),u=(l[0]|l[1])!==0;if(ou){for(let e=o;e<c;e++)i.fill(0,(e*fl+a)*2,(e*fl+s)*2);for(let e=0;e<ru.length;e++){let t=ru[e],n=t.albedo,r=t.aux,d=u?t.mat:null,f=t.width|0,p=t.height|0,m=(t.x|0)-ml,h=(t.y|0)-gl,g=Math.max(a,m),_=Math.max(o,h),v=Math.min(s,m+f),y=Math.min(c,h+p);for(let e=_;e<y;e++)for(let t=g,a=((e-h)*f+(g-m))*4,o=(e*fl+g)*2;t<v;t++,a+=4,o+=2){let e=r[a],t=d?d[a>>1]:0;e>0&&(i[o]===0||e<=i[o])&&!(l[t>>5]>>(t&31)&1)&&(i[o]=e,i[o+1]=n[a+3],Math.abs(n[a+3]-176)<=24&&(fu=!0))}}}else{let e=ru[0].albedo,t=ru[0].aux,n=u?ru[0].mat:null;for(let r=o;r<c;r++)for(let o=a,c=(r*fl+a)*4,u=(r*fl+a)*2;o<s;o++,c+=4,u+=2)n&&l[n[u]>>5]>>(n[u]&31)&1?(i[u]=0,i[u+1]=0):(i[u]=t[c],i[u+1]=e[c+3],Math.abs(e[c+3]-176)<=24&&(fu=!0))}}function _d(e){let t=dl;for(let n=0;n<rd;n++){let r=n*4,i=Math.max(0,mu[r]),a=Math.max(0,mu[r+1]),o=Math.min(fl,mu[r]+mu[r+2]),s=Math.min(pl,mu[r+1]+mu[r+3]);for(let n=a;n<s;n++)for(let r=i,a=(n*fl+i)*2;r<o;r++,a+=2)t[a]=e,t[a+1]=255}hu.set(mu),od=rd}function ef(){let e=L.sun,t=e.pass;if(!t||e.failed||typeof t.setCasterMap!=`function`)return;let n=dd(au),r=au,i=0,a=0,o=0,s=0;for(let e=0;e<r.length;e++){let t=r[e],c=n?t.x|0:t.x||0,l=n?t.y|0:t.y||0;(e===0||c<i)&&(i=c),(e===0||l<a)&&(a=l),(e===0||c+(t.width|0)>o)&&(o=c+(t.width|0)),(e===0||l+(t.height|0)>s)&&(s=l+(t.height|0))}let c=r.length?n?o-i:r[0].width|0:0,l=r.length?n?s-a:r[0].height|0:0,u=ht-_l,d=tu,f=nu;if(_l=ht,tu=0,nu=!1,!r.length||!(c>0&&l>0)){t.setCasterMap(null),ru.length=0,iu.length=0,lu=0,du=0,od=0,au.length=0;return}let p=c*l,m=typeof t.objZByte==`number`?t.objZByte:108,h=n===ou&&r.length===ru.length&&fl===c&&pl===l&&(!n||ml===i&&gl===a);for(let e=0;e<r.length&&h;e++)h=r[e].albedo===iu[e];let g=h&&!!dl&&u===d&&typeof t.updateCasterMap==`function`&&t.hasCasterMap;try{ru.length=0,iu.length=0;for(let e=0;e<r.length;e++)ru.push(r[e]),iu.push(r[e].albedo);if(!g)(!dl||dl.length<p*2)&&(dl=new Uint8Array(p*2)),fl=c,pl=l,ml=i,gl=a,ou=n,fu=!1,gd(0,0,c,l),nd(),_d(m),t.setCasterMap(dl,c,l,ml,gl);else{let e=dl;for(let e=0;e<lu;e++)gd(cu[e*4],cu[e*4+1],cu[e*4+2],cu[e*4+3]);let n=f?od:0;for(let e=0;e<n;e++)gd(hu[e*4],hu[e*4+1],hu[e*4+2],hu[e*4+3]);gu.set(hu),f&&nd(),_d(m);for(let n=0;n<du;n++)t.updateCasterMap(e,c,uu[n*4],uu[n*4+1],uu[n*4+2],uu[n*4+3],!1);for(let n=0;n<lu;n++)t.updateCasterMap(e,c,cu[n*4],cu[n*4+1],cu[n*4+2],cu[n*4+3]);for(let r=0;r<n;r++)t.updateCasterMap(e,c,gu[r*4],gu[r*4+1],gu[r*4+2],gu[r*4+3]);if(f)for(let n=0;n<rd;n++)t.updateCasterMap(e,c,mu[n*4],mu[n*4+1],mu[n*4+2],mu[n*4+3]);Z.castRects+=lu}}catch(e){console.warn(`[renderer] world-space shadow mask failed — the sun pass marches the screen.`,e);try{t.setCasterMap(null)}catch{}ru.length=0,iu.length=0}g||Z.castBuilds++,lu=0,du=0,au.length=0,lc()}let tf=[`gbuffer`,`extract`,`sun`,`gi`,`shafts`,`composite`,`fx`,`bloom`,`lut`,`ui`,`present`],nf=new Float64Array(tf.length),rf=!1,af=16;function of(e){F&&F.begin(tf[e]),rf&&(ne[2]=performance.now())}function sf(e){if(rf&&(nf[e]=performance.now()-ne[2]),F&&F.end(),h){let t=x.getError();t!==x.NO_ERROR&&t!==x.CONTEXT_LOST_WEBGL&&(Z.glErrors++,es.has(e)||(es.add(e),console.error(`[renderer] GL error 0x${t.toString(16)} after pass "${tf[e]}"`)))}}function cf(e,t){let n=e.white?N:P;if(!e.pass||e.failed||fe.has(e.name))return n;let r=n;try{let n=t?e.pass.render(X,t):e.pass.render(X);if(!(n instanceof WebGLTexture))throw Error(`render() did not return a WebGLTexture`);r=n}catch(t){e.failed=!0,rs(),console.warn(`[renderer] ${e.name} pass failed — disabled, using a neutral texture.`,t)}return lc(),r}let uf=null;if(p&&typeof ResizeObserver<`u`){uf=new ResizeObserver(e=>{let t=e[e.length-1],n=t.devicePixelContentBoxSize;if(n&&n[0])se=n[0].inlineSize,ce=n[0].blockSize;else{let e=window.devicePixelRatio||1,n=t.contentBoxSize&&t.contentBoxSize[0];se=Math.round((n?n.inlineSize:t.contentRect.width)*e),ce=Math.round((n?n.blockSize:t.contentRect.height)*e)}});try{uf.observe(e,{box:`device-pixel-content-box`})}catch{uf.observe(e)}}function df(){if(!p)return;let t=se,n=ce;if(!(t>0&&n>0)){let r=typeof window<`u`&&window.devicePixelRatio||1;t=Math.round((e.clientWidth||0)*r),n=Math.round((e.clientHeight||0)*r)}t>0&&n>0&&(e.width!==t||e.height!==n)&&(e.width=t,e.height=n)}let pf=e=>{e.preventDefault(),K=!0,Z.contextLost=!0,G=!1},hf=()=>{try{let e=performance.now();rc(),K=!1,Z.contextLost=!1;let t=performance.now();typeof rp.onContextRestored==`function`&&rp.onContextRestored(),Z.restoreMs[0]=t-e,Z.restoreMs[1]=performance.now()-t}catch(e){console.error(`[renderer] could not rebuild GL resources after context restore`,e)}};e.addEventListener(`webglcontextlost`,pf),e.addEventListener(`webglcontextrestored`,hf);function gf(e,t){let n=E.classes;switch(e){case`final`:return A.render(mo,po,Y.gAux,R,n,!0,t,Y.gAlbedo,w.tagTex);case`prelut`:return A.render(mo,po,Y.gAux,R,n,!1,t,Y.gAlbedo);case`albedo`:case`depth`:case`emissive`:case`occluder`:return A.renderDebug(e,Y.gAlbedo,Y.gAux,Y.gAlbedo,n,1,t);case`scene`:return A.renderDebug(`scene`,Y.gAlbedo,Y.gAux,O.texture,n,1,t);case`sun`:return A.renderDebug(`sun`,Y.gAlbedo,Y.gAux,Y.sun,n,1,t);case`shadow`:return A.renderDebug(`shadow`,Y.gAlbedo,Y.gAux,Y.sun,n,1,t);case`normal`:case`material`:case`occlusion`:return A.renderDebug(e,Y.gAlbedo,Y.gAux,Y.gMat,n,1,t);case`gi`:return A.renderDebug(`gi`,Y.gAlbedo,Y.gAux,Y.gi,n,2,t);case`shafts`:return A.renderDebug(`shafts`,Y.gAlbedo,Y.gAux,Y.shafts,n,2,t);case`bloom`:return A.renderDebug(`linear`,Y.gAlbedo,Y.gAux,po,n,1,t);case`ramp`:return A.renderDebug(`ramp`,Y.gAlbedo,Y.gAux,w.tagTex||P,n,1,t);case`hdr`:return A.renderDebug(`linear`,Y.gAlbedo,Y.gAux,mo,n,1,t);case`fog`:case`light`:case`lightstops`:case`haze`:{let r=k.render(Y,R,e===`fog`?hl.fog:e===`haze`?hl.haze:hl.light,k.scratch);return e===`light`?A.renderDebug(`lightHatch`,Y.gAlbedo,Y.gAux,r,n,.5,t):e===`lightstops`?A.renderDebug(`lightStops`,Y.gAlbedo,Y.gAux,r,n,1,t):A.renderDebug(`linear`,Y.gAlbedo,Y.gAux,r,n,e===`haze`?2:1,t)}default:return ts.has(e)||(ts.add(e),console.warn(`[renderer] unknown debugView "${e}" — showing final`)),A.render(mo,po,Y.gAux,R,n,!0,t,Y.gAlbedo,w.tagTex)}}let _f=e=>e===`final`||e===`prelut`||!ag.includes(e),ep={dim:0,a:null,b:null,mix:0,table:null};function tp(e){return!(R.scan[0]>0&&R.scan[0]<1)||e!==`final`?null:(ep.dim=R.scan[0],ep.a=A.resolve(R.palette),ep.b=ep.a&&R.opts[1]>0?A.resolve(R.paletteB):null,ep.mix=R.opts[1],ep.table=ep.a?A.scanTable(ep.a,ep.dim,w.ramps,oo):null,ep)}let np=null,rp={canvas:e,get gl(){return x},get caps(){return S},width:n,height:r,bufWidth:i,bufHeight:a,depth:s,batch:C,fx:w,ui:T,debugView:`final`,stats:Z,ctx:X,camera:{x:0,y:0},time:0,get loop(){return H.loop>0?+H.loop:R.pageLoop},set loop(e){R.pageLoop=e>0?+e:0},get quality(){return W},get layout(){return j.layout},setEnvironment(e){ss(e),H=e||lg},get environment(){return H},registerRamps(e){w.ramps.add(e,H),!K&&w.ramps.size&&(w.prepare(),A.setRamps(w.ramps))},setEnvironmentSpread(e,t=1,n){e1(n),sr=e||null,lr=e&&t!==null&&t<1?Math.max(0,+t):1,n!==void 0&&(fr=n)},frameLights(){let e=[];for(let t=0;t<to;t++){let n=ga[t],r=n.shape,i={name:n.name,x:n.x,y:n.y,radius:n.radius,kind:n.kind?eu[n.kind]:`pool`,intensity:n.intensity,color:[n.color[0],n.color[1],n.color[2]]};n.kind===4?(i.dir=Math.atan2(r.dy,r.dx),i.angle=r.share*180):n.kind===5?(i.x0=n.x-r.hx,i.y0=n.y-r.hy,i.x1=n.x+r.hx,i.y1=n.y+r.hy):n.kind===6&&(i.across=[r.ux,r.uy],i.up=[r.vx,r.vy]),e.push(i)}for(let{plane:t,...n}of H&&H.lamps||[])e.push({name:``,kind:`point`,intensity:1,radius:64,color:[1,1,1],...n.kind===`tube`?{x:(n.x0+n.x1)/2,y:(n.y0+n.y1)/2}:{},...n,layer:t});return e},get lightsFree(){let e=H&&H.lights&&H.lights.budget>=1?Math.min(k.pointStats.slots,Math.round(H.lights.budget)):k.pointStats.budget;for(let t=0;t<to;t++){let i=ga[t],a=i.radius*4+Math.abs(i.shape.hx),o=i.radius*4+Math.abs(i.shape.hy);i.kind!==0&&i.intensity>0&&i.x>rp.camera.x-a&&i.x<rp.camera.x+n+a&&i.y>rp.camera.y-o&&i.y<rp.camera.y+r+o&&e--}return e>0?e:0},openNear(e,t,n){return at(e,t,n)},setLayers(e,t){__(t),U=e||[],pe=t,su.clear(),he.length=0,tt.clear(),ot=0,ft=!1;let n=R.playExt;n[0]=n[1]=ig,n[2]=n[3]=-536870912;for(let e of U){let t=e&&e.parallax,r=e?e.width|0:0,i=e?e.height|0:0;if(!e||t&&(t[0]!==1||t[1]!==1)||r<=0||i<=0)continue;let a=e.x|0,o=e.y|0;a<n[0]&&(n[0]=a),o<n[1]&&(n[1]=o),a+r-1>n[2]&&(n[2]=a+r-1),o+i-1>n[3]&&(n[3]=o+i-1)}n[2]<n[0]&&(n[0]=n[1]=-536870912,n[2]=n[3]=ig);for(let e of U)e&&e.aux&&e.albedo&&e.parallax&&e.parallax[0]===1&&e.parallax[1]===1&&(t&&t.keep&&t.keep.indexOf(e.name)<0||he.push(e));let r=t&&t.keep?t.keep:null,i=U.length!==me.length;for(let e=0;e<U.length&&!i;e++){let t=U[e],n=me[e];(!t||t!==n&&t.albedo!==n)&&(i=!0)}me.length=0;for(let e=0;e<U.length;e++){let t=U[e];me.push(t?!r||r.indexOf(t.name)>=0?t.albedo:t:null)}K||E.setLayers(U,t),ht++,i&&(gt++,R.darkEnv=null),i?(is(),ha.on&&ha.newScene(performance.now())):tc(0,0,0,0),or=!1},get layersPending(){return K?0:E.pending},get layerStats(){return E.stats},updateLayerRect(e,t,n,r,i,a=!0){if(K)return!1;fd(e,t,n,r,i);let o=_s();return a&&o&&o.name===e&&tc(t,n,r,i),ht++,E.updateLayerRect(e,t,n,r,i)},addLiveLayer(e,t){g_(t);let n=Math.round(t.w),r=Math.round(t.h),i=t.parallax??1;if(typeof t.draw!=`function`)throw Error(`addLiveLayer("${e}"): needs draw(gl, targets)`);if(!(n>0&&r>0)||S&&Math.max(n,r)>S.maxTextureSize)throw Error(`addLiveLayer("${e}"): ${t.w} × ${t.h} px (1 … ${S?S.maxTextureSize:4096} a side)`);let a={name:e,x:Math.round(t.x),y:Math.round(t.y),w:n,h:r,z:$(t.z,s.Z.SURFACE),px:typeof i==`number`?i:i[0],py:typeof i==`number`?i:i[1],draw:t.draw,glows:typeof t.glows==`function`?t.glows:null,casts:t.casts!==!1,shade:!!t.shade,keep:!!t.keep,depth:!!t.depth,mats:t.mats?un(t.mats):null,target:null,t:null,dirty:!0,shown:!1,failed:!1,epoch:0,castEpoch:-1,bx:0,by:0,seen:!1};for(let t of mt)if(t.name===e){ic(t);break}let o=mt.length;for(;o>0&&mt[o-1].z<a.z;)o--;return mt.splice(o,0,a),cc(),{name:e,touch(){a.dirty=!0,or=!1},remove(){mt.indexOf(a)>=0&&(ic(a),cc())},get live(){return!a.failed&&mt.indexOf(a)>=0}}},setScreenShake(e,t){le[0]=+e||0,le[1]=+t||0},setZoom(e,t,n){j.setZoom(e,t,n)},get zoom(){return j.zoom},setDarkMap(e,t,n,r){h_(r);let i=R.darkMap;if(e|=0,t|=0,!n||!(e>0&&t>0)||n.length<e*t)return rp.clearDarkMap(),!1;let a=e*t,o=0;for(let e=0;e<a;e++)o+=n[e];return i.cols=e,i.rows=t,i.data=n,i.x=r?$(r.x,0):0,i.y=r?$(r.y,0):0,i.tile=r?Math.max(1,$(r.tile,8)):8,i.mean=o/(255*a),i.on=!0,i.version++,or=!1,!0},clearDarkMap(){let e=R.darkMap;(e.on||e.data)&&(e.on=!1,e.data=null,e.mean=1,e.version++,or=!1)},get darkMap(){return R.darkMap.on?R.darkMap:null},setCasterRects(e,t){let n=e?Math.max(0,Math.min(64,Math.min(t===void 0?1/0:t|0,e.length/4|0))):0,r=n===ed;for(let t=0;t<n*4&&r;t++)_u[t]!==Math.fround(+e[t])&&(r=!1);if(r)return n;for(let t=0;t<n*4;t++)_u[t]=+e[t];return ed=n,nu=!0,or=!1,n},onContextRestored:null,begin(e,t){R.camF[0]=+e.x||0,R.camF[1]=+e.y||0,R.camI[0]=Math.floor(R.camF[0]),R.camI[1]=Math.floor(R.camF[1]),ne[1]=ne[0],ne[0]=t===void 0?(performance.now()-ae)/1e3:t,R.time[0]=ne[0],rp.camera.x=R.camF[0],rp.camera.y=R.camF[1],rp.time=ne[0],X.camera.x=R.camI[0],X.camera.y=R.camI[1],X.cameraF.x=R.camF[0],X.cameraF.y=R.camF[1],X.time=ne[0],X.dt=ne[0]-ne[1],C.clear().resetStyle(),w.clear().resetStyle(),w.env=H,T.clear(),to=0,no.begin(R.camI[0],R.camI[1],n,r),R.flash[0]=R.flash[1]=R.flash[2]=0,R.flash[3]=1,z[0]=z[1]=z[2]=0,B=!1,R.airHeld=null,R.airAmount=0,G=!0},lens(e,t,n,r,i,a,o=0,s=null){m_(s),w._addLens(e,t,n,r,i,a,o,s)},fillAir(e,t=1){p_(e);let n=te(e),r=Math.round(8*Math.min(1,Math.max(0,t)))/8,i=e=>e.show??D.dust.show;n&&r>0&&(!R.airHeld||i(n)*r>i(R.airHeld)*R.airAmount)&&(R.airHeld=n,R.airAmount=r)},flash(e,t,n=`camera`){if(n!==`camera`&&n!==`light`)throw Error(`r.flash: no mode "${n}" (camera, light)`);if(!(t>0))return;let r=typeof e==`number`,i=R.flash,a=n===`camera`?Math.min(1,t):t;for(let t=0;t<3;t++){let o=r?(e>>16-8*t&255)/255:+e[t]||0;n===`light`?z[t]+=a*(r?fg(o):o):i[t]=i[t]*(1-a)+a*(r?o:pg(o))}n===`light`?B=!0:i[3]*=1-a},get screenFx(){return V},set screenFx(e){V=!!e},addLight(e){if(as(e),to>=256)return;let t=ga[to];t||(t=ga[to]={x:0,y:0,color:/* @__PURE__ */ new Float32Array(3),shape:pu(),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:``},_a[to]={x:0,y:0,color:t.color,shape:t.shape,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:``}),t.important=!!e.important,t.name=typeof e.name==`string`?e.name:``,t.x=e.x,t.y=e.y,t.intensity=$(e.intensity,1),t.radius=$(e.radius,64*b(n,r)),t.soft=!!e.soft,t.aspect=Math.min(8,Math.max(.125,$(e.aspect,1))),t.gi=Math.min(4,Math.max(0,$(e.gi,1)));let i=e.kind;if(t.kind=i===`point`||i===1?1:i===`spark`||i===2?2:i===`glow`||i===3?3:i===`spot`||i===4?4:i===`tube`||i===5?5:i===`pane`||i===6?6:0,td(t.shape,e,t.kind),t.shape.land||(t.gi=0),t.kind!==6||t.shape.land&&id(t.shape)>0){if(t.kind===5){let e=t.shape;t.x=e.mx,t.y=e.my,e.hx*e.hx+e.hy*e.hy<.25&&(t.kind=1)}else if(t.kind===6){let n=t.shape;t.x=n.mx,t.y=n.my,t.radius=ad(n),t.soft=!0,e.gi===void 0&&(t.gi=.2)}cg(t.color,e.color,1,1,1),to++}},emit(e,t,n,r,i=1){no.add(e,t,n,r,i)},emitPoints(e,t,n=1){no.addPoints(e,t,n)},end(){!G||K||x.isContextLost()?G=!1:(G=!1,or=!1,rp._frame(),ha.on&&!dn&&ha.frame(performance.now()))},_frame(){let e=Z.spread;if(!hi()){ei&&(si=H,ni=!1,e.on=!1,e.level=1),rp._frameCore();return}ea();let t=H,n=Z.lightFreezes;si===sr&&ci!==sr&&(gi(),ci=si,si=null),ni&&en!==-1||(li=-1,fi=-1);let r=en,i=tn,a=nn;gi(),H=sr,cr=t,dr=1,en=li,tn=fi,nn=pi;try{rp._frameCore()}finally{li=en,fi=tn,pi=nn,en=r,tn=i,nn=a,gi(),H=t,cr=null,dr=0}dr=2;try{rp._frameCore()}finally{dr=0}ci=sr,si=t,ni=!0,e.on=!0,e.level=lr,e.cell=_r,e.frames++,ms(2),Z.lightFreezes-n>=2?++ri>=2&&!ii&&(ii=!0,console.warn(`[renderer] setEnvironmentSpread: the two environments differ in the frozen background light (env.shafts, env.well or the shape of sky.glow), so it is rebuilt twice per frame while the spread runs (${Z.lightFreezeCams} cameras each time). Keep those fields equal across a spread, or change them on a stop of their own with no spread.`)):ri=0},_frameCore(){dr!==2&&(rf=ie&&(af<=1||Z.frame%af===0))&&(ne[3]=performance.now());let e=R.camI[0],t=R.camI[1];df(),R.noScreen=!V||w.skipAir,R.noAir=w.skipAir,R.lensCount=w.lensCount,s_(H,R,X,n,r),lc();let o=0,s=!1;E.pending===0?(hs()&&(gs(),s=!0),ul!==ht&&(s=!0),(ul!==ht||nu)&&(ul=ht,ef())):(R.frz[2]=0,uc=-1),dr!==1&&nc(fn||dn,s),of(0);let c=mt.length&&dr!==2?E.refreshLive(lc):0;o+=c,dr!==2&&(Z.liveDraws=c),o+=E.render(R,C),Y.gStill=E.still,sf(0);for(let n=0;n<to;n++){let r=ga[n],i=_a[n];i.x=r.x-e+1,i.y=r.y-t+1,i.intensity=r.intensity,i.radius=r.radius,i.kind=r.kind,i.soft=r.soft,i.aspect=r.aspect,i.gi=r.gi,i.important=r.important,i.name=r.name}if(st(),pt(),dt(),_o(),B)for(let e=0;e<3;e++){let t=z[e];R.ambNear[e]+=t,R.ambNear0[e]+=t,R.ambFar[e]+=t,R.ambFar0[e]+=t,R.farAmbNear[e]+=t,R.farAmbFar[e]+=t;for(let n=0;n<12;n+=4)R.ambL[n+3]>0&&(R.ambL[n+e]+=t)}for(eo.length>to&&(eo.length=to);eo.length<to;)eo.push(_a[eo.length]);of(1);let l=!!L.gi.pass&&!L.gi.failed&&!fe.has(`gi`);X.lampGain=R.lampGain=l&&R.floor[0]>.5&&R.pt[0]>0?R.lightGain:0;let u=l&&W!==`low`&&(typeof L.gi.pass.wantsGuard!=`function`||L.gi.pass.wantsGuard(W))?de:0,d=u===0&&W===`low`&&l&&typeof L.gi.pass.lowPool==`function`&&L.gi.pass.lowPool(),p=0x811c9dc5,h=0x811c9dc5,g=0x811c9dc5,_=E.scrollHash(R.camF),v=_===rn,y=mt.length?E.liveHash(R.camF,u):0;rn=_,E.askBatch(C,R.camF,u);let b=E.lightStamp!==an,D=b&&on;an=E.lightStamp,on=b,p=Math.imul(p^e,16777619),p=Math.imul(p^t,16777619),p=Math.imul(p^u,16777619),p=Math.imul(p^y,16777619),p=Math.imul(p^_,16777619),g=Math.imul(p^ht,16777619),g=Math.imul(g^C.hash(),16777619),g=Math.imul(g^to,16777619),p=Math.imul(p^E.lightStamp,16777619),p=Math.imul(p^(d?2:0),16777619),p=Math.imul(p^(v&&!D?C.lightHash(E.lightSeen(R.camF,u),Math.floor(R.camF[0])-1-u,Math.floor(R.camF[1])-1-u):-1),16777619),_t[0]=R.gain[0],_t[1]=R.gain[1],_t[2]=R.lightGain,_t[3]=0;for(let e=0;e<8;e++)p=Math.imul(p^J[e],16777619),g=Math.imul(g^J[e],16777619);for(let e=0;e<to;e++){let t=_a[e];if(t.kind>=4&&!(t.gi>0)||rl(R,t))continue;let n=t.gi>0&&t.intensity>0&&t.radius>0;_t[0]=t.x,_t[1]=t.y,_t[2]=t.radius,_t[3]=t.intensity>0?Math.max(1,t.kind):0;for(let e=0;e<8;e++)g=Math.imul(g^J[e],16777619),n&&(p=Math.imul(p^J[e],16777619));if(t.kind>=4){let e=t.shape;_t[0]=e.dx,_t[1]=e.dy,_t[2]=e.share*e.lit+e.hx,_t[3]=e.hy+e.far;for(let e=0;e<8;e++)g=Math.imul(g^J[e],16777619),n&&(p=Math.imul(p^J[e],16777619));if(t.kind===6){_t[0]=e.ux,_t[1]=e.uy,_t[2]=e.vx,_t[3]=e.vy;for(let e=0;e<8;e++)g=Math.imul(g^J[e],16777619),n&&(p=Math.imul(p^J[e],16777619))}}let r=t.intensity*(t.gi??1)*(t.soft?-1:1);_t[0]=t.color[0]*r,_t[1]=t.color[1]*r,_t[2]=t.color[2]*r;for(let e=0;e<6;e++)g=Math.imul(g^J[e],16777619),n&&(h=Math.imul(h^J[e],16777619))}if(p&=0x3fffffff,h&=0x3fffffff,g&=0x3fffffff,X.fieldStatic=!dn&&p===en,X.lightStill=X.fieldStatic&&h===tn&&dr===0,X.sceneStatic=!dn&&en>=0&&g===nn,en=p,tn=h,nn=g,!X.lightStill){if(u>0){o+=E.renderWide(R,C,u);let e=E.wideTarget;q&&q.target.width===i+2*u||(q&&q.dispose(),q=ll(x,S,{width:i+2*u,height:a+2*u})),o+=q.render(e.tex[0],e.tex[1],R,_a,to,u),O.copyFrom(q.target,u),ln=q.lightsDrawn}else o+=O.render(Y.gAlbedo,Y.gAux,R,_a,d?0:to),ln=O.lightsDrawn}d&&(ln=to),X.sceneWide=u>0&&q?q.texture:null,X.gAlbedoWide=u>0?E.wideTarget.tex[0]:null,X.guard=u,sf(1),X.sceneEmpty=!dn&&ln===0&&!C.hasEmissive&&!E.emissiveInView(R.camF,u),X.giFull=fn,no.finish(),X.gAlbedo=Y.gAlbedo,X.gAux=Y.gAux,X.gMat=Y.gMat,X.scene=O.texture,X.env=H,X.time=ne[0],X.dt=ne[0]-ne[1],X.frame=Z.frame,X.camera.x=e,X.camera.y=t,X.cameraF.x=R.camF[0],X.cameraF.y=R.camF[1],X.quality=W,of(2),Y.sun=cf(L.sun),sf(2),X.sunTex=Y.sun,of(3),Y.gi=cf(L.gi),sf(3),X.giTex=Y.gi;let M=L.gi.pass&&!L.gi.failed?L.gi.pass.directionTex:null;Y.giDir=M instanceof WebGLTexture?M:null;let N=L.gi.pass&&!L.gi.failed&&Y.gi!==P?L.gi.pass.encoding:null;Y.giRange=N&&N.type===`sqrt`?N.range|0:0,of(4);let ee=R.frz[2]>.5&&!!R.frzTex&&!fe.has(`shafts`),I=L.shafts.pass,te=hn||E.classes.far<0||!I||!I.canFreeze;Y.shafts=ee?R.frzTex:te?cf(L.shafts):P,Y.frozen=ee,sf(4),X.shaftsTex=Y.shafts,of(5),Y.matOn=E.hasMat||mn()>1||C.hasMarks,Y.matOn&&dr!==1&&ao(H),k.syncLamps(R,H.lamps,E),dr===1&&(X.env=cr),mo=k.render(Y,R),dr===1&&(X.env=H),o++,sf(5),of(6),Y.dark=k.dark,Y.matTab=Y.matOn?k.materials:null,w.cover=uo()&&Y.matOn,w.cover&&fo(H),A.setSurfaces(w.cover?Y.gMat:null),w.flush(k.target,Y,R)>0&&o++,w.tagged!==0&&w.ramps.check(w.tagged,H),sf(6),of(7),po=W===`low`&&!_n?P:cf(L.bloom,mo),sf(7),of(8);let U=j.zoom,G=U[2];R.window[0]=U[0]+n/(2*G),R.window[1]=U[1]+r/(2*G),R.window[2]=2*G/n,R.window[3]=2*G/r,A.setCycles(R,R.time,R.palette,Y.matOn?Y.gMat:null,Y.matTab);let K=gf(rp.debugView,A.target);if(o++,dr===1){A.spreadHold(),sf(8),lc();return}dr===2&&(A.spreadKeep(lr,_r,E.classes.scroll,ai),o++,lc()),sf(8),of(9),T.flush()>0&&o++,sf(9),of(10),j.render(K,_f(rp.debugView)?T.target.tex[0]:null,E.classes,x.drawingBufferWidth,x.drawingBufferHeight,oe,f,m,le,tp(rp.debugView)),o++,sf(10);let ae=L.gi.pass;Z.giSkipped=ae&&!L.gi.failed&&!fe.has(`gi`)&&ae.debug?ae.debug.stats.skipped:`none`,F&&F.poll(),re=!0,Z.frame++,Z.drawCalls=o,Z.batchInstances=C.lastCount,Z.fxInstances=w.lastCount,Z.uiInstances=T.lastCount,Z.instances=C.lastCount+w.lastCount+T.lastCount,Z.lights=to,Z.emits=no.n,Z.emitPower=Math.round(no.power),Z.points=k.pointStats.used,Z.pointCandidates=k.pointStats.candidates,Z.lightBudget=k.pointStats,Z.lamps=k.lampStats,Z.gpuBytes=function(e){let t=rr.get(e);return t?t.bytes:0}(x),Z.scale=j.layout.scale,rf&&(ho.gbuffer=nf[0],ho.extract=nf[1],ho.sun=nf[2],ho.gi=nf[3],ho.shafts=nf[4],ho.composite=nf[5],ho.fx=nf[6],ho.bloom=nf[7],ho.lut=nf[8],ho.ui=nf[9],ho.present=nf[10],ho.total=performance.now()-ne[3])},capture(e){let t=new Uint8Array(n*r*4);if(K||!re)return{width:n,height:r,data:t};let i=e??rp.debugView,a=i===`scan`?`final`:i;lc();let o=a===rp.debugView?A.texture:gf(a,A.scratch);return M||=gr(x,{width:n,height:r,attachments:[{}]}),j.compose(o,_f(a)?T.target.tex[0]:null,E.classes,M,i===`scan`?tp(a):null,rp.captureShake&&a===`final`?le:void 0),x.readPixels(0,0,n,r,x.RGBA,x.UNSIGNED_BYTE,t),x.bindFramebuffer(x.FRAMEBUFFER,null),{width:n,height:r,data:t}},captureDataURL(e,t=1){rp.captureSettle&&!or&&!K&&re&&!x.isContextLost()&&rp.settle();let n=Math.round(t)>=2&&tp(e??rp.debugView)?rp.capture(`scan`):null;return n1(rp.capture(e),t,np||=document.createElement(`canvas`),n)},get scanDim(){return R.scan[0]<1?R.scan[0]:0},setQuality(e){ha.set(!1),us(e)},setAutoQuality(e){if(f_(e),!e){ha.set(!1);return}ha.set(e,performance.now());let t=ma.indexOf(W);S&&S.software&&t>ha.floorIndex?ps(ma[ha.floorIndex],`software`):t<ha.floorIndex?us(ma[ha.floorIndex]):t>ha.ceilIndex&&us(ma[ha.ceilIndex]),Z.autoTier=W},get autoQuality(){return ha.on?ha.info(W):null},noteHidden(){ha.hidden()},onAutoQuality:null,captureSettle:!0,captureShake:!1,get shaftMarch(){return hn},set shaftMarch(e){hn=!!e,uc=-1},get lowBloom(){return _n},set lowBloom(e){_n=!!e},get skyPending(){return ca&&oa<sa},finishSky(){return K||!E||x.isContextLost()||E.pending>0?!1:(s_(H,R,X,n,r),nc(!0),!!X.skyMap)},get skyMapEnabled(){return na},set skyMapEnabled(e){na=!!e,ra=-1,en=-1,tn=-1,or=!1},get scrollClasses(){return K||!E?[]:E.scrollClasses()},get casterLayers(){let e=[],t=[];for(let t=0;t<ru.length;t++)e.push(ru[t].name||``);let n=Math.ceil((s.playMin-.004)*255),r=Math.floor((s.playMax+.02)*255);for(let e=0;e<U.length;e++){let i=U[e];if(!ud(i)||ru.indexOf(i)>=0)continue;let a=i.albedo,o=i.aux,s=(i.width|0)*(i.height|0)*4;for(let e=0;e<s;e+=4)if(a[e+3]>=128&&o[e]>=n&&o[e]<=r){t.push(i.name||``);break}}return{mask:e,merged:ou&&e.length>0,left:t}},get lightPending(){return il=3,al=gt,ar||!K&&!!E&&(E.pending>0||el!==gt)},finishLight(){if(K||!E||x.isContextLost()||E.pending>0||nl!==gt)return!1;if(s_(H,R,X,n,r),lc(),ar||hs()){_c=!0;try{gs()}finally{_c=!1}lc()}return!ar},get freezeQuality(){return W},setPassEnabled(e,t){let n=L[e];if(!n)return!1;let r=!!n.pass&&!n.failed&&!fe.has(e);return t?(fe.delete(e),n.pass||n.failed||K||ns(n,!0)):fe.add(e),(!!n.pass&&!n.failed&&!fe.has(e))===r||(en=-1,tn=-1,or=!1,e===`shafts`&&(uc=-1,R.frz[2]=0),e===`gi`&&(ra=-1),rs()),!0},passEnabled(e){let t=L[e];return!!t&&!!t.pass&&!t.failed&&!fe.has(e)},passObject(e){let t=L[e];return t&&t.pass&&!t.failed?t.pass:null},bench(e){d_(e);let t=Math.max(2,(e&&e.frames||40)&-2),n=Math.max(1,e&&e.rounds||3),r=[`gi`,`sun`,`shafts`,`bloom`],i={frames:t,rounds:n,quality:W,guard:de,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(K||x.isContextLost())return i;let a=r.map(e=>fe.has(e)),o=()=>{r.forEach((e,t)=>{a[t]?fe.add(e):fe.delete(e)})},s=new Float64Array(r.length+2).fill(1/0);dn=!0;try{for(let e=0;e<n;e++){o(),s[0]=Math.min(s[0],cs(t));for(let e=0;e<r.length;e++)o(),fe.add(r[e]),s[1+e]=Math.min(s[1+e],cs(t));for(let e of r)fe.add(e);s[r.length+1]=Math.min(s[r.length+1],cs(t))}}finally{o(),dn=!1,en=-1,tn=-1}let c=e=>Math.round(e*1e3)/1e3;return i.total=c(s[0]),i.base=c(s[r.length+1]),i.gi=c(s[0]-s[1]),i.sun=c(s[0]-s[2]),i.shafts=c(s[0]-s[3]),i.bloom=c(s[0]-s[4]),i},async calibrate(e){u_(e);let t=e&&e.budgetMs||8,n=Math.max(2,(e&&e.frames||24)&-2),r=e&&e.gapMs!=null?Math.max(0,+e.gapMs||0):60,i=e&&e.tiers||[`high`,`med`,`low`],a=W,o={budgetMs:t,pick:a};if(K||x.isContextLost()||!i.length)return a;let s=i[i.length-1],c=!!(S&&S.software)&&!(e&&e.measure===!0);c&&(o.software=!0),dn=!0;try{for(let e of c?[]:i){us(e),rp._frame(),os();let i=performance.now();rp._frame(),os();let a=performance.now()-i;if(a<t*6&&(a=cs(4)),a<t*4){a=1/0;for(let e=0;e<3&&!((a=Math.min(a,cs(n)))<t*.6||K||x.isContextLost());e++)dn=!1,await new Promise(e=>setTimeout(e,r)),dn=!0}if(o[e]=Math.round(a*100)/100,a<t){s=e;break}if(K||x.isContextLost())break}}finally{dn=!1,en=-1,tn=-1}o.pick=s,Z.calibration=o;let l=!(e&&e.apply===!1);return us(l?s:a),l&&e&&e.auto?rp.setAutoQuality({floor:i[i.length-1],ceil:i[0]}):l&&ha.set(!1),s},settle(e=8,t=!0){if(K||x.isContextLost())return 0;t&&is(),fn=!0;try{for(let t=0;t<e;t++)rp._frame()}finally{fn=!1}return or=e>=8&&t,e},setGuardBand(e){(de=Math.max(0,Math.min(128,e|0)))===0&&!K&&(E.freeWide(),q&&=(q.dispose(),null)),en=-1,tn=-1},get guardBand(){return de},setProfile(e,t){ie=!!e,t!==void 0&&(af=Math.max(1,t|0))},setScale(e){oe=e>0?e:0},preloadPalette(e,t){l_(t);let n=()=>{if(K)return;let t=A.resolve(e);t&&(Z.lutBuildMs=t.buildMs)};if(t&&t.async)return ue(e,t).then(n);n()},clientToView(t,n){let r=e.getBoundingClientRect(),i=j.layout,a=r.width>0?e.width/r.width:1,o=r.height>0?e.height/r.height:1;return{x:((t-r.left)*a-i.x)/i.scale,y:((n-r.top)*o-i.y)/i.scale}},get contextLost(){return K},dispose(){if(e.removeEventListener(`webglcontextlost`,pf),e.removeEventListener(`webglcontextrestored`,hf),uf&&uf.disconnect(),!K){for(let e of[`sun`,`gi`,`shafts`,`bloom`]){let t=L[e];if(t.pass&&typeof t.pass.dispose==`function`)try{t.pass.dispose()}catch{}}for(let e of[`gi`,`bloom`]){let t=oi[e];if(t.pass&&typeof t.pass.dispose==`function`)try{t.pass.dispose()}catch{}}C.dispose(),w.dispose(),T.dispose(),E.dispose(),O.dispose(),k.dispose(),A.dispose(),j.dispose(),q&&q.dispose(),ta&&=(ta.dispose(),null),F&&typeof F.dispose==`function`&&F.dispose(),M&&M.dispose(),x.deleteTexture(N),x.deleteTexture(P)}}};return rc(),rp}function n1(e,t=1,n,r=null){let i=n||document.createElement(`canvas`),a=Math.max(1,Math.round(t));i.width=e.width,i.height=e.height;let o=i.getContext(`2d`);if(o.putImageData(new ImageData(new Uint8ClampedArray(e.data.buffer,e.data.byteOffset,e.data.length),e.width,e.height),0,0),a===1)return i.toDataURL(`image/png`);let s=document.createElement(`canvas`);s.width=e.width*a,s.height=e.height*a;let c=s.getContext(`2d`);if(c.imageSmoothingEnabled=!1,c.drawImage(i,0,0,s.width,s.height),r){o.putImageData(new ImageData(new Uint8ClampedArray(r.data.buffer,r.data.byteOffset,r.data.length),e.width,e.height),0,0);for(let t=0;t<e.height;t++)c.drawImage(i,0,t,e.width,1,0,t*a+a-1,s.width,1)}return s.toDataURL(`image/png`)}export{a as A,g as C,h as D,w as E,b as O,E as S,y as T,fi as _,_g as a,z as b,r_ as c,_c as d,ss as f,ai as g,di as h,e_ as i,r as j,i as k,s_ as l,Z as m,o_ as n,n1 as o,as as p,ag as r,t1 as s,mg as t,pu as u,oi as v,_ as w,T as x,ne as y};