/* PlayCanvas Engine 2.25.0 (tree-shaken, WebGL2 only) - MIT License - Copyright (c) 2011-2026 PlayCanvas Ltd. https://playcanvas.com */
var LR=Object.defineProperty;var IR=(n,e)=>{for(var t in e)LR(n,t,{get:e[t],enumerable:!0})};var Fm="GpuTimings";var vn="2.25.0",Om="ef8f7b4";function xn(n,e){for(let t in e){let s=e[t];Array.isArray(s)?n[t]=xn([],s):s&&typeof s=="object"?n[t]=xn({},s):n[t]=s}return n}var Nm={create(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,n=>{let e=Math.random()*16|0;return(n==="x"?e:e&3|8).toString(16)})}};var oe={delimiter:"/",join(...n){let e=n[0];for(let t=0;t<n.length-1;t++){let s=n[t],i=n[t+1];if(i[0]===oe.delimiter){e=i;continue}s&&i&&s[s.length-1]!==oe.delimiter&&i[0]!==oe.delimiter?e+=oe.delimiter+i:e+=i}return e},normalize(n){let e=n.startsWith(oe.delimiter),t=n.endsWith(oe.delimiter),s=n.split("/"),i="",r=[];for(let a=0;a<s.length;a++)if(s[a]!==""&&s[a]!=="."){if(s[a]===".."&&r.length>0){r=r.slice(0,r.length-2);continue}a>0&&r.push(oe.delimiter),r.push(s[a])}return i=r.join(""),!e&&i[0]===oe.delimiter&&(i=i.slice(1)),t&&i[i.length-1]!==oe.delimiter&&(i+=oe.delimiter),i},split(n){let e=n.lastIndexOf(oe.delimiter);return e!==-1?[n.substring(0,e),n.substring(e+1)]:["",n]},getBasename(n){return oe.split(n)[1]},getDirectory(n){return oe.split(n)[0]},getExtension(n){let e=n.split("?")[0].split("/").pop(),t=e.lastIndexOf(".");return t===-1?"":e.slice(t)},isRelativePath(n){return n.charAt(0)!=="/"&&n.match(/:\/\//)===null},extractPath(n){let e="",t=n.split("/"),s=0;if(t.length>1)if(oe.isRelativePath(n))if(t[0]===".")for(s=0;s<t.length-1;++s)e+=s===0?t[s]:`/${t[s]}`;else if(t[0]==="..")for(s=0;s<t.length-1;++s)e+=s===0?t[s]:`/${t[s]}`;else for(e=".",s=0;s<t.length-1;++s)e+=`/${t[s]}`;else for(s=0;s<t.length-1;++s)e+=s===0?t[s]:`/${t[s]}`;return e}};var yt=typeof navigator<"u"?navigator.userAgent:"",ks=typeof window<"u"?"browser":typeof global<"u"?"node":"worker",Qa=/android/i.test(yt)?"android":/ip(?:[ao]d|hone)/i.test(yt)?"ios":/windows/i.test(yt)?"windows":/mac os/i.test(yt)?"osx":/linux/i.test(yt)?"linux":/cros/i.test(yt)?"cros":null,wR=ks!=="browser"?null:/Chrome\/|Chromium\/|Edg.*\//.test(yt)?"chrome":/Safari\//.test(yt)?"safari":/Firefox\//.test(yt)?"firefox":"other",MR=/xbox/i.test(yt),bR=/Macintosh/i.test(yt)&&typeof navigator<"u"&&navigator.maxTouchPoints>0&&!/iPhone|iPad|iPod/i.test(yt),FR=ks==="browser"&&("ontouchstart"in window||"maxTouchPoints"in navigator&&navigator.maxTouchPoints>0),OR=ks==="browser"&&(!!navigator.getGamepads||!!navigator.webkitGetGamepads),NR=typeof Worker<"u",He={name:Qa,environment:ks,global:(typeof globalThis<"u"&&globalThis)??(ks==="browser"&&window)??(ks==="node"&&global)??(ks==="worker"&&self),browser:ks==="browser",worker:ks==="worker",desktop:["windows","osx","linux","cros"].includes(Qa),mobile:["android","ios"].includes(Qa),ios:Qa==="ios",android:Qa==="android",visionos:bR,xbox:MR,gamepads:OR,touch:FR,workers:NR,browserName:wR};var Cn=class{handler;name;callback;scope;_once;_onceFired=!1;_removed=!1;constructor(e,t,s,i,r=!1){this.handler=e,this.name=t,this.callback=s,this.scope=i,this._once=r}off(){this._removed||this.handler.offByHandle(this)}on(e,t,s=this){return this.handler._addCallback(e,t,s,!1)}once(e,t,s=this){return this.handler._addCallback(e,t,s,!0)}set removed(e){e&&(this._removed=!0)}get removed(){return this._removed}toJSON(e){}};var ne=class{_callbacks=new Map;_callbackActive=new Map;initEventHandler(){this._callbacks=new Map,this._callbackActive=new Map}_addCallback(e,t,s,i){if(this._callbacks.has(e)||this._callbacks.set(e,[]),this._callbackActive.has(e)){let a=this._callbackActive.get(e);a&&a===this._callbacks.get(e)&&this._callbackActive.set(e,a.slice())}let r=new Cn(this,e,t,s,i);return this._callbacks.get(e).push(r),r}on(e,t,s=this){return this._addCallback(e,t,s,!1)}once(e,t,s=this){return this._addCallback(e,t,s,!0)}off(e,t,s){if(e)this._callbackActive.has(e)&&this._callbackActive.get(e)===this._callbacks.get(e)&&this._callbackActive.set(e,this._callbackActive.get(e).slice());else for(let[i,r]of this._callbackActive)this._callbacks.has(i)&&this._callbacks.get(i)===r&&this._callbackActive.set(i,r.slice());if(e)if(t){let i=this._callbacks.get(e);if(!i)return this;for(let r=0;r<i.length;r++)i[r].callback===t&&(s&&i[r].scope!==s||(i[r].removed=!0,i.splice(r,1),r--));i.length===0&&this._callbacks.delete(e)}else{let i=this._callbacks.get(e);if(i){for(let r=0;r<i.length;r++)i[r].removed=!0;this._callbacks.delete(e)}}else{for(let i of this._callbacks.values())for(let r=0;r<i.length;r++)i[r].removed=!0;this._callbacks.clear()}return this}offByHandle(e){let t=e.name;e.removed=!0,this._callbackActive.has(t)&&this._callbackActive.get(t)===this._callbacks.get(t)&&this._callbackActive.set(t,this._callbackActive.get(t).slice());let s=this._callbacks.get(t);if(!s)return this;let i=s.indexOf(e);return i!==-1&&(s.splice(i,1),s.length===0&&this._callbacks.delete(t)),this}fire(e,t,s,i,r,a,o,l,c){if(!e)return this;let h=this._callbacks.get(e);if(!h)return this;let f;this._callbackActive.has(e)?f=h.slice():this._callbackActive.set(e,h);try{for(let d=0;(f||this._callbackActive.get(e))&&d<(f||this._callbackActive.get(e)).length;d++){let u=(f||this._callbackActive.get(e))[d];!u.callback||u._onceFired||(u._once&&(u._onceFired=!0,this.offByHandle(u)),u.callback.call(u.scope,t,s,i,r,a,o,l,c))}}finally{f||this._callbackActive.delete(e)}return this}hasEvent(e){return!!this._callbacks.get(e)?.length}};var Nr=class extends ne{static EVENT_ADD="add";static EVENT_REMOVE="remove";static EVENT_CHANGE="change";_index={};_list=[];_parent;constructor(e){super(),this._parent=e}add(...e){let t=!1,s=this._processArguments(e,!0);if(!s.length)return t;for(let i=0;i<s.length;i++)this._index[s[i]]||(t=!0,this._index[s[i]]=!0,this._list.push(s[i]),this.fire("add",s[i],this._parent));return t&&this.fire("change",this._parent),t}remove(...e){let t=!1;if(!this._list.length)return t;let s=this._processArguments(e,!0);if(!s.length)return t;for(let i=0;i<s.length;i++)this._index[s[i]]&&(t=!0,delete this._index[s[i]],this._list.splice(this._list.indexOf(s[i]),1),this.fire("remove",s[i],this._parent));return t&&this.fire("change",this._parent),t}clear(){if(!this._list.length)return;let e=this._list.slice(0);this._list=[],this._index={};for(let t=0;t<e.length;t++)this.fire("remove",e[t],this._parent);this.fire("change",this._parent)}has(...e){return this._list.length?this._has(this._processArguments(e)):!1}_has(e){if(!this._list.length||!e.length)return!1;for(let t=0;t<e.length;t++)if(e[t].length===1){if(this._index[e[t][0]])return!0}else{let s=!0;for(let i=0;i<e[t].length;i++)if(!this._index[e[t][i]]){s=!1;break}if(s)return!0}return!1}list(){return this._list.slice(0)}_processArguments(e,t){let s=[],i=[];if(!e||!e.length)return s;for(let r=0;r<e.length;r++)if(e[r]instanceof Array){t||(i=[]);for(let a=0;a<e[r].length;a++)typeof e[r][a]=="string"&&(t?s.push(e[r][a]):i.push(e[r][a]));!t&&i.length&&s.push(i)}else typeof e[r]=="string"&&(t?s.push(e[r]):s.push([e[r]]));return s}get size(){return this._list.length}};var N=typeof window<"u"&&window.performance&&window.performance.now?performance.now.bind(performance):Date.now;var BR=/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,Br=class{scheme;authority;path;query;fragment;constructor(e){let t=e.match(BR);this.scheme=t[2],this.authority=t[4],this.path=t[5],this.query=t[7],this.fragment=t[9]}toString(){let e="";return this.scheme&&(e+=`${this.scheme}:`),this.authority&&(e+=`//${this.authority}`),e+=this.path,this.query&&(e+=`?${this.query}`),this.fragment&&(e+=`#${this.fragment}`),e}getQuery(){let e={};if(this.query){let t=decodeURIComponent(this.query).split("&");for(let s of t){let i=s.split("=");e[i[0]]=i[1]}}return e}setQuery(e){let t="";for(let s in e)e.hasOwnProperty(s)&&(t!==""&&(t+="&"),t+=`${encodeURIComponent(s)}=${encodeURIComponent(e[s])}`);this.query=t}};var An=class n{static _traceChannels=new Set;static stack=!1;static set(e,t=!0){}static get(e){return n._traceChannels.has(e)}};var R={DEG_TO_RAD:Math.PI/180,RAD_TO_DEG:180/Math.PI,clamp(n,e,t){return n>=t?t:n<=e?e:n},intToBytes24(n){let e=n>>16&255,t=n>>8&255,s=n&255;return[e,t,s]},intToBytes32(n){let e=n>>24&255,t=n>>16&255,s=n>>8&255,i=n&255;return[e,t,s,i]},bytesToInt24(n,e,t){return n.length&&(t=n[2],e=n[1],n=n[0]),n<<16|e<<8|t},bytesToInt32(n,e,t,s){return n.length&&(s=n[3],t=n[2],e=n[1],n=n[0]),(n<<24|e<<16|t<<8|s)>>>0},lerp(n,e,t){return n+(e-n)*R.clamp(t,0,1)},lerpUnclamped(n,e,t){return n+(e-n)*t},lerpAngle(n,e,t){let s=(e-n)%360;return s>180?s-=360:s<-180&&(s+=360),R.lerp(n,n+s,R.clamp(t,0,1))},isPowerOfTwo(n){return n!==0&&!(n&n-1)},powerOfTwo(n){return R.isPowerOfTwo(n)},nextPowerOfTwo(n){return n--,n|=n>>1,n|=n>>2,n|=n>>4,n|=n>>8,n|=n>>16,n++,n},nearestPowerOfTwo(n){return Math.pow(2,Math.round(Math.log2(n)))},random(n,e){let t=e-n;return Math.random()*t+n},smoothstep(n,e,t){return n===e?t<=n?0:1:(t=R.clamp((t-n)/(e-n),0,1),t*t*(3-2*t))},smootherstep(n,e,t){return n===e?t<=n?0:1:(t=R.clamp((t-n)/(e-n),0,1),t*t*t*(t*(t*6-15)+10))},roundUp(n,e){return e===0?n:Math.ceil(n/e)*e},between(n,e,t,s){let i=Math.min(e,t),r=Math.max(e,t);return s?n>=i&&n<=r:n>i&&n<r}};var Rn=n=>R.clamp(Math.round(n*255),0,255),jf=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4),$f=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055,D=class n{constructor(e=0,t=0,s=0,i=1){let r=e.length;(r===3||r===4)&&(i=e[3]??1,s=e[2],t=e[1],e=e[0]),this.r=e,this.g=t,this.b=s,this.a=i}clone(){let e=this.constructor;return new e(this.r,this.g,this.b,this.a)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this.a=e.a,this}equals(e){return this.r===e.r&&this.g===e.g&&this.b===e.b&&this.a===e.a}set(e,t,s,i=1){return this.r=e,this.g=t,this.b=s,this.a=i,this}lerp(e,t,s){return this.r=e.r+s*(t.r-e.r),this.g=e.g+s*(t.g-e.g),this.b=e.b+s*(t.b-e.b),this.a=e.a+s*(t.a-e.a),this}linear(e=this){return this.r=jf(e.r),this.g=jf(e.g),this.b=jf(e.b),this.a=e.a,this}gamma(e=this){return this.r=$f(e.r),this.g=$f(e.g),this.b=$f(e.b),this.a=e.a,this}mulScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}fromString(e){let t=e.replace("#","");(t.length===3||t.length===4)&&(e=`#${t.replace(/./g,"$&$&")}`);let s=parseInt(e.replace("#","0x"),16),i;return e.length>7?i=R.intToBytes32(s):(i=R.intToBytes24(s),i[3]=255),this.set(i[0]/255,i[1]/255,i[2]/255,i[3]/255),this}fromArray(e,t=0){return this.r=e[t]??this.r,this.g=e[t+1]??this.g,this.b=e[t+2]??this.b,this.a=e[t+3]??this.a,this}toString(e,t){let{r:s,g:i,b:r,a}=this;if(t||s>1||i>1||r>1)return`${s.toFixed(3)}, ${i.toFixed(3)}, ${r.toFixed(3)}, ${a.toFixed(3)}`;let o=`#${((1<<24)+(Rn(s)<<16)+(Rn(i)<<8)+Rn(r)).toString(16).slice(1)}`;return e===!0&&(o+=Rn(a).toString(16).padStart(2,"0")),o}toArray(e=[],t=0,s=!0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,s&&(e[t+3]=this.a),e}static BLACK=Object.freeze(new n(0,0,0,1));static BLUE=Object.freeze(new n(0,0,1,1));static CYAN=Object.freeze(new n(0,1,1,1));static GRAY=Object.freeze(new n(.5,.5,.5,1));static GREEN=Object.freeze(new n(0,1,0,1));static MAGENTA=Object.freeze(new n(1,0,1,1));static RED=Object.freeze(new n(1,0,0,1));static WHITE=Object.freeze(new n(1,1,1,1));static YELLOW=Object.freeze(new n(1,1,0,1))};var Kf=new Float32Array(1),Bm=new Int32Array(Kf.buffer),Gt=class{static float2Half(e){Kf[0]=e;let t=Bm[0],s=t>>16&32768,i=t>>12&2047,r=t>>23&255;return r<103?(r===102&&t&8388607&&(s|=1),s):r>142?(s|=31744,r===255&&t&8388607&&(s|=512),s):r<113?(i|=2048,s|=(i>>114-r)+(i>>113-r&1),s):(s|=r-112<<10|i>>1,s+=i&1,s)}static float2RGBA8(e,t){Kf[0]=e;let s=Bm[0];t.r=(s>>24&255)/255,t.g=(s>>16&255)/255,t.b=(s>>8&255)/255,t.a=(s&255)/255}};var yn=class{static concentric(e,t){let s=[];s.push(0,0);let i=2*Math.PI/e/t;for(let r=1;r<=e;r++){let a=r/e,o=2*Math.PI*a,l=Math.max(1,Math.floor(o/i)),c=2*Math.PI/l;for(let h=0;h<l;h++){let f=h*c,d=a*Math.cos(f),u=a*Math.sin(f);s.push(d,u)}}return s}};var S=class n{constructor(e=0,t=0,s=0){e.length===3&&(s=e[2],t=e[1],e=e[0]),this.x=e,this.y=t,this.z=s}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}add2(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addScaled(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}clone(){let e=this.constructor;return new e(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}cross(e,t){let s=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-o*r,this.y=r*a-l*s,this.z=s*o-a*i,this}distance(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return Math.sqrt(t*t+s*s+i*i)}distanceSq(e){let t=this.x-e.x,s=this.y-e.y,i=this.z-e.z;return t*t+s*s+i*i}div(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}div2(e,t){return this.x=e.x/t.x,this.y=e.y/t.y,this.z=e.z/t.z,this}divScalar(e){return this.x/=e,this.y/=e,this.z/=e,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z}equalsApprox(e,t=1e-6){return Math.abs(this.x-e.x)<t&&Math.abs(this.y-e.y)<t&&Math.abs(this.z-e.z)<t}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}lerp(e,t,s){return this.x=e.x+s*(t.x-e.x),this.y=e.y+s*(t.y-e.y),this.z=e.z+s*(t.z-e.z),this}mul(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}mul2(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}mulScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}scale(e){return this.mulScalar(e)}normalize(e=this){let t=e.x*e.x+e.y*e.y+e.z*e.z;if(t>0){let s=1/Math.sqrt(t);this.x=e.x*s,this.y=e.y*s,this.z=e.z*s}return this}floor(e=this){return this.x=Math.floor(e.x),this.y=Math.floor(e.y),this.z=Math.floor(e.z),this}ceil(e=this){return this.x=Math.ceil(e.x),this.y=Math.ceil(e.y),this.z=Math.ceil(e.z),this}round(e=this){return this.x=Math.round(e.x),this.y=Math.round(e.y),this.z=Math.round(e.z),this}min(e){return e.x<this.x&&(this.x=e.x),e.y<this.y&&(this.y=e.y),e.z<this.z&&(this.z=e.z),this}max(e){return e.x>this.x&&(this.x=e.x),e.y>this.y&&(this.y=e.y),e.z>this.z&&(this.z=e.z),this}project(e){let t=this.x*e.x+this.y*e.y+this.z*e.z,s=e.x*e.x+e.y*e.y+e.z*e.z,i=t/s;return this.x=e.x*i,this.y=e.y*i,this.z=e.z*i,this}set(e,t,s){return this.x=e,this.y=t,this.z=s,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}sub2(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}fromArray(e,t=0){return this.x=e[t]??this.x,this.y=e[t+1]??this.y,this.z=e[t+2]??this.z,this}toString(){return`[${this.x}, ${this.y}, ${this.z}]`}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}static ZERO=Object.freeze(new n(0,0,0));static HALF=Object.freeze(new n(.5,.5,.5));static ONE=Object.freeze(new n(1,1,1));static UP=Object.freeze(new n(0,1,0));static DOWN=Object.freeze(new n(0,-1,0));static RIGHT=Object.freeze(new n(1,0,0));static LEFT=Object.freeze(new n(-1,0,0));static FORWARD=Object.freeze(new n(0,0,-1));static BACK=Object.freeze(new n(0,0,1))};var ss=class n{data=new Float32Array(9);constructor(){this.data[0]=this.data[4]=this.data[8]=1}clone(){let e=this.constructor;return new e().copy(this)}copy(e){let t=e.data,s=this.data;return s[0]=t[0],s[1]=t[1],s[2]=t[2],s[3]=t[3],s[4]=t[4],s[5]=t[5],s[6]=t[6],s[7]=t[7],s[8]=t[8],this}set(e){let t=this.data;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}getX(e=new S){return e.set(this.data[0],this.data[1],this.data[2])}getY(e=new S){return e.set(this.data[3],this.data[4],this.data[5])}getZ(e=new S){return e.set(this.data[6],this.data[7],this.data[8])}equals(e){let t=this.data,s=e.data;return t[0]===s[0]&&t[1]===s[1]&&t[2]===s[2]&&t[3]===s[3]&&t[4]===s[4]&&t[5]===s[5]&&t[6]===s[6]&&t[7]===s[7]&&t[8]===s[8]}isIdentity(){let e=this.data;return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===0&&e[4]===1&&e[5]===0&&e[6]===0&&e[7]===0&&e[8]===1}setIdentity(){let e=this.data;return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,this}toString(){return`[${this.data.join(", ")}]`}transpose(e=this){let t=e.data,s=this.data;if(t===s){let i;i=t[1],s[1]=t[3],s[3]=i,i=t[2],s[2]=t[6],s[6]=i,i=t[5],s[5]=t[7],s[7]=i}else s[0]=t[0],s[1]=t[3],s[2]=t[6],s[3]=t[1],s[4]=t[4],s[5]=t[7],s[6]=t[2],s[7]=t[5],s[8]=t[8];return this}setFromMat4(e){let t=e.data,s=this.data;return s[0]=t[0],s[1]=t[1],s[2]=t[2],s[3]=t[4],s[4]=t[5],s[5]=t[6],s[6]=t[8],s[7]=t[9],s[8]=t[10],this}setFromQuat(e){let t=e.x,s=e.y,i=e.z,r=e.w,a=t+t,o=s+s,l=i+i,c=t*a,h=t*o,f=t*l,d=s*o,u=s*l,m=i*l,p=r*a,_=r*o,g=r*l,T=this.data;return T[0]=1-(d+m),T[1]=h+g,T[2]=f-_,T[3]=h-g,T[4]=1-(c+m),T[5]=u+p,T[6]=f+_,T[7]=u-p,T[8]=1-(c+d),this}invertMat4(e){let t=e.data,s=t[0],i=t[1],r=t[2],a=t[4],o=t[5],l=t[6],c=t[8],h=t[9],f=t[10],d=f*o-l*h,u=-f*i+r*h,m=l*i-r*o,p=-f*a+l*c,_=f*s-r*c,g=-l*s+r*a,T=h*a-o*c,E=-h*s+i*c,x=o*s-i*a,v=s*d+i*p+r*T;if(v===0)this.setIdentity();else{let C=1/v,A=this.data;A[0]=d*C,A[1]=u*C,A[2]=m*C,A[3]=p*C,A[4]=_*C,A[5]=g*C,A[6]=T*C,A[7]=E*C,A[8]=x*C}return this}transformVector(e,t=new S){let s=this.data,{x:i,y:r,z:a}=e;return t.x=i*s[0]+r*s[3]+a*s[6],t.y=i*s[1]+r*s[4]+a*s[7],t.z=i*s[2]+r*s[5]+a*s[8],t}static IDENTITY=Object.freeze(new n);static ZERO=Object.freeze(new n().set([0,0,0,0,0,0,0,0,0]))};var J=class n{constructor(e=0,t=0){e.length===2&&(t=e[1],e=e[0]),this.x=e,this.y=t}add(e){return this.x+=e.x,this.y+=e.y,this}add2(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addScaled(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}clone(){let e=this.constructor;return new e(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}cross(e){return this.x*e.y-this.y*e.x}distance(e){let t=this.x-e.x,s=this.y-e.y;return Math.sqrt(t*t+s*s)}distanceSq(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}div(e){return this.x/=e.x,this.y/=e.y,this}div2(e,t){return this.x=e.x/t.x,this.y=e.y/t.y,this}divScalar(e){return this.x/=e,this.y/=e,this}dot(e){return this.x*e.x+this.y*e.y}equals(e){return this.x===e.x&&this.y===e.y}equalsApprox(e,t=1e-6){return Math.abs(this.x-e.x)<t&&Math.abs(this.y-e.y)<t}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}lengthSq(){return this.x*this.x+this.y*this.y}lerp(e,t,s){return this.x=e.x+s*(t.x-e.x),this.y=e.y+s*(t.y-e.y),this}mul(e){return this.x*=e.x,this.y*=e.y,this}mul2(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this}mulScalar(e){return this.x*=e,this.y*=e,this}scale(e){return this.mulScalar(e)}normalize(e=this){let t=e.x*e.x+e.y*e.y;if(t>0){let s=1/Math.sqrt(t);this.x=e.x*s,this.y=e.y*s}return this}rotate(e){let t=Math.atan2(this.x,this.y)+e*R.DEG_TO_RAD,s=Math.sqrt(this.x*this.x+this.y*this.y);return this.x=Math.sin(t)*s,this.y=Math.cos(t)*s,this}angle(){return Math.atan2(this.x,this.y)*R.RAD_TO_DEG}angleTo(e){return Math.atan2(this.y*e.x-this.x*e.y,this.x*e.x+this.y*e.y)*R.RAD_TO_DEG}floor(e=this){return this.x=Math.floor(e.x),this.y=Math.floor(e.y),this}ceil(e=this){return this.x=Math.ceil(e.x),this.y=Math.ceil(e.y),this}round(e=this){return this.x=Math.round(e.x),this.y=Math.round(e.y),this}min(e){return e.x<this.x&&(this.x=e.x),e.y<this.y&&(this.y=e.y),this}max(e){return e.x>this.x&&(this.x=e.x),e.y>this.y&&(this.y=e.y),this}set(e,t){return this.x=e,this.y=t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}sub2(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}subScalar(e){return this.x-=e,this.y-=e,this}fromArray(e,t=0){return this.x=e[t]??this.x,this.y=e[t+1]??this.y,this}toString(){return`[${this.x}, ${this.y}]`}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}static angleRad(e,t){return Math.atan2(e.x*t.y-e.y*t.x,e.x*t.x+e.y*t.y)}static ZERO=Object.freeze(new n(0,0));static HALF=Object.freeze(new n(.5,.5));static ONE=Object.freeze(new n(1,1));static UP=Object.freeze(new n(0,1));static DOWN=Object.freeze(new n(0,-1));static RIGHT=Object.freeze(new n(1,0));static LEFT=Object.freeze(new n(-1,0))};var F=class n{constructor(e=0,t=0,s=0,i=0){e.length===4&&(i=e[3],s=e[2],t=e[1],e=e[0]),this.x=e,this.y=t,this.z=s,this.w=i}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}add2(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addScaled(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}clone(){let e=this.constructor;return new e(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}div(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}div2(e,t){return this.x=e.x/t.x,this.y=e.y/t.y,this.z=e.z/t.z,this.w=e.w/t.w,this}divScalar(e){return this.x/=e,this.y/=e,this.z/=e,this.w/=e,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z&&this.w===e.w}equalsApprox(e,t=1e-6){return Math.abs(this.x-e.x)<t&&Math.abs(this.y-e.y)<t&&Math.abs(this.z-e.z)<t&&Math.abs(this.w-e.w)<t}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}lerp(e,t,s){return this.x=e.x+s*(t.x-e.x),this.y=e.y+s*(t.y-e.y),this.z=e.z+s*(t.z-e.z),this.w=e.w+s*(t.w-e.w),this}mul(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}mul2(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this.w=e.w*t.w,this}mulScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}scale(e){return this.mulScalar(e)}normalize(e=this){let t=e.x*e.x+e.y*e.y+e.z*e.z+e.w*e.w;if(t>0){let s=1/Math.sqrt(t);this.x=e.x*s,this.y=e.y*s,this.z=e.z*s,this.w=e.w*s}return this}floor(e=this){return this.x=Math.floor(e.x),this.y=Math.floor(e.y),this.z=Math.floor(e.z),this.w=Math.floor(e.w),this}ceil(e=this){return this.x=Math.ceil(e.x),this.y=Math.ceil(e.y),this.z=Math.ceil(e.z),this.w=Math.ceil(e.w),this}round(e=this){return this.x=Math.round(e.x),this.y=Math.round(e.y),this.z=Math.round(e.z),this.w=Math.round(e.w),this}min(e){return e.x<this.x&&(this.x=e.x),e.y<this.y&&(this.y=e.y),e.z<this.z&&(this.z=e.z),e.w<this.w&&(this.w=e.w),this}max(e){return e.x>this.x&&(this.x=e.x),e.y>this.y&&(this.y=e.y),e.z>this.z&&(this.z=e.z),e.w>this.w&&(this.w=e.w),this}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}sub2(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}fromArray(e,t=0){return this.x=e[t]??this.x,this.y=e[t+1]??this.y,this.z=e[t+2]??this.z,this.w=e[t+3]??this.w,this}toString(){return`[${this.x}, ${this.y}, ${this.z}, ${this.w}]`}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}static ZERO=Object.freeze(new n(0,0,0,0));static HALF=Object.freeze(new n(.5,.5,.5,.5));static ONE=Object.freeze(new n(1,1,1,1))};var Ja=new J,Ht=new S,is=new S,rs=new S,Pn=new S,M=class n{data=new Float32Array(16);constructor(){this.data[0]=this.data[5]=this.data[10]=this.data[15]=1}static _getPerspectiveHalfSize(e,t,s,i,r){r?(e.x=i*Math.tan(t*Math.PI/360),e.y=e.x/s):(e.y=i*Math.tan(t*Math.PI/360),e.x=e.y*s)}add2(e,t){let s=e.data,i=t.data,r=this.data;return r[0]=s[0]+i[0],r[1]=s[1]+i[1],r[2]=s[2]+i[2],r[3]=s[3]+i[3],r[4]=s[4]+i[4],r[5]=s[5]+i[5],r[6]=s[6]+i[6],r[7]=s[7]+i[7],r[8]=s[8]+i[8],r[9]=s[9]+i[9],r[10]=s[10]+i[10],r[11]=s[11]+i[11],r[12]=s[12]+i[12],r[13]=s[13]+i[13],r[14]=s[14]+i[14],r[15]=s[15]+i[15],this}add(e){return this.add2(this,e)}clone(){let e=this.constructor;return new e().copy(this)}copy(e){let t=e.data,s=this.data;return s[0]=t[0],s[1]=t[1],s[2]=t[2],s[3]=t[3],s[4]=t[4],s[5]=t[5],s[6]=t[6],s[7]=t[7],s[8]=t[8],s[9]=t[9],s[10]=t[10],s[11]=t[11],s[12]=t[12],s[13]=t[13],s[14]=t[14],s[15]=t[15],this}equals(e){let t=this.data,s=e.data;return t[0]===s[0]&&t[1]===s[1]&&t[2]===s[2]&&t[3]===s[3]&&t[4]===s[4]&&t[5]===s[5]&&t[6]===s[6]&&t[7]===s[7]&&t[8]===s[8]&&t[9]===s[9]&&t[10]===s[10]&&t[11]===s[11]&&t[12]===s[12]&&t[13]===s[13]&&t[14]===s[14]&&t[15]===s[15]}isIdentity(){let e=this.data;return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===0&&e[4]===0&&e[5]===1&&e[6]===0&&e[7]===0&&e[8]===0&&e[9]===0&&e[10]===1&&e[11]===0&&e[12]===0&&e[13]===0&&e[14]===0&&e[15]===1}mul2(e,t){let s=e.data,i=t.data,r=this.data,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],m=s[8],p=s[9],_=s[10],g=s[11],T=s[12],E=s[13],x=s[14],v=s[15],C,A,y,P;return C=i[0],A=i[1],y=i[2],P=i[3],r[0]=a*C+h*A+m*y+T*P,r[1]=o*C+f*A+p*y+E*P,r[2]=l*C+d*A+_*y+x*P,r[3]=c*C+u*A+g*y+v*P,C=i[4],A=i[5],y=i[6],P=i[7],r[4]=a*C+h*A+m*y+T*P,r[5]=o*C+f*A+p*y+E*P,r[6]=l*C+d*A+_*y+x*P,r[7]=c*C+u*A+g*y+v*P,C=i[8],A=i[9],y=i[10],P=i[11],r[8]=a*C+h*A+m*y+T*P,r[9]=o*C+f*A+p*y+E*P,r[10]=l*C+d*A+_*y+x*P,r[11]=c*C+u*A+g*y+v*P,C=i[12],A=i[13],y=i[14],P=i[15],r[12]=a*C+h*A+m*y+T*P,r[13]=o*C+f*A+p*y+E*P,r[14]=l*C+d*A+_*y+x*P,r[15]=c*C+u*A+g*y+v*P,this}mulAffine2(e,t){let s=e.data,i=t.data,r=this.data,a=s[0],o=s[1],l=s[2],c=s[4],h=s[5],f=s[6],d=s[8],u=s[9],m=s[10],p=s[12],_=s[13],g=s[14],T,E,x;return T=i[0],E=i[1],x=i[2],r[0]=a*T+c*E+d*x,r[1]=o*T+h*E+u*x,r[2]=l*T+f*E+m*x,r[3]=0,T=i[4],E=i[5],x=i[6],r[4]=a*T+c*E+d*x,r[5]=o*T+h*E+u*x,r[6]=l*T+f*E+m*x,r[7]=0,T=i[8],E=i[9],x=i[10],r[8]=a*T+c*E+d*x,r[9]=o*T+h*E+u*x,r[10]=l*T+f*E+m*x,r[11]=0,T=i[12],E=i[13],x=i[14],r[12]=a*T+c*E+d*x+p,r[13]=o*T+h*E+u*x+_,r[14]=l*T+f*E+m*x+g,r[15]=1,this}mul(e){return this.mul2(this,e)}transformPoint(e,t=new S){let s=this.data,{x:i,y:r,z:a}=e;return t.x=i*s[0]+r*s[4]+a*s[8]+s[12],t.y=i*s[1]+r*s[5]+a*s[9]+s[13],t.z=i*s[2]+r*s[6]+a*s[10]+s[14],t}transformVector(e,t=new S){let s=this.data,{x:i,y:r,z:a}=e;return t.x=i*s[0]+r*s[4]+a*s[8],t.y=i*s[1]+r*s[5]+a*s[9],t.z=i*s[2]+r*s[6]+a*s[10],t}transformVec4(e,t=new F){let s=this.data,{x:i,y:r,z:a,w:o}=e;return t.x=i*s[0]+r*s[4]+a*s[8]+o*s[12],t.y=i*s[1]+r*s[5]+a*s[9]+o*s[13],t.z=i*s[2]+r*s[6]+a*s[10]+o*s[14],t.w=i*s[3]+r*s[7]+a*s[11]+o*s[15],t}setLookAt(e,t,s){rs.sub2(e,t).normalize(),is.copy(s).normalize(),Ht.cross(is,rs).normalize(),is.cross(rs,Ht);let i=this.data;return i[0]=Ht.x,i[1]=Ht.y,i[2]=Ht.z,i[3]=0,i[4]=is.x,i[5]=is.y,i[6]=is.z,i[7]=0,i[8]=rs.x,i[9]=rs.y,i[10]=rs.z,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}setFrustum(e,t,s,i,r,a){let o=2*r,l=t-e,c=i-s,h=a-r,f=this.data;return f[0]=o/l,f[1]=0,f[2]=0,f[3]=0,f[4]=0,f[5]=o/c,f[6]=0,f[7]=0,f[8]=(t+e)/l,f[9]=(i+s)/c,f[10]=(-a-r)/h,f[11]=-1,f[12]=0,f[13]=0,f[14]=-o*a/h,f[15]=0,this}setPerspective(e,t,s,i,r){return n._getPerspectiveHalfSize(Ja,e,t,s,r),this.setFrustum(-Ja.x,Ja.x,-Ja.y,Ja.y,s,i)}setOrtho(e,t,s,i,r,a){let o=this.data;return o[0]=2/(t-e),o[1]=0,o[2]=0,o[3]=0,o[4]=0,o[5]=2/(i-s),o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=-2/(a-r),o[11]=0,o[12]=-(t+e)/(t-e),o[13]=-(i+s)/(i-s),o[14]=-(a+r)/(a-r),o[15]=1,this}setFromAxisAngle(e,t){t*=R.DEG_TO_RAD;let{x:s,y:i,z:r}=e,a=Math.cos(t),o=Math.sin(t),l=1-a,c=l*s,h=l*i,f=this.data;return f[0]=c*s+a,f[1]=c*i+o*r,f[2]=c*r-o*i,f[3]=0,f[4]=c*i-o*r,f[5]=h*i+a,f[6]=h*r+o*s,f[7]=0,f[8]=c*r+o*i,f[9]=h*r-s*o,f[10]=l*r*r+a,f[11]=0,f[12]=0,f[13]=0,f[14]=0,f[15]=1,this}setTranslate(e,t,s){let i=this.data;return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=e,i[13]=t,i[14]=s,i[15]=1,this}setScale(e,t,s){let i=this.data;return i[0]=e,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=t,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}setViewport(e,t,s,i){let r=this.data;return r[0]=s*.5,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=i*.5,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=.5,r[11]=0,r[12]=e+s*.5,r[13]=t+i*.5,r[14]=.5,r[15]=1,this}setReflection(e,t){let s=e.x,i=e.y,r=e.z,a=this.data;return a[0]=1-2*s*s,a[1]=-2*s*i,a[2]=-2*s*r,a[3]=0,a[4]=-2*s*i,a[5]=1-2*i*i,a[6]=-2*i*r,a[7]=0,a[8]=-2*s*r,a[9]=-2*i*r,a[10]=1-2*r*r,a[11]=0,a[12]=-2*s*t,a[13]=-2*i*t,a[14]=-2*r*t,a[15]=1,this}invert(e=this){let t=e.data,s=t[0],i=t[1],r=t[2],a=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=t[9],u=t[10],m=t[11],p=t[12],_=t[13],g=t[14],T=t[15],E=s*l-i*o,x=s*c-r*o,v=s*h-a*o,C=i*c-r*l,A=i*h-a*l,y=r*h-a*c,P=f*_-d*p,B=f*g-u*p,U=f*T-m*p,K=d*g-u*_,O=d*T-m*_,j=u*T-m*g,ve=E*j-x*O+v*K+C*U-A*B+y*P;if(ve===0)this.setIdentity();else{let le=1/ve,ae=this.data;ae[0]=(l*j-c*O+h*K)*le,ae[1]=(-i*j+r*O-a*K)*le,ae[2]=(_*y-g*A+T*C)*le,ae[3]=(-d*y+u*A-m*C)*le,ae[4]=(-o*j+c*U-h*B)*le,ae[5]=(s*j-r*U+a*B)*le,ae[6]=(-p*y+g*v-T*x)*le,ae[7]=(f*y-u*v+m*x)*le,ae[8]=(o*O-l*U+h*P)*le,ae[9]=(-s*O+i*U-a*P)*le,ae[10]=(p*A-_*v+T*E)*le,ae[11]=(-f*A+d*v-m*E)*le,ae[12]=(-o*K+l*B-c*P)*le,ae[13]=(s*K-i*B+r*P)*le,ae[14]=(-p*C+_*x-g*E)*le,ae[15]=(f*C-d*x+u*E)*le}return this}set(e){let t=this.data;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}setIdentity(){let e=this.data;return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}setTRS(e,t,s){let i=t.x,r=t.y,a=t.z,o=t.w,l=s.x,c=s.y,h=s.z,f=i+i,d=r+r,u=a+a,m=i*f,p=i*d,_=i*u,g=r*d,T=r*u,E=a*u,x=o*f,v=o*d,C=o*u,A=this.data;return A[0]=(1-(g+E))*l,A[1]=(p+C)*l,A[2]=(_-v)*l,A[3]=0,A[4]=(p-C)*c,A[5]=(1-(m+E))*c,A[6]=(T+x)*c,A[7]=0,A[8]=(_+v)*h,A[9]=(T-x)*h,A[10]=(1-(m+g))*h,A[11]=0,A[12]=e.x,A[13]=e.y,A[14]=e.z,A[15]=1,this}transpose(e=this){let t=e.data,s=this.data;if(t===s){let i;i=t[1],s[1]=t[4],s[4]=i,i=t[2],s[2]=t[8],s[8]=i,i=t[3],s[3]=t[12],s[12]=i,i=t[6],s[6]=t[9],s[9]=i,i=t[7],s[7]=t[13],s[13]=i,i=t[11],s[11]=t[14],s[14]=i}else s[0]=t[0],s[1]=t[4],s[2]=t[8],s[3]=t[12],s[4]=t[1],s[5]=t[5],s[6]=t[9],s[7]=t[13],s[8]=t[2],s[9]=t[6],s[10]=t[10],s[11]=t[14],s[12]=t[3],s[13]=t[7],s[14]=t[11],s[15]=t[15];return this}getTranslation(e=new S){return e.set(this.data[12],this.data[13],this.data[14])}getX(e=new S){return e.set(this.data[0],this.data[1],this.data[2])}getY(e=new S){return e.set(this.data[4],this.data[5],this.data[6])}getZ(e=new S){return e.set(this.data[8],this.data[9],this.data[10])}getScale(e=new S){return this.getX(Ht),this.getY(is),this.getZ(rs),e.set(Ht.length(),is.length(),rs.length()),e}get scaleSign(){return this.getX(Ht),this.getY(is),this.getZ(rs),Ht.cross(Ht,is),Ht.dot(rs)<0?-1:1}setFromEulerAngles(e,t,s){e*=R.DEG_TO_RAD,t*=R.DEG_TO_RAD,s*=R.DEG_TO_RAD;let i=Math.sin(-e),r=Math.cos(-e),a=Math.sin(-t),o=Math.cos(-t),l=Math.sin(-s),c=Math.cos(-s),h=this.data;return h[0]=o*c,h[1]=-o*l,h[2]=a,h[3]=0,h[4]=r*l+c*i*a,h[5]=r*c-i*a*l,h[6]=-o*i,h[7]=0,h[8]=i*l-r*c*a,h[9]=c*i+r*a*l,h[10]=r*o,h[11]=0,h[12]=0,h[13]=0,h[14]=0,h[15]=1,this}getEulerAngles(e=new S){this.getScale(Pn);let t=Pn.x,s=Pn.y,i=Pn.z;if(t===0||s===0||i===0)return e.set(0,0,0);let r=this.data,a=Math.asin(-r[2]/t),o=Math.PI*.5,l,c;return a<o?a>-o?(l=Math.atan2(r[6]/s,r[10]/i),c=Math.atan2(r[1]/t,r[0]/t)):(c=0,l=-Math.atan2(r[4]/s,r[5]/s)):(c=0,l=Math.atan2(r[4]/s,r[5]/s)),e.set(l,a,c).mulScalar(R.RAD_TO_DEG)}toString(){return`[${this.data.join(", ")}]`}static IDENTITY=Object.freeze(new n);static ZERO=Object.freeze(new n().set([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]))};var Ae=class n{constructor(e=0,t=0,s=0,i=1){e.length===4&&(i=e[3],s=e[2],t=e[1],e=e[0]),this.x=e,this.y=t,this.z=s,this.w=i}clone(){let e=this.constructor;return new e(this.x,this.y,this.z,this.w)}conjugate(e=this){return this.x=e.x*-1,this.y=e.y*-1,this.z=e.z*-1,this.w=e.w,this}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z&&this.w===e.w}equalsApprox(e,t=1e-6){return Math.abs(this.x-e.x)<t&&Math.abs(this.y-e.y)<t&&Math.abs(this.z-e.z)<t&&Math.abs(this.w-e.w)<t}getAxisAngle(e){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z),s=0;return t>1e-8?(s=Math.atan2(t,this.w)*2,e.x=this.x/t,e.y=this.y/t,e.z=this.z/t,(e.x<0||e.y<0||e.z<0)&&(e.x*=-1,e.y*=-1,e.z*=-1,s*=-1)):(e.x=1,e.y=0,e.z=0),s*R.RAD_TO_DEG}getEulerAngles(e=new S){let t,s,i,r=this.x,a=this.y,o=this.z,l=this.w,c=2*(l*a-r*o);return c<=-.99999?(t=2*Math.atan2(r,l),s=-Math.PI/2,i=0):c>=.99999?(t=2*Math.atan2(r,l),s=Math.PI/2,i=0):(t=Math.atan2(2*(l*r+a*o),1-2*(r*r+a*a)),s=Math.asin(c),i=Math.atan2(2*(l*o+r*a),1-2*(a*a+o*o))),e.set(t,s,i).mulScalar(R.RAD_TO_DEG)}invert(e=this){return this.conjugate(e).normalize()}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}lerp(e,t,s){let i=(1-s)*(e.dot(t)<0?-1:1);return this.x=e.x*i+t.x*s,this.y=e.y*i+t.y*s,this.z=e.z*i+t.z*s,this.w=e.w*i+t.w*s,this.normalize()}mul(e){let t=this.x,s=this.y,i=this.z,r=this.w,a=e.x,o=e.y,l=e.z,c=e.w;return this.x=r*a+t*c+s*l-i*o,this.y=r*o+s*c+i*a-t*l,this.z=r*l+i*c+t*o-s*a,this.w=r*c-t*a-s*o-i*l,this}mulScalar(e,t=this){return this.x=t.x*e,this.y=t.y*e,this.z=t.z*e,this.w=t.w*e,this}mul2(e,t){let s=e.x,i=e.y,r=e.z,a=e.w,o=t.x,l=t.y,c=t.z,h=t.w;return this.x=a*o+s*h+i*c-r*l,this.y=a*l+i*h+r*o-s*c,this.z=a*c+r*h+s*l-i*o,this.w=a*h-s*o-i*l-r*c,this}normalize(e=this){let t=e.length();return t===0?(this.x=this.y=this.z=0,this.w=1):(t=1/t,this.x=e.x*t,this.y=e.y*t,this.z=e.z*t,this.w=e.w*t),this}set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setFromAxisAngle(e,t){t*=.5*R.DEG_TO_RAD;let s=Math.sin(t),i=Math.cos(t);return this.x=s*e.x,this.y=s*e.y,this.z=s*e.z,this.w=i,this}setFromEulerAngles(e,t,s){if(e instanceof S){let f=e;e=f.x,t=f.y,s=f.z}let i=.5*R.DEG_TO_RAD;e*=i,t*=i,s*=i;let r=Math.sin(e),a=Math.cos(e),o=Math.sin(t),l=Math.cos(t),c=Math.sin(s),h=Math.cos(s);return this.x=r*l*h-a*o*c,this.y=a*o*h+r*l*c,this.z=a*l*c-r*o*h,this.w=a*l*h+r*o*c,this}setFromMat4(e){let t=e.data,s=t[0],i=t[1],r=t[2],a=t[4],o=t[5],l=t[6],c=t[8],h=t[9],f=t[10];s*(o*f-l*h)-i*(a*f-l*c)+r*(a*h-o*c)<0&&(s=-s,i=-i,r=-r);let u;return u=s*s+i*i+r*r,u===0?this.set(0,0,0,1):(u=1/Math.sqrt(u),s*=u,i*=u,r*=u,u=a*a+o*o+l*l,u===0?this.set(0,0,0,1):(u=1/Math.sqrt(u),a*=u,o*=u,l*=u,u=c*c+h*h+f*f,u===0?this.set(0,0,0,1):(u=1/Math.sqrt(u),c*=u,h*=u,f*=u,f<0?s>o?this.set(1+s-o-f,i+a,c+r,l-h):this.set(i+a,1-s+o-f,l+h,c-r):s<-o?this.set(c+r,l+h,1-s-o+f,i-a):this.set(l-h,c-r,i-a,1+s+o+f),this.mulScalar(1/this.length()))))}setFromDirections(e,t){let s=1+e.dot(t);return s<Number.EPSILON?Math.abs(e.x)>Math.abs(e.y)?(this.x=-e.z,this.y=0,this.z=e.x,this.w=0):(this.x=0,this.y=-e.z,this.z=e.y,this.w=0):(this.x=e.y*t.z-e.z*t.y,this.y=e.z*t.x-e.x*t.z,this.z=e.x*t.y-e.y*t.x,this.w=s),this.normalize()}slerp(e,t,s){let i=e.x,r=e.y,a=e.z,o=e.w,l=t.x,c=t.y,h=t.z,f=t.w,d=o*f+i*l+r*c+a*h;if(d<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),Math.abs(d)>=1)return this.w=o,this.x=i,this.y=r,this.z=a,this;let u=Math.acos(d),m=Math.sqrt(1-d*d);if(Math.abs(m)<.001)return this.w=o*.5+f*.5,this.x=i*.5+l*.5,this.y=r*.5+c*.5,this.z=a*.5+h*.5,this;let p=Math.sin((1-s)*u)/m,_=Math.sin(s*u)/m;return this.w=o*p+f*_,this.x=i*p+l*_,this.y=r*p+c*_,this.z=a*p+h*_,this}transformVector(e,t=new S){let s=e.x,i=e.y,r=e.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*s+o*r-l*i,f=c*i+l*s-a*r,d=c*r+a*i-o*s,u=-a*s-o*i-l*r;return t.x=h*c+u*-a+f*-l-d*-o,t.y=f*c+u*-o+d*-a-h*-l,t.z=d*c+u*-l+h*-o-f*-a,t}fromArray(e,t=0){return this.x=e[t]??this.x,this.y=e[t+1]??this.y,this.z=e[t+2]??this.z,this.w=e[t+3]??this.w,this}toString(){return`[${this.x}, ${this.y}, ${this.z}, ${this.w}]`}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}static IDENTITY=Object.freeze(new n(0,0,0,1));static ZERO=Object.freeze(new n(0,0,0,0))};var Ur=new S,kr=new S,Um=new S,km=new S,UR=new S,Ne=class n{center=new S;halfExtents=new S(.5,.5,.5);_min=new S;_max=new S;constructor(e,t){e&&this.center.copy(e),t&&this.halfExtents.copy(t)}add(e){let t=this.center,s=t.x,i=t.y,r=t.z,a=this.halfExtents,o=a.x,l=a.y,c=a.z,h=s-o,f=s+o,d=i-l,u=i+l,m=r-c,p=r+c,_=e.center,g=_.x,T=_.y,E=_.z,x=e.halfExtents,v=x.x,C=x.y,A=x.z,y=g-v,P=g+v,B=T-C,U=T+C,K=E-A,O=E+A;y<h&&(h=y),P>f&&(f=P),B<d&&(d=B),U>u&&(u=U),K<m&&(m=K),O>p&&(p=O),t.x=(h+f)*.5,t.y=(d+u)*.5,t.z=(m+p)*.5,a.x=(f-h)*.5,a.y=(u-d)*.5,a.z=(p-m)*.5}copy(e){this.center.copy(e.center),this.halfExtents.copy(e.halfExtents)}clone(){return new n(this.center,this.halfExtents)}equals(e){return this.center.equals(e.center)&&this.halfExtents.equals(e.halfExtents)}intersectsBoundingBox(e){let t=this.getMax(),s=this.getMin(),i=e.getMax(),r=e.getMin();return s.x<=i.x&&t.x>=r.x&&s.y<=i.y&&t.y>=r.y&&s.z<=i.z&&t.z>=r.z}_intersectsRay(e,t){let s=Ur.copy(this.getMin()).sub(e.origin),i=kr.copy(this.getMax()).sub(e.origin),r=e.direction;r.x===0?(s.x=s.x<=0?-Number.MAX_VALUE:Number.MAX_VALUE,i.x=i.x<0?-Number.MAX_VALUE:Number.MAX_VALUE):(s.x/=r.x,i.x/=r.x),r.y===0?(s.y=s.y<=0?-Number.MAX_VALUE:Number.MAX_VALUE,i.y=i.y<0?-Number.MAX_VALUE:Number.MAX_VALUE):(s.y/=r.y,i.y/=r.y),r.z===0?(s.z=s.z<=0?-Number.MAX_VALUE:Number.MAX_VALUE,i.z=i.z<0?-Number.MAX_VALUE:Number.MAX_VALUE):(s.z/=r.z,i.z/=r.z);let a=Um.set(Math.min(s.x,i.x),Math.min(s.y,i.y),Math.min(s.z,i.z)),o=km.set(Math.max(s.x,i.x),Math.max(s.y,i.y),Math.max(s.z,i.z)),l=Math.min(Math.min(o.x,o.y),o.z),c=Math.max(Math.max(a.x,a.y),a.z),h=l>=c&&l>=0;return h&&t.copy(e.direction).mulScalar(c>=0?c:l).add(e.origin),h}_fastIntersectsRay(e){let t=Ur,s=kr,i=Um,r=km,a=UR,o=e.direction;return t.sub2(e.origin,this.center),r.set(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z)),i.mul2(t,o),!(r.x>this.halfExtents.x&&i.x>=0||r.y>this.halfExtents.y&&i.y>=0||r.z>this.halfExtents.z&&i.z>=0||(a.set(Math.abs(o.x),Math.abs(o.y),Math.abs(o.z)),s.cross(o,t),s.set(Math.abs(s.x),Math.abs(s.y),Math.abs(s.z)),s.x>this.halfExtents.y*a.z+this.halfExtents.z*a.y)||s.y>this.halfExtents.x*a.z+this.halfExtents.z*a.x||s.z>this.halfExtents.x*a.y+this.halfExtents.y*a.x)}intersectsRay(e,t){return t?this._intersectsRay(e,t):this._fastIntersectsRay(e)}setMinMax(e,t){this.center.add2(t,e).mulScalar(.5),this.halfExtents.sub2(t,e).mulScalar(.5)}getMin(){return this._min.copy(this.center).sub(this.halfExtents)}getMax(){return this._max.copy(this.center).add(this.halfExtents)}containsPoint(e){let t=this.center,s=this.halfExtents;return!(e.x<t.x-s.x||e.x>t.x+s.x||e.y<t.y-s.y||e.y>t.y+s.y||e.z<t.z-s.z||e.z>t.z+s.z)}closestPoint(e,t=new S){let s=this.center,i=this.halfExtents;return t.set(Math.max(s.x-i.x,Math.min(e.x,s.x+i.x)),Math.max(s.y-i.y,Math.min(e.y,s.y+i.y)),Math.max(s.z-i.z,Math.min(e.z,s.z+i.z)))}setFromTransformedAabb(e,t,s=!1){let i=e.center,r=e.halfExtents,a=t.data,o=a[0],l=a[4],c=a[8],h=a[1],f=a[5],d=a[9],u=a[2],m=a[6],p=a[10];if(s){let _=o*o+l*l+c*c;if(_>0){let g=1/Math.sqrt(_);o*=g,l*=g,c*=g}if(_=h*h+f*f+d*d,_>0){let g=1/Math.sqrt(_);h*=g,f*=g,d*=g}if(_=u*u+m*m+p*p,_>0){let g=1/Math.sqrt(_);u*=g,m*=g,p*=g}}this.center.set(a[12]+o*i.x+l*i.y+c*i.z,a[13]+h*i.x+f*i.y+d*i.z,a[14]+u*i.x+m*i.y+p*i.z),this.halfExtents.set(Math.abs(o)*r.x+Math.abs(l)*r.y+Math.abs(c)*r.z,Math.abs(h)*r.x+Math.abs(f)*r.y+Math.abs(d)*r.z,Math.abs(u)*r.x+Math.abs(m)*r.y+Math.abs(p)*r.z)}static computeMinMax(e,t,s,i=e.length/3){if(i>0){let r=e[0],a=e[1],o=e[2],l=r,c=a,h=o,f=i*3;for(let d=3;d<f;d+=3){let u=e[d],m=e[d+1],p=e[d+2];u<r&&(r=u),m<a&&(a=m),p<o&&(o=p),u>l&&(l=u),m>c&&(c=m),p>h&&(h=p)}t.set(r,a,o),s.set(l,c,h)}}compute(e,t){n.computeMinMax(e,Ur,kr,t),this.setMinMax(Ur,kr)}intersectsBoundingSphere(e){return this._distanceToBoundingSphereSq(e)<=e.radius*e.radius}_distanceToBoundingSphereSq(e){let t=this.getMin(),s=this.getMax(),i=0,r=["x","y","z"];for(let a=0;a<3;++a){let o=0,l=e.center[r[a]],c=t[r[a]],h=s[r[a]],f=0;l<c&&(f=c-l,o+=f*f),l>h&&(f=l-h,o+=f*f),i+=o}return i}_expand(e,t){Ur.add2(this.getMin(),e),kr.add2(this.getMax(),t),this.setMinMax(Ur,kr)}intersects(e){return this.intersectsBoundingBox(e)}};var Dn=new S,kR=new S,Vr=class{center;constructor(e,t=.5){this.center=e?e.clone():new S,this.radius=t}containsPoint(e){let t=Dn.sub2(e,this.center).lengthSq(),s=this.radius;return t<s*s}intersectsRay(e,t){let s=Dn.copy(e.origin).sub(this.center),i=s.dot(kR.copy(e.direction).normalize()),r=s.dot(s)-this.radius*this.radius;if(r>0&&i>0)return!1;let a=i*i-r;if(a<0)return!1;let o=Math.sqrt(a),l=-i-o,c=l>=0?l:-i+o;return t&&t.copy(e.direction).mulScalar(c).add(e.origin),!0}intersectsBoundingSphere(e){Dn.sub2(e.center,this.center);let t=e.radius+this.radius;return Dn.lengthSq()<=t*t}};var mt=class{normal=new S;constructor(e=S.UP,t=0){this.normal.copy(e),this.distance=t}clone(){let e=this.constructor;return new e().copy(this)}copy(e){return this.normal.copy(e.normal),this.distance=e.distance,this}intersectsLine(e,t,s){let i=this.distance,r=this.normal.dot(e)+i,a=this.normal.dot(t)+i,o=r/(r-a),l=o>=0&&o<=1;return l&&s&&s.lerp(e,t,o),l}intersectsRay(e,t){let s=this.normal.dot(e.direction);if(s===0)return!1;let i=-(this.normal.dot(e.origin)+this.distance)/s;return i>=0&&t&&t.copy(e.direction).mulScalar(i).add(e.origin),i>=0}normalize(){let e=1/this.normal.length();return this.normal.mulScalar(e),this.distance*=e,this}set(e,t,s,i){return this.normal.set(e,t,s),this.distance=i,this}setFromPointNormal(e,t){return this.normal.copy(t),this.distance=-this.normal.dot(e),this}};var eo=new S,Ln=new S,In=new S,wn=new S,Mn=[new mt,new mt,new mt,new mt,new mt,new mt];function VR(n,e,t,s){eo.cross(e.normal,t.normal);let i=n.normal.dot(eo);if(Math.abs(i)<1e-6)return!1;Ln.cross(t.normal,n.normal),In.cross(n.normal,e.normal);let r=-1/i;return s.set((n.distance*eo.x+e.distance*Ln.x+t.distance*In.x)*r,(n.distance*eo.y+e.distance*Ln.y+t.distance*In.y)*r,(n.distance*eo.z+e.distance*Ln.z+t.distance*In.z)*r),isFinite(s.x)&&isFinite(s.y)&&isFinite(s.z)}var to=class{planeData=new Float32Array(24);constructor(){}get planes(){return[]}clone(){let e=this.constructor;return new e().copy(this)}copy(e){return this.planeData.set(e.planeData),this}getPlane(e,t){let s=this.planeData,i=e*4;return t.normal.set(s[i],s[i+1],s[i+2]),t.distance=s[i+3],t}setPlane(e,t){let{normal:s,distance:i}=t;return this._setPlane(e,s.x,s.y,s.z,i),this}_setPlane(e,t,s,i,r){let a=1/Math.sqrt(t*t+s*s+i*i),o=this.planeData,l=e*4;o[l]=t*a,o[l+1]=s*a,o[l+2]=i*a,o[l+3]=r*a}setFromMat4(e){let t=e.data,s=t[0],i=t[1],r=t[2],a=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=t[9],u=t[10],m=t[11],p=t[12],_=t[13],g=t[14],T=t[15];this._setPlane(0,a-s,h-o,m-f,T-p),this._setPlane(1,a+s,h+o,m+f,T+p),this._setPlane(2,a+i,h+l,m+d,T+_),this._setPlane(3,a-i,h-l,m-d,T-_),this._setPlane(4,a-r,h-c,m-u,T-g),this._setPlane(5,a+r,h+c,m+u,T+g)}containsPoint(e){let t=this.planeData,{x:s,y:i,z:r}=e;for(let a=0;a<24;a+=4)if(t[a]*s+t[a+1]*i+t[a+2]*r+t[a+3]<=0)return!1;return!0}add(e){let t=this.planeData;for(let s=0;s<6;s++)e.getPlane(s,Mn[s]);for(let s=4;s<=5;s++)for(let i=0;i<=1;i++)for(let r=2;r<=3;r++)if(VR(Mn[s],Mn[i],Mn[r],wn))for(let a=0;a<24;a+=4){let o=t[a]*wn.x+t[a+1]*wn.y+t[a+2]*wn.z+t[a+3];o<0&&(t[a+3]-=o)}return this}containsSphere(e){let t=this.planeData,{center:s,radius:i}=e,{x:r,y:a,z:o}=s,l=0;for(let c=0;c<24;c+=4){let h=t[c]*r+t[c+1]*a+t[c+2]*o+t[c+3];if(h<=-i)return 0;h>i&&l++}return l===6?2:1}containsAabb(e){let t=this.planeData,{center:s,halfExtents:i}=e,{x:r,y:a,z:o}=s,l=i.x,c=i.y,h=i.z;for(let f=0;f<24;f+=4){let d=t[f],u=t[f+1],m=t[f+2],p=Math.abs(d)*l+Math.abs(u)*c+Math.abs(m)*h;if(d*r+u*a+m*o+t[f+3]<=-p)return!1}return!0}};var Vs=0,Y=1,Vm=2;var st=0,er=1;var Dt="bottom",so="native";var os=0,Gr=1,Vn=2;var ge=0,ce=1,Gn=2,Hn=3,zn=4,tr=5;var Gm="gaussian";var di=1,Hr=2,Hm=[1,2,4],Zf=0,Qf=1,Jf=2,Wn=3,Xn=4,Yn=5,io=6,q=7,ed=8,td=9,ro=10,qn=11,Le=12,jn=13,Ie=14,ye=15,pt=16,sr=17,Gs=18,sd=19,as=20,id=21,rd=22,ad=23,ao=24,oo=25,od=26,nd=27,ld=28,cd=29,hd=30,fd=31,$n=32,no=33,Kn=34,zr=35,Zn=36,Qn=37,Jn=38,dd=39,el=40,tl=41,sl=42,il=43,rl=44,ud=45,al=46,ol=47,nl=48,ll=49,ns=50,Wr=51,zt=52,ir=53,bn=54,Fn=55,On=56,Nn=61,Bn=62,Un=63,md=64,pd=65,_d=66,gd=67,kn=68,Hs=69,ui=70,cl=71,hl=72,fl=73,dl=74,ul=75,rt=new Map([[Zf,{name:"A8",size:1,ldr:!0}],[zt,{name:"R8",size:1,ldr:!0,msaa:!0,msaaResolve:!0}],[Qf,{name:"L8",size:1,ldr:!0}],[Jf,{name:"LA8",size:2,ldr:!0}],[ir,{name:"RG8",size:2,ldr:!0,msaa:!0,msaaResolve:!0}],[Wn,{name:"RGB565",size:2,ldr:!0}],[Xn,{name:"RGBA5551",size:2,ldr:!0}],[Yn,{name:"RGBA4",size:2,ldr:!0}],[io,{name:"RGB8",size:4,ldr:!0,msaa:!0,msaaResolve:!0}],[q,{name:"RGBA8",size:4,ldr:!0,srgbFormat:as,msaa:!0,msaaResolve:!0}],[ns,{name:"R16F",size:2,msaa:!0,msaaResolve:!0}],[Wr,{name:"RG16F",size:4,msaa:!0,msaaResolve:!0}],[qn,{name:"RGB16F",size:8}],[Le,{name:"RGBA16F",size:8,msaa:!0,msaaResolve:!0}],[jn,{name:"RGB32F",size:16}],[Ie,{name:"RGBA32F",size:16}],[ye,{name:"R32F",size:4,msaa:!0}],[ui,{name:"RG32F",size:8}],[cl,{name:"RGB9E5",size:4}],[hl,{name:"RG8S",size:2}],[fl,{name:"RGBA8S",size:4}],[dl,{name:"RGB10A2",size:4,msaa:!0,msaaResolve:!0}],[ul,{name:"RGB10A2U",size:4,isUint:!0,msaa:!0}],[pt,{name:"DEPTH",size:4,msaa:!0}],[Hs,{name:"DEPTH16",size:2,msaa:!0}],[sr,{name:"DEPTHSTENCIL",size:4,msaa:!0}],[Gs,{name:"RG11B10F",size:4,msaa:!0,msaaResolve:!0}],[sd,{name:"SRGB8",size:4,ldr:!0,srgb:!0}],[as,{name:"SRGBA8",size:4,ldr:!0,srgb:!0,msaa:!0,msaaResolve:!0}],[fd,{name:"BGRA8",size:4,ldr:!0,msaa:!0,msaaResolve:!0}],[md,{name:"SBGRA8",size:4,ldr:!0,srgb:!0,msaa:!0,msaaResolve:!0}],[ed,{name:"DXT1",blockSize:8,ldr:!0,srgbFormat:bn}],[td,{name:"DXT3",blockSize:16,ldr:!0,srgbFormat:Fn}],[ro,{name:"DXT5",blockSize:16,ldr:!0,srgbFormat:On}],[id,{name:"ETC1",blockSize:8,ldr:!0}],[rd,{name:"ETC2_RGB",blockSize:8,ldr:!0,srgbFormat:Nn}],[ad,{name:"ETC2_RGBA",blockSize:16,ldr:!0,srgbFormat:Bn}],[ao,{name:"PVRTC_2BPP_RGB_1",ldr:!0,blockSize:8}],[oo,{name:"PVRTC_2BPP_RGBA_1",ldr:!0,blockSize:8}],[od,{name:"PVRTC_4BPP_RGB_1",ldr:!0,blockSize:8}],[nd,{name:"PVRTC_4BPP_RGBA_1",ldr:!0,blockSize:8}],[ld,{name:"ASTC_4x4",blockSize:16,ldr:!0,srgbFormat:Un}],[cd,{name:"ATC_RGB",blockSize:8,ldr:!0}],[hd,{name:"ATC_RGBA",blockSize:16,ldr:!0}],[pd,{name:"BC6H_RGBF",blockSize:16}],[_d,{name:"BC6H_RGBUF",blockSize:16}],[gd,{name:"BC7_RGBA",blockSize:16,ldr:!0,srgbFormat:kn}],[bn,{name:"DXT1_SRGB",blockSize:8,ldr:!0,srgb:!0}],[Fn,{name:"DXT3_SRGBA",blockSize:16,ldr:!0,srgb:!0}],[On,{name:"DXT5_SRGBA",blockSize:16,ldr:!0,srgb:!0}],[Nn,{name:"ETC2_SRGB",blockSize:8,ldr:!0,srgb:!0}],[Bn,{name:"ETC2_SRGBA",blockSize:16,ldr:!0,srgb:!0}],[Un,{name:"ASTC_4x4_SRGB",blockSize:16,ldr:!0,srgb:!0}],[kn,{name:"BC7_SRGBA",blockSize:16,ldr:!0,srgb:!0}],[$n,{name:"R8I",size:1,isInt:!0,msaa:!0}],[Kn,{name:"R16I",size:2,isInt:!0,msaa:!0}],[Zn,{name:"R32I",size:4,isInt:!0}],[Jn,{name:"RG8I",size:2,isInt:!0,msaa:!0}],[el,{name:"RG16I",size:4,isInt:!0,msaa:!0}],[sl,{name:"RG32I",size:8,isInt:!0}],[rl,{name:"RGBA8I",size:4,isInt:!0,msaa:!0}],[al,{name:"RGBA16I",size:8,isInt:!0,msaa:!0}],[nl,{name:"RGBA32I",size:16,isInt:!0}],[no,{name:"R8U",size:1,isUint:!0,msaa:!0}],[zr,{name:"R16U",size:2,isUint:!0,msaa:!0}],[Qn,{name:"R32U",size:4,isUint:!0}],[dd,{name:"RG8U",size:2,isUint:!0,msaa:!0}],[tl,{name:"RG16U",size:4,isUint:!0,msaa:!0}],[il,{name:"RG32U",size:8,isUint:!0}],[ud,{name:"RGBA8U",size:4,isUint:!0,msaa:!0}],[ol,{name:"RGBA16U",size:8,isUint:!0,msaa:!0}],[ll,{name:"RGBA32U",size:16,isUint:!0}]]),zm=n=>rt.get(n)?.blockSize!==void 0,Xr=n=>rt.get(n)?.srgb===!0,ls=n=>{let e=rt.get(n);return e?.isInt===!0||e?.isUint===!0};var Sd=n=>rt.get(n)?.srgbFormat||n,Wm=n=>{for(let[e,t]of rt)if(t.srgbFormat===n)return e;return n},Xm=n=>{let e=rt.get(n);return!!(e?.ldr&&!e?.srgb)},ml=n=>{switch(n){case ye:case ui:case jn:case Ie:return Float32Array;case Zn:case sl:case nl:return Int32Array;case Qn:case il:case ll:case cl:case Gs:case dl:case ul:return Uint32Array;case Kn:case el:case al:return Int16Array;case zr:case tl:case ol:case Wn:case Xn:case Yn:case ns:case Wr:case qn:case Le:return Uint16Array;case $n:case Jn:case rl:case hl:case fl:return Int8Array;default:return Uint8Array}},pl=0,Yr=1,Ym=2,qm=3,cs=4;var k="POSITION",Wt="NORMAL",hs="TANGENT",Xt="BLENDWEIGHT",Yt="BLENDINDICES",Qe="COLOR",qr="TEXCOORD",rr="TEXCOORD0",ar="TEXCOORD1",or="TEXCOORD2",nr="TEXCOORD3",lr="TEXCOORD4",cr="TEXCOORD5",hr="TEXCOORD6",lo="TEXCOORD7",GR="ATTR0",HR="ATTR1",zR="ATTR2",WR="ATTR3",XR="ATTR4",YR="ATTR5",qR="ATTR6",jR="ATTR7",Td="ATTR8",Ed="ATTR9",$R="ATTR10",fr="ATTR11",dr="ATTR12",KR="ATTR13",ur="ATTR14",fs="ATTR15",_l=1,mi=0;var gl=0;var Sl=2,at="default",Tl="rgbm",jm="rgbe",jr="rgbp",co="swizzleGGGR";var ho=1,$m=2,Km=3;var zs="2d",$r="2d-array",Kr="cube";var fo="3d",uo=0,El=1,Zm=2,xd=3,vd=4,Qm="none",mo="cube",Cd="equirect",Jm="octahedral",L="glsl",b="wgsl",Zr=0,Qr=1,Jr=2,xl=3,pe=4,Pt=5,fe=6,ep=7,Ws=0,Je=1,w=2,Ye=3,Q=4,Re=5,qt=6,ot=7,jt=8,pi=9,_i=10,gi=11,mr=12,ds=13,Be=14,tp=15,sp=16,Si=17,ip=18,rp=19,ap=20,Ti=21,Ei=22,ea=23,vl=24,op=25,Lt=26,us=27,ms=28,ps=29,_s=30,xi=31,vi=32,gs=33,Ci=34,Ai=35,Ss=36,Ri=37,yi=38,pr=39,ta=40,sa=41,np=42,lp=43,cp=44,hp=45,fp=46,dp=47,up=48,mp=49,po=["bool","int","float","vec2","vec3","vec4","ivec2","ivec3","ivec4","bvec2","bvec3","bvec4","mat2","mat3","mat4","sampler2D","samplerCube","","sampler2DShadow","samplerCubeShadow","sampler3D","","","","","sampler2DArray","uint","uvec2","uvec3","uvec4","","","","","","","","","","","","","isampler2D","usampler2D","isamplerCube","usamplerCube","isampler3D","usampler3D","isampler2DArray","usampler2DArray"],OL=new Uint8Array([pe,pe,fe,fe,fe,fe,pe,pe,pe,pe,pe,pe,fe,fe,fe,pe,pe,fe,pe,pe,pe,fe,fe,fe,fe,pe,Pt,Pt,Pt,Pt,pe,Pt,pe,pe,Pt,pe,pe,Pt,pe,pe,Pt,pe,pe,Pt,pe,Pt,pe,Pt,pe,Pt]),pp="webgl2",_p="webgl2:bare";var Xs=1,Ys=2,gp=4,Sp="ldr";var _r=1,ia=2,ra=4,aa=8,Cl=16,Al=32,Rl=64,yl=128,Tp=255,It=0,qs=1,gr=2,Sr=3,oa=["view","material","mesh","mesh_ub"],Pi="default",Ep="_unused_float_uniform",Ad=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Uint16Array],Pl=[1,1,2,2,4,4,4,2];var _o=[Uint8Array,Uint16Array,Uint32Array],xp=[1,2,4],Dl=new Map([["float","f32"],["vec2","vec2f"],["vec3","vec3f"],["vec4","vec4f"],["int","i32"],["ivec2","vec2i"],["ivec3","vec3i"],["ivec4","vec4i"],["uint","u32"],["uvec2","vec2u"],["uvec3","vec3u"],["uvec4","vec4u"]]),te={};te[k]=0;te[Wt]=1;te[Xt]=2;te[Yt]=3;te[Qe]=4;te[rr]=5;te[ar]=6;te[or]=7;te[nr]=8;te[lr]=9;te[cr]=10;te[hr]=11;te[lo]=12;te[hs]=13;te[GR]=0;te[HR]=1;te[zR]=2;te[WR]=3;te[XR]=4;te[YR]=5;te[qR]=6;te[jR]=7;te[Td]=8;te[Ed]=9;te[$R]=10;te[fr]=11;te[dr]=12;te[KR]=13;te[ur]=14;te[fs]=15;var qe=class n{static uniformName="uSceneDepthMap";static setUniform(e,t){e.scope.resolve(n.uniformName).setValue(t)}texture=null;renderVersion=-1;linear=!1;packed=!1;reciprocal=!1;cameraParams=new Float32Array(4);viewProjectionInverse=new M;viewport=new Uint32Array(4);destroyed=!1;get width(){return this.texture?.width??0}get height(){return this.texture?.height??0}};var ZR=0,na=class{slot=-1;scopeId=null;constructor(e,t){this.name=e,this.visibility=t}get key(){return`${this.slot}:${this.name}:${this.visibility}`}},js=class extends na{get key(){return`U${super.key}`}},Rd=class extends na{format="";constructor(e,t,s=!1){super(e,t),this.readOnly=s}get key(){return`SB${super.key}:${this.readOnly?1:0}:${this.format}`}},Di=class extends na{samplerName=null;hasSampler;multisampled;substituteTexture;constructor(e,t,s=zs,i=uo,r=!0,a=null,o=!1){super(e,t),this.textureDimension=s,this.multisampled=o,this.hasSampler=o?!1:r,this.samplerName=o?null:a??`${e}_sampler`,this.sampleType=o&&i===uo?El:i,this.substituteTexture=e===qe.uniformName?"white":"pink"}get key(){let e=this.hasSampler?this.samplerName:"";return`T${super.key}:${this.textureDimension}:${this.sampleType}:${e}:${this.multisampled?1:0}`}},yd=class extends na{constructor(e,t=q,s=zs,i=!0,r=!1){super(e,gp),this.format=t,this.textureDimension=s,this.write=i,this.read=r}get key(){return`ST${super.key}:${this.format}:${this.textureDimension}:${this.write?1:0}:${this.read?1:0}`}},Ts=class{uniformBufferFormats=[];textureFormats=[];storageTextureFormats=[];storageBufferFormats=[];key;empty;constructor(e,t){this.id=ZR++;let s=0;t.forEach(r=>{r.slot=s++,r instanceof Di&&r.hasSampler&&s++,r instanceof js?this.uniformBufferFormats.push(r):r instanceof Di?this.textureFormats.push(r):r instanceof yd?this.storageTextureFormats.push(r):r instanceof Rd&&this.storageBufferFormats.push(r)}),this.key=t.map(r=>r.key).join(","),this.empty=t.length===0,this.device=e;let i=e.scope;this.bufferFormatsMap=new Map,this.uniformBufferFormats.forEach((r,a)=>this.bufferFormatsMap.set(r.name,a)),this.textureFormatsMap=new Map,this.textureFormats.forEach((r,a)=>{this.textureFormatsMap.set(r.name,a),r.scopeId=i.resolve(r.name)}),this.storageTextureFormatsMap=new Map,this.storageTextureFormats.forEach((r,a)=>{this.storageTextureFormatsMap.set(r.name,a),r.scopeId=i.resolve(r.name)}),this.storageBufferFormatsMap=new Map,this.storageBufferFormats.forEach((r,a)=>{this.storageBufferFormatsMap.set(r.name,a),r.scopeId=i.resolve(r.name)}),this.impl=e.createBindGroupFormatImpl(this)}destroy(){this.impl.destroy()}getTexture(e){let t=this.textureFormatsMap.get(e);return t!==void 0?this.textureFormats[t]:null}getStorageTexture(e){let t=this.storageTextureFormatsMap.get(e);return t!==void 0?this.storageTextureFormats[t]:null}loseContext(){}};var $t=class n{static uniformName="uSceneColorMap";static setUniform(e,t){e.scope.resolve(n.uniformName).setValue(t)}texture=null;gamma=!1;destroyed=!1;get width(){return this.texture?.width??0}get height(){return this.texture?.height??0}};var nt=class{map=new Map;id=0;get(e){let t=this.map.get(e);return t===void 0&&(t=this.id++,this.map.set(e,t)),t}};var QR=new nt,Kt=class{texture;baseMipLevel;mipLevelCount;baseArrayLayer;arrayLayerCount;key;constructor(e,t=0,s=1,i=0,r=1){this.texture=e,this.baseMipLevel=t,this.mipLevelCount=s,this.baseArrayLayer=i,this.arrayLayerCount=r,this.key=QR.get(`${t}:${s}:${i}:${r}`)}};var JR=0,Tr=class{bindGroup;offsets=new Uint32Array(1)},_t=class{renderVersionUpdated=-1;uniformBuffers;uniformBufferOffsets;_uniformBufferContainers=[];_textureImpls=[];_storageTextureImpls=[];constructor(e,t,s){this.id=JR++,this.device=e,this.format=t,this.dirty=!0,this.uniformBufferOffsets=new Uint32Array(t.uniformBufferFormats.length),this.impl=e.createBindGroupImpl(this),this.textures=[],this.storageTextures=[],this.storageBuffers=[],this.uniformBuffers=[],this.defaultUniformBuffer=s,s&&this.setUniformBuffer(Pi,s)}destroy(){this.impl.destroy(),this.impl=null,this.format=null,this.defaultUniformBuffer=null}setUniformBuffer(e,t){let s=this.format.bufferFormatsMap.get(e);this.uniformBuffers[s]!==t&&(this.uniformBuffers[s]=t,this.dirty=!0)}setStorageBuffer(e,t){let s=this.format.storageBufferFormatsMap.get(e);this.setStorageBufferAt(s,t)}setStorageBufferAt(e,t){this.storageBuffers[e]!==t&&(this.storageBuffers[e]=t,this.dirty=!0)}setTexture(e,t){let s=this.format.textureFormatsMap.get(e);this.setTextureAt(s,t)}setTextureAt(e,t){let s=t instanceof Kt?t.texture:t;this.textures[e]!==t?(this.textures[e]=t,this.dirty=!0):this.renderVersionUpdated<s.renderVersionDirty?this.dirty=!0:this._textureImpls[e]!==s.impl&&(this.dirty=!0),this._textureImpls[e]=s.impl}setStorageTexture(e,t){let s=this.format.storageTextureFormatsMap.get(e);this.setStorageTextureAt(s,t)}setStorageTextureAt(e,t){let s=t instanceof Kt?t.texture:t;this.storageTextures[e]!==t?(this.storageTextures[e]=t,this.dirty=!0):this.renderVersionUpdated<s.renderVersionDirty?this.dirty=!0:this._storageTextureImpls[e]!==s.impl&&(this.dirty=!0),this._storageTextureImpls[e]=s.impl}updateUniformBuffers(){for(let e=0;e<this.uniformBuffers.length;e++)this.uniformBuffers[e].update()}update(){this._assignFromScope(),this._finalize()}commit(){this._revalidate(),this._finalize()}_assignFromScope(){let{textureFormats:e,storageTextureFormats:t,storageBufferFormats:s}=this.format;for(let i=0;i<e.length;i++){let r=e[i],a=r.scopeId.value;this.setTextureAt(i,a??this._substituteTexture(r))}for(let i=0;i<t.length;i++){let a=t[i].scopeId.value;this.setStorageTextureAt(i,a)}for(let i=0;i<s.length;i++){let a=s[i].scopeId.value;this.setStorageBufferAt(i,a)}}_substituteTexture(e){return this.device.builtInTextures[e.substituteTexture]}_revalidate(){let{textures:e,storageTextures:t}=this;for(let s=0;s<e.length;s++){let i=e[s];if(i){let r=i instanceof Kt?i.texture:i;(this.renderVersionUpdated<r.renderVersionDirty||this._textureImpls[s]!==r.impl)&&(this._textureImpls[s]=r.impl,this.dirty=!0)}}for(let s=0;s<t.length;s++){let i=t[s];if(i){let r=i instanceof Kt?i.texture:i;(this.renderVersionUpdated<r.renderVersionDirty||this._storageTextureImpls[s]!==r.impl)&&(this._storageTextureImpls[s]=r.impl,this.dirty=!0)}}}_finalize(){for(let e=0;e<this.uniformBuffers.length;e++){let t=this.uniformBuffers[e];if(this.uniformBufferOffsets[e]=t.offset,!t.persistent){let s=t.allocation.gpuBuffer;this._uniformBufferContainers[e]!==s&&(this._uniformBufferContainers[e]=s,this.dirty=!0)}}this.dirty&&(this.dirty=!1,this.renderVersionUpdated=this.device.renderVersion,this.impl.update(this))}};var ee={set(n,e,t,s=1){return n&~(s<<t)|e<<t},get(n,e,t=1){return n>>e&t},all(n,e,t=1){let s=t<<e;return(n&s)===s},any(n,e,t=1){return(n&t<<e)!==0}};var a0=new nt,$s=[];$s[0]=0;$s[1]=4;$s[2]=2;$s[3]=6;$s[4]=1;$s[5]=5;$s[6]=3;$s[7]=7;var Pd=7,Dd=0,vp=3,ze=class n{data=0;_depthBias=0;_depthBiasSlope=0;key=0;constructor(e=3,t=!0){this.func=e,this.write=t}set test(e){e!==this.test&&(this.func=e?3:7)}get test(){return this.func!==7}set write(e){this.data=ee.set(this.data,e?1:0,vp),this.updateKey()}get write(){return ee.all(this.data,vp)}set func(e){this.data=ee.set(this.data,e,Dd,Pd),this.updateKey()}get func(){return ee.get(this.data,Dd,Pd)}set depthBias(e){this._depthBias=e,this.updateKey()}get depthBias(){return this._depthBias}set depthBiasSlope(e){this._depthBiasSlope=e,this.updateKey()}get depthBiasSlope(){return this._depthBiasSlope}copy(e){return this.data=e.data,this._depthBias=e._depthBias,this._depthBiasSlope=e._depthBiasSlope,this.key=e.key,this}copyReversed(e){return this.data=ee.set(e.data,$s[e.func],Dd,Pd),this._depthBias=-e._depthBias,this._depthBiasSlope=-e._depthBiasSlope,this.key=e.key,this}clone(){return new this.constructor().copy(this)}updateKey(){let{data:e,_depthBias:t,_depthBiasSlope:s}=this,i=`${e}-${t}-${s}`;this.key=a0.get(i)}equals(e){return this.key===e.key}static DEFAULT=Object.freeze(new n);static NODEPTH=Object.freeze(new n(7,!1));static WRITEDEPTH=Object.freeze(new n(7,!0))};var o0=new nt,Ll=7,wt=31,Cp=0,wd=3,Md=8,Ap=13,bd=16,Fd=21,Od=26,Rp=27,yp=28,Pp=29,Dp=30,n0=15,l0=Od,Lp=1<<31,Id=2147483647,Il=8,wl=n=>n>=13&&n<=16,Ip=n=>wl(ee.get(n,wd,wt))||wl(ee.get(n,Md,wt))||wl(ee.get(n,bd,wt))||wl(ee.get(n,Fd,wt)),se=class n{attachment0=0;_attachments=null;_key=0;_keyDirty=!1;constructor(e=!1,t=0,s=1,i=0,r,a,o,l=!0,c=!0,h=!0,f=!0){this.setColorBlend(t,s,i),this.setAlphaBlend(r??t,a??s,o??i),this.setColorWrite(l,c,h,f),this.blend=e}set blend(e){this.attachment0=ee.set(this.attachment0,e?1:0,Dp),this._keyDirty=!0}get blend(){return ee.all(this.attachment0,Dp)}setColorBlend(e,t,s){this.attachment0=ee.set(this.attachment0,e,Cp,Ll),this.attachment0=ee.set(this.attachment0,t,wd,wt),this.attachment0=ee.set(this.attachment0,s,Md,wt),this._keyDirty=!0}setAlphaBlend(e,t,s){this.attachment0=ee.set(this.attachment0,e,Ap,Ll),this.attachment0=ee.set(this.attachment0,t,bd,wt),this.attachment0=ee.set(this.attachment0,s,Fd,wt),this._keyDirty=!0}setColorWrite(e,t,s,i){this.redWrite=e,this.greenWrite=t,this.blueWrite=s,this.alphaWrite=i}get colorOp(){return ee.get(this.attachment0,Cp,Ll)}get colorSrcFactor(){return ee.get(this.attachment0,wd,wt)}get colorDstFactor(){return ee.get(this.attachment0,Md,wt)}get alphaOp(){return ee.get(this.attachment0,Ap,Ll)}get alphaSrcFactor(){return ee.get(this.attachment0,bd,wt)}get alphaDstFactor(){return ee.get(this.attachment0,Fd,wt)}set redWrite(e){this.attachment0=ee.set(this.attachment0,e?1:0,Od),this._keyDirty=!0}get redWrite(){return ee.all(this.attachment0,Od)}set greenWrite(e){this.attachment0=ee.set(this.attachment0,e?1:0,Rp),this._keyDirty=!0}get greenWrite(){return ee.all(this.attachment0,Rp)}set blueWrite(e){this.attachment0=ee.set(this.attachment0,e?1:0,yp),this._keyDirty=!0}get blueWrite(){return ee.all(this.attachment0,yp)}set alphaWrite(e){this.attachment0=ee.set(this.attachment0,e?1:0,Pp),this._keyDirty=!0}get alphaWrite(){return ee.all(this.attachment0,Pp)}get allWrite(){return ee.get(this.attachment0,l0,n0)}get hasAttachmentOverrides(){return this.attachment0<0}setAttachment(e,t){this._attachments?this.hasAttachmentOverrides||this._attachments.fill(0):this._attachments=new Int32Array(Il),this._attachments[e]=t?t.attachment0&Id:0,this._attachmentsUpdated()}clearAttachment(e){this.setAttachment(e,null)}getAttachment(e,t){let s=this.hasAttachmentOverrides?this._attachments[e]:0;return t.attachment0=s!==0?s:this.attachment0&Id,t}_attachmentsUpdated(){let e=this._attachments,t=!1;for(let s=1;s<Il;s++)if(e[s]!==0){t=!0;break}this.attachment0=t?this.attachment0|Lp:this.attachment0&Id,t?this._evalKey():this._keyDirty=!1}_evalKey(){this._key=Lp|o0.get(`${this.attachment0}-${this._attachments.join("-")}`),this._keyDirty=!1}get usesDualSourceBlending(){if(Ip(this.attachment0))return!0;if(this.hasAttachmentOverrides){let e=this._attachments;for(let t=1;t<Il;t++)if(e[t]!==0&&Ip(e[t]))return!0}return!1}copy(e){return this.attachment0=e.attachment0,e.hasAttachmentOverrides&&(this._attachments??(this._attachments=new Int32Array(Il)),this._attachments.set(e._attachments)),this._key=e._key,this._keyDirty=e._keyDirty,this}clone(){return new this.constructor().copy(this)}get key(){return this.attachment0>=0?this.attachment0:(this._keyDirty&&this._evalKey(),this._key)}equals(e){return this.key===e.key}static NOBLEND=Object.freeze(new n);static get DEFAULT(){return n.NOBLEND}static NOWRITE=Object.freeze(new n(void 0,void 0,void 0,void 0,void 0,void 0,void 0,!1,!1,!1,!1));static ALPHABLEND=Object.freeze(new n(!0,0,6,8));static ADDBLEND=Object.freeze(new n(!0,0,1,1))};var $e=class n{static calcLevelDimension(e,t){return Math.max(e>>t,1)}static calcMipLevelsCount(e,t,s=1){return 1+Math.floor(Math.log2(Math.max(e,t,s)))}static calcLevelGpuSize(e,t,s,i){let r=rt.get(i),a=rt.get(i)?.size??0;if(a>0)return e*t*s*a;let o=r.blockSize??0,l=Math.floor((e+3)/4),c=Math.floor((t+3)/4);return(i===ao||i===oo)&&(l=Math.max(Math.floor(l/2),1)),l*c*s*o}static calcGpuSize(e,t,s,i,r,a){let o=0;for(;o+=n.calcLevelGpuSize(e,t,s,i),!(!r||e===1&&t===1&&s===1);)e=Math.max(e>>1,1),t=Math.max(t>>1,1),s=Math.max(s>>1,1);return o*(a?6:1)}static calcTextureSize(e,t,s=1){let i=Math.ceil(Math.sqrt(e));return s>1&&(i=R.roundUp(i,s)),t.set(i,Math.ceil(e/i))}};var c0=0,wp=n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap?(n.close(),!0):ArrayBuffer.isView(n),V=class n{static createDataTexture2D(e,t,s,i,r,a){return new n(e,{name:t,width:s,height:i,format:r,mipmaps:!1,minFilter:0,magFilter:0,addressU:1,addressV:1,levels:a})}name;_gpuSize=0;releaseSourceAfterUpload=!1;id=c0++;_invalid=!1;_lockedLevel=-1;_lockedMode=gl;renderVersionDirty=0;uploadVersion=0;_storage=!1;_samples=1;_numLevels=0;_numLevelsRequested;_mipmapFilter="box";constructor(e,t={}){this.device=e,this.name=t.name??"",this._width=Math.floor(t.width??4),this._height=Math.floor(t.height??4);let s=t.format??q;this._format=t.srgb?Sd(s):s,this._compressed=zm(this._format),this._integerFormat=ls(this._format),this._integerFormat&&(t.minFilter=0,t.magFilter=0),this._volume=t.volume??!1,this._depth=Math.floor(t.depth??1),this._arrayLength=Math.floor(t.arrayLength??0),this._storage=t.storage??!1,this._cubemap=t.cubemap??!1,this._flipY=t.flipY??!1,this._premultiplyAlpha=t.premultiplyAlpha??!1,(t.samples??1)>1&&e.isWebGPU&&(this._samples=e.maxSamples),this._mipmaps=(t.mipmaps??!0)&&this._samples===1,this._mipmapFilter=t.mipmapFilter??"box",this._numLevelsRequested=t.numLevels,t.numLevels!==void 0&&(this._numLevels=t.numLevels),this._updateNumLevels(),this._minFilter=t.minFilter??5,this._magFilter=t.magFilter??1,this._anisotropy=t.anisotropy??1,this._addressU=t.addressU??0,this._addressV=t.addressV??0,this._addressW=t.addressW??0,this._compareOnRead=t.compareOnRead??!1,this._compareFunc=t.compareFunc??1,this._type=t.type??at,this.projection=Qm,this._cubemap?this.projection=mo:t.projection&&t.projection!==mo&&(this.projection=t.projection),this.profilerHint=t.profilerHint??0,this._levels=t.levels;let r=!!t.levels;this._levels||this._clearLevels(),this.recreateImpl(r),this._samples>1&&(this._gpuSize=this.gpuSize,this.adjustVramSizeTracking(e._vram,this._gpuSize))}destroy(){let e=this.device;e&&(e.onTextureDestroyed(this),this.impl.destroy(e),this.adjustVramSizeTracking(e._vram,-this._gpuSize),this.releaseSourceAfterUpload&&this.releaseSources(),this._levels=null,this.device=null)}releaseSources(){if(this.releaseSourceAfterUpload=!1,!!this._levels)for(let e=0;e<this._levels.length;e++){let t=this._levels[e];if(Array.isArray(t))for(let s=0;s<t.length;s++)wp(t[s])&&(t[s]=null);else wp(t)&&(this._levels[e]=null)}}setReleaseSourceAfterUpload(){this.releaseSourceAfterUpload=!0,!this._needsUpload&&!this._needsMipmapsUpload&&this.releaseSources()}recreateImpl(e=!0){let{device:t}=this;this.impl?.destroy(t),this.impl=null,this.impl=t.createTextureImpl(this),this.dirtyAll(),e&&this.upload()}_clearLevels(){this._levels=this._cubemap?[[null,null,null,null,null,null]]:[null]}resize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){let i=this.device;this.adjustVramSizeTracking(i._vram,-this._gpuSize),this._gpuSize=0,this.impl.destroy(i),this._clearLevels(),this._width=Math.floor(e),this._height=Math.floor(t),this._depth=Math.floor(s),this._updateNumLevels(),this.impl=i.createTextureImpl(this),this.dirtyAll(),this._samples>1&&(this._gpuSize=this.gpuSize,this.adjustVramSizeTracking(i._vram,this._gpuSize))}}loseContext(){this.impl.loseContext(),this.dirtyAll()}adjustVramSizeTracking(e,t){e.tex+=t,this.profilerHint===ho?e.texShadow+=t:this.profilerHint===$m?e.texAsset+=t:this.profilerHint===Km&&(e.texLightmap+=t)}propertyChanged(e){this.impl.propertyChanged(e),this.renderVersionDirty=this.device.renderVersion}_updateNumLevels(){let e=this.mipmaps?$e.calcMipLevelsCount(this.width,this.height,this._volume?this._depth:1):1,t=this._numLevelsRequested;t!==void 0&&t>e,this._numLevels=Math.min(t??e,e),this._mipmaps=this._numLevels>1}get lockedMode(){return this._lockedMode}set minFilter(e){this._minFilter!==e&&(ls(this._format)||(this._minFilter=e,this.propertyChanged(_r)))}get minFilter(){return this._minFilter}set magFilter(e){this._magFilter!==e&&(ls(this._format)||(this._magFilter=e,this.propertyChanged(ia)))}get magFilter(){return this._magFilter}set addressU(e){this._addressU!==e&&(this._addressU=e,this.propertyChanged(ra))}get addressU(){return this._addressU}set addressV(e){this._addressV!==e&&(this._addressV=e,this.propertyChanged(aa))}get addressV(){return this._addressV}set addressW(e){this._volume&&e!==this._addressW&&(this._addressW=e,this.propertyChanged(Cl))}get addressW(){return this._addressW}set compareOnRead(e){this._compareOnRead!==e&&(this._compareOnRead=e,this.propertyChanged(Al))}get compareOnRead(){return this._compareOnRead}set compareFunc(e){this._compareFunc!==e&&(this._compareFunc=e,this.propertyChanged(Rl))}get compareFunc(){return this._compareFunc}set anisotropy(e){this._anisotropy!==e&&(this._anisotropy=e,this.propertyChanged(yl))}get anisotropy(){return this._anisotropy}set mipmaps(e){if(this._mipmaps!==e&&!ls(this._format)){let t=this._mipmaps,s=this._numLevels;this._mipmaps=e,this._updateNumLevels(),(this.array||this.device.isWebGPU)&&this._numLevels!==s?this.recreateImpl():this._mipmaps!==t&&(this.propertyChanged(_r),this._mipmaps?(this._needsMipmapsUpload=!0,this.device?.texturesToUpload?.add(this)):this._needsMipmapsUpload=!1)}}get mipmaps(){return this._mipmaps}set mipmapFilter(e){this._mipmapFilter=e}get mipmapFilter(){return this._mipmapFilter}get numLevels(){return this._numLevels}get storage(){return this._storage}get samples(){return this._samples}get width(){return this._width}get height(){return this._height}get depth(){return this._depth}get format(){return this._format}get cubemap(){return this._cubemap}get gpuSize(){let e=this._mipmaps&&!(this._compressed&&this._levels.length===1),t=Math.max(this._arrayLength,1);return $e.calcGpuSize(this._width,this._height,this._depth,this._format,e,this._cubemap)*t*this._samples}get array(){return this._arrayLength>0}get arrayLength(){return this._arrayLength}get volume(){return this._volume}set type(e){this._type!==e&&(this._type=e,this.device._shadersDirty=!0)}get type(){return this._type}set rgbm(e){this.type=e?Tl:at}get rgbm(){return this.type===Tl}set swizzleGGGR(e){this.type=e?co:at}get swizzleGGGR(){return this.type===co}get _glTexture(){return this.impl._glTexture}set srgb(e){let t=Xr(this.format);if(e!==t)if(e){let s=Sd(this.format);this._format!==s&&(this._format=s,this.recreateImpl(),this.device._shadersDirty=!0)}else{let s=Wm(this.format);this._format!==s&&(this._format=s,this.recreateImpl(),this.device._shadersDirty=!0)}}get srgb(){return Xr(this.format)}set flipY(e){this._flipY!==e&&(this._flipY=e,this.markForUpload())}get flipY(){return this._flipY}set premultiplyAlpha(e){this._premultiplyAlpha!==e&&(this._premultiplyAlpha=e,this.markForUpload())}get premultiplyAlpha(){return this._premultiplyAlpha}get pot(){return R.isPowerOfTwo(this._width)&&R.isPowerOfTwo(this._height)}get encoding(){switch(this.type){case Tl:return"rgbm";case jm:return"rgbe";case jr:return"rgbp"}return Xm(this.format)?"srgb":"linear"}dirtyAll(){this._levelsUpdated=this._cubemap?[[!0,!0,!0,!0,!0,!0]]:[!0],this.markForUpload(),this._needsMipmapsUpload=this._mipmaps,this._mipmapsUploaded=!1,this.propertyChanged(Tp)}lock(e={}){var t,s;e.level??(e.level=0),e.face??(e.face=0),e.mode??(e.mode=Sl);let i=this._cubemap?(t=this._levels)[s=e.level]??(t[s]=[null,null,null,null,null,null]):this._levels,r=this._cubemap?e.face:e.level;if(!i[r]){let a=Math.max(1,this._width>>e.level),o=Math.max(1,this._height>>e.level),l=Math.max(1,this._depth>>e.level),c=new ArrayBuffer($e.calcLevelGpuSize(a,o,l,this._format));i[r]=new(ml(this._format))(c)}return this._cubemap&&e.mode===Sl&&(this._levelsUpdated[0][e.face]=!0),this._lockedMode=e.mode,this._lockedLevel=e.level,i[r]}setSource(e,t=0){if(this.device._isHTMLElementInterface(e)&&(!this.device.supportsHtmlTextures||this._cubemap||this._volume))return;let s=!1,i,r,a=this._width,o=this._height;if(this._cubemap){if(e[0]){i=e[0].width||0,r=e[0].height||0;for(let l=0;l<6;l++){let c=e[l];if(!c||c.width!==i||c.height!==r||!this.device._isBrowserInterface(c)){s=!0;break}}}else s=!0;if(!s)for(let l=0;l<6;l++)this._levels[t][l]!==e[l]&&(this._levelsUpdated[t][l]=!0)}else if(this.device._isBrowserInterface(e)||(s=!0),!s)if(e!==this._levels[t]&&(this._levelsUpdated[t]=!0),typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)i=e.videoWidth,r=e.videoHeight;else if(this.device._isHTMLElementInterface(e)){let l=e.getBoundingClientRect();i=Math.floor(l.width)||1,r=Math.floor(l.height)||1}else i=e.width,r=e.height;if(s)if(this._width=4,this._height=4,this._cubemap)for(let l=0;l<6;l++)this._levels[t][l]=null,this._levelsUpdated[t][l]=!0;else this._levels[t]=null,this._levelsUpdated[t]=!0;else t===0&&(this._width=i,this._height=r),this._levels[t]=e;(this._width!==a||this._height!==o)&&this._updateNumLevels(),(this._invalid!==s||!s)&&(this._invalid=s,this.upload())}getSource(e=0){return this._levels[e]}unlock(){this._lockedMode,gl,this._lockedMode===Sl&&this.upload(),this._lockedLevel=-1,this._lockedMode=gl}markForUpload(){this._needsUpload=!0,this.device&&(this.uploadVersion=this.device.renderVersion),this.device?.texturesToUpload?.add(this)}upload(){this.markForUpload(),this._needsMipmapsUpload=this._mipmaps,this.impl.uploadImmediate?.(this.device,this)}read(e,t,s,i,r={}){return this.impl.read?.(e,t,s,i,r)}write(e,t,s,i,r){return this.impl.write?.(e,t,s,i,r)}_validateCopy(e,t){return!0}copy(e,t={}){return this._validateCopy(e,t)?this.impl.copy?.(e,t)??!0:!1}getView(e=0,t=1,s=0,i=1){return new Kt(this,e,t,s,i)}};var Ml=class{white;pink;constructor(e){let t=(s,i)=>V.createDataTexture2D(e,`built-in-texture-${s}`,1,1,q,[new Uint8Array(i)]);this.white=t("white",[255,255,255,255]),this.pink=t("pink",[255,128,255,255])}destroy(){this.white.destroy(),this.pink.destroy()}};var So=class{static createStorageView(e,t,s=0,i){let r=e.storage,a=ArrayBuffer.isView(r),o=a?r.buffer:r,l=(a?r.byteOffset:0)+s,c=t.BYTES_PER_ELEMENT;return new t(o,l,i??Math.floor((e.numBytes-s)/c))}};var h0=0,xs=class{constructor(e,t,s,i=0,r,a){this.device=e,this.format=t,this.numIndices=s,this.usage=i,this.id=h0++,this.impl=e.createIndexBufferImpl(this,a);let o=xp[t];this.bytesPerIndex=o,this.numBytes=this.numIndices*o,r?this.setData(r):this.storage=new ArrayBuffer(this.numBytes),this.adjustVramSizeTracking(e._vram,this.numBytes),this.device.buffers.add(this)}destroy(){let e=this.device;e.buffers.delete(this),this.device.indexBuffer===this&&(this.device.indexBuffer=null),this.impl.initialized&&(this.impl.destroy(e),this.adjustVramSizeTracking(e._vram,-this.storage.byteLength))}adjustVramSizeTracking(e,t){e.ib+=t}loseContext(){this.impl.loseContext()}restoreContext(){this.unlock()}getFormat(){return this.format}getNumIndices(){return this.numIndices}lock(){return this.storage}unlock(e,t){if(e!==void 0||t!==void 0){e??(e=0),t??(t=this.numBytes-e);let s=e===0&&t===this.numBytes;if(!(Number.isInteger(e)&&e>=0&&e%4===0&&Number.isInteger(t)&&t>=0&&(s||t%4===0)&&e+t<=this.numBytes)||t===0)return}this.impl.unlock(this,e,t)}setData(e){return e.byteLength!==this.numBytes?!1:(this.storage=e,this.unlock(),!0)}writeData(e,t){let s=So.createStorageView(this,_o[this.format]);if(e.length>t)if(ArrayBuffer.isView(e))e=e.subarray(0,t),s.set(e);else for(let i=0;i<t;i++)s[i]=e[i];else s.set(e);this.unlock()}readData(e){let t=So.createStorageView(this,_o[this.format]),s=this.numIndices;if(ArrayBuffer.isView(e))e.set(e.length>=s?t:t.subarray(0,e.length));else{e.length=0;for(let i=0;i<s;i++)e[i]=t[i]}return s}};var ca=class{globalId=0;revision=0;equals(e){return this.globalId===e.globalId&&this.revision===e.revision}copy(e){this.globalId=e.globalId,this.revision=e.revision}reset(){this.globalId=0,this.revision=0}};var Mp=0,bl=class{constructor(){Mp++,this.version=new ca,this.version.globalId=Mp}increment(){this.version.revision++}};var Fl=class{constructor(e){this.name=e,this.value=null,this.versionObject=new bl}toJSON(e){}setValue(e){this.value=e,this.versionObject.increment()}getValue(){return this.value}};var Ol=class{constructor(e){this.name=e,this.variables=new Map}resolve(e){return this.variables.has(e)||this.variables.set(e,new Fl(e)),this.variables.get(e)}removeValue(e){for(let t of this.variables.values())t.value===e&&(t.value=null)}};var f0=0,Zt=class{usage=0;constructor(e,t,s,i){this.usage=i?.usage??0,this.device=e,this.format=t,this.numVertices=s,this.id=f0++,this.impl=e.createVertexBufferImpl(this,t,i),this.numBytes=t.verticesByteSize?t.verticesByteSize:t.size*s,this.adjustVramSizeTracking(e._vram,this.numBytes);let r=i?.data;r?this.setData(r):this.storage=new ArrayBuffer(this.numBytes),this.device.buffers.add(this)}destroy(){let e=this.device;e.buffers.delete(this),this.impl.initialized&&(this.impl.destroy(e),this.adjustVramSizeTracking(e._vram,-this.storage.byteLength))}adjustVramSizeTracking(e,t){e.vb+=t}loseContext(){this.impl.loseContext()}restoreContext(){this.unlock()}getFormat(){return this.format}getUsage(){return this.usage}getNumVertices(){return this.numVertices}lock(){return this.storage}unlock(e,t){if(e!==void 0||t!==void 0){e??(e=0),t??(t=this.numBytes-e);let s=e===0&&t===this.numBytes;if(!(Number.isInteger(e)&&e>=0&&e%4===0&&Number.isInteger(t)&&t>=0&&(s||t%4===0)&&e+t<=this.numBytes)||t===0)return}this.impl.unlock(this,e,t)}setData(e){return e.byteLength!==this.numBytes?!1:(this.storage=e,this.unlock(),!0)}};function Me(n){if(n==null)return 0;let e=0;for(let t=0,s=n.length;t<s;t++)e=(e<<5)-e+n.charCodeAt(t),e|=0;return e}function Nl(n){let t=2166136261;for(let s=0;s<n.length;s++)t^=n[s],t=Math.imul(t,16777619);return t>>>0}var de=class{_cache=new Map;get(e,t){return this._cache.has(e)||(this._cache.set(e,t()),e.on("destroy",()=>{this.remove(e)}),e.on("devicelost",()=>{this._cache.get(e)?.loseContext?.(e)})),this._cache.get(e)}remove(e){this._cache.get(e)?.destroy?.(e),this._cache.delete(e)}};var d0=new nt,u0=[2,4,8,12,16],m0=new de,Li=class n{constructor(e,t,s){this.device=e,this._elements=[],this._uvMask=0,this.hasColor=!1,this.hasTangents=!1,this.verticesByteSize=0,this.vertexCount=s,this.interleaved=s===void 0,this.instancing=!1,this.size=t.reduce((a,o)=>a+Math.ceil(o.components*Pl[o.type]/4)*4,0);let i=0,r;for(let a=0,o=t.length;a<o;a++){let l=t[a];r=l.components*Pl[l.type],s&&(i=R.roundUp(i,r));let c=l.asInt??!1,h=c?!1:l.normalize??!1,f={name:l.semantic,offset:s?i:l.hasOwnProperty("offset")?l.offset:i,stride:s?r:l.hasOwnProperty("stride")?l.stride:this.size,dataType:l.type,numComponents:l.components,normalize:h,size:r,asInt:c};if(this._elements.push(f),s?i+=r*s:i+=Math.ceil(r/4)*4,l.semantic.startsWith(qr)){let d=parseInt(l.semantic.substring(qr.length),10);this._uvMask=ee.set(this._uvMask,1,d)}else l.semantic===Qe?this.hasColor=!0:l.semantic===hs&&(this.hasTangents=!0)}s&&(this.verticesByteSize=i),this._evaluateHash()}get elements(){return this._elements}get uvMask(){return this._uvMask}hasUv(e){return ee.any(this._uvMask,e)}static getDefaultInstancingFormat(e){return m0.get(e,()=>new n(e,[{semantic:fr,components:4,type:fe},{semantic:dr,components:4,type:fe},{semantic:ur,components:4,type:fe},{semantic:fs,components:4,type:fe}]))}static get defaultInstancingFormat(){return null}static isElementValid(e,t){let s=t.components*Pl[t.type];return!(e.isWebGPU&&!u0.includes(s))}update(){this._evaluateHash()}_evaluateHash(){let e=[],t=[],s=this._elements.length;for(let r=0;r<s;r++){let{name:a,dataType:o,numComponents:l,normalize:c,offset:h,stride:f,size:d,asInt:u}=this._elements[r],m=a+o+l+c+u;e.push(m);let p=m+h+f+d;t.push(p)}e.sort();let i=e.join();this.batchingHash=Me(i),this.shaderProcessingHashString=i,this.renderingHashString=t.join("_"),this.renderingHash=d0.get(this.renderingHashString)}};var p0=new nt,vs=class n{_func;_ref;_fail;_zfail;_zpass;_readMask;_writeMask;_dirty=!0;_key;set func(e){this._func=e,this._dirty=!0}get func(){return this._func}set ref(e){this._ref=e}get ref(){return this._ref}set fail(e){this._fail=e,this._dirty=!0}get fail(){return this._fail}set zfail(e){this._zfail=e,this._dirty=!0}get zfail(){return this._zfail}set zpass(e){this._zpass=e,this._dirty=!0}get zpass(){return this._zpass}set readMask(e){this._readMask=e,this._dirty=!0}get readMask(){return this._readMask}set writeMask(e){this._writeMask=e,this._dirty=!0}get writeMask(){return this._writeMask}constructor(e={}){this._func=e.func??7,this._ref=e.ref??0,this._readMask=e.readMask??255,this._writeMask=e.writeMask??255,this._fail=e.fail??mi,this._zfail=e.zfail??mi,this._zpass=e.zpass??mi,this._evalKey()}_evalKey(){let{_func:e,_fail:t,_zfail:s,_zpass:i,_readMask:r,_writeMask:a}=this,o=`${e},${t},${s},${i},${r},${a}`;this._key=p0.get(o),this._dirty=!1}get key(){return this._dirty&&this._evalKey(),this._key}copy(e){return this._func=e._func,this._ref=e._ref,this._readMask=e._readMask,this._writeMask=e._writeMask,this._fail=e._fail,this._zfail=e._zfail,this._zpass=e._zpass,this._dirty=e._dirty,this._key=e._key,this}clone(){return new this.constructor().copy(this)}static DEFAULT=Object.freeze(new n)};var _0=0,Bl=class{id=_0++;constructor(e,t,s=0,i=!0){this.device=e,this.byteSize=t,this.bufferUsage=s;let r=i?128|s:s;this.impl=e.createBufferImpl(r),this.impl.allocate(e,t),e.buffers.add(this),this.adjustVramSizeTracking(e._vram,this.byteSize)}destroy(){let e=this.device;e.buffers.delete(this),this.impl.destroy(e),this.adjustVramSizeTracking(e._vram,-this.byteSize)}loseContext(){this.impl.loseContext()}restoreContext(){this.impl.allocate(this.device,this.byteSize)}adjustVramSizeTracking(e,t){e.sb+=t}read(e=0,t=this.byteSize,s=null,i=!1){return this.impl.read(this.device,e,t,s,i)}write(e=0,t,s=0,i){this.impl.write(this.device,e,t,s,i)}clear(e=0,t=this.byteSize){this.impl.clear(this.device,e,t)}copy(e,t=0,s=0,i=e.byteSize-t){this.device.getCommandEncoder().copyBufferToBuffer(e.impl.buffer,t,this.impl.buffer,s,i)}};var Ud=class{gpuBuffer;stagingBuffer;offset;size},Ul=class{storageBuffer;storageOffset;gpuBuffer;offset},kl=class{bufferSize;gpuBuffers=[];stagingBuffers=[];usedBuffers=[];activeBuffer=null;constructor(e,t,s){this.device=e,this.bufferSize=t,this.bufferAlignment=s}get bufferCount(){return(this.gpuBuffers?.length??0)+(this.usedBuffers?.length??0)+(this.activeBuffer?1:0)}destroy(){this.gpuBuffers.forEach(e=>{e.destroy(this.device)}),this.gpuBuffers=null,this.stagingBuffers.forEach(e=>{e.destroy(this.device)}),this.stagingBuffers=null,this.usedBuffers=null,this.activeBuffer=null}alloc(e,t){if(this.activeBuffer){let r=R.roundUp(this.activeBuffer.size,this.bufferAlignment);this.bufferSize-r<t&&this.scheduleSubmit()}if(!this.activeBuffer){let r=this.gpuBuffers.pop();r||(r=this.createBuffer(this.device,this.bufferSize,!1));let a=this.stagingBuffers.pop();a||(a=this.createBuffer(this.device,this.bufferSize,!0)),this.activeBuffer=new Ud,this.activeBuffer.stagingBuffer=a,this.activeBuffer.gpuBuffer=r,this.activeBuffer.offset=0,this.activeBuffer.size=0}let s=this.activeBuffer,i=R.roundUp(s.size,this.bufferAlignment);e.gpuBuffer=s.gpuBuffer,e.offset=i,e.storageBuffer=s.stagingBuffer,e.storageOffset=i/4,s.size=i+t}scheduleSubmit(){this.activeBuffer&&(this.usedBuffers.push(this.activeBuffer),this.activeBuffer=null)}submit(){this.scheduleSubmit()}};var he=[];he[w]=function(n,e,t){let s=n.storageFloat32;s[t]=e};he[Ye]=(n,e,t)=>{let s=n.storageFloat32;s[t]=e[0],s[t+1]=e[1]};he[Q]=(n,e,t)=>{let s=n.storageFloat32;s[t]=e[0],s[t+1]=e[1],s[t+2]=e[2]};he[Re]=(n,e,t)=>{let s=n.storageFloat32;s[t]=e[0],s[t+1]=e[1],s[t+2]=e[2],s[t+3]=e[3]};he[Je]=function(n,e,t){let s=n.storageInt32;s[t]=e};he[qt]=function(n,e,t){let s=n.storageInt32;s[t]=e[0],s[t+1]=e[1]};he[ot]=function(n,e,t){let s=n.storageInt32;s[t]=e[0],s[t+1]=e[1],s[t+2]=e[2]};he[jt]=function(n,e,t){let s=n.storageInt32;s[t]=e[0],s[t+1]=e[1],s[t+2]=e[2],s[t+3]=e[3]};he[mr]=(n,e,t)=>{let s=n.storageFloat32;s[t]=e[0],s[t+1]=e[1],s[t+4]=e[2],s[t+5]=e[3],s[t+8]=e[4],s[t+9]=e[5]};he[ds]=(n,e,t)=>{let s=n.storageFloat32;s[t]=e[0],s[t+1]=e[1],s[t+2]=e[2],s[t+4]=e[3],s[t+5]=e[4],s[t+6]=e[5],s[t+8]=e[6],s[t+9]=e[7],s[t+10]=e[8]};he[Si]=function(n,e,t,s){let i=n.storageFloat32;for(let r=0;r<s;r++)i[t+r*4]=e[r]};he[Ti]=(n,e,t,s)=>{let i=n.storageFloat32;for(let r=0;r<s;r++)i[t+r*4]=e[r*2],i[t+r*4+1]=e[r*2+1]};he[Ei]=(n,e,t,s)=>{let i=n.storageFloat32;for(let r=0;r<s;r++)i[t+r*4]=e[r*3],i[t+r*4+1]=e[r*3+1],i[t+r*4+2]=e[r*3+2]};he[Lt]=(n,e,t,s)=>{let i=n.storageUint32;i[t]=e};he[us]=(n,e,t,s)=>{let i=n.storageUint32;i[t]=e[0],i[t+1]=e[1]};he[ms]=(n,e,t,s)=>{let i=n.storageUint32;i[t]=e[0],i[t+1]=e[1],i[t+2]=e[2]};he[ps]=(n,e,t,s)=>{let i=n.storageUint32;i[t]=e[0],i[t+1]=e[1],i[t+2]=e[2],i[t+3]=e[3]};he[_s]=function(n,e,t,s){let i=n.storageInt32;for(let r=0;r<s;r++)i[t+r*4]=e[r]};he[vi]=he[_s];he[xi]=function(n,e,t,s){let i=n.storageUint32;for(let r=0;r<s;r++)i[t+r*4]=e[r]};he[gs]=(n,e,t,s)=>{let i=n.storageInt32;for(let r=0;r<s;r++)i[t+r*4]=e[r*2],i[t+r*4+1]=e[r*2+1]};he[Ai]=he[gs];he[Ci]=(n,e,t,s)=>{let i=n.storageUint32;for(let r=0;r<s;r++)i[t+r*4]=e[r*2],i[t+r*4+1]=e[r*2+1]};he[Ss]=(n,e,t,s)=>{let i=n.storageInt32;for(let r=0;r<s;r++)i[t+r*4]=e[r*3],i[t+r*4+1]=e[r*3+1],i[t+r*4+2]=e[r*3+2]};he[yi]=he[Ss];he[Ri]=(n,e,t,s)=>{let i=n.storageUint32;for(let r=0;r<s;r++)i[t+r*4]=e[r*3],i[t+r*4+1]=e[r*3+1],i[t+r*4+2]=e[r*3+2]};var gt=class{device;persistent;allocation;storageFloat32;storageInt32;storageUint32;storageOffset=0;constructor(e,t,s=!0){if(this.device=e,this.format=t,this.persistent=s,s){this.impl=e.createUniformBufferImpl(this);let i=new ArrayBuffer(t.byteSize);this.assignStorage(new Int32Array(i)),e._vram.ub+=this.format.byteSize,this.device.buffers.add(this)}else this.allocation=new Ul}destroy(){if(this.persistent){let e=this.device;e.buffers.delete(this),this.impl.destroy(e),e._vram.ub-=this.format.byteSize}}get offset(){return this.persistent?0:this.allocation.offset}assignStorage(e){this.storageInt32=e,this.storageUint32=new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4),this.storageFloat32=new Float32Array(e.buffer,e.byteOffset,e.byteLength/4),this.storageOffset=0}assignDynamicStorage(e,t){this.storageInt32=e.storageInt32,this.storageUint32=e.storageUint32,this.storageFloat32=e.storageFloat32,this.storageOffset=t}loseContext(){this.impl?.loseContext()}restoreContext(){this.impl?.unlock(this)}setUniform(e,t){let s=e.offset+this.storageOffset;if(t!=null){let i=he[e.updateType];i?i(this,t,s,e.count):this.storageFloat32.set(t,s)}}set(e,t){let s=this.format.map.get(e);s&&this.setUniform(s,t)}startUpdate(e){if(!this.persistent){let t=this.allocation;this.device.dynamicBuffers.alloc(t,this.format.byteSize),this.assignDynamicStorage(t.storageBuffer,t.storageOffset),e&&(e.bindGroup=t.gpuBuffer.getBindGroup(this),e.offsets[0]=t.offset)}}endUpdate(){this.persistent?this.impl.unlock(this):(this.allocation.gpuBuffer.upload(),this.storageInt32=null,this.storageUint32=null,this.storageFloat32=null,this.storageOffset=0)}upload(){this.impl.unlock(this)}update(e){this.startUpdate(e);let t=this.format.uniforms;for(let s=0;s<t.length;s++){let i=t[s].scopeId.value;this.setUniform(t[s],i)}this.endUpdate()}};var be=new se,Ks=new ze,Vl=class n extends ne{static EVENT_DEVICELOST="devicelost";static EVENT_DEVICERESTORED="devicerestored";static EVENT_DEVICERESTOREFAILED="devicerestorefailed";canvas;backBuffer=null;backBufferSize=new J;backBufferFormat;backBufferAntialias=!1;isWebGPU=!1;isWebGL2=!1;isNull=!1;isHdr=!1;scope;maxIndirectDrawCount=1024;maxIndirectDispatchCount=256;maxAnisotropy;maxCubeMapSize;maxTextureSize;maxVolumeSize;maxColorAttachments=1;precision;samples;maxSamples=1;supportsStencil;supportsMultiDraw=!0;supportsIndirectDraw=!1;supportsIndirectFirstInstance=!1;supportsMeshInstanceStorage=!1;meshInstanceStorage=null;supportsCompute=!1;shaderLanguage=L;platformChunksGLSL=null;platformChunksWGSL=null;computeChunks=null;features=new Set;featureNames=new Set;supportsStorageTextureRead=!1;supportsSubgroups=!1;supportsSubgroupSizeControl=!1;supportsSubgroupUniformity=!1;supportsSubgroupId=!1;supportsLinearIndexing=!1;supportsPointerCompositeAccess=!1;supportsPacked4x8IntegerDotProduct=!1;supportsTextureAndSamplerLet=!1;supportsUnrestrictedPointerParameters=!1;maxSubgroupSize=0;minSubgroupSize=0;renderTarget=null;shaders=[];_precompilePass=!1;precompileNeedsWarmup=!1;precompileWarmup=!1;textures=new Set;texturesToUpload=new Set;targets=new Set;renderVersion=0;renderPassIndex=0;insideRenderPass=!1;usesMeshBindGroups=!1;supportsReverseZ=!1;supportsClipDistances=!1;supportsTransientAttachments=!1;supportsTextureFormatsTier1=!1;supportsTextureFormatsTier2=!1;supportsPrimitiveIndex=!1;supportsDualSourceBlending=!1;supportsIndependentBlending=!1;supportsShaderF16=!1;supportsAtomicVec2uMinMax=!1;supportsHtmlTextures=!1;textureFloatRenderable;textureHalfFloatRenderable;textureRG11B10Renderable=!1;textureFloatFilterable=!1;textureFloatBlendable=!1;quadVertexBuffer;quadIndexBuffer;builtInTextures;blendState=new se;depthState=new ze;stencilEnabled=!1;stencilFront=new vs;stencilBack=new vs;dynamicBuffers;gpuProfiler;_destroyed=!1;defaultClearOptions={color:[0,0,0,1],depth:1,stencil:0,flags:3};clientRect={width:0,height:0};_shadersDirty=!1;capsDefines=new Map;drawCommandsVersion=0;static EVENT_RESIZE="resizecanvas";constructor(e,t){var s,i,r,a,o,l,c,h,f;super(),this.canvas=e,"setAttribute"in e&&e.setAttribute("data-engine",`PlayCanvas ${vn}`),this.initOptions={...t},(s=this.initOptions).alpha??(s.alpha=!0),(i=this.initOptions).depth??(i.depth=!0),(r=this.initOptions).stencil??(r.stencil=!0),(a=this.initOptions).antialias??(a.antialias=!0),(o=this.initOptions).powerPreference??(o.powerPreference="high-performance"),(l=this.initOptions).displayFormat??(l.displayFormat=Sp),(c=this.initOptions).transientColor??(c.transientColor=!1),(h=this.initOptions).transientDepth??(h.transientDepth=!1),(f=this.initOptions).xrCompatible??(f.xrCompatible=He.browser&&!!navigator.xr),this._maxPixelRatio=He.browser?Math.min(1,window.devicePixelRatio):1,this.buffers=new Set,this._vram={texShadow:0,texAsset:0,texLightmap:0,tex:0,vb:0,ib:0,ub:0,sb:0,get totalUsed(){return this.tex+this.vb+this.ib+this.ub+this.sb},get geom(){return this.vb+this.ib},get buffers(){return this.ub+this.sb}},this._shaderStats={vsCompiled:0,fsCompiled:0,linked:0,materialShaders:0,compileTime:0},this.initializeContextCaches(),this._drawCallsPerFrame=0,this._shaderSwitchesPerFrame=0,this._computeDispatchesPerFrame=0,this._computePassesPerFrame=0,this._primitiveCount=0,this._renderTargetCreationTime=0,this.scope=new Ol("Device"),this.textureBias=this.scope.resolve("textureBias"),this.textureBias.setValue(0),this.updateClientRect()}postInit(){let e=new Li(this,[{semantic:k,components:2,type:fe}]),t=new Float32Array([-1,-1,1,-1,-1,1,1,1]);this.quadVertexBuffer=new Zt(this,e,4,{data:t});let s=new Uint16Array([0,1,2,2,1,3]);this.quadIndexBuffer=new xs(this,1,6,0,s.buffer),this.builtInTextures=new Ml(this)}initCapsDefines(){let{capsDefines:e}=this;e.clear(),this.textureFloatFilterable&&e.set("CAPS_TEXTURE_FLOAT_FILTERABLE",""),this.textureFloatRenderable&&e.set("CAPS_TEXTURE_FLOAT_RENDERABLE",""),this.supportsMultiDraw&&e.set("CAPS_MULTI_DRAW",""),this.supportsDualSourceBlending&&e.set("CAPS_DUAL_SOURCE_BLENDING",""),this.supportsPrimitiveIndex&&e.set("CAPS_PRIMITIVE_INDEX",""),this.supportsShaderF16&&e.set("CAPS_SHADER_F16",""),this.supportsAtomicVec2uMinMax&&e.set("CAPS_ATOMIC_VEC2U_MIN_MAX",""),this.supportsSubgroups&&e.set("CAPS_SUBGROUPS",""),this.supportsSubgroupSizeControl&&e.set("CAPS_SUBGROUP_SIZE_CONTROL",""),this.supportsSubgroupId&&e.set("CAPS_SUBGROUP_ID",""),this.supportsLinearIndexing&&e.set("CAPS_LINEAR_INDEXING",""),this.supportsUnrestrictedPointerParameters&&e.set("CAPS_UNRESTRICTED_POINTER_PARAMETERS",""),this.supportsPointerCompositeAccess&&e.set("CAPS_POINTER_COMPOSITE_ACCESS",""),this.supportsPacked4x8IntegerDotProduct&&e.set("CAPS_PACKED_4X8_INTEGER_DOT_PRODUCT",""),this.supportsTextureAndSamplerLet&&e.set("CAPS_TEXTURE_AND_SAMPLER_LET",""),this.supportsStorageTextureRead&&e.set("CAPS_STORAGE_TEXTURE_READ",""),He.desktop&&e.set("PLATFORM_DESKTOP",""),He.mobile&&e.set("PLATFORM_MOBILE",""),He.android&&e.set("PLATFORM_ANDROID",""),He.ios&&e.set("PLATFORM_IOS","")}getResourceCounts(e){let t=0,s=0,i=this.dynamicBuffers?.bufferCount??0,r=0;for(let a of this.buffers)a instanceof Zt?t++:a instanceof xs?s++:a instanceof gt?i++:a instanceof Bl&&r++;e.set("vertexBuffers",t),e.set("indexBuffers",s),e.set("uniformBuffers",i),e.set("storageBuffers",r),e.set("textures",this.textures.size),e.set("renderTargets",this.targets.size),e.set("shaders",this.shaders.length)}destroy(){this.fire("destroy"),this.quadVertexBuffer?.destroy(),this.quadVertexBuffer=null,this.quadIndexBuffer?.destroy(),this.quadIndexBuffer=null,this.builtInTextures?.destroy(),this.builtInTextures=null,this.dynamicBuffers?.destroy(),this.dynamicBuffers=null,this.gpuProfiler?.destroy(),this.gpuProfiler=null,this.meshInstanceStorage?.destroy(),this.meshInstanceStorage=null,this._destroyed=!0}onDestroyShader(e){this.fire("destroy:shader",e);let t=this.shaders.indexOf(e);t!==-1&&this.shaders.splice(t,1)}onTextureDestroyed(e){this.textures.delete(e),this.texturesToUpload.delete(e),this.scope.removeValue(e)}postDestroy(){this.scope=null,this.canvas=null}loseContext(){this.contextLost=!0,this.backBufferSize.set(-1,-1);for(let e of this.textures)e.loseContext();for(let e of this.buffers)e.loseContext();for(let e of this.targets)e.loseContext();this.gpuProfiler?.loseContext()}restoreContext(){this.contextLost=!1,this.initializeRenderState(),this.initializeContextCaches();for(let e of this.buffers)e.restoreContext();this.gpuProfiler?.restoreContext?.()}isContextLost(){return!!this.contextLost||this._destroyed}debugLoseContext(e=100){}toJSON(e){}initializeContextCaches(){this.vertexBuffers=[],this.shader=null,this.shaderValid=void 0,this.shaderAsyncCompile=!1,this.renderTarget=null}initializeRenderState(){this.blendState=new se,this.depthState=new ze,this.cullMode=1,this.frontFace=0,this.alphaToCoverage=!1,this.vx=this.vy=this.vw=this.vh=0,this.sx=this.sy=this.sw=this.sh=0,this.blendColor=new D(0,0,0,0)}get boneLimit(){return 1024}get webgl2(){return this.isWebGL2}get textureFloatHighPrecision(){return!0}get extBlendMinmax(){return!0}get extTextureHalfFloat(){return!0}get extTextureLod(){return!0}get textureHalfFloatFilterable(){return!0}get supportsMrt(){return!0}get supportsVolumeTextures(){return!0}get supportsInstancing(){return!0}get textureHalfFloatUpdatable(){return!0}get extTextureFloat(){return!0}get extStandardDerivatives(){return!0}setBlendFunction(e,t){let s=this.blendState;be.copy(s),be.setColorBlend(s.colorOp,e,t),be.setAlphaBlend(s.alphaOp,e,t),this.setBlendState(be)}setBlendFunctionSeparate(e,t,s,i){let r=this.blendState;be.copy(r),be.setColorBlend(r.colorOp,e,t),be.setAlphaBlend(r.alphaOp,s,i),this.setBlendState(be)}setBlendEquation(e){let t=this.blendState;be.copy(t),be.setColorBlend(e,t.colorSrcFactor,t.colorDstFactor),be.setAlphaBlend(e,t.alphaSrcFactor,t.alphaDstFactor),this.setBlendState(be)}setBlendEquationSeparate(e,t){let s=this.blendState;be.copy(s),be.setColorBlend(e,s.colorSrcFactor,s.colorDstFactor),be.setAlphaBlend(t,s.alphaSrcFactor,s.alphaDstFactor),this.setBlendState(be)}setColorWrite(e,t,s,i){let r=this.blendState;be.copy(r),be.setColorWrite(e,t,s,i),this.setBlendState(be)}getBlending(){return this.blendState.blend}setBlending(e){be.copy(this.blendState),be.blend=e,this.setBlendState(be)}setDepthWrite(e){Ks.copy(this.depthState),Ks.write=e,this.setDepthState(Ks)}setDepthFunc(e){Ks.copy(this.depthState),Ks.func=e,this.setDepthState(Ks)}setDepthTest(e){Ks.copy(this.depthState),Ks.test=e,this.setDepthState(Ks)}getCullMode(){return this.cullMode}setStencilState(e,t){}generateMipmaps(e){}setBlendState(e){}setBlendColor(e,t,s,i){}setDepthState(e){}setReverseZ(e){}setCullMode(e){}setFrontFace(e){}setDrawStates(e=se.NOBLEND,t=ze.NODEPTH,s=0,i=0,r,a){this.setBlendState(e),this.setDepthState(t),this.setCullMode(s),this.setFrontFace(i),this.setStencilState(r,a)}setRenderTarget(e){this.renderTarget=e}setVertexBuffer(e){e&&this.vertexBuffers.push(e)}clearVertexBuffer(){let e=this.vertexBuffers;for(;e.length>0;)e.pop()}startPrecompilePass(e){}endPrecompilePass(){}precompileFrameEnd(){this.drawCommandsVersion++}getPrecompilePendingCount(){return 0}getIndirectDrawSlot(e=1){return 0}get indirectDrawBuffer(){return null}getIndirectDispatchSlot(e=1){return 0}get indirectDispatchBuffer(){return null}getRenderTarget(){return this.renderTarget}initRenderTarget(e){if(e.initialized)return;let t=N();this.fire("fbo:create",{timestamp:t,target:this}),e.init(),this.targets.add(e),this._renderTargetCreationTime+=N()-t}draw(e,t,s,i,r=!0,a=!0,o=0){}_isBrowserInterface(e){return this._isImageBrowserInterface(e)||this._isImageCanvasInterface(e)||this._isImageVideoInterface(e)||this._isHTMLElementInterface(e)}_isImageBrowserInterface(e){return typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement}_isImageCanvasInterface(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement}_isImageVideoInterface(e){return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement}_isHTMLElementInterface(e){return typeof HTMLElement<"u"&&e instanceof HTMLElement&&!(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement)&&!(typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement)&&!(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)}resizeCanvas(e,t){let s=Math.min(this._maxPixelRatio,He.browser?window.devicePixelRatio:1),i=Math.floor(e*s),r=Math.floor(t*s);i===0||r===0||(i!==this.canvas.width||r!==this.canvas.height)&&this.setResolution(i,r)}setResolution(e,t){this.canvas.width=e,this.canvas.height=t,this.fire(n.EVENT_RESIZE,e,t)}update(){this.updateClientRect()}updateClientRect(){if(typeof this.canvas.getBoundingClientRect=="function"){let e=this.canvas.getBoundingClientRect();this.clientRect.width=e.width,this.clientRect.height=e.height}else this.clientRect.width=this.canvas.width??0,this.clientRect.height=this.canvas.height??0}get width(){return this.canvas.width}get height(){return this.canvas.height}set fullscreen(e){}get fullscreen(){return!1}set maxPixelRatio(e){this._maxPixelRatio=e}get maxPixelRatio(){return this._maxPixelRatio}get deviceType(){return this._deviceType}startRenderPass(e){}endRenderPass(e){}startComputePass(e){}endComputePass(){}frameStart(){this.renderPassIndex=0,this.renderVersion++}frameEnd(){this.drawCommandsVersion++}computeDispatch(e,t="Unnamed"){}getRenderableHdrFormat(e=[Gs,Le,Ie],t=!0,s=1,i=!1){for(let r=0;r<e.length;r++){let a=e[r];switch(a){case Gs:{if(this.textureRG11B10Renderable)return a;break}case ns:case Wr:case Le:if(this.textureHalfFloatRenderable)return a;break;case ye:case ui:case Ie:if(this.isWebGPU&&s>1)continue;if(this.textureFloatRenderable&&(!t||this.textureFloatFilterable)&&(!i||this.textureFloatBlendable))return a;break}}}validateAttributes(e,t){}};var g0=0,Z=class{name;_device;_colorBuffer;_colorBuffers;_depthBuffer;_resolveBuffers=null;_depthResolveBuffer=null;_depth;_stencil;_samples;_transientColor;_transientDepth;autoResolve;_depthResolveMode="min";_layer;_mipLevel;_mipmaps;_width;_height;_flipY;_origin;constructor(e={}){this.id=g0++;let t=e.colorBuffer?.device??e.colorBuffers?.[0].device??e.depthBuffer?.device??e.graphicsDevice;this._device=t;let{maxSamples:s}=this._device,i=e.colorBuffers??(e.colorBuffer?[e.colorBuffer]:void 0),r=i?.find(f=>f?.samples>1),a=(e.depthBuffer?.samples??1)>1?e.depthBuffer:void 0,o=r??a,l=!!o;if(l?this._samples=o.samples:(this._samples=Math.min(e.samples??1,s),t.isWebGPU&&(this._samples=this._samples>1?s:1),this._samples>1&&i?.some(f=>f?.volume)&&(this._samples=1)),this._colorBuffer=e.colorBuffer,e.colorBuffer&&(this._colorBuffers=[e.colorBuffer]),this._depthBuffer=e.depthBuffer,this._layer=e.slice??e.layer??e.face??0,this._depthBuffer){let f=this._depthBuffer._format;f===pt||f===Hs?(this._depth=!0,this._stencil=!1):f===sr?(this._depth=!0,this._stencil=!0):f===ye&&this._depthBuffer.device.isWebGPU&&this._samples>1?(this._depth=!0,this._stencil=!1):(this._depth=!1,this._stencil=!1)}else this._depth=e.depth??!0,this._stencil=e.stencil??!1;e.colorBuffers&&(this._colorBuffers||(this._colorBuffers=[...e.colorBuffers],this._colorBuffer=e.colorBuffers[0]));let c=e.resolveBuffers??(e.resolveBuffer!==void 0?[e.resolveBuffer]:void 0);c&&l&&(this._resolveBuffers=[...c]),e.depthResolveBuffer&&a&&(this._depthResolveBuffer=e.depthResolveBuffer),this.autoResolve=e.autoResolve??!0,this.name=e.name,this.name||(this.name=this._colorBuffer?.name),this.name||(this.name=this._depthBuffer?.name),this.name||(this.name="Untitled"),this.depthResolveMode=e.depthResolveMode??"min";let h=!!this._device.supportsTransientAttachments;this._transientColor=(e.transientColor??!1)&&h&&this._samples>1&&!l,e.transientColor,this._transientDepth=(e.transientDepth??!1)&&h&&!this._depthBuffer,(e.transientDepth??!1)&&this._depthBuffer,e.origin==="top"?(this._flipY=!t.isWebGPU,this._origin="top"):e.origin===Dt?(this._flipY=t.isWebGPU,this._origin=Dt):e.origin===so?(this._flipY=!1,this._origin=so):(e.flipY,this._flipY=e.flipY??!1,this._origin=this._flipY?t.isWebGPU?Dt:"top":so),this._mipLevel=e.mipLevel??0,this._mipLevel>0&&l&&(this._mipLevel=0),this._mipLevel>0&&this._depth&&(this._mipLevel=0),this._mipmaps=e.mipLevel===void 0,this.evaluateDimensions(),this.validateMrt(),this.validateLayer(),this.impl=t.createRenderTargetImpl(this)}destroy(){let e=this._device;e&&(e.targets.delete(this),e.renderTarget===this&&e.setRenderTarget(null),this.destroyFrameBuffers())}destroyFrameBuffers(){let e=this._device;e&&this.impl.destroy(e)}destroyTextureBuffers(){this._depthBuffer?.destroy(),this._depthBuffer=null,this._colorBuffers?.forEach(e=>{e.destroy()}),this._colorBuffers=null,this._colorBuffer=null,this._resolveBuffers?.forEach(e=>{e?.destroy()}),this._resolveBuffers=null,this._depthResolveBuffer?.destroy(),this._depthResolveBuffer=null}resize(e,t){if(!(this.mipLevel>0)&&(this._depthBuffer?.resize(e,t),this._colorBuffers?.forEach(s=>{s.resize(e,t)}),this._resolveBuffers?.forEach(s=>{s?.resize(e,t)}),this._depthResolveBuffer?.resize(e,t),this._width!==e||this._height!==t)){this.destroyFrameBuffers();let s=this._device;s.renderTarget===this&&s.setRenderTarget(null),this.evaluateDimensions(),this.validateMrt(),this.impl=s.createRenderTargetImpl(this)}}validateMrt(){}validateLayer(){}getLayer(e){return e?.cubemap||e?.array||e?.volume?this._layer:0}evaluateDimensions(){let e=this._colorBuffer??this._depthBuffer;e&&(this._width=e.width,this._height=e.height,this._mipLevel>0&&(this._width=$e.calcLevelDimension(this._width,this._mipLevel),this._height=$e.calcLevelDimension(this._height,this._mipLevel)))}init(){this.impl.init(this._device,this)}get initialized(){return this.impl.initialized}get device(){return this._device}loseContext(){this.impl.loseContext()}resolve(e=!0,t=!!this._depthBuffer){this._device&&this._samples>1&&this.impl.resolve(this._device,this,e,t)}copy(e,t,s){if(!this._device)if(e._device)this._device=e._device;else return!1;return this._device.copyRenderTarget(e,this,t,s)}set flipY(e){this._flipY=e,this._origin=e?this._device.isWebGPU?Dt:"top":so}get flipY(){return this._flipY}get origin(){return this._origin}get samples(){return this._samples}set depthResolveMode(e){this._depthResolveMode=e}get depthResolveMode(){return this._depthResolveMode}get transientColor(){return this._transientColor}get transientDepth(){return this._transientDepth}get depth(){return this._depth}get stencil(){return this._stencil}get colorBuffer(){return this._colorBuffer}get colorBufferCount(){return this._colorBuffers?.length??0}getColorBuffer(e){return this._colorBuffers?.[e]}get resolveBuffer(){return this._resolveBuffers?.[0]??null}getResolveBuffer(e=0){return this._resolveBuffers?.[e]??null}get depthBuffer(){return this._depthBuffer}get depthResolveBuffer(){return this._depthResolveBuffer}get face(){return this._layer}get layer(){return this._layer}get slice(){return this._layer}get mipLevel(){return this._mipLevel}get mipmaps(){return this._mipmaps}get width(){return this._width??this._device.width}get height(){return this._height??this._device.height}set _glFrameBuffer(e){}get _glFrameBuffer(){return this.impl._glFrameBuffer}isColorBufferSrgb(e=0){if(this.device.backBuffer===this)return Xr(this.device.backBufferFormat);let t=this.getColorBuffer(e);return t?Xr(t.format):!1}};var Fp=`
vec2 getGrabScreenPos(vec4 clipPos) {
	vec2 uv = (clipPos.xy / clipPos.w) * 0.5 + 0.5;
	#ifdef WEBGPU
		uv.y = 1.0 - uv.y;
	#endif
	return uv;
}
vec2 getImageEffectUV(vec2 uv) {
	#ifdef WEBGPU
		uv.y = 1.0 - uv.y;
	#endif
	return uv;
}
`;var da=class{_refCount=0;incRefCount(){this._refCount++}decRefCount(){this._refCount--}get refCount(){return this._refCount}};var kd=class extends da{object;constructor(e){super(),this.object=e,this.incRefCount()}},Hl=class{cache=new Map;destroy(){this.cache.forEach(e=>{e.object?.destroy()}),this.cache.clear()}clear(){this.cache.clear()}get(e){let t=this.cache.get(e);return t?(t.incRefCount(),t.object):null}set(e,t){this.cache.set(e,new kd(t))}release(e){let t=this.cache.get(e);t&&(t.decRefCount(),t.refCount===0&&(this.cache.delete(e),t.object?.destroy()))}};var Vd=class extends Hl{loseContext(e){this.clear()}},S0=new de,zl=n=>S0.get(n,()=>new Vd);var Fe=class{_name;device;_enabled=!0;_skipStart=!1;_skipEnd=!1;executeEnabled=!0;perView=!0;internalBeforePasses=[];beforePasses=[];afterPasses=[];onBefore=null;onAfter=null;constructor(e){this.device=e}set name(e){this._name=e}get name(){return this._name||(this._name=this.constructor.name),this._name}set enabled(e){this._enabled!==e&&(this._enabled=e,e?this.onEnable():this.onDisable())}get enabled(){return this._enabled}onEnable(){}onDisable(){}frameUpdate(){}before(){}execute(){}after(){}precompile(){}destroy(){this.onBefore=null,this.onAfter=null}render(){this.enabled&&(this.before(),this.onBefore?.(this),this.executeEnabled&&this.execute(),this.after(),this.onAfter?.(this),this.device.renderPassIndex++)}};var Gd=class{clearValue=new D(0,0,0,1);clearValueLinear=new D(0,0,0,1);clear=!1;store=!1;resolve=!0;genMipmaps=!1;reset(){this.clearValue.set(0,0,0,1),this.clearValueLinear.set(0,0,0,1),this.clear=!1,this.store=!1,this.resolve=!0,this.genMipmaps=!1}},Hd=class{clearDepthValue=1;clearStencilValue=0;clearDepth=!1;clearStencil=!1;storeDepth=!1;resolveDepth=!1;storeStencil=!1;reset(){this.clearDepthValue=1,this.clearStencilValue=0,this.clearDepth=!1,this.clearStencil=!1,this.storeDepth=!1,this.resolveDepth=!1,this.storeStencil=!1}},et=class extends Fe{renderTarget;_options;samples=0;colorArrayOps=[];get colorOps(){return this.colorArrayOps[0]}depthStencilOps;fullSizeClearRect=!0;reverseZ=!1;set resizeSource(e){e===void 0?this._options=void 0:this._options?this._options.resizeSource=e:this._options={resizeSource:e,scaleX:1,scaleY:1}}get resizeSource(){return this._options?this._options.resizeSource:void 0}set scaleX(e){this._options&&(this._options.scaleX=e)}get scaleX(){return this._options?.scaleX??1}set scaleY(e){this._options&&(this._options.scaleY=e)}get scaleY(){return this._options?.scaleY??1}set options(e){this._options=e?{resizeSource:e.resizeSource??null,scaleX:e.scaleX??1,scaleY:e.scaleY??1}:void 0}get options(){return this._options}init(e=null,t){this.options=t,this.renderTarget=e,this.samples=Math.max(this.renderTarget?this.renderTarget.samples:this.device.samples,1),this.allocateAttachments(),this.postInit()}allocateAttachments(){let e=this.renderTarget,t=this.depthStencilOps??new Hd;t.reset(),this.depthStencilOps=t,e?.depthBuffer&&(t.storeDepth=!0,e.depthResolveBuffer&&(t.resolveDepth=!0));let s=e?e._colorBuffers?.length??0:1,i=this.colorArrayOps;i.length=s;for(let r=0;r<s;r++){let a=i[r]??new Gd;a.reset(),i[r]=a;let o=e?._colorBuffers?.[r];if(this.samples===1)a.store=!0,a.resolve=!1;else if(o?.samples>1){let l=!!e.getResolveBuffer(r);a.resolve=l,a.store=!l}if(e?.mipmaps&&o?.mipmaps){let l=ls(o._format);a.genMipmaps=!l}}}postInit(){}frameUpdate(){let e=this._options;if(e&&this.renderTarget){let t=e.resizeSource??this.device.backBuffer,s=Math.floor(t.width*e.scaleX),i=Math.floor(t.height*e.scaleY);this.renderTarget.resize(s,i)}}setClearColor(e,t){let s=this.colorArrayOps.length,i=t??0,r=t===void 0?s:t+1;for(let a=i;a<r;a++){let o=this.colorArrayOps[a];o&&(e&&(o.clearValue.copy(e),o.clearValueLinear.linear(e)),o.clear=!!e)}}setClearDepth(e){let t=this.depthStencilOps;t&&(e!==void 0&&(t.clearDepthValue=e),t.clearDepth=e!==void 0)}setClearStencil(e){let t=this.depthStencilOps;t&&(e!==void 0&&(t.clearStencilValue=e),t.clearStencil=e!==void 0)}setStoreColor(e,t){let s=this.colorArrayOps.length,i=t??0,r=t===void 0?s:t+1;for(let a=i;a<r;a++){let o=this.colorArrayOps[a];o&&(o.store=e)}}setStoreDepth(e){this.depthStencilOps&&(this.depthStencilOps.storeDepth=e)}setStoreStencil(e){this.depthStencilOps&&(this.depthStencilOps.storeStencil=e)}setGenerateMipmaps(e,t){let s=this.colorArrayOps.length,i=this.renderTarget,r=t??0,a=t===void 0?s:t+1;for(let o=r;o<a;o++){let l=this.colorArrayOps[o];if(l){let c=i?.getColorBuffer(o),h=!!(i?.mipmaps&&c?.mipmaps&&!ls(c.format));l.genMipmaps=e&&h}}}precompileExecute(){let e=this.device;e.startPrecompilePass(this.renderTarget),this.execute(),e.endPrecompilePass()}render(){if(this.enabled){let e=this.device,t=this.renderTarget!==void 0;this.before(),this.onBefore?.(this),this.executeEnabled&&(t&&(this._skipStart||e.startRenderPass(this),e.setReverseZ(this.reverseZ)),this.execute(),t&&!this._skipEnd&&e.endRenderPass(this)),this.after(),this.onAfter?.(this),e.renderPassIndex++}}};var Ue=[];Ue[w]=1;Ue[Ye]=2;Ue[Q]=3;Ue[Re]=4;Ue[Je]=1;Ue[qt]=2;Ue[ot]=3;Ue[jt]=4;Ue[Ws]=1;Ue[pi]=2;Ue[_i]=3;Ue[gi]=4;Ue[mr]=8;Ue[ds]=12;Ue[Be]=16;Ue[Lt]=1;Ue[us]=2;Ue[ms]=3;Ue[ps]=4;var G=class{name;type;byteSize;offset;scopeId;count;numComponents;get isArrayType(){return this.count>0}constructor(e,t,s=0){if(this.shortName=e,this.name=s?`${e}[0]`:e,this.type=t,this.numComponents=Ue[t],this.updateType=t,s>0)switch(t){case w:this.updateType=Si;break;case Je:this.updateType=_s;break;case Lt:this.updateType=xi;break;case Ws:this.updateType=vi;break;case Ye:this.updateType=Ti;break;case qt:this.updateType=gs;break;case us:this.updateType=Ci;break;case pi:this.updateType=Ai;break;case Q:this.updateType=Ei;break;case ot:this.updateType=Ss;break;case ms:this.updateType=Ri;break;case _i:this.updateType=yi;break;case Re:this.updateType=ea;break;case jt:this.updateType=pr;break;case ps:this.updateType=ta;break;case gi:this.updateType=sa;break;case Be:this.updateType=vl;break;default:break}this.count=s;let i=this.numComponents;s&&(i=R.roundUp(i,4)),this.byteSize=i*4,s&&(this.byteSize*=s)}calculateOffset(e){let t=this.byteSize<=8?this.byteSize:16;this.count&&(t=16),e=R.roundUp(e,t),this.offset=e/4}},T0=n=>{let e=[],t=[],s=[],i=[];for(let a=0;a<n.length;a++){let o=n[a],l=o.byteSize;o.count||l>=16?e.push(o):l===12?t.push(o):l===8?s.push(o):i.push(o)}let r=0;for(let a=0;a<t.length;a++)e.push(t[a]),r<i.length&&e.push(i[r++]);for(let a=0;a<s.length;a++)e.push(s[a]);for(;r<i.length;r++)e.push(i[r]);return e},Cs=class{byteSize=0;map=new Map;key;constructor(e,t,s={}){this.scope=e.scope,s.pack&&(t=T0(t)),this.uniforms=t;let i=0;for(let r=0;r<t.length;r++){let a=t[r];a.calculateOffset(i),i=a.offset*4+a.byteSize,a.scopeId=this.scope.resolve(a.name),this.map.set(a.name,a),a.count&&this.map.set(a.shortName,a)}this.byteSize=R.roundUp(i,16),this.key=t.map(r=>`${r.name}:${r.type}:${r.count}`).join(",")}get(e){return this.map.get(e)}};var zd=class extends Map{destroy(){this.forEach(e=>e.destroy()),this.clear()}},E0=new de,x0=(n,e)=>n.name<e.name?-1:n.name>e.name?1:0,Op=(n,e)=>{e.sort(x0);let t=[new js(Pi,Xs|Ys),...e],s=t.map(a=>a.key).join(","),i=E0.get(n,()=>new zd),r=i.get(s);return r||(r=new Ts(n,t),i.set(s,r)),r};var Np=/[ \t]*(\battribute\b|\bvarying\b|\buniform\b)/g,Wd=/(\battribute\b|\bvarying\b|\bout\b|\buniform\b)[ \t]*([^;]+)(;+)/g,v0=/([\w-]+)\[(.*?)\]/,C0=new Set(["highp","mediump","lowp"]),A0=new Set(["sampler2DShadow","samplerCubeShadow","sampler2DArrayShadow"]),R0={sampler2D:zs,sampler3D:fo,samplerCube:Kr,samplerCubeShadow:Kr,sampler2DShadow:zs,sampler2DArray:$r,sampler2DArrayShadow:$r,isampler2D:zs,usampler2D:zs,isampler3D:fo,usampler3D:fo,isamplerCube:Kr,usamplerCube:Kr,isampler2DArray:$r,usampler2DArray:$r},y0={[zs]:"texture2D",[Kr]:"textureCube",[fo]:"texture3D",[$r]:"texture2DArray"},Wl=class{constructor(e,t){this.line=e;let s=e.trim().split(/\s+/);if(C0.has(s[0])&&(this.precision=s.shift()),this.type=s.shift(),e.includes(","),e.includes("[")){let i=s.join(" "),r=v0.exec(i);this.name=r[1],this.arraySize=Number(r[2]),isNaN(this.arraySize)&&(t.failed=!0)}else this.name=s.shift(),this.arraySize=0;this.isSampler=this.type.indexOf("sampler")!==-1,this.isSignedInt=this.type.indexOf("isampler")!==-1,this.isUnsignedInt=this.type.indexOf("usampler")!==-1}},ua=class n{static MARKER="@@@";static run(e,t,s){let i=new Map,r=n.extract(t.vshader),a=n.extract(t.fshader),o=new Map,l=n.processAttributes(r.attributes,t.attributes,o,t.processingOptions),c=n.processVaryings(r.varyings,i,!0),h=n.processVaryings(a.varyings,i,!1),f=n.processOuts(a.outs),d=r.uniforms.concat(a.uniforms),m=Array.from(new Set(d)).map(x=>new Wl(x,s)),p=n.processUniforms(e,m,t.processingOptions,s),_=`${l}
${c}
${p.code}`,g=r.src.replace(n.MARKER,_),T=`${h}
${f}
${p.code}`,E=a.src.replace(n.MARKER,T);return{vshader:g,fshader:E,attributes:o,meshUniformBufferFormat:p.meshUniformBufferFormat,meshBindGroupFormat:p.meshBindGroupFormat,viewBindGroupFormat:p.viewBindGroupFormat}}static extract(e,t=!1){let s=[],i=[],r=[],a=[],o=`${n.MARKER}
`,l;for(;(l=Np.exec(e))!==null;){let c=l[1];if(!(t&&c!=="uniform"))switch(c){case"attribute":case"varying":case"uniform":case"out":{Wd.lastIndex=l.index;let h=Wd.exec(e);c==="attribute"?s.push(h[2]):c==="varying"?i.push(h[2]):c==="out"?r.push(h[2]):c==="uniform"&&a.push(h[2]),e=n.cutOut(e,l.index,Wd.lastIndex,o),Np.lastIndex=l.index+o.length,o="";break}}}return{src:e,attributes:s,varyings:i,outs:r,uniforms:a}}static parseUniformLines(e,t){return e.map(s=>new Wl(s,t))}static processUniforms(e,t,s,i){let r=[],a=[];t.forEach(p=>{p.isSampler?r.push(p):a.push(p)});let o=[];a.forEach(p=>{if(!s.hasUniform(p.name)){s.debugCheckMeshUniform(p.name);let _=po.indexOf(p.type),g=new G(p.name,_,p.arraySize);o.push(g)}}),o.length===0&&o.push(new G(Ep,w));let l=o.length?new Cs(e,o,{pack:!0}):null,c=[],h=[],f=s.viewTextures;r.forEach(p=>{if(!s.hasTexture(p.name)){let _=uo;p.isSignedInt?_=xd:p.isUnsignedInt?_=vd:(p.precision==="highp"&&(_=El),A0.has(p.type)&&(_=Zm));let g=R0[p.type],T=new Di(p.name,Xs|Ys,g,_);f?.has(p.name)?h.push(T):c.push(T)}});let d=new Ts(e,c),u=h.length?Op(e,h):null,m="";return s.uniformFormats.forEach((p,_)=>{p&&(m+=n.getUniformShaderDeclaration(p,_,0))}),u&&(m+=n.getTexturesShaderDeclaration(u,It)),l&&(m+=n.getUniformShaderDeclaration(l,Sr,0)),s.bindGroupFormats.forEach((p,_)=>{p&&(m+=n.getTexturesShaderDeclaration(p,_))}),m+=n.getTexturesShaderDeclaration(d,gr),{code:m,meshUniformBufferFormat:l,meshBindGroupFormat:d,viewBindGroupFormat:u}}static processVaryings(e,t,s){let i="",r=s?"out":"in";return e.forEach((a,o)=>{let l=n.splitToWords(a),c=l.slice(0,-1).join(" "),h=l[l.length-1];s?t.set(h,o):o=t.get(h),i+=`layout(location = ${o}) ${r} ${c} ${h};
`}),i}static processOuts(e){let t="";return e.forEach((s,i)=>{t+=`layout(location = ${i}) out ${s};
`}),t}static getTypeCount(e){let t=e.substring(e.length-1),s=parseInt(t,10);return isNaN(s)?1:s}static processAttributes(e,t,s,i){let r="",a={};return e.forEach(o=>{let l=n.splitToWords(o),c=l[0],h=l[1];if(t.hasOwnProperty(h)){let f=t[h],d=te[f];a[d]=f,s.set(d,h);let u,m=i.getVertexElement(f);if(m){let p=m.dataType;if(p!==fe&&p!==ep&&!m.normalize&&!m.asInt){let _=n.getTypeCount(c),g=`_private_${h}`;u=`vec${_} ${h} = vec${_}(${g});
`,h=g;let T=p===Zr||p===Jr||p===pe;_===1?c=T?"int":"uint":c=T?`ivec${_}`:`uvec${_}`}}r+=`layout(location = ${d}) in ${c} ${h};
`,u&&(r+=u)}}),r}static splitToWords(e){return e=e.replace(/\s+/g," ").trim(),e.split(" ")}static cutOut(e,t,s,i){return e.substring(0,t)+i+e.substring(s)}static getUniformShaderDeclaration(e,t,s){let i=oa[t],r=`layout(set = ${t}, binding = ${s}, std140) uniform ub_${i} {
`;return e.uniforms.forEach(a=>{let o=po[a.type];r+=`    ${o} ${a.shortName}${a.count?`[${a.count}]`:""};
`}),`${r}};
`}static getTexturesShaderDeclaration(e,t){let s="";return e.textureFormats.forEach(i=>{let r=y0[i.textureDimension],a=r==="texture2DArray",o=i.sampleType===vd?"u":i.sampleType===xd?"i":"";r=`${o}${r}`;let l="",c="";a&&(l="_texture",c=`#define ${i.name} ${o}sampler2DArray(${i.name}${l}, ${i.name}_sampler)
`),s+=`layout(set = ${t}, binding = ${i.slot}) uniform ${r} ${i.name}${l};
`,i.hasSampler&&(s+=`layout(set = ${t}, binding = ${i.slot+1}) uniform sampler ${i.name}_sampler;
`),s+=c}),s}};var Qt=/[ \t]*#(ifn?def|if|endif|else|elif|define|undef|extension|include)/g,Xd=/define[ \t]+([^\n]+)\r?(?:\n|$)/g,Bp=/extension[ \t]+([\w-]+)[ \t]*:[ \t]*(enable|require)/g,Yd=/undef[ \t]+([^\n]+)\r?(?:\n|$)/g,qd=/(ifdef|ifndef|if)[ \t]*([^\r\n]+)\r?\n/g,jd=/(endif|else|elif)(?:[ \t]+([^\r\n]*))?\r?\n?/g,Up=/\{?[\w-]+\}?/,P0=/(!|\s)?defined\(([\w-]+)\)/,D0=/!?defined\s*\([^)]*\)/g,L0=/!?defined\s*$/,I0=/([a-z_]\w*)\s*(==|!=|<|<=|>|>=)\s*([\w"']+)/i,w0=/[+\-]/g,$d=/include[ \t]+"([\w-]+)(?:\s*,\s*([\w-]+))?"/g,M0=/\{i\}/g,kp=/(pcFragColor[1-8])\b/g,b0=/^\d+(?:\.\d+)?$/,ma=class n{static sourceName;static run(e,t=new Map,s={}){n.sourceName=s.sourceName,e=this.stripComments(e),e=e.split(/\r?\n/).map(o=>o.trimEnd()).join(`
`);let i=new Map,r=new Map;if(e=this._preprocess(e,i,r,t,s.stripDefines),e===null)return null;let a=new Map;return i.forEach((o,l)=>{Number.isInteger(parseFloat(o))&&!o.includes(".")&&a.set(l,o)}),e=this.stripComments(e),e=this.injectDefines(e,r),e=this.stripUnusedColorAttachments(e,s),e=this.RemoveEmptyLines(e),e=this.processArraySize(e,a),e}static stripUnusedColorAttachments(e,t){if(t.stripUnusedColorAttachments){let s=new Map;if(e.match(kp)?.forEach(a=>{let o=parseInt(a.charAt(a.length-1),10);s.set(o,(s.get(o)??0)+1)}),Array.from(s.values()).some(a=>a===1)){let a=e.split(`
`),o=[];for(let l=0;l<a.length;l++){let c=a[l].match(kp);if(c){let h=parseInt(c[0].charAt(c[0].length-1),10);if(h>0&&s.get(h)===1)continue}o.push(a[l])}e=o.join(`
`)}}return e}static stripComments(e){return e.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm,"$1")}static processArraySize(e,t){return e!==null&&t.forEach((s,i)=>{e=e.replace(new RegExp(`\\[${i}\\]`,"g"),`[${s}]`)}),e}static injectDefines(e,t){if(e!==null&&t.size>0){let s=e.split(`
`);t.forEach((i,r)=>{let a=new RegExp(r,"g");for(let o=0;o<s.length;o++)s[o].includes("#")||(s[o]=s[o].replace(a,i))}),e=s.join(`
`)}return e}static RemoveEmptyLines(e){return e!==null&&(e=e.split(/\r?\n/).map(t=>t.trim()===""?"":t).join(`
`),e=e.replace(/(\n\n){3,}/g,`

`)),e}static _preprocess(e,t=new Map,s,i,r){let a=e,o=[],l=!1,c;for(;(c=Qt.exec(e))!==null&&!l;){let h=c[1];switch(h){case"define":{Xd.lastIndex=c.index;let f=Xd.exec(e);l||(l=f===null);let d=f[1];Up.lastIndex=f.index;let m=Up.exec(d)[0],p=d.substring(m.length).trim();p===""&&(p="true");let _=n._keep(o),g=r;if(_){let T=m.startsWith("{")&&m.endsWith("}");T&&(g=!0),T?s.set(m,p):t.set(m,p),g&&(e=e.substring(0,f.index-1)+e.substring(Xd.lastIndex),Qt.lastIndex=f.index-1)}g||(Qt.lastIndex=f.index+f[0].length);break}case"undef":{Yd.lastIndex=c.index;let f=Yd.exec(e),d=f[1].trim();n._keep(o)&&(t.delete(d),r&&(e=e.substring(0,f.index-1)+e.substring(Yd.lastIndex),Qt.lastIndex=f.index-1)),r||(Qt.lastIndex=f.index+f[0].length);break}case"extension":{Bp.lastIndex=c.index;let f=Bp.exec(e);if(l||(l=f===null),f){let d=f[1];n._keep(o)&&t.set(d,"true")}Qt.lastIndex=f.index+f[0].length;break}case"ifdef":case"ifndef":case"if":{qd.lastIndex=c.index;let f=qd.exec(e),d=f[2],u=n.evaluate(d,t);l||(l=u.error);let m=u.result;h==="ifndef"&&(m=!m),o.push({anyKeep:m,keep:m,start:c.index,end:qd.lastIndex}),Qt.lastIndex=f.index+f[0].length;break}case"endif":case"else":case"elif":{jd.lastIndex=c.index;let f=jd.exec(e),d=o.pop();if(!d){console.error(`Shader preprocessing encountered "#${f[1]}" without a preceding #if #ifdef #ifndef while preprocessing ${n.sourceName} on line:
 ${e.substring(c.index,c.index+100)}...`,{source:a}),l=!0;continue}let u=d.keep?e.substring(d.end,c.index):"";e=e.substring(0,d.start)+u+e.substring(jd.lastIndex),Qt.lastIndex=d.start+u.length;let m=f[1];if(m==="else"||m==="elif"){let p=!1;if(!d.anyKeep)if(m==="else")p=!d.keep;else{let _=n.evaluate(f[2],t);p=_.result,l||(l=_.error)}o.push({anyKeep:d.anyKeep||p,keep:p,start:Qt.lastIndex,end:Qt.lastIndex})}break}case"include":{$d.lastIndex=c.index;let f=$d.exec(e);if(l||(l=f===null),!f){l=!0;continue}let d=f[1].trim(),u=f[2]?.trim();if(n._keep(o)){let p=i?.get(d);if(p!==void 0){if(p=this.stripComments(p),u){let _=t.get(u),g=parseFloat(_);if(Number.isInteger(g)){let T="";for(let E=0;E<g;E++)T+=p.replace(M0,String(E));p=T}else console.error(`Include Count identifier "${u}" not resolved while preprocessing ${n.sourceName} on line:
 ${e.substring(c.index,c.index+100)}...`,{originalSource:a,source:e}),l=!0}e=e.substring(0,f.index-1)+p+e.substring($d.lastIndex),Qt.lastIndex=f.index-1}else{console.error(`Include "${d}" not resolved while preprocessing ${n.sourceName}. The shader chunk may belong to a feature that is not installed.`,{originalSource:a,source:e}),l=!0;continue}}break}}}return o.length>0&&(console.error(`Shader preprocessing reached the end of the file without encountering the necessary #endif to close a preceding #if, #ifdef, or #ifndef block. ${n.sourceName}`),l=!0),l?(console.error("Failed to preprocess shader: ",{source:a}),null):e}static _keep(e){for(let t=0;t<e.length;t++)if(!e[t].keep)return!1;return!0}static evaluateAtomicExpression(e,t){let s=!1;e=e.trim();let i=!1;if(e==="true")return{result:!0,error:s};if(e==="false")return{result:!1,error:s};if(b0.test(e))return{result:parseFloat(e)!==0,error:s};let r=P0.exec(e);if(r){i=r[1]==="!",e=r[2].trim();let l=t.has(e);return{result:i?!l:l,error:s}}let a=I0.exec(e);if(a){let l=t.get(a[1].trim())??a[1].trim(),c=t.get(a[3].trim())??a[3].trim(),h=a[2].trim(),f=!1;switch(h){case"==":f=l===c;break;case"!=":f=l!==c;break;case"<":f=l<c;break;case"<=":f=l<=c;break;case">":f=l>c;break;case">=":f=l>=c;break;default:s=!0}return{result:f,error:s}}return{result:t.has(e),error:s}}static processParentheses(e,t){let s=!1,i=e.trim();for(;i.startsWith("(")&&i.endsWith(")");){let r=0,a=!0;for(let o=0;o<i.length-1;o++)if(i[o]==="(")r++;else if(i[o]===")"&&(r--,r===0)){a=!1;break}if(a)i=i.slice(1,-1).trim();else break}for(;;){let r=!1,a=0,o=0,l=-1,c=-1,h=0;for(let m=0;m<i.length;m++)if(i[m]==="("){let p=i.substring(0,m);L0.test(p)?h++:h===0&&(a++,a>o&&(o=a,l=m),r=!0)}else i[m]===")"&&(h>0?h--:a>0&&(a===o&&l!==-1&&(c=m),a--));if(!r||l===-1||c===-1)break;let f=i.substring(l+1,c),{result:d,error:u}=n.evaluate(f,t);s=s||u,i=i.substring(0,l)+(d?"true":"false")+i.substring(c+1)}return{expression:i,error:s}}static evaluate(e,t){let s=w0.exec(e)===null,i=e,r=!1;if(e.replace(D0,"").indexOf("(")!==-1){let l=n.processParentheses(e,t);i=l.expression,r=l.error}if(r)return{result:!1,error:!0};let o=i.split("||");for(let l of o){let c=l.split("&&"),h=!0;for(let f of c){let{result:d,error:u}=n.evaluateAtomicExpression(f.trim(),t);if(!d||u){h=!1;break}}if(h)return{result:!0,error:!s}}return{result:!1,error:!s}}};var F0={vertex_position:k,vertex_normal:Wt,vertex_tangent:hs,vertex_texCoord0:rr,vertex_texCoord1:ar,vertex_texCoord2:or,vertex_texCoord3:nr,vertex_texCoord4:lr,vertex_texCoord5:cr,vertex_texCoord6:hr,vertex_texCoord7:lo,vertex_color:Qe,vertex_boneIndices:Yt,vertex_boneWeights:Xt},tt=class n{static createDefinition(e,t){let s=_=>{let g=_.fragmentOutputTypes??"vec4";return Array.isArray(g)||(g=[g]),g},i=(_,g,T)=>{let E="";if(!g){T.useDualSourceBlending&&(E+=`#define DUAL_SOURCE_BLENDING
`);let x=s(T);for(let v=0;v<e.maxColorAttachments;v++){E+=`#define COLOR_ATTACHMENT_${v}
`;let C=x[v]??"vec4";E+=`#define outType_${v} ${C}
`}}return E+_},r=(_,g)=>{let T=n.getWGSLEnables(e,_?"vertex":"fragment",!_&&g.useDualSourceBlending);if(!_){let E=s(g);for(let x=0;x<e.maxColorAttachments;x++){let v=E[x]??"vec4",C=Dl.get(v);T+=`alias pcOutType${x} = ${C};
`}}return T},a=t.name??"Untitled",o,l,c=n.getDefinesCode(e,t.vertexDefines),h=n.getDefinesCode(e,t.fragmentDefines),f=t.shaderLanguage===b,d=f?e.platformChunksWGSL:e.platformChunksGLSL,{vertexHeader:u,fragmentHeader:m,shared:p}=d.chunks;if(f){let _=d.chunks.halfTypes;o=`
								${r(!0,t)}
								${c}
								${_}
								${u}
								${p}
								${t.vertexCode}
						`,l=`
								${r(!1,t)}
								${h}
								${_}
								${m}
								${p}
								${t.fragmentCode}
						`}else o=`${n.versionCode(e)+i(u,!0,t)+c+n.precisionCode(e)}
								${p}
								${n.getShaderNameCode(a)}
								${t.vertexCode}`,l=`${(t.fragmentPreamble||"")+n.versionCode(e)+i(m,!1,t)+h+n.precisionCode(e)}
								${p}
								${n.getShaderNameCode(a)}
								${t.fragmentCode}`;return{name:a,shaderLanguage:t.shaderLanguage??L,attributes:t.attributes,vshader:o,vincludes:t.vertexIncludes,fincludes:t.fragmentIncludes,fshader:l,feedbackVaryings:t.feedbackVaryings,feedbackVaryingsMode:t.feedbackVaryingsMode,useTransformFeedback:t.useTransformFeedback,meshUniformBufferFormat:t.meshUniformBufferFormat,meshBindGroupFormat:t.meshBindGroupFormat,useDualSourceBlending:!!t.useDualSourceBlending}}static getWGSLEnables(e,t,s=!1){let i="";return e.supportsShaderF16&&(i+=`enable f16;
`),t==="fragment"&&e.supportsPrimitiveIndex&&(i+=`enable primitive_index;
`),t==="fragment"&&s&&(i+=`enable dual_source_blending;
`),e.supportsSubgroups&&(i+=`enable subgroups;
`),e.supportsSubgroupId&&(i+=`requires subgroup_id;
`),e.supportsAtomicVec2uMinMax&&(i+=`enable atomic_vec2u_min_max;
`),t==="compute"&&e.supportsLinearIndexing&&(i+=`requires linear_indexing;
`),e.supportsUnrestrictedPointerParameters&&(i+=`requires unrestricted_pointer_parameters;
`),e.supportsPointerCompositeAccess&&(i+=`requires pointer_composite_access;
`),e.supportsPacked4x8IntegerDotProduct&&(i+=`requires packed_4x8_integer_dot_product;
`),e.supportsTextureAndSamplerLet&&(i+=`requires texture_and_sampler_let;
`),i}static getDefinesCode(e,t){let s="";return e.capsDefines.forEach((i,r)=>{s+=`#define ${r} ${i}
`}),s+=`
`,t?.forEach((i,r)=>{s+=`#define ${r} ${i}
`}),s+=`
`,s}static getShaderNameCode(e){return`#define SHADER_NAME ${e}
`}static versionCode(e){return e.isWebGPU?`#version 450
`:`#version 300 es
`}static precisionCode(e,t){t&&t!=="highp"&&t!=="mediump"&&t!=="lowp"&&(t=null),t&&(t==="highp"&&e.maxPrecision!=="highp"&&(t="mediump"),t==="mediump"&&e.maxPrecision==="lowp"&&(t="lowp"));let s=t||e.precision;return`
						precision ${s} float;
						precision ${s} int;
						precision ${s} usampler2D;
						precision ${s} isampler2D;
						precision ${s} sampler2DShadow;
						precision ${s} samplerCubeShadow;
						precision ${s} sampler2DArray;
				`}static collectAttributes(e){let t={},s=0,i=e.indexOf("attribute");for(;i>=0&&!(i>0&&e[i-1]==="/");){let r=!1;if(i>0){let a=e.lastIndexOf(`
`,i);a=a!==-1?a+1:0,e.substring(a,i).includes("#")&&(r=!0)}if(!r){let a=e.indexOf(";",i),o=e.lastIndexOf(" ",a),l=e.substring(o+1,a);if(!t[l]){let c=F0[l];c!==void 0?t[l]=c:(t[l]=`ATTR${s}`,s++)}}i=e.indexOf("attribute",i+1)}return t}};var O0=0,As=class{computeDefinition=null;meshUniformBufferFormat;meshUniformBufferEmpty=!1;meshBindGroupFormat;viewBindGroupFormat=null;usesMeshInstanceStorage=!1;attributes=new Map;constructor(e,t){if(this.id=O0++,this.device=e,t={...t},this.definition=t,this.name=t.name||"Untitled",this.init(),t.cshader){this.computeDefinition={...t};let s=tt.getWGSLEnables(e,"compute"),i=tt.getDefinesCode(e,t.cdefines),r=s+i+t.cshader,a=new Map(t.cincludes),o=e.computeChunks?.chunks;for(let l in o)a.has(l)||a.set(l,o[l]);t.cshader=ma.run(r,a,{sourceName:`compute shader for ${this.label}`,stripDefines:!0})}else{let s=t.shaderLanguage===b;t.vshader=ma.run(t.vshader,t.vincludes,{sourceName:`vertex shader for ${this.label}`,stripDefines:s}),t.shaderLanguage===L&&(t.attributes??(t.attributes=tt.collectAttributes(t.vshader)));let i=e.isWebGL2&&(He.name==="osx"||He.name==="ios");if(t.fshader=ma.run(t.fshader,t.fincludes,{stripUnusedColorAttachments:i,stripDefines:s,sourceName:`fragment shader for ${this.label}`}),!t.vshader||!t.fshader){this.failed=!0;return}}this.impl=e.createShaderImpl(this),e.shaders.push(this)}init(){this.ready=!1,this.failed=!1}get label(){return`Shader Id ${this.id} (${this.definition.shaderLanguage===b?"WGSL":"GLSL"}) ${this.name}`}destroy(){this.device.onDestroyShader(this),this.impl?.destroy(this)}loseContext(){this.init(),this.impl.loseContext()}restoreContext(){this.impl.restoreContext(this.device,this)}};var Xl=class{device;bindGroupCache=new Map;storageInt32=null;storageUint32=null;storageFloat32=null;constructor(e){this.device=e,this.bindGroupFormat=new Ts(this.device,[new js(Pi,Xs|Ys)])}setStorage(e){this.storageInt32=e?new Int32Array(e):null,this.storageUint32=e?new Uint32Array(e):null,this.storageFloat32=e?new Float32Array(e):null}upload(){}getBindGroup(e){let t=e.format.byteSize,s=this.bindGroupCache.get(t);return s||(s=new _t(this.device,this.bindGroupFormat,e),s.update(),this.bindGroupCache.set(t,s)),s}};var Yl=class{frameAllocations=[];pastFrameAllocations=new Map;_enabled=!1;_enableRequest=!1;_frameTime=0;_frameTimeValid=!1;_passTimings=new Map;_passTimingsInOrder={names:[],times:[]};_renderVersion=-1;_nameCache=new Map;maxCount=9999;loseContext(){this.invalidateTimings()}invalidateTimings(){this._frameTime=0,this._frameTimeValid=!1,this._renderVersion=-1,this.pastFrameAllocations.clear(),this._passTimings.clear(),this._passTimingsInOrder.names.length=0,this._passTimingsInOrder.times.length=0}set enabled(e){this._enableRequest!==e&&(this._enableRequest=e,this.invalidateTimings())}get enabled(){return this._enableRequest}get frameTime(){return this._enableRequest&&this._enabled&&this._frameTimeValid?this._frameTime:void 0}get passTimings(){return this._passTimings}get passTimingsInOrder(){return this._passTimingsInOrder}get renderVersion(){return this._renderVersion}processEnableRequest(){this._enableRequest!==this._enabled&&(this._enabled=this._enableRequest,this._enabled||(this._frameTime=0))}request(e){this.pastFrameAllocations.set(e,this.frameAllocations),this.frameAllocations=[]}_parsePassName(e){let t=this._nameCache.get(e);return t===void 0&&(e.startsWith("RenderPass")?t=e.substring(10):t=e,this._nameCache.set(e,t)),t}report(e,t,s){if(t){let i=this.pastFrameAllocations.get(e);if(!i)return;this._renderVersion=e,t.length>0&&(this._frameTime=s??t.reduce((o,l)=>o+l,0),this._frameTimeValid=!0),this._passTimings.clear();let{names:r,times:a}=this._passTimingsInOrder;for(let o=0;o<i.length;++o){let l=i[o],c=t[o],h=this._parsePassName(l);this._passTimings.set(h,(this._passTimings.get(h)||0)+c),r[o]=h,a[o]=c}if(r.length!==i.length&&(r.length=i.length,a.length=i.length),An.get(Fm)){let o=0;for(let l=0;l<i.length;++l){let c=i[l];o+=t[l]}}}this.pastFrameAllocations.delete(e)}getSlot(e){if(this.frameAllocations.length>=this.maxCount)return-1;let t=this.frameAllocations.length;return this.frameAllocations.push(e),t}get slotCount(){return this.frameAllocations.length}};var Vp=`
#ifdef DUAL_SOURCE_BLENDING
#extension GL_EXT_blend_func_extended : require
#endif
#ifndef outType_0
#define outType_0 vec4
#endif
#ifdef DUAL_SOURCE_BLENDING
layout(location = 0, index = 0) out highp outType_0 pcFragColor0;
layout(location = 0, index = 1) out highp outType_0 pcFragColorSecondary;
#else
layout(location = 0) out highp outType_0 pcFragColor0;
#if COLOR_ATTACHMENT_1
layout(location = 1) out highp outType_1 pcFragColor1;
#endif
#if COLOR_ATTACHMENT_2
layout(location = 2) out highp outType_2 pcFragColor2;
#endif
#if COLOR_ATTACHMENT_3
layout(location = 3) out highp outType_3 pcFragColor3;
#endif
#if COLOR_ATTACHMENT_4
layout(location = 4) out highp outType_4 pcFragColor4;
#endif
#if COLOR_ATTACHMENT_5
layout(location = 5) out highp outType_5 pcFragColor5;
#endif
#if COLOR_ATTACHMENT_6
layout(location = 6) out highp outType_6 pcFragColor6;
#endif
#if COLOR_ATTACHMENT_7
layout(location = 7) out highp outType_7 pcFragColor7;
#endif
#endif
#define gl_FragColor pcFragColor0
#define varying in
#define texture2D texture
#define texture2DBias texture
#define textureCube texture
#define texture2DProj textureProj
#define texture2DLod textureLod
#define texture2DProjLod textureProjLod
#define textureCubeLod textureLod
#define texture2DGrad textureGrad
#define texture2DProjGrad textureProjGrad
#define textureCubeGrad textureGrad
#define utexture2D texture
#define itexture2D texture
#define texture2DLodEXT texture2DLodEXT_is_no_longer_supported_use_texture2DLod_instead
#define texture2DProjLodEXT texture2DProjLodEXT_is_no_longer_supported_use_texture2DProjLod
#define textureCubeLodEXT textureCubeLodEXT_is_no_longer_supported_use_textureCubeLod_instead
#define texture2DGradEXT texture2DGradEXT_is_no_longer_supported_use_texture2DGrad_instead
#define texture2DProjGradEXT texture2DProjGradEXT_is_no_longer_supported_use_texture2DProjGrad_instead
#define textureCubeGradEXT textureCubeGradEXT_is_no_longer_supported_use_textureCubeGrad_instead
#define textureShadow(res, uv) textureGrad(res, uv, vec2(1, 1), vec2(1, 1))
#define SHADOWMAP_PASS(name) name
#define SHADOWMAP_ACCEPT(name) sampler2DShadow name
#define TEXTURE_PASS(name) name
#define TEXTURE_ACCEPT(name) sampler2D name
#define TEXTURE_ACCEPT_HIGHP(name) highp sampler2D name
#define GL2
`;var Gp=`
#extension GL_ANGLE_multi_draw : enable
#define attribute in
#define varying out
#define texture2D texture
#define utexture2D texture
#define itexture2D texture
#define GL2
#define VERTEXSHADER
#define TEXTURE_PASS(name) name
#define TEXTURE_ACCEPT(name) sampler2D name
#define TEXTURE_ACCEPT_HIGHP(name) highp sampler2D name
`;var Hp={language:L,chunks:{vertexHeader:Gp,fragmentHeader:Vp,shared:Fp}};var wi=class{bufferId=null;uploadView=null;destroy(e){this.uploadView=null,this.bufferId&&(e.gl.deleteBuffer(this.bufferId),this.bufferId=null)}get initialized(){return!!this.bufferId}loseContext(){this.bufferId=null}unlock(e,t,s,i,r=0,a=i.byteLength-r){let o=e.gl;if(this.uploadView&&this.uploadView.buffer!==(i.buffer??i)&&(this.uploadView=null),this.bufferId)if(o.bindBuffer(s,this.bufferId),r===0&&a===i.byteLength)o.bufferSubData(s,0,i);else{let l=i.buffer??i,c=i.byteOffset??0,h=this.uploadView;(!h||h.buffer!==l||h.byteOffset!==c||h.byteLength!==i.byteLength)&&(h=this.uploadView=new Uint8Array(l,c,i.byteLength)),o.bufferSubData(s,r,h,r,a)}else{let l;switch(t){case 0:l=o.STATIC_DRAW;break;case 1:l=o.DYNAMIC_DRAW;break;case 2:l=o.STREAM_DRAW;break;case 3:l=o.DYNAMIC_COPY;break}this.bufferId=o.createBuffer(),o.bindBuffer(s,this.bufferId),o.bufferData(s,i,l)}}};var Kd=class{vao=null;next=null},Zd=(n,e)=>{for(let[t,s]of e)t.vaoEntryMaps?.delete(e),s.vao&&n.deleteVertexArray(s.vao),s.next&&Zd(n,s.next);e.clear()},To=class extends wi{vao=null;vaoEntries=null;vaoEntryMaps=null;destroy(e){e.unbindVertexArray(),this.deleteVertexArrays(e.gl),super.destroy(e)}loseContext(){super.loseContext(),this.vao=null,this.vaoEntries=null,this.vaoEntryMaps=null}unlock(e,t,s){let i=e.device;super.unlock(i,e.usage,i.gl.ARRAY_BUFFER,e.storage,t,s)}getVertexArrayEntry(e){let t=this.vaoEntries??(this.vaoEntries=new Map),s=null;for(let i=1;i<e.length;i++){s&&(t=s.next??(s.next=new Map));let r=e[i].impl;s=t.get(r),s||(s=new Kd,t.set(r,s),(r.vaoEntryMaps??(r.vaoEntryMaps=new Set)).add(t))}return s}deleteVertexArrays(e){if(this.vao&&(e.deleteVertexArray(this.vao),this.vao=null),this.vaoEntries&&(Zd(e,this.vaoEntries),this.vaoEntries=null),this.vaoEntryMaps){for(let t of this.vaoEntryMaps){let s=t.get(this);s&&(t.delete(this),s.vao&&e.deleteVertexArray(s.vao),s.next&&Zd(e,s.next))}this.vaoEntryMaps=null}}};var ql=class extends wi{constructor(e){super();let t=e.device.gl,s=e.format;s===0?this.glFormat=t.UNSIGNED_BYTE:s===1?this.glFormat=t.UNSIGNED_SHORT:s===2&&(this.glFormat=t.UNSIGNED_INT)}unlock(e,t,s){let i=e.device;super.unlock(i,e.usage,i.gl.ELEMENT_ARRAY_BUFFER,e.storage,t,s)}};var jl=class{constructor(e,t,s,i){if(this.locationId=i,this.scopeId=e.scope.resolve(t),this.version=new ca,t.substring(t.length-3)==="[0]")switch(s){case w:s=Si;break;case Je:s=_s;break;case Lt:s=xi;break;case Ws:s=vi;break;case Ye:s=Ti;break;case qt:s=gs;break;case us:s=Ci;break;case pi:s=Ai;break;case Q:s=Ei;break;case ot:s=Ss;break;case ms:s=Ri;break;case _i:s=yi;break;case Re:s=ea;break;case jt:s=pr;break;case ps:s=ta;break;case gi:s=sa;break}this.dataType=s,this.value=[null,null,null,null],this.array=[]}};var $l=class n extends ua{static run(e,t,s){let i=n.extract(t.vshader,!0),r=n.extract(t.fshader,!0),a=i.uniforms.concat(r.uniforms),o=Array.from(new Set(a)),l=n.parseUniformLines(o,s),c=n.processUniformsGL2(l,t.processingOptions),h=i.src.replace(ua.MARKER,c),f=r.src.replace(ua.MARKER,c);return{vshader:h,fshader:f}}static processUniformsGL2(e,t){let s="";return t.uniformFormats.forEach((i,r)=>{i&&(s+=n.getUniformShaderDeclarationGL2(i,r))}),e.forEach(i=>{t.hasUniform(i.name)||(i.isSampler||t.debugCheckMeshUniform(i.name),s+=`uniform ${i.line};
`)}),s}static getUniformShaderDeclarationGL2(e,t){let i=`layout(std140) uniform ub_${oa[t]} {
`;return e.uniforms.forEach(r=>{let a=po[r.type];i+=`    ${a} ${r.shortName}${r.count?`[${r.count}]`:""};
`}),`${i}};
`}};var zp=new Set(["gl_VertexID","gl_InstanceID","gl_DrawID","gl_BaseVertex","gl_BaseInstance"]),Qd=class{map=new Map;destroy(e){this.map.forEach(t=>{e.gl.deleteShader(t)})}loseContext(e){this.map.clear()}},B0=new de,U0=new de,Kl=class{compileDuration=0;constructor(e){this.init(),this.compile(e.device,e),this.link(e.device,e)}destroy(e){this.glProgram&&(e.device.gl.deleteProgram(this.glProgram),this.glProgram=null)}init(){this.uniforms=[],this.samplers=[],this.attributes=[],this.glProgram=null,this.glVertexShader=null,this.glFragmentShader=null,this._vsource=null,this._fsource=null}loseContext(){this.init()}restoreContext(e,t){this.compile(e,t),this.link(e,t)}compile(e,t){let s=t.definition,i=s.vshader,r=s.fshader;if(s.processingOptions){let a=$l.run(e,s,t);i=a.vshader,r=a.fshader}this._vsource=i,this._fsource=r,this.glVertexShader=this._compileShaderSource(e,i,!0),this.glFragmentShader=this._compileShaderSource(e,r,!1)}link(e,t){if(this.glProgram)return;let s=e.gl;if(s.isContextLost())return;let i=0,r=s.createProgram();this.glProgram=r,s.attachShader(r,this.glVertexShader),s.attachShader(r,this.glFragmentShader);let a=t.definition,o=a.attributes;if(a.useTransformFeedback){let c=a.feedbackVaryings;if(!c){c=[];for(let f in o)o.hasOwnProperty(f)&&c.push(`out_${f}`)}let h=s.INTERLEAVED_ATTRIBS;a.feedbackVaryingsMode===1&&(h=s.SEPARATE_ATTRIBS),s.transformFeedbackVaryings(r,c,h)}let l={};for(let c in o)if(o.hasOwnProperty(c)){let h=o[c],f=te[h];l[f]=c,s.bindAttribLocation(r,f,c)}s.linkProgram(r),e._shaderStats.linked++,a.tag===_l&&e._shaderStats.materialShaders++}_compileShaderSource(e,t,s){let i=e.gl;if(i.isContextLost())return null;let a=(s?B0:U0).get(e,()=>new Qd),o=a.map.get(t);if(!o){let l=N();e.fire("shader:compile:start",{timestamp:l,target:e}),o=i.createShader(s?i.VERTEX_SHADER:i.FRAGMENT_SHADER),i.shaderSource(o,t),i.compileShader(o),a.map.set(t,o);let c=N();e.fire("shader:compile:end",{timestamp:c,target:e}),e._shaderStats.compileTime+=c-l,s?e._shaderStats.vsCompiled++:e._shaderStats.fsCompiled++}return o}finalize(e,t){let s=e.gl;if(s.isContextLost())return!0;let i=this.glProgram,r=t.definition,a=N();e.fire("shader:link:start",{timestamp:a,target:e});let o=0;if(!s.getProgramParameter(i,s.LINK_STATUS)){if(!this._isCompiled(e,t,this.glVertexShader,this._vsource,"vertex")||!this._isCompiled(e,t,this.glFragmentShader,this._fsource,"fragment"))return!1;let m=`Failed to link shader program. Error: ${s.getProgramInfoLog(i)}`;return console.error(m),!1}let c=s.getProgramParameter(i,s.ACTIVE_ATTRIBUTES);t.attributes.clear();for(let m=0;m<c;m++){let p=s.getActiveAttrib(i,m),_=s.getAttribLocation(i,p.name);zp.has(p.name)||(r.attributes[p.name]===void 0?(console.error(`Vertex shader attribute "${p.name}" is not mapped to a semantic in shader definition, shader [${t.label}]`,t),t.failed=!0):t.attributes.set(_,p.name))}let h=e._samplerTypes,f=s.getProgramParameter(i,s.ACTIVE_UNIFORMS);for(let m=0;m<f;m++){let p=s.getActiveUniform(i,m),_=s.getUniformLocation(i,p.name);if(zp.has(p.name)||_===null)continue;let g=new jl(e,p.name,e.pcUniformType[p.type],_);h.has(p.type)?this.samplers.push(g):this.uniforms.push(g)}let d=s.getProgramParameter(i,s.ACTIVE_UNIFORM_BLOCKS);for(let m=0;m<d;m++){let p=s.getActiveUniformBlockName(i,m),_=p.startsWith("ub_")?p.substring(3):p,g=oa.indexOf(_),T=g>=0?g:m;s.uniformBlockBinding(i,m,T)}t.ready=!0;let u=N();return e.fire("shader:link:end",{timestamp:u,target:e}),e._shaderStats.compileTime+=u-a,!0}_isCompiled(e,t,s,i,r){let a=e.gl;if(!a.getShaderParameter(s,a.COMPILE_STATUS)){let o=a.getShaderInfoLog(s),[l,c]=this._processError(i,o),h=`Failed to compile ${r} shader:

${o}
${l} while rendering undefined`;return console.error(h),!1}return!0}isLinked(e){let{extParallelShaderCompile:t}=e;return t?e.gl.getProgramParameter(this.glProgram,t.COMPLETION_STATUS_KHR):!0}_processError(e,t){let s={},i="";if(e){let r=e.split(`
`),a=0,o=r.length;if(t&&t.startsWith("ERROR:")){let l=t.match(/^ERROR:\s(\d+):(\d+):\s*(.+)/);l&&(s.message=l[3],s.line=parseInt(l[2],10),a=Math.max(0,s.line-6),o=Math.min(r.length,s.line+5))}for(let l=a;l<o;l++){let c=l+1===s.line?"> ":"  ";i+=`${c}${l+1}:	${r[l]}
`}s.source=e}return[i,s]}};var Zl=class extends wi{unlock(e){let t=e.device,s=t.gl;super.unlock(t,1,s.UNIFORM_BUFFER,e.storageInt32)}};var Ql=class{buffers=[];update(e){let t=e.uniformBuffers;this.buffers.length=t.length;for(let s=0;s<t.length;s++){let i=t[s];this.buffers[s]=i.persistent?i.impl:i.allocation.gpuBuffer}}destroy(){this.buffers.length=0}};var Jl=class{destroy(){}};var ec=class extends Xl{bufferId=null;size;constructor(e,t){super(e),this.size=t,this.setStorage(new ArrayBuffer(t)),e._vram.ub+=t}destroy(e){this.bufferId&&(e.gl.deleteBuffer(this.bufferId),this.bufferId=null),e._vram.ub-=this.size}loseContext(){this.bufferId=null}upload(){let e=this.device.gl;this.bufferId||(this.bufferId=e.createBuffer()),e.bindBuffer(e.UNIFORM_BUFFER,this.bufferId),e.bufferData(e.UNIFORM_BUFFER,this.storageInt32,e.STREAM_DRAW)}};var tc=class extends kl{free=new Map;used=[];constructor(e){super(e,0,0)}get bufferCount(){let e=this.used?.length??0;if(this.free)for(let t of this.free.values())e+=t.length;return e}destroy(){this.used.forEach(e=>e.destroy(this.device)),this.free.forEach(e=>e.forEach(t=>t.destroy(this.device))),this.used=null,this.free=null}alloc(e,t){let s=this.free.get(t)?.pop();s||(s=new ec(this.device,t)),this.used.push(s),e.gpuBuffer=s,e.offset=0,e.storageBuffer=s,e.storageOffset=0}onFrameEnd(){let e=this.used;for(let t=0;t<e.length;t++){let s=e[t],i=this.free.get(s.size);i||(i=[],this.free.set(s.size,i)),i.push(s)}e.length=0}loseContext(){this.onFrameEnd(),this.free.forEach(e=>{e.forEach(t=>t.loseContext())})}};var sc=class{indexSizeBytes;glCounts=null;glOffsetsBytes=null;glInstanceCounts=null;constructor(e){this.indexSizeBytes=e}allocate(e){this.glCounts&&this.glCounts.length===e||(this.glCounts=new Int32Array(e),this.glOffsetsBytes=new Int32Array(e),this.glInstanceCounts=new Int32Array(e))}add(e,t,s,i){this.glCounts[e]=t,this.glOffsetsBytes[e]=i*this.indexSizeBytes,this.glInstanceCounts[e]=s}};function Wp(n,e){let t=n.width,s=n.height;if(t>e||s>e){let i=e/Math.max(t,s),r=Math.floor(t*i),a=Math.floor(s*i),o=document.createElement("canvas");return o.width=r,o.height=a,o.getContext("2d").drawImage(n,0,0,t,s,0,0,r,a),o}return n}var ic=class{_glTexture=null;_glTarget;_glFormat;_glInternalFormat;_glPixelType;_glCreated;_elementWidth=0;_elementHeight=0;dirtyParameterFlags=0;constructor(e){this.texture=e}destroy(e){if(this._glTexture){for(let t=0;t<e.textureUnits.length;t++){let s=e.textureUnits[t];for(let i=0;i<s.length;i++)s[i]===this._glTexture&&(s[i]=null)}e.gl.deleteTexture(this._glTexture),this._glTexture=null}}loseContext(){this._glTexture=null}propertyChanged(e){this.dirtyParameterFlags|=e}initialize(e,t){let s=e.gl;switch(this._glTexture=s.createTexture(),this._glTarget=t._cubemap?s.TEXTURE_CUBE_MAP:t._volume?s.TEXTURE_3D:t.array?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D,t._format){case Zf:this._glFormat=s.ALPHA,this._glInternalFormat=s.ALPHA,this._glPixelType=s.UNSIGNED_BYTE;break;case Qf:this._glFormat=s.LUMINANCE,this._glInternalFormat=s.LUMINANCE,this._glPixelType=s.UNSIGNED_BYTE;break;case Jf:this._glFormat=s.LUMINANCE_ALPHA,this._glInternalFormat=s.LUMINANCE_ALPHA,this._glPixelType=s.UNSIGNED_BYTE;break;case zt:this._glFormat=s.RED,this._glInternalFormat=s.R8,this._glPixelType=s.UNSIGNED_BYTE;break;case ir:this._glFormat=s.RG,this._glInternalFormat=s.RG8,this._glPixelType=s.UNSIGNED_BYTE;break;case Wn:this._glFormat=s.RGB,this._glInternalFormat=s.RGB565,this._glPixelType=s.UNSIGNED_SHORT_5_6_5;break;case Xn:this._glFormat=s.RGBA,this._glInternalFormat=s.RGB5_A1,this._glPixelType=s.UNSIGNED_SHORT_5_5_5_1;break;case Yn:this._glFormat=s.RGBA,this._glInternalFormat=s.RGBA4,this._glPixelType=s.UNSIGNED_SHORT_4_4_4_4;break;case io:this._glFormat=s.RGB,this._glInternalFormat=s.RGB8,this._glPixelType=s.UNSIGNED_BYTE;break;case q:this._glFormat=s.RGBA,this._glInternalFormat=s.RGBA8,this._glPixelType=s.UNSIGNED_BYTE;break;case fd:case md:break;case cl:this._glFormat=s.RGB,this._glInternalFormat=s.RGB9_E5,this._glPixelType=s.UNSIGNED_INT_5_9_9_9_REV;break;case hl:this._glFormat=s.RG,this._glInternalFormat=s.RG8_SNORM,this._glPixelType=s.BYTE;break;case fl:this._glFormat=s.RGBA,this._glInternalFormat=s.RGBA8_SNORM,this._glPixelType=s.BYTE;break;case dl:this._glFormat=s.RGBA,this._glInternalFormat=s.RGB10_A2,this._glPixelType=s.UNSIGNED_INT_2_10_10_10_REV;break;case ul:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGB10_A2UI,this._glPixelType=s.UNSIGNED_INT_2_10_10_10_REV;break;case ed:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureS3TC.COMPRESSED_RGB_S3TC_DXT1_EXT;break;case td:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureS3TC.COMPRESSED_RGBA_S3TC_DXT3_EXT;break;case ro:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureS3TC.COMPRESSED_RGBA_S3TC_DXT5_EXT;break;case id:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureETC1.COMPRESSED_RGB_ETC1_WEBGL;break;case ao:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTexturePVRTC.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;break;case oo:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTexturePVRTC.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;break;case od:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTexturePVRTC.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;break;case nd:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTexturePVRTC.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;break;case rd:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureETC.COMPRESSED_RGB8_ETC2;break;case ad:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureETC.COMPRESSED_RGBA8_ETC2_EAC;break;case ld:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureASTC.COMPRESSED_RGBA_ASTC_4x4_KHR;break;case cd:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureATC.COMPRESSED_RGB_ATC_WEBGL;break;case hd:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureATC.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL;break;case pd:this._glFormat=s.RGB,this._glInternalFormat=e.extTextureCompressionBPTC.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;break;case _d:this._glFormat=s.RGB,this._glInternalFormat=e.extTextureCompressionBPTC.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;break;case gd:this._glFormat=s.RGBA,this._glInternalFormat=e.extTextureCompressionBPTC.COMPRESSED_RGBA_BPTC_UNORM_EXT;break;case bn:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureS3TC_SRGB.COMPRESSED_SRGB_S3TC_DXT1_EXT;break;case Fn:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureS3TC_SRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;break;case On:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureS3TC_SRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;break;case Nn:this._glFormat=s.RGB,this._glInternalFormat=e.extCompressedTextureETC.COMPRESSED_SRGB8_ETC2;break;case Bn:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureETC.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC;break;case Un:this._glFormat=s.RGBA,this._glInternalFormat=e.extCompressedTextureASTC.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;break;case kn:this._glFormat=s.RGBA,this._glInternalFormat=e.extTextureCompressionBPTC.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;break;case ns:this._glFormat=s.RED,this._glInternalFormat=s.R16F,this._glPixelType=s.HALF_FLOAT;break;case Wr:this._glFormat=s.RG,this._glInternalFormat=s.RG16F,this._glPixelType=s.HALF_FLOAT;break;case qn:this._glFormat=s.RGB,this._glInternalFormat=s.RGB16F,this._glPixelType=s.HALF_FLOAT;break;case Le:this._glFormat=s.RGBA,this._glInternalFormat=s.RGBA16F,this._glPixelType=s.HALF_FLOAT;break;case jn:this._glFormat=s.RGB,this._glInternalFormat=s.RGB32F,this._glPixelType=s.FLOAT;break;case Ie:this._glFormat=s.RGBA,this._glInternalFormat=s.RGBA32F,this._glPixelType=s.FLOAT;break;case ye:this._glFormat=s.RED,this._glInternalFormat=s.R32F,this._glPixelType=s.FLOAT;break;case ui:this._glFormat=s.RG,this._glInternalFormat=s.RG32F,this._glPixelType=s.FLOAT;break;case pt:this._glFormat=s.DEPTH_COMPONENT,this._glInternalFormat=s.DEPTH_COMPONENT32F,this._glPixelType=s.FLOAT;break;case Hs:this._glFormat=s.DEPTH_COMPONENT,this._glInternalFormat=s.DEPTH_COMPONENT16,this._glPixelType=s.UNSIGNED_SHORT;break;case sr:this._glFormat=s.DEPTH_STENCIL,this._glInternalFormat=s.DEPTH24_STENCIL8,this._glPixelType=s.UNSIGNED_INT_24_8;break;case Gs:this._glFormat=s.RGB,this._glInternalFormat=s.R11F_G11F_B10F,this._glPixelType=s.UNSIGNED_INT_10F_11F_11F_REV;break;case sd:this._glFormat=s.RGB,this._glInternalFormat=s.SRGB8,this._glPixelType=s.UNSIGNED_BYTE;break;case as:this._glFormat=s.RGBA,this._glInternalFormat=s.SRGB8_ALPHA8,this._glPixelType=s.UNSIGNED_BYTE;break;case $n:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R8I,this._glPixelType=s.BYTE;break;case no:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R8UI,this._glPixelType=s.UNSIGNED_BYTE;break;case Kn:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R16I,this._glPixelType=s.SHORT;break;case zr:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R16UI,this._glPixelType=s.UNSIGNED_SHORT;break;case Zn:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R32I,this._glPixelType=s.INT;break;case Qn:this._glFormat=s.RED_INTEGER,this._glInternalFormat=s.R32UI,this._glPixelType=s.UNSIGNED_INT;break;case Jn:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG8I,this._glPixelType=s.BYTE;break;case dd:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG8UI,this._glPixelType=s.UNSIGNED_BYTE;break;case el:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG16I,this._glPixelType=s.SHORT;break;case tl:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG16UI,this._glPixelType=s.UNSIGNED_SHORT;break;case sl:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG32I,this._glPixelType=s.INT;break;case il:this._glFormat=s.RG_INTEGER,this._glInternalFormat=s.RG32UI,this._glPixelType=s.UNSIGNED_INT;break;case rl:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA8I,this._glPixelType=s.BYTE;break;case ud:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA8UI,this._glPixelType=s.UNSIGNED_BYTE;break;case al:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA16I,this._glPixelType=s.SHORT;break;case ol:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA16UI,this._glPixelType=s.UNSIGNED_SHORT;break;case nl:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA32I,this._glPixelType=s.INT;break;case ll:this._glFormat=s.RGBA_INTEGER,this._glInternalFormat=s.RGBA32UI,this._glPixelType=s.UNSIGNED_INT;break}this._glCreated=!1}upload(e,t){let s=e.gl;if(!t._needsUpload&&t._needsMipmapsUpload&&t._mipmapsUploaded)return;let i=0,r,a,o=t.numLevels;for(t.array&&!this._glCreated&&s.texStorage3D(s.TEXTURE_2D_ARRAY,o,this._glInternalFormat,t._width,t._height,t._arrayLength);t._levels[i]||i===0;){if(!t._needsUpload&&i===0){i++;continue}else if(i&&(!t._needsMipmapsUpload||!t._mipmaps))break;if(r=t._levels[i],a=1/Math.pow(2,i),i===1&&!t._compressed&&!t._integerFormat&&t._levels.length<o&&(s.generateMipmap(this._glTarget),t._mipmapsUploaded=!0),t._cubemap){let l;if(e._isBrowserInterface(r[0]))for(l=0;l<6;l++){if(!t._levelsUpdated[0][l])continue;let c=r[l];e._isImageBrowserInterface(c)&&(c.width>e.maxCubeMapSize||c.height>e.maxCubeMapSize)&&(c=Wp(c,e.maxCubeMapSize),i===0&&(t._width=c.width,t._height=c.height)),e.setUnpackFlipY(!1),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha),this._glCreated?s.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,0,0,this._glFormat,this._glPixelType,c):s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,this._glInternalFormat,this._glFormat,this._glPixelType,c)}else for(a=1/Math.pow(2,i),l=0;l<6;l++){if(!t._levelsUpdated[0][l])continue;let c=r[l];t._compressed?this._glCreated&&c?s.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,0,0,Math.max(t._width*a,1),Math.max(t._height*a,1),this._glInternalFormat,c):s.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,this._glInternalFormat,Math.max(t._width*a,1),Math.max(t._height*a,1),0,c):(e.setUnpackFlipY(!1),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha),e.setUnpackAlignment(1),this._glCreated&&c?s.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,0,0,Math.max(t._width*a,1),Math.max(t._height*a,1),this._glFormat,this._glPixelType,c):s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+l,i,this._glInternalFormat,Math.max(t._width*a,1),Math.max(t._height*a,1),0,this._glFormat,this._glPixelType,c))}}else if(t._volume)t._compressed?s.compressedTexImage3D(s.TEXTURE_3D,i,this._glInternalFormat,Math.max(t._width*a,1),Math.max(t._height*a,1),Math.max(t._depth*a,1),0,r):(e.setUnpackFlipY(!1),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha),e.setUnpackAlignment(1),s.texImage3D(s.TEXTURE_3D,i,this._glInternalFormat,Math.max(t._width*a,1),Math.max(t._height*a,1),Math.max(t._depth*a,1),0,this._glFormat,this._glPixelType,r));else if(t.array){if(Array.isArray(r)&&t._arrayLength===r.length)if(t._compressed)for(let l=0;l<t._arrayLength;l++)s.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,i,0,0,l,Math.max(Math.floor(t._width*a),1),Math.max(Math.floor(t._height*a),1),1,this._glInternalFormat,r[l]);else{e.setUnpackAlignment(1);for(let l=0;l<t._arrayLength;l++)s.texSubImage3D(s.TEXTURE_2D_ARRAY,i,0,0,l,Math.max(Math.floor(t._width*a),1),Math.max(Math.floor(t._height*a),1),1,this._glFormat,this._glPixelType,r[l])}}else{if(e._isBrowserInterface(r))if(e._isHTMLElementInterface(r)&&e.supportsHtmlTextures){e.setUnpackFlipY(t._flipY),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha);let l=r.getBoundingClientRect(),c=Math.floor(l.width)||t._width,h=Math.floor(l.height)||t._height;s.texElementSubImage2D?((!this._glCreated||t._levelsUpdated[0]||this._elementWidth!==c||this._elementHeight!==h)&&(s.texImage2D(s.TEXTURE_2D,i,this._glInternalFormat,c,h,0,this._glFormat,this._glPixelType,null),this._elementWidth=c,this._elementHeight=h),s.texElementSubImage2D(s.TEXTURE_2D,i,0,0,r,{width:c,height:h})):s.texElementImage2D(s.TEXTURE_2D,this._glInternalFormat,r),i===0&&(t._width=c,t._height=h)}else{e._isImageBrowserInterface(r)&&(r.width>e.maxTextureSize||r.height>e.maxTextureSize)&&(r=Wp(r,e.maxTextureSize),i===0&&(t._width=r.width,t._height=r.height));let l=r.width||r.videoWidth,c=r.height||r.videoHeight;e.setUnpackFlipY(t._flipY),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha),this._glCreated&&t._width===l&&t._height===c&&!e._isImageVideoInterface(r)?s.texSubImage2D(s.TEXTURE_2D,i,0,0,this._glFormat,this._glPixelType,r):(s.texImage2D(s.TEXTURE_2D,i,this._glInternalFormat,this._glFormat,this._glPixelType,r),i===0&&(t._width=l,t._height=c))}else a=1/Math.pow(2,i),t._compressed?this._glCreated&&r?s.compressedTexSubImage2D(s.TEXTURE_2D,i,0,0,Math.max(Math.floor(t._width*a),1),Math.max(Math.floor(t._height*a),1),this._glInternalFormat,r):s.compressedTexImage2D(s.TEXTURE_2D,i,this._glInternalFormat,Math.max(Math.floor(t._width*a),1),Math.max(Math.floor(t._height*a),1),0,r):(e.setUnpackFlipY(!1),e.setUnpackPremultiplyAlpha(t._premultiplyAlpha),e.setUnpackAlignment(1),this._glCreated&&r?s.texSubImage2D(s.TEXTURE_2D,i,0,0,Math.max(t._width*a,1),Math.max(t._height*a,1),this._glFormat,this._glPixelType,r):s.texImage2D(s.TEXTURE_2D,i,this._glInternalFormat,Math.max(t._width*a,1),Math.max(t._height*a,1),0,this._glFormat,this._glPixelType,r));i===0?t._mipmapsUploaded=!1:t._mipmapsUploaded=!0}i++}if(t._needsUpload)if(t._cubemap)for(let l=0;l<6;l++)t._levelsUpdated[0][l]=!1;else t._levelsUpdated[0]=!1;!t._compressed&&!t._integerFormat&&t._mipmaps&&t._needsMipmapsUpload&&t._levels.length===1&&(s.generateMipmap(this._glTarget),t._mipmapsUploaded=!0),t._gpuSize&&t.adjustVramSizeTracking(e._vram,-t._gpuSize),t._gpuSize=t.gpuSize,t.adjustVramSizeTracking(e._vram,t._gpuSize),t.releaseSourceAfterUpload&&t.releaseSources(),this._glCreated=!0}uploadImmediate(e,t){e.isContextLost()||(t._needsUpload||t._needsMipmapsUpload)&&(e.setTexture(t,0),t._needsUpload=!1,t._needsMipmapsUpload=!1)}read(e,t,s,i,r){let a=this.texture;return a.device.readTextureAsync(a,e,t,s,i,r)}write(e,t,s,i,r){let{texture:a}=this,{device:o}=a;return o.setTexture(a,0),o.writeTextureAsync(a,e,t,s,i,r)}copy(e,t){return this.texture.device.copyTextureToTexture(e,this.texture,t)}};var k0=new de,Jd=(n,e,t,s,i)=>{let r=t.impl._glTexture;t.array||t.volume?n.framebufferTextureLayer(n.FRAMEBUFFER,e,r,i,s):n.framebufferTexture2D(n.FRAMEBUFFER,e,t._cubemap?n.TEXTURE_CUBE_MAP_POSITIVE_X+s:n.TEXTURE_2D,r,i)},eu=class{msaaFB;resolveFB;constructor(e,t){this.msaaFB=e,this.resolveFB=t}destroy(e){this.msaaFB&&(e.deleteFramebuffer(this.msaaFB),this.msaaFB=null),this.resolveFB&&(e.deleteFramebuffer(this.resolveFB),this.resolveFB=null)}},rc=class{_glFrameBuffer=null;_glDepthBuffer=null;_glResolveFrameBuffer=null;colorMrtFramebuffers=null;_glMsaaColorBuffers=[];_glMsaaDepthBuffer=null;msaaDepthBufferKey;suppliedColorFramebuffer;_isInitialized=!1;destroy(e){let t=e.gl;this._isInitialized=!1,this._glFrameBuffer&&(this._glFrameBuffer!==this.suppliedColorFramebuffer&&t.deleteFramebuffer(this._glFrameBuffer),this._glFrameBuffer=null),this._glDepthBuffer&&(t.deleteRenderbuffer(this._glDepthBuffer),this._glDepthBuffer=null),this._glResolveFrameBuffer&&(this._glResolveFrameBuffer!==this.suppliedColorFramebuffer&&t.deleteFramebuffer(this._glResolveFrameBuffer),this._glResolveFrameBuffer=null),this._glMsaaColorBuffers.forEach(s=>{t.deleteRenderbuffer(s)}),this._glMsaaColorBuffers.length=0,this.colorMrtFramebuffers?.forEach(s=>{s.destroy(t)}),this.colorMrtFramebuffers=null,this._glMsaaDepthBuffer&&(this._glMsaaDepthBuffer=null,this.msaaDepthBufferKey&&zl(e).release(this.msaaDepthBufferKey)),this.suppliedColorFramebuffer=void 0}get initialized(){return this._isInitialized}init(e,t){let s=e.gl;this._isInitialized=!0;let i=[];if(this.suppliedColorFramebuffer!==void 0)this._glFrameBuffer=this.suppliedColorFramebuffer;else{this._glFrameBuffer=s.createFramebuffer(),e.setFramebuffer(this._glFrameBuffer);let r=t._colorBuffers?.length??0,a=s.COLOR_ATTACHMENT0;for(let l=0;l<r;++l){let c=t.getColorBuffer(l);c&&(c.impl._glTexture||(c._width=Math.min(c.width,e.maxRenderBufferSize),c._height=Math.min(c.height,e.maxRenderBufferSize),e.setTexture(c,0)),Jd(s,a+l,c,t.layer,t.mipLevel),i.push(a+l))}s.drawBuffers(i);let o=t._depthBuffer;if(o||t._depth){let l=t._stencil?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(o)o.impl._glTexture||(o._width=Math.min(o.width,e.maxRenderBufferSize),o._height=Math.min(o.height,e.maxRenderBufferSize),e.setTexture(o,0)),Jd(s,l,o,t.layer,t.mipLevel);else if(!(t._samples>1)){this._glDepthBuffer||(this._glDepthBuffer=s.createRenderbuffer());let h=t._stencil?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT32F;s.bindRenderbuffer(s.RENDERBUFFER,this._glDepthBuffer),s.renderbufferStorage(s.RENDERBUFFER,h,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,l,s.RENDERBUFFER,this._glDepthBuffer),s.bindRenderbuffer(s.RENDERBUFFER,null)}}}if(t._samples>1){this._glResolveFrameBuffer=this._glFrameBuffer,this._glFrameBuffer=s.createFramebuffer(),e.setFramebuffer(this._glFrameBuffer);let r=t._colorBuffers?.length??0;if(this.suppliedColorFramebuffer!==void 0){let a=s.createRenderbuffer();this._glMsaaColorBuffers.push(a);let o=e.backBufferFormat===q?s.RGBA8:s.RGB8;s.bindRenderbuffer(s.RENDERBUFFER,a),s.renderbufferStorageMultisample(s.RENDERBUFFER,t._samples,o,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,a)}else for(let a=0;a<r;++a){let o=t.getColorBuffer(a);if(o){let l=s.createRenderbuffer();this._glMsaaColorBuffers.push(l),s.bindRenderbuffer(s.RENDERBUFFER,l),s.renderbufferStorageMultisample(s.RENDERBUFFER,t._samples,o.impl._glInternalFormat,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+a,s.RENDERBUFFER,l)}}if(t._depth){let a=t._stencil?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT32F,o=t._stencil?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,l,c=t._depthBuffer;c&&(l=`${c.id}:${t.getLayer(c)}:${t.width}:${t.height}:${t._samples}:${a}:${o}`,this._glMsaaDepthBuffer=zl(e).get(l)),this._glMsaaDepthBuffer||(this._glMsaaDepthBuffer=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,this._glMsaaDepthBuffer),s.renderbufferStorageMultisample(s.RENDERBUFFER,t._samples,a,t.width,t.height),this._glMsaaDepthBuffer.destroy=function(){s.deleteRenderbuffer(this)},c&&zl(e).set(l,this._glMsaaDepthBuffer)),this.msaaDepthBufferKey=l,s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,this._glMsaaDepthBuffer)}r>1&&(this._createMsaaMrtFramebuffers(e,t,r),e.setFramebuffer(this._glFrameBuffer),s.drawBuffers(i))}}_createMsaaMrtFramebuffers(e,t,s){let i=e.gl;this.colorMrtFramebuffers=[];for(let r=0;r<s;++r){let a=t.getColorBuffer(r),o=i.createFramebuffer();e.setFramebuffer(o);let l=this._glMsaaColorBuffers[r];i.bindRenderbuffer(i.RENDERBUFFER,l),i.renderbufferStorageMultisample(i.RENDERBUFFER,t._samples,a.impl._glInternalFormat,t.width,t.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,l),i.drawBuffers([i.COLOR_ATTACHMENT0]);let c=i.createFramebuffer();e.setFramebuffer(c),Jd(i,i.COLOR_ATTACHMENT0,a,t.layer,0),this.colorMrtFramebuffers[r]=new eu(o,c)}}_checkFbo(e,t,s=""){let i=t._colorBuffers?.map(f=>f?.format??-1).join(",")??"",r=t._depth?t._depthBuffer?`dt${t._depthBuffer.format}`:t._stencil?"ds":"d":"",a=`${s}:${i}:${r}:${t._samples}`,o=k0.get(e,()=>{let f=new Set;return f.loseContext=()=>f.clear(),f});if(o.has(a))return;let l=e.gl,c=l.checkFramebufferStatus(l.FRAMEBUFFER),h;switch(c){case l.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:h="FRAMEBUFFER_INCOMPLETE_ATTACHMENT";break;case l.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:h="FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";break;case l.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:h="FRAMEBUFFER_INCOMPLETE_DIMENSIONS";break;case l.FRAMEBUFFER_UNSUPPORTED:h="FRAMEBUFFER_UNSUPPORTED";break}c===l.FRAMEBUFFER_COMPLETE&&o.add(a)}loseContext(){this._glFrameBuffer=null,this._glDepthBuffer=null,this._glResolveFrameBuffer=null,this._glMsaaColorBuffers.length=0,this._glMsaaDepthBuffer=null,this.msaaDepthBufferKey=void 0,this.colorMrtFramebuffers=null,this.suppliedColorFramebuffer=void 0,this._isInitialized=!1}internalResolve(e,t,s,i,r){e.setScissor(0,0,i.width,i.height);let a=e.gl;a.bindFramebuffer(a.READ_FRAMEBUFFER,t),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,s),a.blitFramebuffer(0,0,i.width,i.height,0,0,i.width,i.height,r,a.NEAREST)}resolve(e,t,s,i){let r=e.gl;if(this.colorMrtFramebuffers){if(s)for(let a=0;a<this.colorMrtFramebuffers.length;a++){let o=this.colorMrtFramebuffers[a];this.internalResolve(e,o.msaaFB,o.resolveFB,t,r.COLOR_BUFFER_BIT)}i&&this.internalResolve(e,this._glFrameBuffer,this._glResolveFrameBuffer,t,r.DEPTH_BUFFER_BIT)}else{let a=!!e.defaultFramebuffer&&this._glResolveFrameBuffer===e.defaultFramebuffer;s&&a&&He.visionos&&(e.resolveMsaaColorToXrFramebufferViaQuads(this._glFrameBuffer,this._glResolveFrameBuffer,t.width,t.height),s=!1),(s||i)&&this.internalResolve(e,this._glFrameBuffer,this._glResolveFrameBuffer,t,(s?r.COLOR_BUFFER_BIT:0)|(i?r.DEPTH_BUFFER_BIT:0))}r.bindFramebuffer(r.FRAMEBUFFER,this._glFrameBuffer)}};var ac=class{availablePBOs=[];pendingPBOs=[];constructor(e){this.uploadStream=e,this.useSingleBuffer=e.useSingleBuffer}destroy(){let e=this.uploadStream.device.gl;this.availablePBOs.forEach(t=>e.deleteBuffer(t.pbo)),this.pendingPBOs.forEach(t=>{t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.pbo)})}_onDeviceLost(){this.availablePBOs.length=0,this.pendingPBOs.length=0}update(e){let t=this.uploadStream.device.gl,s=this.pendingPBOs;for(let r=s.length-1;r>=0;r--){let a=s[r],o=t.clientWaitSync(a.sync,0,0);(o===t.CONDITION_SATISFIED||o===t.ALREADY_SIGNALED)&&(t.deleteSync(a.sync),this.availablePBOs.push({pbo:a.pbo,size:a.size}),s.splice(r,1))}let i=this.availablePBOs;for(let r=i.length-1;r>=0;r--)i[r].size<e&&(t.deleteBuffer(i[r].pbo),i.splice(r,1))}upload(e,t,s,i){this.useSingleBuffer?this.uploadDirect(e,t,s,i):this.uploadPBO(e,t,s,i)}uploadDirect(e,t,s,i){let r=this.uploadStream.device,a=r.gl,o=t.impl;r.setTexture(t,0),r.activeTexture(0),r.bindTexture(t),r.setUnpackFlipY(!1),r.setUnpackPremultiplyAlpha(!1),r.setUnpackAlignment(e.BYTES_PER_ELEMENT);let l=e;if(o._glPixelType===a.UNSIGNED_BYTE&&e.BYTES_PER_ELEMENT!==1){let c=i*e.BYTES_PER_ELEMENT;l=new Uint8Array(e.buffer,e.byteOffset,c)}a.texImage2D(a.TEXTURE_2D,0,o._glInternalFormat,t.width,t.height,0,o._glFormat,o._glPixelType,l),o._glCreated=!0}uploadPBO(e,t,s,i){let r=this.uploadStream.device,a=r.gl,o=t.width,l=i*e.BYTES_PER_ELEMENT;this.update(l);let c=s/o,h=i/o,f=this.availablePBOs.pop()??{pbo:a.createBuffer(),size:l};a.bindBuffer(a.PIXEL_UNPACK_BUFFER,f.pbo),a.bufferData(a.PIXEL_UNPACK_BUFFER,l,a.STREAM_DRAW),a.bufferSubData(a.PIXEL_UNPACK_BUFFER,0,new Uint8Array(e.buffer,e.byteOffset,l)),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null),r.setTexture(t,0),r.activeTexture(0),r.bindTexture(t),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,f.pbo),r.setUnpackFlipY(!1),r.setUnpackPremultiplyAlpha(!1),r.setUnpackAlignment(e.BYTES_PER_ELEMENT),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0);let d=t.impl;a.texSubImage2D(a.TEXTURE_2D,0,0,c,o,h,d._glFormat,d._glPixelType,0),a.bindBuffer(a.PIXEL_UNPACK_BUFFER,null);let u=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);this.pendingPBOs.push({pbo:f.pbo,size:l,sync:u}),a.flush()}};var oc=class{_presentationLayer=null;_graphicsBinding=null;_cameraFbSource=null;_cameraFbDest=null;constructor(e){this.xrBridge=e}destroy(e){this._graphicsBinding=null,this._presentationLayer=null,this._deleteCameraFramebuffers(e)}_deleteCameraFramebuffers(e){if(this._cameraFbSource){let t=e.gl;t.deleteFramebuffer(this._cameraFbSource),this._cameraFbSource=null,t.deleteFramebuffer(this._cameraFbDest),this._cameraFbDest=null}}beginFrame(e,t){let s=e.session.renderState.baseLayer;this.xrBridge.device.defaultFramebuffer=s?s.framebuffer:null}endFrame(){this.xrBridge.device.defaultFramebuffer=null}get presentationLayer(){return this._presentationLayer}get graphicsBinding(){return this._graphicsBinding}getFramebufferSize(e,t){let s=e.session.renderState.baseLayer;if(!s){t.set(0,0);return}t.set(s.framebufferWidth,s.framebufferHeight)}getViewport(e,t){let s=e.session.renderState.baseLayer;return s?s.getViewport(t):{x:0,y:0,width:0,height:0}}attachPresentation(e,t){let s=this.xrBridge.device;if(this._presentationLayer=this._createLayer(e,t.framebufferScaleFactor),window.XRWebGLBinding)try{this._graphicsBinding=new XRWebGLBinding(e,s.gl)}catch(i){this.xrBridge._onBindingError?.(i)}e.updateRenderState({baseLayer:this._presentationLayer,depthNear:t.depthNear,depthFar:t.depthFar})}_createLayer(e,t){return new XRWebGLLayer(e,this.xrBridge.device.gl,{alpha:!0,depth:!0,stencil:!0,framebufferScaleFactor:t,antialias:!1})}setFramebufferScaleFactor(e){let t=this.xrBridge._session,s=this._presentationLayer;if(!t||!s)return;let i;try{i=this._createLayer(t,e)}catch(r){this.xrBridge._onBindingError?.(r);return}(s.fixedFoveation??null)!==null&&(i.fixedFoveation??null)!==null&&(i.fixedFoveation=s.fixedFoveation),this._presentationLayer=i,t.updateRenderState({baseLayer:i})}releasePresentation(){this._graphicsBinding=null}syncCameraColorTexture(e,t){if(!this._graphicsBinding)return;let s=this.xrBridge.device,i=s.gl,r=this._graphicsBinding.getCameraImage(e);if(i.bindTexture(i.TEXTURE_2D,s.textureUnits[s.textureUnit][0]),!r)return;t.impl._glTexture||s.setTexture(t,0),this._cameraFbSource||(this._cameraFbSource=i.createFramebuffer(),this._cameraFbDest=i.createFramebuffer());let a=e.width,o=e.height;s.setFramebuffer(this._cameraFbSource),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0),s.setFramebuffer(this._cameraFbDest),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t.impl._glTexture,0),i.bindFramebuffer(i.READ_FRAMEBUFFER,this._cameraFbSource),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,this._cameraFbDest),i.blitFramebuffer(0,o,a,0,0,0,a,o,i.COLOR_BUFFER_BIT,i.NEAREST),s.setFramebuffer(s.defaultFramebuffer)}syncCameraDepthTexture(e,t,s){if(!e?.texture)return;let i=this.xrBridge.device.gl;switch(t.impl._glTexture=e.texture,e.textureType==="texture-array"?t.impl._glTarget=i.TEXTURE_2D_ARRAY:t.impl._glTarget=i.TEXTURE_2D,s){case ye:t.impl._glInternalFormat=i.R32F,t.impl._glPixelType=i.FLOAT,t.impl._glFormat=i.RED;break;case pt:t.impl._glInternalFormat=i.DEPTH_COMPONENT16,t.impl._glPixelType=i.UNSIGNED_SHORT,t.impl._glFormat=i.DEPTH_COMPONENT;break}t.impl._glCreated=!0}onGraphicsDeviceLost(){let e=this.xrBridge._session;if(!e)return;let t=e.renderState;this._graphicsBinding=null,this._presentationLayer=null,this._cameraFbSource=null,this._cameraFbDest=null,e.updateRenderState({baseLayer:this._presentationLayer,depthNear:t.depthNear,depthFar:t.depthFar})}onGraphicsDeviceRestored(){let e=this.xrBridge;if(!e._session)return;let t=e.device,s=e.eventHandler;setTimeout(()=>{e._session&&t.gl.makeXRCompatible().then(()=>{if(!e._session)return;let i=e._session.renderState;e.attachPresentation(e._session,{framebufferScaleFactor:e._framebufferScaleFactor,depthNear:i.depthNear,depthFar:i.depthFar,onBindingError:e._onBindingError})}).catch(i=>{s.fire("error",i)})},0)}};var V0={type:cs,base:0,count:6,indexed:!0},G0=`
	attribute vec2 vertex_position;
	varying vec2 pcTexCoord;
	void main() {
		gl_Position = vec4(vertex_position, 0.0, 1.0);
		pcTexCoord = vertex_position * 0.5 + 0.5;
	}
`,H0=`
	uniform sampler2D pcSource;
	varying vec2 pcTexCoord;
	void main() {
		gl_FragColor = texture2D(pcSource, pcTexCoord);
	}
`,nc=class{_device;_shader=null;_scratchTex=null;_scratchRt=null;_sourceId=null;constructor(e){this._device=e}_getShader(){if(!this._shader){let e=this._device;this._shader=new As(e,tt.createDefinition(e,{name:"XrMsaaCopy",attributes:{vertex_position:k},vertexCode:G0,fragmentCode:H0})),this._sourceId=e.scope.resolve("pcSource")}return this._shader}_ensureScratch(e,t){let s=this._device;this._scratchTex&&(this._scratchTex.width!==e||this._scratchTex.height!==t)&&(this._scratchRt.destroy(),this._scratchRt=null,this._scratchTex.destroy(),this._scratchTex=null),this._scratchTex||(this._scratchTex=V.createDataTexture2D(s,"XrMsaaScratch",e,t,s.backBufferFormat),this._scratchRt=new Z({colorBuffer:this._scratchTex,depth:!1,stencil:!1})),this._scratchRt.impl.initialized||this._scratchRt.impl.init(s,this._scratchRt)}copy(e,t,s,i){this._ensureScratch(s,i);let r=this._device,a=r.gl;a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,this._scratchRt.impl._glFrameBuffer),a.blitFramebuffer(0,0,s,i,0,0,s,i,a.COLOR_BUFFER_BIT,a.NEAREST),r.setDrawStates(se.NOBLEND,ze.NODEPTH),r.setFramebuffer(t),r.setShader(this._getShader()),r.clearVertexBuffer(),r.setVertexBuffer(r.quadVertexBuffer),this._sourceId.setValue(this._scratchTex);let{vx:o,vy:l,vw:c,vh:h,sx:f,sy:d,sw:u,sh:m}=r;r.setViewport(0,0,s,i),r.setScissor(0,0,s,i),r.draw(V0,r.quadIndexBuffer),r.setViewport(o,l,c,h),r.setScissor(f,d,u,m),r.setFramebuffer(e)}destroy(){this._shader?.destroy(),this._shader=null,this._scratchRt?.destroy(),this._scratchRt=null,this._scratchTex?.destroy(),this._scratchTex=null,this._sourceId=null}};var z0={type:cs,base:0,count:6,indexed:!0},W0=`
	attribute vec2 vertex_position;
	varying vec2 pcTexCoord;
	void main() {
		gl_Position = vec4(vertex_position, 0.0, 1.0);
		pcTexCoord = vertex_position * 0.5 + 0.5;
	}
`,X0=`
	uniform sampler2D pcSource;
	uniform vec3 pcSourceLevel;
	varying vec2 pcTexCoord;
	vec4 tap(float x, float y) {
		return texture2DLod(pcSource, pcTexCoord + vec2(x, y) * pcSourceLevel.xy, pcSourceLevel.z);
	}
	void main() {
		gl_FragColor = tap(0.0, 0.0) * 0.125 +
			(tap(-2.0, 2.0) + tap(2.0, 2.0) + tap(-2.0, -2.0) + tap(2.0, -2.0)) * 0.03125 +
			(tap(0.0, 2.0) + tap(-2.0, 0.0) + tap(2.0, 0.0) + tap(0.0, -2.0)) * 0.0625 +
			(tap(-1.0, 1.0) + tap(1.0, 1.0) + tap(-1.0, -1.0) + tap(1.0, -1.0)) * 0.125;
	}
`,lc=class{_device;_shader=null;_sourceId=null;_sourceLevelId=null;_sourceLevel=new Float32Array(3);_scratch=new Map;_levelFramebuffer=null;_allocated=new WeakSet;constructor(e){this._device=e}destroy(){this._shader?.destroy(),this._shader=null,this._scratch.forEach(e=>this._destroyScratch(e)),this._scratch.clear(),this._levelFramebuffer&&(this._device.gl.deleteFramebuffer(this._levelFramebuffer),this._levelFramebuffer=null)}loseContext(){this._scratch.forEach(e=>{e.framebuffer=null}),this._levelFramebuffer=null,this._allocated=new WeakSet}_destroyScratch(e){e.texture.destroy(),e.framebuffer&&this._device.gl.deleteFramebuffer(e.framebuffer)}_getShader(){if(!this._shader){let e=this._device;this._shader=new As(e,tt.createDefinition(e,{name:"MipmapGaussian",attributes:{vertex_position:k},vertexCode:W0,fragmentCode:X0})),this._sourceId=e.scope.resolve("pcSource"),this._sourceLevelId=e.scope.resolve("pcSourceLevel")}return this._shader}_getScratch(e){let t=this._device,s=t.gl,i=Math.max(1,e.width>>1),r=Math.max(1,e.height>>1),a=this._scratch.get(e.format);return(!a||a.texture.width<i||a.texture.height<r)&&(a&&this._destroyScratch(a),a={texture:new V(t,{name:"MipmapScratch",width:Math.max(i,a?.texture.width??0),height:Math.max(r,a?.texture.height??0),format:e.format,mipmaps:!1,minFilter:0,magFilter:0,addressU:1,addressV:1}),framebuffer:null},this._scratch.set(e.format,a)),a.framebuffer||(t.setTexture(a.texture,t.maxCombinedTextures-1),a.framebuffer=s.createFramebuffer(),s.bindFramebuffer(s.FRAMEBUFFER,a.framebuffer),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,a.texture.impl._glTexture,0),t.activeFramebuffer=a.framebuffer),a}generate(e){let t=this._device,s=t.gl,i=e.impl._glTexture;t.activeTexture(t.maxCombinedTextures-1),t.bindTexture(e),e.impl.dirtyParameterFlags&&(t.setTextureParameters(e),e.impl.dirtyParameterFlags=0),this._allocated.has(i)||(s.generateMipmap(s.TEXTURE_2D),this._allocated.add(i)),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);let r=t.renderTarget;t.renderTarget=null;let a=t.activeFramebuffer,{vx:o,vy:l,vw:c,vh:h,sx:f,sy:d,sw:u,sh:m}=t,p=this._getScratch(e);this._levelFramebuffer??(this._levelFramebuffer=s.createFramebuffer()),t.setDrawStates(se.NOBLEND,ze.NODEPTH),t.setShader(this._getShader());let _=$e.calcMipLevelsCount(e.width,e.height),g=e.width,T=e.height;for(let E=1;E<_;E++)this._sourceLevel[0]=1/g,this._sourceLevel[1]=1/T,this._sourceLevel[2]=E-1,g=Math.max(1,g>>1),T=Math.max(1,T>>1),this._sourceId.setValue(e),this._sourceLevelId.setValue(this._sourceLevel),t.setFramebuffer(p.framebuffer),t.setViewport(0,0,g,T),t.setScissor(0,0,g,T),t.setVertexBuffer(t.quadVertexBuffer),t.draw(z0,t.quadIndexBuffer),s.bindFramebuffer(s.READ_FRAMEBUFFER,p.framebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,this._levelFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,i,E),s.blitFramebuffer(0,0,g,T,0,0,g,T,s.COLOR_BUFFER_BIT,s.NEAREST),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,null,0),s.bindFramebuffer(s.FRAMEBUFFER,p.framebuffer);e.propertyChanged(_r|ia|ra|aa),s.bindFramebuffer(s.FRAMEBUFFER,a),t.activeFramebuffer=a,t.setViewport(o,l,c,h),t.setScissor(f,d,u,m),t.renderTarget=r}};var tu=class{renderVersion;queries=[];destroy(e){this.queries.forEach(t=>e.deleteQuery(t)),this.queries=null}},cc=class extends Yl{device;freeQueries=[];frameQueries=[];previousFrameQueries=[];timings=[];constructor(e){super(),this.device=e,this.ext=e.extDisjointTimerQuery}destroy(){this.invalidateTimings(),this.freeQueries.forEach(e=>this.device.gl.deleteQuery(e)),this.frameQueries.forEach(e=>this.device.gl.deleteQuery(e)),this.previousFrameQueries.forEach(e=>e.destroy(this.device.gl)),this.freeQueries=null,this.frameQueries=null,this.previousFrameQueries=null}loseContext(){super.loseContext(),this.freeQueries=[],this.frameQueries=[],this.previousFrameQueries=[]}restoreContext(){this.ext=this.device.extDisjointTimerQuery}getQuery(){return this.freeQueries.pop()??this.device.gl.createQuery()}start(e){if(this.ext){let t=this.getSlot(e),s=this.getQuery();return this.frameQueries[t]=s,this.device.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,s),t}}end(e){e!==void 0&&this.device.gl.endQuery(this.ext.TIME_ELAPSED_EXT)}frameStart(){this.processEnableRequest(),this._enabled&&(this.frameGPUMarkerSlot=this.start("GpuFrame"))}frameEnd(){this._enabled&&this.end(this.frameGPUMarkerSlot)}request(){if(this._enabled){let e=this.ext,t=this.device.gl,s=this.device.renderVersion,i=this.frameQueries;if(i.length>0){this.frameQueries=[];let r=new tu;r.queries=i,r.renderVersion=s,this.previousFrameQueries.push(r)}if(this.previousFrameQueries.length>0){let r=this.previousFrameQueries[0],a=r.queries,o=a[a.length-1],l=t.getQueryParameter(o,t.QUERY_RESULT_AVAILABLE),c=t.getParameter(e.GPU_DISJOINT_EXT);if(l&&!c){this.previousFrameQueries.shift();let h=this.timings;h.length=0;for(let f=0;f<a.length;f++){let d=a[f],u=t.getQueryParameter(d,t.QUERY_RESULT);h[f]=u*1e-6,this.freeQueries.push(d)}this.report(r.renderVersion,h)}if(c){this.previousFrameQueries.forEach(h=>{this.report(h.renderVersion,null),h.destroy(t)}),this.previousFrameQueries.length=0,this.invalidateTimings(),this.frameAllocations.length=0;return}}super.request(s)}}};var pa=new se,Y0=8,q0=new Float32Array(4),j0=new Int32Array(4),$0=new Uint32Array(4),Eo={flags:0,color:[0,0,0,1],depth:1,stencil:0},K0=n=>{switch(n){case zt:return 1;case ir:return 2;default:return 0}},_a=[],Z0=new Set([ye,ui,Ie]),Q0=new Set(["EXT_color_buffer_float","EXT_texture_filter_anisotropic","WEBGL_debug_renderer_info"]),Xp={maxTextureSize:4096,maxCubeMapSize:4096,maxRenderBufferSize:8192,maxTextures:16,maxCombinedTextures:32,maxVertexTextures:16,vertexUniformsCount:256,fragmentUniformsCount:256,maxColorAttachments:4,maxVolumeSize:2048,maxAnisotropy:16,maxSamples:4},J0=100,fc=class extends Vl{gl;_precompileRenderTargets=new Map;_defaultFramebuffer=null;_defaultFramebufferChanged=!1;_xrMsaaCopy=null;_mipmapRenderer=null;_readbackCopies=new Set;extColorBufferFloat=null;extColorBufferHalfFloat=null;extDebugRendererInfo=null;extTextureFloatLinear=null;extFloatBlend=null;extBlendFuncExtended=null;extDrawBuffersIndexed=null;extTextureFilterAnisotropic=null;extParallelShaderCompile=null;extProvokingVertex=null;extMultiDraw=null;extCompressedTextureETC1=null;extCompressedTextureETC=null;extCompressedTexturePVRTC=null;extCompressedTextureS3TC=null;extCompressedTextureS3TC_SRGB=null;extCompressedTextureATC=null;extCompressedTextureASTC=null;extTextureCompressionBPTC=null;_extDisjointTimerQuery=null;constructor(e,t={}){super(e,t),t=this.initOptions,this.initTextureUnits(),this.contextLost=!1,this._contextLostHandler=f=>{f.preventDefault(),this.loseContext()},this._contextRestoredHandler=()=>{this.restoreContext()};let s=typeof navigator<"u"&&navigator.userAgent;if(this.forceDisableMultisampling=s&&s.includes("AppleWebKit")&&(s.includes("Version/15.4")||s.includes("OS 15_4")),this.forceDisableMultisampling&&(t.antialias=!1),He.browserName==="firefox"){let d=(typeof navigator<"u"?navigator.userAgent:"").match(/Firefox\/(\d+(\.\d+)*)/),u=d?d[1]:null;if(u){let m=parseFloat(u);(He.name==="windows"&&(m>=120||m===115)||He.name==="android"&&m>=132)&&(t.antialias=!1)}}this.backBufferAntialias=t.antialias??!1,t.antialias=!1;let i=t.gl??e.getContext("webgl2",t);if(!i)throw new Error("WebGL not supported");this.gl=i,this.isWebGL2=!0,this._deviceType=pp,this.platformChunksGLSL=Hp,this.precompileNeedsWarmup=!0,this.updateBackbufferFormat(null);let r=He.browserName==="safari";e.addEventListener("webglcontextlost",this._contextLostHandler,!1),e.addEventListener("webglcontextrestored",this._contextRestoredHandler,!1),this.initializeExtensions(),this.initializeCapabilities(),this.initializeRenderState(),this.initializeContextCaches(),this.createBackbuffer(null),this.dynamicBuffers=new tc(this),this.supportsImageBitmap=!r&&typeof ImageBitmap<"u",this._samplerTypes=new Set([i.SAMPLER_2D,i.SAMPLER_CUBE,i.UNSIGNED_INT_SAMPLER_2D,i.INT_SAMPLER_2D,i.SAMPLER_2D_SHADOW,i.SAMPLER_CUBE_SHADOW,i.SAMPLER_3D,i.INT_SAMPLER_3D,i.UNSIGNED_INT_SAMPLER_3D,i.SAMPLER_2D_ARRAY,i.INT_SAMPLER_2D_ARRAY,i.UNSIGNED_INT_SAMPLER_2D_ARRAY]),this.glAddress=[i.REPEAT,i.CLAMP_TO_EDGE,i.MIRRORED_REPEAT],this.glBlendEquation=[i.FUNC_ADD,i.FUNC_SUBTRACT,i.FUNC_REVERSE_SUBTRACT,i.MIN,i.MAX],this.glBlendFunctionColor=[i.ZERO,i.ONE,i.SRC_COLOR,i.ONE_MINUS_SRC_COLOR,i.DST_COLOR,i.ONE_MINUS_DST_COLOR,i.SRC_ALPHA,i.SRC_ALPHA_SATURATE,i.ONE_MINUS_SRC_ALPHA,i.DST_ALPHA,i.ONE_MINUS_DST_ALPHA,i.CONSTANT_COLOR,i.ONE_MINUS_CONSTANT_COLOR,this.extBlendFuncExtended?.SRC1_COLOR_WEBGL,this.extBlendFuncExtended?.ONE_MINUS_SRC1_COLOR_WEBGL,this.extBlendFuncExtended?.SRC1_ALPHA_WEBGL,this.extBlendFuncExtended?.ONE_MINUS_SRC1_ALPHA_WEBGL],this.glBlendFunctionAlpha=[i.ZERO,i.ONE,i.SRC_COLOR,i.ONE_MINUS_SRC_COLOR,i.DST_COLOR,i.ONE_MINUS_DST_COLOR,i.SRC_ALPHA,i.SRC_ALPHA_SATURATE,i.ONE_MINUS_SRC_ALPHA,i.DST_ALPHA,i.ONE_MINUS_DST_ALPHA,i.CONSTANT_ALPHA,i.ONE_MINUS_CONSTANT_ALPHA,this.extBlendFuncExtended?.SRC1_COLOR_WEBGL,this.extBlendFuncExtended?.ONE_MINUS_SRC1_COLOR_WEBGL,this.extBlendFuncExtended?.SRC1_ALPHA_WEBGL,this.extBlendFuncExtended?.ONE_MINUS_SRC1_ALPHA_WEBGL],this.glComparison=[i.NEVER,i.LESS,i.EQUAL,i.LEQUAL,i.GREATER,i.NOTEQUAL,i.GEQUAL,i.ALWAYS],this.glStencilOp=[i.KEEP,i.ZERO,i.REPLACE,i.INCR,i.INCR_WRAP,i.DECR,i.DECR_WRAP,i.INVERT],this.glClearFlag=[0,i.COLOR_BUFFER_BIT,i.DEPTH_BUFFER_BIT,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.STENCIL_BUFFER_BIT,i.STENCIL_BUFFER_BIT|i.COLOR_BUFFER_BIT,i.STENCIL_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.STENCIL_BUFFER_BIT|i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT],this.glCull=[0,i.BACK,i.FRONT,i.FRONT_AND_BACK],this.glFrontFace=[i.CCW,i.CW],this.glFilter=[i.NEAREST,i.LINEAR,i.NEAREST_MIPMAP_NEAREST,i.NEAREST_MIPMAP_LINEAR,i.LINEAR_MIPMAP_NEAREST,i.LINEAR_MIPMAP_LINEAR],this.glPrimitive=[i.POINTS,i.LINES,i.LINE_LOOP,i.LINE_STRIP,i.TRIANGLES,i.TRIANGLE_STRIP,i.TRIANGLE_FAN],this.glType=[i.BYTE,i.UNSIGNED_BYTE,i.SHORT,i.UNSIGNED_SHORT,i.INT,i.UNSIGNED_INT,i.FLOAT,i.HALF_FLOAT],this.pcUniformType={},this.pcUniformType[i.BOOL]=Ws,this.pcUniformType[i.INT]=Je,this.pcUniformType[i.FLOAT]=w,this.pcUniformType[i.FLOAT_VEC2]=Ye,this.pcUniformType[i.FLOAT_VEC3]=Q,this.pcUniformType[i.FLOAT_VEC4]=Re,this.pcUniformType[i.INT_VEC2]=qt,this.pcUniformType[i.INT_VEC3]=ot,this.pcUniformType[i.INT_VEC4]=jt,this.pcUniformType[i.BOOL_VEC2]=pi,this.pcUniformType[i.BOOL_VEC3]=_i,this.pcUniformType[i.BOOL_VEC4]=gi,this.pcUniformType[i.FLOAT_MAT2]=mr,this.pcUniformType[i.FLOAT_MAT3]=ds,this.pcUniformType[i.FLOAT_MAT4]=Be,this.pcUniformType[i.SAMPLER_2D]=tp,this.pcUniformType[i.SAMPLER_CUBE]=sp,this.pcUniformType[i.UNSIGNED_INT]=Lt,this.pcUniformType[i.UNSIGNED_INT_VEC2]=us,this.pcUniformType[i.UNSIGNED_INT_VEC3]=ms,this.pcUniformType[i.UNSIGNED_INT_VEC4]=ps,this.pcUniformType[i.SAMPLER_2D_SHADOW]=ip,this.pcUniformType[i.SAMPLER_CUBE_SHADOW]=rp,this.pcUniformType[i.SAMPLER_2D_ARRAY]=op,this.pcUniformType[i.SAMPLER_3D]=ap,this.pcUniformType[i.INT_SAMPLER_2D]=np,this.pcUniformType[i.UNSIGNED_INT_SAMPLER_2D]=lp,this.pcUniformType[i.INT_SAMPLER_CUBE]=cp,this.pcUniformType[i.UNSIGNED_INT_SAMPLER_2D]=hp,this.pcUniformType[i.INT_SAMPLER_3D]=fp,this.pcUniformType[i.UNSIGNED_INT_SAMPLER_3D]=dp,this.pcUniformType[i.INT_SAMPLER_2D_ARRAY]=up,this.pcUniformType[i.UNSIGNED_INT_SAMPLER_2D_ARRAY]=mp,this.targetToSlot={},this.targetToSlot[i.TEXTURE_2D]=0,this.targetToSlot[i.TEXTURE_CUBE_MAP]=1,this.targetToSlot[i.TEXTURE_3D]=2,this.targetToSlot[i.TEXTURE_2D_ARRAY]=3;let a,o,l,c,h;this.commitFunction=[],this.commitFunction[Ws]=function(f,d){f.value!==d&&(i.uniform1i(f.locationId,d),f.value=d)},this.commitFunction[Je]=this.commitFunction[Ws],this.commitFunction[w]=function(f,d){f.value!==d&&(i.uniform1f(f.locationId,d),f.value=d)},this.commitFunction[Ye]=function(f,d){h=f.value,a=d[0],o=d[1],(h[0]!==a||h[1]!==o)&&(i.uniform2fv(f.locationId,d),h[0]=a,h[1]=o)},this.commitFunction[Q]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],(h[0]!==a||h[1]!==o||h[2]!==l)&&(i.uniform3fv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l)},this.commitFunction[Re]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],c=d[3],(h[0]!==a||h[1]!==o||h[2]!==l||h[3]!==c)&&(i.uniform4fv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l,h[3]=c)},this.commitFunction[qt]=function(f,d){h=f.value,a=d[0],o=d[1],(h[0]!==a||h[1]!==o)&&(i.uniform2iv(f.locationId,d),h[0]=a,h[1]=o)},this.commitFunction[pi]=this.commitFunction[qt],this.commitFunction[ot]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],(h[0]!==a||h[1]!==o||h[2]!==l)&&(i.uniform3iv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l)},this.commitFunction[_i]=this.commitFunction[ot],this.commitFunction[jt]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],c=d[3],(h[0]!==a||h[1]!==o||h[2]!==l||h[3]!==c)&&(i.uniform4iv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l,h[3]=c)},this.commitFunction[gi]=this.commitFunction[jt],this.commitFunction[mr]=function(f,d){i.uniformMatrix2fv(f.locationId,!1,d)},this.commitFunction[ds]=function(f,d){i.uniformMatrix3fv(f.locationId,!1,d)},this.commitFunction[Be]=function(f,d){i.uniformMatrix4fv(f.locationId,!1,d)},this.commitFunction[Si]=function(f,d){i.uniform1fv(f.locationId,d)},this.commitFunction[Ti]=function(f,d){i.uniform2fv(f.locationId,d)},this.commitFunction[Ei]=function(f,d){i.uniform3fv(f.locationId,d)},this.commitFunction[ea]=function(f,d){i.uniform4fv(f.locationId,d)},this.commitFunction[Lt]=function(f,d){f.value!==d&&(i.uniform1ui(f.locationId,d),f.value=d)},this.commitFunction[us]=function(f,d){h=f.value,a=d[0],o=d[1],(h[0]!==a||h[1]!==o)&&(i.uniform2uiv(f.locationId,d),h[0]=a,h[1]=o)},this.commitFunction[ms]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],(h[0]!==a||h[1]!==o||h[2]!==l)&&(i.uniform3uiv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l)},this.commitFunction[ps]=function(f,d){h=f.value,a=d[0],o=d[1],l=d[2],c=d[3],(h[0]!==a||h[1]!==o||h[2]!==l||h[3]!==c)&&(i.uniform4uiv(f.locationId,d),h[0]=a,h[1]=o,h[2]=l,h[3]=c)},this.commitFunction[_s]=function(f,d){i.uniform1iv(f.locationId,d)},this.commitFunction[xi]=function(f,d){i.uniform1uiv(f.locationId,d)},this.commitFunction[vi]=this.commitFunction[_s],this.commitFunction[gs]=function(f,d){i.uniform2iv(f.locationId,d)},this.commitFunction[Ci]=function(f,d){i.uniform2uiv(f.locationId,d)},this.commitFunction[Ai]=this.commitFunction[gs],this.commitFunction[Ss]=function(f,d){i.uniform3iv(f.locationId,d)},this.commitFunction[Ri]=function(f,d){i.uniform3uiv(f.locationId,d)},this.commitFunction[yi]=this.commitFunction[Ss],this.commitFunction[pr]=function(f,d){i.uniform4iv(f.locationId,d)},this.commitFunction[ta]=function(f,d){i.uniform4uiv(f.locationId,d)},this.commitFunction[sa]=this.commitFunction[pr],this.commitFunction[vl]=function(f,d){i.uniformMatrix4fv(f.locationId,!1,d)},this.constantTexSource=this.scope.resolve("source"),this.postInit()}postInit(){super.postInit(),this.gpuProfiler=new cc(this)}destroy(){super.destroy();for(let t of[...this._readbackCopies])t.abandon();let e=this.gl;this.feedback&&e.deleteTransformFeedback(this.feedback),this.clearVertexArrayObjectCache(),this._xrMsaaCopy?.destroy(),this._xrMsaaCopy=null,this._mipmapRenderer?.destroy(),this._mipmapRenderer=null,this._precompileRenderTargets.forEach(t=>{t.destroyTextureBuffers(),t.destroy()}),this._precompileRenderTargets.clear(),this.canvas.removeEventListener("webglcontextlost",this._contextLostHandler,!1),this.canvas.removeEventListener("webglcontextrestored",this._contextRestoredHandler,!1),this._contextLostHandler=null,this._contextRestoredHandler=null,this.gl=null,super.postDestroy()}createBackbuffer(e){this.supportsStencil=this.initOptions.stencil,this.backBuffer=new Z({name:"WebglFramebuffer",graphicsDevice:this,depth:this.initOptions.depth,stencil:this.supportsStencil,samples:this.samples}),this.backBuffer.impl.suppliedColorFramebuffer=e}updateBackbufferFormat(e){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e);let s=this.gl.getParameter(this.gl.ALPHA_BITS);this.backBufferFormat=s?q:io}updateBackbuffer(){let e=this.canvas.width!==this.backBufferSize.x||this.canvas.height!==this.backBufferSize.y;(this._defaultFramebufferChanged||e)&&(this._defaultFramebufferChanged&&this.updateBackbufferFormat(this._defaultFramebuffer),this._defaultFramebufferChanged=!1,this.backBufferSize.set(this.canvas.width,this.canvas.height),this.backBuffer.destroy(),this.createBackbuffer(this._defaultFramebuffer))}createVertexBufferImpl(e,t){return new To}createIndexBufferImpl(e){return new ql(e)}createShaderImpl(e){return new Kl(e)}createUniformBufferImpl(e){return new Zl}createBindGroupFormatImpl(e){return new Jl}createBindGroupImpl(e){return new Ql}setBindGroup(e,t,s){let i=this.gl,r=t.impl.buffers;for(let a=0;a<r.length;a++)i.bindBufferBase(i.UNIFORM_BUFFER,e,r[a].bufferId)}createDrawCommandImpl(e){return new sc(e.indexSizeBytes)}createTextureImpl(e){return this.textures.add(e),new ic(e)}createXrBridgeImpl(e){return new oc(e)}createRenderTargetImpl(e){return new rc}createUploadStreamImpl(e){return new ac(e)}getPrecision(){let e=this.gl,t="highp";if(e.getShaderPrecisionFormat){let s=e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT),i=e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT),r=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT),a=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT);if(s&&i&&r&&a){let o=s.precision>0&&r.precision>0,l=i.precision>0&&a.precision>0;o||(l?t="mediump":t="lowp")}}return t}getExtension(...e){for(let t=0;t<e.length;t++)if(this.supportedExtensions.indexOf(e[t])!==-1)return this.gl.getExtension(e[t]);return null}get extDisjointTimerQuery(){return this._extDisjointTimerQuery||(this._extDisjointTimerQuery=this.getExtension("EXT_disjoint_timer_query_webgl2","EXT_disjoint_timer_query")),this._extDisjointTimerQuery}get bare(){return this.initOptions.deviceType===_p}initializeExtensions(){let e=this.gl;this.supportedExtensions=e.getSupportedExtensions()??[],this._extDisjointTimerQuery=null,this.bare&&(this.supportedExtensions=this.supportedExtensions.filter(t=>Q0.has(t))),this.extColorBufferFloat=this.getExtension("EXT_color_buffer_float"),this.textureFloatRenderable=!!this.extColorBufferFloat,this.textureRG11B10Renderable=this.textureFloatRenderable,this.extColorBufferHalfFloat=this.getExtension("EXT_color_buffer_half_float"),this.textureHalfFloatRenderable=!!this.extColorBufferHalfFloat||!!this.extColorBufferFloat,this.extDebugRendererInfo=this.getExtension("WEBGL_debug_renderer_info"),this.extTextureFloatLinear=this.getExtension("OES_texture_float_linear"),this.textureFloatFilterable=!!this.extTextureFloatLinear,this.extFloatBlend=this.getExtension("EXT_float_blend"),this.textureFloatBlendable=!!this.extFloatBlend,this.extBlendFuncExtended=this.getExtension("WEBGL_blend_func_extended"),this.supportsDualSourceBlending=!!this.extBlendFuncExtended,this.extDrawBuffersIndexed=this.getExtension("OES_draw_buffers_indexed"),this.supportsIndependentBlending=!!this.extDrawBuffersIndexed,this.extTextureFilterAnisotropic=this.getExtension("EXT_texture_filter_anisotropic","WEBKIT_EXT_texture_filter_anisotropic"),this.extParallelShaderCompile=this.getExtension("KHR_parallel_shader_compile"),this.extProvokingVertex=this.getExtension("WEBGL_provoking_vertex"),this.extMultiDraw=this.getExtension("WEBGL_multi_draw"),this.supportsMultiDraw=!!this.extMultiDraw,this.extCompressedTextureETC1=this.getExtension("WEBGL_compressed_texture_etc1"),this.extCompressedTextureETC=this.getExtension("WEBGL_compressed_texture_etc"),this.extCompressedTexturePVRTC=this.getExtension("WEBGL_compressed_texture_pvrtc","WEBKIT_WEBGL_compressed_texture_pvrtc"),this.extCompressedTextureS3TC=this.getExtension("WEBGL_compressed_texture_s3tc","WEBKIT_WEBGL_compressed_texture_s3tc"),this.extCompressedTextureS3TC_SRGB=this.getExtension("WEBGL_compressed_texture_s3tc_srgb"),this.extCompressedTextureATC=this.getExtension("WEBGL_compressed_texture_atc"),this.extCompressedTextureASTC=this.getExtension("WEBGL_compressed_texture_astc"),this.extTextureCompressionBPTC=this.getExtension("EXT_texture_compression_bptc"),this.supportsHtmlTextures=!this.bare&&(typeof e.texElementSubImage2D=="function"||typeof e.texElementImage2D=="function")}initializeCapabilities(){let e=this.gl,t,s=typeof navigator<"u"?navigator.userAgent:"";this.maxPrecision=this.precision=this.getPrecision(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxCubeMapSize=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),this.maxRenderBufferSize=e.getParameter(e.MAX_RENDERBUFFER_SIZE),this.maxTextures=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.maxCombinedTextures=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.maxVertexTextures=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),this.vertexUniformsCount=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),this.fragmentUniformsCount=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),this.maxColorAttachments=e.getParameter(e.MAX_COLOR_ATTACHMENTS),this.maxVolumeSize=e.getParameter(e.MAX_3D_TEXTURE_SIZE),t=this.extDebugRendererInfo,this.unmaskedRenderer=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"",this.unmaskedVendor=t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):"";let i=/\bMali-G52+/,r=/SM-[a-zA-Z0-9]+/;this.supportsGpuParticles=!(this.unmaskedVendor==="ARM"&&s.match(r))&&!this.unmaskedRenderer.match(i),t=this.extTextureFilterAnisotropic,this.maxAnisotropy=t?e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;let a=!this.forceDisableMultisampling;if(this.maxSamples=a?e.getParameter(e.MAX_SAMPLES):1,this.maxSamples=Math.min(this.maxSamples,4),this.bare)for(let o in Xp)this[o]=Math.min(this[o],Xp[o]);this.samples=a&&this.backBufferAntialias?this.maxSamples:1,this.supportsAreaLights=!He.android,this.maxTextures<=8&&(this.supportsAreaLights=!1),this.initCapsDefines()}initializeRenderState(){super.initializeRenderState();let e=this.gl,t=this.extProvokingVertex;t&&t.provokingVertexWEBGL(t.FIRST_VERTEX_CONVENTION_WEBGL),e.disable(e.BLEND),e.blendFunc(e.ONE,e.ZERO),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.blendColor(0,0,0,0),e.enable(e.CULL_FACE),this.cullFace=e.BACK,e.cullFace(e.BACK),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),this.stencil=!1,e.disable(e.STENCIL_TEST),this.stencilFuncFront=this.stencilFuncBack=7,this.stencilRefFront=this.stencilRefBack=0,this.stencilMaskFront=this.stencilMaskBack=255,e.stencilFunc(e.ALWAYS,0,255),this.stencilFailFront=this.stencilFailBack=mi,this.stencilZfailFront=this.stencilZfailBack=mi,this.stencilZpassFront=this.stencilZpassBack=mi,this.stencilWriteMaskFront=255,this.stencilWriteMaskBack=255,e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.stencilMask(255),this.alphaToCoverage=!1,this.raster=!0,e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.disable(e.RASTERIZER_DISCARD),this.depthBiasEnabled=!1,e.disable(e.POLYGON_OFFSET_FILL),this.clearDepth=1,e.clearDepth(1),this.clearColor=new D(0,0,0,0),e.clearColor(0,0,0,0),this.clearStencil=0,e.clearStencil(0),e.hint(e.FRAGMENT_SHADER_DERIVATIVE_HINT,e.NICEST),e.enable(e.SCISSOR_TEST),this.textureUnit=0,e.activeTexture(e.TEXTURE0),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),this.unpackFlipY=!1,e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),this.unpackPremultiplyAlpha=!1,e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),this.unpackAlignment=1,e.pixelStorei(e.UNPACK_ALIGNMENT,1)}initTextureUnits(e=16){this.textureUnits=[];for(let t=0;t<e;t++)this.textureUnits.push([null,null,null,null])}initializeContextCaches(){super.initializeContextCaches(),this.boundVao=null,this.activeFramebuffer=null,this.feedback=null,this.transformFeedbackBuffers=null,this.textureUnit=0,this.initTextureUnits(this.maxCombinedTextures)}isContextLost(){return super.isContextLost()||(this.gl?.isContextLost()??!0)}loseContext(){super.loseContext();for(let e of[...this._readbackCopies])e.fail();for(let e of this.shaders)e.loseContext();this.dynamicBuffers.loseContext(),this._mipmapRenderer?.loseContext(),this.fire("devicelost")}restoreContext(){this.initializeExtensions(),this.initializeCapabilities(),super.restoreContext();for(let e of this.shaders)e.restoreContext();this.updateBackbuffer(),this.fire("devicerestored")}setViewport(e,t,s,i){this.precompileWarmup&&(e=0,t=0,s=1,i=1),(this.vx!==e||this.vy!==t||this.vw!==s||this.vh!==i)&&(this.gl.viewport(e,t,s,i),this.vx=e,this.vy=t,this.vw=s,this.vh=i)}setScissor(e,t,s,i){this.precompileWarmup&&(e=0,t=0,s=1,i=1),(this.sx!==e||this.sy!==t||this.sw!==s||this.sh!==i)&&(this.gl.scissor(e,t,s,i),this.sx=e,this.sy=t,this.sw=s,this.sh=i)}setFramebuffer(e){if(this.activeFramebuffer!==e){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e),this.activeFramebuffer=e}}resolveMsaaColorToXrFramebufferViaQuads(e,t,s,i){this._xrMsaaCopy??(this._xrMsaaCopy=new nc(this)),this._xrMsaaCopy.copy(e,t,s,i)}copyRenderTarget(e,t,s,i){let r=this.gl;if(e===this.backBuffer&&(e=null),s){if(t){if(e&&(!e._colorBuffer||!t._colorBuffer||e._colorBuffer._format!==t._colorBuffer._format))return!1}else if(!e._colorBuffer)return!1}if(i&&e&&!e._depth&&(!e._depthBuffer||!t._depthBuffer||e._depthBuffer._format!==t._depthBuffer._format))return!1;let a=this.renderTarget;this.renderTarget=t,this.updateBegin();let o=e?e.impl._glFrameBuffer:this.backBuffer?.impl._glFrameBuffer,l=t?t.impl._glFrameBuffer:this.backBuffer?.impl._glFrameBuffer;r.bindFramebuffer(r.READ_FRAMEBUFFER,o),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,l);let c=e?e.width:t?t.width:this.width,h=e?e.height:t?t.height:this.height;return r.blitFramebuffer(0,0,c,h,0,0,c,h,(s?r.COLOR_BUFFER_BIT:0)|(i?r.DEPTH_BUFFER_BIT:0),r.NEAREST),this.renderTarget=a,r.bindFramebuffer(r.FRAMEBUFFER,a?a.impl._glFrameBuffer:null),!0}copyTextureToTexture(e,t,s={}){let i=this.gl,r=s.sourceMipLevel??0,a=s.destMipLevel??0,o=e.volume?s.slice??0:s.layer??s.face??0,l=e.volume&&s.slice===void 0?$e.calcLevelDimension(e.depth,r):1,c=s.sourceX??0,h=s.sourceY??0,f=s.destX??0,d=s.destY??0,u=s.width??Math.max(1,e.width>>r),m=s.height??Math.max(1,e.height>>r),p=s.sourceRenderTarget??new Z({name:"TextureCopySource",colorBuffer:e,depth:!1,layer:o,mipLevel:r}),_=this.renderTarget;if(this.setRenderTarget(p),this.initRenderTarget(p),this.setFramebuffer(p.impl._glFrameBuffer),this.setTexture(t,0),t.volume){for(let g=0;g<l;g++)g>0&&i.framebufferTextureLayer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,e.impl._glTexture,r,o+g),i.copyTexSubImage3D(i.TEXTURE_3D,a,f,d,o+g,c,h,u,m);l>1&&i.framebufferTextureLayer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,e.impl._glTexture,r,o)}else if(t.array)i.copyTexSubImage3D(i.TEXTURE_2D_ARRAY,a,f,d,o,c,h,u,m);else{let g=t.cubemap?i.TEXTURE_CUBE_MAP_POSITIVE_X+o:i.TEXTURE_2D;i.copyTexSubImage2D(g,a,f,d,c,h,u,m)}return s.sourceRenderTarget||p.destroy(),this.setRenderTarget(_),this.setFramebuffer(_?_.impl._glFrameBuffer:this.backBuffer?.impl._glFrameBuffer),!0}startPrecompilePass(e){let t=e??this.backBuffer,s=this.precompileWarmup&&t===this.backBuffer;this.renderTarget=s?t:this.getPrecompileRenderTarget(t),this.updateBegin(),this.setViewport(0,0,1,1),this.setScissor(0,0,1,1),this.shader=null,this.insideRenderPass=!0,this._precompilePass=!this.precompileWarmup}getPrecompileRenderTarget(e){let t=e===this.backBuffer?[this.backBufferFormat]:e._colorBuffers?.map(c=>c.format)??[],s=e.depthBuffer?.format,{depth:i,stencil:r,samples:a}=e,o=`${t.join(",")}|${s??(i?r?"depthstencil":"depth":"none")}|${a}`,l=this._precompileRenderTargets.get(o);if(!l){let c=h=>new V(this,{name:"PrecompileTarget",width:1,height:1,format:h,mipmaps:!1});l=new Z({name:"PrecompileTarget",graphicsDevice:this,colorBuffers:t.length>0?t.map(c):void 0,depthBuffer:s!==void 0?c(s):void 0,depth:s===void 0&&i,stencil:s===void 0&&r,samples:a}),this._precompileRenderTargets.set(o,l)}return l}endPrecompilePass(){this.unbindVertexArray(),this.renderTarget=null,this.shader=null,this.insideRenderPass=!1,this._precompilePass=!1}getPrecompilePendingCount(){let e=0,t=this.shaders;for(let s=0;s<t.length;s++){let i=t[s];!i.ready&&!i.failed&&i.impl?.glProgram&&!i.impl.isLinked(this)&&e++}return e}frameStart(){if(super.frameStart(),this._readbackCopies.size>0)for(let e of[...this._readbackCopies])e.run();this.updateBackbuffer(),this.gpuProfiler.frameStart()}frameEnd(){super.frameEnd(),this.gpuProfiler.frameEnd(),this.gpuProfiler.request(),this.dynamicBuffers.onFrameEnd()}startRenderPass(e){let t=e.renderTarget??this.backBuffer;this.renderTarget=t,this.updateBegin();let{width:s,height:i}=t;this.setViewport(0,0,s,i),this.setScissor(0,0,s,i);let r=e.depthStencilOps,a=0;r.clearDepth&&(a|=2,Eo.depth=r.clearDepthValue),r.clearStencil&&(a|=4,Eo.stencil=r.clearStencilValue);let o=t._colorBuffers?.length??0,l=e.colorOps,c=o>1||o===1&&ls(t._colorBuffers[0].format);if(!c&&l?.clear){a|=1;let{clearValue:h}=l,f=Eo.color;f[0]=h.r,f[1]=h.g,f[2]=h.b,f[3]=h.a}if(a!==0&&(Eo.flags=a,this.clear(Eo)),c){let h=this.gl,{colorArrayOps:f}=e,d=!1;for(let u=0;u<o;u++){let m=f[u];if(m?.clear){d||(this.setBlendState(se.NOBLEND),d=!0);let{clearValue:p}=m,_=rt.get(t._colorBuffers[u].format),g=_?.isUint?$0:_?.isInt?j0:q0;g[0]=p.r,g[1]=p.g,g[2]=p.b,g[3]=p.a,_?.isUint?h.clearBufferuiv(h.COLOR,u,g):_?.isInt?h.clearBufferiv(h.COLOR,u,g):h.clearBufferfv(h.COLOR,u,g)}}}this.insideRenderPass=!0}endRenderPass(e){this.unbindVertexArray();let t=this.renderTarget,s=e.colorArrayOps.length;if(t){_a.length=0;let i=this.gl;for(let r=0;r<s;r++){let a=e.colorArrayOps[r];a.store||a.resolve||_a.push(i.COLOR_ATTACHMENT0+r)}t!==this.backBuffer&&(e.depthStencilOps.storeDepth||_a.push(i.DEPTH_ATTACHMENT),e.depthStencilOps.storeStencil||_a.push(i.STENCIL_ATTACHMENT)),_a.length>0&&e.fullSizeClearRect&&i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_a),s&&e.colorOps?.resolve&&e.samples>1&&t.autoResolve&&t.resolve(!0,!1),t.depthBuffer&&e.depthStencilOps.resolveDepth&&e.samples>1&&t.autoResolve&&t.resolve(!1,!0);for(let r=0;r<s;r++)if(e.colorArrayOps[r].genMipmaps){let o=t._colorBuffers[r];o&&o.impl._glTexture&&o.mipmaps&&this.generateMipmaps(o)}}this.insideRenderPass=!1}set defaultFramebuffer(e){this._defaultFramebuffer!==e&&(this._defaultFramebuffer=e,this._defaultFramebufferChanged=!0)}get defaultFramebuffer(){return this._defaultFramebuffer}updateBegin(){this.boundVao=null;let e=this.renderTarget??this.backBuffer,t=e.impl;t.initialized||this.initRenderTarget(e),this.setFramebuffer(t._glFrameBuffer)}updateEnd(){this.unbindVertexArray();let e=this.renderTarget;if(e&&e!==this.backBuffer){e._samples>1&&e.autoResolve&&e.resolve();let t=e._colorBuffer;t&&t.impl._glTexture&&t.mipmaps&&this.generateMipmaps(t)}}generateMipmaps(e){e.mipmapFilter===Gm&&!e.cubemap&&!e.array&&!e.volume&&(this.textureFloatFilterable||!Z0.has(e.format))?(this._mipmapRenderer??(this._mipmapRenderer=new lc(this)),this._mipmapRenderer.generate(e)):(this.activeTexture(this.maxCombinedTextures-1),this.bindTexture(e),this.gl.generateMipmap(e.impl._glTarget))}setUnpackFlipY(e){if(this.unpackFlipY!==e){this.unpackFlipY=e;let t=this.gl;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,e)}}setUnpackPremultiplyAlpha(e){if(this.unpackPremultiplyAlpha!==e){this.unpackPremultiplyAlpha=e;let t=this.gl;t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,e)}}setUnpackAlignment(e){this.unpackAlignment!==e&&(this.unpackAlignment=e,this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,e))}activeTexture(e){this.textureUnit!==e&&(this.gl.activeTexture(this.gl.TEXTURE0+e),this.textureUnit=e)}bindTexture(e){let t=e.impl,s=t._glTarget,i=t._glTexture,r=this.textureUnit,a=this.targetToSlot[s];this.textureUnits[r][a]!==i&&(this.gl.bindTexture(s,i),this.textureUnits[r][a]=i)}bindTextureOnUnit(e,t){let s=e.impl,i=s._glTarget,r=s._glTexture,a=this.targetToSlot[i];this.textureUnits[t][a]!==r&&(this.activeTexture(t),this.gl.bindTexture(i,r),this.textureUnits[t][a]=r)}setTextureParameters(e){let t=this.gl,s=e.impl.dirtyParameterFlags,i=e.impl._glTarget;if(s&_r){let r=e._minFilter;(!e._mipmaps||e._compressed&&e._levels.length===1)&&(r===2||r===3?r=0:(r===4||r===5)&&(r=1)),t.texParameteri(i,t.TEXTURE_MIN_FILTER,this.glFilter[r])}if(s&ia&&t.texParameteri(i,t.TEXTURE_MAG_FILTER,this.glFilter[e._magFilter]),s&ra&&t.texParameteri(i,t.TEXTURE_WRAP_S,this.glAddress[e._addressU]),s&aa&&t.texParameteri(i,t.TEXTURE_WRAP_T,this.glAddress[e._addressV]),s&Cl&&t.texParameteri(i,t.TEXTURE_WRAP_R,this.glAddress[e._addressW]),s&Al&&t.texParameteri(i,t.TEXTURE_COMPARE_MODE,e._compareOnRead?t.COMPARE_REF_TO_TEXTURE:t.NONE),s&Rl&&t.texParameteri(i,t.TEXTURE_COMPARE_FUNC,this.glComparison[e._compareFunc]),s&yl){let r=this.extTextureFilterAnisotropic;r&&t.texParameterf(i,r.TEXTURE_MAX_ANISOTROPY_EXT,R.clamp(Math.round(e._anisotropy),1,this.maxAnisotropy))}}setTexture(e,t){let s=e.impl;s._glTexture||s.initialize(this,e),s.dirtyParameterFlags>0||e._needsUpload||e._needsMipmapsUpload?(this.activeTexture(t),this.bindTexture(e),s.dirtyParameterFlags&&(this.setTextureParameters(e),s.dirtyParameterFlags=0),(e._needsUpload||e._needsMipmapsUpload)&&(s.upload(this,e),e._needsUpload=!1,e._needsMipmapsUpload=!1)):this.bindTextureOnUnit(e,t)}removeVertexArrayFromCache(e){if(e.length>1){let t=e[0].impl.getVertexArrayEntry(e);t.vao&&(this.unbindVertexArray(),this.gl.deleteVertexArray(t.vao),t.vao=null)}}createVertexArray(e){let t=this.gl,s=t.createVertexArray();t.bindVertexArray(s),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null);let i=!1;for(let r=0;r<e.length;r++){let a=e[r];t.bindBuffer(t.ARRAY_BUFFER,a.impl.bufferId);let o=a.format.elements;for(let l=0;l<o.length;l++){let c=o[l],h=te[c.name];h===0&&(i=!0),c.asInt?t.vertexAttribIPointer(h,c.numComponents,this.glType[c.dataType],c.stride,c.offset):t.vertexAttribPointer(h,c.numComponents,this.glType[c.dataType],c.normalize,c.stride,c.offset),t.enableVertexAttribArray(h),a.format.instancing&&t.vertexAttribDivisor(h,1)}}return t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),s}unbindVertexArray(){this.boundVao&&(this.boundVao=null,this.gl.bindVertexArray(null))}setBuffers(e){let t=this.gl,s=this.vertexBuffers,i=null,r=s[0];if(r){let o=s.length===1?r.impl:r.impl.getVertexArrayEntry(s);o.vao||(o.vao=this.createVertexArray(s)),i=o.vao}this.boundVao!==i&&(this.boundVao=i,t.bindVertexArray(i));let a=e?e.impl.bufferId:null;t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,a)}_multiDrawLoopFallback(e,t,s,i,r){let a=this.gl,o=r.count;if(t.indexed){let l=s.impl.glFormat,{glCounts:c,glOffsetsBytes:h,glInstanceCounts:f}=r.impl;if(i>0)for(let d=0;d<o;d++)a.drawElementsInstanced(e,c[d],l,h[d],f[d]);else for(let d=0;d<o;d++)a.drawElements(e,c[d],l,h[d])}else{let{glCounts:l,glOffsetsBytes:c,glInstanceCounts:h}=r.impl;if(i>0)for(let f=0;f<o;f++)a.drawArraysInstanced(e,c[f],l[f],h[f]);else for(let f=0;f<o;f++)a.drawArrays(e,c[f],l[f])}}draw(e,t,s,i,r=!0,a=!0,o=0){let l=this.shader;if(l&&(this.activateShader(),this.shaderValid)){let c=this.gl;r&&this.setBuffers(t);let h=0,f=l.impl.samplers;for(let _=0,g=f.length;_<g;_++){let T=f[_],E=T.scopeId.value;if(!E){let x=T.scopeId.name;x===qe.uniformName&&(E=this.builtInTextures.white),x===$t.uniformName&&(E=this.builtInTextures.pink),E||(E=this.builtInTextures.pink)}if(E instanceof Kt&&(E=E.texture),E instanceof V){let x=E;this.setTexture(x,h),T.slot!==h&&(c.uniform1i(T.locationId,h),T.slot=h),h++}else{T.array.length=0;let x=E.length;for(let v=0;v<x;v++){let C=E[v];this.setTexture(C,h),T.array[v]=h,h++}c.uniform1iv(T.locationId,T.array)}}let d=l.impl.uniforms;for(let _=0,g=d.length;_<g;_++){let T=d[_],E=T.scopeId,x=T.version,v=E.versionObject.version;if(x.globalId!==v.globalId||x.revision!==v.revision){x.globalId=v.globalId,x.revision=v.revision;let C=E.value;C!=null&&this.commitFunction[T.dataType](T,C)}}let u=this.transformFeedbackBuffers;if(u){for(let _=0;_<u.length;_++)c.bindBufferBase(c.TRANSFORM_FEEDBACK_BUFFER,_,u[_].impl.bufferId);c.beginTransformFeedback(c.POINTS)}let m=this.glPrimitive[e.type],p=e.count;if(i)if(this.extMultiDraw){let _=i.impl;if(e.indexed){let g=t.impl.glFormat;s>0?this.extMultiDraw.multiDrawElementsInstancedWEBGL(m,_.glCounts,0,g,_.glOffsetsBytes,0,_.glInstanceCounts,0,i.count):this.extMultiDraw.multiDrawElementsWEBGL(m,_.glCounts,0,g,_.glOffsetsBytes,0,i.count)}else s>0?this.extMultiDraw.multiDrawArraysInstancedWEBGL(m,_.glOffsetsBytes,0,_.glCounts,0,_.glInstanceCounts,0,i.count):this.extMultiDraw.multiDrawArraysWEBGL(m,_.glOffsetsBytes,0,_.glCounts,0,i.count)}else this._multiDrawLoopFallback(m,e,t,s,i);else if(s!==0)if(e.indexed){let _=t.impl.glFormat,g=e.base*t.bytesPerIndex;s>0?c.drawElementsInstanced(m,p,_,g,s):c.drawElements(m,p,_,g)}else{let _=e.base;s>0?c.drawArraysInstanced(m,_,p,s):c.drawArrays(m,_,p)}if(u){c.endTransformFeedback();for(let _=0;_<u.length;_++)c.bindBufferBase(c.TRANSFORM_FEEDBACK_BUFFER,_,null)}this._drawCallsPerFrame++}a&&this.clearVertexBuffer()}clear(e){let t=this.defaultClearOptions;e=e||t;let s=e.flags??t.flags;if(s!==0){let i=this.gl;if(s&1){let r=e.color??t.color,a=r[0],o=r[1],l=r[2],c=r[3],h=this.clearColor;(a!==h.r||o!==h.g||l!==h.b||c!==h.a)&&(this.gl.clearColor(a,o,l,c),this.clearColor.set(a,o,l,c)),this.setBlendState(se.NOBLEND)}if(s&2){let r=e.depth??t.depth;r!==this.clearDepth&&(this.gl.clearDepth(r),this.clearDepth=r),this.setDepthState(ze.WRITEDEPTH)}if(s&4){let r=e.stencil??t.stencil;r!==this.clearStencil&&(this.gl.clearStencil(r),this.clearStencil=r),i.stencilMask(255),this.stencilWriteMaskFront=255,this.stencilWriteMaskBack=255}i.clear(this.glClearFlag[s])}}submit(){this.gl.flush()}readPixels(e,t,s,i,r){let a=this.gl;a.readPixels(e,t,s,i,a.RGBA,a.UNSIGNED_BYTE,r)}clientWaitAsync(e,t){let s=this.gl,i=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);return this.submit(),new Promise((r,a)=>{function o(){let l=s.clientWaitSync(i,e,0);l===s.TIMEOUT_EXPIRED?setTimeout(o,t):(s.deleteSync(i),l===s.WAIT_FAILED?a(new Error("webgl clientWaitSync sync failed")):r())}o()})}async readPixelsAsync(e,t,s,i,r,a=!1,o=!1,l=1,c=null){let h=this.gl,f,d;if(a)f=h.RGBA,d=h.UNSIGNED_BYTE;else{let _=this.renderTarget.colorBuffer?.impl;f=_?._glFormat??h.RGBA,d=_?._glPixelType??h.UNSIGNED_BYTE}let u=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,u),h.bufferData(h.PIXEL_PACK_BUFFER,r.byteLength,h.STREAM_READ);let m=r.byteLength/l;for(let _=0;_<l;_++)_>0&&c(_),h.readPixels(e,t,s,i,f,d,_*m);h.bindBuffer(h.PIXEL_PACK_BUFFER,null),await this.clientWaitAsync(0,16);let p=()=>{h.bindBuffer(h.PIXEL_PACK_BUFFER,u),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,r),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.deleteBuffer(u)};if(this._destroyed)return h.deleteBuffer(u),r;if(this.contextLost)throw h.deleteBuffer(u),new Error("Texture read did not complete, as the WebGL context was lost.");return o?(await new Promise((_,g)=>{let T={timer:0,settled:!1,end:E=>{T.settled||(T.settled=!0,clearTimeout(T.timer),this._readbackCopies.delete(T),E())},run:()=>T.end(()=>{p(),_()}),abandon:()=>T.end(_),fail:()=>T.end(()=>{g(new Error("Texture read did not complete, as the WebGL context was lost."))})};T.timer=setTimeout(T.run,J0),this._readbackCopies.add(T)}),r):(p(),r)}readTextureAsync(e,t,s,i,r,a){let o=a.mipLevel??0,l=e.volume?a.slice??0:a.layer??a.face??0,c=e.volume&&a.slice===void 0?$e.calcLevelDimension(e.depth,o):1,h=a.renderTarget??new Z({colorBuffer:e,depth:!1,layer:l,mipLevel:o}),f=K0(e._format),d=f>0,u=ml(e._format),m=$e.calcLevelGpuSize(i,r,c,e._format),p=a.data??new u(m/u.BYTES_PER_ELEMENT),_=d?new Uint8Array(i*r*c*4):new Uint8Array(p.buffer,p.byteOffset,m);this.setRenderTarget(h),this.initRenderTarget(h),this.setFramebuffer(h.impl._glFrameBuffer),a.immediate&&this.gl.flush();let g=!!a.renderTarget,T=()=>{g||(g=!0,this.off("destroy",T),h.destroy())};g||this.on("destroy",T);let E=this.gl,x=v=>{E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,e.impl._glTexture,o,l+v)};return new Promise((v,C)=>{let A=this.readPixelsAsync(t,s,i,r,_,d,a.frequent??!1,c,x);c>1&&x(0),A.then(y=>{if(T(),this._destroyed){C(new Error("Texture read did not complete, as the graphics device was destroyed."));return}if(d){let P=i*r*c;for(let B=0;B<P;B++)for(let U=0;U<f;U++)p[B*f+U]=y[B*4+U];v(p)}else v(p)}).catch(y=>{T(),C(y)})})}async writeTextureAsync(e,t,s,i,r,a){let o=this.gl,l=e.impl,c=l?._glFormat??o.RGBA,h=l?._glPixelType??o.UNSIGNED_BYTE,f=o.createBuffer();o.bindBuffer(o.PIXEL_UNPACK_BUFFER,f),o.bufferData(o.PIXEL_UNPACK_BUFFER,a,o.STREAM_DRAW),o.bindTexture(o.TEXTURE_2D,l._glTexture),o.texSubImage2D(o.TEXTURE_2D,0,t,s,i,r,c,h,0),o.bindBuffer(o.PIXEL_UNPACK_BUFFER,null),e._needsUpload=!1,e._mipmapsUploaded=!1,await this.clientWaitAsync(0,16)}setAlphaToCoverage(e){this.alphaToCoverage!==e&&(this.alphaToCoverage=e,e?this.gl.enable(this.gl.SAMPLE_ALPHA_TO_COVERAGE):this.gl.disable(this.gl.SAMPLE_ALPHA_TO_COVERAGE))}setTransformFeedbackBuffers(e){let t=this.gl,s=e?.length?e:null,i=this.transformFeedbackBuffers!==null;this.transformFeedbackBuffers=s,s?i||(this.feedback??(this.feedback=t.createTransformFeedback()),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,this.feedback)):i&&t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,null)}setRaster(e){this.raster!==e&&(this.raster=e,e?this.gl.disable(this.gl.RASTERIZER_DISCARD):this.gl.enable(this.gl.RASTERIZER_DISCARD))}setStencilTest(e){if(this.stencil!==e){let t=this.gl;e?t.enable(t.STENCIL_TEST):t.disable(t.STENCIL_TEST),this.stencil=e}}setStencilFunc(e,t,s){(this.stencilFuncFront!==e||this.stencilRefFront!==t||this.stencilMaskFront!==s||this.stencilFuncBack!==e||this.stencilRefBack!==t||this.stencilMaskBack!==s)&&(this.gl.stencilFunc(this.glComparison[e],t,s),this.stencilFuncFront=this.stencilFuncBack=e,this.stencilRefFront=this.stencilRefBack=t,this.stencilMaskFront=this.stencilMaskBack=s)}setStencilFuncFront(e,t,s){if(this.stencilFuncFront!==e||this.stencilRefFront!==t||this.stencilMaskFront!==s){let i=this.gl;i.stencilFuncSeparate(i.FRONT,this.glComparison[e],t,s),this.stencilFuncFront=e,this.stencilRefFront=t,this.stencilMaskFront=s}}setStencilFuncBack(e,t,s){if(this.stencilFuncBack!==e||this.stencilRefBack!==t||this.stencilMaskBack!==s){let i=this.gl;i.stencilFuncSeparate(i.BACK,this.glComparison[e],t,s),this.stencilFuncBack=e,this.stencilRefBack=t,this.stencilMaskBack=s}}setStencilOperation(e,t,s,i){(this.stencilFailFront!==e||this.stencilZfailFront!==t||this.stencilZpassFront!==s||this.stencilFailBack!==e||this.stencilZfailBack!==t||this.stencilZpassBack!==s)&&(this.gl.stencilOp(this.glStencilOp[e],this.glStencilOp[t],this.glStencilOp[s]),this.stencilFailFront=this.stencilFailBack=e,this.stencilZfailFront=this.stencilZfailBack=t,this.stencilZpassFront=this.stencilZpassBack=s),(this.stencilWriteMaskFront!==i||this.stencilWriteMaskBack!==i)&&(this.gl.stencilMask(i),this.stencilWriteMaskFront=i,this.stencilWriteMaskBack=i)}setStencilOperationFront(e,t,s,i){(this.stencilFailFront!==e||this.stencilZfailFront!==t||this.stencilZpassFront!==s)&&(this.gl.stencilOpSeparate(this.gl.FRONT,this.glStencilOp[e],this.glStencilOp[t],this.glStencilOp[s]),this.stencilFailFront=e,this.stencilZfailFront=t,this.stencilZpassFront=s),this.stencilWriteMaskFront!==i&&(this.gl.stencilMaskSeparate(this.gl.FRONT,i),this.stencilWriteMaskFront=i)}setStencilOperationBack(e,t,s,i){(this.stencilFailBack!==e||this.stencilZfailBack!==t||this.stencilZpassBack!==s)&&(this.gl.stencilOpSeparate(this.gl.BACK,this.glStencilOp[e],this.glStencilOp[t],this.glStencilOp[s]),this.stencilFailBack=e,this.stencilZfailBack=t,this.stencilZpassBack=s),this.stencilWriteMaskBack!==i&&(this.gl.stencilMaskSeparate(this.gl.BACK,i),this.stencilWriteMaskBack=i)}applyBlendState(e,t){let s=this.gl,{blend:i,colorOp:r,alphaOp:a,colorSrcFactor:o,colorDstFactor:l,alphaSrcFactor:c,alphaDstFactor:h}=e;if((!t||t.blend!==i)&&(i?s.enable(s.BLEND):s.disable(s.BLEND)),!t||t.colorOp!==r||t.alphaOp!==a){let f=this.glBlendEquation;s.blendEquationSeparate(f[r],f[a])}(!t||t.colorSrcFactor!==o||t.colorDstFactor!==l||t.alphaSrcFactor!==c||t.alphaDstFactor!==h)&&s.blendFuncSeparate(this.glBlendFunctionColor[o],this.glBlendFunctionColor[l],this.glBlendFunctionAlpha[c],this.glBlendFunctionAlpha[h]),(!t||t.allWrite!==e.allWrite)&&s.colorMask(e.redWrite,e.greenWrite,e.blueWrite,e.alphaWrite)}applyBlendStateIndexed(e,t){let s=this.gl,i=this.extDrawBuffersIndexed,{blend:r,colorOp:a,alphaOp:o,colorSrcFactor:l,colorDstFactor:c,alphaSrcFactor:h,alphaDstFactor:f}=t;r?i.enableiOES(s.BLEND,e):i.disableiOES(s.BLEND,e);let d=this.glBlendEquation;i.blendEquationSeparateiOES(e,d[a],d[o]),i.blendFuncSeparateiOES(e,this.glBlendFunctionColor[l],this.glBlendFunctionColor[c],this.glBlendFunctionAlpha[h],this.glBlendFunctionAlpha[f]),i.colorMaskiOES(e,t.redWrite,t.greenWrite,t.blueWrite,t.alphaWrite)}setBlendState(e){let t=this.blendState;if(!t.equals(e)){if((e.hasAttachmentOverrides||t.hasAttachmentOverrides)&&this.supportsIndependentBlending){e.getAttachment(0,pa),this.applyBlendState(pa);let s=pa.key;if(e.hasAttachmentOverrides){let i=Math.min(Y0,this.maxColorAttachments);for(let r=1;r<i;r++)e.getAttachment(r,pa),pa.key!==s&&this.applyBlendStateIndexed(r,pa)}}else this.applyBlendState(e,t);t.copy(e)}}setBlendColor(e,t,s,i){let r=this.blendColor;(e!==r.r||t!==r.g||s!==r.b||i!==r.a)&&(this.gl.blendColor(e,t,s,i),r.set(e,t,s,i))}setStencilState(e,t){e||t?(this.setStencilTest(!0),e===t?(this.setStencilFunc(e.func,e.ref,e.readMask),this.setStencilOperation(e.fail,e.zfail,e.zpass,e.writeMask)):(e??(e=vs.DEFAULT),this.setStencilFuncFront(e.func,e.ref,e.readMask),this.setStencilOperationFront(e.fail,e.zfail,e.zpass,e.writeMask),t??(t=vs.DEFAULT),this.setStencilFuncBack(t.func,t.ref,t.readMask),this.setStencilOperationBack(t.fail,t.zfail,t.zpass,t.writeMask))):this.setStencilTest(!1)}setDepthState(e){let t=this.depthState;if(!t.equals(e)){let s=this.gl,i=e.write;t.write!==i&&s.depthMask(i);let{func:r,test:a}=e;!a&&i&&(a=!0,r=7),t.func!==r&&s.depthFunc(this.glComparison[r]),t.test!==a&&(a?s.enable(s.DEPTH_TEST):s.disable(s.DEPTH_TEST));let{depthBias:o,depthBiasSlope:l}=e;o||l?(this.depthBiasEnabled||(this.depthBiasEnabled=!0,this.gl.enable(this.gl.POLYGON_OFFSET_FILL)),s.polygonOffset(l,o)):this.depthBiasEnabled&&(this.depthBiasEnabled=!1,this.gl.disable(this.gl.POLYGON_OFFSET_FILL)),t.copy(e)}}setCullMode(e){if(this.cullMode!==e){if(e===0)this.gl.disable(this.gl.CULL_FACE);else{this.cullMode===0&&this.gl.enable(this.gl.CULL_FACE);let t=this.glCull[e];this.cullFace!==t&&(this.gl.cullFace(t),this.cullFace=t)}this.cullMode=e}}setFrontFace(e){if(this.frontFace!==e){let t=this.glFrontFace[e];this.gl.frontFace(t),this.frontFace=e}}setShader(e,t=!1){e!==this.shader&&(this.shader=e,this.shaderAsyncCompile=t,this.shaderValid=this._precompilePass?!1:void 0,this._shaderSwitchesPerFrame++)}activateShader(){let{shader:e}=this,{impl:t}=e;this.shaderValid===void 0&&(e.failed?this.shaderValid=!1:e.ready||(this.shaderAsyncCompile?t.isLinked(this)?t.finalize(this,e)||(e.failed=!0,this.shaderValid=!1):this.shaderValid=!1:t.finalize(this,e)||(e.failed=!0,this.shaderValid=!1))),this.shaderValid===void 0&&(this.gl.useProgram(t.glProgram),this.shaderValid=!0)}clearVertexArrayObjectCache(){let e=this.gl;this.unbindVertexArray();for(let t of this.buffers)t.impl instanceof To&&t.impl.deleteVertexArrays(e)}set fullscreen(e){e?this.gl.canvas.requestFullscreen():document.exitFullscreen()}get fullscreen(){return!!document.fullscreenElement}debugLoseContext(e=100){}};var dc=class{device;indexSizeBytes;_maxCount=0;get maxCount(){return this._maxCount}impl=null;_count=1;get count(){return this._count}slotIndex=0;validUntilVersion=Number.MAX_SAFE_INTEGER;multiDraw=!1;constructor(e,t=0){this.device=e,this.indexSizeBytes=t,this.impl=e.createDrawCommandImpl(this)}destroy(){this.impl?.destroy?.(),this.impl=null}allocate(e){this._maxCount=e,this.impl.allocate?.(e)}add(e,t,s,i,r=0,a=0){this.impl.add(e,t,s,i,r,a)}update(e){this._count=e,this.impl.update?.(e)}};function ey(n){this.array[this.index]=n}function ty(n,e){this.array[this.index]=n,this.array[this.index+1]=e}function sy(n,e,t){this.array[this.index]=n,this.array[this.index+1]=e,this.array[this.index+2]=t}function iy(n,e,t,s){this.array[this.index]=n,this.array[this.index+1]=e,this.array[this.index+2]=t,this.array[this.index+3]=s}function ry(n,e,t){this.array[n]=e[t]}function ay(n,e,t){this.array[n]=e[t],this.array[n+1]=e[t+1]}function oy(n,e,t){this.array[n]=e[t],this.array[n+1]=e[t+1],this.array[n+2]=e[t+2]}function ny(n,e,t){this.array[n]=e[t],this.array[n+1]=e[t+1],this.array[n+2]=e[t+2],this.array[n+3]=e[t+3]}function ly(n,e,t){e[t]=this.array[n]}function cy(n,e,t){e[t]=this.array[n],e[t+1]=this.array[n+1]}function hy(n,e,t){e[t]=this.array[n],e[t+1]=this.array[n+1],e[t+2]=this.array[n+2]}function fy(n,e,t){e[t]=this.array[n],e[t+1]=this.array[n+1],e[t+2]=this.array[n+2],e[t+3]=this.array[n+3]}var su=class{constructor(e,t,s){switch(this.index=0,this.numComponents=t.numComponents,s.interleaved?this.array=new Ad[t.dataType](e,t.offset):this.array=new Ad[t.dataType](e,t.offset,s.vertexCount*t.numComponents),this.stride=t.stride/this.array.constructor.BYTES_PER_ELEMENT,t.numComponents){case 1:this.set=ey,this.getToArray=ly,this.setFromArray=ry;break;case 2:this.set=ty,this.getToArray=cy,this.setFromArray=ay;break;case 3:this.set=sy,this.getToArray=hy,this.setFromArray=oy;break;case 4:this.set=iy,this.getToArray=fy,this.setFromArray=ny;break}}get(e){return this.array[this.index+e]}set(e,t,s,i){}getToArray(e,t,s){}setFromArray(e,t,s){}},ga=class{constructor(e){this.vertexBuffer=e,this.vertexFormatSize=e.getFormat().size,this.buffer=this.vertexBuffer.lock(),this.accessors=[],this.element={};let t=this.vertexBuffer.getFormat();for(let s=0;s<t.elements.length;s++){let i=t.elements[s];this.accessors[s]=new su(this.buffer,i,t),this.element[i.name]=this.accessors[s]}}next(e=1){let t=0,s=this.accessors,i=this.accessors.length;for(;t<i;){let r=s[t++];r.index+=e*r.stride}}end(){this.vertexBuffer.unlock()}writeData(e,t,s){let i=this.element[e];if(i){s>this.vertexBuffer.numVertices&&(s=this.vertexBuffer.numVertices);let r=i.numComponents;if(this.vertexBuffer.getFormat().interleaved){let a=0;for(let o=0;o<s;o++)i.setFromArray(a,t,o*r),a+=i.stride}else if(t.length>s*r){let a=s*r;if(ArrayBuffer.isView(t))t=t.subarray(0,a),i.array.set(t);else for(let o=0;o<a;o++)i.array[o]=t[o]}else i.array.set(t)}}readData(e,t){let s=this.element[e],i=0;if(s){i=this.vertexBuffer.numVertices;let r,a=s.numComponents,o=i*a;if(this.vertexBuffer.getFormat().interleaved){Array.isArray(t)&&(t.length=0),s.index=0;let l=0;for(r=0;r<i;r++)s.getToArray(l,t,r*a),l+=s.stride}else if(ArrayBuffer.isView(t))t.set(t.length>=o?s.array:s.array.subarray(0,t.length));else for(t.length=0,r=0;r<o;r++)t[r]=s.array[r]}return i}};var xr=class n{static ContentType={AAC:"audio/aac",BASIS:"image/basis",BIN:"application/octet-stream",DDS:"image/dds",FORM_URLENCODED:"application/x-www-form-urlencoded",GIF:"image/gif",GLB:"model/gltf-binary",JPEG:"image/jpeg",JSON:"application/json",MP3:"audio/mpeg",MP4:"audio/mp4",OGG:"audio/ogg",OPUS:'audio/ogg; codecs="opus"',PNG:"image/png",TEXT:"text/plain",WAV:"audio/x-wav",XML:"application/xml"};static ResponseType={TEXT:"text",ARRAY_BUFFER:"arraybuffer",BLOB:"blob",DOCUMENT:"document",JSON:"json"};static binaryExtensions=[".model",".wav",".ogg",".mp3",".mp4",".m4a",".aac",".dds",".basis",".glb",".opus"];static retryDelay=100;withCredentials=!1;_maxConcurrentRequests=128;_activeRequests=0;_sendQueue=[];_sendQueueHead=0;set maxConcurrentRequests(e){this._maxConcurrentRequests=e,this._pump()}get maxConcurrentRequests(){return this._maxConcurrentRequests}get(e,t,s){typeof t=="function"&&(s=t,t={});let i=this.request("GET",e,t,s),{progress:r}=t;if(r){let a=l=>{l.lengthComputable&&r.fire("progress",l.loaded,l.total)},o=l=>{a(l),i.removeEventListener("loadstart",a),i.removeEventListener("progress",a),i.removeEventListener("loadend",o)};i.addEventListener("loadstart",a),i.addEventListener("progress",a),i.addEventListener("loadend",o)}return i}post(e,t,s,i){return typeof s=="function"&&(i=s,s={}),s.postdata=t,this.request("POST",e,s,i)}put(e,t,s,i){return typeof s=="function"&&(i=s,s={}),s.postdata=t,this.request("PUT",e,s,i)}del(e,t,s){return typeof t=="function"&&(s=t,t={}),this.request("DELETE",e,t,s)}request(e,t,s,i){let r,a,o,l=!1;if(typeof s=="function"&&(i=s,s={}),s.retry&&(s=Object.assign({retries:0,maxRetries:5},s)),s.callback=i,s.async==null&&(s.async=!0),s.headers==null&&(s.headers={}),s.postdata!=null)if(s.postdata instanceof Document)o=s.postdata;else if(s.postdata instanceof FormData)o=s.postdata;else if(s.postdata instanceof Object){let f=s.headers["Content-Type"];switch(f===void 0&&(s.headers["Content-Type"]=n.ContentType.FORM_URLENCODED,f=s.headers["Content-Type"]),f){case n.ContentType.FORM_URLENCODED:{o="";let d=!0;for(let u in s.postdata)if(s.postdata.hasOwnProperty(u)){d?d=!1:o+="&";let m=encodeURIComponent(u),p=encodeURIComponent(s.postdata[u]);o+=`${m}=${p}`}break}default:case n.ContentType.JSON:f==null&&(s.headers["Content-Type"]=n.ContentType.JSON),o=JSON.stringify(s.postdata);break}}else o=s.postdata;if(s.cache===!1){let f=N();r=new Br(t),r.query?r.query=`${r.query}&ts=${f}`:r.query=`ts=${f}`,t=r.toString()}s.query&&(r=new Br(t),a=xn(r.getQuery(),s.query),r.setQuery(a),t=r.toString());let c=new XMLHttpRequest;c.open(e,t,s.async),c.withCredentials=s.withCredentials!==void 0?s.withCredentials:this.withCredentials,c.responseType=s.responseType||this._guessResponseType(t);for(let f in s.headers)s.headers.hasOwnProperty(f)&&c.setRequestHeader(f,s.headers[f]);c.onreadystatechange=()=>{this._onReadyStateChange(e,t,s,c)},c.onerror=()=>{this._onError(e,t,s,c),l=!0};let h=()=>{try{c.send(o)}catch(f){this._releaseSlot(c),!l&&typeof s.error=="function"&&s.error(c.status,c,f)}};return this._acquire(c,s,h),c}_guessResponseType(e){let t=new Br(e),s=oe.getExtension(t.path).toLowerCase();return n.binaryExtensions.indexOf(s)>=0?n.ResponseType.ARRAY_BUFFER:s===".json"?n.ResponseType.JSON:s===".xml"?n.ResponseType.DOCUMENT:n.ResponseType.TEXT}_isBinaryContentType(e){return[n.ContentType.BASIS,n.ContentType.BIN,n.ContentType.DDS,n.ContentType.GLB,n.ContentType.MP3,n.ContentType.MP4,n.ContentType.OGG,n.ContentType.OPUS,n.ContentType.WAV].indexOf(e)>=0}_isBinaryResponseType(e){return e===n.ResponseType.ARRAY_BUFFER||e===n.ResponseType.BLOB||e===n.ResponseType.JSON}_onReadyStateChange(e,t,s,i){if(i.readyState===4){let r=i.status;if(r===0){let a=i.responseURL;a&&!a.startsWith("http:")&&!a.startsWith("https:")?this._onSuccess(e,t,s,i):this._onError(e,t,s,i)}else r>=200&&r<300||r===304?this._onSuccess(e,t,s,i):this._onError(e,t,s,i)}}_onSuccess(e,t,s,i){this._releaseSlot(i);let r,a,o=i.getResponseHeader("Content-Type");o&&(a=o.split(";")[0].trim());try{i.status===204||i.status===205?r=null:this._isBinaryContentType(a)||this._isBinaryResponseType(i.responseType)?r=i.response:a===n.ContentType.JSON||t.split("?")[0].endsWith(".json")?r=JSON.parse(i.responseText):i.responseType===n.ResponseType.DOCUMENT||a===n.ContentType.XML?r=i.responseXML:r=i.responseText,s.callback(null,r)}catch(l){s.callback(l)}}_onError(e,t,s,i){if(this._releaseSlot(i),!s.retrying)if(s.retry&&s.retries<s.maxRetries){s.retries++,s.retrying=!0;let r=R.clamp(Math.pow(2,s.retries)*n.retryDelay,0,s.maxRetryDelay||5e3);console.log(`${e}: ${t} - Error ${i.status}. Retrying in ${r} ms`),setTimeout(()=>{s.retrying=!1,this.request(e,t,s,s.callback)},r)}else s.callback(i.status===0?"Network error":i.status,null)}_acquire(e,t,s){let i=this._maxConcurrentRequests,r=i>0&&Number.isFinite(i)&&t.async!==!1;!r||this._activeRequests<i?(r&&(this._activeRequests++,e._slotHeld=!0),s()):this._sendQueue.push({xhr:e,send:s})}_releaseSlot(e){e._slotHeld&&(e._slotHeld=!1,this._activeRequests--,this._pump())}_pump(){let e=this._maxConcurrentRequests;if(e>0&&Number.isFinite(e))for(;this._sendQueueHead<this._sendQueue.length&&this._activeRequests<e;){let{xhr:s,send:i}=this._sendQueue[this._sendQueueHead++];this._activeRequests++,s._slotHeld=!0,i()}else for(;this._sendQueueHead<this._sendQueue.length;)this._sendQueue[this._sendQueueHead++].send();this._sendQueueHead===this._sendQueue.length?(this._sendQueue.length=0,this._sendQueueHead=0):this._sendQueueHead>256&&(this._sendQueue=this._sendQueue.slice(this._sendQueueHead),this._sendQueueHead=0)}},Mt=new xr,Yp=()=>Mt.withCredentials?"include":"same-origin";var iu=0,ru=1,Mi=2,lt=3,au=4,xo=5,vo=6,ou=7,nu=8,lu=9,cu=10,qp={[iu]:"SUBTRACTIVE",[ru]:"ADDITIVE",[Mi]:"NORMAL",[lt]:"NONE",[au]:"PREMULTIPLIED",[xo]:"MULTIPLICATIVE",[vo]:"ADDITIVEALPHA",[ou]:"MULTIPLICATIVE2X",[nu]:"SCREEN",[lu]:"MIN",[cu]:"MAX"},bt="none";var jp="exp2",hu=0,Sa=2,$p={[hu]:"NONE",[Sa]:"SCHLICK"};var Kp=15,bi=0,ke=1,Fi=2,Oi=3,Ta=4,H=0,ie=1;var re=2;var uc={[H]:"DIRECTIONAL",[ie]:"OMNI",[re]:"SPOT"},Ea=100,St=0,Zs=1,Qs=2,Js=3,Zp={[St]:"PUNCTUAL",[Zs]:"RECT",[Qs]:"DISK",[Js]:"SPHERE"},Co=0,dy=1,Qp={[Co]:"LINEAR",[dy]:"INVERSESQUARED"},ct=0;var xa=2;var vr=3;var fu=4;var Ao=5;var ei=6,du=7,uu=8,uy=9,Ke=new Map([[Ao,{name:"PCF1_32F",kind:"PCF1",format:pt,pcf:!0}],[ct,{name:"PCF3_32F",kind:"PCF3",format:pt,pcf:!0}],[fu,{name:"PCF5_32F",kind:"PCF5",format:pt,pcf:!0}],[du,{name:"PCF1_16F",kind:"PCF1",format:Hs,pcf:!0}],[uu,{name:"PCF3_16F",kind:"PCF3",format:Hs,pcf:!0}],[uy,{name:"PCF5_16F",kind:"PCF5",format:Hs,pcf:!0}],[xa,{name:"VSM_16F",kind:"VSM",format:Le,vsm:!0}],[vr,{name:"VSM_32F",kind:"VSM",format:Ie,vsm:!0}],[ei,{name:"PCSS_32F",kind:"PCSS",format:ye,pcss:!0}]]);var Jp=255;var mc=1;var Tt=0,va=1,Cr=0,Ar=1,Ro=2,yo=0,my=1,e_={[yo]:"NONE",[my]:"BOX"},mu="mul";var Rs=0,Ft=1,pc={[Rs]:"NONE",[Ft]:"SRGB"},Ni=0;var t_=4;var ys=6;var Ca=["LINEAR","FILMIC","HEJL","ACES","ACES2","NEUTRAL","NONE","AGX","AGX_PUNCHY"],py=0,pu=1,_y=2,s_={[py]:"NONE",[pu]:"AO",[_y]:"GLOSSDEPENDENT"},Ot="none",Aa="envAtlas",Ra="envAtlasHQ",ya="cubeMap",_u="sphereMap",_c="planar",i_={[Ot]:"NONE",[Aa]:"ENVATLAS",[Ra]:"ENVATLASHQ",[ya]:"CUBEMAP",[_u]:"SPHEREMAP",[_c]:"PLANAR"},Po="ambientSH",Do="envAtlas",Lo="constant",r_={[Po]:"AMBIENTSH",[Do]:"ENVALATLAS",[Lo]:"CONSTANT"},Rr=1,ti=2,gu=4,Su=8,Io=16,Jt=32,gc=64,Sc=128,yr=256,Pr=512,si=1024,ii=2048,Tc=4096,ri=8192,Bi=16384,wo=32768,Pa=65536,Mo=131072,bo=262144,Tu=524288,Eu=1048576,xu=2097152,vu=4194304,Cu=8388608,Au=16777216,Ps=33554432,Ze=0,ht=1,Ec=2,Se=1,Ve=2,We=4,xc=Se|Ve,Ui=0,Et=1,a_=2,Dr=3,Ru=4;var yu=0,Fo=1,Oo=2,o_={[yu]:"SIMPLE",[Fo]:"SLICED",[Oo]:"TILED"};var n_=1,Pu=0;var Da=0,l_=1,vc=2,Cc=3,c_=4,h_=5,Du=0,f_=1;var ki="infinite",d_="box",u_="dome",xt="none",gy="bayer2",Sy="bayer4",Ty="bayer8",Ey="bayer16",xy="bluenoise",vy="ignnoise",Lr="offset",Lu="occlusion",m_={[Lr]:"OFFSET",[Lu]:"OCCLUSION"},Ac={[xt]:"NONE",[gy]:"BAYER2",[Sy]:"BAYER4",[Ty]:"BAYER8",[Ey]:"BAYER16",[xy]:"BLUENOISE",[vy]:"IGNNOISE"},p_="prerender",__="postrender",g_="prerender:layer",S_="postrender:layer",No="precull",Bo="postcull",T_="cull:end";var E_="pcShadowCamera";var Ds="depth",Iu={[Ds]:qe.uniformName},Rc=["instance_lightMap","texture_dirLightMap"];var Vi=class{uniformFormats=[];bindGroupFormats=[];vertexFormat;viewTextures=null;constructor(e,t,s){this.uniformFormats[It]=e,this.vertexFormat=t,e&&s&&(this.viewTextures=s)}hasUniform(e){return this.getUniformBindGroup(e)>=0}getUniformBindGroup(e){for(let t=0;t<this.uniformFormats.length;t++)if(this.uniformFormats[t]?.get(e))return t;return-1}hasTexture(e){return!!this.getTexture(e)}getTexture(e){for(let t=0;t<this.bindGroupFormats.length;t++){let i=this.bindGroupFormats[t]?.getTexture(e);if(i)return i}return null}debugCheckMeshUniform(e){}getVertexElement(e){return this.vertexFormat?.elements.find(t=>t.name===e)}generateKey(e){let t="",{uniformFormats:s,bindGroupFormats:i}=this;for(let r=0;r<s.length;r++){let a=s[r];a&&(t+=`|u${r}:${a.key}`)}for(let r=0;r<i.length;r++){let a=i[r];a&&(t+=`|b${r}:${a.key}`)}return e.isWebGPU&&(t+=`|v:${this.vertexFormat?.shaderProcessingHashString}`,this.viewTextures&&(t+="|vt")),t}};var x_=new de;function ai(n){return x_.get(n)}function v_(n,e){x_.get(n,()=>e)}var Ls=class{static definesHash(e){let t=Array.from(e).sort((s,i)=>s[0]>i[0]?1:-1);return Me(JSON.stringify(t))}};var Cy=new de,wu=class{index;name;defines=new Map;constructor(e,t,s={}){this.name=e,this.index=t,Object.assign(this,s),this.buildShaderDefines()}buildShaderDefines(){let e;if(this.isShadow){if(e="SHADOW",this.lightType!==void 0){let t=Ke.get(this.shadowType);(this.lightType===H||!t.vsm&&this.lightType===re)&&this.defines.set("PERSPECTIVE_DEPTH",""),this.defines.set("LIGHT_TYPE",`${uc[this.lightType]}`),this.defines.set("SHADOW_TYPE",`${t.name}`)}}else this.isForward?e="FORWARD":this.index===Dr?e="PICK":this.index===Ru&&(e="PICK",this.defines.set("DEPTH_PICK_PASS",""));e&&this.defines.set(`${e}_PASS`,""),this.defines.set(`${this.name.toUpperCase()}_PASS`,"")}},Xe=class n{passesNamed=new Map;passesIndexed=[];nextIndex=0;constructor(){let e=(t,s,i)=>{let r=this.allocate(t,i)};e("forward",Ui,{isForward:!0}),e("prepass",Et),e("shadow",a_),e("pick",Dr),e("depth_pick",Ru)}static get(e){return Cy.get(e,()=>new n)}allocate(e,t){let s=this.passesNamed.get(e);return s===void 0&&(s=new wu(e,this.nextIndex,t),this.passesNamed.set(s.name,s),this.passesIndexed[s.index]=s,this.nextIndex++),s}getByIndex(e){return this.passesIndexed[e]}getByName(e){return this.passesNamed.get(e)}};var Uo=class extends Map{_validations;_keyDirty=!1;_key="";constructor(e){super(),this._validations=e}set(e,t){return(!this.has(e)||this.get(e)!==t)&&this.markDirty(),super.set(e,t)}add(e,t=!0){for(let[s,i]of Object.entries(e))(t||!this.has(s))&&this.set(s,i);return this}delete(e){let t=this.has(e),s=super.delete(e);return t&&s&&this.markDirty(),s}clear(){this.size>0&&this.markDirty(),super.clear()}markDirty(){this._dirty=!0,this._keyDirty=!0}isDirty(){return this._dirty}resetDirty(){this._dirty=!1}get key(){return this._keyDirty&&(this._keyDirty=!1,this._key=Array.from(this.entries()).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${e}=${Me(t)}`).join(",")),this._key}copy(e){for(let t of this.keys())e.has(t)||this.delete(t);for(let[t,s]of e)this.set(t,s);return this}};var Ay=new de,I=class n{static _validations=new Map;glsl=new Uo(n._validations);wgsl=new Uo(n._validations);static get(e,t=L){let s=Ay.get(e,()=>new n);return t===L?s.glsl:s.wgsl}static registerValidation(e,t){}version="";get useWGSL(){return this.glsl.size===0||this.wgsl.size>0}get key(){return`GLSL:${this.glsl.key}|WGSL:${this.wgsl.key}|API:${this.version}`}isDirty(){return this.glsl.isDirty()||this.wgsl.isDirty()}resetDirty(){this.glsl.resetDirty(),this.wgsl.resetDirty()}copy(e){return this.version=e.version,this.glsl.copy(e.glsl),this.wgsl.copy(e.wgsl),this}};var oi=class{static merge(...e){let t=new Map(e[0]??[]);for(let s=1;s<e.length;s++){let i=e[s];if(i)for(let[r,a]of i)t.set(r,a)}return t}};var Mu=class extends Ls{constructor(e,t){super(),this.key=e,this.shaderDefinition=t}generateKey(e){return this.key}createShaderDefinition(e,t){return this.shaderDefinition}},W=class n{static createShader(e,t){let s=ai(e),i=s.getCachedShader(t.uniqueName);if(!i){let r=e.shaderLanguage===b&&(!!t.vertexWGSL||!!t.vertexChunk)&&(!!t.fragmentWGSL||!!t.fragmentChunk),a=I.get(e,r?b:L),o=t.vertexChunk?a.get(t.vertexChunk):r?t.vertexWGSL:t.vertexGLSL,l=t.fragmentChunk?a.get(t.fragmentChunk):r?t.fragmentWGSL:t.fragmentGLSL,c=oi.merge(a,t.fragmentIncludes),h=oi.merge(a,t.vertexIncludes);i=new As(e,tt.createDefinition(e,{name:t.uniqueName,shaderLanguage:r?b:L,attributes:t.attributes,vertexCode:o,fragmentCode:l,useTransformFeedback:t.useTransformFeedback,vertexIncludes:h,vertexDefines:t.vertexDefines,fragmentIncludes:c,fragmentDefines:t.fragmentDefines,fragmentOutputTypes:t.fragmentOutputTypes,useDualSourceBlending:t.useDualSourceBlending})),s.setCachedShader(t.uniqueName,i)}return i}static getCoreDefines(e,t){let s=new Map(e.defines);return t.cameraShaderParams.defines.forEach((r,a)=>s.set(a,r)),Xe.get(t.device).getByIndex(t.pass).defines.forEach((r,a)=>s.set(a,r)),t.device.supportsMeshInstanceStorage&&(t.objDefs&(Jt|Bi|wo))===0&&s.set("MESH_INSTANCE_STORAGE",""),s}static processShader(e,t){let s=e.definition,r=`${s.name??"shader"}-id-${e.id}`,a=new Mu(r,s),o="shader",l=ai(e.device);l.register(o,a);let c=l.getProgram(o,{},t);return l.unregister(o),c}static getScreenDepthChunkKey(e){let{sceneDepthMapLinear:t,sceneDepthMapPacked:s,sceneDepthMapReciprocal:i}=e;return t?s?"-linearPacked":i?"-linearReciprocal":"-linear":""}static addScreenDepthChunkDefines(e,t){return e.sceneDepthMapLinear&&(t.set("SCENE_DEPTHMAP_LINEAR",""),e.sceneDepthMapPacked&&t.set("SCENE_DEPTHMAP_PACKED",""),e.sceneDepthMapReciprocal&&t.set("SCENE_DEPTHMAP_RECIPROCAL","")),n.getScreenDepthChunkKey(e)}};var Ry={type:cs,base:0,count:6,indexed:!0},ko=new F,Vo=new F,bu=new Tr,Ir=class{uniformBuffer;bindGroup;constructor(e){let t=e.device;if(this.shader=e,t.usesMeshBindGroups){let s=new Vi;this.shader=W.processShader(e,s);let i=this.shader.meshUniformBufferFormat;i&&(this.uniformBuffer=new gt(t,i,!1));let r=this.shader.meshBindGroupFormat;this.bindGroup=new _t(t,r)}}destroy(){this.uniformBuffer?.destroy(),this.uniformBuffer=null,this.bindGroup?.destroy(),this.bindGroup=null}render(e,t,s){let i=this.shader.device;e&&(ko.set(i.vx,i.vy,i.vw,i.vh),Vo.set(i.sx,i.sy,i.sw,i.sh),t=t??e,i.setViewport(e.x,e.y,e.z,e.w),i.setScissor(t.x,t.y,t.z,t.w)),i.setVertexBuffer(i.quadVertexBuffer);let r=this.shader;if(i.setShader(r),i.usesMeshBindGroups){i.setBindGroup(It,i.emptyBindGroup),i.setBindGroup(qs,i.emptyBindGroup);let a=this.bindGroup;a.update(),i.setBindGroup(gr,a);let o=this.uniformBuffer;o?(o.update(bu),i.setBindGroup(Sr,bu.bindGroup,bu.offsets)):i.setBindGroup(Sr,i.emptyBindGroup)}i.draw(Ry,i.quadIndexBuffer,s),e&&(i.setViewport(ko.x,ko.y,ko.z,ko.w),i.setScissor(Vo.x,Vo.y,Vo.z,Vo.w))}};var _e=class extends et{_shader=null;quadRender=null;cullMode=0;frontFace=0;blendState=se.NOBLEND;depthState=ze.NODEPTH;stencilFront=null;stencilBack=null;viewport;scissor;numInstances;set shader(e){e!==this._shader&&(this.quadRender?.destroy(),this.quadRender=null,this._shader=e,e&&(this.quadRender=new Ir(e)))}get shader(){return this._shader}destroy(){this.shader=null,super.destroy()}execute(){this.device.setDrawStates(this.blendState,this.depthState,this.cullMode,this.frontFace,this.stencilFront,this.stencilBack);let t=this.quadRender;t&&this.numInstances!==0&&t.render(this.viewport,this.scissor,this.numInstances)}precompile(){this.before(),this.onBefore?.(this),this.precompileExecute(),this.after()}};var yy=new F;function C_(n,e,t,s,i,r){let a=new _e(n);a.name=r??"RenderPassQuad",a.shader=t,a.init(e),a.blendState=n.blendState,s||(s=yy.set(0,0,e?e.width:n.width,e?e.height:n.height)),a.viewport=s,a.scissor=i,n.isWebGPU&&e===null&&n.samples>1&&a.setStoreColor(!0),a.render(),a.destroy()}var Py=0,A_=(n,e,t)=>{if(ArrayBuffer.isView(e))n.set(t===e.length?e:e.subarray(0,t));else for(let s=0;s<t;s++)n[s]=e[s]},Gi=class{constructor(){this.initDefaults()}initDefaults(){this.recreate=!1,this.verticesUsage=0,this.indicesUsage=0,this.maxVertices=0,this.maxIndices=0,this.vertexCount=0,this.indexCount=0,this.vertexStreamsUpdated=!1,this.indexStreamUpdated=!1,this.vertexStreamDictionary={},this.indices=null}_changeVertexCount(e,t){this.vertexCount||(this.vertexCount=e)}static DEFAULT_COMPONENTS_POSITION=3;static DEFAULT_COMPONENTS_NORMAL=3;static DEFAULT_COMPONENTS_UV=2;static DEFAULT_COMPONENTS_COLORS=4},Fu=class{constructor(e,t,s,i,r){this.data=e,this.componentCount=t,this.dataType=s,this.dataTypeNormalize=i,this.asInt=r}},Is=class n extends da{indexBuffer=[null];vertexBuffer=null;primitive=[{type:0,base:0,baseVertex:0,count:0}];skin=null;boneAabb=null;_aabbVer=0;_aabb=new Ne;_geometryData=null;_morph=null;_storageIndex=!1;_storageVertex=!1;constructor(e,t){super(),this.id=Py++,this.device=e,this._storageIndex=t?.storageIndex||!1,this._storageVertex=t?.storageVertex||!1}static fromGeometry(e,t,s={}){let i=new n(e,s),{positions:r,normals:a,tangents:o,colors:l,uvs:c,uvs1:h,blendIndices:f,blendWeights:d,indices:u}=t;return r&&i.setPositions(r),a&&i.setNormals(a),o&&i.setVertexStream(hs,o,4),l&&i.setColors32(l),c&&i.setUvs(0,c),h&&i.setUvs(1,h),f&&i.setVertexStream(Yt,f,4,f.length/4,Qr),d&&i.setVertexStream(Xt,d,4),u&&i.setIndices(u),i.update(),i}set morph(e){e!==this._morph&&(this._morph&&this._morph.decRefCount(),this._morph=e,e&&e.incRefCount())}get morph(){return this._morph}set aabb(e){this._aabb=e,this._aabbVer++}get aabb(){return this._aabb}destroy(){let e=this.morph;e&&(this.morph=null,e.refCount<1&&e.destroy()),this.vertexBuffer&&(this.vertexBuffer.destroy(),this.vertexBuffer=null);for(let t=0;t<this.indexBuffer.length;t++)this._destroyIndexBuffer(t);this.indexBuffer.length=0,this._geometryData=null}_destroyIndexBuffer(e){this.indexBuffer[e]&&(this.indexBuffer[e].destroy(),this.indexBuffer[e]=null)}_initBoneAabbs(e){this.boneAabb=[],this.boneUsed=[];let t,s,i,r,a,o=[],l=[],c=this.boneUsed,h=this.skin.boneNames.length,f,d,u;for(let x=0;x<h;x++)o[x]=new S(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),l[x]=new S(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);let m=new ga(this.vertexBuffer),p=m.element[k],_=m.element[Xt],g=m.element[Yt],T=this.vertexBuffer.numVertices;for(let x=0;x<T;x++){for(let v=0;v<4;v++)if(_.array[_.index+v]>0){let A=g.array[g.index+v];if(c[A]=!0,t=p.array[p.index],s=p.array[p.index+1],i=p.array[p.index+2],r=l[A],a=o[A],a.x>t&&(a.x=t),a.y>s&&(a.y=s),a.z>i&&(a.z=i),r.x<t&&(r.x=t),r.y<s&&(r.y=s),r.z<i&&(r.z=i),e){let y=f=t,P=d=s,B=u=i;for(let U=0;U<e.length;U++){let K=e[U],O=K.deltaPositions[x*3],j=K.deltaPositions[x*3+1],ve=K.deltaPositions[x*3+2];O<0?y+=O:f+=O,j<0?P+=j:d+=j,ve<0?B+=ve:u+=ve}a.x>y&&(a.x=y),a.y>P&&(a.y=P),a.z>B&&(a.z=B),r.x<f&&(r.x=f),r.y<d&&(r.y=d),r.z<u&&(r.z=u)}}m.next()}let E=this.vertexBuffer.getFormat().elements.find(x=>x.name===k);if(E&&E.normalize){let x=(()=>{switch(E.dataType){case Zr:return v=>Math.max(v/127,-1);case Qr:return v=>v/255;case Jr:return v=>Math.max(v/32767,-1);case xl:return v=>v/65535;default:return v=>v}})();for(let v=0;v<h;v++)if(c[v]){let C=o[v],A=l[v];C.set(x(C.x),x(C.y),x(C.z)),A.set(x(A.x),x(A.y),x(A.z))}}for(let x=0;x<h;x++){let v=new Ne;v.setMinMax(o[x],l[x]),this.boneAabb.push(v)}}_initGeometryData(){this._geometryData||(this._geometryData=new Gi,this.vertexBuffer&&(this._geometryData.vertexCount=this.vertexBuffer.numVertices,this._geometryData.maxVertices=this.vertexBuffer.numVertices),this.indexBuffer.length>0&&this.indexBuffer[0]&&(this._geometryData.indexCount=this.indexBuffer[0].numIndices,this._geometryData.maxIndices=this.indexBuffer[0].numIndices))}clear(e,t,s=0,i=0){this._initGeometryData(),this._geometryData.initDefaults(),this._geometryData.recreate=!0,this._geometryData.maxVertices=s,this._geometryData.maxIndices=i,this._geometryData.verticesUsage=e?1:0,this._geometryData.indicesUsage=t?1:0}setVertexStream(e,t,s,i,r=fe,a=!1,o=!1){this._initGeometryData();let l=i||t.length/s;this._geometryData._changeVertexCount(l,e),this._geometryData.vertexStreamsUpdated=!0,this._geometryData.vertexStreamDictionary[e]=new Fu(t,s,r,a,o)}getVertexStream(e,t){let s=0,i=!1;if(this._geometryData){let r=this._geometryData.vertexStreamDictionary[e];if(r){i=!0,s=this._geometryData.vertexCount;let a=s*r.componentCount;if(ArrayBuffer.isView(t))A_(t,r.data,Math.min(t.length,a));else{t.length=0;for(let o=0;o<a;o++)t[o]=r.data[o]}}}return i||this.vertexBuffer&&(s=new ga(this.vertexBuffer).readData(e,t)),s}setPositions(e,t=Gi.DEFAULT_COMPONENTS_POSITION,s){this.setVertexStream(k,e,t,s,fe,!1)}setNormals(e,t=Gi.DEFAULT_COMPONENTS_NORMAL,s){this.setVertexStream(Wt,e,t,s,fe,!1)}setUvs(e,t,s=Gi.DEFAULT_COMPONENTS_UV,i){this.setVertexStream(qr+e,t,s,i,fe,!1)}setColors(e,t=Gi.DEFAULT_COMPONENTS_COLORS,s){this.setVertexStream(Qe,e,t,s,fe,!1)}setColors32(e,t){this.setVertexStream(Qe,e,Gi.DEFAULT_COMPONENTS_COLORS,t,Qr,!0)}setIndices(e,t){this._initGeometryData(),this._geometryData.indexStreamUpdated=!0,this._geometryData.indices=e,this._geometryData.indexCount=t||e.length}getPositions(e){return this.getVertexStream(k,e)}getNormals(e){return this.getVertexStream(Wt,e)}getUvs(e,t){return this.getVertexStream(qr+e,t)}getColors(e){return this.getVertexStream(Qe,e)}getIndices(e){let t=0;if(this._geometryData&&this._geometryData.indices){let s=this._geometryData.indices;if(t=this._geometryData.indexCount,ArrayBuffer.isView(e))A_(e,s,Math.min(e.length,t));else{e.length=0;for(let i=0;i<t;i++)e[i]=s[i]}}else this.indexBuffer.length>0&&this.indexBuffer[0]&&(t=this.indexBuffer[0].readData(e));return t}update(e=cs,t=!0){if(this._geometryData){if(t){let r=this._geometryData.vertexStreamDictionary[k];r&&r.componentCount===3&&(this._aabb.compute(r.data,this._geometryData.vertexCount),this._aabbVer++)}let s=this._geometryData.recreate;this._geometryData.vertexCount>this._geometryData.maxVertices&&(s=!0,this._geometryData.maxVertices=this._geometryData.vertexCount),s&&this.vertexBuffer&&(this.vertexBuffer.destroy(),this.vertexBuffer=null);let i=this._geometryData.recreate;this._geometryData.indexCount>this._geometryData.maxIndices&&(i=!0,this._geometryData.maxIndices=this._geometryData.indexCount),i&&this.indexBuffer.length>0&&this.indexBuffer[0]&&(this.indexBuffer[0].destroy(),this.indexBuffer[0]=null),this._geometryData.vertexStreamsUpdated&&this._updateVertexBuffer(),this._geometryData.indexStreamUpdated&&this._updateIndexBuffer(),this.primitive[0].type=e,this.indexBuffer.length>0&&this.indexBuffer[0]?this._geometryData.indexStreamUpdated&&(this.primitive[0].count=this._geometryData.indexCount,this.primitive[0].indexed=!0):this._geometryData.vertexStreamsUpdated&&(this.primitive[0].count=this._geometryData.vertexCount,this.primitive[0].indexed=!1),this._geometryData.vertexCount=0,this._geometryData.indexCount=0,this._geometryData.vertexStreamsUpdated=!1,this._geometryData.indexStreamUpdated=!1,this._geometryData.recreate=!1,this.updateRenderStates()}}_buildVertexFormat(e){let t=[];for(let s in this._geometryData.vertexStreamDictionary){let i=this._geometryData.vertexStreamDictionary[s];t.push({semantic:s,components:i.componentCount,type:i.dataType,normalize:i.dataTypeNormalize,asInt:i.asInt})}return new Li(this.device,t,e)}_updateVertexBuffer(){if(!this.vertexBuffer){let s=this._geometryData.maxVertices,i=this._buildVertexFormat(s);this.vertexBuffer=new Zt(this.device,i,s,{usage:this._geometryData.verticesUsage,storage:this._storageVertex})}let e=new ga(this.vertexBuffer),t=this._geometryData.vertexCount;for(let s in this._geometryData.vertexStreamDictionary){let i=this._geometryData.vertexStreamDictionary[s];e.writeData(s,i.data,t),delete this._geometryData.vertexStreamDictionary[s]}e.end()}_updateIndexBuffer(){if(this.indexBuffer.length<=0||!this.indexBuffer[0]){let t=this._geometryData.maxVertices,s=t>65535||t===0?2:1,i=this._storageIndex?{storage:!0}:void 0;this.indexBuffer[0]=new xs(this.device,s,this._geometryData.maxIndices,this._geometryData.indicesUsage,void 0,i)}let e=this._geometryData.indices;e&&(this.indexBuffer[0].writeData(e,this._geometryData.indexCount),this._geometryData.indices=null)}prepareRenderState(e){e===Ar?this.generateWireframe():e===Ro&&(this.primitive[Ro]={type:pl,base:0,baseVertex:0,count:this.vertexBuffer?this.vertexBuffer.numVertices:0,indexed:!1})}updateRenderStates(){this.primitive[Ro]&&this.prepareRenderState(Ro),this.primitive[Ar]&&this.prepareRenderState(Ar)}generateWireframe(){this._destroyIndexBuffer(Ar);let e=this.vertexBuffer.numVertices,t,s;if(this.indexBuffer.length>0&&this.indexBuffer[0]){let r=[[0,1],[1,2],[2,0]],a=this.primitive[Cr].base,o=this.primitive[Cr].count,l=this.primitive[Cr].baseVertex||0,c=this.indexBuffer[Cr],h=_o[c.format],f=new h(c.storage),d=new h(o*2),u=new Set,m=0;for(let p=a;p<a+o;p+=3)for(let _=0;_<3;_++){let g=f[p+r[_][0]]+l,T=f[p+r[_][1]]+l,E=g>T?T*e+g:g*e+T;u.has(E)||(u.add(E),d[m++]=g,d[m++]=T)}u.clear(),s=c.format,t=d.slice(0,m)}else{let r=e-e%3,a=r/3*6;s=a>65535?2:1,t=a>65535?new Uint32Array(a):new Uint16Array(a);let o=0;for(let l=0;l<r;l+=3)t[o++]=l,t[o++]=l+1,t[o++]=l+1,t[o++]=l+2,t[o++]=l+2,t[o++]=l}let i=new xs(this.vertexBuffer.device,s,t.length,0,t.buffer);this.primitive[Ar]={type:Yr,base:0,baseVertex:0,count:t.length,indexed:!0},this.indexBuffer[Ar]=i}};var R_=new M,Ou=new S,y_=new Ae,Nu=new Ae,P_=new S,D_=new S,Dy=new M,Ly=new Ae,vt=new S,Go=new M,Ct=new Ae,La=new Ae,L_=new M,Bu=new S,yc=new S;function I_(n,e){return n instanceof Function?n:t=>{let s=t[n];return s instanceof Function&&(s=s()),s===e}}function w_(n,e){if(e(n))return n;let t=n._children,s=t.length;for(let i=0;i<s;++i){let r=w_(t[i],e);if(r)return r}return null}var Nt=class extends ne{name;tags=new Nr(this);localPosition=new S;localRotation=new Ae;localScale=new S(1,1,1);localEulerAngles=new S;position=new S;rotation=new Ae;eulerAngles=new S;_scale=null;localTransform=new M;_dirtyLocal=!1;_aabbVer=0;_frozen=!1;worldTransform=new M;_dirtyWorld=!1;_deformedRenderVersion=-1;_worldScaleSign=0;_normalMatrix=new ss;_dirtyNormal=!0;_right=null;_up=null;_forward=null;_parent=null;_children=[];_graphDepth=0;_enabled=!0;_enabledInHierarchy=!1;scaleCompensation=!1;constructor(e="Untitled"){super(),this.name=e}get right(){return this._right||(this._right=new S),this.getWorldTransform().getX(this._right).normalize()}get up(){return this._up||(this._up=new S),this.getWorldTransform().getY(this._up).normalize()}get forward(){return this._forward||(this._forward=new S),this.getWorldTransform().getZ(this._forward).normalize().mulScalar(-1)}get normalMatrix(){let e=this._normalMatrix;return this._dirtyNormal&&(e.invertMat4(this.getWorldTransform()).transpose(),this._dirtyNormal=!1),e}set enabled(e){this._enabled!==e&&(this._enabled=e,(e&&this._parent?.enabled||!e)&&this._notifyHierarchyStateChanged(this,e))}get enabled(){return this._enabled&&this._enabledInHierarchy}get parent(){return this._parent}get path(){let e=this._parent;if(!e)return"";let t=this.name;for(;e&&e._parent;)t=`${e.name}/${t}`,e=e._parent;return t}get root(){let e=this;for(;e._parent;)e=e._parent;return e}get children(){return this._children}getChildren(){return this.children}getName(){return this.name}getPath(){return this.path}getRoot(){return this.root}getParent(){return this.parent}setName(e){this.name=e}get graphDepth(){return this._graphDepth}_notifyHierarchyStateChanged(e,t){e._onHierarchyStateChanged(t);let s=e._children;for(let i=0,r=s.length;i<r;i++)s[i]._enabled&&this._notifyHierarchyStateChanged(s[i],t)}_onHierarchyStateChanged(e){this._enabledInHierarchy=e,e&&!this._frozen&&this._unfreezeParentToRoot()}_cloneInternal(e){e.name=this.name;let t=this.tags._list;e.tags.clear();for(let s=0;s<t.length;s++)e.tags.add(t[s]);e.localPosition.copy(this.localPosition),e.localRotation.copy(this.localRotation),e.localScale.copy(this.localScale),e.localEulerAngles.copy(this.localEulerAngles),e.position.copy(this.position),e.rotation.copy(this.rotation),e.eulerAngles.copy(this.eulerAngles),e.localTransform.copy(this.localTransform),e._dirtyLocal=this._dirtyLocal,e.worldTransform.copy(this.worldTransform),e._dirtyWorld=this._dirtyWorld,e._dirtyNormal=this._dirtyNormal,e._aabbVer=this._aabbVer+1,e._enabled=this._enabled,e.scaleCompensation=this.scaleCompensation,e._enabledInHierarchy=!1}clone(){let e=new this.constructor;return this._cloneInternal(e),e}copy(e){return e._cloneInternal(this),this}destroy(){this.remove();let e=this._children;for(;e.length;){let t=e.pop();t._parent=null,t.destroy()}this.fire("destroy",this),this.off()}find(e,t){let s=[],i=I_(e,t);return this.forEach(r=>{i(r)&&s.push(r)}),s}findOne(e,t){let s=I_(e,t);return w_(this,s)}findByTag(...e){let t=[],s=(i,r)=>{r&&i.tags.has(...e)&&t.push(i);for(let a=0;a<i._children.length;a++)s(i._children[a],!0)};return s(this,!1),t}findByName(e){return this.findOne("name",e)}findByPath(e){let t=Array.isArray(e)?e:e.split("/"),s=this;for(let i=0,r=t.length;i<r;++i)if(s=s.children.find(a=>a.name===t[i]),!s)return null;return s}forEach(e,t){e.call(t,this);let s=this._children,i=s.length;for(let r=0;r<i;++r)s[r].forEach(e,t)}isDescendantOf(e){let t=this._parent;for(;t;){if(t===e)return!0;t=t._parent}return!1}isAncestorOf(e){return e.isDescendantOf(this)}getEulerAngles(){return this.getWorldTransform().getEulerAngles(this.eulerAngles),this.eulerAngles}getLocalEulerAngles(){return this.localRotation.getEulerAngles(this.localEulerAngles),this.localEulerAngles}getLocalPosition(){return this.localPosition}getLocalRotation(){return this.localRotation}getLocalScale(){return this.localScale}getLocalTransform(){return this._dirtyLocal&&(this.localTransform.setTRS(this.localPosition,this.localRotation,this.localScale),this._dirtyLocal=!1),this.localTransform}getPosition(){return this.getWorldTransform().getTranslation(this.position),this.position}getRotation(){return this.rotation.setFromMat4(this.getWorldTransform()),this.rotation}getScale(){return this._scale||(this._scale=new S),this.getWorldTransform().getScale(this._scale)}getWorldTransform(){return!this._dirtyLocal&&!this._dirtyWorld?this.worldTransform:(this._parent&&this._parent.getWorldTransform(),this._sync(),this.worldTransform)}get worldScaleSign(){return this._worldScaleSign===0&&(this._worldScaleSign=this.getWorldTransform().scaleSign),this._worldScaleSign}remove(){this._parent?.removeChild(this)}reparent(e,t){this.remove(),e&&(t>=0?e.insertChild(this,t):e.addChild(this))}setLocalEulerAngles(e,t,s){this.localRotation.setFromEulerAngles(e,t,s),this._dirtyLocal||this._dirtifyLocal()}setLocalPosition(e,t,s){e instanceof S?this.localPosition.copy(e):this.localPosition.set(e,t,s),this._dirtyLocal||this._dirtifyLocal()}setLocalRotation(e,t,s,i){e instanceof Ae?this.localRotation.copy(e):this.localRotation.set(e,t,s,i),this._dirtyLocal||this._dirtifyLocal()}setLocalScale(e,t,s){e instanceof S?this.localScale.copy(e):this.localScale.set(e,t,s),this._dirtyLocal||this._dirtifyLocal()}setLocalPositionFromArray(e){let t=this.localPosition;t.x=e[0],t.y=e[1],t.z=e[2],this._dirtyLocal||this._dirtifyLocal()}setLocalRotationFromArray(e){let t=this.localRotation;t.x=e[0],t.y=e[1],t.z=e[2],t.w=e[3],this._dirtyLocal||this._dirtifyLocal()}setLocalScaleFromArray(e){let t=this.localScale;t.x=e[0],t.y=e[1],t.z=e[2],this._dirtyLocal||this._dirtifyLocal()}_dirtifyLocal(){this._dirtyLocal||(this._dirtyLocal=!0,this._dirtyWorld||this._dirtifyWorld())}markDeformedRendered(e){let t=this;for(;t&&t._deformedRenderVersion!==e;)t._deformedRenderVersion=e,t=t._parent}_unfreezeParentToRoot(){let e=this._parent;for(;e;)e._frozen=!1,e=e._parent}_dirtifyWorld(){this._dirtyWorld||this._unfreezeParentToRoot(),this._dirtifyWorldInternal()}_dirtifyWorldInternal(){if(!this._dirtyWorld){this._frozen=!1,this._dirtyWorld=!0;for(let e=0;e<this._children.length;e++)this._children[e]._dirtyWorld||this._children[e]._dirtifyWorldInternal()}this._dirtyNormal=!0,this._worldScaleSign=0,this._aabbVer++}setPosition(e,t,s){e instanceof S?vt.copy(e):vt.set(e,t,s),this._parent===null?this.localPosition.copy(vt):(Go.copy(this._parent.getWorldTransform()).invert(),Go.transformPoint(vt,this.localPosition)),this._dirtyLocal||this._dirtifyLocal()}setRotation(e,t,s,i){if(e instanceof Ae?Ct.copy(e):Ct.set(e,t,s,i),this._parent===null)this.localRotation.copy(Ct);else{let r=this._parent.getRotation();La.copy(r).invert(),this.localRotation.copy(La).mul(Ct)}this._dirtyLocal||this._dirtifyLocal()}setPositionAndRotation(e,t){if(this._parent===null)this.localPosition.copy(e),this.localRotation.copy(t);else{let s=this._parent.getWorldTransform();Go.copy(s).invert(),Go.transformPoint(e,this.localPosition),this.localRotation.setFromMat4(Go).mul(t)}this._dirtyLocal||this._dirtifyLocal()}setEulerAngles(e,t,s){if(this.localRotation.setFromEulerAngles(e,t,s),this._parent!==null){let i=this._parent.getRotation();La.copy(i).invert(),this.localRotation.mul2(La,this.localRotation)}this._dirtyLocal||this._dirtifyLocal()}addChild(e){this._prepareInsertChild(e),this._children.push(e),this._onInsertChild(e)}addChildAndSaveTransform(e){let t=e.getPosition(),s=e.getRotation();this._prepareInsertChild(e),e.setPosition(Dy.copy(this.worldTransform).invert().transformPoint(t)),e.setRotation(Ly.copy(this.getRotation()).invert().mul(s)),this._children.push(e),this._onInsertChild(e)}insertChild(e,t){this._prepareInsertChild(e),this._children.splice(t,0,e),this._onInsertChild(e)}_prepareInsertChild(e){e.remove()}_fireOnHierarchy(e,t,s){this.fire(e,s);for(let i=0;i<this._children.length;i++)this._children[i]._fireOnHierarchy(t,t,s)}_onInsertChild(e){e._parent=this;let t=e._enabled&&this.enabled;e._enabledInHierarchy!==t&&(e._enabledInHierarchy=t,e._notifyHierarchyStateChanged(e,t)),e._updateGraphDepth(),e._dirtifyWorld(),this._frozen&&e._unfreezeParentToRoot(),e._fireOnHierarchy("insert","inserthierarchy",this),this.fire&&this.fire("childinsert",e)}_updateGraphDepth(){this._graphDepth=this._parent?this._parent._graphDepth+1:0;for(let e=0,t=this._children.length;e<t;e++)this._children[e]._updateGraphDepth()}removeChild(e){let t=this._children.indexOf(e);t!==-1&&(this._children.splice(t,1),e._parent=null,e._fireOnHierarchy("remove","removehierarchy",this),this.fire("childremove",e))}_sync(){if(this._dirtyLocal&&(this.localTransform.setTRS(this.localPosition,this.localRotation,this.localScale),this._dirtyLocal=!1),this._dirtyWorld){if(this._parent===null)this.worldTransform.copy(this.localTransform);else if(this.scaleCompensation){let e,t=this._parent,s=this.localScale,i=t;if(i){for(;i&&i.scaleCompensation;)i=i._parent;i&&(i=i._parent,i&&(e=i.worldTransform.getScale(),P_.mul2(e,this.localScale),s=P_))}Nu.setFromMat4(t.worldTransform),y_.mul2(Nu,this.localRotation);let r=t.worldTransform;t.scaleCompensation&&(D_.mul2(e,t.getLocalScale()),R_.setTRS(t.worldTransform.getTranslation(Ou),Nu,D_),r=R_),r.transformPoint(this.localPosition,Ou),this.worldTransform.setTRS(Ou,y_,s)}else this.worldTransform.mulAffine2(this._parent.worldTransform,this.localTransform);this._dirtyWorld=!1}}syncHierarchy(){if(!this._enabled||this._frozen)return;this._frozen=!0,(this._dirtyLocal||this._dirtyWorld)&&this._sync();let e=this._children;for(let t=0,s=e.length;t<s;t++)e[t].syncHierarchy()}lookAt(e,t,s,i=0,r=1,a=0){if(e instanceof S)Bu.copy(e),t instanceof S?yc.copy(t):yc.copy(S.UP);else{if(s===void 0)return;Bu.set(e,t,s),yc.set(i,r,a)}L_.setLookAt(this.getPosition(),Bu,yc),Ct.setFromMat4(L_),this.setRotation(Ct)}translate(e,t,s){e instanceof S?vt.copy(e):vt.set(e,t,s),vt.add(this.getPosition()),this.setPosition(vt)}translateLocal(e,t,s){e instanceof S?vt.copy(e):vt.set(e,t,s),this.localRotation.transformVector(vt,vt),this.localPosition.add(vt),this._dirtyLocal||this._dirtifyLocal()}rotate(e,t,s){if(Ct.setFromEulerAngles(e,t,s),this._parent===null)this.localRotation.mul2(Ct,this.localRotation);else{let i=this.getRotation(),r=this._parent.getRotation();La.copy(r).invert(),Ct.mul2(La,Ct),this.localRotation.mul2(Ct,i)}this._dirtyLocal||this._dirtifyLocal()}rotateLocal(e,t,s){Ct.setFromEulerAngles(e,t,s),this.localRotation.mul(Ct),this._dirtyLocal||this._dirtifyLocal()}};var Ho=8,Pc=[],ni=class{assigned=[];returned=[];intersection=!1;planesData=null;paramsData=null;_assignedPlanes=[];_returnedPlanes=[];_returnedNormals=[];set(e,t=Ho){let s=Math.min(e?.length??0,t);for(let c=0;c<s;c++)(Pc[c]??(Pc[c]=new mt)).copy(e[c]);let{assigned:i,returned:r,_assignedPlanes:a,_returnedPlanes:o,_returnedNormals:l}=this;for(let c=0;c<s;c++){i[c]=(a[c]??(a[c]=new mt)).copy(Pc[c]);let h=o[c];h||(h=o[c]=new mt,l[c]=h.normal),h.normal=l[c],r[c]=h.copy(Pc[c])}i.length=s,r.length=s}copy(e){return this.set(e?.assigned),this.intersection=e?.intersection??!1,this}updateUniforms(){let e=this.assigned,t=this.planesData??(this.planesData=new Float32Array(Ho*4));for(let i=0;i<e.length;i++){let{normal:r,distance:a}=e[i];t[i*4]=r.x,t[i*4+1]=r.y,t[i*4+2]=r.z,t[i*4+3]=a}let s=this.paramsData??(this.paramsData=new Float32Array(2));s[0]=e.length,s[1]=this.intersection?1:0}};var M_=n=>(n&Se?Pa:0)|(n&Ve?Mo:0)|(n&We?bo:0),Ia=n=>(n&Pa?Se:0)|(n&Mo?Ve:0)|(n&bo?We:0);var b_=new de;function wa(n){return b_.get(n)}function F_(n,e){b_.get(n,()=>e)}var Dc=class{cache=new Map;destroy(){this.cache.forEach((e,t)=>{t.destroy()}),this.cache.clear()}incRef(e){let t=(this.cache.get(e)||0)+1;this.cache.set(e,t)}decRef(e){if(e){let t=this.cache.get(e);t&&(t--,t===0?(this.cache.delete(e),e.destroy()):this.cache.set(e,t))}}};var zo=class{static cache=new Dc;static incRef(e){this.cache.incRef(e)}static decRef(e){this.cache.decRef(e)}static destroy(){this.cache.destroy()}};var O_={equals(n,e){if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}};var Lc=class{_counter=0;get(){return this._counter++}};var N_=new Lc;var U_=["clusterWorldTexture","lightsTexture","shadowAtlasTexture","cookieAtlasTexture","scene_envAtlas","scene_skybox","areaLightsLutTex1","areaLightsLutTex2","blueNoiseTex32",qe.uniformName,$t.uniformName,"ssaoTexture"],LO=new Set(U_);var B_=new WeakMap,k_=n=>{if(!n)return null;let e=B_.get(n);if(!e){e=new Set(U_);for(let t=0;n.get(`light${t}_color`);t++)e.add(`light${t}_shadowMap`),e.add(`light${t}_cookie`);B_.set(n,e)}return e};var Iy=new Ne,Ic=new Ne,Uu=new Set,Ma=new Uint32Array(4),V_=[gu,Su,Tu,Eu,xu,vu,Cu,Au],wy=gu|Su|Tu|Eu|xu|vu|Cu|Au|Io|Pr,My=n=>{let e=0,t=n?.format;if(t){for(let s=0;s<V_.length;s++)t.hasUv(s)&&(e|=V_[s]);e|=t.hasColor?Io:0,e|=t.hasTangents?Pr:0}return e},by=Pa|Mo|bo,XO=Se|Ve|We,wc=class{vertexBuffer=null;_destroyVertexBuffer=!1;constructor(e){this.count=e}destroy(){this._destroyVertexBuffer&&this.vertexBuffer?.destroy(),this.vertexBuffer=null}},ku=class{shader;bindGroup=null;uniformBuffer=null;hashes;getBindGroup(e){if(!this.bindGroup){let s=this.shader.meshBindGroupFormat;this.bindGroup=new _t(e,s)}return this.bindGroup}getUniformBuffer(e){if(!this.uniformBuffer){let s=this.shader.meshUniformBufferFormat;this.uniformBuffer=new gt(e,s,!1)}return this.uniformBuffer}destroy(){this.bindGroup?.destroy(),this.bindGroup=null,this.uniformBuffer?.destroy(),this.uniformBuffer=null}},Hi=class n{castShadows=!1;shadowCascadeMask=Jp;cull=!0;drawOrder=0;_drawBucket=127;_node;visible=!0;shaderPassMask=4294967295;visibleThisFrame=!1;flipFacesFactor=1;gsplatInstance=null;id=N_.get();isVisibleFunc=null;instancingData=null;drawCommands=null;meshMetaData=null;parameters=new Map;_scopeParameters=[];_materialOverrides=[];_materialTextureOverrides=[];_materialLayoutVersion=-1;_materialOverridesVersion=0;_materialUniformBuffer=null;_materialBindGroup=null;_syncedMaterialDataVersion=-1;_syncedOverridesVersion=-1;pick=!0;stencilFront=null;stencilBack=null;transparent=!1;_aabb=new Ne;_aabbVer=-1;_aabbMeshVer=-1;_aabbSkinVer=-1;storageSlot=-1;storageSlotVersion=-1;_customAabb=null;_updateAabb=!0;_updateAabbFunc=null;_sortKeyForward=0;_sortKeyDynamic=0;_layer=Kp;_material=null;_skinInstance=null;_morphInstance=null;_receiveShadows=!0;_renderStyle=Cr;_screenSpace=!1;_shaderCache=new Map;_shaderDefs=Pa;_clipPlanes=null;_calculateSortDistance=null;constructor(e,t,s=null){this._node=s,this._mesh=e,e.incRefCount(),this.material=t,this._updateFormatShaderDefs(e.vertexBuffer),this.updateKey()}set node(e){e!==this._node&&(this._node=e,this._aabbVer=-1,this.storageSlotVersion=-1)}get node(){return this._node}set drawBucket(e){this._drawBucket=Math.floor(e)&255,this.updateKey()}get drawBucket(){return this._drawBucket}set renderStyle(e){this._renderStyle=e,this.mesh.prepareRenderState(e)}get renderStyle(){return this._renderStyle}set mesh(e){e!==this._mesh&&(this._mesh&&(!e&&this.storageSlot>=0&&(this._mesh.device.meshInstanceStorage?.free(this.storageSlot),this.storageSlot=-1),this._mesh.decRefCount()),this._mesh=e,this._aabbMeshVer=-1,e&&e.incRefCount()),e&&this._updateFormatShaderDefs(e.vertexBuffer)}get mesh(){return this._mesh}set aabb(e){this._aabb=e}get aabb(){if(!this._updateAabb)return this._aabb;if(this._updateAabbFunc)return this._updateAabbFunc(this._aabb);let{node:e,_mesh:t,_skinInstance:s,_customAabb:i}=this,r=e._aabbVer,a=t?t._aabbVer:-1,o=s&&!i?s._skinUpdateIndex:-1;if(r===this._aabbVer&&a===this._aabbMeshVer&&o===this._aabbSkinVer)return this._aabb;let l=i;if(!l){if(l=Iy,s){if(!t.boneAabb){let u=this._morphInstance?this._morphInstance.morph._targets:null;t._initBoneAabbs(u)}let c=t.boneAabb,h=t.boneUsed,f=s.matrices,d=!0;for(let u=0;u<c.length;u++)h[u]&&(Ic.setFromTransformedAabb(c[u],f[u]),d?(d=!1,l.center.copy(Ic.center),l.halfExtents.copy(Ic.halfExtents)):l.add(Ic))}else if(t?(l.center.copy(t.aabb.center),l.halfExtents.copy(t.aabb.halfExtents)):(l.center.set(0,0,0),l.halfExtents.set(0,0,0)),t&&t.morph){let c=t.morph.aabb;l._expand(c.getMin(),c.getMax())}}return this._aabb.setFromTransformedAabb(l,e.getWorldTransform()),this._aabbVer=r,this._aabbMeshVer=a,this._aabbSkinVer=o,this._aabb}clearShaders(){this._shaderCache.forEach(e=>{e.destroy()}),this._shaderCache.clear()}getShaderInstance(e,t,s,i,r){let a=this._shaderDefs;Ma[0]=e,Ma[1]=t.hash,Ma[2]=a,Ma[3]=i.hash;let o=Nl(Ma),l=this._shaderCache.get(o);if(!l){let c=this._material;if(l=new ku,l.shader=c.variants.get(o),l.hashes=new Uint32Array(Ma),!l.shader){let h=c.getShaderVariant({device:this.mesh.device,scene:s,objDefs:a,cameraShaderParams:i,pass:e,lightList:t,viewUniformFormat:r,vertexFormat:this.mesh.vertexBuffer?.format});c.variants.set(o,h),l.shader=h}this._shaderCache.set(o,l)}return l}set material(e){this.clearShaders();let t=this._material;t&&t.removeMeshInstanceRef(this),this._material=e,this._rebuildParameterLists(),e&&(e.addMeshInstanceRef(this),this.transparent=e.transparent,this.updateKey())}get material(){return this._material}_updateShaderDefs(e){e!==this._shaderDefs&&(this._shaderDefs=e,this.clearShaders())}_updateFormatShaderDefs(e){this._updateShaderDefs(this._shaderDefs&~wy|My(e))}set calculateSortDistance(e){this._calculateSortDistance=e}get calculateSortDistance(){return this._calculateSortDistance}set receiveShadows(e){this._receiveShadows!==e&&(this._receiveShadows=e,this._updateShaderDefs(e?this._shaderDefs&~Rr:this._shaderDefs|Rr))}get receiveShadows(){return this._receiveShadows}set batching(e){this._updateShaderDefs(e?this._shaderDefs|Bi:this._shaderDefs&~Bi)}get batching(){return(this._shaderDefs&Bi)!==0}set skinInstance(e){this._skinInstance=e,this._aabbSkinVer=-1,this._aabbVer=-1,this._updateShaderDefs(e?this._shaderDefs|ti:this._shaderDefs&~ti),this._setupSkinUpdate()}get skinInstance(){return this._skinInstance}set morphInstance(e){this._morphInstance?.destroy(),this._morphInstance=e;let t=this._shaderDefs;t=e&&e.morph.morphPositions?t|si:t&~si,t=e&&e.morph.morphNormals?t|ii:t&~ii,t=e&&e.morph.intRenderFormat?t|ri:t&~ri,this._updateShaderDefs(t)}get morphInstance(){return this._morphInstance}set screenSpace(e){this._screenSpace!==e&&(this._screenSpace=e,this._updateShaderDefs(e?this._shaderDefs|yr:this._shaderDefs&~yr))}get screenSpace(){return this._screenSpace}set key(e){this._sortKeyForward=e}get key(){return this._sortKeyForward}set mask(e){this._updateShaderDefs(this._shaderDefs&~by|M_(e))}get mask(){return Ia(this._shaderDefs)}set clippingPlanes(e){(this._clipPlanes||e?.length)&&((this._clipPlanes??(this._clipPlanes=new ni)).set(e),this._updateClipPlanes())}get clippingPlanes(){return(this._clipPlanes??(this._clipPlanes=new ni)).returned}get clipped(){return(this._shaderDefs&Ps)!==0}set clipIntersection(e){this.clipIntersection!==e&&((this._clipPlanes??(this._clipPlanes=new ni)).intersection=e,this._updateClipPlanes())}get clipIntersection(){return this._clipPlanes?.intersection??!1}_setClipPlanes(e){(this._clipPlanes||e)&&((this._clipPlanes??(this._clipPlanes=new ni)).copy(e),this._updateClipPlanes())}_updateClipPlanes(){let e=this._clipPlanes;e.assigned.length>0?(e.updateUniforms(),this.setParameter("clipPlanes[0]",e.planesData),this.setParameter("clipParams",e.paramsData),this._updateShaderDefs(this._shaderDefs|Ps)):(this.deleteParameter("clipPlanes[0]"),this.deleteParameter("clipParams"),this._updateShaderDefs(this._shaderDefs&~Ps))}set instancingCount(e){this.instancingData&&(this.instancingData.count=e)}get instancingCount(){return this.instancingData?this.instancingData.count:0}destroy(){let e=this.mesh;e&&(this.mesh=null,e.refCount<1&&e.destroy()),this.setRealtimeLightmap(n.lightmapParamNames[0],null),this.setRealtimeLightmap(n.lightmapParamNames[1],null),this._skinInstance?.destroy(),this._skinInstance=null,this.morphInstance?.destroy(),this.morphInstance=null,this.clearShaders(),this._destroyMaterialUniformBuffer(),this.material=null,this.instancingData?.destroy(),this.destroyDrawCommands()}destroyDrawCommands(){if(this.drawCommands){for(let e of this.drawCommands.values())e?.destroy();this.drawCommands=null,this._updateShaderDefs(this._applyInstanceIndexDef(this._shaderDefs))}}_applyInstanceIndexDef(e){return!!this.drawCommands||!!this.instancingData&&!this.instancingData.vertexBuffer?e|wo:e&~wo}static lightmapParamNames=Rc;static _prepareRenderStyleForArray(e,t){if(e){for(let s=0;s<e.length;s++){e[s]._renderStyle=t;let i=e[s].mesh;Uu.has(i)||(Uu.add(i),i.prepareRenderState(t))}Uu.clear()}}_isVisible(e){return this.visible?this.isVisibleFunc?this.isVisibleFunc(e):e.frustum.containsAabb(this.aabb):!1}updateKey(){let{material:e}=this;this._sortKeyForward=this._drawBucket<<23|(e.alphaToCoverage||e.alphaTest?0:4194304)|e.id&4194303}setInstancing(e,t=!1){e?(e===!0?this.instancingData=new wc(0):(this.instancingData=new wc(e.numVertices),this.instancingData.vertexBuffer=e,e.format.instancing=!0),this.cull=t):(this.instancingData=null,this.cull=!0),this._updateShaderDefs(this._applyInstanceIndexDef(e instanceof Zt?this._shaderDefs|Jt:this._shaderDefs&~Jt))}setIndirect(e,t,s=1){let i=e?.camera.id??null;if(t===-1)this._deleteDrawCommandsKey(i);else if(this.mesh.device.supportsIndirectDraw){let r=this._allocDrawCommands(i,!1);r.slotIndex=t,r.update(s),r.validUntilVersion=this.mesh.device.drawCommandsVersion}}setMultiDraw(e,t=1){let s=e?.camera.id??null,i;return t===0?this._deleteDrawCommandsKey(s):(i=this._allocDrawCommands(s,!0),i.allocate(t)),i}_allocDrawCommands(e,t){let s=this.drawCommands??(this.drawCommands=new Map),i=0;if(t){let a=this.mesh.indexBuffer?.[0]?.format;i=a!==void 0?Hm[a]:0}let r=s.get(e);return r&&(r.multiDraw!==t||r.indexSizeBytes!==i)&&(r.destroy(),r=void 0),r||(this._updateShaderDefs(this._applyInstanceIndexDef(this._shaderDefs)),r=new dc(this.mesh.device,i),r.multiDraw=t,s.set(e,r)),r}_deleteDrawCommandsKey(e){let t=this.drawCommands;t&&(t.get(e)?.destroy(),t.delete(e),t.size===0&&this.destroyDrawCommands())}getDrawCommands(e){let t=this.drawCommands;if(!t)return;let s=this.mesh.device.drawCommandsVersion,i=t.get(e?.id);if(i&&s<=i.validUntilVersion)return i;let r=t.get(null);return r&&s<=r.validUntilVersion?r:void 0}getIndirectMetaData(){let e=this.mesh?.primitive[this.renderStyle],t=this.meshMetaData??(this.meshMetaData=new Int32Array(4));return t[0]=e.count,t[1]=e.base,t[2]=e.baseVertex,t}ensureMaterial(e){this.material||(this.material=wa(e))}clearParameters(){this.parameters.clear(),this._scopeParameters.length=0,this._materialOverrides.length=0,this._materialTextureOverrides.length=0,this._materialOverridesVersion++}getParameters(){return this.parameters}getParameter(e){return this.parameters.get(e)}setParameter(e,t){let s=this.parameters.get(e);if(s)s.data=t,s.override&&this._materialOverridesVersion++;else{let i={name:e,data:t,scopeId:null,override:!1,uniformFormat:null,textureSlot:-1,replacedValue:void 0};this.parameters.set(e,i),this._addParameter(i)}}setRealtimeLightmap(e,t){let s=this.getParameter(e);s!==t&&(s&&zo.decRef(s.data),t?(zo.incRef(t),this.setParameter(e,t)):this.deleteParameter(e))}deleteParameter(e){let t=this.parameters.get(e);if(t){this.parameters.delete(e);let s=t.override?this._materialOverrides:t.textureSlot>=0?this._materialTextureOverrides:this._scopeParameters;s.splice(s.indexOf(t),1),t.override&&this._materialOverridesVersion++}}setParameters(e){let t=this._scopeParameters;for(let s=0;s<t.length;s++){let i=t[s];i.scopeId||(i.scopeId=e.scope.resolve(i.name)),i.replacedValue=i.scopeId.value,i.scopeId.setValue(i.data)}}restoreReplacedParameters(e){let t=this._scopeParameters,s=e.parameters;for(let i=0;i<t.length;i++){let r=t[i];s[r.name]||r.scopeId.setValue(r.replacedValue)}}_addParameter(e){let t=this._material;e.override=!!t?.getUniformBufferProperty(e.name),e.uniformFormat=null,e.textureSlot=e.override?-1:t?.getTextureSlot(e.name)??-1,e.override?(this._materialOverrides.push(e),this._materialOverridesVersion++):e.textureSlot>=0?this._materialTextureOverrides.push(e):this._scopeParameters.push(e)}_rebuildParameterLists(){this._scopeParameters.length=0,this._materialOverrides.length=0,this._materialTextureOverrides.length=0;for(let e of this.parameters.values())this._addParameter(e);this._materialLayoutVersion=this._material?.layoutVersion??-1,this._materialOverridesVersion++}getMaterialBindGroup(e){let t=this._material;this._materialLayoutVersion!==t.layoutVersion&&this._rebuildParameterLists();let s=this._materialOverrides,i=this._materialTextureOverrides,r=t.uniformBuffer;if(s.length===0&&i.length===0||!r)return null;let a=r.format,o=t.uniformBufferBindGroup.format,l=this._materialUniformBuffer;if(!l||l.format!==a||this._materialBindGroup.format!==o){this._destroyMaterialUniformBuffer(),l=new gt(e,a,!0),this._materialUniformBuffer=l,this._materialBindGroup=new _t(e,o,l),this._syncedMaterialDataVersion=-1;for(let f=0;f<s.length;f++)s[f].uniformFormat=null}if(this._syncedMaterialDataVersion!==t.uniformDataVersion||this._syncedOverridesVersion!==this._materialOverridesVersion){l.storageFloat32.set(r.storageFloat32);for(let f=0;f<s.length;f++){let d=s[f];d.uniformFormat??(d.uniformFormat=a.get(d.name)),l.setUniform(d.uniformFormat,d.data)}l.upload(),this._syncedMaterialDataVersion=t.uniformDataVersion,this._syncedOverridesVersion=this._materialOverridesVersion}let c=this._materialBindGroup,h=t.uniformBufferBindGroup.textures;for(let f=0;f<h.length;f++){let d=h[f];d&&c.setTextureAt(f,d)}for(let f=0;f<i.length;f++){let d=i[f];d.data&&c.setTextureAt(d.textureSlot,d.data)}return c.commit(),c}_destroyMaterialUniformBuffer(){this._materialBindGroup?.destroy(),this._materialBindGroup=null,this._materialUniformBuffer?.destroy(),this._materialUniformBuffer=null}setLightmapped(e){e?this.mask=(this.mask|Ve)&~(Se|We):(this.setRealtimeLightmap(n.lightmapParamNames[0],null),this.setRealtimeLightmap(n.lightmapParamNames[1],null),this._shaderDefs&=~(gc|Sc|Tc),this.mask=(this.mask|Se)&~(Ve|We))}setCustomAabb(e){e?this._customAabb?this._customAabb.copy(e):this._customAabb=e.clone():this._customAabb=null,this._aabbVer=-1,this._setupSkinUpdate()}_setupSkinUpdate(){this._skinInstance&&(this._skinInstance._updateBeforeCull=!this._customAabb)}set castShadow(e){this.castShadows=e}get castShadow(){return this.castShadows}set receiveShadow(e){this.receiveShadows=e}get receiveShadow(){return this.receiveShadows}};var ba=class extends Fe{colorRenderTarget=null;source=null;camera;gammaCorrection;constructor(e,t){super(e),this.camera=t}destroy(){super.destroy(),this.releaseRenderTarget(this.colorRenderTarget)}shouldReallocate(e,t,s){if(e?.colorBuffer.format!==s||e?.colorBuffer.mipmaps!==this.camera.sceneColorMapMipmaps)return!0;let r=t?.width||this.device.width,a=t?.height||this.device.height;return!e||r!==e.width||a!==e.height}allocateRenderTarget(e,t,s,i){let r=this.camera.sceneColorMapMipmaps,a=new V(s,{name:$t.uniformName,format:i,width:t?t.colorBuffer.width:s.width,height:t?t.colorBuffer.height:s.height,mipmaps:r,minFilter:r?5:1,magFilter:1,addressU:1,addressV:1});return e?(e.destroyFrameBuffers(),e._colorBuffer=a,e._colorBuffers=[a],e.evaluateDimensions()):e=new Z({name:"ColorGrabRT",colorBuffer:a,depth:!1,stencil:!1,autoResolve:!1}),e}releaseRenderTarget(e){e&&(e.destroyTextureBuffers(),e.destroy())}frameUpdate(){let e=this.device,t=this.source,s=t?.colorBuffer.format??this.device.backBufferFormat;this.shouldReallocate(this.colorRenderTarget,t?.colorBuffer,s)&&(this.releaseRenderTarget(this.colorRenderTarget),this.colorRenderTarget=this.allocateRenderTarget(this.colorRenderTarget,t,e,s))}before(){let e=this.colorRenderTarget.colorBuffer,t=this.camera,s=this.gammaCorrection!==void 0?this.gammaCorrection===Ft:t.shaderParams.shaderOutputGamma===Ft;t.publishSceneColorMap(e,s)}precompile(){this.before()}execute(){let e=this.device,t=this.colorRenderTarget.colorBuffer;e.copyRenderTarget(this.source,this.colorRenderTarget,!0,!1),t.mipmaps&&(t.mipmapFilter=this.camera.sceneColorMapMipmapFilter,e.generateMipmaps(t))}};var Mc=class extends Fe{depthRenderTarget=null;camera=null;constructor(e,t){super(e),this.camera=t}destroy(){super.destroy(),this.releaseRenderTarget(this.depthRenderTarget)}shouldReallocate(e,t,s,i){let r=t?.width||this.device.width,a=t?.height||this.device.height;return!e||r!==e.width||a!==e.height?!0:(i?e.depthBuffer:e.colorBuffer)?.format!==s}allocateRenderTarget(e,t,s,i){let r=V.createDataTexture2D(t,qe.uniformName,e?e.colorBuffer.width:t.width,e?e.colorBuffer.height:t.height,s);return new Z({name:"DepthGrabRT",colorBuffer:i?null:r,depthBuffer:i?r:null,depth:!i,stencil:t.supportsStencil,autoResolve:!1})}releaseRenderTarget(e){e&&(e.destroyTextureBuffers(),e.destroy())}before(){let e=this.camera,t=this.device,s=e?.renderTarget??t.backBuffer,i=!0,r=s.stencil?sr:pt;s.samples>1?t.isWebGPU&&(r=ye,i=!1):s.depthBuffer&&(r=s.depthBuffer.format);let a=e.renderTarget?.depthBuffer??e.renderTarget?.colorBuffer;this.shouldReallocate(this.depthRenderTarget,a,r,i)&&(this.releaseRenderTarget(this.depthRenderTarget),this.depthRenderTarget=this.allocateRenderTarget(e.renderTarget,t,r,i));let o=i?this.depthRenderTarget.depthBuffer:this.depthRenderTarget.colorBuffer;e.publishSceneDepthMap(o,t.renderVersion,!1,!1,!1,s.flipY)}precompile(){this.before()}execute(){let e=this.device;if(e.isWebGL2&&e.renderTarget.samples>1){let t=e.renderTarget.impl._glFrameBuffer,s=this.depthRenderTarget;e.renderTarget=s,e.updateBegin(),this.depthRenderTarget.impl.internalResolve(e,t,s.impl._glFrameBuffer,this.depthRenderTarget,e.gl.DEPTH_BUFFER_BIT)}else e.copyRenderTarget(e.renderTarget,this.depthRenderTarget,!1,!0)}};var bc=class{_gammaCorrection=Ft;_toneMapping=Ni;_srgbRenderTarget=!1;_ssaoEnabled=!1;_fog=bt;_clipPlanes=!1;_reverseZ=!1;_sceneDepthMapLinear=!1;_sceneDepthMapPacked=!1;_sceneDepthMapReciprocal=!1;_sceneTextures=[];_hash;_defines=new Map;_definesDirty=!0;get hash(){if(this._hash===void 0){let e=`${this.gammaCorrection}_${this.toneMapping}_${this.srgbRenderTarget}_${this.fog}_${this._clipPlanes}_${this.ssaoEnabled}_${this._reverseZ}_${this.sceneDepthMapLinear}_${this.sceneDepthMapPacked}_${this.sceneDepthMapReciprocal}_${this._sceneTextures.join("-")}`;this._hash=Me(e)}return this._hash}get defines(){let e=this._defines;return this._definesDirty&&(this._definesDirty=!1,e.clear(),this._sceneDepthMapLinear&&(e.set("SCENE_DEPTHMAP_LINEAR",""),this._sceneDepthMapPacked&&e.set("SCENE_DEPTHMAP_PACKED",""),this._sceneDepthMapReciprocal&&e.set("SCENE_DEPTHMAP_RECIPROCAL","")),this._sceneTextures.forEach((t,s)=>{let i=t.toUpperCase();e.set(`SCENE_TEXTURE_${i}`,""),e.set(`{SCENE_TEXTURE_${i}_SLOT}`,String(s+1))}),this.shaderOutputGamma===Ft&&e.set("SCENE_COLORMAP_GAMMA",""),e.set("FOG",this._fog.toUpperCase()),this._reverseZ&&e.set("REVERSE_Z",""),this._clipPlanes&&(e.set("CLIP_PLANES",""),e.set("CLIP_PLANES_CAMERA","")),e.set("TONEMAP",Ca[this._toneMapping]),e.set("GAMMA",pc[this.shaderOutputGamma])),e}markDirty(){this._hash=void 0,this._definesDirty=!0}set fog(e){this._fog!==e&&(this._fog=e,this.markDirty())}get fog(){return this._fog}set clipPlanes(e){this._clipPlanes!==e&&(this._clipPlanes=e,this.markDirty())}get clipPlanes(){return this._clipPlanes}set reverseZ(e){this._reverseZ!==e&&(this._reverseZ=e,this.markDirty())}get reverseZ(){return this._reverseZ}set ssaoEnabled(e){this._ssaoEnabled!==e&&(this._ssaoEnabled=e,this.markDirty())}get ssaoEnabled(){return this._ssaoEnabled}set gammaCorrection(e){this._gammaCorrectionAssigned=!0,this._gammaCorrection!==e&&(this._gammaCorrection=e,this.markDirty())}get gammaCorrection(){return this._gammaCorrection}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this.markDirty())}get toneMapping(){return this._toneMapping}set srgbRenderTarget(e){this._srgbRenderTarget!==e&&(this._srgbRenderTarget=e,this.markDirty())}get srgbRenderTarget(){return this._srgbRenderTarget}set sceneDepthMapLinear(e){this._sceneDepthMapLinear!==e&&(this._sceneDepthMapLinear=e,this.markDirty())}get sceneDepthMapLinear(){return this._sceneDepthMapLinear}set sceneDepthMapPacked(e){this._sceneDepthMapPacked!==e&&(this._sceneDepthMapPacked=e,this.markDirty())}get sceneDepthMapPacked(){return this._sceneDepthMapPacked}set sceneDepthMapReciprocal(e){this._sceneDepthMapReciprocal!==e&&(this._sceneDepthMapReciprocal=e,this.markDirty())}get sceneDepthMapReciprocal(){return this._sceneDepthMapReciprocal}set sceneTextures(e){let t=e??[];O_.equals(this._sceneTextures,t)||(this._sceneTextures=t.slice(),this.markDirty())}get sceneTextures(){return this._sceneTextures}get shaderOutputGamma(){return this._gammaCorrection===Ft&&!this._srgbRenderTarget?Ft:Rs}};var Fa=new S,Wo=new S,G_=new S,H_=new M,Fc=new M,z_=new to,Fy=new M,Oy=new M,Ny=new M,W_=new M,By=[new S,new S,new S,new S,new S,new S,new S,new S],Uy=0,ws=class n{static _flipYProjectionMatrix=new M().setScale(1,-1,1);static _webGpuDepthRangeMatrix=new M().set([1,0,0,0,0,1,0,0,0,0,.5,0,0,0,.5,1]);static _applyShaderProjectionScratch=new M;static applyShaderProjectionTransform(e,t,s,i){if(!s&&!i)return t.copy(e),t;if(s&&i){let r=n._applyShaderProjectionScratch;return r.mul2(n._flipYProjectionMatrix,e),t.mul2(n._webGpuDepthRangeMatrix,r),t}return s?(t.mul2(n._flipYProjectionMatrix,e),t):(t.mul2(n._webGpuDepthRangeMatrix,e),t)}static reverseClipDepth(e,t){t!==e&&t.copy(e);let s=t.data;return s[2]=s[3]-s[2],s[6]=s[7]-s[6],s[10]=s[11]-s[10],s[14]=s[15]-s[14],t}static setReverseZDepth(e,t,s,i){let r=e.data,a=i-s;return t?(r[10]=s/a,r[14]=i*s/a):(r[10]=1/a,r[14]=i/a),e}shaderPassInfo=null;renderPassColorGrab=null;renderPassDepthGrab=null;fogParams=null;shaderParams=new bc;framePasses=[];beforePasses=[];afterPasses=[];sceneDepthMapHandle=new qe;sceneColorMapHandle=new $t;sceneColorMapMipmaps=!0;sceneColorMapMipmapFilter="box";jitter=0;_reverseZ=!1;exposureScale=1;skyVisible=!0;_clipPlanes=new ni;id=Uy++;device;constructor(e){this.device=e,this._aspectRatio=16/9,this._aspectRatioMode=Du,this._calculateProjection=null,this._calculateTransform=null,this._clearColor=new D(.75,.75,.75,1),this._clearColors=null,this._clearColorBuffer=!0,this._clearDepth=1,this._clearDepthBuffer=!0,this._clearStencil=0,this._clearStencilBuffer=!0,this._cullFaces=!0,this._farClip=1e3,this._flipFaces=!1,this._fov=45,this._frustumCulling=!0,this._horizontalFov=!1,this._layers=[bi,ke,Fi,Ta,Oi],this._layersSet=new Set(this._layers),this._nearClip=.1,this._node=null,this._orthoHeight=10,this._projection=Tt,this._projectionOffset=new J,this._rect=new F(0,0,1,1),this._renderTarget=null,this._scissorRect=new F(0,0,1,1),this._scissorRectClear=!1,this._aperture=16,this._shutter=1/1e3,this._sensitivity=1e3,this._projMat=new M,this._projMatDirty=!0,this._projMatSkybox=new M,this._viewMat=new M,this._viewMatDirty=!0,this._viewProjMat=new M,this._viewProjMatDirty=!0,this._shaderMatricesVersion=0,this._shaderMatricesFlipY=!1,this._viewProjInverse=new M,this._viewProjCurrent=null,this._viewProjPrevious=new M,this._jitters=[0,0,0,0],this.frustum=new to,this._cullLayers=new Set,this._xrViews=null,this._xrProperties={horizontalFov:this._horizontalFov,fov:this._fov,aspectRatio:this._aspectRatio,farClip:this._farClip,nearClip:this._nearClip}}destroy(){this.renderPassColorGrab?.destroy(),this.renderPassColorGrab=null,this.renderPassDepthGrab?.destroy(),this.renderPassDepthGrab=null,this.framePasses.length=0,this.beforePasses.length=0,this.afterPasses.length=0;let e=this.sceneDepthMapHandle;e.texture=null,e.destroyed=!0;let t=this.sceneColorMapHandle;t.texture=null,t.destroyed=!0}publishSceneDepthMap(e,t,s,i,r,a=!1){let o=this.sceneDepthMapHandle;if(o.texture=e,o.renderVersion=t,o.linear=s,o.packed=s&&i,o.reciprocal=s&&r,this.fillShaderParams(o.cameraParams),this._shaderMatricesVersion===t)this._shaderMatricesFlipY!==!!a?o.viewProjectionInverse.mul2(this._viewProjInverse,n._flipYProjectionMatrix):o.viewProjectionInverse.copy(this._viewProjInverse);else if(!this._node||this.xrActive)o.viewProjectionInverse.copy(this._viewProjInverse);else{let u=this._centerShaderProjection(a,Fy),m=this._centerViewInverse(Oy).invert();o.viewProjectionInverse.mul2(u,m).invert()}let{width:l,height:c}=e,h=this._rect,f=o.viewport,d=Math.floor(h.y*c);f[0]=Math.floor(h.x*l),f[2]=Math.floor(h.z*l),f[3]=Math.floor(h.w*c),f[1]=a?d:c-d-f[3],qe.setUniform(this.device,e)}publishSceneColorMap(e,t){let s=this.sceneColorMapHandle;s.texture=e,s.gamma=t,$t.setUniform(this.device,e)}_storeShaderMatrices(e,t,s,i,r=!1){this._shaderMatricesVersion!==i&&(this._shaderMatricesVersion=i,this._shaderMatricesFlipY=!!r,this._viewProjPrevious.copy(this._viewProjCurrent??e),this._viewProjCurrent??(this._viewProjCurrent=new M),this._viewProjCurrent.copy(e),this._viewProjInverse.invert(e),this._jitters[2]=this._jitters[0],this._jitters[3]=this._jitters[1],this._jitters[0]=t,this._jitters[1]=s)}get fullSizeClearRect(){let e=this._scissorRectClear?this.scissorRect:this._rect;return e.x===0&&e.y===0&&e.z===1&&e.w===1}set aspectRatio(e){this._aspectRatio!==e&&(this._aspectRatio=e,this._projMatDirty=!0)}get aspectRatio(){if(this.xrActive)return this._xrProperties.aspectRatio;if(this._aspectRatioMode===Du){let e=this.calculateAspectRatio();this._aspectRatio!==e&&(this._aspectRatio=e,this._projMatDirty=!0)}return this._aspectRatio}set aspectRatioMode(e){this._aspectRatioMode!==e&&(this._aspectRatioMode=e,this._projMatDirty=!0)}get aspectRatioMode(){return this._aspectRatioMode}set calculateProjection(e){this._calculateProjection=e,this._projMatDirty=!0}get calculateProjection(){return this._calculateProjection}set calculateTransform(e){this._calculateTransform=e}get calculateTransform(){return this._calculateTransform}set clearColor(e){this._clearColor.copy(e)}get clearColor(){return this._clearColor}setClearColor(e,t){var s;e===0?this._clearColor.copy(t):t?(this._clearColors??(this._clearColors=[]),((s=this._clearColors)[e]??(s[e]=new D)).copy(t)):this._clearColors&&(this._clearColors[e]=void 0)}getClearColor(e){return this._clearColors?.[e]??this._clearColor}set clearColorBuffer(e){this._clearColorBuffer=e}get clearColorBuffer(){return this._clearColorBuffer}set clearDepth(e){this._clearDepth=e}get clearDepth(){return this._clearDepth}set clearDepthBuffer(e){this._clearDepthBuffer=e}get clearDepthBuffer(){return this._clearDepthBuffer}set clearStencil(e){this._clearStencil=e}get clearStencil(){return this._clearStencil}set clearStencilBuffer(e){this._clearStencilBuffer=e}get clearStencilBuffer(){return this._clearStencilBuffer}set clippingPlanes(e){this._clipPlanes.set(e),this._updateClipPlanes()}get clippingPlanes(){return this._clipPlanes.returned}set clipIntersection(e){this._clipPlanes.intersection!==e&&(this._clipPlanes.intersection=e,this._updateClipPlanes())}get clipIntersection(){return this._clipPlanes.intersection}_updateClipPlanes(){let e=this._clipPlanes;e.updateUniforms(),this.shaderParams.clipPlanes=e.assigned.length>0}set cullFaces(e){this._cullFaces=e}get cullFaces(){return this._cullFaces}set farClip(e){this._farClip!==e&&(this._farClip=e,this._projMatDirty=!0)}get farClip(){return this.xrActive?this._xrProperties.farClip:this._farClip}set flipFaces(e){this._flipFaces=e}get flipFaces(){return this._flipFaces}set fov(e){this._fov!==e&&(this._fov=e,this._projMatDirty=!0)}get fov(){return this.xrActive?this._xrProperties.fov:this._fov}set frustumCulling(e){this._frustumCulling=e}get frustumCulling(){return this._frustumCulling}set reverseZ(e){this._reverseZ=e}get reverseZ(){return this._reverseZ}get reverseZActive(){return this._reverseZ&&this.device.supportsReverseZ&&!this.xrActive}set horizontalFov(e){this._horizontalFov!==e&&(this._horizontalFov=e,this._projMatDirty=!0)}get horizontalFov(){return this.xrActive?this._xrProperties.horizontalFov:this._horizontalFov}set layers(e){this._layers=e.slice(0),this._layersSet=new Set(this._layers)}get layers(){return this._layers}get layersSet(){return this._layersSet}set nearClip(e){this._nearClip!==e&&(this._nearClip=e,this._projMatDirty=!0)}get nearClip(){return this.xrActive?this._xrProperties.nearClip:this._nearClip}set node(e){this._node=e}get node(){return this._node}set orthoHeight(e){this._orthoHeight!==e&&(this._orthoHeight=e,this._projMatDirty=!0)}get orthoHeight(){return this._orthoHeight}set projection(e){this._projection!==e&&(this._projection=e,this._projMatDirty=!0)}get projection(){return this._projection}get projectionMatrix(){return this._evaluateProjectionMatrix(),this._projMat}set projectionOffset(e){this._projectionOffset.copy(e),this._projMatDirty=!0}get projectionOffset(){return this._projectionOffset}set rect(e){this._rect.copy(e),this._projMatDirty=!0}get rect(){return this._rect}set renderTarget(e){this._renderTarget=e,this._projMatDirty=!0}get renderTarget(){return this._renderTarget}set scissorRect(e){this._scissorRect.copy(e)}get scissorRect(){return this._scissorRect}get viewMatrix(){if(this._viewMatDirty){let e=this._node.getWorldTransform();this._viewMat.copy(e).invert(),this._viewMatDirty=!1}return this._viewMat}set aperture(e){this._aperture=e}get aperture(){return this._aperture}set sensitivity(e){this._sensitivity=e}get sensitivity(){return this._sensitivity}set shutter(e){this._shutter=e}get shutter(){return this._shutter}set xrViews(e){e!==null!=(this._xrViews!==null)&&(this._projMatDirty=!0),this._xrViews=e}get xrViews(){return this._xrViews}get xrActive(){return this._xrViews!==null}addCullLayer(e){let t=this._cullLayers.size===0;return this._cullLayers.add(e),t}get cullLayers(){return this._cullLayers}clearCullLayers(){this._cullLayers.clear()}calculateAspectRatio(e){let t=e??this._renderTarget,s=t?t.width:this.device.width,i=t?t.height:this.device.height;return s*this._rect.z/(i*this._rect.w)}clone(){return new n(this.device).copy(this)}copy(e){return this._aspectRatio=e._aspectRatio,this._farClip=e._farClip,this._fov=e._fov,this._horizontalFov=e._horizontalFov,this._nearClip=e._nearClip,this._xrProperties.aspectRatio=e._xrProperties.aspectRatio,this._xrProperties.farClip=e._xrProperties.farClip,this._xrProperties.fov=e._xrProperties.fov,this._xrProperties.horizontalFov=e._xrProperties.horizontalFov,this._xrProperties.nearClip=e._xrProperties.nearClip,this.aspectRatioMode=e.aspectRatioMode,this.calculateProjection=e.calculateProjection,this.calculateTransform=e.calculateTransform,this.clearColor=e.clearColor,this._clearColors=null,e._clearColors?.forEach((t,s)=>this.setClearColor(s,t)),this.clearColorBuffer=e.clearColorBuffer,this.clearDepth=e.clearDepth,this.clearDepthBuffer=e.clearDepthBuffer,this.clearStencil=e.clearStencil,this.clearStencilBuffer=e.clearStencilBuffer,this.cullFaces=e.cullFaces,this.flipFaces=e.flipFaces,this.frustumCulling=e.frustumCulling,this.reverseZ=e.reverseZ,this.layers=e.layers,this.orthoHeight=e.orthoHeight,this.projection=e.projection,this.projectionOffset=e.projectionOffset,this.rect=e.rect,this.renderTarget=e.renderTarget,this.scissorRect=e.scissorRect,this.aperture=e.aperture,this.shutter=e.shutter,this.sensitivity=e.sensitivity,this.sceneColorMapMipmaps=e.sceneColorMapMipmaps,this.sceneColorMapMipmapFilter=e.sceneColorMapMipmapFilter,this._clipPlanes.copy(e._clipPlanes),this._updateClipPlanes(),this.shaderPassInfo=e.shaderPassInfo,this.jitter=e.jitter,this.exposureScale=e.exposureScale,this._projMatDirty=!0,this}_enableRenderPassColorGrab(e,t){t?this.renderPassColorGrab||(this.renderPassColorGrab=new ba(e,this)):(this.renderPassColorGrab?.destroy(),this.renderPassColorGrab=null)}_enableRenderPassDepthGrab(e,t,s){s?this.renderPassDepthGrab||(this.renderPassDepthGrab=new Mc(e,this)):(this.renderPassDepthGrab?.destroy(),this.renderPassDepthGrab=null)}_updateViewProjMat(){(this._projMatDirty||this._viewMatDirty||this._viewProjMatDirty)&&(this._viewProjMat.mul2(this.projectionMatrix,this.viewMatrix),this._viewProjMatDirty=!1)}updateViewTransforms(){let e=this.xrViews;if(!e)return;let t=this._node?.parent?.getWorldTransform()??null;for(let s=0;s<e.length;s++)e[s].updateTransforms(t)}updateXrFrustum(){let e=this.xrViews;if(!e?.length)return!1;this.updateViewTransforms(),Fc.mul2(e[0].projMat,e[0].viewOffMat),this.frustum.setFromMat4(Fc);for(let t=1;t<e.length;t++)Fc.mul2(e[t].projMat,e[t].viewOffMat),z_.setFromMat4(Fc),this.frustum.add(z_);return!0}_centerProjection(){let e=this.projectionMatrix;return this.calculateProjection&&this.calculateProjection(e,Pu),e}_centerShaderProjection(e,t){return n.applyShaderProjectionTransform(this._centerProjection(),t,e,this.device.isWebGPU),this._applyReverseZDepth(t)}_applyReverseZDepth(e){return this.reverseZActive&&(this.calculateProjection?n.reverseClipDepth(e,e):n.setReverseZDepth(e,this.projection===Tt,this.nearClip,this.farClip)),e}_centerViewInverse(e){return this.calculateTransform?this.calculateTransform(e,Pu):e.setTRS(this._node.getPosition(),this._node.getRotation(),S.ONE),e}updateFrustum(){if(this.updateXrFrustum())return;let e=this._centerProjection(),t=this._centerViewInverse(Ny).invert();W_.mul2(e,t),this.frustum.setFromMat4(W_)}worldToScreen(e,t,s,i=new S){this._updateViewProjMat(),this._viewProjMat.transformPoint(e,i);let r=this._viewProjMat.data,a=e.x*r[3]+e.y*r[7]+e.z*r[11]+1*r[15];i.x=(i.x/a+1)*.5,i.y=(1-i.y/a)*.5;let{x:o,y:l,z:c,w:h}=this._rect;return i.x=i.x*c*t+o*t,i.y=i.y*h*s+(1-l-h)*s,i}screenToWorld(e,t,s,i,r,a=new S){let{x:o,y:l,z:c,w:h}=this._rect,f=this.farClip-this.nearClip;if(Fa.set((e-o*i)/(c*i),1-(t-(1-l-h)*r)/(h*r),s/f),Fa.mulScalar(2),Fa.sub(S.ONE),this._projection===Tt){M._getPerspectiveHalfSize(Wo,this.fov,this.aspectRatio,this.nearClip,this.horizontalFov);let d=this.xrActive?J.ZERO:this._projectionOffset;Wo.x*=Fa.x+d.x,Wo.y*=Fa.y+d.y;let u=this._node.getWorldTransform();Wo.z=-this.nearClip,u.transformPoint(Wo,G_);let m=this._node.getPosition();a.sub2(G_,m),a.normalize(),a.mulScalar(s),a.add(m)}else this._updateViewProjMat(),H_.copy(this._viewProjMat).invert(),H_.transformPoint(Fa,a);return a}_evaluateProjectionMatrix(){let e=this.aspectRatio;if(this._projMatDirty){let t=this._projectionOffset;if(this._projection===Tt)this._projMat.setPerspective(this.fov,e,this.nearClip,this.farClip,this.horizontalFov),this._projMat.data[8]=t.x,this._projMat.data[9]=t.y,this._projMatSkybox.copy(this._projMat);else{let s=this._orthoHeight,i=s*e;this._projMat.setOrtho(-i,i,-s,s,this.nearClip,this.farClip),this._projMat.data[12]=-t.x,this._projMat.data[13]=-t.y,this._projMatSkybox.setPerspective(this.fov,e,this.nearClip,this.farClip),this._projMatSkybox.data[8]=t.x,this._projMatSkybox.data[9]=t.y}this._projMatDirty=!1}}getProjectionMatrixSkybox(){return this._evaluateProjectionMatrix(),this._projMatSkybox}getExposure(){let e=Math.log2(this._aperture*this._aperture/this._shutter*100/this._sensitivity);return 1/(Math.pow(2,e)*1.2)}getScreenSize(e){if(this._projection===Tt){let t=this._node.getPosition().distance(e.center);if(t<e.radius)return 1;let s=Math.asin(e.radius/t),i=Math.tan(s),r=Math.tan(this.fov/2*R.DEG_TO_RAD);return Math.min(i/r,1)}return R.clamp(e.radius/this._orthoHeight,0,1)}getFrustumCorners(e=this.nearClip,t=this.farClip){let s=this.fov*R.DEG_TO_RAD,i=this.xrActive?J.ZERO:this._projectionOffset,r,a;this.projection===Tt?this.horizontalFov?(r=e*Math.tan(s/2),a=r/this.aspectRatio):(a=e*Math.tan(s/2),r=a*this.aspectRatio):(a=this._orthoHeight,r=a*this.aspectRatio);let o=i.x*r,l=i.y*a,c=By;return c[0].x=o+r,c[0].y=l-a,c[0].z=-e,c[1].x=o+r,c[1].y=l+a,c[1].z=-e,c[2].x=o-r,c[2].y=l+a,c[2].z=-e,c[3].x=o-r,c[3].y=l-a,c[3].z=-e,this._projection===Tt&&(this.horizontalFov?(r=t*Math.tan(s/2),a=r/this.aspectRatio):(a=t*Math.tan(s/2),r=a*this.aspectRatio),o=i.x*r,l=i.y*a),c[4].x=o+r,c[4].y=l-a,c[4].z=-t,c[5].x=o+r,c[5].y=l+a,c[5].z=-t,c[6].x=o-r,c[6].y=l+a,c[6].z=-t,c[7].x=o-r,c[7].y=l-a,c[7].z=-t,c}setXrProperties(e){Object.assign(this._xrProperties,e),this._projMatDirty=!0}fillShaderParams(e){let t=this._farClip;return e[0]=1/t,e[1]=t,e[2]=this._nearClip,e[3]=this._projection===va?1:0,e}};var X_=new M,Y_=new M,q_=new M,Bt=class n{static pointLightRotations=[new Ae().setFromEulerAngles(0,90,180),new Ae().setFromEulerAngles(0,-90,180),new Ae().setFromEulerAngles(90,0,0),new Ae().setFromEulerAngles(-90,0,0),new Ae().setFromEulerAngles(0,180,180),new Ae().setFromEulerAngles(0,0,180)];static create(e,t,s,i){let r=new ws(e);switch(r.node=new Nt(t),r.aspectRatio=1,r.aspectRatioMode=f_,r._scissorRectClear=!0,s){case ie:r.node.setRotation(n.pointLightRotations[i]),r.fov=90,r.projection=Tt;break;case re:r.projection=Tt;break;case H:r.projection=va;break}return r}static createShadowCamera(e,t,s,i){let r=n.create(e,E_,s,i),a=Ke.get(t),o=a?.vsm??!1,l=a?.pcf??!1;return o?r.clearColor=new D(0,0,0,0):r.clearColor=new D(1,1,1,1),r.clearDepthBuffer=!0,r.clearStencilBuffer=!1,r.clearColorBuffer=!l,r}static _spotCookieCamera=null;static evalSpotCookieMatrix(e){let t=n._spotCookieCamera;t||(t=n.create(e.device,"SpotCookieCamera",re),n._spotCookieCamera=t),t.fov=e._outerConeAngle*2;let s=t._node;s.setPosition(e._node.getPosition()),s.setRotation(e._node.getRotation()),s.rotateLocal(-90,0,0),X_.setTRS(s.getPosition(),s.getRotation(),S.ONE).invert(),Y_.mul2(t.projectionMatrix,X_);let i=e.cookieMatrix,r=e.atlasViewport;return q_.setViewport(r.x,r.y,r.z,r.w),i.mul2(q_,Y_),i}};var Ut=new S,wr=new Float32Array(6),ky=new S(-.5,0,0),Vy=new S(0,0,.5),Pe={POSITION_RANGE:0,DIRECTION_FLAGS:1,COLOR_ANGLES_BIAS:2,PROJ_MAT_0:3,ATLAS_VIEWPORT:3,PROJ_MAT_1:4,PROJ_MAT_2:5,PROJ_MAT_3:6,AREA_DATA_WIDTH:7,AREA_DATA_HEIGHT:8,COUNT:9},Gy={LIGHTSHAPE_PUNCTUAL:`${St}u`,LIGHTSHAPE_RECT:`${Zs}u`,LIGHTSHAPE_DISK:`${Qs}u`,LIGHTSHAPE_SPHERE:`${Js}u`,LIGHT_COLOR_DIVIDER:`${Ea}.0`},j_=(n,e)=>Object.keys(n).map(t=>`#define {${e}${t}} ${n[t]}`).join(`
`),$_=`

		${j_(Pe,"CLUSTER_TEXTURE_")}
		${j_(Gy,"")}
`,Oc=class{areaLightShapes=0;lightsTexture=null;_maxLights=0;constructor(e){this.device=e,I.get(e,L).set("lightBufferDefinesPS",$_),I.get(e,b).set("lightBufferDefinesPS",$_),this.cookiesEnabled=!1,this.shadowsEnabled=!1,this.areaLightShapes=0,this._lightsTextureId=this.device.scope.resolve("lightsTexture"),this.maxLights=256,this.invMaxColorValue=0,this.invMaxAttenuation=0,this.boundsMin=new S,this.boundsDelta=new S}set maxLights(e){if(this._maxLights!==e){this._maxLights=e;let t=Pe.COUNT;this.lightsFloat=new Float32Array(4*t*e),this.lightsUint=new Uint32Array(this.lightsFloat.buffer),this.lightsTexture?.destroy(),this.lightsTexture=this.createTexture(this.device,t,e,Ie,"LightsTexture")}}get maxLights(){return this._maxLights}destroy(){this.lightsTexture?.destroy(),this.lightsTexture=null}createTexture(e,t,s,i,r){return new V(e,{name:r,width:t,height:s,mipmaps:!1,format:i,addressU:1,addressV:1,type:at,magFilter:0,minFilter:0,anisotropy:1})}setBounds(e,t){this.boundsMin.copy(e),this.boundsDelta.copy(t)}uploadTextures(){this.lightsTexture.lock().set(this.lightsFloat),this.lightsTexture.unlock()}updateUniforms(){this._lightsTextureId.setValue(this.lightsTexture)}getSpotDirection(e,t){t._node.getWorldTransform().getY(e).mulScalar(-1),e.normalize()}getLightAreaSizes(e){let t=e._node.getWorldTransform();return t.transformVector(ky,Ut),wr[0]=Ut.x,wr[1]=Ut.y,wr[2]=Ut.z,t.transformVector(Vy,Ut),wr[3]=Ut.x,wr[4]=Ut.y,wr[5]=Ut.z,wr}addLightData(e,t){let s=e._type===re,i=e.atlasViewportAllocated,r=this.cookiesEnabled&&!!e._cookie&&i,a=(this.areaLightShapes&1<<e.shape)!==0,o=this.shadowsEnabled&&e.castShadows&&i,l=e._node.getPosition(),c=null,h=null;s?o?c=e.getRenderData(null,0).shadowMatrix:r&&(c=Bt.evalSpotCookieMatrix(e)):(o||r)&&(h=e.atlasViewport);let f=this.lightsFloat,d=this.lightsUint,u=t*this.lightsTexture.width*4;f[u+4*Pe.POSITION_RANGE+0]=l.x,f[u+4*Pe.POSITION_RANGE+1]=l.y,f[u+4*Pe.POSITION_RANGE+2]=l.z,f[u+4*Pe.POSITION_RANGE+3]=e.attenuationEnd;let m=e.clusteredData;if(d[u+4*Pe.COLOR_ANGLES_BIAS+0]=m[0],d[u+4*Pe.COLOR_ANGLES_BIAS+1]=m[1],d[u+4*Pe.COLOR_ANGLES_BIAS+2]=m[2],e.castShadows){let _=e.getRenderData(null,0),g=e._getUniformBiasValues(_),T=Gt.float2Half(g.bias),E=Gt.float2Half(g.normalBias);d[u+4*Pe.COLOR_ANGLES_BIAS+3]=T|E<<16}s&&(this.getSpotDirection(Ut,e),f[u+4*Pe.DIRECTION_FLAGS+0]=Ut.x,f[u+4*Pe.DIRECTION_FLAGS+1]=Ut.y,f[u+4*Pe.DIRECTION_FLAGS+2]=Ut.z);let p=e.getClusteredFlags(o,r);if(a||(p&=~(3<<28)),d[u+4*Pe.DIRECTION_FLAGS+3]=p,c){let _=c.data;for(let g=0;g<16;g++)f[u+4*Pe.PROJ_MAT_0+g]=_[g]}if(h&&(f[u+4*Pe.ATLAS_VIEWPORT+0]=h.x,f[u+4*Pe.ATLAS_VIEWPORT+1]=h.y,f[u+4*Pe.ATLAS_VIEWPORT+2]=h.z/3),a){let _=this.getLightAreaSizes(e);f[u+4*Pe.AREA_DATA_WIDTH+0]=_[0],f[u+4*Pe.AREA_DATA_WIDTH+1]=_[1],f[u+4*Pe.AREA_DATA_WIDTH+2]=_[2],f[u+4*Pe.AREA_DATA_HEIGHT+0]=_[3],f[u+4*Pe.AREA_DATA_HEIGHT+1]=_[4],f[u+4*Pe.AREA_DATA_HEIGHT+2]=_[5]}}};var Hy=new J,Nc=new S,Bc=new S,Uc=new S,Vu=new Ne;var kc=class{constructor(){this.light=null,this.min=new S,this.max=new S}},Xo=class{clusterTexture;constructor(e){this.device=e,this.name="Untitled",this.reportCount=0,this.boundsMin=new S,this.boundsMax=new S,this.boundsDelta=new S,this._cells=new S(1,1,1),this._cellsLimit=new S,this.cells=this._cells,this.maxCellLightCount=4,this._usedLights=[],this._usedLights.push(new kc),this.lightsBuffer=new Oc(e),this.registerUniforms(e)}get usedLights(){return this._usedLights}set maxCellLightCount(e){e!==this._maxCellLightCount&&(this._maxCellLightCount=e,this._cellsDirty=!0)}get maxCellLightCount(){return this._maxCellLightCount}set maxLights(e){e!==this.maxLights&&(this.lightsBuffer.maxLights=e+1,this._cellsDirty=!0)}get maxLights(){return this.lightsBuffer.maxLights-1}set cells(e){Nc.copy(e).floor(),this._cells.equals(Nc)||(this._cells.copy(Nc),this._cellsLimit.copy(Nc).sub(S.ONE),this._cellsDirty=!0)}get cells(){return this._cells}destroy(){this.lightsBuffer.destroy(),this.releaseClusterTexture()}releaseClusterTexture(){this.clusterTexture&&(this.clusterTexture.destroy(),this.clusterTexture=null)}registerUniforms(e){this._numClusteredLightsId=e.scope.resolve("numClusteredLights"),this._clusterMaxCellsId=e.scope.resolve("clusterMaxCells"),this._clusterWorldTextureId=e.scope.resolve("clusterWorldTexture"),this._clusterBoundsMinId=e.scope.resolve("clusterBoundsMin"),this._clusterBoundsMinData=new Float32Array(3),this._clusterBoundsDeltaId=e.scope.resolve("clusterBoundsDelta"),this._clusterBoundsDeltaData=new Float32Array(3),this._clusterCellsCountByBoundsSizeId=e.scope.resolve("clusterCellsCountByBoundsSize"),this._clusterCellsCountByBoundsSizeData=new Float32Array(3),this._clusterCellsDotId=e.scope.resolve("clusterCellsDot"),this._clusterCellsDotData=new Int32Array(3),this._clusterCellsMaxId=e.scope.resolve("clusterCellsMax"),this._clusterCellsMaxData=new Int32Array(3),this._clusterTextureWidthId=e.scope.resolve("clusterTextureWidth")}updateParams(e){e&&(this.cells=e.cells,this.maxCellLightCount=e.maxLightsPerCell,this.maxLights=e.maxLights,this.lightsBuffer.cookiesEnabled=e.cookiesEnabled,this.lightsBuffer.shadowsEnabled=e.shadowsEnabled,this.lightsBuffer.areaLightShapes=e.areaLightShapes)}updateCells(){if(this._cellsDirty){this._cellsDirty=!1;let e=this._cells.x,t=this._cells.y,s=this._cells.z,i=e*t*s,r=this.maxCellLightCount*i,{x:a,y:o}=$e.calcTextureSize(r,Hy,this.maxCellLightCount);this._clusterCellsMaxData[0]=e,this._clusterCellsMaxData[1]=t,this._clusterCellsMaxData[2]=s,this._clusterCellsDotData[0]=this.maxCellLightCount,this._clusterCellsDotData[1]=e*s*this.maxCellLightCount,this._clusterCellsDotData[2]=e*this.maxCellLightCount;let l=this.maxLights>255;this.clusters=l?new Uint16Array(r):new Uint8ClampedArray(r),this.counts=new Int32Array(i),this.releaseClusterTexture(),this.clusterTexture=this.lightsBuffer.createTexture(this.device,a,o,l?zr:no,"ClusterTexture")}}uploadTextures(){this.clusterTexture.lock().set(this.clusters),this.clusterTexture.unlock(),this.lightsBuffer.uploadTextures()}updateUniforms(){this._numClusteredLightsId.setValue(this._usedLights.length),this.lightsBuffer.updateUniforms(),this._clusterWorldTextureId.setValue(this.clusterTexture),this._clusterMaxCellsId.setValue(this.maxCellLightCount);let e=this.boundsDelta;this._clusterCellsCountByBoundsSizeData[0]=this._cells.x/e.x,this._clusterCellsCountByBoundsSizeData[1]=this._cells.y/e.y,this._clusterCellsCountByBoundsSizeData[2]=this._cells.z/e.z,this._clusterCellsCountByBoundsSizeId.setValue(this._clusterCellsCountByBoundsSizeData),this._clusterBoundsMinData[0]=this.boundsMin.x,this._clusterBoundsMinData[1]=this.boundsMin.y,this._clusterBoundsMinData[2]=this.boundsMin.z,this._clusterBoundsDeltaData[0]=e.x,this._clusterBoundsDeltaData[1]=e.y,this._clusterBoundsDeltaData[2]=e.z,this._clusterBoundsMinId.setValue(this._clusterBoundsMinData),this._clusterBoundsDeltaId.setValue(this._clusterBoundsDeltaData),this._clusterCellsDotId.setValue(this._clusterCellsDotData),this._clusterCellsMaxId.setValue(this._clusterCellsMaxData),this._clusterTextureWidthId.setValue(this.clusterTexture.width)}evalLightCellMinMax(e,t,s){t.copy(e.min),t.sub(this.boundsMin),t.div(this.boundsDelta),t.mul2(t,this.cells),t.floor(),s.copy(e.max),s.sub(this.boundsMin),s.div(this.boundsDelta),s.mul2(s,this.cells),s.ceil(),t.max(S.ZERO),s.min(this._cellsLimit)}collectLights(e){let t=this.lightsBuffer.maxLights,s=this._usedLights,i=1;e.forEach(r=>{let a=!!(r.mask&(Se|Ve)),o=r.type===re&&r._outerConeAngle===0;if(r.enabled&&r.type!==H&&r.visibleThisFrame&&r.intensity>0&&a&&!o&&i<t){let l;i<s.length?l=s[i]:(l=new kc,s.push(l)),l.light=r,r.getBoundingBox(Vu),l.min.copy(Vu.getMin()),l.max.copy(Vu.getMax()),i++}}),s.length=i}evaluateBounds(){let e=this._usedLights,t=this.boundsMin,s=this.boundsMax;if(e.length>1){t.copy(e[1].min),s.copy(e[1].max);for(let i=2;i<e.length;i++)t.min(e[i].min),s.max(e[i].max)}else t.set(0,0,0),s.set(1,1,1);this.boundsDelta.sub2(s,t),this.lightsBuffer.setBounds(t,this.boundsDelta)}updateClusters(e){this.counts.fill(0),this.clusters.fill(0),this.lightsBuffer.areaLightShapes=e?e.areaLightShapes:0;let t=this._cells.x,s=this._cells.z,i=this.counts,r=this._maxCellLightCount,a=this.clusters,o=this.maxCellLightCount,l=!1,c=this._usedLights;for(let h=1;h<c.length;h++){let f=c[h],d=f.light;this.lightsBuffer.addLightData(d,h),this.evalLightCellMinMax(f,Bc,Uc);let u=Bc.x,m=Uc.x,p=Bc.y,_=Uc.y,g=Bc.z,T=Uc.z;for(let E=u;E<=m;E++)for(let x=g;x<=T;x++)for(let v=p;v<=_;v++){let C=E+t*(x+v*s),A=i[C];A<r?(a[o*C+A]=h,i[C]=A+1):l=!0}}}update(e,t=null){this.updateParams(t),this.updateCells(),this.collectLights(e),this.evaluateBounds(),this.updateClusters(t),this.uploadTextures()}activate(){this.updateUniforms()}};var K_=n=>{let e=n.mask&xc;return e===xc?0:e&Se?1:2},zy=(n,e)=>n._type-e._type||K_(n)-K_(e)||n.key-e.key,Z_=new nt,zi=class{slots=[];directional=[];key="";hash=Z_.get(this.key);clustered=!0;update(e,t){this.clustered=t;let s=this.slots,i=this.directional;s.length=0,i.length=0;for(let a=0;a<e.length;a++){let o=e[a];if(!o.enabled)continue;let l=o._type===H;l&&i.push(o),o.mask&xc&&(l||!t)&&s.push(o)}s.sort(zy);let r="";for(let a=0;a<s.length;a++)r+=`${s[a].key},`;this.key=r,this.hash=Z_.get(r)}};var Wy="muPIHORMLNDCz4DxVR/ZvYfAUVEFR47KRIC4nwAAAAAP7WxlhD6Ci+2HCe7BF8jRAPZwdH2UPpI5PdLCJdkvG4UTaNDJ/0crAzne71GCrb4kbdMjjCEGzdX6fNxDMLJq5xkeoIVTdfiZkodEeArmZmp/FQzFjD4x8iOW7Dg64n+3mWqyEwLxXT8zoJXfbw8QJKDCaarUYyTlMzNFHbgUe9IQV7g4YOgtSKpIFZJ0qERm7u4PpmiF89ktHWCywaGmD6h+hfh2/Zd8KYlKqqo4Cem4T42bT/Z9FpCQF1hhSjfBzZ5XFn/y3jegWC6u86KuELRundQS/1Rp+XuKKGIgRv3CvP5y749yqLlFO495JOT3+f2CXgd71npU0/KjjpkZucbJ5m78IVyuSrSozc9jgBUhDrz0hFsyb7LFUH9//wJbBgLdNWJZObfKxrNt8TliLA9w9sXFv6g26iXpf6r/BqcAusj/QzGBZuoUGeEtw8BCXCZ3jUiw4hvM18ZVqlUD3C40LAFXW6FRjuAZGRNstb0/qVk4skwyT+MHrvRorI4rKHVMWZmKyAkzL/78u/9pMQuX14pZN50b2PHn6fRxeaCQLsfT4dpvIkWWFuFVENZIh+8xgR6lU+85W0PPdAu1j99kcCG40JBQa4JMyRzq6qriOBLtqF87vpCJan0WEduVr/mOYkS00urVA0mA6M3031+GmGmW48PaJDYOEIb3bIXWPaLoAOEinX1TN3+/vwhG6nqJu0TdHpedS7QsGZIoxH3nQYYjQP1jmbahlbNngw5ogsGk1y50XZyUmQBY+/JBJ3Unu4dApm+WmPwHPU9gLb+4mHh4BiY6M86pq+WeTyWdI3s0CXPEtHGXZ8zMZgUoyRomBi1VdazzuN+WOmQ9Pa0Z0tlNopUi8AJ4x2Xn4mmOKEbXLxlbVsWu8XhuDGYFOGCRVdSqDPXrHU5SDdUlti3k5///SBwzTMwK3L4a1H7w4lnpEas6////AfX8asyIBfeFXVJ3tgvxQ/blZuUKyIODIfr/UzdWNu7pciLBpdZRZ4pIfZ1R6szq+XNxkGG///8EZFpu7VHAhFWqHEOrB9unw+YQa5o8/9IR/V5/zq+986rJSyfgJKt2u9hxU1wzyQWPjJGvzG9+eWWxGFOHVKqI4jBQALwZZswesnvZ2UmmkEXdiRpz8B+oWE7PY70ZTMndisYSXg2TqoI+3y9BxbnY2Y4EfbdcRhAvG59NqDENNYbxKvK5HJfPG5M+Wi2AcpLVJrD6caiEOzgSoVNSgQK8fm2M3zGcF4xtClv/8Hs9oD7C3jitTATYNQxmKqKf1LhIxzf1bmfiNn7UKFmcJu4sLqVLwxGSue3taBEyknkw5hXTsUCvqmmL/f8n/w0giR7Hu/9EHvpkz3yuu64TioMkzdTJ30i0+hFnQqW1+v9mMwq+z9qGX0UFu9MomvVG2xod6vc12AAAAACq7sGa5qptFR0jF3nQt/D+7PibKYahaxP3hEixPbGi9nwNf2LAa7LkEZRKxzXeCD64Xpii5n+8Kpg8eHIv7AWXZltgMoGltmoJ0XGdOCL8WkzphvR9N2o3ARSZ42l5e5Pe4B58MCRlP3EKv+mcloknH+fto5BWsmEutW6KvjOVsznFCktkSczVk4aGvj9VXlRcLeDoKG8RkBgdcNG2bf8HUL4MT2DM+ar7NImJhKpxakX4Vk0CnP+/XNhl5UsP0lXgeZXPoDBMSW5An+DXlTCO5FQGwSPYwHLKYVIimEdAoVe49rQLaaNcye5LxU2/c5TijTgJtD5eQQIe1snxauj5jZsxJBUJdoP/zqpjqv8qBruoPsVsP8N44PCUW5Dd0DzqjSS/Dl5mI9cn1w2ndN/0KAEm1QAAAACwu6KM/083IBbH5bPa/9oHUwcU8I9v3j6/v18QYammrf+P6VL///8BrpuM3fOLCxaLNOFNF1zPbPYTP65ni6njft4eVcyrVXRQFrs52tr35StiSp55edVDCBC0H5rIfac6nzUwxQSt7y15QoKb+5zebEQUmVbrPjXuUa19Ey7sqXMiSUKHaw72PJKDdrutJoQr3u6lEYJ8K0MakWKj9zjTFi4X94TsKYco0GrLeB60M6D8M/80rhXUW8iMequg8y5F838WI0+gp3GBN5Kj/xIOxTWQuUaPV/LwvARr1VH93BFgGZR1MFW0Ua30GbYmdnAgo9VWy8SQtpDUgGE2r2zq2eTEMCL7sMKmE1hchVhuF/TCq9iXKEm86kzOf3Rp9ZnCxbpDUj+FKNxVyXe6pVZkRXv/m95SnB/EB8aME29N85MtAcDoXWlor8De2Q5Dg1tar+8wgiZufbMam81j//ASUohoR/zSh2KG4bvT6mkIPz6C5/98DC3LaWlaEZ1zA5JORZRu6J/a0GY285sEYzw71YqOT1ihAG0z5SDt1xNiDQWZdFpndArp6xWhqSDkRb4kSJEHb9liPvw7uLV/6i5MVf//A9Qjr8xkAEUh+KDI+zdtJ68d6MBOktg1iyp/SCq8O9f5pbamn1VVVQPRTWqNBvhQKa07s6P0lc9Luu/3gw4HeyOUfz8MxMwV4UQhua+t9cr4bz/nIB2wnDSK1K7I94M+s6C84htaX/CNlMQUSs2KJO+yaebfTbkNX5yWcqEJevo0vbKUiETuFXiL019A3E+lmsyZMwXrXLLiQAZ5t9+jI3JobhJTMiDH5ZOQ+8Jau5555NMjHSscP9qCVaa40doh+1a3Ukf6jqBmLddgh79/fwTfCyqiuldNkUoy+nUp+4nerwg0OjtGv2x485PJOJvUEokNhYIdWjpx7BWk0VZGWOp3jSFTJ2bnu6KCduZtG/UcBC9RZ3W/jMSfSMw4Etr/DoD/XYP2V5Ovw+YoM3F5g2dGLdvuG6ZkVGLE6Dk5Zr+sdSyGliJP1y2OFf/KFO0RWO+3gsGhesTnfZVpTd8/HwgO216gwaqo+vY3TljfJWowY+i0p0Os4SLn/1wLqDHMlszggmT/D8MRFzs+pLv6LNJSsNZ/r41mWi/rF6ZcKp/yzJdK0VU44hskq3RGpgO6mIpJDsf/mZkFrz0yYOMLbuaj/wp1v7JMFM5eqvBhmTd7U8frQAtHtys4zgpjZmzUhOVTfNNLifElGXADlqHGKrkBT/nYwX8ZRm3RjvyPvjKyEqEGKUpVnvOGx+NKPHiWM//ZDpDVGvvrjmk8RPF/wiYZD3+Us8YCXjrVOfjdd1UPAfjLp8jgSn4me7DPTpz1Ggy9XL80guFO7ECT10AvILKfD18Qx+KY/f8aRqu0oOO8hfKRFZa9PUJwCsp6VdZz6LFkm2b9Pl2LIifCwzRy7TpdG2uAtOxP2OemY26bJMa9ZGSLIRlMsgpDpnDJwd0oa5pQ13x1hrHf52HpulUWonGWsfXZbSQYKu9bnEN76ciQih0opN3deDVrbrxorfVlnCmL1R9zq3ePGWIv21c7pW8kEiFTM5JX8dAw867s/60cf79/BH+MDFCZBHlz1L+qGOJf/1txhhmrf3//As+RIJwevDb+fgNXVeHw67QptZegayhrEwr5Gy+EPo1RLaMtPbqOZYoVzXzwzjMFWZxyUG9YUIf6////AQWy84iAygLk9COtXt92+0mT/xg0zMzMBeLkb8y9SL2TDXgSX422hDgpGNLJyuPioA+YJ91G8znrpNqHkwYyscaJDEc9Vc+j4cXle3hvcd2JqDQH2lBZxDn6mUTs0b75raMvbs727codX01Anj8f3wir9P2xQaQ22v/TxCMglKDFoTjaP01XTLgxnTvPv02JgEUrW6UDgOnobFpLdvKdlypgIzPcq14fgXU5tvVW0FEs7VRlsG1IyA69fN4n+awHhT34cE+xUvdj86C8LgAsFheTjI9Ht9EyYAAAAAAVBVKRx2wLgUTI0/2QfyJo2riRw3JDqzEShmx/Lifo6mRkQVbS7X53t+EvKxcXogtdts31e9MRHdcHgsA8rt4/mt2unlzQ/wsU8Gu7+W6Oj7eD8EQdDp5XlCsVaS/AV/t5ZpPOHR3rGpyAJe9IPV+xMrBL1Oz/8MQhFs31h0N1cVnq371uqIJYHyafKH1jteAK3VpMXBcuC+yt0ZeKyRUY4QhdrJJ4tJ1wg3Hu6kDsbovxupTMkGdRrm8oZSoYPbJ+PwH/xotgTdkA1205vUEfnqkI04T/fnnd1fiZW5AwNcggd7fi4j5zasmcntZexIxqFZQMzMJpfndmI5jn17cgn5EV5t9XN0C///8Q9wlJpMGXdoiaMTG2sVyHQsn8mWRISCLNG777S0OuDRP2GlLcJ2UeOg7Fo8hTNPeJ//iTJhyqxhKRUntdXOihq2wfKfH///8B0GGrwT+fSOQRdctKxjjGCSS11d6BlQ9BDfE0J6Z25FaNTKGpFKNCMr2G/041KpWwBLVe1k08vncseQbKZdXi8x1t9XA45U/Wd43D9wAh3Tal0aiLVzGPusOZ1F+W3TWoqlX/A95+dNef11TsuGful+ctGssldk3fqpfqh+43XTxL42+leSHoF/dWHYGX6maqUEuLX7UB+r/6Llr4LKocbVIeu+hB9QTPfz9fCP8RyWmX4SmbhMFsNtCijV7lVcwejLKlvl0GfCndnWV7/39VBrtTRuUx92oke3GBgKkC5fdGK0YvNK+xenKaDmsHDjNFUM3NMz3ZiXXFuLgojosPVCDEl2W5BjX3Ms+j0GSqACHmh0+RPWyuNm/Qe8vFf9AW7N1uRaxWirrUytqEJnJ4/Flm8hSoiZ2NQBsS6w/yQlC4gCaFo8q4nyY6AFdo4hiwhBXzbNKKvZvktCjSCukRR/BbYVbNwZi2Yh3hGodEacLW8qijiWJODf0P2bhfaiPspPT4lYJBgi/KfcFwCfvyUIgkJOv///8CG/JEepRBLaMFE+2TgrqsJXOVOWHt6g/bFwVLLMVBsMR50dis/39/AlBX+/rMTJkUQrnlxpR2iu0Tp8tATkRYGmDIrcAiRP8PjoWIlb7/0ecTdSCE9Y58+a+n/FovJQTVF4F2jAxMZhTgrM/KVS5BQu6bVbkWY5HXnxRshks3urDdW4RkWp4M4TeLmFK5KF/uHkkiO5Kv96RioH984v/CSDBnG+BwlnU9B+o7Y+0X0Nob+0pLsStxjvPXMy2eCpzhOWV4XbObBHN4UE2sLQ/DIqXhOzxVf38GlTi6aG7EnePO7TRJm9yOfUUcqq1I2iQHrVDqn3TUNRi/lMw8KbMW/3/nqCz/Ef8PoW5Qxcz2yHR/f78EPB2Stbd+ZFmfNTUYILzsb9YNhpaHcaymYrBiNHmFE3Y4ccYJ25Prqm7zHobGHED8/93ZNlWro9vcKivGZs31UiK1k5zjUhexUgbqJb+fUTjxce/7Zly8a5KMC1fX5nfjPgibdvzbXV1jRT2asXvmSAusaLdq1TSIJ8fXINk5AtT34EWPAsfP9IFQqM5K11O6saoHJA==",li=null,Q_=()=>{if(!li){let n=atob(Wy);li=Uint8Array.from(n,e=>e.charCodeAt(0))}},J_=()=>(Q_(),li),Oa=class{seed=0;constructor(e=0){this.seed=e*4,Q_()}_next(){this.seed=(this.seed+4)%li.length}value(){return this._next(),li[this.seed]/255}vec4(e=new F){return this._next(),e.set(li[this.seed],li[this.seed+1],li[this.seed+2],li[this.seed+3]).mulScalar(1/255)}};var Xy=[new S(-1,0,0),new S(1,0,0),new S(0,-1,0),new S(0,1,0),new S(0,0,-1),new S(0,0,1)],Vc=class{colors=new Float32Array(18);update(e,t){let s=this.colors,{r:i,g:r,b:a}=e;for(let o=0;o<6;o++)s[o*3]=i,s[o*3+1]=r,s[o*3+2]=a;for(let o=0;o<t.length;o++){let l=t[o];if(l._type===H)for(let c=0;c<6;c++){let h=Math.max(Xy[c].dot(l._direction),0)*l._intensity,f=l._color;s[c*3]+=f.r*h,s[c*3+1]+=f.g*h,s[c*3+2]+=f.b*h}}}};var Yy=(n,e,t,s)=>{let i=new V(n,{name:`${e}${t}`,width:t,height:t,format:q,addressU:0,addressV:0,type:at,magFilter:0,minFilter:0,anisotropy:1,mipmaps:!1});return i.lock().set(s),i.unlock(),i},qy=new de,eg=n=>qy.get(n,()=>{let e=J_(),t=Math.sqrt(e.length/4);return Yy(n,"BlueNoise",t,e)});var jy=new S(-.5,0,0),$y=new S(0,0,.5),tg=new S,Ky=new Float32Array([1e30,1e30,1e30,1e30]),Gc=class{constructor(e,t){let s=e.scope,i=`light${t}_`;this.slot=t,this._paletteName=`${i}shadowMatrixPalette`,this.color=s.resolve(`${i}color`),this.direction=s.resolve(`${i}direction`),this.position=s.resolve(`${i}position`),this.radius=s.resolve(`${i}radius`),this.innerConeAngle=s.resolve(`${i}innerConeAngle`),this.outerConeAngle=s.resolve(`${i}outerConeAngle`),this.halfWidth=s.resolve(`${i}halfWidth`),this.halfHeight=s.resolve(`${i}halfHeight`),this.shadowMap=s.resolve(`${i}shadowMap`),this.shadowMatrix=s.resolve(`${i}shadowMatrix`),this.shadowParams=s.resolve(`${i}shadowParams`),this.shadowIntensity=s.resolve(`${i}shadowIntensity`),this.shadowSearchArea=s.resolve(`${i}shadowSearchArea`),this.cameraParams=s.resolve(`${i}cameraParams`),this.softShadowParams=s.resolve(`${i}softShadowParams`),this.shadowMatrixPalette=s.resolve(`${this._paletteName}[0]`),this.shadowCascadeDistances=s.resolve(`${i}shadowCascadeDistances`),this.shadowCascadeCount=s.resolve(`${i}shadowCascadeCount`),this.shadowCascadeBlend=s.resolve(`${i}shadowCascadeBlend`),this.shadowCascadeParams=s.resolve(`${i}shadowCascadeParams`),this.cookie=s.resolve(`${i}cookie`),this.cookieIntensity=s.resolve(`${i}cookieIntensity`),this.cookieMatrix=s.resolve(`${i}cookieMatrix`),this.cookieOffset=s.resolve(`${i}cookieOffset`),this._direction=new Float32Array(3),this._position=new Float32Array(3),this._halfWidth=new Float32Array(3),this._halfHeight=new Float32Array(3)}appendFormats(e,t){let s=t._type,i=(a,o)=>e.push(new G(a.name,o));i(this.color,Q),s===H?i(this.direction,Q):(i(this.position,Q),i(this.radius,w),s===re&&(i(this.direction,Q),i(this.innerConeAngle,w),i(this.outerConeAngle,w))),t._shape!==St&&(s===H&&i(this.position,Q),i(this.halfWidth,Q),i(this.halfHeight,Q));let r=t.castShadows;r&&(s!==ie&&i(this.shadowMatrix,Be),i(this.shadowIntensity,w),i(this.shadowParams,Re),t._isPcss&&(i(this.shadowSearchArea,w),i(this.cameraParams,Re),s===H&&(i(this.softShadowParams,Re),i(this.shadowCascadeParams,Be))),s===H&&(e.push(new G(this._paletteName,Be,4)),i(this.shadowCascadeDistances,Re),i(this.shadowCascadeCount,Je),i(this.shadowCascadeBlend,w))),t._cookie&&(s===ie?(i(this.cookieIntensity,w),i(this.shadowMatrix,Be)):s===re&&(i(this.cookieIntensity,w),r||i(this.shadowMatrix,Be),t._cookieTransform&&(i(this.cookieMatrix,Re),i(this.cookieOffset,Ye))))}dispatch(e,t){switch(e._type){case H:this._dispatchDirectional(e,t);break;case ie:this._dispatchOmni(e);break;case re:this._dispatchSpot(e);break}}_dispatchDirectional(e,t){let s=e._node.getWorldTransform();if(this.color.setValue(e._colorLinear),s.getY(e._direction).mulScalar(-1),e._direction.normalize(),this._setDirection(e._direction),e.shape!==St&&this._setLtcDirectional(s,e._direction,t._node.getPosition(),t.farClip),e.castShadows){let i=e._shadowBounds,r=i?null:t,a=e.getRenderData(r,0),o=e._getUniformBiasValues(a);if(this.shadowMap.setValue(a.shadowBuffer),this.shadowMatrix.setValue(a.shadowMatrix.data),this.shadowMatrixPalette.setValue(e._shadowMatrixPalette),this.shadowCascadeDistances.setValue(i?Ky:e._shadowCascadeDistances),this.shadowCascadeCount.setValue(e.shadowCascadeCount),this.shadowCascadeBlend.setValue(1-e.cascadeBlend),this.shadowIntensity.setValue(e.shadowIntensity),e._isPcss){this.softShadowParams.setValue(e._softShadowParams),a.shadowCamera.renderTarget&&this.shadowSearchArea.setValue(e.penumbraSize/a.shadowCamera.renderTarget.width*a.projectionCompensation);let h=e._shadowCameraParams;h.length=4,h[0]=a.projectionCompensation,h[1]=a.shadowCamera._farClip,h[2]=a.shadowCamera._nearClip,h[3]=1,this.cameraParams.setValue(h);let f=e._shadowCascadeParams??(e._shadowCascadeParams=new Float32Array(16));for(let d=0;d<4;d++){let u=d<e.shadowCascadeCount?e.getRenderData(r,d):null,m=u?.projectionCompensation>0?u:a,p=m.shadowCamera,_=d*4;f[_]=m.projectionCompensation,f[_+1]=p._farClip,f[_+2]=p._nearClip,f[_+3]=1}this.shadowCascadeParams.setValue(f)}let l=e._shadowRenderParams;l.length=4,l[0]=e._shadowResolution,l[1]=o.normalBias,l[2]=o.bias,l[3]=0,this.shadowParams.setValue(l)}}_dispatchOmni(e){let t=e._node.getWorldTransform();if(this.radius.setValue(e.attenuationEnd),this.color.setValue(e._colorLinear),t.getTranslation(e._position),this._setPosition(e._position),e.shape!==St&&this._setLtcPositional(t),e.castShadows){let s=e.getRenderData(null,0);this.shadowMap.setValue(s.shadowBuffer);let i=e._getUniformBiasValues(s),r=e._shadowRenderParams;r.length=4,r[0]=e._shadowResolution,r[1]=i.normalBias,r[2]=i.bias,r[3]=1/e.attenuationEnd,this.shadowParams.setValue(r),this.shadowIntensity.setValue(e.shadowIntensity);let a=e.penumbraSize/s.shadowCamera.renderTarget.width;this.shadowSearchArea.setValue(a);let o=e._shadowCameraParams;o.length=4,o[0]=0,o[1]=s.shadowCamera._farClip,o[2]=s.shadowCamera._nearClip,o[3]=0,this.cameraParams.setValue(o)}e._cookie&&(this.cookie.setValue(e._cookie),this.shadowMatrix.setValue(t.data),this.cookieIntensity.setValue(e.cookieIntensity))}_dispatchSpot(e){let t=e._node.getWorldTransform();if(this.innerConeAngle.setValue(e._innerConeAngleCos),this.outerConeAngle.setValue(e._outerConeAngleCos),this.radius.setValue(e.attenuationEnd),this.color.setValue(e._colorLinear),t.getTranslation(e._position),this._setPosition(e._position),e.shape!==St&&this._setLtcPositional(t),t.getY(e._direction).mulScalar(-1),e._direction.normalize(),this._setDirection(e._direction),e.castShadows){let s=e.getRenderData(null,0);this.shadowMap.setValue(s.shadowBuffer),this.shadowMatrix.setValue(s.shadowMatrix.data);let i=e._getUniformBiasValues(s),r=e._shadowRenderParams;r.length=4,r[0]=e._shadowResolution,r[1]=i.normalBias,r[2]=i.bias,r[3]=1/e.attenuationEnd,this.shadowParams.setValue(r),this.shadowIntensity.setValue(e.shadowIntensity);let a=e.penumbraSize/s.shadowCamera.renderTarget.width,o=s.shadowCamera._fov*R.DEG_TO_RAD,l=1/Math.tan(o/2);this.shadowSearchArea.setValue(a*l);let c=e._shadowCameraParams;c.length=4,c[0]=0,c[1]=s.shadowCamera._farClip,c[2]=s.shadowCamera._nearClip,c[3]=0,this.cameraParams.setValue(c)}if(e._cookie){if(!e.castShadows){let s=Bt.evalSpotCookieMatrix(e);this.shadowMatrix.setValue(s.data)}this.cookie.setValue(e._cookie),this.cookieIntensity.setValue(e.cookieIntensity),e._cookieTransform&&(e._cookieTransformUniform[0]=e._cookieTransform.x,e._cookieTransformUniform[1]=e._cookieTransform.y,e._cookieTransformUniform[2]=e._cookieTransform.z,e._cookieTransformUniform[3]=e._cookieTransform.w,this.cookieMatrix.setValue(e._cookieTransformUniform),e._cookieOffsetUniform[0]=e._cookieOffset.x,e._cookieOffsetUniform[1]=e._cookieOffset.y,this.cookieOffset.setValue(e._cookieOffsetUniform))}}_setDirection(e){let t=this._direction;t[0]=e.x,t[1]=e.y,t[2]=e.z,this.direction.setValue(t)}_setPosition(e){let t=this._position;t[0]=e.x,t[1]=e.y,t[2]=e.z,this.position.setValue(t)}_setLtcDirectional(e,t,s,i){let r=this._position;r[0]=s.x-t.x*i,r[1]=s.y-t.y*i,r[2]=s.z-t.z*i,this.position.setValue(r),this._setLtcExtents(e,i)}_setLtcPositional(e){this._setLtcExtents(e,1)}_setLtcExtents(e,t){let s=e.transformVector(jy,tg),i=this._halfWidth;i[0]=s.x*t,i[1]=s.y*t,i[2]=s.z*t,this.halfWidth.setValue(i);let r=e.transformVector($y,tg),a=this._halfHeight;a[0]=r.x*t,a[1]=r.y*t,a[2]=r.z*t,this.halfHeight.setValue(a)}};var Ms=class n{constructor(e,t){this.texture=e,this.cached=!1,this.renderTargets=t}destroy(){this.texture&&(this.texture.destroy(),this.texture=null);let e=this.renderTargets;for(let t=0;t<e.length;t++)e[t].destroy();this.renderTargets.length=0}static create(e,t){let s=null;return t._type===ie?s=this.createCubemap(e,t._shadowResolution,t._shadowType):s=this.create2dMap(e,t._shadowResolution,t._shadowType),s}static createAtlas(e,t,s){let i=this.create2dMap(e,t,s),r=i.renderTargets,a=r[0];for(let o=0;o<5;o++)r.push(a);return i}static create2dMap(e,t,s){let i=Ke.get(s),r=i.format;r===ye&&!e.textureFloatRenderable&&e.textureHalfFloatRenderable&&(r=ns);let a=rt.get(r)?.name,o=1;s===vr&&(o=e.textureFloatFilterable?1:0),s===ei&&(o=0);let l=new V(e,{profilerHint:ho,format:r,width:t,height:t,mipmaps:!1,minFilter:o,magFilter:o,addressU:1,addressV:1,name:`ShadowMap2D_${a}`}),c=null;return i?.pcf?(l.compareOnRead=!0,l.compareFunc=1,c=new Z({depthBuffer:l,origin:Dt})):c=new Z({colorBuffer:l,depth:!0,origin:Dt}),new n(l,[c])}static createCubemap(e,t,s){let i=Ke.get(s),r=rt.get(i.format)?.name,a=s===ei,o=a?0:1,l=new V(e,{profilerHint:ho,format:i?.format,width:t,height:t,cubemap:!0,mipmaps:!1,minFilter:o,magFilter:o,addressU:1,addressV:1,name:`ShadowMapCube_${r}`});a||(l.compareOnRead=!0,l.compareFunc=1);let c=[];for(let h=0;h<6;h++)a?c.push(new Z({colorBuffer:l,face:h,depth:!0})):c.push(new Z({depthBuffer:l,face:h}));return new n(l,c)}};var Zy=[],Qy=[],ci=new F,Gu=new F,Yo=class{constructor(e){this.size=Math.floor(e.w*1024),this.used=!1,this.lightId=-1,this.rect=e}},Hc=class{constructor(e){this.device=e,this.version=1,this.shadowAtlasResolution=2048,this.shadowAtlas=null,this.shadowEdgePixels=3,this.cookieAtlasResolution=4,this.cookieAtlas=V.createDataTexture2D(this.device,"CookieAtlas",this.cookieAtlasResolution,this.cookieAtlasResolution,as),this.cookieRenderTarget=new Z({colorBuffer:this.cookieAtlas,depth:!1,origin:Dt}),this.slots=[],this.atlasSplit=[],this.cubeSlotsOffsets=[new J(0,0),new J(0,1),new J(1,0),new J(1,1),new J(2,0),new J(2,1)],this.scissorVec=new F,this.allocateShadowAtlas(1),this.allocateCookieAtlas(1),this.allocateUniforms()}destroy(){this.destroyShadowAtlas(),this.destroyCookieAtlas()}destroyShadowAtlas(){this.shadowAtlas?.destroy(),this.shadowAtlas=null}destroyCookieAtlas(){this.cookieAtlas?.destroy(),this.cookieAtlas=null,this.cookieRenderTarget?.destroy(),this.cookieRenderTarget=null}allocateShadowAtlas(e,t=ct){let s=this.shadowAtlas?.texture.format,i=Ke.get(t).format;if(!this.shadowAtlas||this.shadowAtlas.texture.width!==e||s!==i){this.version++,this.destroyShadowAtlas(),this.shadowAtlas=Ms.createAtlas(this.device,e,t),this.shadowAtlas.cached=!0;let r=4/this.shadowAtlasResolution;this.scissorVec.set(r,r,-2*r,-2*r)}}allocateCookieAtlas(e){this.cookieAtlas.width!==e&&(this.cookieRenderTarget.resize(e,e),this.version++)}allocateUniforms(){this._shadowAtlasTextureId=this.device.scope.resolve("shadowAtlasTexture"),this._shadowAtlasParamsId=this.device.scope.resolve("shadowAtlasParams"),this._shadowAtlasParams=new Float32Array(2),this._cookieAtlasTextureId=this.device.scope.resolve("cookieAtlasTexture")}updateUniforms(){let t=this.shadowAtlas.renderTargets[0].depthBuffer;this._shadowAtlasTextureId.setValue(t),this._shadowAtlasParams[0]=this.shadowAtlasResolution,this._shadowAtlasParams[1]=this.shadowEdgePixels,this._shadowAtlasParamsId.setValue(this._shadowAtlasParams),this._cookieAtlasTextureId.setValue(this.cookieAtlas)}subdivide(e,t){let s=t.atlasSplit;if(!s){let r=Math.ceil(Math.sqrt(e));s=Qy,s[0]=r,s.length=1}if(!((r,a)=>r.length===a.length&&r.every((o,l)=>o===a[l]))(s,this.atlasSplit)){this.version++,this.slots.length=0,this.atlasSplit.length=0,this.atlasSplit.push(...s);let r=this.atlasSplit[0];if(r>1){let a=1/r;for(let o=0;o<r;o++)for(let l=0;l<r;l++){let c=new F(o*a,l*a,a,a),h=this.atlasSplit[1+o*r+l];if(h>1)for(let f=0;f<h;f++)for(let d=0;d<h;d++){let u=a/h,m=new F(c.x+f*u,c.y+d*u,u,u);this.slots.push(new Yo(m))}else this.slots.push(new Yo(c))}}else this.slots.push(new Yo(new F(0,0,1,1)));this.slots.sort((a,o)=>o.size-a.size)}}collectLights(e,t){let s=t.cookiesEnabled,i=t.shadowsEnabled,r=!1,a=!1,o=Zy;return o.length=0,(s||i)&&(c=>{for(let h=0;h<c.length;h++){let f=c[h];if(f.visibleThisFrame){let d=i&&f.castShadows,u=s&&!!f.cookie;r||(r=d),a||(a=u),(d||u)&&o.push(f)}}})(e),o.sort((c,h)=>h.maxScreenSize-c.maxScreenSize),r&&this.allocateShadowAtlas(this.shadowAtlasResolution,t.shadowType),a&&this.allocateCookieAtlas(this.cookieAtlasResolution),(r||a)&&this.subdivide(o.length,t),o}setupSlot(e,t){e.atlasViewport.copy(t);let s=e.numShadowFaces;for(let i=0;i<s;i++)if(e.castShadows||e._cookie){if(ci.copy(t),Gu.copy(t),e._type===re&&ci.add(this.scissorVec),e._type===ie){let r=ci.z/3,a=this.cubeSlotsOffsets[i];ci.x+=r*a.x,ci.y+=r*a.y,ci.z=r,ci.w=r,Gu.copy(ci)}if(e.castShadows){let r=e.getRenderData(null,i);r.shadowViewport.copy(ci),r.shadowScissor.copy(Gu)}}}assignSlot(e,t,s){e.atlasViewportAllocated=!0;let i=this.slots[t];i.lightId=e.id,i.used=!0,s&&(e.atlasSlotUpdated=!0,e.atlasVersion=this.version,e.atlasSlotIndex=t)}update(e,t){this.shadowAtlasResolution=t.shadowAtlasResolution,this.cookieAtlasResolution=t.cookieAtlasResolution;let s=this.collectLights(e,t);if(s.length>0){let i=this.slots;for(let o=0;o<i.length;o++)i[o].used=!1;let r=Math.min(s.length,i.length);for(let o=0;o<r;o++){let l=s[o];l.castShadows&&(l._shadowMap=this.shadowAtlas);let c=i[l.atlasSlotIndex];if(l.atlasVersion===this.version&&l.id===c?.lightId){let h=i[l.atlasSlotIndex];h.size===i[o].size&&!h.used&&this.assignSlot(l,l.atlasSlotIndex,!1)}}let a=0;for(let o=0;o<r;o++){for(;a<i.length&&i[a].used;)a++;let l=s[o];l.atlasViewportAllocated||this.assignSlot(l,a,!0);let c=i[l.atlasSlotIndex];this.setupSlot(l,c.rect)}}this.updateUniforms()}};var Hu=class{constructor(e,t,s,i){this.key=t,this.uniformBufferFormat=new Cs(e,s.map(r=>new G(r.uniformName,r.type,r.count)),{pack:!0}),this.textures=i,this.bindGroupFormat=new Ts(e,[new js(Pi,Xs|Ys),...i.map(r=>new Di(r.name,Xs|Ys,void 0,void 0,!0,r.samplerName))])}destroy(){this.bindGroupFormat.destroy()}},zu=class extends Map{destroy(){this.forEach(e=>e.destroy()),this.clear()}},Jy=new de,sg=n=>n.slice().sort((e,t)=>e.key<t.key?-1:e.key>t.key?1:0),eP=(n,e=[])=>`${sg(n).map(t=>t.key).join(",")}|${e.map(t=>t.name).join(",")}`,zc=(n,e,t=[])=>{let s=Jy.get(n,()=>new zu),i=sg(e),r=eP(i,t),a=s.get(r);return a||(a=new Hu(n,r,i,t),s.set(r,a)),a};var ft=[];ft[iu]={src:1,dst:1,op:2};ft[lt]={src:1,dst:0,op:0};ft[Mi]={src:6,dst:8,op:0,alphaSrc:1};ft[au]={src:1,dst:8,op:0};ft[ru]={src:1,dst:1,op:0};ft[vo]={src:6,dst:1,op:0};ft[ou]={src:4,dst:2,op:0};ft[nu]={src:5,dst:1,op:0};ft[xo]={src:4,dst:0,op:0};ft[lu]={src:1,dst:1,op:3};ft[cu]={src:1,dst:1,op:4};var oP=0,bs=class n{meshInstances=new Set;name="Untitled";userId="";id=oP++;variants=new Map;defines=new Map;_definesDirty=!1;_definesKey=null;parameters={};_alphaTest=0;alphaToCoverage=!1;_blendState=new se;_sceneTexturesWrite;_depthState=new ze;cull=1;frontFace=0;stencilFront=null;stencilBack=null;_shaderChunks=null;_oldChunks={};_dirtyShader=!0;_usesViewTextures=!1;constructor(){new.target}set flatShading(e){this.setDefine("FLAT_SHADING",e)}get flatShading(){return this.defines.has("FLAT_SHADING")}get hasShaderChunks(){return this._shaderChunks!=null}get shaderChunks(){return this._shaderChunks||(this._shaderChunks=new I),this._shaderChunks}getShaderChunks(e=L){let t=this.shaderChunks;return e===L?t.glsl:t.wgsl}set shaderChunksVersion(e){this.shaderChunks.version=e}get shaderChunksVersion(){return this.shaderChunks.version}set chunks(e){this._oldChunks=e}get chunks(){return Object.assign(this._oldChunks,Object.fromEntries(this.shaderChunks.glsl)),this._oldChunks}set alphaTest(e){this._alphaTest=e}get alphaTest(){return this._alphaTest}set depthBias(e){this._depthState.depthBias=e}get depthBias(){return this._depthState.depthBias}set slopeDepthBias(e){this._depthState.depthBiasSlope=e}get slopeDepthBias(){return this._depthState.depthBiasSlope}_shaderVersion=0;_scene=null;_updateVersion=0;_preparedVersion=-1;_modifiedProperties=null;_mutableProperties=null;_uniformBuffer=null;_uniformBufferBindGroup=null;_layout=null;_textureAssignmentVersion=0;_resolvedTextureVersion=-1;_uniformDataVersion=0;_uniformUploadedVersion=-1;get updateVersion(){return this._updateVersion}get propertyDescriptors(){return null}getUniformBufferProperty(e){return null}get textureDescriptors(){return[]}getTextureDescriptors(e){return e.usesMeshBindGroups?this.textureDescriptors:[]}getTextureSlot(e){return this._uniformBufferBindGroup?.format.textureFormatsMap.get(e)??-1}_layoutVersion=0;_layoutDirty=!1;get layoutVersion(){return this._layoutVersion}_markLayoutDirty(){this._layoutDirty=!0}get uniformBufferBindGroup(){return this._uniformBufferBindGroup}get uniformBuffer(){return this._uniformBuffer}get uniformDataVersion(){return this._uniformDataVersion}get dirty(){}set redWrite(e){this._blendState.redWrite=e}get redWrite(){return this._blendState.redWrite}set greenWrite(e){this._blendState.greenWrite=e}get greenWrite(){return this._blendState.greenWrite}set blueWrite(e){this._blendState.blueWrite=e}get blueWrite(){return this._blendState.blueWrite}set alphaWrite(e){this._blendState.alphaWrite=e}get alphaWrite(){return this._blendState.alphaWrite}get transparent(){return this._blendState.blend}set sceneTexturesWrite(e){this._sceneTexturesWrite=e}get sceneTexturesWrite(){return this._sceneTexturesWrite??!this.transparent}_updateTransparency(){for(let e of this.meshInstances)e.transparent=this.transparent}set blendState(e){let t=this._blendState.usesDualSourceBlending;this._blendState.copy(e),this._updateTransparency(),t!==this._blendState.usesDualSourceBlending&&this.clearVariants()}get blendState(){return this._blendState}set blendType(e){let t=this._blendState.usesDualSourceBlending,s=ft[e];this._blendState.setColorBlend(s.op,s.src,s.dst),this._blendState.setAlphaBlend(s.alphaOp??s.op,s.alphaSrc??s.src,s.alphaDst??s.dst);let i=e!==lt;this._blendState.blend!==i&&(this._blendState.blend=i,this._updateTransparency()),this._updateMeshInstanceKeys(),t!==this._blendState.usesDualSourceBlending&&this.clearVariants()}get blendType(){if(!this.transparent)return lt;let{colorOp:e,colorSrcFactor:t,colorDstFactor:s,alphaOp:i,alphaSrcFactor:r,alphaDstFactor:a}=this._blendState;for(let o=0;o<ft.length;o++){let l=ft[o];if(l.src===t&&l.dst===s&&l.op===e&&l.src===r&&l.dst===a&&l.op===i)return o}return Mi}set depthState(e){this._depthState.copy(e)}get depthState(){return this._depthState}set depthTest(e){this._depthState.test=e}get depthTest(){return this._depthState.test}set depthFunc(e){this._depthState.func=e}get depthFunc(){return this._depthState.func}set depthWrite(e){this._depthState.write=e}get depthWrite(){return this._depthState.write}copy(e){this.name=e.name,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this._blendState.copy(e._blendState),this._depthState.copy(e._depthState),this._sceneTexturesWrite=e._sceneTexturesWrite,this.cull=e.cull,this.frontFace=e.frontFace,this.stencilFront=e.stencilFront?.clone(),e.stencilBack&&(this.stencilBack=e.stencilFront===e.stencilBack?this.stencilFront:e.stencilBack.clone()),this.clearParameters();for(let t in e.parameters)e.parameters.hasOwnProperty(t)&&this._setParameterSimple(t,e.parameters[t].data);return this.defines.clear(),e.defines.forEach((t,s)=>this.defines.set(s,t)),this._definesKey=null,this._shaderChunks=e.hasShaderChunks?new I:null,this._shaderChunks?.copy(e._shaderChunks),this}clone(){return new this.constructor().copy(this)}_updateMeshInstanceKeys(){for(let e of this.meshInstances)e.updateKey()}_clearVariantsIfDirty(){this._dirtyShader&&(this.clearVariants(),this._dirtyShader=!1)}updateUniforms(e,t){this._clearVariantsIfDirty()}_markPropertyModified(e){this._modifiedProperties??(this._modifiedProperties=new Set),this._modifiedProperties.add(e)}_markPropertyMutable(e,t){this._mutableProperties??(this._mutableProperties=new Map),this._mutableProperties.has(e)||this._mutableProperties.set(e,t.clone())}_updateProperties(){let e=this._mutableProperties;if(e)for(let[i,r]of e){let a=this[i.backingName];r.equals(a)||(r.copy(a),this._markPropertyModified(i))}let t=this._modifiedProperties,s=this._uniformBuffer;if(t?.size&&s){let i=s.storageFloat32,r=s.format;for(let a of t){let o=r.get(a.uniformName);o&&a.convert(this[a.backingName],i,o.offset,this)}t.clear(),this._uniformDataVersion++}}_prepareUniformBuffer(e){let t=this.propertyDescriptors;if(!t)return;this._resolvedTextureVersion!==this._textureAssignmentVersion&&(this._resolvedTextureVersion=this._textureAssignmentVersion,this._layoutDirty=!0);let s=this._uniformBuffer;if(!s||this._layoutDirty){this._layoutDirty=!1;let r=zc(e,t,this.getTextureDescriptors(e));this._layout=r;let a=!!this._uniformBufferBindGroup&&this._uniformBufferBindGroup.format!==r.bindGroupFormat;if(s?.format!==r.uniformBufferFormat||this._uniformBufferBindGroup?.format!==r.bindGroupFormat){this._uniformBufferBindGroup?.destroy(),s?.destroy(),s=new gt(e,r.uniformBufferFormat,!0),this._uniformBuffer=s,this._uniformBufferBindGroup=new _t(e,r.bindGroupFormat,s),this._layoutVersion++,this._modifiedProperties??(this._modifiedProperties=new Set);for(let o of t)this._modifiedProperties.add(o);this._updateProperties(),this._uniformUploadedVersion=-1,a&&this.clearVariants()}}this._uniformUploadedVersion!==this._uniformDataVersion&&(s.upload(),this._uniformUploadedVersion=this._uniformDataVersion);let i=this._layout.textures;for(let r=0;r<i.length;r++)this._uniformBufferBindGroup.setTextureAt(r,this[i[r].mapName]??e.builtInTextures.white);this._uniformBufferBindGroup.commit()}prepareForRender(e,t){let s=this._updateVersion;this._preparedVersion!==s&&(this.updateUniforms(e,t),this._preparedVersion=s),this._prepareUniformBuffer(e)}getShaderVariant(e){}update(){if(Object.keys(this._oldChunks).length>0)for(let[e,t]of Object.entries(this._oldChunks))this.shaderChunks.glsl.set(e,t),delete this._oldChunks[e];(this._definesDirty||this._shaderChunks?.isDirty())&&(this._definesDirty=!1,this._shaderChunks?.resetDirty(),this._dirtyShader=!0),this._clearVariantsIfDirty(),this._updateProperties(),this._updateVersion++}clearParameters(){this.parameters={}}getParameters(){return this.parameters}clearVariants(){this.variants.clear();for(let e of this.meshInstances)e.clearShaders()}getParameter(e){return this.parameters[e]}_setParameterSimple(e,t){let s=this.parameters[e];s?s.data=t:this.parameters[e]={scopeId:null,data:t}}setParameter(e,t){if(t===void 0&&typeof e=="object"){let s=e;if(s.length){for(let i=0;i<s.length;i++)this.setParameter(s[i]);return}e=s.name,t=s.value}this._setParameterSimple(e,t)}deleteParameter(e){this.parameters[e]&&delete this.parameters[e]}setParameters(e,t){let s=this.parameters;if(t)for(let i=0;i<t.length;i++){let r=s[t[i].name];r&&this._setScopeParameter(e,r,t[i].name)}else for(let i in s)this._setScopeParameter(e,s[i],i)}_setScopeParameter(e,t,s){t.scopeId||(t.scopeId=e.scope.resolve(s)),t.scopeId.setValue(t.data)}setDefine(e,t){let s=!1,{defines:i}=this;t!==void 0&&t!==!1?(s=!i.has(e)||i.get(e)!==t,i.set(e,t)):(s=i.has(e),i.delete(e)),this._definesDirty||(this._definesDirty=s),s&&(this._definesKey=null)}get definesKey(){return this._definesKey===null&&(this._definesKey=Array.from(this.defines).sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>`${e}=${t}`).join(",")),this._definesKey}getDefine(e){return this.defines.has(e)}destroy(){this.variants.clear(),this._uniformBufferBindGroup?.destroy(),this._uniformBufferBindGroup=null,this._uniformBuffer?.destroy(),this._uniformBuffer=null;for(let e of this.meshInstances)if(e.clearShaders(),e._material=null,e.mesh){let t=wa(e.mesh.device);this!==t&&(e.material=t)}this.meshInstances.clear()}addMeshInstanceRef(e){this.meshInstances.add(e)}removeMeshInstanceRef(e){this.meshInstances.delete(e)}set shader(e){}get shader(){return null}set blend(e){this.blendState.blend=e}get blend(){return this.blendState.blend}};var Wc=class{_empty=null;_allocated=[];_clusters=new Map;_recycled=[];_requestedSteps=[];constructor(e){this.device=e}destroy(){this._empty&&(this._empty.destroy(),this._empty=null),this._allocated.forEach(e=>{e.destroy()}),this._allocated.length=0,this._recycled.forEach(e=>{e.destroy()}),this._recycled.length=0,this._clusters.clear(),this._requestedSteps.length=0}get count(){return this._allocated.length}get empty(){return this._empty??this.createEmpty()}createEmpty(){if(!this._empty){let e=new Xo(this.device);e.name="ClusterEmpty",e.update([]),this._empty=e}return this._empty}reset(){this._requestedSteps.length=0}request(e){this._requestedSteps.push(e)}getClusters(e){return this._clusters.get(e.getLightIdHash())?.lightClusters??null}upload(e){let t=this._recycled;t.push(...this._allocated),this._allocated.length=0,this._clusters.clear();let s=this._requestedSteps;for(let i=0;i<s.length;i++){let r=s[i];r.lightClusters=null;let a=r.layer;if(a.hasClusteredLights&&a.meshInstances.length){let o=a.getLightIdHash(),c=this._clusters.get(o)?.lightClusters;c||(c=t.pop()??new Xo(this.device),this._allocated.push(c),this._clusters.set(o,r)),r.lightClusters=c}}t.forEach(i=>i.destroy()),t.length=0,this._clusters.forEach(i=>{i.lightClusters.update(i.layer.clusteredLightsSet,e)})}};var Wi=new F,Wu=[],Xc=class n extends et{_quadRenderer2D=null;_quadRendererCube=null;_filteredLights=[];_forceCopy=!1;_evtDeviceRestored=null;constructor(e,t){super(e),this._cubeSlotsOffsets=t,this.blitTextureId=e.scope.resolve("blitTexture"),this.invViewProjId=e.scope.resolve("invViewProj"),this._evtDeviceRestored=e.on("devicerestored",this.onDeviceRestored,this)}destroy(){this._quadRenderer2D?.destroy(),this._quadRenderer2D=null,this._quadRendererCube?.destroy(),this._quadRendererCube=null,this._evtDeviceRestored?.off(),this._evtDeviceRestored=null,super.destroy()}static create(e,t){let s=new n(e.device,t);return s.init(e),s}onDeviceRestored(){this._forceCopy=!0}update(e){let t=this._filteredLights;this.filter(e,t),this.executeEnabled=t.length>0}filter(e,t){for(let s=0;s<e.length;s++){let i=e[s];if(i._type===H||!i.atlasViewportAllocated)continue;let r=i.cookie&&i.cookie.uploadVersion!==i.cookieRenderVersion;!i.atlasSlotUpdated&&!r&&!this._forceCopy||i.enabled&&i.cookie&&i.visibleThisFrame&&t.push(i)}this._forceCopy=!1}initInvViewProjMatrices(){if(!Wu.length)for(let e=0;e<6;e++){let t=Bt.create(this.device,null,ie,e),s=t.projectionMatrix,i=t.node.getLocalTransform().clone().invert();Wu[e]=new M().mul2(s,i).invert()}}get quadRenderer2D(){if(!this._quadRenderer2D){let e=W.createShader(this.device,{uniqueName:"cookieRenderer2d",attributes:{vertex_position:k},vertexChunk:"cookieBlitVS",fragmentChunk:"cookieBlit2DPS"});this._quadRenderer2D=new Ir(e)}return this._quadRenderer2D}get quadRendererCube(){if(!this._quadRendererCube){let e=W.createShader(this.device,{uniqueName:"cookieRendererCube",attributes:{vertex_position:k},vertexChunk:"cookieBlitVS",fragmentChunk:"cookieBlitCubePS"});this._quadRendererCube=new Ir(e)}return this._quadRendererCube}execute(){this.device.setDrawStates();let t=this.renderTarget.colorBuffer.width,s=this._cubeSlotsOffsets,i=this._filteredLights;for(let r=0;r<i.length;r++){let a=i[r],o=a.numShadowFaces,l=o>1?this.quadRendererCube:this.quadRenderer2D;o>1&&this.initInvViewProjMatrices(),this.blitTextureId.setValue(a.cookie),a.cookieRenderVersion=a.cookie.uploadVersion;for(let c=0;c<o;c++){if(Wi.copy(a.atlasViewport),o>1){let h=Wi.z/3,f=s[c];Wi.x+=h*f.x,Wi.y+=h*f.y,Wi.z=h,Wi.w=h,this.invViewProjId.setValue(Wu[c].data)}Wi.mulScalar(t),l.render(Wi)}}i.length=0}};var Yc=class extends et{constructor(e,t,s){super(e),this.shadowRenderer=t,this.shadowRendererLocal=s}update(e){let t=this.shadowRendererLocal.shadowLights,s=this.shadowRendererLocal.prepareLights(t,e),i=t.length;this.enabled=i>0,i&&this.shadowRenderer.setupRenderPass(this,s,!1)}frameUpdate(){if(super.frameUpdate(),this.enabled&&this.executeEnabled){let e=this.shadowRendererLocal.shadowLights,t=this.shadowRenderer.renderer.culler;for(let s=0;s<e.length;s++)t.requestLocalShadowCull(e[s])}}precompile(){this.precompileExecute()}execute(){let e=this.shadowRendererLocal.shadowLights,t=e.length;for(let s=0;s<t;s++){let i=e[s];for(let r=0;r<i.numShadowFaces;r++)this.shadowRenderer.renderFace(i,null,r,!0)}e.length=0}};var qc=class extends Fe{shadowRenderPass=null;constructor(e,t,s){super(e),this.renderer=t,t.worldClustersAllocator.createEmpty(),this.cookiesRenderPass=Xc.create(s.cookieRenderTarget,s.cubeSlotsOffsets),this.beforePasses.push(this.cookiesRenderPass)}update(e,t,s,i){this.renderer.worldClustersAllocator.reset(),this.cookiesRenderPass.enabled=t,t&&this.cookiesRenderPass.update(s);let{shadowRenderer:r,_shadowRendererLocal:a}=this.renderer;!this.shadowRenderPass&&r&&a&&(this.shadowRenderPass=new Yc(this.device,r,a),this.beforePasses.push(this.shadowRenderPass)),this.shadowRenderPass&&(this.shadowRenderPass.enabled=e,e&&this.shadowRenderPass.update(i))}destroy(){this.cookiesRenderPass.destroy(),this.cookiesRenderPass=null,this.shadowRenderPass?.destroy(),this.shadowRenderPass=null,this.beforePasses.length=0,super.destroy()}precompile(){let{renderer:e}=this;e.worldClustersAllocator.upload(e.scene.lighting)}execute(){let e=N(),{renderer:t}=this;t.worldClustersAllocator.upload(t.scene.lighting),t._lightClustersTime+=N()-e,t._lightClusters=t.worldClustersAllocator.count}};var Xu=new Vr,Yu=new Set,jc=class{processingMeshInstances=new Set;_cullCameras=[];_directionalShadowCullRequests=[];_localShadowCullRequests=[];cameraDirShadowLights=new Map;dirLightShadows=new Map;constructor(e){this.renderer=e}cullMeshInstances(e,t,s){let i=s.opaque;i.length=0;let r=s.transparent;r.length=0;let a=e.frustumCulling,o=t.length;for(let l=0;l<o;l++){let c=t[l];c.visible&&(!a&&!c.isVisibleFunc||!c.cull||c._isVisible(e))&&(c.visibleThisFrame=!0,(c.transparent?r:i).push(c),(c.skinInstance||c.morphInstance||c.gsplatInstance)&&(this.processingMeshInstances.add(c),c.gsplatInstance&&c.gsplatInstance.cameras.push(e)))}this.renderer._numDrawCallsCulled+=a?o:0}cullLights(e,t){let{scene:s}=this.renderer,i=s.clusteredLightingEnabled,r=s.physicalUnits;for(let a=0;a<t.length;a++){let o=t[a];if(o.enabled)if(o._type!==H)if(o.getBoundingSphere(Xu),e.frustum.containsSphere(Xu)){o.visibleThisFrame=!0,o.usePhysicalUnits=r;let l=e.getScreenSize(Xu);o.maxScreenSize=Math.max(o.maxScreenSize,l)}else i||o.castShadows&&!o.shadowMap&&(o.visibleThisFrame=!0);else o.usePhysicalUnits=s.physicalUnits}}cullShadowmaps(e){let{renderer:t}=this,s=t._shadowRendererLocal,i=t._shadowRendererDirectional;if(!s||!i)return;let r=this._localShadowCullRequests;for(let o=0;o<r.length;o++)s.cull(r[o].light,e);let a=this._directionalShadowCullRequests;for(let o=0;o<a.length;o++){let{light:l,camera:c,shadowCascadeMask:h}=a[o];c?i.cull(l,e,c,null,h):i.cullBounds(l,e)}}consumeOneShotShadows(){let{renderer:e}=this,t=this._localShadowCullRequests;for(let i=0;i<t.length;i++){let{light:r}=t[i];e._shadowMapUpdates+=r.numShadowFaces,r.shadowUpdateMode===ht&&(r.shadowUpdateMode=Ze)}let s=this._directionalShadowCullRequests;for(let i=0;i<s.length;i++){let{light:r,shadowCascadeMask:a}=s[i];for(let o=a;o;o&=o-1)e._shadowMapUpdates++;r.shadowUpdateMode===ht&&(r.shadowUpdateMode=Ze)}}requestDirectionalShadowCull(e,t,s){let i=e.getRenderData(t,0);i.shadowCullRequested||(i.shadowCullRequested=!0,this._directionalShadowCullRequests.push(i)),i.shadowCascadeMask|=s}requestLocalShadowCull(e){let t=e.getRenderData(null,0);t.shadowCullRequested||(t.shadowCullRequested=!0,this._localShadowCullRequests.push(t))}collectDirectionalShadowLights(e){let{renderer:t}=this;this.cameraDirShadowLights.clear();let s=e.cameras;for(let i=0;i<s.length;i++){let r=s[i];if(r.enabled){let a=r.camera,o,l=a.layers;for(let c=0;c<l.length;c++){let h=e.getLayerById(l[c]);if(h){let f=h.getLightList().directional;for(let d=0;d<f.length;d++){let u=f[d];u.castShadows&&!Yu.has(u)&&(Yu.add(u),o=o??[],o.push(u),t._shadowRendererDirectional?.prepareShadowMap(u,a))}}}o&&this.cameraDirShadowLights.set(a,o),Yu.clear()}}}updateLightVisibility(e){let{renderer:t}=this,{scene:s}=t,i=this._directionalShadowCullRequests;for(let h=0;h<i.length;h++)i[h].shadowCullRequested=!1,i[h].shadowCascadeMask=0;i.length=0;let r=this._localShadowCullRequests;for(let h=0;h<r.length;h++)r[h].shadowCullRequested=!1;r.length=0;let a=t.lights;for(let h=0;h<a.length;h++)a[h].beginFrame();let o=e.cameras.length;for(let h=0;h<o;h++){let f=e.cameras[h];f.camera.updateFrustum();let d=f.layers;for(let u=0;u<d.length;u++){let m=e.getLayerById(d[u]);m&&m.enabled&&this.cullLights(f.camera,m._lights)}}let l=s.clusteredLightingEnabled;l&&t.updateLightTextureAtlas();let c=t.localLights;for(let h=0;h<c.length;h++){let f=c[h];f._type!==H&&(l?f.atlasSlotUpdated&&f.shadowUpdateMode===Ze&&(f.shadowUpdateMode=ht):f.castShadows&&f.visibleThisFrame&&!f._shadowMap&&(t._shadowRendererLocal?.prepareShadowMap(f),f.shadowUpdateMode===Ze&&(f.shadowUpdateMode=ht)))}this.collectDirectionalShadowLights(e)}requestMeshInstanceCull(e,t){e.addCullLayer(t)&&this._cullCameras.push(e)}executeMeshInstanceCull(){let{renderer:e}=this,{scene:t}=e,s=this._cullCameras;for(let i=0;i<s.length;i++){let r=s[i],a=r.node?.camera??null;t?.fire(No,a),r.updateFrustum();for(let o of r.cullLayers)this.cullMeshInstances(r,o.meshInstances,o.getCulledInstances(r));t?.fire(Bo,a),r.clearCullLayers()}s.length=0}cullComposition(e){let t=N(),{renderer:s}=this,{scene:i}=s;this.processingMeshInstances.clear(),s._camerasRendered+=e.cameras.length,this.executeMeshInstanceCull(),this.cullShadowmaps(e),i?.fire(T_),s._cullTime+=N()-t}};var $c=class{_keys=[];_order=new Uint32Array(0);_orderSwap=new Uint32Array(0);_histograms=new Uint32Array(1024);_sorted=[];sortMaterialMesh(e){let t=e.length;if(t<2)return;let s=this._prepare(t,2),i=s[0],r=s[1];for(let a=0;a<t;a++){let o=e[a];i[a]=~o.mesh.id>>>0,r[a]=~o._sortKeyForward>>>0}this._sort(e,t,2)}_prepare(e,t){let s=this._keys;if(this._order.length<e){let r=Math.max(e,this._order.length*2,64);this._order=new Uint32Array(r),this._orderSwap=new Uint32Array(r),s.length=0}let i=this._order.length;for(;s.length<t;)s.push(new Uint32Array(i));return s}_sort(e,t,s){let i=this._order;for(let l=0;l<t;l++)i[l]=l;let r=this._keys;for(let l=0;l<s;l++)this._sortByKey(r[l],t);let a=this._sorted,o=this._order;for(let l=0;l<t;l++)a[l]=e[o[l]];for(let l=0;l<t;l++)e[l]=a[l],a[l]=null}_sortByKey(e,t){let s=this._order,i=this._orderSwap,r=this._histograms;r.fill(0);for(let a=0;a<t;a++){let o=e[a];r[o&255]++,r[256+(o>>>8&255)]++,r[512+(o>>>16&255)]++,r[768+(o>>>24)]++}for(let a=0;a<4;a++){let o=a*256,l=a*8;if(r[o+(e[0]>>>l&255)]===t)continue;let c=0;for(let f=0;f<256;f++){let d=r[o+f];r[o+f]=c,c+=d}for(let f=0;f<t;f++){let d=s[f];i[r[o+(e[d]>>>l&255)]++]=d}let h=s;s=i,i=h}this._order=s,this._orderSwap=i}};var qu=0,qo=new M,ju=new M,Kc=new M,rg=new ss,$u=new Set,Ku=new Set,Zu=new Tr,jo=[0,0,0,1],Zc={color:jo,depth:1,stencil:0,flags:0},ag=(n,e)=>{let t=0,s=1/e;for(let i=n;i>0;i=Math.floor(i/e))t+=i%e*s,s/=e;return t},og=Array.from({length:128},(n,e)=>new J(ag(e+1,2),ag(e+1,3))),lP=new M,cP=new M,hP=new M,fP=new M,dP=new M,Qu=new Set,Ju=[],em=[],uP=new Float32Array(Ho*4),mP=new Float32Array(2),tm=class{bindGroup;pass=-1;constructor(e){this.bindGroup=e}},sm=class{uniformBuffer;textureBindGroups=new Map;constructor(e){this.uniformBuffer=e}},Qc=class{scene;culler;meshInstanceSorter=new $c;worldClustersAllocator;lights=[];localLights=[];cameraLastPasses=new Map;_viewUniformFormats=[new Map,new Map];_lightSlotUniforms=[];_viewUniformBuffers=new WeakMap;_viewTextureBindGroups=[];_viewPass=0;_passViewCount=0;_passViewUniformBuffers=[];_boundViewBindGroupFormat=null;_emptyMeshBindGroupBound=!1;_emptyMeshUniformBufferBound=!1;_meshInstanceStorageVersion=-1;_dynamicViewBindGroup=new Tr;_passDynamicViewBindGroups=[];_passDynamicViewOffsets=[];_viewBindGroups=[];_viewBindGroupOffsets=[];_viewOffsetScratch=new Uint32Array(1);blueNoise=new Oa(123);gsplatDirector=null;shadowMapCache=null;shadowRenderer=null;_shadowRendererLocal=null;_shadowRendererDirectional=null;constructor(e,t){this.device=e,this.scene=t,t.renderer=this,this.worldClustersAllocator=new Wc(e),this.lightTextureAtlas=new Hc(e),this.culler=new jc(this),this.scene.clusteredLightingEnabled&&(this._renderPassUpdateClustered=new qc(this.device,this,this.lightTextureAtlas)),this._skinTime=0,this._morphTime=0,this._cullTime=0,this._shadowMapTime=0,this._lightClustersTime=0,this._layerCompositionUpdateTime=0,this._shadowDrawCalls=0,this._skinDrawCalls=0,this._instancedDrawCalls=0,this._shadowMapUpdates=0,this._numDrawCallsCulled=0,this._camerasRendered=0,this._lightClusters=0,this._gsplatCount=0;let s=e.scope;this.boneTextureId=s.resolve("texture_poseMap"),this.modelMatrixId=s.resolve("matrix_model"),this.normalMatrixId=s.resolve("matrix_normal"),this.viewInvId=s.resolve("matrix_viewInverse"),this.viewPos=new Float32Array(3),this.viewPosId=s.resolve("view_position"),this.projId=s.resolve("matrix_projection"),this.projSkyboxId=s.resolve("matrix_projectionSkybox"),this.viewId=s.resolve("matrix_view"),this.viewId3=s.resolve("matrix_view3"),this.viewProjId=s.resolve("matrix_viewProjection"),this.flipYId=s.resolve("projectionFlipY"),this.tbnBasis=s.resolve("tbnBasis"),this.cameraParams=new Float32Array(4),this.cameraParamsId=s.resolve("camera_params"),this.cameraClipPlanesId=s.resolve("camera_clipPlanes[0]"),this.cameraClipParamsId=s.resolve("camera_clipParams"),this.viewportSize=new Float32Array(4),this.viewportSizeId=s.resolve("viewport_size"),this.viewIndexId=s.resolve("view_index"),this.viewIndexId.setValue(0),this.blueNoiseJitterVersion=0,this.blueNoiseJitterVec=new F,this.blueNoiseJitterData=new Float32Array(4),this.blueNoiseJitterId=s.resolve("blueNoiseJitter"),this.blueNoiseTextureId=s.resolve("blueNoiseTex32"),this.alphaTestId=s.resolve("alpha_ref"),this.exposureId=s.resolve("exposure"),this.morphPositionTex=s.resolve("morphPositionTex"),this.morphNormalTex=s.resolve("morphNormalTex"),this.morphTexParams=s.resolve("morph_tex_params"),this.lightCube=new Vc,this.constantLightCube=s.resolve("lightCube[0]")}destroy(){this.shadowRenderer?.destroy(),this.shadowRenderer=null,this._shadowRendererLocal=null,this._shadowRendererDirectional=null,this.shadowMapCache?.destroy(),this.shadowMapCache=null,this._renderPassUpdateClustered?.destroy(),this._renderPassUpdateClustered=null,this.worldClustersAllocator.destroy(),this.worldClustersAllocator=null,this.lightTextureAtlas.destroy(),this.lightTextureAtlas=null,this._viewTextureBindGroups.forEach(e=>e.destroy()),this._viewTextureBindGroups.length=0,this.meshInstanceSorter=null,this.scene.renderer===this&&(this.scene.renderer=null)}setupViewport(e,t){let s=this.device,i=t?t.width:s.width,r=t?t.height:s.height,a=e.rect,o=Math.floor(a.x*i),l=Math.floor(a.y*r),c=Math.floor(a.z*i),h=Math.floor(a.w*r);if(s.setViewport(o,l,c,h),e._scissorRectClear){let f=e.scissorRect;o=Math.floor(f.x*i),l=Math.floor(f.y*r),c=Math.floor(f.z*i),h=Math.floor(f.w*r)}s.setScissor(o,l,c,h)}setCameraUniforms(e,t){let s=t?.flipY,i=null;if(e.xrActive&&e.xrViews.length)i=e.xrViews,e.updateViewTransforms();else{let h=e._centerShaderProjection(s,lP),f=e.getProjectionMatrixSkybox();f=ws.applyShaderProjectionTransform(f,cP,s,this.device.isWebGPU);let d=e.reverseZActive;d&&ws.setReverseZDepth(f,!0,e.nearClip,e.farClip);let{jitter:u}=e,m=0,p=0;if(u>0){let _=t?t.width:this.device.width,g=t?t.height:this.device.height,T=og[this.device.renderVersion%og.length];m=u*(T.x*2-1)/_,p=u*(T.y*2-1)/g,h=hP.copy(h),h.data[8]+=m,h.data[9]+=p,f=fP.copy(f),f.data[8]+=m,f.data[9]+=p,this.blueNoiseJitterVersion!==this.device.renderVersion&&(this.blueNoiseJitterVersion=this.device.renderVersion,this.blueNoise.vec4(this.blueNoiseJitterVec))}this.projId.setValue(h.data),this.projSkyboxId.setValue(f.data),e._centerViewInverse(ju),this.viewInvId.setValue(ju.data),Kc.copy(ju).invert(),this.viewId.setValue(Kc.data),rg.setFromMat4(Kc),this.viewId3.setValue(rg.data),qo.mul2(h,Kc),this.viewProjId.setValue(qo.data),e._storeShaderMatrices(qo,m,p,this.device.renderVersion,s),this.dispatchViewPos(e._node.getPosition()),e.frustum.setFromMat4(d?ws.reverseClipDepth(qo,dP):qo)}this.flipYId.setValue(s?-1:1),this.tbnBasis.setValue(this.device.isWebGPU!==!!s?-1:1);let r=!e.xrActive&&e.jitter>0?this.blueNoiseJitterVec:F.ZERO;this.blueNoiseJitterData[0]=r.x,this.blueNoiseJitterData[1]=r.y,this.blueNoiseJitterData[2]=r.z,this.blueNoiseJitterData[3]=r.w,this.blueNoiseJitterId.setValue(this.blueNoiseJitterData),this.cameraParamsId.setValue(e.fillShaderParams(this.cameraParams));let a=e._clipPlanes;this.cameraClipPlanesId.setValue(a.planesData??uP),this.cameraClipParamsId.setValue(a.paramsData??mP);let o=e.xrActive?e.xrViews[0]??null:null,l=o?o.viewport.z:t?t.width:this.device.width,c=o?o.viewport.w:t?t.height:this.device.height;return l*=e.rect.z,c*=e.rect.w,this.viewportSize[0]=l,this.viewportSize[1]=c,this.viewportSize[2]=1/l,this.viewportSize[3]=1/c,this.viewportSizeId.setValue(this.viewportSize),this.exposureId.setValue((this.scene.physicalUnits?e.getExposure():this.scene.exposure)*e.exposureScale),i}clear(e,t,s,i){let r=(t??e._clearColorBuffer?1:0)|(s??e._clearDepthBuffer?2:0)|(i??e._clearStencilBuffer?4:0);if(r){let a=this.device,o=e._clearColor;jo[0]=o.r,jo[1]=o.g,jo[2]=o.b,jo[3]=o.a,Zc.depth=e._clearDepth,Zc.stencil=e._clearStencil,Zc.flags=r,a.clear(Zc)}}setupCullModeAndFrontFace(e,t,s){let i=s.material,r=t*s.flipFacesFactor*s.node.worldScaleSign,a=i.frontFace;r<0&&(a=a===0?1:0),this.device.setCullMode(e?i.cull:0),this.device.setFrontFace(a)}setupCullMode(e,t,s){this.setupCullModeAndFrontFace(e,t,s)}updateCpuSkinMatrices(e){qu++;let t=e.length;if(t===0)return;let s=N();for(let i=0;i<t;i++){let r=e[i].skinInstance;r&&(r.updateMatrices(e[i].node,qu),r._dirty=!0)}this._skinTime+=N()-s}updateGpuSkinMatrices(e){let t=N(),s=this.device.renderVersion;for(let i of e){let r=i.skinInstance;r&&(i.node.markDeformedRendered(s),r.rootBone?.markDeformedRendered(s),r._dirty&&(r.updateMatrixPalette(i.node,qu),r._dirty=!1))}this._skinTime+=N()-t}updateMorphing(e){let t=N(),s=this.device.renderVersion;for(let i of e){let r=i.morphInstance;r&&(i.node.markDeformedRendered(s),r._dirty&&r.update())}this._morphTime+=N()-t}updateGSplats(e){for(let t of e)t.gsplatInstance?.update()}gpuUpdate(e){this.updateGpuSkinMatrices(e),this.updateMorphing(e),this.updateGSplats(e)}setVertexBuffers(e,t){e.setVertexBuffer(t.vertexBuffer)}setMorphing(e,t){t&&(t.prepareRendering(e),e.setVertexBuffer(t.morph.vertexBufferIds),this.morphPositionTex.setValue(t.texturePositions),this.morphNormalTex.setValue(t.textureNormals),this.morphTexParams.setValue(t._textureParams))}setSkinning(e,t){let s=t.skinInstance;if(s){this._skinDrawCalls++;let i=s.boneTexture;this.boneTextureId.setValue(i)}}dispatchViewPos(e){let t=this.viewPos;t[0]=e.x,t[1]=e.y,t[2]=e.z,this.viewPosId.setValue(t)}getViewUniformFormat(e,t){let s=this._viewUniformFormats[e?1:0],i=s.get(t.key);if(!i){let r=[new G("matrix_view",Be),new G("matrix_viewInverse",Be),new G("matrix_projection",Be),new G("matrix_projectionSkybox",Be),new G("matrix_viewProjection",Be),new G("matrix_view3",ds),new G("cubeMapRotationMatrix",ds),new G("view_position",Q),new G("skyboxIntensity",w),new G("viewport_size",Re),new G("screen_size",Re),new G("camera_params",Re),new G("blueNoiseJitter",Re),new G("exposure",w),new G("view_index",Lt),new G("light_globalAmbient",Q),new G("textureBias",w),new G("projectionFlipY",w),new G("tbnBasis",w),new G("camera_clipPlanes",Re,Ho),new G("camera_clipParams",Ye),new G("fog_color",Q),new G("fog_start",w),new G("fog_end",w),new G("fog_density",w)];e&&r.push(new G("shadowAtlasParams",Ye),new G("clusterCellsCountByBoundsSize",Q),new G("clusterMaxCells",Je),new G("clusterBoundsMin",Q),new G("numClusteredLights",Je),new G("clusterBoundsDelta",Q),new G("clusterTextureWidth",Je),new G("clusterCellsDot",ot),new G("clusterCellsMax",ot));let a=t.slots;for(let o=0;o<a.length;o++)this.getLightSlotUniforms(o).appendFormats(r,a[o]);i=new Cs(this.device,r,{pack:!0}),s.set(t.key,i)}return i}getLightSlotUniforms(e){let t=this._lightSlotUniforms;return t[e]??(t[e]=new Gc(this.device,e))}setupViewUniforms(e,t){this.projId.setValue(e.projMat.data),this.projSkyboxId.setValue(e.projMat.data),this.viewId.setValue(e.viewOffMat.data),this.viewInvId.setValue(e.viewInvOffMat.data),this.viewId3.setValue(e.viewMat3.data),this.viewProjId.setValue(e.projViewOffMat.data),this.viewPosId.setValue(e.positionData),this.viewIndexId.setValue(t)}getViewUniformBuffer(e,t){let s=this._viewUniformBuffers.get(e);s||(s=[],this._viewUniformBuffers.set(e,s));let i=s[t];return i||(i=new sm(new gt(this.device,e,!1)),s[t]=i),i}setupViewUniformBuffers(e,t){let{device:s}=this;this._viewPass++,this._boundViewBindGroupFormat=null,this._emptyMeshBindGroupBound=!1,this._emptyMeshUniformBufferBound=!1,this._meshInstanceStorageVersion=s.meshInstanceStorage?.version??-1,this._boundMaterialBindGroup=null,s.usesMeshBindGroups&&(s.setBindGroup(qs,s.emptyBindGroup),this._boundMaterialBindGroup=s.emptyBindGroup);let i=t?t.length:0;if(this._passViewCount=i,t)for(let r=0;r<i;r++){this.setupViewUniforms(t[r],r);let a=this.getViewUniformBuffer(e,r);this._passViewUniformBuffers[r]=a,a.uniformBuffer.update(this._dynamicViewBindGroup),this._passDynamicViewBindGroups[r]=this._viewBindGroups[r]=this._dynamicViewBindGroup.bindGroup,this._passDynamicViewOffsets[r]=this._viewBindGroupOffsets[r]=this._dynamicViewBindGroup.offsets[0]}else{let r=this.getViewUniformBuffer(e,0);this._passViewUniformBuffers[0]=r,r.uniformBuffer.update(this._dynamicViewBindGroup),s.setBindGroup(It,this._dynamicViewBindGroup.bindGroup,this._dynamicViewBindGroup.offsets)}}setupViewBindGroup(e,t=!1){let s=e.viewBindGroupFormat;if(s===this._boundViewBindGroupFormat&&!t)return;this._boundViewBindGroupFormat=s;let i=this.device,r=this._passViewCount;if(s){let a=this._viewPass,o=this._passViewUniformBuffers;for(let l=0;l<(r||1);l++){let c=this.getViewTextureBindGroup(o[l],s,a);r?(this._viewBindGroups[l]=c,this._viewBindGroupOffsets[l]=c.uniformBufferOffsets[0]):i.setBindGroup(It,c)}}else if(r)for(let a=0;a<r;a++)this._viewBindGroups[a]=this._passDynamicViewBindGroups[a],this._viewBindGroupOffsets[a]=this._passDynamicViewOffsets[a];else i.setBindGroup(It,this._dynamicViewBindGroup.bindGroup,this._dynamicViewBindGroup.offsets)}getViewTextureBindGroup(e,t,s){let i=e.textureBindGroups.get(t);if(!i){let r=new _t(this.device,t,e.uniformBuffer);this._viewTextureBindGroups.push(r),i=new tm(r),e.textureBindGroups.set(t,i)}return i.pass!==s&&(i.pass=s,i.bindGroup.update()),i.bindGroup}_boundMaterialBindGroup=null;setupMaterialBindGroup(e){let t=this.device,s=e.uniformBufferBindGroup;!s&&t.usesMeshBindGroups&&(s=t.emptyBindGroup),s&&s!==this._boundMaterialBindGroup&&(t.setBindGroup(qs,s),this._boundMaterialBindGroup=s)}setupMaterialOverrideBindGroup(e){let t=this.device,s=e.getMaterialBindGroup(t);s&&s!==this._boundMaterialBindGroup&&(t.setBindGroup(qs,s),this._boundMaterialBindGroup=s)}restoreMaterialOverrides(e,t){this.hasMaterialOverrides(e)&&this.setupMaterialBindGroup(t),e._scopeParameters.length>0&&(t.setParameters(this.device,e._scopeParameters),this.alphaTestId.setValue(t.alphaTest))}hasMaterialOverrides(e){return e._materialOverrides.length>0||e._materialTextureOverrides.length>0}needsMaterialOverrideBindGroup(e,t){return this.hasMaterialOverrides(e)||e._materialLayoutVersion!==t._layoutVersion}setupMeshUniformBuffers(e){let t=this.device;if(t.usesMeshBindGroups){if(e.shader.meshBindGroupFormat.empty)this._emptyMeshBindGroupBound||(this._emptyMeshBindGroupBound=!0,t.setBindGroup(gr,t.emptyBindGroup));else{this._emptyMeshBindGroupBound=!1;let i=e.getBindGroup(t);i.update(),t.setBindGroup(gr,i)}if(e.shader.meshUniformBufferEmpty){if(this._emptyMeshUniformBufferBound)return;this._emptyMeshUniformBufferBound=!0}else this._emptyMeshUniformBufferBound=!1;e.getUniformBuffer(t).update(Zu),t.setBindGroup(Sr,Zu.bindGroup,Zu.offsets)}}updateStorageSlot(e,t){let s=this.device.meshInstanceStorage,i=e.storageSlot;i<0&&(i=s.allocate(),e.storageSlot=i,e.storageSlotVersion=-1,s.version!==this._meshInstanceStorageVersion&&(this._meshInstanceStorageVersion=s.version,this._viewPass++,this.setupViewBindGroup(t,!0)));let r=e.node;return e.storageSlotVersion!==r._aabbVer&&(e.storageSlotVersion=r._dirtyWorld?-1:r._aabbVer,s.write(i,r.worldTransform.data,r.normalMatrix.data)),i}setMeshInstanceMatrices(e,t=!1){let s=e.node.worldTransform;this.modelMatrixId.setValue(s.data),t&&this.normalMatrixId.setValue(e.node.normalMatrix.data)}collectLights(e){this.lights.length=0,this.localLights.length=0;let t=this.scene._stats;t.dynamicLights=0,t.bakedLights=0;let s=e.layerList.length;for(let i=0;i<s;i++){let r=e.layerList[i];if(!Ku.has(r)){Ku.add(r);let a=r._lights;for(let o=0;o<a.length;o++){let l=a[o];$u.has(l)||($u.add(l),this.lights.push(l),l._type!==H&&this.localLights.push(l),(l.mask&Se||l.mask&Ve)&&t.dynamicLights++,l.mask&We&&t.bakedLights++)}}}t.lights=this.lights.length,$u.clear(),Ku.clear()}updateShaders(e,t){let s=e.length;for(let i=0;i<s;i++){let r=e[i].material;if(r&&!Qu.has(r)&&(Qu.add(r),r.getShaderVariant!==bs.prototype.getShaderVariant)){if(t&&(!r.useLighting||r.emitter&&!r.emitter.lighting))continue;r.clearVariants()}}Qu.clear()}updateFrameUniforms(){this.blueNoiseTextureId.setValue(eg(this.device))}beginFrame(e){let t=this.scene,s=t.updateShaders||this.device._shadersDirty,i=0,r=e.layerList,a=r.length;for(let o=0;o<a;o++){let c=r[o].meshInstances,h=c.length;i+=h;for(let f=0;f<h;f++){let d=c[f];d.visibleThisFrame=!1,s&&Ju.push(d),d.skinInstance&&em.push(d)}}if(t._stats.meshInstances=i,s){let o=!t.updateShaders||!this.device._shadersDirty;this.updateShaders(Ju,o),t.updateShaders=!1,this.device._shadersDirty=!1,t._shaderVersion++}this.updateFrameUniforms(),this.updateCpuSkinMatrices(em),Ju.length=0,em.length=0}updateLightTextureAtlas(){this.lightTextureAtlas.update(this.localLights,this.scene.lighting)}updateLayerComposition(e){let t=N(),s=e.layerList.length,r=this.scene._shaderVersion;for(let a=0;a<s;a++){let o=e.layerList[a];o._shaderVersion=r,o._forwardDrawCalls=0,o._shadowDrawCalls=0,o._renderTime=0}e._update(),this._layerCompositionUpdateTime+=N()-t}frameUpdate(){this.culler.dirLightShadows.clear(),this.cameraLastPasses.clear()}};var im=0,$o=[],Ko=new Set;function pP(n,e){return n.drawOrder-e.drawOrder}function _P(n,e){return e._sortKeyDynamic-n._sortKeyDynamic}function gP(n,e){return n._sortKeyDynamic-e._sortKeyDynamic}var SP=[null,pP,null,_P,gP],rm=class{opaque=[];transparent=[]},es=class{id;name;_enabled=!0;_refCounter=1;opaqueSortMode=vc;transparentSortMode=Cc;customSortCallback=null;customCalculateSortValues=null;_clearColorBuffer=!1;_clearDepthBuffer=!1;_clearStencilBuffer=!1;onEnable;onDisable;_meshInstances=[];_meshInstancesDirty=!1;meshInstancesSet=new Set;_shadowCasters=[];shadowCastersSet=new Set;_visibleInstances=new WeakMap;_lights=[];_lightsSet=new Set;_clusteredLightsSet=new Set;_lightList=new zi;_lightListDirty=!0;_lightIdHash=0;_lightIdHashDirty=!1;requiresLightCube=!1;cameras=[];camerasSet=new Set;gsplatPlacements=[];gsplatPlacementsSet=new Set;gsplatShadowCasters=[];gsplatShadowCastersSet=new Set;gsplatPlacementsDirty=!0;_dirtyComposition=!1;_shaderVersion=-1;_renderTime=0;_forwardDrawCalls=0;_shadowDrawCalls=0;constructor(e={}){e.id!==void 0?(this.id=e.id,im=Math.max(this.id+1,im)):this.id=im++,this.name=e.name,this._enabled=e.enabled??!0,this._refCounter=this._enabled?1:0,this.opaqueSortMode=e.opaqueSortMode??vc,this.transparentSortMode=e.transparentSortMode??Cc,this._clearColorBuffer=!!e.clearColorBuffer,this._clearDepthBuffer=!!e.clearDepthBuffer,this._clearStencilBuffer=!!e.clearStencilBuffer,this.onEnable=e.onEnable,this.onDisable=e.onDisable,this._enabled&&this.onEnable&&this.onEnable()}get meshInstances(){return this._meshInstancesDirty&&this._updateMeshInstanceCaches(),this._meshInstances}get shadowCasters(){return this._meshInstancesDirty&&this._updateMeshInstanceCaches(),this._shadowCasters}_updateMeshInstanceCaches(){let e=0;for(let t of this.meshInstancesSet)this._meshInstances[e++]=t;this._meshInstances.length=e,e=0;for(let t of this.shadowCastersSet)this._shadowCasters[e++]=t;this._shadowCasters.length=e,this._meshInstancesDirty=!1}_clearMeshInstanceCaches(){this._meshInstances.length=0,this._shadowCasters.length=0}set enabled(e){e!==this._enabled&&(this._dirtyComposition=!0,this.gsplatPlacementsDirty=!0,this._enabled=e,e?(this.incrementCounter(),this.onEnable&&this.onEnable()):(this.decrementCounter(),this.onDisable&&this.onDisable()))}get enabled(){return this._enabled}set clearColorBuffer(e){this._clearColorBuffer=e,this._dirtyComposition=!0}get clearColorBuffer(){return this._clearColorBuffer}set clearDepthBuffer(e){this._clearDepthBuffer=e,this._dirtyComposition=!0}get clearDepthBuffer(){return this._clearDepthBuffer}set clearStencilBuffer(e){this._clearStencilBuffer=e,this._dirtyComposition=!0}get clearStencilBuffer(){return this._clearStencilBuffer}get hasClusteredLights(){return this._clusteredLightsSet.size>0}get clusteredLightsSet(){return this._clusteredLightsSet}incrementCounter(){this._refCounter===0&&(this._enabled=!0,this.onEnable&&this.onEnable()),this._refCounter++}decrementCounter(){if(this._refCounter===1)this._enabled=!1,this.onDisable&&this.onDisable();else if(this._refCounter===0)return;this._refCounter--}addGSplatPlacement(e){this.gsplatPlacementsSet.has(e)||(this.gsplatPlacements.push(e),this.gsplatPlacementsSet.add(e),this.gsplatPlacementsDirty=!0)}removeGSplatPlacement(e){let t=this.gsplatPlacements.indexOf(e);t>=0&&(this.gsplatPlacements.splice(t,1),this.gsplatPlacementsSet.delete(e),this.gsplatPlacementsDirty=!0)}addGSplatShadowCaster(e){this.gsplatShadowCastersSet.has(e)||(this.gsplatShadowCasters.push(e),this.gsplatShadowCastersSet.add(e),this.gsplatPlacementsDirty=!0)}removeGSplatShadowCaster(e){let t=this.gsplatShadowCasters.indexOf(e);t>=0&&(this.gsplatShadowCasters.splice(t,1),this.gsplatShadowCastersSet.delete(e),this.gsplatPlacementsDirty=!0)}addMeshInstances(e,t){let s=this._meshInstancesDirty?null:this._meshInstances,i=this.meshInstancesSet;Ko.clear();for(let r=0;r<e.length;r++){let a=e[r];if(!i.has(a)){s?.push(a),i.add(a);let o=a.material;o&&Ko.add(o)}}if(t||this.addShadowCasters(e),Ko.size>0){let r=this._shaderVersion;Ko.forEach(a=>{r>=0&&a._shaderVersion!==r&&(a.getShaderVariant!==bs.prototype.getShaderVariant&&a.clearVariants(),a._shaderVersion=r)}),Ko.clear()}}removeMeshInstances(e,t){let s=this.meshInstancesSet;for(let i=0;i<e.length;i++){let r=e[i];s.delete(r)&&(this._meshInstancesDirty=!0)}t||this.removeShadowCasters(e),this._meshInstancesDirty&&this._clearMeshInstanceCaches()}addShadowCasters(e){let t=this._meshInstancesDirty?null:this._shadowCasters,s=this.shadowCastersSet;for(let i=0;i<e.length;i++){let r=e[i];r.castShadows&&!s.has(r)&&(s.add(r),t?.push(r))}}removeShadowCasters(e){let t=this.shadowCastersSet;for(let s=0;s<e.length;s++){let i=e[s];t.delete(i)&&(this._meshInstancesDirty=!0)}this._meshInstancesDirty&&this._clearMeshInstanceCaches()}clearMeshInstances(e=!1){this._meshInstances.length=0,this.meshInstancesSet.clear(),e||(this._shadowCasters.length=0,this.shadowCastersSet.clear(),this._meshInstancesDirty=!1)}markLightsDirty(){this._lightIdHashDirty=!0,this._lightListDirty=!0}hasLight(e){return this._lightsSet.has(e)}addLight(e){let t=e.light;this._lightsSet.has(t)||(this._lightsSet.add(t),this._lights.push(t),this.markLightsDirty()),t.type!==H&&this._clusteredLightsSet.add(t)}removeLight(e){let t=e.light;this._lightsSet.has(t)&&(this._lightsSet.delete(t),this._lights.splice(this._lights.indexOf(t),1),this.markLightsDirty()),t.type!==H&&this._clusteredLightsSet.delete(t)}clearLights(){this._lightsSet.forEach(e=>e.removeLayer(this)),this._lightsSet.clear(),this._clusteredLightsSet.clear(),this._lights.length=0,this.markLightsDirty()}getLightList(e=this._lightList.clustered){let t=this._lightList;return(this._lightListDirty||t.clustered!==e)&&(this._lightListDirty=!1,t.update(this._lights,e)),t}evaluateLightHash(e,t,s){let i=0,r=this._lights;for(let a=0;a<r.length;a++){let o=r[a].type!==H;(e&&o||t&&!o)&&$o.push(s?r[a].id:r[a].key)}return $o.length>0&&($o.sort(),i=Nl($o),$o.length=0),i}getLightIdHash(){return this._lightIdHashDirty&&(this._lightIdHashDirty=!1,this._lightIdHash=this.evaluateLightHash(!0,!1,!0)),this._lightIdHash}addCamera(e){this.camerasSet.has(e.camera)||(this.camerasSet.add(e.camera),this.cameras.push(e),this._dirtyComposition=!0)}removeCamera(e){if(this.camerasSet.has(e.camera)){this.camerasSet.delete(e.camera);let t=this.cameras.indexOf(e);this.cameras.splice(t,1),this._dirtyComposition=!0}}clearCameras(){this.cameras.length=0,this.camerasSet.clear(),this._dirtyComposition=!0}_calculateSortDistances(e,t,s){let i=e.length,{x:r,y:a,z:o}=t,{x:l,y:c,z:h}=s;for(let f=0;f<i;f++){let d=e[f],u;if(d.calculateSortDistance)u=d.calculateSortDistance(d,t,s);else{let p=d.aabb.center;u=(p.x-r)*l+(p.y-a)*c+(p.z-o)*h}let m=d._drawBucket*1e9;d._sortKeyDynamic=m+u}}getCulledInstances(e){let t=this._visibleInstances.get(e);return t||(t=new rm,this._visibleInstances.set(e,t)),t}sortVisible(e,t,s){let i=t?this.transparentSortMode:this.opaqueSortMode;if(i===Da)return;let r=this.getCulledInstances(e),a=t?r.transparent:r.opaque,o=e.node;if(i===h_){let l=o.getPosition(),c=o.forward;this.customCalculateSortValues&&this.customCalculateSortValues(a,a.length,l,c),this.customSortCallback&&a.sort(this.customSortCallback)}else{if(i===Cc||i===c_){let l=o.getPosition(),c=o.forward;this._calculateSortDistances(a,l,c)}i===vc?s.sortMaterialMesh(a):a.sort(SP[i])}}};var Na=class{cameraComponent;layer;transparent;renderTarget;lightClusters=null;clearColor=!1;clearDepth=!1;clearStencil=!1;constructor(e,t,s,i){this.cameraComponent=e,this.layer=t,this.transparent=s,this.renderTarget=i}setupClears(e,t){this.clearColor=e?.clearColorBuffer||t.clearColorBuffer,this.clearDepth=e?.clearDepthBuffer||t.clearDepthBuffer,this.clearStencil=e?.clearStencilBuffer||t.clearStencilBuffer}};var Xi=class extends et{_layerComposition=null;cameraComponent;firstCameraUse=!1;lastCameraUse=!1;scene;renderer;layerRenderSteps=[];gammaCorrection;toneMapping;sceneTextures;sceneTexturesCamera=null;clearSceneTextures=!1;noDepthClear=!1;constructor(e,t,s){super(e),this.scene=t,this.renderer=t.renderer,this.cameraComponent=s}set layerComposition(e){this._layerComposition=e}get layerComposition(){return this._layerComposition??this.scene.layers}get rendersAnything(){return this.layerRenderSteps.length>0}addLayerRenderStep(e){this.layerRenderSteps.push(e)}addLayer(e,t,s=!0){let{cameraComponent:i}=this,r=new Na(i,e,t,this.renderTarget);if(s){let a=this.layerRenderSteps.length===0;r.setupClears(a?i:void 0,e)}this.addLayerRenderStep(r)}updateDirectionalShadows(){let{renderer:e}=this,t=this.cameraComponent.camera,s=e.culler.cameraDirShadowLights.get(t);if(s)for(let i=0;i<s.length;i++){let r=s[i],a=r._shadowBounds?null:t;if(e.culler.dirLightShadows.get(r)!==a){e.culler.dirLightShadows.set(r,a);let o=e._shadowRendererDirectional?.getLightRenderPass(r,a);o&&this.internalBeforePasses.push(o)}}}updateCameraUse(){let e=this.renderer.cameraLastPasses,t=this.cameraComponent.camera,s=e.get(t);s!==this&&(s&&(s.lastCameraUse=!1),this.firstCameraUse=!s,this.lastCameraUse=!0,e.set(t,this))}updateCameraBeforePasses(){if(this.firstCameraUse){let{beforePasses:e}=this.cameraComponent.camera;for(let t=0;t<e.length;t++)this.internalBeforePasses.push(e[t])}}updateClears(){let e=this.layerRenderSteps[0];if(e){let t=this.cameraComponent.camera,s=t.fullSizeClearRect,i=s&&e.clearColor;if(this.sceneTextures?.length)this.setClearColor(i?t.clearColor:void 0,0);else{let r=this.colorArrayOps.length;for(let a=0;a<r;a++)this.setClearColor(i?t.getClearColor(a):void 0,a)}this.setClearDepth(s&&e.clearDepth&&!this.noDepthClear?t.clearDepth:void 0),this.setClearStencil(s&&e.clearStencil?t.clearStencil:void 0)}}frameUpdate(){super.frameUpdate(),this.internalBeforePasses.length=0,this.updateCameraUse(),this.updateDirectionalShadows(),this.updateCameraBeforePasses(),this.updateClears();let{renderer:e,scene:t,layerComposition:s,layerRenderSteps:i}=this,r=this.cameraComponent.camera,a=t.clusteredLightingEnabled;for(let o=0;o<i.length;o++){let l=i[o];a&&e.worldClustersAllocator.request(l),s.isEnabled(l.layer,l.transparent)&&e.culler.requestMeshInstanceCull(r,l.layer)}}_publishedSceneDepth(){let e=this.cameraComponent.camera.sceneDepthMapHandle,{texture:t}=e;return!t||e.renderVersion!==this.device.renderVersion||this._isAttachment(t)?null:t}_isAttachment(e){let t=this.renderTarget;if(t){if(t.depthBuffer===e)return!0;for(let s=0;s<t.colorBufferCount;s++)if(t.getColorBuffer(s)===e)return!0}return!1}before(){if(this.clearSceneTextures){let{device:e}=this;this.sceneTextures.forEach(t=>{t===Ds?qe.setUniform(e,this._publishedSceneDepth()):e.scope.resolve(Iu[t]).setValue(null)})}this.firstCameraUse&&this.scene.fire(p_,this.cameraComponent),this.reverseZ=this.cameraComponent.camera.reverseZActive}execute(){let{layerComposition:e,layerRenderSteps:t}=this;for(let s=0;s<t.length;s++){let i=t[s],r=i.layer;e.isEnabled(r,i.transparent)&&this.renderLayerRenderStep(i,s===0)}}precompile(){let{device:e,layerComposition:t,layerRenderSteps:s}=this;e.startPrecompilePass(this.renderTarget);for(let i=0;i<s.length;i++){let r=s[i];t.isEnabled(r.layer,r.transparent)&&this.renderLayerRenderStep(r,i===0,!0)}e.endPrecompilePass(),this.publishSceneTextures()}publishSceneTextures(){let e=this.sceneTextures;if(this.sceneTexturesCamera&&e?.length){let{renderTarget:t}=this;for(let s=0;s<e.length;s++){let i=e[s],r=t.getColorBuffer(s+1);if(i===Ds)this.sceneTexturesCamera.publishSceneDepthMap(r,this.device.renderVersion,!0,!1,!0,t.flipY);else{let a=Iu[i];this.device.scope.resolve(a).setValue(r)}}}}after(){this.publishSceneTextures(),this.lastCameraUse&&this.scene.fire(__,this.cameraComponent)}renderLayerRenderStep(e,t,s=!1){let{renderer:i,scene:r}=this,a=i.device,{layer:o,transparent:l}=e,{cameraComponent:c}=this,h=N();if(c){let f=c.gammaCorrection,d=c.toneMapping,u=c.shaderParams.sceneTextures;this.sceneTextures!==void 0&&(c.shaderParams.sceneTextures=this.sceneTextures),this.gammaCorrection!==void 0&&(c.gammaCorrection=this.gammaCorrection),this.toneMapping!==void 0&&(c.toneMapping=this.toneMapping),s||r.fire(g_,c,o,l);let m={lightClusters:e.lightClusters},p=c.camera.shaderPassInfo?.index??Ui;(!t||!c.camera.fullSizeClearRect)&&(m.clearColor=e.clearColor,m.clearDepth=e.clearDepth,m.clearStencil=e.clearStencil);let _=e.renderTarget??a.backBuffer;i.renderForwardLayer(c.camera,_,o,l,p,m),a.setDrawStates(),a.setAlphaToCoverage(!1),s||r.fire(S_,c,o,l),this.gammaCorrection!==void 0&&(c.gammaCorrection=f),this.toneMapping!==void 0&&(c.toneMapping=d),this.sceneTextures!==void 0&&(c.shaderParams.sceneTextures=u)}o._renderTime+=N()-h}};var Jc=class extends Fe{constructor(e,t,s){super(e),this.renderer=t,this.renderAction=s}execute(){this.renderAction.camera.onPostprocessing()}};var am=new se,ng=[];function lg(n,e){if(n.hasAttachmentOverrides)return n;let t=ng[e]??(ng[e]=new Map),s=n.key,i=t.get(s);if(!i){am.copy(n),am.setColorWrite(!1,!1,!1,!1),i=n.clone();for(let r=1;r<e;r++)i.setAttachment(r,am);t.set(s,i)}return i}var TP=new zi,Yi=new D,Ba={drawCalls:[],shaderInstances:[],isNewMaterial:[],clear:function(){this.drawCalls.length=0,this.shaderInstances.length=0,this.isNewMaterial.length=0}};function EP(n){let e=[];for(let t=0;t<n;++t){let s=Math.sqrt(t+.5)/Math.sqrt(n);e.push(s)}return e}function xP(n){let e=[];for(let t=0;t<n;t++){let s=t/n,i=Math.sqrt(s*s);e.push(i)}return e}var Ua=class n extends Qc{debugDrawLimit=null;debugDrawLimitSupported=!1;constructor(e,t){super(e,t);let s=this.device;this._forwardDrawCalls=0,this._materialSwitches=0,this._depthMapTime=0,this._forwardTime=0,this._sortTime=0;let i=s.scope;this.fogColorId=i.resolve("fog_color"),this.fogStartId=i.resolve("fog_start"),this.fogEndId=i.resolve("fog_end"),this.fogDensityId=i.resolve("fog_density"),this.ambientId=i.resolve("light_globalAmbient"),this.skyboxIntensityId=i.resolve("skyboxIntensity"),this.cubeMapRotationMatrixId=i.resolve("cubeMapRotationMatrix"),this.sceneEnvAtlasId=i.resolve("scene_envAtlas"),this.sceneSkyboxId=i.resolve("scene_skybox"),this.pcssDiskSamplesId=i.resolve("pcssDiskSamples[0]"),this.pcssSphereSamplesId=i.resolve("pcssSphereSamples[0]"),this.screenSizeId=i.resolve("screen_size"),this.screenSizeLegacyId=i.resolve("uScreenSize"),this._screenSize=new Float32Array(4),this.meshInstanceIdId=i.resolve("meshInstanceId"),this.fogColor=new Float32Array(3),this.ambientColor=new Float32Array(3),this.pcssDiskSamples=EP(16),this.pcssSphereSamples=xP(16)}static skipRenderCamera=null;static _skipRenderCounter=0;static skipRenderAfter=0;dispatchGlobalLights(e){let t=this.ambientColor;if(Yi.linear(e.ambientLight),t[0]=Yi.r,t[1]=Yi.g,t[2]=Yi.b,e.physicalUnits)for(let s=0;s<3;s++)t[s]*=e.ambientLuminance;this.ambientId.setValue(t),this.skyboxIntensityId.setValue(e.physicalUnits?e.skyboxLuminance:e.skyboxIntensity),this.cubeMapRotationMatrixId.setValue(e._skyboxRotationMat3.data),this.sceneEnvAtlasId.setValue(e.envAtlas),this.sceneSkyboxId.setValue(e.skybox)}dispatchLights(e,t){let s=e.slots;for(let i=0;i<s.length;i++)this.getLightSlotUniforms(i).dispatch(s[i],t)}renderForwardPrepareMaterials(e,t,s,i,r,a,o){let l=e.fogParams??this.scene.fog,c=e.shaderParams;c.fog=l.type,c.srgbRenderTarget=t?.isColorBufferSrgb(0)??!1,c.reverseZ=e.reverseZActive;let h=(_,g,T)=>{Ba.drawCalls.push(_),Ba.shaderInstances.push(g),Ba.isNewMaterial.push(T)};Ba.clear();let f=this.device,d=this.scene,u=null,m,p=s.length;for(let _=0;_<p;_++){let g=s[_];if((g.shaderPassMask&1<<a)===0)continue;if(e===n.skipRenderCamera){if(n._skipRenderCounter>=n.skipRenderAfter)continue;n._skipRenderCounter++}let T=g.instancingData;if(T&&T.count<=0&&!g.getDrawCommands(e))continue;g.ensureMaterial(f);let E=g.material,x=g._shaderDefs;E&&E===u&&x!==m&&(u=null),E!==u&&(this._materialSwitches++,E._scene=d,E.prepareForRender(f,d));let v=g.getShaderInstance(a,i,d,c,o);h(g,v,E!==u),u=E,m=x}return Ba}renderForwardInternal(e,t,s,i,r){let a=t.drawCalls.length;if(a===0)return;let o=this.device,l=r?-1:1,h=e.shaderParams.sceneTextures.length>0?o.renderTarget?.colorBufferCount??1:1,f=e.xrActive&&e.xrViews.length?e.xrViews:null,d=o.xrCurrentViewIndex??-1,u=f&&d>=0?d:0,m=f&&d>=0?d+1:f?f.length:0;for(let p=0;p<a;p++){let _=t.drawCalls[p],g=t.isNewMaterial[p],T=t.shaderInstances[p],E=_.material;if(T.shader.failed)continue;if(g){o.setShader(T.shader,!1),this.setupViewBindGroup(T.shader),E.setParameters(o),this.setupMaterialBindGroup(E),this.alphaTestId.setValue(E.alphaTest);let j=h>1&&!E.sceneTexturesWrite?lg(E.blendState,h):E.blendState;o.setBlendState(j),o.setDepthState(E.depthState),o.setAlphaToCoverage(E.alphaToCoverage)}this.setupCullModeAndFrontFace(e._cullFaces,l,_);let x=_.stencilFront??E.stencilFront,v=_.stencilBack??E.stencilBack;o.setStencilState(x,v),this.needsMaterialOverrideBindGroup(_,E)&&this.setupMaterialOverrideBindGroup(_),_.setParameters(o),this.meshInstanceIdId.setValue(_.id);let C=_.mesh;this.setVertexBuffers(o,C),this.setMorphing(o,_.morphInstance),this.setSkinning(o,_);let A=_.instancingData;A&&o.setVertexBuffer(A.vertexBuffer),this.setMeshInstanceMatrices(_,!0);let y=T.shader,P=y.usesMeshInstanceStorage?this.updateStorageSlot(_,y):0;this.setupMeshUniformBuffers(T);let B=_.renderStyle,U=C.indexBuffer[B];i?.(_,p);let K=_.getDrawCommands(e);if(f)for(let O=u;O<m;O++){let j=f[O];o.setViewport(j.viewport.x,j.viewport.y,j.viewport.z,j.viewport.w),this._viewOffsetScratch[0]=this._viewBindGroupOffsets[O],o.setBindGroup(It,this._viewBindGroups[O],this._viewOffsetScratch);let ve=O===u,le=O===m-1;o.draw(C.primitive[B],U,A?.count,K,ve,le,P),this._forwardDrawCalls++,_.instancingData&&this._instancedDrawCalls++}else o.draw(C.primitive[B],U,A?.count,K,!0,!0,P),this._forwardDrawCalls++,_.instancingData&&this._instancedDrawCalls++;p<a-1&&!t.isNewMaterial[p+1]&&this.restoreMaterialOverrides(_,E),_._scopeParameters.length>0&&_.restoreReplacedParameters(E)}}renderForward(e,t,s,i,r,a,o,l,c){let h=N(),f=this.renderForwardPrepareMaterials(e,t,s,i,o,r,c);this.renderForwardInternal(e,f,r,a,l),Ba.clear(),this._forwardTime+=N()-h}renderForwardLayer(e,t,s,i,r,a={}){let{scene:o}=this,l=o.clusteredLightingEnabled;this.setupViewport(e,t);let c,h;if(s){let x=N();s.sortVisible(e,i,this.meshInstanceSorter),this._sortTime+=N()-x;let v=s.getCulledInstances(e);c=i?v.transparent:v.opaque,o.immediate.onPreRenderLayer(s,c,i),s.requiresLightCube&&(this.lightCube.update(o.ambientLight,s._lights),this.constantLightCube.setValue(this.lightCube.colors)),h=s.getLightList(l)}else c=a.meshInstances,h=a.lightList??TP;l&&(a.lightClusters??this.worldClustersAllocator.empty).activate(),o._activeCamera=e;let f=e.fogParams??this.scene.fog;this.setFogConstants(f);let d=this.setCameraUniforms(e,t),u=a.clearColor??!1,m=a.clearDepth??!1,p=a.clearStencil??!1,_=u||m||p;if(c.length===0&&!_)return;this.dispatchLights(h,e);let g=a.viewUniformFormat??this.getViewUniformFormat(l,h);this.setupViewUniformBuffers(g,d),_&&this.clear(e,u,m,p);let T=!!(e._flipFaces^t?.flipY),E=this._forwardDrawCalls;this.renderForward(e,t,c,h,r,a.drawCallback??null,s,T,g),s&&(s._forwardDrawCalls+=this._forwardDrawCalls-E)}setFogConstants(e){Yi.linear(e.color);let t=this.fogColor;t[0]=Yi.r,t[1]=Yi.g,t[2]=Yi.b,this.fogColorId.setValue(t),this.fogStartId.setValue(e.start),this.fogEndId.setValue(e.end),this.fogDensityId.setValue(e.density)}setSceneConstants(){let e=this.scene;this.dispatchGlobalLights(e);let t=this.device;this._screenSize[0]=t.width,this._screenSize[1]=t.height,this._screenSize[2]=1/t.width,this._screenSize[3]=1/t.height,this.screenSizeId.setValue(this._screenSize),this.screenSizeLegacyId.setValue(this._screenSize),this.pcssDiskSamplesId.setValue(this.pcssDiskSamples),this.pcssSphereSamplesId.setValue(this.pcssSphereSamples)}buildFrameGraph(e,t){let s=this.scene;if(e.reset(),s.clusteredLightingEnabled){let{shadowsEnabled:l,cookiesEnabled:c}=s.lighting;this._renderPassUpdateClustered.update(l,c,this.lights,this.localLights),e.addPass(this._renderPassUpdateClustered)}else this._shadowRendererLocal?.buildNonClusteredRenderPasses(e,this.localLights);let i=0,r=!0,a=null,o=t._renderActions;for(let l=i;l<o.length;l++){let c=o[l],{layer:h,camera:f}=c,d=this._isMultiview(f);if(c.useCameraPasses)d&&e.beginMultiView(this.device),f.camera.framePasses.forEach(u=>{e.addPass(u)}),d&&e.endMultiView(),this.addCameraAfterPasses(e,f);else{let u=h.id===ke,m=u&&(f.renderSceneColorMap||f.renderSceneDepthMap);r&&(r=!1,i=l,a=c.renderTarget);let p=o[l+1],g=(p?!p.useCameraPasses&&p.layer.id===ke:!1)&&(f.renderSceneColorMap||f.renderSceneDepthMap),T=p?p.firstCameraUse&&this.culler.cameraDirShadowLights.has(p.camera.camera):!1;if(!p||p.renderTarget!==a||p.camera!==f||T||g||m){let E=u&&i===l;if(d&&(f.renderSceneColorMap||f.renderSceneDepthMap||c.triggerPostprocess&&f?.onPostprocessing),d&&e.beginMultiView(this.device),E||this.addMainRenderPass(e,t,a,i,l),u){if(f.renderSceneColorMap){let x=f.camera.renderPassColorGrab;x.source=f.renderTarget,e.addPass(x)}f.renderSceneDepthMap&&e.addPass(f.camera.renderPassDepthGrab)}if(c.triggerPostprocess&&f?.onPostprocessing){let x=new Jc(this.device,this,c);e.addPass(x)}d&&e.endMultiView(),c.lastCameraUse&&this.addCameraAfterPasses(e,f),r=!0}}}}addCameraAfterPasses(e,t){let{afterPasses:s}=t.camera;for(let i=0;i<s.length;i++)e.addPass(s[i])}_isMultiview(e){let t=e.camera;return this.device.isWebGPU&&!!t?.xrActive&&t.xrViews.length>=2}addMainRenderPass(e,t,s,i,r){let a=t._renderActions,o=new Xi(this.device,this.scene,a[i].camera);o.layerComposition=t,o.init(s);for(let l=i;l<=r;l++)o.addLayerRenderStep(this._layerRenderStepFromRenderAction(a[l]));e.addPass(o)}_layerRenderStepFromRenderAction(e){let t=new Na(e.camera,e.layer,e.transparent,e.renderTarget);return t.clearColor=e.clearColor,t.clearDepth=e.clearDepth,t.clearStencil=e.clearStencil,t}update(e){this.frameUpdate(),this.shadowRenderer?.frameUpdate(),this.scene._updateSkyMesh(),this.updateLayerComposition(e),this.collectLights(e),this.beginFrame(e),this.setSceneConstants(),this.gsplatDirector?.update(e),this.culler.updateLightVisibility(e)}cull(e,t=!1){this.culler.cullComposition(e),this.gsplatDirector?.updateShadows(),this.gpuUpdate(this.culler.processingMeshInstances),t||this.culler.consumeOneShotShadows()}};var vP=(n,e)=>n.priority-e.priority,Zo=n=>n.sort(vP);var eh=class{camera=null;constructor(){this.layer=null,this.transparent=!1,this.renderTarget=null,this.clearColor=!1,this.clearDepth=!1,this.clearStencil=!1,this.triggerPostprocess=!1,this.firstCameraUse=!1,this.lastCameraUse=!1,this.useCameraPasses=!1}setupClears(e,t){this.clearColor=e?.clearColorBuffer||t.clearColorBuffer,this.clearDepth=e?.clearDepthBuffer||t.clearDepthBuffer,this.clearStencil=e?.clearStencilBuffer||t.clearStencilBuffer}};var Qo=class extends ne{layerList=[];layerIdMap=new Map;layerNameMap=new Map;layerOpaqueIndexMap=new Map;layerTransparentIndexMap=new Map;subLayerList=[];subLayerEnabled=[];cameras=[];camerasSet=new Set;_renderActions=[];_dirty=!1;constructor(e="Untitled"){super(),this.name=e,this._opaqueOrder={},this._transparentOrder={}}markDirty(){this._dirty=!0}_update(){let e=this.layerList.length;if(!this._dirty){for(let t=0;t<e;t++)if(this.layerList[t]._dirtyComposition){this._dirty=!0;break}}if(this._dirty){this._dirty=!1,this.cameras.length=0,this.camerasSet.clear();for(let i=0;i<e;i++){let r=this.layerList[i];r._dirtyComposition=!1;for(let a=0;a<r.cameras.length;a++){let o=r.cameras[a];this.camerasSet.has(o.camera)||(this.camerasSet.add(o.camera),this.cameras.push(o))}}this.cameras.length>1&&Zo(this.cameras);let t=[],s=0;this._renderActions.length=0;for(let i=0;i<this.cameras.length;i++){let r=this.cameras[i];if(t.length=0,r.camera.framePasses.length>0){this.addDummyRenderAction(s,r),s++;continue}let a=!0,o=s,l=null,c=!1;for(let h=0;h<e;h++){let f=this.layerList[h];if(f.enabled&&this.subLayerEnabled[h]&&f.cameras.length>0&&r.layers.indexOf(f.id)>=0){t.push(f),!c&&f.id===r.disablePostEffectsLayer&&(c=!0,l&&(l.triggerPostprocess=!0));let u=this.subLayerList[h];l=this.addRenderAction(s,f,u,r,a,c),s++,a=!1}}o<s&&(l.lastCameraUse=!0),!c&&l&&(l.triggerPostprocess=!0),r.renderTarget&&r.postEffectsEnabled&&this.propagateRenderTarget(o-1,r)}this._logRenderActions()}}getNextRenderAction(e){let t=new eh;return this._renderActions.push(t),t}addDummyRenderAction(e,t){let s=this.getNextRenderAction(e);s.camera=t,s.useCameraPasses=!0}addRenderAction(e,t,s,i,r,a){let o=t.id!==ke?i.renderTarget:null,l=!1,c=this._renderActions;for(let u=e-1;u>=0;u--)if(c[u].camera===i&&c[u].renderTarget===o){l=!0;break}a&&i.postEffectsEnabled&&(o=null);let h=this.getNextRenderAction(e);h.triggerPostprocess=!1,h.layer=t,h.transparent=s,h.camera=i,h.renderTarget=o,h.firstCameraUse=r,h.lastCameraUse=!1;let f=r||!l,d=t.clearColorBuffer||t.clearDepthBuffer||t.clearStencilBuffer;return(f||d)&&h.setupClears(f?i:void 0,t),h}propagateRenderTarget(e,t){for(let s=e;s>=0;s--){let i=this._renderActions[s],r=i.layer;if(i.renderTarget&&r.id!==ke)break;if(r.id===ke)continue;if(i.useCameraPasses)break;let a=i?.camera.camera;if(a&&(!t.camera.rect.equals(a.rect)||!t.camera.scissorRect.equals(a.scissorRect)))break;i.renderTarget=t.renderTarget}}_logRenderActions(){}_isLayerAdded(e){return this.layerIdMap.get(e.id)===e}_isSublayerAdded(e,t){return(t?this.layerTransparentIndexMap:this.layerOpaqueIndexMap).get(e)!==void 0}push(e){this._isLayerAdded(e)||(this.layerList.push(e),this.layerList.push(e),this._opaqueOrder[e.id]=this.subLayerList.push(!1)-1,this._transparentOrder[e.id]=this.subLayerList.push(!0)-1,this.subLayerEnabled.push(!0),this.subLayerEnabled.push(!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e))}insert(e,t){if(this._isLayerAdded(e))return;this.layerList.splice(t,0,e,e),this.subLayerList.splice(t,0,!1,!0);let s=this.layerList.length;this._updateOpaqueOrder(t,s-1),this._updateTransparentOrder(t,s-1),this.subLayerEnabled.splice(t,0,!0,!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e)}remove(e){let t=this.layerList.indexOf(e);for(delete this._opaqueOrder[t],delete this._transparentOrder[t];t>=0;)this.layerList.splice(t,1),this.subLayerList.splice(t,1),this.subLayerEnabled.splice(t,1),t=this.layerList.indexOf(e),this._dirty=!0,this.fire("remove",e);let s=this.layerList.length;this._updateOpaqueOrder(0,s-1),this._updateTransparentOrder(0,s-1),this._updateLayerMaps()}pushOpaque(e){this._isSublayerAdded(e,!1)||(this.layerList.push(e),this._opaqueOrder[e.id]=this.subLayerList.push(!1)-1,this.subLayerEnabled.push(!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e))}insertOpaque(e,t){if(this._isSublayerAdded(e,!1))return;this.layerList.splice(t,0,e),this.subLayerList.splice(t,0,!1);let s=this.subLayerList.length;this._updateOpaqueOrder(t,s-1),this.subLayerEnabled.splice(t,0,!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e)}removeOpaque(e){for(let t=0,s=this.layerList.length;t<s;t++)if(this.layerList[t]===e&&!this.subLayerList[t]){this.layerList.splice(t,1),this.subLayerList.splice(t,1),s--,this._updateOpaqueOrder(t,s-1),this.subLayerEnabled.splice(t,1),this._dirty=!0,this.layerList.indexOf(e)<0&&this.fire("remove",e);break}this._updateLayerMaps()}pushTransparent(e){this._isSublayerAdded(e,!0)||(this.layerList.push(e),this._transparentOrder[e.id]=this.subLayerList.push(!0)-1,this.subLayerEnabled.push(!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e))}insertTransparent(e,t){if(this._isSublayerAdded(e,!0))return;this.layerList.splice(t,0,e),this.subLayerList.splice(t,0,!0);let s=this.subLayerList.length;this._updateTransparentOrder(t,s-1),this.subLayerEnabled.splice(t,0,!0),this._updateLayerMaps(),this._dirty=!0,this.fire("add",e)}removeTransparent(e){for(let t=0,s=this.layerList.length;t<s;t++)if(this.layerList[t]===e&&this.subLayerList[t]){this.layerList.splice(t,1),this.subLayerList.splice(t,1),s--,this._updateTransparentOrder(t,s-1),this.subLayerEnabled.splice(t,1),this._dirty=!0,this.layerList.indexOf(e)<0&&this.fire("remove",e);break}this._updateLayerMaps()}getOpaqueIndex(e){return this.layerOpaqueIndexMap.get(e)??-1}getTransparentIndex(e){return this.layerTransparentIndexMap.get(e)??-1}isEnabled(e,t){if(e.enabled){let s=t?this.getTransparentIndex(e):this.getOpaqueIndex(e);if(s>=0)return this.subLayerEnabled[s]}return!1}isSubLayerRenderedByCamera(e,t){let s=this.layerList[e];return s.enabled&&this.subLayerEnabled[e]&&s.camerasSet.has(t)}_updateLayerMaps(){this.layerIdMap.clear(),this.layerNameMap.clear(),this.layerOpaqueIndexMap.clear(),this.layerTransparentIndexMap.clear();for(let e=0;e<this.layerList.length;e++){let t=this.layerList[e];this.layerIdMap.set(t.id,t),this.layerNameMap.set(t.name,t),(this.subLayerList[e]?this.layerTransparentIndexMap:this.layerOpaqueIndexMap).set(t,e)}}getLayerById(e){return this.layerIdMap.get(e)??null}getLayerByName(e){return this.layerNameMap.get(e)??null}_updateOpaqueOrder(e,t){for(let s=e;s<=t;s++)this.subLayerList[s]===!1&&(this._opaqueOrder[this.layerList[s].id]=s)}_updateTransparentOrder(e,t){for(let s=e;s<=t;s++)this.subLayerList[s]===!0&&(this._transparentOrder[this.layerList[s].id]=s)}_sortLayersDescending(e,t,s){let i=-1,r=-1;for(let a=0,o=e.length;a<o;a++){let l=e[a];s.hasOwnProperty(l)&&(i=Math.max(i,s[l]))}for(let a=0,o=t.length;a<o;a++){let l=t[a];s.hasOwnProperty(l)&&(r=Math.max(r,s[l]))}return i===-1&&r!==-1?1:r===-1&&i!==-1?-1:r-i}sortTransparentLayers(e,t){return this._sortLayersDescending(e,t,this._transparentOrder)}sortOpaqueLayers(e,t){return this._sortLayersDescending(e,t,this._opaqueOrder)}};var th=new S,hi={bias:0,normalBias:0},Jo=new D,om={r:0,g:1,b:2,a:3},cg={directional:H,omni:ie,point:ie,spot:re},CP=[[new F(0,0,1,1)],[new F(0,0,.5,.5),new F(0,.5,.5,.5)],[new F(0,0,.5,.5),new F(0,.5,.5,.5),new F(.5,0,.5,.5)],[new F(0,0,.5,.5),new F(0,.5,.5,.5),new F(.5,0,.5,.5),new F(.5,.5,.5,.5)]],AP={rrr:1,ggg:2,bbb:4,aaa:8,rgb:7},RP=0,nm=class{constructor(e,t,s){this.light=s,this.camera=e,this.shadowCamera=Bt.createShadowCamera(s.device,s._shadowType,s._type,t),this.shadowMatrix=new M,this.shadowViewport=new F(0,0,1,1),this.shadowScissor=new F(0,0,1,1),this.projectionCompensation=0,this.face=t,this.shadowCullRequested=!1,this.shadowCascadeMask=0,this.shadowCascadeDistances=null,this.shadowCasterAabb=null,this.shadowCasterAabbValid=!1,this.visibleCasters=[]}get shadowBuffer(){let e=this.shadowCamera.renderTarget;return e?this.light._isPcf?e.depthBuffer:e.colorBuffer:null}},sh=class n{layers=new Set;clusteredLighting;shadowDepthState=ze.DEFAULT.clone();volumetricScattering=1;clusteredFlags=0;clusteredData=new Uint32Array(3);clusteredData16=new Uint16Array(this.clusteredData.buffer);_evtDeviceRestored=null;constructor(e,t){this.device=e,this.clusteredLighting=t,this.id=RP++,this._evtDeviceRestored=e.on("devicerestored",this.onDeviceRestored,this),this._type=H,this._color=new D(.8,.8,.8),this._intensity=1,this._affectSpecularity=!0,this._luminance=0,this._castShadows=!1,this._enabled=!1,this._mask=Se,this.isStatic=!1,this.key=0,this.bakeDir=!0,this.bakeNumSamples=1,this.bakeArea=0,this.attenuationStart=10,this.attenuationEnd=10,this._falloffMode=Co,this._shadowType=ct,this._vsmBlurSize=11,this.vsmBlurMode=mc,this.vsmBias=.01*.25,this._cookie=null,this.cookieIntensity=1,this._cookieFalloff=!0,this._cookieChannel="rgb",this._cookieTransform=null,this._cookieTransformUniform=new Float32Array(4),this._cookieOffset=null,this._cookieOffsetUniform=new Float32Array(2),this._cookieTransformSet=!1,this._cookieOffsetSet=!1,this._innerConeAngle=40,this._outerConeAngle=45,this.cascades=null,this._shadowMatrixPalette=null,this._shadowCascadeDistances=null,this.numCascades=1,this._cascadeBlend=0,this.cascadeDistribution=.5,this._shadowBounds=null,this._shape=St,this._colorLinear=new Float32Array(3),this._updateLinearColor(),this._position=new S(0,0,0),this._direction=new S(0,0,0),this._innerConeAngleCos=Math.cos(this._innerConeAngle*R.DEG_TO_RAD),this._updateOuterAngle(this._outerConeAngle),this._usePhysicalUnits=void 0,this._shadowMap=null,this._shadowCascadesInvalidated=!1,this._shadowRenderParams=[],this._shadowCameraParams=[],this._shadowCascadeParams=null,this.shadowDistance=40,this._shadowResolution=1024,this._shadowBias=-5e-4,this._shadowIntensity=1,this._normalOffsetBias=0,this.shadowUpdateMode=Ec,this.shadowUpdateOverrides=null,this._isVsm=!1,this._isPcf=!0,this._isPcss=!1,this._softShadowParams=new Float32Array(4),this.shadowSamples=16,this.shadowBlockerSamples=16,this.penumbraSize=1,this.penumbraFalloff=1,this._cookieMatrix=null,this._atlasViewport=null,this.atlasViewportAllocated=!1,this.atlasVersion=0,this.atlasSlotIndex=0,this.atlasSlotUpdated=!1,this.cookieRenderVersion=-1,this._node=null,this._renderData=[],this.visibleThisFrame=!1,this.maxScreenSize=0,this._updateShadowBias()}destroy(){this._evtDeviceRestored?.off(),this._evtDeviceRestored=null,this._destroyShadowMap(),this.releaseRenderData(),this._renderData=null}onDeviceRestored(){this.shadowUpdateMode===Ze&&(this.shadowUpdateMode=ht)}releaseRenderData(){this._renderData&&(this._renderData.length=0)}addLayer(e){this.layers.add(e)}removeLayer(e){this.layers.delete(e)}set shadowSamples(e){this._softShadowParams[0]=e}get shadowSamples(){return this._softShadowParams[0]}set shadowBlockerSamples(e){this._softShadowParams[1]=e}get shadowBlockerSamples(){return this._softShadowParams[1]}set shadowBias(e){this._shadowBias!==e&&(this._shadowBias=e,this._updateShadowBias())}get shadowBias(){return this._shadowBias}set numCascades(e){(!this.cascades||this.numCascades!==e)&&(this.cascades=CP[e-1],this._shadowMatrixPalette=new Float32Array(64),this._shadowCascadeDistances=new Float32Array(4),this._destroyShadowMap(),this.updateKey())}get numCascades(){return this.cascades.length}set cascadeBlend(e){this._cascadeBlend!==e&&(this._cascadeBlend=e,this.updateKey())}get cascadeBlend(){return this._cascadeBlend}set shadowBounds(e){e?this._shadowBounds?(e===this._shadowBounds||!this._shadowBounds.equals(e))&&(this._shadowBounds.copy(e),this._shadowCascadesInvalidated=!0,this.shadowUpdateMode===Ze&&(this.shadowUpdateMode=ht)):(this._shadowBounds=e.clone(),this._destroyShadowMap(),this.updateKey()):this._shadowBounds&&(this._shadowBounds=null,this._destroyShadowMap(),this.updateKey())}get shadowBounds(){return this._shadowBounds}get shadowCascadeCount(){return this._shadowBounds?1:this.numCascades}get usesCascadeBlend(){return this._cascadeBlend>0&&!this._shadowBounds}set shadowMap(e){this._shadowMap!==e&&(this._destroyShadowMap(),this._shadowMap=e)}get shadowMap(){return this._shadowMap}set mask(e){let t=Se|Ve|We;e&=t,this._mask!==e&&(this._mask=e,this.updateKey(),this.updateClusteredFlags())}get mask(){return this._mask}get numShadowFaces(){let e=this._type;return e===H?this.shadowCascadeCount:e===ie?6:1}set type(e){if(this._type===e)return;this._type=e,this._destroyShadowMap(),this._updateShadowBias(),this.updateKey(),this.updateClusteredFlags();let t=this._shadowType;this._shadowType=null,this.shadowUpdateOverrides=null,this.shadowType=t}get type(){return this._type}set shape(e){if(this._shape===e)return;this._shape=e,this._destroyShadowMap(),this.updateKey(),this.updateClusteredFlags();let t=this._shadowType;this._shadowType=null,this.shadowType=t}get shape(){return this._shape}set usePhysicalUnits(e){this._usePhysicalUnits!==e&&(this._usePhysicalUnits=e,this._updateLinearColor())}get usePhysicalUnits(){return this._usePhysicalUnits}set shadowType(e){if(this._shadowType===e)return;let t=Ke.get(e);t||(e=ct);let s=this.device;e===ei&&(!s.textureFloatRenderable||!s.textureFloatFilterable)&&(e=ct),this._type===ie&&e!==Ao&&e!==ct&&e!==du&&e!==uu&&e!==ei&&(e=ct),e===vr&&(!s.textureFloatRenderable||!s.textureFloatFilterable)&&(e=xa),e===xa&&!s.textureHalfFloatRenderable&&(e=ct),t=Ke.get(e),this._isVsm=t?.vsm??!1,this._isPcf=t?.pcf??!1,this._isPcss=t?.pcss??!1,this._shadowType=e,this._updateShadowBias(),this._destroyShadowMap(),this.updateKey()}get shadowType(){return this._shadowType}set enabled(e){this._enabled!==e&&(this._enabled=e,this.layersDirty())}get enabled(){return this._enabled}set castShadows(e){this._castShadows!==e&&(this._castShadows=e,this._destroyShadowMap(),this.layersDirty(),this.updateKey())}get castShadows(){return this._castShadows&&this._mask!==We&&this._mask!==0}set shadowIntensity(e){this._shadowIntensity!==e&&(this._shadowIntensity=e,this.updateKey())}get shadowIntensity(){return this._shadowIntensity}get bakeShadows(){return this._castShadows&&this._mask===We}set shadowResolution(e){this._shadowResolution!==e&&(this._type===ie?e=Math.min(e,this.device.maxCubeMapSize):e=Math.min(e,this.device.maxTextureSize),this._shadowResolution=e,this._destroyShadowMap())}get shadowResolution(){return this._shadowResolution}set vsmBlurSize(e){this._vsmBlurSize!==e&&(e%2===0&&e++,this._vsmBlurSize=e)}get vsmBlurSize(){return this._vsmBlurSize}set normalOffsetBias(e){if(this._normalOffsetBias!==e){let t=!this._normalOffsetBias&&e||this._normalOffsetBias&&!e;this._normalOffsetBias=e,t&&this.updateKey()}}get normalOffsetBias(){return this._normalOffsetBias}set falloffMode(e){this._falloffMode!==e&&(this._falloffMode=e,this.updateKey(),this.updateClusteredFlags())}get falloffMode(){return this._falloffMode}set innerConeAngle(e){this._innerConeAngle!==e&&(this._innerConeAngle=e,this._innerConeAngleCos=Math.cos(e*R.DEG_TO_RAD),this.updateClusterData(!1,!0),this._usePhysicalUnits&&this._updateLinearColor())}get innerConeAngle(){return this._innerConeAngle}set outerConeAngle(e){this._outerConeAngle!==e&&(this._outerConeAngle=e,this._updateOuterAngle(e),this._usePhysicalUnits&&this._updateLinearColor())}get outerConeAngle(){return this._outerConeAngle}set penumbraSize(e){this._penumbraSize=e,this._softShadowParams[2]=e}get penumbraSize(){return this._penumbraSize}set penumbraFalloff(e){this._softShadowParams[3]=e}get penumbraFalloff(){return this._softShadowParams[3]}_updateOuterAngle(e){let t=e*R.DEG_TO_RAD;this._outerConeAngleCos=Math.cos(t),this._outerConeAngleSin=Math.sin(t),this.updateClusterData(!1,!0)}set intensity(e){this._intensity!==e&&(this._intensity=e,this._updateLinearColor())}get intensity(){return this._intensity}set affectSpecularity(e){this._type===H&&(this._affectSpecularity=e,this.updateKey())}get affectSpecularity(){return this._affectSpecularity}set luminance(e){this._luminance!==e&&(this._luminance=e,this._updateLinearColor())}get luminance(){return this._luminance}get cookieMatrix(){return this._cookieMatrix||(this._cookieMatrix=new M),this._cookieMatrix}get atlasViewport(){return this._atlasViewport||(this._atlasViewport=new F(0,0,1,1)),this._atlasViewport}set cookie(e){this._cookie!==e&&(this._cookie=e,this.updateKey())}get cookie(){return this._cookie}set cookieFalloff(e){this._cookieFalloff!==e&&(this._cookieFalloff=e,this.updateKey())}get cookieFalloff(){return this._cookieFalloff}set cookieChannel(e){if(this._cookieChannel!==e){if(e.length<3){let t=e.charAt(e.length-1),s=3-e.length;for(let i=0;i<s;i++)e+=t}this._cookieChannel=e,this.updateKey(),this.updateClusteredFlags()}}get cookieChannel(){return this._cookieChannel}set cookieTransform(e){this._cookieTransform!==e&&(this._cookieTransform=e,this._cookieTransformSet=!!e,e&&!this._cookieOffset&&(this.cookieOffset=new J,this._cookieOffsetSet=!1),this.updateKey())}get cookieTransform(){return this._cookieTransform}set cookieOffset(e){if(this._cookieOffset===e)return;!!(this._cookieTransformSet||e)&&!e&&this._cookieOffset?this._cookieOffset.set(0,0):this._cookieOffset=e,this._cookieOffsetSet=!!e,e&&!this._cookieTransform&&(this.cookieTransform=new F(1,1,0,0),this._cookieTransformSet=!1),this.updateKey()}get cookieOffset(){return this._cookieOffset}beginFrame(){this.visibleThisFrame=this._type===H&&this._enabled,this.maxScreenSize=0,this.atlasViewportAllocated=!1,this.atlasSlotUpdated=!1}_destroyShadowMap(){if(this.releaseRenderData(),this._shadowMap&&(this._type===H&&(this._shadowCascadesInvalidated=!0),this._shadowMap.cached||this._shadowMap.destroy(),this._shadowMap=null),this.shadowUpdateMode===Ze&&(this.shadowUpdateMode=ht),this.shadowUpdateOverrides)for(let e=0;e<this.shadowUpdateOverrides.length;e++)this.shadowUpdateOverrides[e]===Ze&&(this.shadowUpdateOverrides[e]=ht)}getRenderData(e,t){for(let i=0;i<this._renderData.length;i++){let r=this._renderData[i];if(r.camera===e&&r.face===t)return r}let s=new nm(e,t,this);return this._renderData.push(s),s}clone(){let e=new n(this.device,this.clusteredLighting);return e.type=this._type,e.setColor(this._color),e.intensity=this._intensity,e.affectSpecularity=this._affectSpecularity,e.luminance=this._luminance,e.castShadows=this.castShadows,e._enabled=this._enabled,e.attenuationStart=this.attenuationStart,e.attenuationEnd=this.attenuationEnd,e.falloffMode=this._falloffMode,e.shadowType=this._shadowType,e.vsmBlurSize=this._vsmBlurSize,e.vsmBlurMode=this.vsmBlurMode,e.vsmBias=this.vsmBias,e.shadowUpdateMode=this.shadowUpdateMode,e.mask=this.mask,this.shadowUpdateOverrides&&(e.shadowUpdateOverrides=this.shadowUpdateOverrides.slice()),e.innerConeAngle=this._innerConeAngle,e.outerConeAngle=this._outerConeAngle,e.numCascades=this.numCascades,e.cascadeDistribution=this.cascadeDistribution,e.cascadeBlend=this._cascadeBlend,e.shadowBounds=this._shadowBounds,e.shape=this._shape,e.shadowDepthState.copy(this.shadowDepthState),e.shadowBias=this.shadowBias,e.normalOffsetBias=this._normalOffsetBias,e.shadowResolution=this._shadowResolution,e.shadowDistance=this.shadowDistance,e.shadowIntensity=this.shadowIntensity,e.shadowSamples=this.shadowSamples,e.shadowBlockerSamples=this.shadowBlockerSamples,e.penumbraSize=this.penumbraSize,e.penumbraFalloff=this.penumbraFalloff,e.volumetricScattering=this.volumetricScattering,e}static getLightUnitConversion(e,t=Math.PI/4,s=0){switch(e){case re:{let i=Math.cos(t),r=Math.cos(s);return 2*Math.PI*(1-r+(r-i)/2)}case ie:return 4*Math.PI;case H:return 1}}_getUniformBiasValues(e){let t=e.shadowCamera._farClip;switch(this._type){case ie:hi.bias=this.shadowBias,hi.normalBias=this._normalOffsetBias;break;case re:this._isVsm?hi.bias=-1e-5*20:hi.bias=this.shadowBias*20,hi.normalBias=this._isVsm?this.vsmBias/(this.attenuationEnd/7):this._normalOffsetBias;break;case H:this._isVsm?hi.bias=-1e-5*20:hi.bias=this.shadowBias/t*100,hi.normalBias=this._isVsm?this.vsmBias/(t/7):this._normalOffsetBias;break}return hi}getColor(){return this._color}getBoundingSphere(e){if(this._type===re){let t=this.attenuationEnd,s=this._outerConeAngle,i=this._outerConeAngleCos,r=this._node;th.copy(r.up),s>45?(e.radius=t*this._outerConeAngleSin,th.mulScalar(-t*i)):(e.radius=t/(2*i),th.mulScalar(-e.radius)),e.center.add2(r.getPosition(),th)}else this._type===ie&&(e.center.copy(this._node.getPosition()),e.radius=this.attenuationEnd)}getBoundingBox(e){if(this._type===re){let t=this.attenuationEnd,s=this._outerConeAngle,i=this._node,r=Math.abs(Math.sin(s*R.DEG_TO_RAD)*t);e.center.set(0,-t*.5,0),e.halfExtents.set(r,t*.5,r),e.setFromTransformedAabb(e,i.getWorldTransform(),!0)}else this._type===ie&&(e.center.copy(this._node.getPosition()),e.halfExtents.set(this.attenuationEnd,this.attenuationEnd,this.attenuationEnd))}_updateShadowBias(){if(this._type===ie&&!this.clusteredLighting||this._isPcss)this.shadowDepthState.depthBias=0,this.shadowDepthState.depthBiasSlope=0;else{let e=this.shadowBias*-1e3;this.shadowDepthState.depthBias=e,this.shadowDepthState.depthBiasSlope=e}}_updateLinearColor(){let e=this._intensity;this._usePhysicalUnits&&(e=this._luminance/n.getLightUnitConversion(this._type,this._outerConeAngle*R.DEG_TO_RAD,this._innerConeAngle*R.DEG_TO_RAD));let t=this._color,s=this._colorLinear;e>=1?Jo.linear(t).mulScalar(e):Jo.linear(t).mulScalar(Math.pow(e,2.2)),s[0]=Jo.r,s[1]=Jo.g,s[2]=Jo.b,this.updateClusterData(!0)}setColor(){arguments.length===1?this._color.set(arguments[0].r,arguments[0].g,arguments[0].b):arguments.length===3&&this._color.set(arguments[0],arguments[1],arguments[2]),this._updateLinearColor()}layersDirty(){this.layers.forEach(e=>{e.hasLight(this)&&e.markLightsDirty()})}updateKey(){let e=this._type<<29|this._shadowType<<25|this._falloffMode<<23|(this._normalOffsetBias!==0?1:0)<<22|(this._cookie?1:0)<<21|(this._cookieFalloff?1:0)<<20|om[this._cookieChannel.charAt(0)]<<18|(this._cookieTransform?1:0)<<12|this._shape<<10|(this.shadowCascadeCount>1?1:0)<<9|(this.usesCascadeBlend?1:0)<<8|(this.affectSpecularity?1:0)<<7|this.mask<<6|(this._castShadows?1:0)<<3;this._cookieChannel.length===3&&(e|=om[this._cookieChannel.charAt(1)]<<16,e|=om[this._cookieChannel.charAt(2)]<<14),e!==this.key&&this.layersDirty(),this.key=e}updateClusteredFlags(){let e=!!(this.mask&Se),t=!!(this.mask&Ve);this.clusteredFlags=(this.type===re?1:0)<<30|(this._shape&3)<<28|(this._falloffMode&1)<<27|(AP[this._cookieChannel]??0)<<23|(e?1:0)<<22|(t?1:0)<<21}getClusteredFlags(e,t){return this.clusteredFlags|((e?Math.floor(this.shadowIntensity*255):0)&255)<<0|((t?Math.floor(this.cookieIntensity*255):0)&255)<<8}updateClusterData(e,t){let{clusteredData16:s}=this,i=Gt.float2Half;if(e&&(s[0]=i(R.clamp(this._colorLinear[0]/Ea,0,65504)),s[1]=i(R.clamp(this._colorLinear[1]/Ea,0,65504)),s[2]=i(R.clamp(this._colorLinear[2]/Ea,0,65504))),t){let a=0,o=.99,l=Math.cos(this._innerConeAngle*o*R.DEG_TO_RAD);l>.5&&(l=1-l,a|=1);let c=Math.cos(this._outerConeAngle*o*R.DEG_TO_RAD);c>.5&&(c=1-c,a|=2),s[3]=a,s[4]=i(l),s[5]=i(c)}}};function hg(n){return n.enabled&&n.castShadows&&n.shadowUpdateMode!==Ze&&n.visibleThisFrame}var ih=class{_areaLightsEnabled=!1;_areaLightRectEnabled=!0;_areaLightDiskEnabled=!0;_areaLightSphereEnabled=!0;_cells=new S(10,3,10);_maxLightsPerCell=255;_maxLights=255;_shadowsEnabled=!0;_shadowType=ct;_shadowAtlasResolution=2048;_cookiesEnabled=!1;_cookieAtlasResolution=2048;atlasSplit=null;constructor(e,t,s){this._supportsAreaLights=e,this._maxTextureSize=t,this._dirtyLightsFnc=s}applySettings(e){this.shadowsEnabled=e.lightingShadowsEnabled??this.shadowsEnabled,this.cookiesEnabled=e.lightingCookiesEnabled??this.cookiesEnabled,this.areaLightsEnabled=e.lightingAreaLightsEnabled??this.areaLightsEnabled,this.shadowAtlasResolution=e.lightingShadowAtlasResolution??this.shadowAtlasResolution,this.cookieAtlasResolution=e.lightingCookieAtlasResolution??this.cookieAtlasResolution,this.maxLightsPerCell=e.lightingMaxLightsPerCell??this.maxLightsPerCell,this.maxLights=e.lightingMaxLights??this.maxLights,this.shadowType=e.lightingShadowType??this.shadowType,e.lightingCells&&(this.cells=new S(e.lightingCells))}set cells(e){this._cells.copy(e)}get cells(){return this._cells}set maxLightsPerCell(e){this._maxLightsPerCell=R.clamp(e,1,255)}get maxLightsPerCell(){return this._maxLightsPerCell}set maxLights(e){this._maxLights=R.clamp(e,1,Math.min(65535,this._maxTextureSize-1))}get maxLights(){return this._maxLights}set cookieAtlasResolution(e){this._cookieAtlasResolution=R.clamp(e,32,this._maxTextureSize)}get cookieAtlasResolution(){return this._cookieAtlasResolution}set shadowAtlasResolution(e){this._shadowAtlasResolution=R.clamp(e,32,this._maxTextureSize)}get shadowAtlasResolution(){return this._shadowAtlasResolution}set shadowType(e){this._shadowType!==e&&(this._shadowType=e,this._dirtyLightsFnc())}get shadowType(){return this._shadowType}set cookiesEnabled(e){this._cookiesEnabled!==e&&(this._cookiesEnabled=e,this._dirtyLightsFnc())}get cookiesEnabled(){return this._cookiesEnabled}set areaLightsEnabled(e){this._supportsAreaLights&&this._areaLightsEnabled!==e&&(this._areaLightsEnabled=e,this._dirtyLightsFnc())}get areaLightsEnabled(){return this._areaLightsEnabled}set areaLightRectEnabled(e){this._areaLightRectEnabled!==e&&(this._areaLightRectEnabled=e,this._dirtyLightsFnc())}get areaLightRectEnabled(){return this._areaLightRectEnabled}set areaLightDiskEnabled(e){this._areaLightDiskEnabled!==e&&(this._areaLightDiskEnabled=e,this._dirtyLightsFnc())}get areaLightDiskEnabled(){return this._areaLightDiskEnabled}set areaLightSphereEnabled(e){this._areaLightSphereEnabled!==e&&(this._areaLightSphereEnabled=e,this._dirtyLightsFnc())}get areaLightSphereEnabled(){return this._areaLightSphereEnabled}get areaLightShapes(){return this._areaLightsEnabled?(this._areaLightRectEnabled?1<<Zs:0)|(this._areaLightDiskEnabled?1<<Qs:0)|(this._areaLightSphereEnabled?1<<Js:0):0}set shadowsEnabled(e){this._shadowsEnabled!==e&&(this._shadowsEnabled=e,this._dirtyLightsFnc())}get shadowsEnabled(){return this._shadowsEnabled}set debugLayer(e){}get debugLayer(){}};var rh=class{enabled=!1;k=1;invK=1;cornerScale=1;projMat00=1;projMat11=1;maxTheta=Math.PI;_lastT=-1;_lastFov=-1;_lastP00=0;_lastP11=0;update(e,t,s){s.data[15]===1&&(e=0);let i=s.data[0],r=s.data[5];if(e===this._lastT&&t===this._lastFov&&i===this._lastP00&&r===this._lastP11)return;if(this._lastT=e,this._lastFov=t,this._lastP00=i,this._lastP11=r,e<=0){this.enabled=!1,this.k=1,this.invK=1,this.cornerScale=1,this.maxTheta=Math.PI;return}this.enabled=!0;let a=t/180+.15,o=Math.max(1,t/180+.05),l=o*Math.pow(a/o,e);this.k=l,this.invK=1/l,this.cornerScale=1+(Math.SQRT2-1)*e;let c=Math.min(l*Math.PI/2,3.13),h=this.cornerScale,f=Math.atan2(1,i),d=Math.min(f,c-.01);this.projMat00=h/(l*Math.tan(d/l));let u=Math.atan2(1,r),m=Math.min(u,c-.01);this.projMat11=h/(l*Math.tan(m/l)),this.maxTheta=c}};var lm=class extends Ls{generateKey(e){let t=e.shaderDesc,s=t.vertexGLSL?Me(t.vertexGLSL):0,i=t.fragmentGLSL?Me(t.fragmentGLSL):0,r=t.vertexWGSL?Me(t.vertexWGSL):0,a=t.fragmentWGSL?Me(t.fragmentWGSL):0,o=Ls.definesHash(e.defines),l=e.shaderChunks?.key??"",c=`${t.uniqueName}_${o}_${s}_${i}_${r}_${a}_${l}`;return e.skin&&(c+="_skin"),e.useInstancing&&(c+="_inst"),e.useMorphPosition&&(c+="_morphp"),e.useMorphNormal&&(c+="_morphn"),e.useMorphTextureBasedInt&&(c+="_morphi"),e.useClipPlanes&&(c+="_clip"),e.useDualSourceBlending&&(c+="_dualSource"),c}createAttributesDefinition(e,t){let s=t.shaderDesc.attributes,i=s?{...s}:void 0;t.skin&&(i.vertex_boneWeights=Xt,i.vertex_boneIndices=Yt),(t.useMorphPosition||t.useMorphNormal)&&(i.morph_vertex_id=fs),e.attributes=i}addSharedDefines(e,t){t.skin&&e.set("SKIN",!0),t.useInstancing&&e.set("INSTANCING",!0),(t.useMorphPosition||t.useMorphNormal)&&(e.set("MORPHING",!0),t.useMorphTextureBasedInt&&e.set("MORPHING_INT",!0),t.useMorphPosition&&e.set("MORPHING_POSITION",!0),t.useMorphNormal&&e.set("MORPHING_NORMAL",!0)),t.useClipPlanes&&(e.set("CLIP_PLANES",!0),e.set("CLIP_PLANES_MESH",!0))}createVertexDefinition(e,t,s,i){let r=t.shaderDesc,a=new Map(s);a.set("transformInstancingVS","");let o=new Map(t.defines);this.addSharedDefines(o,t),e.vertexCode=i?r.vertexWGSL:r.vertexGLSL,e.vertexIncludes=a,e.vertexDefines=o}createFragmentDefinition(e,t,s,i){let r=t.shaderDesc,a=new Map(s),o=new Map(t.defines);this.addSharedDefines(o,t),e.fragmentCode=i?r.fragmentWGSL:r.fragmentGLSL,e.fragmentIncludes=a,e.fragmentDefines=o}createShaderDefinition(e,t){let s=t.shaderDesc,i=e.shaderLanguage===b&&!!s.vertexWGSL&&!!s.fragmentWGSL&&(t.shaderChunks?.useWGSL??!0),r={name:`ShaderMaterial-${s.uniqueName}`,shaderLanguage:i?b:L,fragmentOutputTypes:s.fragmentOutputTypes,useDualSourceBlending:t.useDualSourceBlending,meshUniformBufferFormat:s.meshUniformBufferFormat,meshBindGroupFormat:s.meshBindGroupFormat},a=i?b:L,o=oi.merge(I.get(e,a),t.shaderChunks[a]);return this.createAttributesDefinition(r,t),this.createVertexDefinition(r,t,o,i),this.createFragmentDefinition(r,t,o,i),tt.createDefinition(e,r)}},fg=new lm;var qi=class extends bs{_shaderDesc;constructor(e){super(),this.sceneTexturesWrite=!1,this.shaderDesc=e}set shaderDesc(e){if(this._shaderDesc=void 0,e&&(this._shaderDesc={uniqueName:e.uniqueName,attributes:e.attributes,fragmentOutputTypes:e.fragmentOutputTypes,vertexGLSL:e.vertexGLSL,fragmentGLSL:e.fragmentGLSL,vertexWGSL:e.vertexWGSL,fragmentWGSL:e.fragmentWGSL},e.vertexCode||e.fragmentCode||e.shaderLanguage)){let t=e.shaderLanguage??L;t===L?(this._shaderDesc.vertexGLSL=e.vertexCode,this._shaderDesc.fragmentGLSL=e.fragmentCode):t===b&&(this._shaderDesc.vertexWGSL=e.vertexCode,this._shaderDesc.fragmentWGSL=e.fragmentCode)}this.clearVariants()}get shaderDesc(){return this._shaderDesc}copy(e){return super.copy(e),this.shaderDesc=e.shaderDesc,this}getShaderVariant(e){let{objDefs:t}=e,s=Xe.get(e.device).getByIndex(e.pass),i={defines:W.getCoreDefines(this,e),skin:(t&ti)!==0,useInstancing:(t&Jt)!==0,useMorphPosition:(t&si)!==0,useMorphNormal:(t&ii)!==0,useMorphTextureBasedInt:(t&ri)!==0,useClipPlanes:(t&Ps)!==0,pass:e.pass,gamma:e.cameraShaderParams.shaderOutputGamma,toneMapping:e.cameraShaderParams.toneMapping,fog:e.cameraShaderParams.fog,useDualSourceBlending:s.isForward&&this.blendState.usesDualSourceBlending,shaderDesc:this.shaderDesc,shaderChunks:this.shaderChunks},r=new Vi(e.viewUniformFormat,e.vertexFormat),a=ai(e.device);return a.register("shader-material",fg),a.getProgram("shader-material",i,r,this.userId)}};var yP={linear:"decodeLinear",srgb:"decodeGamma",rgbm:"decodeRGBM",rgbe:"decodeRGBE",rgbp:"decodeRGBP",xy:"unpackNormalXY",xyz:"unpackNormalXYZ"},PP={linear:"encodeLinear",srgb:"encodeGamma",rgbm:"encodeRGBM",rgbe:"encodeRGBE",rgbp:"encodeRGBP"},At=class{static decodeFunc(e){return yP[e]??"decodeGamma"}static encodeFunc(e){return PP[e]??"encodeGamma"}};var dg=(n,e)=>{let t=e.length/3,s=n.length/3,i=new S,r=new S,a=new S,o=new S,l=new S,c=new S,h=[];for(let f=0;f<n.length;f++)h[f]=0;for(let f=0;f<t;f++){let d=e[f*3],u=e[f*3+1],m=e[f*3+2];i.set(n[d*3],n[d*3+1],n[d*3+2]),r.set(n[u*3],n[u*3+1],n[u*3+2]),a.set(n[m*3],n[m*3+1],n[m*3+2]),o.sub2(r,i),l.sub2(a,i),c.cross(o,l).normalize(),h[d*3]+=c.x,h[d*3+1]+=c.y,h[d*3+2]+=c.z,h[u*3]+=c.x,h[u*3+1]+=c.y,h[u*3+2]+=c.z,h[m*3]+=c.x,h[m*3+1]+=c.y,h[m*3+2]+=c.z}for(let f=0;f<s;f++){let d=h[f*3],u=h[f*3+1],m=h[f*3+2],p=d*d+u*u+m*m,_=p>0?1/Math.sqrt(p):0;h[f*3]*=_,h[f*3+1]*=_,h[f*3+2]*=_}return h},ug=(n,e,t,s)=>{let i=s.length/3,r=n.length/3,a=new S,o=new S,l=new S,c=new J,h=new J,f=new J,d=new S,u=new S,m=new Float32Array(r*3),p=new Float32Array(r*3),_=[];for(let v=0;v<i;v++){let C=s[v*3],A=s[v*3+1],y=s[v*3+2];a.set(n[C*3],n[C*3+1],n[C*3+2]),o.set(n[A*3],n[A*3+1],n[A*3+2]),l.set(n[y*3],n[y*3+1],n[y*3+2]),c.set(t[C*2],t[C*2+1]),h.set(t[A*2],t[A*2+1]),f.set(t[y*2],t[y*2+1]);let P=o.x-a.x,B=l.x-a.x,U=o.y-a.y,K=l.y-a.y,O=o.z-a.z,j=l.z-a.z,ve=h.x-c.x,le=f.x-c.x,ae=h.y-c.y,ut=f.y-c.y,Oe=ve*ut-le*ae;if(Oe===0)d.set(0,1,0),u.set(1,0,0);else{let Ge=1/Oe;d.set((ut*P-ae*B)*Ge,(ut*U-ae*K)*Ge,(ut*O-ae*j)*Ge),u.set((ve*B-le*P)*Ge,(ve*K-le*U)*Ge,(ve*j-le*O)*Ge)}m[C*3+0]+=d.x,m[C*3+1]+=d.y,m[C*3+2]+=d.z,m[A*3+0]+=d.x,m[A*3+1]+=d.y,m[A*3+2]+=d.z,m[y*3+0]+=d.x,m[y*3+1]+=d.y,m[y*3+2]+=d.z,p[C*3+0]+=u.x,p[C*3+1]+=u.y,p[C*3+2]+=u.z,p[A*3+0]+=u.x,p[A*3+1]+=u.y,p[A*3+2]+=u.z,p[y*3+0]+=u.x,p[y*3+1]+=u.y,p[y*3+2]+=u.z}let g=new S,T=new S,E=new S,x=new S;for(let v=0;v<r;v++){E.set(e[v*3],e[v*3+1],e[v*3+2]),g.set(m[v*3],m[v*3+1],m[v*3+2]),T.set(p[v*3],p[v*3+1],p[v*3+2]);let C=E.dot(g);x.copy(E).mulScalar(C),x.sub2(g,x).normalize(),_[v*4]=x.x,_[v*4+1]=x.y,_[v*4+2]=x.z,x.cross(E,g),_[v*4+3]=x.dot(T)<0?-1:1}return _};var ka=class{positions;normals;colors;uvs;uvs1;blendIndices;blendWeights;tangents;indices;calculateNormals(){this.normals=dg(this.positions,this.indices)}calculateTangents(){this.tangents=ug(this.positions,this.normals,this.uvs,this.indices)}};var cm=8/64,mg=1-cm*2,en=class extends ka{constructor(e={}){super();let t=e.halfExtents??new S(.5,.5,.5),s=e.widthSegments??1,i=e.lengthSegments??1,r=e.heightSegments??1,a=e.yOffset??0,o=-t.y+a,l=t.y+a,c=[new S(-t.x,o,t.z),new S(t.x,o,t.z),new S(t.x,l,t.z),new S(-t.x,l,t.z),new S(t.x,o,-t.z),new S(-t.x,o,-t.z),new S(-t.x,l,-t.z),new S(t.x,l,-t.z)],h=[[0,1,3],[4,5,7],[3,2,6],[1,0,4],[1,4,2],[5,0,6]],f=[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0]],d={FRONT:0,BACK:1,TOP:2,BOTTOM:3,RIGHT:4,LEFT:5},u=[],m=[],p=[],_=[],g=[],T=0,E=(x,v,C)=>{let A=new S,y=new S,P=new S,B=new S;for(let U=0;U<=v;U++)for(let K=0;K<=C;K++){A.lerp(c[h[x][0]],c[h[x][1]],U/v),y.lerp(c[h[x][0]],c[h[x][2]],K/C),P.sub2(y,c[h[x][0]]),B.add2(A,P);let O=U/v,j=K/C;u.push(B.x,B.y,B.z),m.push(f[x][0],f[x][1],f[x][2]),p.push(O,1-j),O=O*mg+cm,j=j*mg+cm,O/=3,j/=3,O+=x%3/3,j+=Math.floor(x/3)/3,_.push(O,1-j),U<v&&K<C&&(g.push(T+C+1,T+1,T),g.push(T+C+1,T+C+2,T+1)),T++}};E(d.FRONT,s,r),E(d.BACK,s,r),E(d.TOP,s,i),E(d.BOTTOM,s,i),E(d.RIGHT,i,r),E(d.LEFT,i,r),this.positions=u,this.normals=m,this.uvs=p,this.uvs1=_,this.indices=g,e.calculateTangents&&this.calculateTangents()}};var ah=class extends ka{constructor(e={}){super();let t=e.radius??.5,s=e.latitudeBands??16,i=e.longitudeBands??16,r=[],a=[],o=[],l=[];for(let c=0;c<=s;c++){let h=c*Math.PI/s,f=Math.sin(h),d=Math.cos(h),u=0;c===0?u=.5/i:c===s&&(u=-.5/i);for(let m=0;m<=i;m++){let p=m*2*Math.PI/i-Math.PI/2,_=Math.sin(p),T=Math.cos(p)*f,E=d,x=_*f,v=1-m/i+u,C=1-c/s;r.push(T*t,E*t,x*t),a.push(T,E,x),o.push(v,1-C)}}for(let c=0;c<s;++c)for(let h=0;h<i;++h){let f=c*(i+1)+h,d=f+i+1;c!==0&&l.push(f+1,d,f),c!==s-1&&l.push(f+1,d+1,d)}this.positions=r,this.normals=a,this.uvs=o,this.uvs1=o,this.indices=l,e.calculateTangents&&this.calculateTangents()}};var oh=class extends ah{constructor(e={}){let s=e.latitudeBands??16,i=e.longitudeBands??16;super({radius:.5,latitudeBands:s,longitudeBands:i});let r=.1,a=.95,o=a*a,l=this.positions;for(let c=0;c<l.length;c+=3){let h=l[c]/.5,f=l[c+1]/.5,d=l[c+2]/.5;f<0&&(f*=.3,h*h+d*d<o&&(f=-r)),f+=r,f*=.5,l[c+1]=f}}};var nh=class n{static create(e,t){switch(t){case d_:return n.box(e);case u_:return n.dome(e)}return n.infinite(e)}static infinite(e){return Is.fromGeometry(e,new en)}static box(e){return Is.fromGeometry(e,new en({yOffset:.5}))}static dome(e){let t=new oh({latitudeBands:50,longitudeBands:50});return t.normals=void 0,t.uvs=void 0,Is.fromGeometry(e,t)}};var DP=n=>n.skyVisible,lh=class{meshInstance=null;texture;_depthWrite=!1;constructor(e,t,s,i,r){this.texture=i;let a=new qi({uniqueName:"SkyMaterial",vertexGLSL:I.get(e,L).get("skyboxVS"),fragmentGLSL:I.get(e,L).get("skyboxPS"),vertexWGSL:I.get(e,b).get("skyboxVS"),fragmentWGSL:I.get(e,b).get("skyboxPS"),attributes:{aPosition:k}});a.setDefine("{SKYBOX_DECODE_FNC}",At.decodeFunc(i.encoding)),r!==ki&&a.setDefine("SKYMESH",""),i.cubemap&&a.setDefine("SKY_CUBEMAP",""),i.cubemap?a.setParameter("texture_cubeMap",i):a.setParameter("texture_envAtlas",i),this._setParameters(a,t),a.cull=2,a.depthWrite=this._depthWrite;let o=t.layers.getLayerById(Fi);if(o){let l=nh.create(e,r),c=new Hi(l,a,s);this.meshInstance=c,c.cull=!0,c.isVisibleFunc=DP,c.pick=!1,o.addMeshInstances([c]),this.skyLayer=o}}destroy(){this.meshInstance&&(this.skyLayer&&this.skyLayer.removeMeshInstances([this.meshInstance]),this.meshInstance.destroy(),this.meshInstance=null)}updateParameters(e){let t=this.meshInstance?.material;t&&this._setParameters(t,e)}_setParameters(e,t){e.setParameter("skyboxHighlightMultiplier",t.skyboxHighlightMultiplier),this.texture.cubemap||e.setParameter("mipLevel",t.skyboxMip)}set depthWrite(e){if(this._depthWrite=e,this.meshInstance){let t=this.meshInstance.material;t.depthWrite=e,t.sceneTexturesWrite=e&&t.getDefine("SKYMESH")}}get depthWrite(){return this._depthWrite}};var ch=new S,hh=class{_type=ki;_enabled=!0;_center=new S(0,1,0);skyMesh=null;_depthWrite=!1;_fisheye=0;_fisheyeProj=null;node=new Nt("SkyMeshNode");constructor(e){this.device=e.device,this.scene=e,this.centerArray=new Float32Array(3),this.projectedSkydomeCenterId=this.device.scope.resolve("projectedSkydomeCenter"),this._preRenderEvt=e.on("prerender",this._onPreRender,this)}destroy(){this._preRenderEvt.off(),this.resetSkyMesh()}applySettings(e){this.type=e.skyType??ki,this.node.setLocalPosition(new S(e.skyMeshPosition??[0,0,0])),this.node.setLocalEulerAngles(new S(e.skyMeshRotation??[0,0,0])),this.node.setLocalScale(new S(e.skyMeshScale??[1,1,1])),this.depthWrite=e.skyDepthWrite??!1,e.skyCenter&&this._center.set(e.skyCenter[0],e.skyCenter[1],e.skyCenter[2])}set enabled(e){this._enabled!==e&&(this._enabled=e,e?this.updateSkyMesh():this.resetSkyMesh())}get enabled(){return this._enabled}set type(e){this._type!==e&&(this._type=e,this.updateSkyMesh())}get type(){return this._type}set center(e){this._center.copy(e)}get center(){return this._center}set depthWrite(e){this._depthWrite!==e&&(this._depthWrite=e,this.skyMesh&&(this.skyMesh.depthWrite=e))}get depthWrite(){return this._depthWrite}set fisheye(e){if(this._fisheye!==e){let t=this._fisheye>0;this._fisheye=e;let s=e>0;t!==s&&(this._fisheyeProj??(this._fisheyeProj=new rh),this._type===ki&&this._setFisheyeDefine(s))}}get fisheye(){return this._fisheye}updateSkyMesh(){let e=this._enabled?this.scene._getSkyboxTex():null;e&&(this.resetSkyMesh(),this.skyMesh=new lh(this.device,this.scene,this.node,e,this.type),this.skyMesh.depthWrite=this._depthWrite,this._fisheye>0&&this.type===ki&&this._setFisheyeDefine(!0),this.scene.fire("set:skybox",e))}resetSkyMesh(){this.skyMesh?.destroy(),this.skyMesh=null}updateParameters(){let{skyMesh:e}=this;e&&(e.texture===this.scene._getSkyboxTex()?e.updateParameters(this.scene):this.resetSkyMesh())}update(){if(this.type!==ki){let{center:e,centerArray:t}=this;this.node.getWorldTransform().transformPoint(e,ch),t[0]=ch.x,t[1]=ch.y,t[2]=ch.z,this.projectedSkydomeCenterId.setValue(t)}}_setFisheyeDefine(e){if(this.skyMesh?.meshInstance){let t=this.skyMesh.meshInstance.material;t.setDefine("SKY_FISHEYE",e),t.update()}}_onPreRender(e){if(this._fisheye>0&&this._fisheyeProj&&this.skyMesh?.meshInstance){let t=e.camera,s=this._fisheyeProj;s.update(this._fisheye,t.fov,t.projectionMatrix);let i=this.skyMesh.meshInstance.material;i.setParameter("fisheye_k",s.k),i.setParameter("fisheye_invK",s.invK),i.setParameter("fisheye_projMat00",s.projMat00),i.setParameter("fisheye_projMat11",s.projMat11)}}};var fh=new Nt;fh.worldTransform=M.IDENTITY;fh._dirtyWorld=fh._dirtyNormal=!1;var hm=256,LP=100,dh=class{_positions=new Float32Array(0);_colors=new Float32Array(0);_vertexCount=0;_capacity=0;_peakVertexCount=0;_framesSinceHighUse=0;constructor(e,t,s){this.material=t,this.layer=s,this.mesh=new Is(e),this.meshInstance=null}_reserve(e){let t=this._vertexCount+e;if(t<=this._capacity)return;let s=Math.max(this._capacity,hm);for(;s<t;)s*=2;this._setCapacity(s)}_setCapacity(e){let t=new Float32Array(e*3),s=new Float32Array(e*4),i=Math.min(this._vertexCount,e);i>0&&(t.set(this._positions.subarray(0,i*3)),s.set(this._colors.subarray(0,i*4))),this._positions=t,this._colors=s,this._capacity=e}allocate(e){this._reserve(e);let t=this._vertexCount;return this._vertexCount+=e,t}_writeUniformColor(e,t,s){let i=this._colors,{r,g:a,b:o,a:l}=e,c=t*4;for(let h=0;h<s;h++)i[c++]=r,i[c++]=a,i[c++]=o,i[c++]=l}addLines(e,t){let s=e.length,i=this._vertexCount;this._reserve(s);let r=this._positions,a=i*3;for(let o=0;o<s;o++){let l=e[o];r[a++]=l.x,r[a++]=l.y,r[a++]=l.z}if(t.length){let o=this._colors,l=i*4;for(let c=0;c<s;c++){let h=t[c];o[l++]=h.r,o[l++]=h.g,o[l++]=h.b,o[l++]=h.a}}else this._writeUniformColor(t,i,s);this._vertexCount+=s}addLinesArrays(e,t){let s=e.length,i=s/3,r=this._vertexCount;this._reserve(i);let a=this._positions,o=r*3;for(let l=0;l<s;l++)a[o++]=e[l];if(t.length){let l=this._colors,c=i*4,h=r*4;for(let f=0;f<c;f++)l[h++]=t[f]}else this._writeUniformColor(t,r,i);this._vertexCount+=i}onPreRender(e,t){this._vertexCount>0&&this.material.transparent===t&&(this.mesh.setPositions(this._positions,3,this._vertexCount),this.mesh.setColors(this._colors,4,this._vertexCount),this.mesh.update(Yr,!1),this.meshInstance||(this.meshInstance=new Hi(this.mesh,this.material,fh),this.meshInstance.cull=!1),e.push(this.meshInstance))}clear(){if(this._vertexCount*2>this._capacity?(this._framesSinceHighUse=0,this._peakVertexCount=0):(this._framesSinceHighUse++,this._peakVertexCount=Math.max(this._peakVertexCount,this._vertexCount)),this._vertexCount=0,this._framesSinceHighUse>=LP&&this._capacity>hm){let e=hm;for(;e<this._peakVertexCount;)e*=2;e<this._capacity&&this._setCapacity(e),this._peakVertexCount=0,this._framesSinceHighUse=0}}};var uh=class{constructor(e){this.device=e,this.map=new Map}getBatch(e,t){let s=this.map.get(e);return s||(s=new dh(this.device,e,t),this.map.set(e,s)),s}onPreRender(e,t){this.map.forEach(s=>{s.onPreRender(e,t)})}clear(){this.map.forEach(e=>e.clear())}};var mh=class{_positions=null;_colors=null;_cursor=0;_end=0;_r=1;_g=1;_b=1;_a=1;reset(e,t,s,i,r){this._positions=e,this._colors=t,this._cursor=s,this._end=s+i,this.setColor(r)}setColor(e){this._r=e.r,this._g=e.g,this._b=e.b,this._a=e.a}get filled(){return this._cursor===this._end}get positions(){return this._positions}get colors(){return this._colors}set cursor(e){this._cursor=e}get cursor(){return this._cursor}get end(){return this._end}segment(e,t,s,i,r,a){let o=this._positions,l=this._colors,c=this._cursor,h=c*3;o[h++]=e,o[h++]=t,o[h++]=s,o[h++]=i,o[h++]=r,o[h]=a;let f=this._r,d=this._g,u=this._b,m=this._a,p=c*4;l[p++]=f,l[p++]=d,l[p++]=u,l[p++]=m,l[p++]=f,l[p++]=d,l[p++]=u,l[p]=m,this._cursor=c+2}vertex(e,t,s,i,r,a,o){let l=this._cursor,c=l*3,h=this._positions;h[c++]=e,h[c++]=t,h[c]=s;let f=l*4,d=this._colors;d[f++]=i,d[f++]=r,d[f++]=a,d[f]=o,this._cursor=l+1}};var kt=[],Va=new S,ph=class{constructor(e){this.device=e,this.cubeLocalPos=null,this.cubeWorldPos=null,this.batchesMap=new Map,this.allBatches=new Set,this.lineWriter=new mh,this._materialDepth=null,this._materialNoDepth=null}createMaterial(e){let t=new qi({uniqueName:"ImmediateLine",vertexGLSL:I.get(this.device,L).get("immediateLineVS"),fragmentGLSL:I.get(this.device,L).get("immediateLinePS"),vertexWGSL:I.get(this.device,b).get("immediateLineVS"),fragmentWGSL:I.get(this.device,b).get("immediateLinePS"),attributes:{vertex_position:k,vertex_color:Qe}});return t.blendType=Mi,t.depthTest=e,t.update(),t}get materialDepth(){return this._materialDepth||(this._materialDepth=this.createMaterial(!0)),this._materialDepth}get materialNoDepth(){return this._materialNoDepth||(this._materialNoDepth=this.createMaterial(!1)),this._materialNoDepth}getBatch(e,t){let s=this.batchesMap.get(e);s||(s=new uh(this.device),this.batchesMap.set(e,s)),this.allBatches.add(s);let i=t?this.materialDepth:this.materialNoDepth;return s.getBatch(i,e)}allocateLines(e,t,s,i){let r=this.lineWriter,a=this.getBatch(i,s),o=a.allocate(e);return r.reset(a._positions,a._colors,o,e,t),r}drawWireAlignedBox(e,t,s,i,r,a){if(a){let l=(c,h,f)=>{Va.set(c,h,f),a.transformPoint(Va,Va),kt.push(Va.x,Va.y,Va.z)};l(e.x,e.y,e.z),l(e.x,t.y,e.z),l(e.x,t.y,e.z),l(t.x,t.y,e.z),l(t.x,t.y,e.z),l(t.x,e.y,e.z),l(t.x,e.y,e.z),l(e.x,e.y,e.z),l(e.x,e.y,t.z),l(e.x,t.y,t.z),l(e.x,t.y,t.z),l(t.x,t.y,t.z),l(t.x,t.y,t.z),l(t.x,e.y,t.z),l(t.x,e.y,t.z),l(e.x,e.y,t.z),l(e.x,e.y,e.z),l(e.x,e.y,t.z),l(e.x,t.y,e.z),l(e.x,t.y,t.z),l(t.x,t.y,e.z),l(t.x,t.y,t.z),l(t.x,e.y,e.z),l(t.x,e.y,t.z)}else kt.push(e.x,e.y,e.z,e.x,t.y,e.z,e.x,t.y,e.z,t.x,t.y,e.z,t.x,t.y,e.z,t.x,e.y,e.z,t.x,e.y,e.z,e.x,e.y,e.z,e.x,e.y,t.z,e.x,t.y,t.z,e.x,t.y,t.z,t.x,t.y,t.z,t.x,t.y,t.z,t.x,e.y,t.z,t.x,e.y,t.z,e.x,e.y,t.z,e.x,e.y,e.z,e.x,e.y,t.z,e.x,t.y,e.z,e.x,t.y,t.z,t.x,t.y,e.z,t.x,t.y,t.z,t.x,e.y,e.z,t.x,e.y,t.z);this.getBatch(r,i).addLinesArrays(kt,s),kt.length=0}drawWireSphere(e,t,s,i,r,a){let o=2*Math.PI/i,l=0;for(let h=0;h<i;h++){let f=Math.sin(l),d=Math.cos(l);l+=o;let u=Math.sin(l),m=Math.cos(l);kt.push(e.x+t*f,e.y,e.z+t*d),kt.push(e.x+t*u,e.y,e.z+t*m),kt.push(e.x+t*f,e.y+t*d,e.z),kt.push(e.x+t*u,e.y+t*m,e.z),kt.push(e.x,e.y+t*f,e.z+t*d),kt.push(e.x,e.y+t*u,e.z+t*m)}this.getBatch(a,r).addLinesArrays(kt,s),kt.length=0}onPreRenderLayer(e,t,s){this.batchesMap.forEach((i,r)=>{r===e&&i.onPreRender(t,s)})}onPostRender(){this.allBatches.forEach(e=>e.clear()),this.allBatches.clear()}};var pg=2.399963229728653,_h={circlePoint(n){let e=Math.sqrt(Math.random()),t=Math.random()*2*Math.PI;n.x=e*Math.cos(t),n.y=e*Math.sin(t)},circlePointDeterministic(n,e,t){let s=e*pg,i=Math.sqrt(e/t);n.x=i*Math.cos(s),n.y=i*Math.sin(s)},spherePointDeterministic(n,e,t,s=0,i=1){s=1-2*s,i=1-2*i;let r=R.lerp(s,i,e/t),a=Math.sqrt(1-r*r),o=pg*e;n.x=Math.cos(o)*a,n.y=r,n.z=Math.sin(o)*a},radicalInverse(n){let e=(n<<16|n>>>16)>>>0;return e=((e&1431655765)<<1|(e&2863311530)>>>1)>>>0,e=((e&858993459)<<2|(e&3435973836)>>>2)>>>0,e=((e&252645135)<<4|(e&4042322160)>>>4)>>>0,e=((e&16711935)<<8|(e&4278255360)>>>8)>>>0,e*23283064365386963e-26}};var _g=n=>{switch(n){case mo:return"Cubemap";case Jm:return"Octahedral";default:return"Equirect"}},gh=(n,e,t)=>{if(n<=0)e[t+0]=0,e[t+1]=0,e[t+2]=0,e[t+3]=0;else if(n>=1)e[t+0]=255,e[t+1]=0,e[t+2]=0,e[t+3]=0;else{let s=1*n%1,i=255*n%1,r=65025*n%1,a=16581375*n%1;s-=i/255,i-=r/255,r-=a/255,e[t+0]=Math.min(255,Math.floor(s*256)),e[t+1]=Math.min(255,Math.floor(i*256)),e[t+2]=Math.min(255,Math.floor(r*256)),e[t+3]=Math.min(255,Math.floor(a*256))}},IP=n=>{let e=n.length,t=Math.min(e,512),s=Math.ceil(e/t),i=new Uint8Array(t*s*4),r=0;for(let a=0;a<e;a+=4)gh(n[a+0]*.5+.5,i,r+0),gh(n[a+1]*.5+.5,i,r+4),gh(n[a+2]*.5+.5,i,r+8),gh(n[a+3]/8,i,r+12),r+=16;return{width:t,height:s,data:i}},wP=(n,e,t,s)=>{let i=t*2*Math.PI,r=Math.pow(1-e,1/(s+1)),a=Math.sqrt(1-r*r);n.set(Math.cos(i)*a,Math.sin(i)*a,r).normalize()},MP=(n,e,t)=>{let s=t*2*Math.PI,i=Math.sqrt(1-e),r=Math.sqrt(e);n.set(Math.cos(s)*r,Math.sin(s)*r,i).normalize()},bP=(n,e,t,s)=>{let i=t*2*Math.PI,r=Math.sqrt((1-e)/(1+(s*s-1)*e)),a=Math.sqrt(1-r*r);n.set(Math.cos(i)*a,Math.sin(i)*a,r).normalize()},FP=(n,e)=>{let t=n*e,s=e/(1-n*n+t*t);return s*s*(1/Math.PI)},OP=(n,e)=>{let t=new S,s=[];for(let i=0;i<n;++i)wP(t,i/n,_h.radicalInverse(i),e),s.push(t.x,t.y,t.z,0);return s},NP=(n,e)=>{let t=e/n,s=new S,i=[];for(let r=0;r<n;++r){MP(s,r/n,_h.radicalInverse(r));let a=s.z/Math.PI,o=.5*Math.log2(t/a);i.push(s.x,s.y,s.z,o)}return i};var BP={16:{2:26,8:20,32:17,128:16,512:16},32:{2:53,8:40,32:34,128:32,512:32},128:{2:214,8:163,32:139,128:130,512:128},1024:{2:1722,8:1310,32:1114,128:1041,512:1025}},UP=(n,e)=>{let t=BP[n];return t&&t[e]||n},kP=(n,e,t)=>{let s=t/n,i=1-Math.log2(e)/11,r=i*i,a=new S,o=new S,l=new S(0,0,1),c=[],h=UP(n,e);for(let f=0;f<h;++f){bP(a,f/h,_h.radicalInverse(f),r);let d=a.z;if(o.set(a.x,a.y,a.z).mulScalar(2*d).sub(l),o.z>0){let u=FP(Math.min(1,d),r)/4+.001,m=.5*Math.log2(s/u);c.push(o.x,o.y,o.z,m)}}for(;c.length<n*4;)c.push(0,0,0,0);return c},VP=(n,e,t)=>{let s=IP(t);return new V(n,{name:e,width:s.width,height:s.height,mipmaps:!1,minFilter:0,magFilter:0,levels:[s.data]})},Sh=class{constructor(e=!0){this.destroyContent=e}map=new Map;destroy(){this.destroyContent&&this.map.forEach((e,t)=>{e.destroy()})}get(e,t){if(!this.map.has(e)){let s=t();return this.map.set(e,s),s}return this.map.get(e)}},GP=new Sh(!1),HP=new de,fm=(n,e,t)=>HP.get(n,()=>new Sh).get(e,()=>VP(n,e,GP.get(e,t))),zP=(n,e,t)=>{let s=`lambert-samples-${e}-${t}`;return fm(n,s,()=>NP(e,t))},WP=(n,e,t)=>{let s=`phong-samples-${e}-${t}`;return fm(n,s,()=>OP(e,t))},XP=(n,e,t,s)=>{let i=`ggx-samples-${e}-${t}-${s}`;return fm(n,i,()=>kP(e,t,s))};function Fs(n,e,t={}){let s=t.seamPixels??0,i=(t.rect?.z??e.width)-s*2,r=(t.rect?.w??e.height)-s*2;if(i<1||r<1)return!1;let a={none:"reproject",lambert:"prefilterSamplesUnweighted",phong:"prefilterSamplesUnweighted",ggx:"prefilterSamples"},o=t.hasOwnProperty("specularPower")?t.specularPower:1,l=t.hasOwnProperty("face")?t.face:null,c=t.hasOwnProperty("distribution")?t.distribution:o===1?"none":"phong",h=a[c]||"reproject",f=h.startsWith("prefilterSamples"),d=At.decodeFunc(n.encoding),u=At.encodeFunc(e.encoding),m=`sample${_g(n.projection)}`,p=`getDirection${_g(e.projection)}`,_=t.hasOwnProperty("numSamples")?t.numSamples:1024,g=`ReprojectShader:${h}_${d}_${u}_${m}_${p}_${_}`,T=n.device,E=ai(T).getCachedShader(g);if(!E){let y=new Map;f&&y.set("USE_SAMPLES_TEX",""),n.cubemap&&y.set("CUBEMAP_SOURCE",""),y.set("{PROCESS_FUNC}",h),y.set("{DECODE_FUNC}",d),y.set("{ENCODE_FUNC}",u),y.set("{SOURCE_FUNC}",m),y.set("{TARGET_FUNC}",p),y.set("{NUM_SAMPLES}",_),y.set("{NUM_SAMPLES_SQRT}",Math.round(Math.sqrt(_)).toFixed(1)),E=W.createShader(T,{uniqueName:g,attributes:{vertex_position:k},vertexChunk:"reprojectVS",fragmentChunk:"reprojectPS",fragmentDefines:y})}T.setBlendState(se.NOBLEND),T.scope.resolve(n.cubemap?"sourceCube":"sourceTex").setValue(n);let v=T.scope.resolve("params"),C=T.scope.resolve("uvMod");s>0?C.setValue([(i+s*2)/i,(r+s*2)/r,-s/i,-s/r]):C.setValue([1,1,0,0]);let A=[0,e.width*e.height*(e.cubemap?6:1),n.width*n.height*(n.cubemap?6:1)];if(f){let y=n.width*n.height*(n.cubemap?6:1),P=c==="ggx"?XP(T,_,o,y):c==="lambert"?zP(T,_,y):WP(T,_,o);T.scope.resolve("samplesTex").setValue(P),T.scope.resolve("samplesTexInverseSize").setValue([1/P.width,1/P.height])}for(let y=0;y<(e.cubemap?6:1);y++)if(l===null||y===l){let P=new Z({colorBuffer:e,face:y,depth:!1,origin:Dt});A[0]=y,v.setValue(A),C_(T,P,E,t?.rect,void 0,P.name),P.destroy()}return!0}var dm=(n,e=0)=>1+Math.floor(Math.log2(Math.max(n,e))),YP=n=>n.textureHalfFloatRenderable,qP=n=>n.textureFloatRenderable,jP=n=>YP(n)?Le:qP(n)?Ie:q,$P=n=>q,KP=(n,e,t,s)=>new V(n,{name:`lighting-${e}`,cubemap:!0,width:e,height:e,format:t,type:t===q?jr:at,addressU:1,addressV:1,mipmaps:!!s}),Ga=class{static generateSkyboxCubemap(e,t){let s=e.device,i=KP(s,t||(e.cubemap?e.width:e.width/4),q,!1);return Fs(e,i,{numSamples:1024}),i}static generateLightingSource(e,t){let s=e.device,i=jP(s),r=t?.target||new V(s,{name:"lighting-source",cubemap:!0,width:t?.size||128,height:t?.size||128,format:i,type:i===q?jr:at,addressU:1,addressV:1,mipmaps:!0});return Fs(e,r,{numSamples:e.mipmaps?1:1024}),r}static generateAtlas(e,t){let s=e.device,i=$P(s),r=t?.target||new V(s,{name:"envAtlas",width:t?.size||512,height:t?.size||512,format:i,type:i===q?jr:at,projection:Cd,addressU:1,addressV:1,mipmaps:!1}),a=r.width/512,o=new F(0,0,512*a,256*a),l=dm(256)-dm(4);for(let c=0;c<l;++c)Fs(e,r,{numSamples:1,rect:o,seamPixels:a}),o.x+=o.w,o.y+=o.w,o.z=Math.max(1,Math.floor(o.z*.5)),o.w=Math.max(1,Math.floor(o.w*.5));o.set(0,256*a,256*a,128*a);for(let c=1;c<7;++c)Fs(e,r,{numSamples:t?.numReflectionSamples||1024,distribution:t?.distribution||"ggx",specularPower:Math.max(1,2048>>c*2),rect:o,seamPixels:a}),o.y+=o.w,o.z=Math.max(1,Math.floor(o.z*.5)),o.w=Math.max(1,Math.floor(o.w*.5));return o.set(128*a,384*a,64*a,32*a),Fs(e,r,{numSamples:t?.numAmbientSamples||2048,distribution:"lambert",rect:o,seamPixels:a}),r}static generatePrefilteredAtlas(e,t){let s=e[0].device,i=e[0].format,r=e[0].type,a=t?.target||new V(s,{name:"envPrefilteredAtlas",width:t?.size||512,height:t?.size||512,format:i,type:r,projection:Cd,addressU:1,addressV:1,mipmaps:!1}),o=a.width/512,l=new F(0,0,512*o,256*o),c=dm(512);for(let h=0;h<c;++h)Fs(e[0],a,{numSamples:1,rect:l,seamPixels:o}),l.x+=l.w,l.y+=l.w,l.z=Math.max(1,Math.floor(l.z*.5)),l.w=Math.max(1,Math.floor(l.w*.5));l.set(0,256*o,256*o,128*o);for(let h=1;h<e.length;++h)Fs(e[h],a,{numSamples:1,rect:l,seamPixels:o}),l.y+=l.w,l.z=Math.max(1,Math.floor(l.z*.5)),l.w=Math.max(1,Math.floor(l.w*.5));return l.set(128*o,384*o,64*o,32*o),t?.legacyAmbient?Fs(e[5],a,{numSamples:1,rect:l,seamPixels:o}):Fs(e[0],a,{numSamples:t?.numSamples||2048,distribution:"lambert",rect:l,seamPixels:o}),a}};var Th=class{type=bt;color=new D(0,0,0);density=0;start=1;end=1e3};var Eh=class extends ne{static EVENT_SETLAYERS="set:layers";static EVENT_SETSKYBOX="set:skybox";static EVENT_PRERENDER="prerender";static EVENT_POSTRENDER="postrender";static EVENT_PRERENDER_LAYER="prerender:layer";static EVENT_POSTRENDER_LAYER="postrender:layer";static EVENT_PRECULL="precull";static EVENT_POSTCULL="postcull";ambientBake=!1;ambientBakeOcclusionBrightness=0;ambientBakeOcclusionContrast=0;ambientLight=new D(0,0,0);ambientLuminance=0;exposure=1;lightmapSizeMultiplier=1;lightmapMaxResolution=2048;lightmapMode=n_;lightmapFilterEnabled=!1;lightmapHDR=!1;root=null;physicalUnits=!1;_envAtlas=null;_skyboxCubeMap=null;_fogParams=new Th;renderer=null;constructor(e){super(),this.device=e,this._gravity=new S(0,-9.8,0),this._layers=null,this._prefilteredCubemaps=[],this._internalEnvAtlas=null,this._skyboxIntensity=1,this._skyboxLuminance=2e4,this._skyboxMip=0,this._skyboxHighlightMultiplier=1,this._skyboxRotationShaderInclude=!1,this._skyboxRotation=new Ae,this._skyboxRotationMat3=new ss,this._skyboxRotationMat4=new M,this._ambientBakeNumSamples=1,this._ambientBakeSpherePart=.4,this._lightmapFilterRange=10,this._lightmapFilterSmoothness=.2,this._clusteredLightingEnabled=!0,this._lightingParams=new ih(this.device.supportsAreaLights,this.device.maxTextureSize,()=>{this.updateShaders=!0}),this.gsplatCentersEnabled=!0,this._gsplatParams=null,this._sky=new hh(this),this._stats={meshInstances:0,lights:0,dynamicLights:0,bakedLights:0,updateShadersTime:0},this.updateShaders=!0,this._shaderVersion=0,this.immediate=new ph(this.device)}get defaultDrawLayer(){return this.layers.getLayerById(Oi)}set ambientBakeNumSamples(e){this._ambientBakeNumSamples=R.clamp(Math.floor(e),1,255)}get ambientBakeNumSamples(){return this._ambientBakeNumSamples}set ambientBakeSpherePart(e){this._ambientBakeSpherePart=R.clamp(e,.001,1)}get ambientBakeSpherePart(){return this._ambientBakeSpherePart}set clusteredLightingEnabled(e){if(!(this.device.isWebGPU&&!e)){if(!this._clusteredLightingEnabled&&e){console.error("Turning on disabled clustered lighting is not currently supported");return}this._clusteredLightingEnabled=e}}get clusteredLightingEnabled(){return this._clusteredLightingEnabled}set envAtlas(e){e!==this._envAtlas&&(this._envAtlas=e,e&&(e.addressU=1,e.addressV=1,e.minFilter=1,e.magFilter=1,e.mipmaps=!1),this._prefilteredCubemaps=[],this._internalEnvAtlas&&(this._internalEnvAtlas.destroy(),this._internalEnvAtlas=null),this._resetSkyMesh())}get envAtlas(){return this._envAtlas}set layers(e){let t=this._layers;this._layers=e,this.fire("set:layers",t,e)}get layers(){return this._layers}get sky(){return this._sky}get lighting(){return this._lightingParams}get gsplat(){return this._gsplatParams}getGsplatParams(){return this._gsplatParams}setGsplatParams(e){this._gsplatParams=e}get fog(){return this._fogParams}set lightmapFilterRange(e){this._lightmapFilterRange=Math.max(e,.001)}get lightmapFilterRange(){return this._lightmapFilterRange}set lightmapFilterSmoothness(e){this._lightmapFilterSmoothness=Math.max(e,.001)}get lightmapFilterSmoothness(){return this._lightmapFilterSmoothness}set prefilteredCubemaps(e){e=e||[];let t=this._prefilteredCubemaps;(t.length!==e.length||t.some((i,r)=>i!==e[r]))&&(e.length===6&&e.every(r=>!!r)?(this._internalEnvAtlas=Ga.generatePrefilteredAtlas(e,{target:this._internalEnvAtlas}),this._envAtlas=this._internalEnvAtlas):(this._internalEnvAtlas&&(this._internalEnvAtlas.destroy(),this._internalEnvAtlas=null),this._envAtlas=null),this._prefilteredCubemaps=e.slice(),this._resetSkyMesh())}get prefilteredCubemaps(){return this._prefilteredCubemaps}set skybox(e){e!==this._skyboxCubeMap&&(this._skyboxCubeMap=e,this._resetSkyMesh())}get skybox(){return this._skyboxCubeMap}set skyboxIntensity(e){this._skyboxIntensity=e}get skyboxIntensity(){return this._skyboxIntensity}set skyboxLuminance(e){this._skyboxLuminance=e}get skyboxLuminance(){return this._skyboxLuminance}set skyboxMip(e){e!==this._skyboxMip&&(this._skyboxMip=e,this._sky.updateParameters(),this.fire("set:skyboxMip",e))}get skyboxMip(){return this._skyboxMip}set skyboxHighlightMultiplier(e){e!==this._skyboxHighlightMultiplier&&(this._skyboxHighlightMultiplier=e,this._sky.updateParameters())}get skyboxHighlightMultiplier(){return this._skyboxHighlightMultiplier}set skyboxRotation(e){if(!this._skyboxRotation.equals(e)){let t=e.equals(Ae.IDENTITY);this._skyboxRotation.copy(e),t?this._skyboxRotationMat3.setIdentity():(this._skyboxRotationMat4.setTRS(S.ZERO,e,S.ONE),this._skyboxRotationMat3.invertMat4(this._skyboxRotationMat4)),!this._skyboxRotationShaderInclude&&!t&&(this._skyboxRotationShaderInclude=!0,this._resetSkyMesh())}}get skyboxRotation(){return this._skyboxRotation}destroy(){this._sky.destroy(),this.root=null,this.off()}drawLine(e,t,s=D.WHITE,i=!0,r=this.defaultDrawLayer){this.immediate.getBatch(r,i).addLines([e,t],[s,s])}drawLines(e,t,s=!0,i=this.defaultDrawLayer){this.immediate.getBatch(i,s).addLines(e,t)}drawLineArrays(e,t,s=!0,i=this.defaultDrawLayer){this.immediate.getBatch(i,s).addLinesArrays(e,t)}applySettings(e){let t=e.physics,s=e.render;this._gravity.set(t.gravity[0],t.gravity[1],t.gravity[2]),this.ambientLight.set(s.global_ambient[0],s.global_ambient[1],s.global_ambient[2]),this.ambientLuminance=s.ambientLuminance??0,this.fog.type=s.fog,this.fog.color.set(s.fog_color[0],s.fog_color[1],s.fog_color[2]),this.fog.start=s.fog_start,this.fog.end=s.fog_end,this.fog.density=s.fog_density,this.lightmapSizeMultiplier=s.lightmapSizeMultiplier,this.lightmapMaxResolution=s.lightmapMaxResolution,this.lightmapMode=s.lightmapMode,this.exposure=s.exposure,this.skyboxIntensity=s.skyboxIntensity??1,this.skyboxLuminance=s.skyboxLuminance??2e4,this.skyboxMip=s.skyboxMip??0,s.skyboxRotation&&(this.skyboxRotation=new Ae().setFromEulerAngles(s.skyboxRotation[0],s.skyboxRotation[1],s.skyboxRotation[2])),this.sky.applySettings(s),this.clusteredLightingEnabled=s.clusteredLightingEnabled??!1,this.lighting.applySettings(s),this.getGsplatParams()?.applySettings(s),["lightmapFilterEnabled","lightmapFilterRange","lightmapFilterSmoothness","ambientBake","ambientBakeNumSamples","ambientBakeSpherePart","ambientBakeOcclusionBrightness","ambientBakeOcclusionContrast"].forEach(i=>{s.hasOwnProperty(i)&&(this[i]=s[i])}),this._resetSkyMesh()}_getSkyboxTex(){let e=this._prefilteredCubemaps;return this._skyboxMip?e[[0,1,3,4,5,6][this._skyboxMip]]||this._envAtlas||e[0]||this._skyboxCubeMap:this._skyboxCubeMap||e[0]||this._envAtlas}_updateSkyMesh(){this.sky.skyMesh||this.sky.updateSkyMesh(),this.sky.update()}_resetSkyMesh(){this.sky.resetSkyMesh(),this.updateShaders=!0}setSkybox(e){e?(this.skybox=e[0]||null,e[1]&&!e[1].cubemap?this.envAtlas=e[1]:this.prefilteredCubemaps=e.slice(1)):(this.skybox=null,this.envAtlas=null)}get lightmapPixelFormat(){return this.lightmapHDR&&this.device.getRenderableHdrFormat()||q}get defaultMaterial(){return wa(this.device)}set fogColor(e){this.fog.color=e}get fogColor(){return this.fog.color}set fogEnd(e){this.fog.end=e}get fogEnd(){return this.fog.end}set fogStart(e){this.fog.start=e}get fogStart(){return this.fog.start}set fogDensity(e){this.fog.density=e}get fogDensity(){return this.fog.density}set skyboxPrefiltered128(e){this._prefilteredCubemaps[0]=e,this.updateShaders=!0}get skyboxPrefiltered128(){return this._prefilteredCubemaps[0]}set skyboxPrefiltered64(e){this._prefilteredCubemaps[1]=e,this.updateShaders=!0}get skyboxPrefiltered64(){return this._prefilteredCubemaps[1]}set skyboxPrefiltered32(e){this._prefilteredCubemaps[2]=e,this.updateShaders=!0}get skyboxPrefiltered32(){return this._prefilteredCubemaps[2]}set skyboxPrefiltered16(e){this._prefilteredCubemaps[3]=e,this.updateShaders=!0}get skyboxPrefiltered16(){return this._prefilteredCubemaps[3]}set skyboxPrefiltered8(e){this._prefilteredCubemaps[4]=e,this.updateShaders=!0}get skyboxPrefiltered8(){return this._prefilteredCubemaps[4]}set skyboxPrefiltered4(e){this._prefilteredCubemaps[5]=e,this.updateShaders=!0}get skyboxPrefiltered4(){return this._prefilteredCubemaps[5]}get models(){return this._models??(this._models=[]),this._models}};var tn=class{hasTangents=!1;shaderChunks=null;pass=0;alphaTest=!1;blendType=lt;separateAmbient=!1;screenSpace=!1;skin=!1;batch=!1;useInstancing=!1;useMorphPosition=!1;useMorphNormal=!1;useMorphTextureBasedInt=!1;nineSlicedMode=0;clusteredLightingEnabled=!0;clusteredLightingCookiesEnabled=!1;clusteredLightingShadowsEnabled=!1;clusteredLightingShadowType=0;clusteredLightingAreaLightsEnabled=!1;clusteredLightingAreaLightShapes=1<<Zs|1<<Qs|1<<Js;vertexColors=!1;useVertexColorGamma=!1;lightMapEnabled=!1;dirLightMapEnabled=!1;useHeights=!1;useNormals=!1;useClearCoatNormals=!1;useAo=!1;pixelSnap=!1;ambientSH=!1;ssao=!1;occludeSpecular=0;occludeSpecularFloat=!1;useMsdf=!1;msdfTextAttribute=!1;alphaToCoverage=!1;opacityFadesSpecular=!1;opacityDither=xt;opacityShadowDither=xt;cubeMapProjection=0;useSpecular=!1;useSpecularityFactor=!1;enableGGXSpecular=!1;fresnelModel=0;useRefraction=!1;useClearCoat=!1;useSheen=!1;useIridescence=!1;useDiffuseTransmission=!1;useMetalness=!1;useDynamicRefraction=!1;dispersion=!1;fog=bt;gamma=Rs;toneMap=-1;reflectionSource=Ot;reflectionEncoding=null;reflectionCubemapEncoding=null;ambientSource="constant";ambientEncoding=null;skyboxIntensity=1;useCubeMapRotation=!1;useSceneEnv=!1;lightMapWithoutAmbient=!1;lights=[];noShadow=!1;lightMaskDynamic=0;userAttributes={};linearDepth=!1;shadowCatcher=!1;useClipPlanes=!1};var xh=class n{static update(e,t,s,i,r,a,o){n.updateSharedOptions(e,t,s,r,a,i),n.updateMaterialOptions(e,t),n.updateEnvOptions(e,t,s,i),n.updateLightingOptions(e,t,s,r,o)}static updateSharedOptions(e,t,s,i,r,a){if(e.shaderChunks=t.shaderChunks,e.pass=r,e.linearDepth=r===Et||!!a?.sceneTextures.includes(Ds),e.alphaTest=t.alphaTest>0,e.blendType=t.blendType,e.screenSpace=i&&(i&yr)!==0,e.skin=i&&(i&ti)!==0,e.useInstancing=i&&(i&Jt)!==0,e.useMorphPosition=i&&(i&si)!==0,e.useMorphNormal=i&&(i&ii)!==0,e.useMorphTextureBasedInt=i&&(i&ri)!==0,e.hasTangents=i&&(i&Pr)!==0,e.useClipPlanes=i&&(i&Ps)!==0,e.nineSlicedMode=t.nineSlicedMode||yu,t.useLighting&&s.clusteredLightingEnabled){e.clusteredLightingEnabled=!0,e.clusteredLightingCookiesEnabled=s.lighting.cookiesEnabled,e.clusteredLightingShadowsEnabled=s.lighting.shadowsEnabled,e.clusteredLightingShadowType=s.lighting.shadowType;let o=s.lighting.areaLightShapes;e.clusteredLightingAreaLightsEnabled=o!==0,e.clusteredLightingAreaLightShapes=o}else e.clusteredLightingEnabled=!1,e.clusteredLightingCookiesEnabled=!1,e.clusteredLightingShadowsEnabled=!1,e.clusteredLightingAreaLightsEnabled=!1,e.clusteredLightingAreaLightShapes=0}static updateMaterialOptions(e,t){e.separateAmbient=!1,e.pixelSnap=t.pixelSnap,e.ambientSH=t.ambientSH,e.occludeSpecular=t.occludeSpecular,e.occludeSpecularFloat=!0,e.useMsdf=!1,e.msdfTextAttribute=!1,e.alphaToCoverage=t.alphaToCoverage,e.opacityFadesSpecular=t.opacityFadesSpecular,e.opacityDither=t.opacityDither,e.cubeMapProjection=yo,e.useSpecular=t.hasSpecular,e.useSpecularityFactor=t.hasSpecularityFactor,e.enableGGXSpecular=t.ggxSpecular,e.useAnisotropy=!1,e.fresnelModel=t.fresnelModel,e.useRefraction=t.hasRefraction,e.useClearCoat=t.hasClearCoat,e.useSheen=t.hasSheen,e.useIridescence=t.hasIridescence,e.useDiffuseTransmission=t.hasDiffuseTransmission,e.useMetalness=t.hasMetalness,e.useDynamicRefraction=t.dynamicRefraction,e.dispersion=t.hasDispersion,e.vertexColors=!1,e.lightMapEnabled=t.hasLighting,e.dirLightMapEnabled=t.dirLightMap,e.useHeights=t.hasHeights,e.useNormals=t.hasNormals,e.useClearCoatNormals=t.hasClearCoatNormals,e.useAo=t.hasAo}static updateEnvOptions(e,t,s,i){e.fog=t.useFog?i.fog:bt,e.gamma=i.shaderOutputGamma,e.toneMap=t.useTonemap?i.toneMapping:ys,t.useSkybox&&s.envAtlas&&s.skybox?(e.reflectionSource=Ra,e.reflectionEncoding=s.envAtlas.encoding,e.reflectionCubemapEncoding=s.skybox.encoding):t.useSkybox&&s.envAtlas?(e.reflectionSource=Aa,e.reflectionEncoding=s.envAtlas.encoding):t.useSkybox&&s.skybox?(e.reflectionSource=ya,e.reflectionEncoding=s.skybox.encoding):(e.reflectionSource=Ot,e.reflectionEncoding=null),t.ambientSH?(e.ambientSource=Po,e.ambientEncoding=null):e.reflectionSource!==Ot&&s.envAtlas?(e.ambientSource=Do,e.ambientEncoding=s.envAtlas.encoding):(e.ambientSource=Lo,e.ambientEncoding=null);let r=e.reflectionSource!==Ot;e.skyboxIntensity=r,e.useCubeMapRotation=r&&s._skyboxRotationShaderInclude}static updateLightingOptions(e,t,s,i,r){if(e.lightMapWithoutAmbient=!1,t.useLighting){let a=i?Ia(i):Se;e.lightMaskDynamic=!!(a&Se),e.lightMapWithoutAmbient=!1,e.lights=n.selectLights(r,a)}else e.lights=[];(e.lights.length===0&&!s.clusteredLightingEnabled||(i&Rr)!==0)&&(e.noShadow=!0)}static selectLights(e,t){let s=[];if(e){let i=e.slots;for(let r=0;r<i.length;r++){let a=i[r];a.mask&t&&(s[r]=a)}}return s}};var um={vertex_normal:Wt,vertex_tangent:hs,vertex_texCoord0:rr,vertex_texCoord1:ar,vertex_texCoord2:or,vertex_texCoord3:nr,vertex_texCoord4:lr,vertex_texCoord5:cr,vertex_texCoord6:hr,vertex_texCoord7:lo,vertex_color:Qe,vertex_boneWeights:Xt,vertex_boneIndices:Yt},vh=class{varyingsCode="";device;options;shaderLanguage;vDefines=new Map;fDefines=new Map;includes=new Map;chunks=null;constructor(e,t,s=!0){this.device=e,this.options=t;let i=t.shaderChunks;if(this.shaderLanguage=e.shaderLanguage===b&&s&&(!i||i.useWGSL)?b:L,e.isWebGPU&&this.shaderLanguage===L&&e.hasTranspilers,this.attributes={vertex_position:k},t.userAttributes)for(let[a,o]of Object.entries(t.userAttributes))this.attributes[o]=a;let r=I.get(e,this.shaderLanguage);this.chunks=new Map(r),i&&(this.shaderLanguage===L?i.glsl:i.wgsl).forEach((o,l)=>{for(let c in um)um.hasOwnProperty(c)&&o.indexOf(c)>=0&&(this.attributes[c]=um[c]);this.chunks.set(l,o)}),this.shaderPassInfo=Xe.get(this.device).getByIndex(t.pass),this.shadowPass=this.shaderPassInfo.isShadow,this.lighting=t.lights.length>0||t.dirLightMapEnabled||t.clusteredLightingEnabled,this.reflections=t.reflectionSource!==Ot,this.needsNormal=this.lighting||this.reflections||t.useRefraction||t.useSpecular||t.ambientSH||t.useHeights||t.enableGGXSpecular||t.clusteredLightingEnabled&&!this.shadowPass||t.useClearCoatNormals,this.needsNormal=this.needsNormal&&!this.shadowPass,this.needsSceneColor=t.useDynamicRefraction,this.needsScreenSize=t.useDynamicRefraction,this.needsTransforms=t.useDynamicRefraction,this.vshader=null,this.fshader=null}fDefineSet(e,t,s=""){e&&this.fDefines.set(t,s)}sharedDefineSet(e,t,s=""){e&&(this.vDefines.set(t,s),this.fDefines.set(t,s))}generateVertexShader(e,t,s){let{options:i,vDefines:r,attributes:a}=this,o=new Map;if(o.set("vPositionW","vec3"),(i.nineSlicedMode===Fo||i.nineSlicedMode===Oo)&&r.set("NINESLICED",!0),this.options.linearDepth&&(r.set("LINEAR_DEPTH",!0),o.set("vLinearDepth","float")),i.useRefraction&&i.useDynamicRefraction&&this.shaderPassInfo.isForward&&(r.set("LIT_DYNAMIC_REFRACTION",!0),o.set("vModelScale","vec3")),(this.shaderPassInfo.isForward?i.opacityDither:i.opacityShadowDither)!==xt&&(this.sharedDefineSet(!0,"LIT_DITHER_ID",!0),o.set("vDitherId","float")),this.needsNormal&&r.set("NORMALS",!0),this.options.useInstancing){let u=I.get(this.device,this.shaderLanguage);this.chunks.get("transformInstancingVS")===u.get("transformInstancingVS")&&(a.instance_line1=fr,a.instance_line2=dr,a.instance_line3=ur,a.instance_line4=fs)}this.needsNormal&&(a.vertex_normal=Wt,o.set("vNormalW","vec3"),i.hasTangents&&(i.useHeights||i.useNormals||i.useClearCoatNormals||i.enableGGXSpecular)?(r.set("TANGENTS",!0),a.vertex_tangent=hs,o.set("vTangentW","vec3"),o.set("vBinormalW","vec3")):i.enableGGXSpecular&&(r.set("GGX_SPECULAR",!0),o.set("vObjectSpaceUpW","vec3")));let c=0,h=0;for(let u=0;u<e.length;u++)e[u]&&(r.set(`UV${u}`,!0),a[`vertex_texCoord${u}`]=`TEXCOORD${u}`,u>=2&&r.set(`{UV_SET_${c++}}`,u)),t[u]&&(r.set(`UV${u}_UNMODIFIED`,!0),o.set(`vUv${u}`,"vec2"),u>=2&&r.set(`{UV_VARYING_SET_${h++}}`,u));r.set("UV_SET_COUNT",c),r.set("UV_VARYING_SET_COUNT",h);let f=0,d=new Set;s.forEach(u=>{let{id:m,uv:p,name:_}=u,g=m+p*100;if(!d.has(g)){d.add(g),o.set(`vUV${p}_${m}`,"vec2");let T=`texture_${_}MapTransform`;r.set(`{TRANSFORM_NAME_${f}}`,T),r.set(`{TRANSFORM_UV_${f}}`,p),r.set(`{TRANSFORM_ID_${f}}`,m),f++}}),r.set("UV_TRANSFORMS_COUNT",f),i.vertexColors&&(a.vertex_color=Qe,r.set("VERTEX_COLOR",!0),o.set("vVertexColor","vec4"),i.useVertexColorGamma&&r.set("STD_VERTEX_COLOR_GAMMA","")),i.useMsdf&&i.msdfTextAttribute&&(a.vertex_outlineParameters=Td,a.vertex_shadowParameters=Ed,r.set("MSDF",!0)),(i.useMorphPosition||i.useMorphNormal)&&(this.sharedDefineSet(!0,"MORPHING",!0),this.sharedDefineSet(i.useMorphTextureBasedInt,"MORPHING_INT",!0),this.sharedDefineSet(i.useMorphPosition,"MORPHING_POSITION",!0),this.sharedDefineSet(i.useMorphNormal,"MORPHING_NORMAL",!0),a.morph_vertex_id=fs),i.skin&&(a.vertex_boneIndices=Yt,i.batch?this.sharedDefineSet(!0,"BATCH",!0):(a.vertex_boneWeights=Xt,this.sharedDefineSet(!0,"SKIN",!0))),this.sharedDefineSet(i.useInstancing,"INSTANCING",!0),this.sharedDefineSet(i.screenSpace,"SCREENSPACE",!0),i.pixelSnap&&r.set("PIXELSNAP",!0),o.forEach((u,m)=>{this.varyingsCode+=`#define VARYING_${m.toUpperCase()}
`,this.varyingsCode+=this.shaderLanguage===b?`varying ${m}: ${Dl.get(u)};
`:`varying ${u} ${m};
`}),this.includes.set("varyingsVS",this.varyingsCode),this.includes.set("varyingsPS",this.varyingsCode),this.vshader=`
						#include "litMainVS"
				`}_setupLightingDefines(e,t){let s=this.fDefines,i=this.options;if(this.fDefines.set("LIGHT_COUNT",i.lights.length),e&&s.set("AREA_LIGHTS",!0),t&&this.lighting){if(s.set("LIT_CLUSTERED_LIGHTS",!0),i.clusteredLightingCookiesEnabled&&s.set("CLUSTER_COOKIES",!0),i.clusteredLightingAreaLightsEnabled){s.set("CLUSTER_AREALIGHTS",!0);let r=i.clusteredLightingAreaLightShapes;r&1<<Zs&&s.set("CLUSTER_AREALIGHT_RECT",!0),r&1<<Qs&&s.set("CLUSTER_AREALIGHT_DISK",!0),r&1<<Js&&s.set("CLUSTER_AREALIGHT_SPHERE",!0)}if(i.lightMaskDynamic&&s.set("CLUSTER_MESH_DYNAMIC_LIGHTS",!0),i.clusteredLightingShadowsEnabled&&!i.noShadow){let r=Ke.get(i.clusteredLightingShadowType);s.set("CLUSTER_SHADOWS",!0),s.set(`SHADOW_KIND_${r.kind}`,!0),s.set(`CLUSTER_SHADOW_TYPE_${r.kind}`,!0)}}for(let r=0;r<i.lights.length;r++){let a=i.lights[r];if(!a)continue;let o=a._type;if(t&&o!==H)continue;let l=e&&a._shape?a._shape:St,c=a._shadowType,h=a.castShadows&&!i.noShadow,f=Ke.get(c);s.set(`LIGHT${r}`,!0),s.set(`LIGHT${r}TYPE`,`${uc[o]}`),s.set(`LIGHT${r}SHADOWTYPE`,`${f.name}`),s.set(`LIGHT${r}SHAPE`,`${Zp[l]}`),s.set(`LIGHT${r}FALLOFF`,`${Qp[a._falloffMode]}`),a.affectSpecularity&&s.set(`LIGHT${r}AFFECT_SPECULARITY`,!0),a._cookie&&(o===re&&!a._cookie._cubemap||o===ie&&a._cookie._cubemap)&&(s.set(`LIGHT${r}COOKIE`,!0),s.set(`{LIGHT${r}COOKIE_CHANNEL}`,a._cookieChannel),o===re&&(a._cookieTransform&&s.set(`LIGHT${r}COOKIE_TRANSFORM`,!0),a._cookieFalloff&&s.set(`LIGHT${r}COOKIE_FALLOFF`,!0))),h&&(s.set(`LIGHT${r}CASTSHADOW`,!0),f.pcf&&s.set(`LIGHT${r}SHADOW_PCF`,!0),a._normalOffsetBias&&!a._isVsm&&s.set(`LIGHT${r}_SHADOW_SAMPLE_NORMAL_OFFSET`,!0),o===H&&(s.set(`LIGHT${r}_SHADOW_SAMPLE_ORTHO`,!0),a.usesCascadeBlend&&s.set(`LIGHT${r}_SHADOW_CASCADE_BLEND`,!0),a.shadowCascadeCount>1&&s.set(`LIGHT${r}_SHADOW_CASCADES`,!0)),(f.pcf||f.pcss||this.device.isWebGPU)&&s.set(`LIGHT${r}_SHADOW_SAMPLE_SOURCE_ZBUFFER`,!0),o===ie&&s.set(`LIGHT${r}_SHADOW_SAMPLE_POINT`,!0)),h&&(s.set(`SHADOW_KIND_${f.kind}`,!0),o===H&&s.set("SHADOW_DIRECTIONAL",!0),a._isPcss&&s.set(o===H?"SHADOW_KIND_PCSS_DIRECTIONAL":"SHADOW_KIND_PCSS_LOCAL",!0))}}prepareForwardPass(e){let{options:t}=this,i=t.clusteredLightingEnabled&&t.clusteredLightingAreaLightsEnabled||t.lights.some(o=>o._shape&&o._shape!==St),r=!t.lightMapEnabled||t.lightMapWithoutAmbient,a=this.needsNormal&&(t.useNormals||t.useClearCoatNormals||t.useHeights||t.enableGGXSpecular);t.useSpecular&&(this.fDefineSet(!0,"LIT_SPECULAR"),this.fDefineSet(this.reflections,"LIT_REFLECTIONS"),this.fDefineSet(t.useClearCoat,"LIT_CLEARCOAT"),this.fDefineSet(t.fresnelModel>0,"LIT_SPECULAR_FRESNEL"),this.fDefineSet(t.useSheen,"LIT_SHEEN"),this.fDefineSet(t.useIridescence,"LIT_IRIDESCENCE")),this.fDefineSet(this.lighting&&t.useSpecular||this.reflections,"LIT_SPECULAR_OR_REFLECTION"),this.fDefineSet(this.needsSceneColor,"LIT_SCENE_COLOR"),this.fDefineSet(this.needsScreenSize,"LIT_SCREEN_SIZE"),this.fDefineSet(this.needsTransforms,"LIT_TRANSFORMS"),this.fDefineSet(this.needsNormal,"LIT_NEEDS_NORMAL"),this.fDefineSet(this.lighting,"LIT_LIGHTING"),this.fDefineSet(t.useMetalness,"LIT_METALNESS"),this.fDefineSet(t.enableGGXSpecular,"LIT_GGX_SPECULAR"),this.fDefineSet(t.useAnisotropy,"LIT_ANISOTROPY"),this.fDefineSet(t.useSpecularityFactor,"LIT_SPECULARITY_FACTOR"),this.fDefineSet(t.useCubeMapRotation,"CUBEMAP_ROTATION"),this.fDefineSet(t.occludeSpecularFloat,"LIT_OCCLUDE_SPECULAR_FLOAT"),this.fDefineSet(t.separateAmbient,"LIT_SEPARATE_AMBIENT"),this.fDefineSet(t.lightMapEnabled,"LIT_LIGHTMAP"),this.fDefineSet(t.dirLightMapEnabled,"LIT_DIR_LIGHTMAP"),this.fDefineSet(t.skyboxIntensity>0,"LIT_SKYBOX_INTENSITY"),this.fDefineSet(t.clusteredLightingShadowsEnabled,"LIT_CLUSTERED_SHADOWS"),this.fDefineSet(t.clusteredLightingAreaLightsEnabled,"LIT_CLUSTERED_AREA_LIGHTS"),this.fDefineSet(a,"LIT_TBN"),this.fDefineSet(r,"LIT_ADD_AMBIENT"),this.fDefineSet(t.hasTangents,"LIT_TANGENTS"),this.fDefineSet(t.useNormals,"LIT_USE_NORMALS"),this.fDefineSet(t.useClearCoatNormals,"LIT_USE_CLEARCOAT_NORMALS"),this.fDefineSet(t.useRefraction,"LIT_REFRACTION"),this.fDefineSet(t.useDynamicRefraction,"LIT_DYNAMIC_REFRACTION"),this.fDefineSet(t.dispersion,"LIT_DISPERSION"),this.fDefineSet(t.useDiffuseTransmission,"LIT_DIFFUSE_TRANSMISSION"),this.fDefineSet(t.useHeights,"LIT_HEIGHTS"),this.fDefineSet(t.opacityFadesSpecular,"LIT_OPACITY_FADES_SPECULAR"),this.fDefineSet(t.alphaToCoverage,"LIT_ALPHA_TO_COVERAGE"),this.fDefineSet(t.alphaTest,"LIT_ALPHA_TEST"),this.fDefineSet(t.useMsdf,"LIT_MSDF"),this.fDefineSet(t.ssao,"LIT_SSAO"),this.fDefineSet(t.useAo,"LIT_AO"),this.fDefineSet(t.msdfTextAttribute,"LIT_MSDF_TEXT_ATTRIBUTE"),this.fDefineSet(t.shadowCatcher,"LIT_SHADOW_CATCHER"),this.fDefineSet(!0,"LIT_FRESNEL_MODEL",$p[t.fresnelModel]),this.fDefineSet(!0,"LIT_NONE_SLICE_MODE",o_[t.nineSlicedMode]),this.fDefineSet(!0,"LIT_BLEND_TYPE",qp[t.blendType]),this.fDefineSet(!0,"LIT_CUBEMAP_PROJECTION",e_[t.cubeMapProjection]),this.fDefineSet(!0,"LIT_OCCLUDE_SPECULAR",s_[t.occludeSpecular]),this.fDefineSet(!0,"LIT_REFLECTION_SOURCE",i_[t.reflectionSource]),this.fDefineSet(!0,"LIT_AMBIENT_SOURCE",r_[t.ambientSource]),this.fDefineSet(!0,"{lightingUv}",e??""),this.fDefineSet(!0,"{reflectionDecode}",At.decodeFunc(t.reflectionEncoding)),this.fDefineSet(!0,"{reflectionCubemapDecode}",At.decodeFunc(t.reflectionCubemapEncoding)),this.fDefineSet(!0,"{ambientDecode}",At.decodeFunc(t.ambientEncoding)),this.fDefineSet(!0,"{LIT_ENV_ATLAS}",t.useSceneEnv?"scene_envAtlas":"texture_envAtlas"),this.fDefineSet(!0,"{LIT_ENV_CUBEMAP}",t.useSceneEnv?"scene_skybox":"texture_cubeMap"),this._setupLightingDefines(i,t.clusteredLightingEnabled)}preparePrepassPass(){let{options:e}=this;this.fDefineSet(e.alphaTest,"LIT_ALPHA_TEST"),this.fDefineSet(!0,"STD_OPACITY_DITHER",Ac[e.opacityShadowDither])}prepareShadowPass(){let{options:e}=this;this.fDefineSet(e.alphaTest,"LIT_ALPHA_TEST")}generateFragmentShader(e,t,s){let i=this.options;this.includes.set("frontendDeclPS",e??""),this.includes.set("frontendCodePS",t??""),this.fDefineSet(i.useClipPlanes,"CLIP_PLANES"),this.fDefineSet(i.useClipPlanes,"CLIP_PLANES_MESH"),i.pass===Dr||(i.pass===Et?this.preparePrepassPass():this.shadowPass?this.prepareShadowPass():this.prepareForwardPass(s)),this.fshader=`
						#include "litMainPS"
				`}};var mm={generateKey(n){return`lit${Object.keys(n).sort().map(e=>e==="shaderChunks"?n.shaderChunks?.key??"":e==="lights"?mm.generateLightsKey(n):e+n[e]).join(`
`)}`},generateLightsKey(n){let e=n.lights,t="lights:";for(let s=0;s<e.length;s++){let i=e[s];i&&(!n.clusteredLightingEnabled||i._type===H)&&(t+=`${s}:${i.key},`)}return t}};var Ha=class{defines=new Map;useDualSourceBlending=!1;forceUv1=!1;metalnessTint=!1;glossTint=!1;emissiveEncoding="linear";lightMapEncoding="linear";useInstanceLightMap=!1;vertexColorGamma=!1;packedNormal=!1;normalDetailPackedNormal=!1;clearCoatPackedNormal=!1;glossInvert=!1;sheenGlossInvert=!1;clearCoatGlossInvert=!1;useAO=!1;litOptions=new tn;get pass(){return this.litOptions.pass}};function Sg(n,e){n!=="pass"&&Object.defineProperty(Ha.prototype,n,{get:function(){return this.litOptions[e||n]},set:function(t){this.litOptions[e||n]=t}})}Sg("refraction","useRefraction");var ZP=new tn,gg=Object.getOwnPropertyNames(ZP);for(let n in gg)Sg(gg[n]);var it=new Map,pm=n=>Object.keys(n).filter(e=>e!=="litOptions").sort(),_m=class extends Ls{optionsContext=new Ha;optionsContextMin=new Ha;generateKey(e){let t;return e===this.optionsContextMin?(this.propsMin||(this.propsMin=pm(e)),t=this.propsMin):e===this.optionsContext?(this.props||(this.props=pm(e)),t=this.props):t=pm(e),`standard:
${Ls.definesHash(e.defines)}
${t.map(r=>r+e[r]).join(`
`)}${mm.generateKey(e.litOptions)}`}_getUvSourceExpression(e,t,s,i=!0){let r=s[e],a=s[t],o=s.litOptions.pass===Ui,l;return o&&s.litOptions.nineSlicedMode===Fo||o&&s.litOptions.nineSlicedMode===Oo?l="nineSlicedUv":(r===0?l=`vUv${a}`:l=`vUV${a}_${r}`,o&&i&&s.heightMap&&e!=="heightMapTransform"&&(l+=" + dUvOffset")),l}_validateMapChunk(e,t,s,i){}_addMapDefines(e,t,s,i,r,a,o=null,l=null){let c=`${t}Map`,h=t.toUpperCase(),f=`${c}Uv`,d=`${c}Identifier`,u=`${c}Transform`,m=`${c}Channel`,p=`${t}VertexColorChannel`,_=`${t}Tint`,g=`${t}VertexColor`,T=`${t}Mode`,E=`${t}Invert`,x=i[_],v=i[g],C=i[c],A=i[d],y=i[T],P=r.get(s);if(C){e.set(`STD_${h}_TEXTURE`,"");let B=this._getUvSourceExpression(u,f,i);e.set(`{STD_${h}_TEXTURE_UV}`,B);let U=i[m];U&&e.set(`{STD_${h}_TEXTURE_CHANNEL}`,U);let K=`{STD_${h}_TEXTURE_NAME}`;if(P.includes(K)){let O=l;if(O)e.set(`STD_${h}_TEXTURE_ALLOCATE`,"");else{O=`texture_${c}`;let j=a[A];j?O=j:(a[A]=O,e.set(`STD_${h}_TEXTURE_ALLOCATE`,""))}e.set(K,O)}if(o){let O=i[m]==="aaa"?"passThrough":At.decodeFunc(o);e.set(`{STD_${h}_TEXTURE_DECODE}`,O)}}v&&(e.set(`STD_${h}_VERTEX`,""),e.set(`{STD_${h}_VERTEX_CHANNEL}`,i[p])),y&&e.set(`{STD_${h}_DETAILMODE}`,y),x&&e.set(`STD_${h}_CONSTANT`,""),i[E]&&e.set(`STD_${h}_INVERT`,"")}_correctChannel(e,t,s){let i=s.get(e);if(i>0){if(i<t.length)return t.substring(0,i);if(i>t.length){let r=t,a=r.charAt(r.length-1),o=i-r.length;for(let l=0;l<o;l++)r+=a;return r}return t}}createVertexShader(e,t){let s=[],i=[],r=[];for(let o of it.keys()){let l=`${o}Map`;if(t[`${o}VertexColor`]){let c=`${o}VertexColorChannel`;t[c]=this._correctChannel(o,t[c],it)}if(t[l]){let c=`${l}Channel`,h=`${l}Transform`,f=`${l}Uv`;t[f]=Math.min(t[f],7),t[c]=this._correctChannel(o,t[c],it);let d=t[f];s[d]=!0,i[d]=i[d]||t[l]&&!t[h],t[h]&&r.push({name:o,id:t[h],uv:t[f]})}}t.forceUv1&&(s[1]=!0,i[1]=i[1]!==void 0?i[1]:!0),e.generateVertexShader(s,i,r)}prepareFragmentDefines(e,t,s){let i=(r,a,o="")=>{r&&t.set(a,o)};i(e.lightMap,"STD_LIGHTMAP",""),i(e.lightVertexColor,"STD_LIGHT_VERTEX_COLOR",""),i(e.dirLightMap&&e.litOptions.useSpecular,"STD_LIGHTMAP_DIR",""),i(e.heightMap,"STD_HEIGHT_MAP",""),i(!0,"STD_PARALLAX",m_[e.parallaxMode??Lr]),i(e.parallaxSelfShadow,"STD_PARALLAX_SELF_SHADOW",""),i(e.useSpecularColor,"STD_SPECULAR_COLOR",""),i(e.useSpecularColor&&(e.litOptions.useSpecular||e.litOptions.useRefraction),"STD_SPECULAR_CONSTANT",""),i(e.aoMap||e.aoVertexColor||e.useAO,"STD_AO",""),i(!0,"STD_OPACITY_DITHER",Ac[s.isForward?e.litOptions.opacityDither:e.litOptions.opacityShadowDither])}createShaderDefinition(e,t){let s=Xe.get(e).getByIndex(t.litOptions.pass),i=s.isForward,r=new vh(e,t.litOptions);this.createVertexShader(r,t);let a={},o=r.fDefines;this.prepareFragmentDefines(t,o,s);let l="";if(i){if(t.heightMap&&this._addMapDefines(o,"height","parallaxPS",t,r.chunks,a),(t.litOptions.blendType!==lt||t.litOptions.alphaTest||t.litOptions.alphaToCoverage||t.litOptions.opacityDither!==xt)&&this._addMapDefines(o,"opacity","opacityPS",t,r.chunks,a),r.needsNormal){if((t.normalMap||t.clearCoatNormalMap||t.heightMap)&&!t.litOptions.hasTangents){let d=t.normalMap?"normalMap":t.clearCoatNormalMap?"clearCoatNormalMap":"heightMap";l=this._getUvSourceExpression(`${d}Transform`,`${d}Uv`,t,!1)}this._addMapDefines(o,"normalDetail","normalMapPS",t,r.chunks,a,t.normalDetailPackedNormal?"xy":"xyz"),this._addMapDefines(o,"normal","normalMapPS",t,r.chunks,a,t.packedNormal?"xy":"xyz")}if(t.diffuseDetail&&this._addMapDefines(o,"diffuseDetail","diffusePS",t,r.chunks,a,t.diffuseDetailEncoding),this._addMapDefines(o,"diffuse","diffusePS",t,r.chunks,a,t.diffuseEncoding),t.litOptions.useDiffuseTransmission&&(this._addMapDefines(o,"diffuseTransmission","diffuseTransmissionPS",t,r.chunks,a),this._addMapDefines(o,"diffuseTransmissionColor","diffuseTransmissionColorPS",t,r.chunks,a,t.diffuseTransmissionColorEncoding)),t.litOptions.useRefraction&&(this._addMapDefines(o,"refraction","transmissionPS",t,r.chunks,a),this._addMapDefines(o,"thickness","thicknessPS",t,r.chunks,a),t.litOptions.useMetalness||this._addMapDefines(o,"ior","iorPS",t,r.chunks,a)),t.litOptions.useIridescence&&(this._addMapDefines(o,"iridescence","iridescencePS",t,r.chunks,a),this._addMapDefines(o,"iridescenceThickness","iridescenceThicknessPS",t,r.chunks,a)),(r.lighting&&t.litOptions.useSpecular||r.reflections||t.litOptions.useRefraction)&&(t.litOptions.useSheen&&(this._addMapDefines(o,"sheen","sheenPS",t,r.chunks,a,t.sheenEncoding),this._addMapDefines(o,"sheenGloss","sheenGlossPS",t,r.chunks,a)),t.litOptions.useMetalness&&(this._addMapDefines(o,"metalness","metalnessPS",t,r.chunks,a),this._addMapDefines(o,"ior","iorPS",t,r.chunks,a)),t.litOptions.useSpecularityFactor&&this._addMapDefines(o,"specularityFactor","specularityFactorPS",t,r.chunks,a),t.useSpecularColor&&this._addMapDefines(o,"specular","specularPS",t,r.chunks,a,t.specularEncoding),this._addMapDefines(o,"gloss","glossPS",t,r.chunks,a)),t.aoDetail&&this._addMapDefines(o,"aoDetail","aoPS",t,r.chunks,a),(t.aoMap||t.aoVertexColor||t.useAO)&&this._addMapDefines(o,"ao","aoPS",t,r.chunks,a),this._addMapDefines(o,"emissive","emissivePS",t,r.chunks,a,t.emissiveEncoding),t.litOptions.useClearCoat&&(this._addMapDefines(o,"clearCoat","clearCoatPS",t,r.chunks,a),this._addMapDefines(o,"clearCoatGloss","clearCoatGlossPS",t,r.chunks,a),this._addMapDefines(o,"clearCoatNormal","clearCoatNormalPS",t,r.chunks,a,t.clearCoatPackedNormal?"xy":"xyz")),t.litOptions.enableGGXSpecular&&this._addMapDefines(o,"anisotropy","anisotropyPS",t,r.chunks,a),t.lightMap||t.lightVertexColor){let d=t.useInstanceLightMap?Rc[0]:null;this._addMapDefines(o,"light","lightmapPS",t,r.chunks,a,t.lightMapEncoding,d)}}else{let d=t.litOptions.opacityShadowDither;(t.litOptions.alphaTest||d)&&this._addMapDefines(o,"opacity","opacityPS",t,r.chunks,a)}r.generateFragmentShader(r.chunks.get("stdDeclarationPS"),r.chunks.get("stdFrontEndPS"),l);let c=oi.merge(r.chunks,r.includes),h=r.vDefines;t.defines.forEach((d,u)=>h.set(u,d)),t.defines.forEach((d,u)=>o.set(u,d));let f=tt.createDefinition(e,{name:"StandardShader",attributes:r.attributes,shaderLanguage:r.shaderLanguage,vertexCode:r.vshader,fragmentCode:r.fshader,vertexIncludes:c,fragmentIncludes:c,fragmentDefines:o,vertexDefines:h,useDualSourceBlending:t.useDualSourceBlending});return r.shaderPassInfo.isForward&&(f.tag=_l),f}},Ch=new _m;var Ah=new D,X=class{name;backingName;uniformName;type;count;convert;key;constructor(e,t,s,i,r=0){this.name=e,this.backingName=`_${e}`,this.uniformName=t,this.type=s,this.convert=i,this.count=r,this.key=`${t}:${s}:${r}`}},ji=(n,e,t)=>{Ah.linear(n),e[t]=Ah.r,e[t+1]=Ah.g,e[t+2]=Ah.b},ue=(n,e,t)=>{e[t]=n},gm=(n,e,t)=>{e[t]=n?1:0};var Rh=n=>{let e=new Map,t=new Map;for(let s of it.keys()){let i=n[`${s}Map`];if(i){let r=t.get(i.id);r===void 0?(t.set(i.id,s),e.set(s,s)):e.set(s,r)}}return e},Tg=n=>{let e="";return Rh(n).forEach((t,s)=>{t!==s&&(e+=`${s}:${t};`)}),e},Eg=n=>{let e=[];return Rh(n).forEach((t,s)=>{if(t===s){let i=`texture_${s}Map`;e.push({name:i,samplerName:`${i}Sampler`,mapName:`${s}Map`})}}),e};var xg=new Map,vg=new Map,Sm=n=>{let e=xg.get(n);if(!e){e=[0,1].map(t=>new X(`${n}MapTransform`,`texture_${n}MapTransform${t}`,Q,(s,i,r,a)=>{a._mapTransforms.write(n,t,i,r)})),xg.set(n,e);for(let t of e)vg.set(t.uniformName,n)}return e},QP=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5],yh=class{_dirty=!0;_mutable=!1;_ids=new Map;_states=new Map;_values=new Map;_descriptors=null;reset(){this._ids.clear(),this._states.clear(),this._values.clear(),this._descriptors=null,this._dirty=!0,this._mutable=!1}markDirty(){this._dirty=!0}markMutable(){this._dirty=!0,this._mutable=!0}getDescriptors(e){let t=this._descriptors;if(!t){t=e;for(let s of it.keys())this._states.get(s)?.[0]===1&&(t===e&&(t=e.slice()),t.push(...Sm(s)));this._descriptors=t}return t}getUniformProperty(e){let t=vg.get(e);if(t===void 0||this._states.get(t)?.[0]!==1)return null;let s=Sm(t);return s[0].uniformName===e?s[0]:s[1]}write(e,t,s,i){let r=this._values.get(e),a=t*3;s[i]=r[a],s[i+1]=r[a+1],s[i+2]=r[a+2]}update(e){if(!this._dirty&&!this._mutable)return!1;this._dirty=!1;let t=!1,s=!1;for(let i of it.keys()){let r=e[`_${i}Map`]?1:0,a=e[`_${i}MapUv`],o=e[`_${i}MapTiling`],l=e[`_${i}MapOffset`],c=e[`_${i}MapRotation`],h=this._states.get(i);if(h||(h=new Float64Array(7),h[0]=-1,this._states.set(i,h)),(h[0]!==r||r&&(h[1]!==a||h[2]!==o.x||h[3]!==o.y||h[4]!==l.x||h[5]!==l.y||h[6]!==c))&&(h[0]===1!=(r===1)&&(s=!0),h[0]=r,h[1]=a,h[2]=o.x,h[3]=o.y,h[4]=l.x,h[5]=l.y,h[6]=c,t=!0,r)){this._compute(i,o,l,c);let f=Sm(i);e._markPropertyModified(f[0]),e._markPropertyModified(f[1])}}return s&&(this._descriptors=null,e._markLayoutDirty()),t?this._updateIds():!1}collectUnapplied(e,t){if(!(!this._dirty&&!this._mutable))for(let s of it.keys()){let i=this._states.get(s),r=e[`_${s}Map`]?1:0;if(!i||i[0]!==r)t.push(`${s}Map`);else if(r){i[1]!==e[`_${s}MapUv`]&&t.push(`${s}MapUv`);let a=e[`_${s}MapTiling`];(i[2]!==a.x||i[3]!==a.y)&&t.push(`${s}MapTiling`);let o=e[`_${s}MapOffset`];(i[4]!==o.x||i[5]!==o.y)&&t.push(`${s}MapOffset`),i[6]!==e[`_${s}MapRotation`]&&t.push(`${s}MapRotation`)}}}_compute(e,t,s,i){let r=this._values.get(e);r||(r=new Float32Array(6),this._values.set(e,r));let a=Math.cos(i*R.DEG_TO_RAD),o=Math.sin(i*R.DEG_TO_RAD);r[0]=a*t.x,r[1]=-o*t.y,r[2]=s.x,r[3]=o*t.x,r[4]=a*t.y,r[5]=1-t.y-s.y}_updateIds(){let e=[],t=this._ids,s=new Map,i=!1,r=1;for(let a of it.keys()){let o=0,l=this._states.get(a),c=l[2]===1&&l[3]===1&&l[4]===0&&l[5]===0&&l[6]===0;if(l[0]===1&&!c){let h=this._values.get(a),f=l[1],d=e[f]??(e[f]=[]),u;for(let m=0;m<d.length;m++)if(QP(d[m].transform,h)){u=d[m];break}u?o=u.id:(o=r,d.push({id:o,transform:h}))}s.set(a,o),i||(i=(t.get(a)??0)!==o),r++}return this._ids=s,i}getId(e){return this._ids.get(e)??0}};var JP=n=>n.r!==0||n.g!==0||n.b!==0,Ph=class{updateMinRef(e,t,s,i,r,a,o,l=!1){this._updateSharedOptions(e,t,s,i,r),this._updateMinOptions(e,s,r,l),this._updateUVOptions(e,s,i,o,!0)}updateRef(e,t,s,i,r,a,o,l){this._updateSharedOptions(e,t,i,r,a,s),this._updateEnvOptions(e,i,t,s),this._updateMaterialOptions(e,i,t),e.litOptions.hasTangents=r&&(r&Pr)!==0,this._updateLightOptions(e,t,i,r,o),this._updateUVOptions(e,i,r,l,!1,s)}_updateSharedOptions(e,t,s,i,r,a){if(e.forceUv1=s.forceUv1,e.litOptions.linearDepth=r===Et||!!a?.sceneTextures.includes(Ds),s.userAttributes&&(e.litOptions.userAttributes=Object.fromEntries(s.userAttributes.entries())),e.litOptions.shaderChunks=s.shaderChunks,e.litOptions.pass=r,e.litOptions.alphaTest=s.alphaTest>0,e.litOptions.blendType=s.blendType,e.litOptions.screenSpace=i&&(i&yr)!==0,e.litOptions.skin=i&&(i&ti)!==0,e.litOptions.batch=i&&(i&Bi)!==0,e.litOptions.useInstancing=i&&(i&Jt)!==0,e.litOptions.useMorphPosition=i&&(i&si)!==0,e.litOptions.useMorphNormal=i&&(i&ii)!==0,e.litOptions.useMorphTextureBasedInt=i&&(i&ri)!==0,e.litOptions.useClipPlanes=i&&(i&Ps)!==0,e.litOptions.nineSlicedMode=s.nineSlicedMode||0,t.clusteredLightingEnabled&&s.useLighting){e.litOptions.clusteredLightingEnabled=!0,e.litOptions.clusteredLightingCookiesEnabled=t.lighting.cookiesEnabled,e.litOptions.clusteredLightingShadowsEnabled=t.lighting.shadowsEnabled,e.litOptions.clusteredLightingShadowType=t.lighting.shadowType;let o=t.lighting.areaLightShapes;e.litOptions.clusteredLightingAreaLightsEnabled=o!==0,e.litOptions.clusteredLightingAreaLightShapes=o}else e.litOptions.clusteredLightingEnabled=!1,e.litOptions.clusteredLightingCookiesEnabled=!1,e.litOptions.clusteredLightingShadowsEnabled=!1,e.litOptions.clusteredLightingAreaLightsEnabled=!1,e.litOptions.clusteredLightingAreaLightShapes=0}_updateUVOptions(e,t,s,i,r,a){let o=(s&Io)!==0;e.litOptions.vertexColors=!1;let l=t.textureIdentifiers;for(let c of it.keys())this._updateTexOptions(e,t,c,i,o,r,l);e.litOptions.ssao=a?.ssaoEnabled,e.useAO=e.litOptions.ssao,e.litOptions.lightMapEnabled=e.lightMap||e.lightVertexColor,e.litOptions.dirLightMapEnabled=e.dirLightMap,e.litOptions.useHeights=e.heightMap,e.parallaxMode=e.heightMap?t.parallaxMode:Lr,e.parallaxSelfShadow=e.parallaxMode===Lu&&t.parallaxShadowSamples>0,e.litOptions.useNormals=e.normalMap,e.litOptions.useClearCoatNormals=e.clearCoatNormalMap,e.litOptions.useAo=e.aoMap||e.aoVertexColor||e.litOptions.ssao}_updateTexOptions(e,t,s,i,r,a,o){let l=s==="opacity";if(!a||l){let c=`${s}Map`,h=`${s}VertexColor`,f=`${s}VertexColorChannel`,d=`${c}Channel`,u=`${c}Transform`,m=`${c}Uv`,p=`${c}Identifier`,_=s==="light"&&e.useInstanceLightMap;if(s!=="light"&&(e[c]=!1,e[p]=void 0,e[d]="",e[u]=0,e[m]=0),e[h]=!1,e[f]="",l&&t.blendType===lt&&t.alphaTest===0&&!t.alphaToCoverage&&t.opacityDither===xt)return;s!=="height"&&t[h]&&r&&(e[h]=t[h],e[f]=t[f],e.litOptions.vertexColors=!0),!_&&t[c]&&i?.hasUv(t[m])&&(e[c]=!!t[c],e[p]=o.get(s)??s,e[u]=t._getMapTransformId(s),e[d]=t[d],e[m]=t[m])}}_updateMinOptions(e,t,s,i){let r=s===Et;e.litOptions.opacityShadowDither=r?t.opacityDither:t.opacityShadowDither,e.litOptions.lights=[],i&&(e.litOptions.blendType=lt,e.litOptions.clusteredLightingEnabled=!1,e.litOptions.clusteredLightingCookiesEnabled=!1,e.litOptions.clusteredLightingShadowsEnabled=!1,e.litOptions.clusteredLightingAreaLightsEnabled=!1)}_updateMaterialOptions(e,t,s){let i=!!(t.useMetalness||t.specularMap||t.sphereMap||t.cubeMap||t.planarReflectionMap||JP(t.specular)||t.specularityFactor>0&&t.useMetalness||t.enableGGXSpecular||t.clearCoat>0),r=!t.useMetalness||t.useMetalnessSpecularColor,a=i&&t.useMetalnessSpecularColor,o=h=>h?h.format===ro||h.type===co:!1;e.metalnessTint=t.useMetalness,e.glossTint=!0,e.iorTint=!0,e.refractionTint=!0,e.thicknessTint=!0,e.iridescenceTint=!0,e.specularityFactorTint=a,e.diffuseEncoding=t.diffuseMap?.encoding,e.diffuseDetailEncoding=t.diffuseDetailMap?.encoding,e.emissiveEncoding=t.emissiveMap?.encoding,e.lightMapEncoding=t.lightMap?.encoding,e.packedNormal=o(t.normalMap),e.specularEncoding=t.specularMap?.encoding,e.sheenEncoding=t.sheenMap?.encoding,e.diffuseTransmissionColorEncoding=t.diffuseTransmissionColorMap?.encoding,e.aoDetail=!!t.aoDetailMap,e.diffuseDetail=!!t.diffuseDetailMap,e.normalDetail=!!t.normalMap,e.normalDetailPackedNormal=o(t.normalDetailMap),e.diffuseDetailMode=t.diffuseDetailMode,e.aoDetailMode=t.aoDetailMode,e.clearCoatPackedNormal=o(t.clearCoatNormalMap),e.glossInvert=t.glossInvert,e.sheenGlossInvert=t.sheenGlossInvert,e.clearCoatGlossInvert=t.clearCoatGlossInvert,e.useSpecularColor=r,e.litOptions.separateAmbient=!1,e.litOptions.pixelSnap=t.pixelSnap,e.litOptions.ambientSH=!!t.ambientSH,e.litOptions.occludeSpecular=t.occludeSpecular,e.litOptions.occludeSpecularFloat=!0,e.litOptions.useMsdf=!!t.msdfMap,e.litOptions.msdfTextAttribute=!!t.msdfTextAttribute,e.litOptions.alphaToCoverage=t.alphaToCoverage,e.litOptions.opacityFadesSpecular=t.opacityFadesSpecular,e.litOptions.opacityDither=t.opacityDither,e.litOptions.cubeMapProjection=t.cubeMapProjection,e.litOptions.useSpecular=i,e.litOptions.useSpecularityFactor=(a||!!t.specularityFactorMap)&&t.useMetalnessSpecularColor,e.litOptions.enableGGXSpecular=t.enableGGXSpecular,e.litOptions.useAnisotropy=t.enableGGXSpecular&&(t.anisotropyIntensity>0||!!t.anisotropyMap),e.litOptions.fresnelModel=Sa;let l=e.litOptions.reflectionSource,c=l!==Ot&&l!==_c;e.litOptions.useRefraction=(t.refraction||!!t.refractionMap)&&(t.useDynamicRefraction||c),e.litOptions.useClearCoat=!!t.clearCoat,e.litOptions.useSheen=t.useSheen,e.litOptions.useIridescence=t.useIridescence&&t.iridescence!==0,e.litOptions.useDiffuseTransmission=t.diffuseTransmission>0,e.litOptions.useMetalness=t.useMetalness,e.litOptions.useDynamicRefraction=t.useDynamicRefraction,e.litOptions.dispersion=t.dispersion>0,e.litOptions.shadowCatcher=t.shadowCatcher,e.litOptions.useVertexColorGamma=t.vertexColorGamma}_updateEnvOptions(e,t,s,i){e.litOptions.fog=t.useFog?i.fog:bt,e.litOptions.gamma=i.shaderOutputGamma,e.litOptions.toneMap=t.useTonemap?i.toneMapping:ys;let r=t.useSkybox&&!t.envAtlas&&!t.cubeMap&&!t.sphereMap,a=!1;if(t.planarReflectionMap?(e.litOptions.reflectionSource=_c,e.litOptions.reflectionEncoding=t.planarReflectionMap.encoding):t.envAtlas&&t.cubeMap?(e.litOptions.reflectionSource=Ra,e.litOptions.reflectionEncoding=t.envAtlas.encoding,e.litOptions.reflectionCubemapEncoding=t.cubeMap.encoding):t.envAtlas?(e.litOptions.reflectionSource=Aa,e.litOptions.reflectionEncoding=t.envAtlas.encoding):t.cubeMap?(e.litOptions.reflectionSource=ya,e.litOptions.reflectionEncoding=t.cubeMap.encoding):t.sphereMap?(e.litOptions.reflectionSource=_u,e.litOptions.reflectionEncoding=t.sphereMap.encoding):r&&s.envAtlas&&s.skybox?(e.litOptions.reflectionSource=Ra,e.litOptions.reflectionEncoding=s.envAtlas.encoding,e.litOptions.reflectionCubemapEncoding=s.skybox.encoding,a=!0):r&&s.envAtlas?(e.litOptions.reflectionSource=Aa,e.litOptions.reflectionEncoding=s.envAtlas.encoding,a=!0):r&&s.skybox?(e.litOptions.reflectionSource=ya,e.litOptions.reflectionEncoding=s.skybox.encoding,a=!0):(e.litOptions.reflectionSource=Ot,e.litOptions.reflectionEncoding=null),t.ambientSH)e.litOptions.ambientSource=Po,e.litOptions.ambientEncoding=null;else{let o=t.envAtlas||(r?s.envAtlas:null);o?(e.litOptions.ambientSource=Do,e.litOptions.ambientEncoding=o.encoding,a||(a=o!==t.envAtlas)):(e.litOptions.ambientSource=Lo,e.litOptions.ambientEncoding=null)}e.litOptions.skyboxIntensity=a,e.litOptions.useCubeMapRotation=a&&s._skyboxRotationShaderInclude,e.litOptions.useSceneEnv=a}_updateLightOptions(e,t,s,i,r){if(e.lightMap=!1,e.lightMapChannel="",e.lightMapUv=0,e.lightMapTransform=0,e.lightMapIdentifier=void 0,e.useInstanceLightMap=!1,e.litOptions.lightMapWithoutAmbient=!1,e.dirLightMap=!1,i&&(e.litOptions.noShadow=(i&Rr)!==0,(i&gc)!==0&&(e.lightMapEncoding=t.lightmapPixelFormat===q?"rgbm":"linear",e.lightMap=!0,e.lightMapChannel="rgb",e.lightMapUv=1,e.lightMapTransform=0,e.useInstanceLightMap=!0,(i&Sc)!==0&&(e.dirLightMap=!0),e.litOptions.lightMapWithoutAmbient=(i&Tc)===0)),s.useLighting){let a=i?Ia(i):Se;e.litOptions.lightMaskDynamic=!!(a&Se),e.litOptions.lights=xh.selectLights(r,a)}else e.litOptions.lights=[];e.litOptions.lights.length===0&&!t.clusteredLightingEnabled&&(e.litOptions.noShadow=!0)}};function Ce(n,e=!0,t=!0){let s={};return s[`${n}Map`]="texture",s[`${n}MapTiling`]="vec2",s[`${n}MapOffset`]="vec2",s[`${n}MapRotation`]="number",s[`${n}MapUv`]="number",e&&(s[`${n}MapChannel`]="string",t&&(s[`${n}VertexColor`]="boolean",s[`${n}VertexColorChannel`]="string")),s}var Dh={name:"string",chunks:"chunks",mappingFormat:"string",_engine:"boolean",ambient:"rgb",...Ce("ao"),...Ce("aoDetail",!0,!1),aoDetailMode:"string",aoIntensity:"number",diffuse:"rgb",...Ce("diffuse"),...Ce("diffuseDetail",!0,!1),diffuseDetailMode:"string",vertexColorGamma:"boolean",specular:"rgb",...Ce("specular"),occludeSpecular:"enum:occludeSpecular",specularityFactor:"number",...Ce("specularityFactor"),useMetalness:"boolean",metalness:"number",enableGGXSpecular:"boolean",metalnessTint:"boolean",...Ce("metalness"),useMetalnessSpecularColor:"boolean",anisotropyIntensity:"number",anisotropyRotation:"number",...Ce("anisotropy"),shininess:"number",gloss:"number",glossInvert:"boolean",...Ce("gloss"),clearCoat:"number",...Ce("clearCoat"),clearCoatGloss:"number",clearCoatGlossInvert:"boolean",...Ce("clearCoatGloss"),clearCoatBumpiness:"number",...Ce("clearCoatNormal",!1),useSheen:"boolean",sheen:"rgb",...Ce("sheen"),sheenGloss:"number",sheenGlossInvert:"boolean",...Ce("sheenGloss"),diffuseTransmission:"number",...Ce("diffuseTransmission"),diffuseTransmissionColor:"rgb",...Ce("diffuseTransmissionColor"),emissive:"rgb",...Ce("emissive"),emissiveIntensity:"number",...Ce("normal",!1),bumpiness:"number",...Ce("normalDetail",!1),normalDetailMapBumpiness:"number",...Ce("height",!0,!1),heightMapFactor:"number",heightMapBase:"number",parallaxMode:"string",parallaxSamples:"number",parallaxShadowSamples:"number",alphaToCoverage:"boolean",alphaTest:"number",alphaFade:"number",alphaDither:"number",opacity:"number",...Ce("opacity"),opacityFadesSpecular:"boolean",opacityDither:"string",opacityShadowDither:"string",reflectivity:"number",refraction:"number",refractionTint:"boolean",...Ce("refraction"),refractionIndex:"number",dispersion:"number",thickness:"number",thicknessTint:"boolean",...Ce("thickness"),attenuation:"rgb",attenuationDistance:"number",useDynamicRefraction:"boolean",sphereMap:"texture",cubeMap:"cubemap",cubeMapProjection:"number",cubeMapProjectionBox:"boundingbox",useIridescence:"boolean",iridescence:"number",iridescenceTint:"boolean",...Ce("iridescence"),iridescenceThicknessTint:"boolean",iridescenceThicknessMin:"number",iridescenceThicknessMax:"number",iridescenceRefractionIndex:"number",...Ce("iridescenceThickness"),...Ce("light"),depthTest:"boolean",depthFunc:"enum:depthFunc",depthWrite:"boolean",depthBias:"number",slopeDepthBias:"number",cull:"enum:cull",blendType:"enum:blendType",useFog:"boolean",useLighting:"boolean",useSkybox:"boolean",useTonemap:"boolean",envAtlas:"texture",twoSidedLighting:"boolean",flatShading:"boolean",shadowCatcher:"boolean"},sn=[];for(let n in Dh)Dh[n]==="texture"&&sn.push(n);var Tm=[];for(let n in Dh)Dh[n]==="cubemap"&&Tm.push(n);var on={},rn=new Set,eD=(n,e,t)=>{let s=n*R.DEG_TO_RAD;e[t]=Math.cos(s),e[t+1]=Math.sin(s)},tD=(n,e,t)=>{e[t]=n===0?0:1/n},sD=(n,e,t)=>{e[t]=n*.1},iD=(n,e,t,s)=>{let i=s._opacity;e[t]=i>0?(n??i)/i:1},rD=(n,e,t)=>{let s=n?n.getMin():S.ZERO;e[t]=s.x,e[t+1]=s.y,e[t+2]=s.z},aD=(n,e,t)=>{let s=n?n.getMax():S.ZERO;e[t]=s.x,e[t+1]=s.y,e[t+2]=s.z},z={diffuse:new X("diffuse","material_diffuse",Q,ji),emissive:new X("emissive","material_emissive",Q,ji),emissiveIntensity:new X("emissiveIntensity","material_emissiveIntensity",w,ue),ambient:new X("ambient","material_ambient",Q,ji),specular:new X("specular","material_specular",Q,ji),sheen:new X("sheen","material_sheen",Q,ji),attenuation:new X("attenuation","material_attenuation",Q,ji),diffuseTransmissionColor:new X("diffuseTransmissionColor","material_diffuseTransmissionColor",Q,ji),specularityFactor:new X("specularityFactor","material_specularityFactor",w,ue),sheenGloss:new X("sheenGloss","material_sheenGloss",w,ue),gloss:new X("gloss","material_gloss",w,ue),aoIntensity:new X("aoIntensity","material_aoIntensity",w,ue),heightMapBase:new X("heightMapBase","material_heightMapBase",w,ue),parallaxSamples:new X("parallaxSamples","material_parallaxSamples",w,ue),parallaxShadowSamples:new X("parallaxShadowSamples","material_parallaxShadowSamples",w,ue),opacity:new X("opacity","material_opacity",w,ue),alphaFade:new X("alphaFade","material_alphaFade",w,ue),bumpiness:new X("bumpiness","material_bumpiness",w,ue),normalDetailMapBumpiness:new X("normalDetailMapBumpiness","material_normalDetailMapBumpiness",w,ue),reflectivity:new X("reflectivity","material_reflectivity",w,ue),occludeSpecularIntensity:new X("occludeSpecularIntensity","material_occludeSpecularIntensity",w,ue),occludeDirect:new X("occludeDirect","material_occludeDirect",w,gm),twoSidedLighting:new X("twoSidedLighting","material_twoSidedLighting",w,gm),refraction:new X("refraction","material_refraction",w,ue),refractionIndex:new X("refractionIndex","material_refractionIndex",w,ue),dispersion:new X("dispersion","material_dispersion",w,ue),thickness:new X("thickness","material_thickness",w,ue),metalness:new X("metalness","material_metalness",w,ue),anisotropyIntensity:new X("anisotropyIntensity","material_anisotropyIntensity",w,ue),clearCoat:new X("clearCoat","material_clearCoat",w,ue),clearCoatGloss:new X("clearCoatGloss","material_clearCoatGloss",w,ue),clearCoatBumpiness:new X("clearCoatBumpiness","material_clearCoatBumpiness",w,ue),iridescence:new X("iridescence","material_iridescence",w,ue),iridescenceRefractionIndex:new X("iridescenceRefractionIndex","material_iridescenceRefractionIndex",w,ue),iridescenceThicknessMin:new X("iridescenceThicknessMin","material_iridescenceThicknessMin",w,ue),iridescenceThicknessMax:new X("iridescenceThicknessMax","material_iridescenceThicknessMax",w,ue),diffuseTransmission:new X("diffuseTransmission","material_diffuseTransmission",w,ue),anisotropyRotation:new X("anisotropyRotation","material_anisotropyRotation",Ye,eD),attenuationDistance:new X("attenuationDistance","material_invAttenuationDistance",w,tD),heightMapFactor:new X("heightMapFactor","material_heightMapFactor",w,sD),alphaDither:new X("alphaDither","material_alphaDitherScale",w,iD),envBoxMin:new X("cubeMapProjectionBox","envBoxMin",Q,rD),envBoxMax:new X("cubeMapProjectionBox","envBoxMax",Q,aD)},Cg=[z.envBoxMin,z.envBoxMax],Em=Object.values(z),oD=new Map(Em.map(n=>[n.uniformName,n])),Ag=n=>n.r===0&&n.g===0&&n.b===0,Os=class extends bs{_usesViewTextures=!0;static TEXTURE_PARAMETERS=sn;static CUBEMAP_PARAMETERS=Tm;userAttributes=new Map;_specularIsBlack;_textureSharing="";_sharingCheckedVersion=-1;_mapTransforms=new yh;_pendingCopies=null;_pendingSource=null;_planarReflectionMatrix;onUpdateShader;constructor(){super(),this._assetReferences={},this._activeParams=new Set,this.shaderOptBuilder=new Ph,this.reset(),this._specularIsBlack=Ag(this._specular)}reset(){Object.keys(on).forEach(e=>{this[`_${e}`]=on[e].value()}),this._mutableProperties?.clear();for(let e of Em)this._markPropertyModified(e);this._mapTransforms.reset(),this._markLayoutDirty()}get propertyDescriptors(){return this._mapTransforms.getDescriptors(Em)}get textureDescriptors(){return Eg(this)}get textureIdentifiers(){return Rh(this)}getUniformBufferProperty(e){return oD.get(e)??this._mapTransforms.getUniformProperty(e)}_collectUnappliedChanges(e){this._mapTransforms.collectUnapplied(this,e)}set diffuse(e){this._diffuse.equals(e)||(this._diffuse.copy(e),this._markPropertyModified(z.diffuse))}get diffuse(){return this._markPropertyMutable(z.diffuse,this._diffuse),this._diffuse}set emissive(e){this._emissive.equals(e)||(this._emissive.copy(e),this._markPropertyModified(z.emissive))}get emissive(){return this._markPropertyMutable(z.emissive,this._emissive),this._emissive}set emissiveIntensity(e){this._emissiveIntensity!==e&&(this._emissiveIntensity=e,this._markPropertyModified(z.emissiveIntensity))}get emissiveIntensity(){return this._emissiveIntensity}set ambient(e){this._ambient.equals(e)||(this._ambient.copy(e),this._markPropertyModified(z.ambient))}get ambient(){return this._markPropertyMutable(z.ambient,this._ambient),this._ambient}set specular(e){this._specular.equals(e)||(this._specular.copy(e),this._markPropertyModified(z.specular))}get specular(){return this._markPropertyMutable(z.specular,this._specular),this._specular}set sheen(e){this._sheen.equals(e)||(this._sheen.copy(e),this._markPropertyModified(z.sheen))}get sheen(){return this._markPropertyMutable(z.sheen,this._sheen),this._sheen}set attenuation(e){this._attenuation.equals(e)||(this._attenuation.copy(e),this._markPropertyModified(z.attenuation))}get attenuation(){return this._markPropertyMutable(z.attenuation,this._attenuation),this._attenuation}set specularityFactor(e){this._specularityFactor!==e&&(this._dirtyShader=this._dirtyShader||this._specularityFactor>0!=e>0,this._specularityFactor=e,this._markPropertyModified(z.specularityFactor))}get specularityFactor(){return this._specularityFactor}set sheenGloss(e){this._sheenGloss!==e&&(this._sheenGloss=e,this._markPropertyModified(z.sheenGloss))}get sheenGloss(){return this._sheenGloss}set gloss(e){this._gloss!==e&&(this._gloss=e,this._markPropertyModified(z.gloss))}get gloss(){return this._gloss}set aoIntensity(e){this._aoIntensity!==e&&(this._aoIntensity=e,this._markPropertyModified(z.aoIntensity))}get aoIntensity(){return this._aoIntensity}set heightMapBase(e){this._heightMapBase!==e&&(this._heightMapBase=e,this._markPropertyModified(z.heightMapBase))}get heightMapBase(){return this._heightMapBase}set parallaxSamples(e){this._parallaxSamples!==e&&(this._parallaxSamples=e,this._markPropertyModified(z.parallaxSamples))}get parallaxSamples(){return this._parallaxSamples}set parallaxShadowSamples(e){this._parallaxShadowSamples!==e&&(this._dirtyShader=this._dirtyShader||this._parallaxShadowSamples===0!=(e===0),this._parallaxShadowSamples=e,this._markPropertyModified(z.parallaxShadowSamples))}get parallaxShadowSamples(){return this._parallaxShadowSamples}set opacity(e){this._opacity!==e&&(this._opacity=e,this._markPropertyModified(z.opacity),this._markPropertyModified(z.alphaDither))}get opacity(){return this._opacity}set alphaFade(e){this._alphaFade!==e&&(this._alphaFade=e,this._markPropertyModified(z.alphaFade))}get alphaFade(){return this._alphaFade}set bumpiness(e){this._bumpiness!==e&&(this._bumpiness=e,this._markPropertyModified(z.bumpiness))}get bumpiness(){return this._bumpiness}set normalDetailMapBumpiness(e){this._normalDetailMapBumpiness!==e&&(this._normalDetailMapBumpiness=e,this._markPropertyModified(z.normalDetailMapBumpiness))}get normalDetailMapBumpiness(){return this._normalDetailMapBumpiness}set reflectivity(e){this._reflectivity!==e&&(this._reflectivity=e,this._markPropertyModified(z.reflectivity))}get reflectivity(){return this._reflectivity}set occludeSpecularIntensity(e){this._occludeSpecularIntensity!==e&&(this._occludeSpecularIntensity=e,this._markPropertyModified(z.occludeSpecularIntensity))}get occludeSpecularIntensity(){return this._occludeSpecularIntensity}set refraction(e){this._refraction!==e&&(this._dirtyShader=this._dirtyShader||this._refraction!==0!=(e!==0),this._refraction=e,this._markPropertyModified(z.refraction))}get refraction(){return this._refraction}set refractionIndex(e){this._refractionIndex!==e&&(this._refractionIndex=e,this._markPropertyModified(z.refractionIndex))}get refractionIndex(){return this._refractionIndex}set dispersion(e){this._dispersion!==e&&(this._dirtyShader=this._dirtyShader||this._dispersion>0!=e>0,this._dispersion=e,this._markPropertyModified(z.dispersion))}get dispersion(){return this._dispersion}set thickness(e){this._thickness!==e&&(this._thickness=e,this._markPropertyModified(z.thickness))}get thickness(){return this._thickness}set metalness(e){this._metalness!==e&&(this._metalness=e,this._markPropertyModified(z.metalness))}get metalness(){return this._metalness}set anisotropyIntensity(e){this._anisotropyIntensity!==e&&(this._dirtyShader=this._dirtyShader||this.enableGGXSpecular&&!this.anisotropyMap&&this._anisotropyIntensity>0!=e>0,this._anisotropyIntensity=e,this._markPropertyModified(z.anisotropyIntensity))}get anisotropyIntensity(){return this._anisotropyIntensity}set clearCoat(e){this._clearCoat!==e&&(this._dirtyShader=this._dirtyShader||this._clearCoat!==0!=(e!==0)||this._clearCoat>0!=e>0,this._clearCoat=e,this._markPropertyModified(z.clearCoat))}get clearCoat(){return this._clearCoat}set clearCoatGloss(e){this._clearCoatGloss!==e&&(this._clearCoatGloss=e,this._markPropertyModified(z.clearCoatGloss))}get clearCoatGloss(){return this._clearCoatGloss}set clearCoatBumpiness(e){this._clearCoatBumpiness!==e&&(this._clearCoatBumpiness=e,this._markPropertyModified(z.clearCoatBumpiness))}get clearCoatBumpiness(){return this._clearCoatBumpiness}set iridescence(e){this._iridescence!==e&&(this._dirtyShader=this._dirtyShader||this.useIridescence&&this._iridescence!==0!=(e!==0),this._iridescence=e,this._markPropertyModified(z.iridescence))}get iridescence(){return this._iridescence}set iridescenceRefractionIndex(e){this._iridescenceRefractionIndex!==e&&(this._iridescenceRefractionIndex=e,this._markPropertyModified(z.iridescenceRefractionIndex))}get iridescenceRefractionIndex(){return this._iridescenceRefractionIndex}set iridescenceThicknessMin(e){this._iridescenceThicknessMin!==e&&(this._iridescenceThicknessMin=e,this._markPropertyModified(z.iridescenceThicknessMin))}get iridescenceThicknessMin(){return this._iridescenceThicknessMin}set iridescenceThicknessMax(e){this._iridescenceThicknessMax!==e&&(this._iridescenceThicknessMax=e,this._markPropertyModified(z.iridescenceThicknessMax))}get iridescenceThicknessMax(){return this._iridescenceThicknessMax}set diffuseTransmission(e){this._diffuseTransmission!==e&&(this._dirtyShader=this._dirtyShader||this._diffuseTransmission>0!=e>0,this._diffuseTransmission=e,this._markPropertyModified(z.diffuseTransmission))}get diffuseTransmission(){return this._diffuseTransmission}set diffuseTransmissionColor(e){this._diffuseTransmissionColor.equals(e)||(this._diffuseTransmissionColor.copy(e),this._markPropertyModified(z.diffuseTransmissionColor))}get diffuseTransmissionColor(){return this._markPropertyMutable(z.diffuseTransmissionColor,this._diffuseTransmissionColor),this._diffuseTransmissionColor}set anisotropyRotation(e){this._anisotropyRotation!==e&&(this._anisotropyRotation=e,this._markPropertyModified(z.anisotropyRotation))}get anisotropyRotation(){return this._anisotropyRotation}set attenuationDistance(e){this._attenuationDistance!==e&&(this._attenuationDistance=e,this._markPropertyModified(z.attenuationDistance))}get attenuationDistance(){return this._attenuationDistance}set heightMapFactor(e){this._heightMapFactor!==e&&(this._heightMapFactor=e,this._markPropertyModified(z.heightMapFactor))}get heightMapFactor(){return this._heightMapFactor}set alphaDither(e){this._alphaDither!==e&&(this._alphaDither=e,this._markPropertyModified(z.alphaDither))}get alphaDither(){return this._alphaDither??this._opacity}set cubeMapProjectionBox(e){let t=this._cubeMapProjectionBox;if(e)if(t){if(t.equals(e))return;t.copy(e)}else this._cubeMapProjectionBox=e.clone();else{if(!t)return;this._cubeMapProjectionBox=null}for(let s of Cg)this._markPropertyModified(s),e||this._mutableProperties?.delete(s)}get cubeMapProjectionBox(){let e=this._cubeMapProjectionBox;if(e)for(let t of Cg)this._markPropertyMutable(t,e);return e}set planarReflectionMatrix(e){this._planarReflectionMatrix.copy(e)}get planarReflectionMatrix(){return this._planarReflectionMatrix}set alphaTest(e){let t=this._alphaTest;t!==e&&(this._dirtyShader=this._dirtyShader||t>0!=e>0||t===0!=(e===0),this._alphaTest=e)}get alphaTest(){return this._alphaTest}copy(e){super.copy(e),Object.keys(on).forEach(i=>{this[i]=on[i].copyFromBacking?e[`_${i}`]:e[i]}),this._alphaDither=e._alphaDither,this.userAttributes=new Map(e.userAttributes);let t=e._pendingCopies?e:e._pendingSource,s=t?._pendingCopies;return s?.add(new WeakRef(this)),this._pendingSource=s?t:null,this}update(){this._mapTransforms.update(this)&&(this._dirtyShader=!0);let e=Ag(this._specular);if(this._specularIsBlack!==e&&(this._specularIsBlack=e,this._dirtyShader=!0),this._sharingCheckedVersion!==this._textureAssignmentVersion){this._sharingCheckedVersion=this._textureAssignmentVersion;let t=Tg(this);this._textureSharing!==t&&(this._textureSharing=t,this._dirtyShader=!0)}super.update()}_getMapTransformId(e){return this._mapTransforms.getId(e)}setAttribute(e,t){this.userAttributes.set(t,e)}_setParameter(e,t){rn.add(e),this.setParameter(e,t)}_processParameters(){let e=this._activeParams;e.forEach(t=>{rn.has(t)||delete this.parameters[t]}),this._activeParams=rn,rn=e,rn.clear()}_updateMap(e){let t=`${e}Map`,s=this[t];s&&this._setParameter(`texture_${t}`,s)}updateUniforms(e,t){this._mapTransforms.update(this)&&(this._dirtyShader=!0);for(let s of it.keys())this._updateMap(s);this.ambientSH&&this._setParameter("ambientSH[0]",this.ambientSH),this.envAtlas&&this.cubeMap?(this._setParameter("texture_envAtlas",this.envAtlas),this._setParameter("texture_cubeMap",this.cubeMap)):this.envAtlas?this._setParameter("texture_envAtlas",this.envAtlas):this.cubeMap?this._setParameter("texture_cubeMap",this.cubeMap):this.sphereMap&&this._setParameter("texture_sphereMap",this.sphereMap),this.planarReflectionMap&&(this._setParameter("texture_planarReflectionMap",this.planarReflectionMap),this._setParameter("planarReflectionMatrix",this._planarReflectionMatrix.data),this._setParameter("planarReflectionMipmaps",this.planarReflectionMap.mipmaps?1:0)),this._processParameters(),super.updateUniforms(e,t)}getShaderVariant(e){let{device:t,scene:s,pass:i,objDefs:r,lightList:a,cameraShaderParams:o,vertexFormat:l}=e,c=Xe.get(t).getByIndex(i),h=c.defines.has("PCOUTLINE_PASS"),f=i===Dr||i===Et||c.isShadow||h,d=f?Ch.optionsContextMin:Ch.optionsContext;d.defines=W.getCoreDefines(this,e),f?this.shaderOptBuilder.updateMinRef(d,s,this,r,i,a,l,h):this.shaderOptBuilder.updateRef(d,s,o,this,r,i,a,l);let u=c.isForward&&this.blendState.usesDualSourceBlending;d.useDualSourceBlending=u,this.useFog||d.defines.set("FOG","NONE"),d.defines.set("TONEMAP",Ca[f?ys:d.litOptions.toneMap]),this.onUpdateShader&&(d=this.onUpdateShader(d)),d.useDualSourceBlending=u,d.litOptions.fresnelModel===hu&&(d.litOptions.fresnelModel=Sa);let m=new Vi(e.viewUniformFormat,e.vertexFormat,k_(e.viewUniformFormat)),p=zc(t,this.propertyDescriptors,this.getTextureDescriptors(t));m.uniformFormats[qs]=p.uniformBufferFormat,m.bindGroupFormats[qs]=p.bindGroupFormat;let _=ai(t);return _.register("standard",Ch),_.getProgram("standard",d,m,this.userId)}destroy(){for(let e in this._assetReferences)this._assetReferences[e]._unbind();this._assetReferences=null,this._pendingCopies=null,this._pendingSource=null,super.destroy()}set shininess(e){Object.assign(this,{gloss:e*.01})}get shininess(){return this.gloss*100}set useGammaTonemap(e){Object.assign(this,{useTonemap:e})}get useGammaTonemap(){return this.useTonemap}set anisotropy(e){Object.assign(this,{anisotropyIntensity:Math.abs(e),anisotropyRotation:e>=0?0:90})}get anisotropy(){let e=Math.sign(Math.cos(this.anisotropyRotation*R.DEG_TO_RAD*2));return this.anisotropyIntensity*e}},$=(n,e,t=!1)=>{on[n]={value:e,copyFromBacking:t}},xm=(n,e,t,s,i=!1)=>{Object.defineProperty(Os.prototype,n,{get:s||function(){return this[`_${n}`]},set:t}),$(n,e,i)},nD=n=>{let e=`_${n.name}`,t=n.dirtyShaderFunc||(()=>!0),s=n.onGet,i=n.onSet,r=function(o){let l=this[e];l!==o&&(this._dirtyShader=this._dirtyShader||t(l,o),this[e]=o,i?.call(this))},a=n.getterFunc||s&&function(){return s.call(this),this[e]};xm(n.name,()=>n.defaultValue,r,a,!!s)},lD=n=>{let e=`_${n.name}`,t=n.dirtyShaderFunc||(()=>!0),s=n.onGet,i=n.onSet,r=function(o){let l=this[e];l.equals(o)||(this._dirtyShader=this._dirtyShader||t(l,o),this[e]=l.copy(o),i?.call(this))},a=n.getterFunc||s&&function(){return s.call(this),this[e]};xm(n.name,()=>n.defaultValue.clone(),r,a,!!s)},Vt=n=>n.defaultValue&&n.defaultValue.clone?lD(n):nD(n),Lh=function(){this._mapTransforms.markDirty()},cD=function(){this._mapTransforms.markDirty(),this._textureAssignmentVersion++},Rg=function(){this._mapTransforms.markMutable()};function Te(n,e="rgb",t=!0,s=0){it.set(n,e.length||-1),Vt({name:`${n}Map`,defaultValue:null,dirtyShaderFunc:(i,r)=>!!i!=!!r||i&&(i.type!==r.type||i.format!==r.format),onSet:cD}),Vt({name:`${n}MapTiling`,defaultValue:new J(1,1),dirtyShaderFunc:()=>!1,onSet:Lh,onGet:Rg}),Vt({name:`${n}MapOffset`,defaultValue:new J(0,0),dirtyShaderFunc:()=>!1,onSet:Lh,onGet:Rg}),Vt({name:`${n}MapRotation`,defaultValue:0,dirtyShaderFunc:()=>!1,onSet:Lh}),Vt({name:`${n}MapUv`,defaultValue:s,onSet:Lh}),e&&(Vt({name:`${n}MapChannel`,defaultValue:e}),t&&(Vt({name:`${n}VertexColor`,defaultValue:!1}),Vt({name:`${n}VertexColorChannel`,defaultValue:e})))}var hD=(n,e)=>!!n!=!!e,Ih=(n,e)=>!!n!=!!e||!!n&&!!e&&n.encoding!==e.encoding;function an(n,e=hD){Vt({name:n,defaultValue:null,dirtyShaderFunc:e})}function Ee(n,e){Vt({name:n,defaultValue:e})}function fD(){$("diffuse",()=>new D(1,1,1),!0),$("emissive",()=>new D(0,0,0),!0),$("emissiveIntensity",()=>1),$("ambient",()=>new D(1,1,1),!0),$("specular",()=>new D(0,0,0),!0),$("sheen",()=>new D(1,1,1),!0),$("attenuation",()=>new D(1,1,1),!0),$("diffuseTransmissionColor",()=>new D(1,1,1),!0),$("specularityFactor",()=>1),$("sheenGloss",()=>0),$("gloss",()=>.25),$("aoIntensity",()=>1),$("heightMapBase",()=>.5),$("parallaxSamples",()=>16),$("parallaxShadowSamples",()=>0),$("opacity",()=>1),$("alphaFade",()=>1),$("bumpiness",()=>1),$("normalDetailMapBumpiness",()=>1),$("reflectivity",()=>1),$("occludeSpecularIntensity",()=>1),$("refraction",()=>0),$("refractionIndex",()=>1/1.5),$("dispersion",()=>0),$("thickness",()=>0),$("metalness",()=>1),$("anisotropyIntensity",()=>0),$("clearCoat",()=>0),$("clearCoatGloss",()=>1),$("clearCoatBumpiness",()=>1),$("iridescence",()=>0),$("iridescenceRefractionIndex",()=>1/1.5),$("iridescenceThicknessMin",()=>0),$("iridescenceThicknessMax",()=>0),$("diffuseTransmission",()=>0),$("anisotropyRotation",()=>0),$("attenuationDistance",()=>0),$("heightMapFactor",()=>1),$("alphaDither",()=>null),$("cubeMapProjectionBox",()=>null,!0),$("planarReflectionMatrix",()=>new M,!0),$("alphaTest",()=>0),an("ambientSH"),Ee("useMetalness",!1),Ee("useMetalnessSpecularColor",!1),Ee("useSheen",!1),Ee("enableGGXSpecular",!1),Vt({name:"occludeDirect",defaultValue:!1,dirtyShaderFunc:()=>!1,onSet:function(){this._markPropertyModified(z.occludeDirect)}}),Ee("opacityFadesSpecular",!0),Ee("occludeSpecular",pu),Ee("useDynamicRefraction",!1),Ee("cubeMapProjection",yo),Ee("useFog",!0),Ee("useLighting",!0),Ee("useTonemap",!0),Ee("useSkybox",!0),Ee("forceUv1",!1),Ee("pixelSnap",!1),Vt({name:"twoSidedLighting",defaultValue:!1,dirtyShaderFunc:()=>!1,onSet:function(){this._markPropertyModified(z.twoSidedLighting)}}),Ee("nineSlicedMode",void 0),Ee("msdfTextAttribute",!1),Ee("useIridescence",!1),Ee("glossInvert",!1),Ee("sheenGlossInvert",!1),Ee("clearCoatGlossInvert",!1),Ee("parallaxMode",Lr),Ee("opacityDither",xt),Ee("opacityShadowDither",xt),Ee("shadowCatcher",!1),Ee("vertexColorGamma",!1),Te("diffuse"),Te("specular"),Te("emissive"),Te("thickness","g"),Te("specularityFactor","g"),Te("normal",""),Te("metalness","g"),Te("gloss","g"),Te("opacity","a"),Te("refraction","g"),Te("height","g",!1),Te("ao","g"),Te("light","rgb",!0,1),Te("msdf",""),Te("diffuseDetail","rgb",!1),Te("normalDetail",""),Te("aoDetail","g",!1),Te("clearCoat","g"),Te("clearCoatGloss","g"),Te("clearCoatNormal",""),Te("sheen","rgb"),Te("sheenGloss","g"),Te("iridescence","g"),Te("iridescenceThickness","g"),Te("anisotropy",""),Te("diffuseTransmission","g"),Te("diffuseTransmissionColor","rgb"),Ee("diffuseDetailMode",mu),Ee("aoDetailMode",mu),an("cubeMap",Ih),an("sphereMap",Ih),an("envAtlas",Ih),an("planarReflectionMap",Ih);let n=function(){return this._prefilteredCubemaps},e=function(s){let i=this._prefilteredCubemaps;s=s||[];let r=!1,a=!0;for(let o=0;o<6;++o){let l=s[o]||null;i[o]!==l&&(i[o]=l,r=!0),a=a&&!!i[o]}r&&(a?this.envAtlas=Ga.generatePrefilteredAtlas(i,{target:this.envAtlas}):this.envAtlas&&(this.envAtlas.destroy(),this.envAtlas=null),this._dirtyShader=!0)},t=[null,null,null,null,null,null];xm("prefilteredCubemaps",()=>t.slice(),e,n)}fD();function ts(n,e){Object.defineProperty(Os.prototype,e,{get:function(){return this[n]},set:function(t){this[n]=t}})}function za(n){Object.defineProperty(Os.prototype,n,{get:function(){return!0},set:function(e){}})}za("sheenTint");za("diffuseTint");za("emissiveTint");za("ambientTint");za("specularTint");za("specularityFactorTint");ts("aoVertexColor","aoMapVertexColor");ts("diffuseVertexColor","diffuseMapVertexColor");ts("specularVertexColor","specularMapVertexColor");ts("emissiveVertexColor","emissiveMapVertexColor");ts("metalnessVertexColor","metalnessMapVertexColor");ts("glossVertexColor","glossMapVertexColor");ts("opacityVertexColor","opacityMapVertexColor");ts("lightVertexColor","lightMapVertexColor");ts("aoMapUv","aoUvSet");ts("sheenGloss","sheenGlossiness");ts("clearCoatGloss","clearCoatGlossiness");Object.defineProperty(Os.prototype,"fresnelModel",{get:function(){return Sa},set:function(n){}});var wh=class{processedCache=new Map;definitionsCache=new Map;_generators=new Map;constructor(e){this._device=e,this._isClearingCache=!1,e.on("destroy:shader",t=>{this.removeFromCache(t)})}destroy(){this.clearCache()}register(e,t){this._generators.has(e)||this._generators.set(e,t)}unregister(e){this._generators.has(e)&&this._generators.delete(e)}isRegistered(e){return this._generators.has(e)}generateShaderDefinition(e,t,s,i){let r=this.definitionsCache.get(s);if(!r){let a=this._device;r=e.createShaderDefinition(a,i),r.name=r.name??(i.pass?`${t}-pass:${i.pass}`:t),this.definitionsCache.set(s,r)}return r}getCachedShader(e){return this.processedCache.get(e)}setCachedShader(e,t){this.processedCache.set(e,t)}getProgram(e,t,s,i){let r=this._generators.get(e);if(!r)return null;let a=r.generateKey(t),o=Me(a),l=s.generateKey(this._device),c=Me(l),h=`${o}#${c}`,f=this.getCachedShader(h);if(!f){let d=this.generateShaderDefinition(r,e,o,t),u="",m;t.pass!==void 0&&(m=Xe.get(this._device).getByIndex(t.pass),u=`-${m.name}`),this._device.fire("shader:generate",{userMaterialId:i,shaderPassInfo:m,definition:d});let p={name:`${d.name}${u}-proc`,attributes:d.attributes,vshader:d.vshader,vincludes:d.vincludes,fincludes:d.fincludes,fshader:d.fshader,processingOptions:s,shaderLanguage:d.shaderLanguage,useDualSourceBlending:d.useDualSourceBlending,meshUniformBufferFormat:d.meshUniformBufferFormat,meshBindGroupFormat:d.meshBindGroupFormat};f=new As(this._device,p),this.setCachedShader(h,f)}return f}clearCache(){this._isClearingCache=!0,this.processedCache.forEach(e=>{e.destroy()}),this.processedCache.clear(),this._isClearingCache=!1}removeFromCache(e){this._isClearingCache||this.processedCache.forEach((t,s)=>{e===t&&this.processedCache.delete(s)})}};var yg="FILL_WINDOW",vm="KEEP_ASPECT",Cm="AUTO",Pg="FIXED";var Dg;function Ns(){return Dg}function Mh(n){Dg=n}var Lg=!1,Ig={app:null,createLoadingScreen(n){if(Lg)return;Lg=!0;let e=Ns();n(e)}};var nn=class extends Fe{children=[];constructor(e){super(e),this.name="FramePassMultiView"}addChild(e){this.children.push(e)}render(){if(!this.enabled)return;let e=this.device,t=e.xrSubImages,s=t?.length??0,i=this.children,r=i.length;if(s===0){for(let h=0;h<r;h++)i[h].render();return}let a=e.backBuffer?.impl,o=e.xrColorTexture,l=a?.assignedColorTexture??null,c=a?.colorAttachments?.[0]?.format??null;for(let h=0;h<s;h++){let f=t[h];e.xrCurrentViewIndex=h,e.xrColorTexture=f.colorTexture,e.xrColorTextureViewDescriptor=f.viewDescriptor,a?.assignColorTexture?.(f.colorTexture,f.viewFormat);for(let d=0;d<r;d++)i[d].render()}e.xrCurrentViewIndex=-1,e.xrColorTextureViewDescriptor=null,e.xrColorTexture=o??null,a&&l&&c&&a.assignedColorTexture!==l&&a.assignColorTexture(l,c)}};var bh=class{passes=[];renderTargetMap=new Map;multiview=null;beginMultiView(e){this.multiview=new nn(e)}endMultiView(){let e=this.multiview;if(this.multiview=null,!e)return;let t=e.children,s=0;for(let i=0;i<t.length;i++){let r=t[i];!r.perView&&!this._sharesTarget(t,r)?this.passes.push(r):t[s++]=r}t.length=s,s&&this.passes.push(e)}_sharesTarget(e,t){if(t.renderTarget===void 0)return!1;for(let s=0;s<e.length;s++){let i=e[s];if(i!==t&&!i.perView&&i.renderTarget===t.renderTarget)return!0}return!1}addPass(e){if(!e.enabled)return;e.frameUpdate();let t=e.internalBeforePasses;for(let r=0;r<t.length;r++)this.addPass(t[r]);let s=e.beforePasses;for(let r=0;r<s.length;r++)this.addPass(s[r]);e.enabled&&(this.multiview?this.multiview.addChild(e):this.passes.push(e));let i=e.afterPasses;for(let r=0;r<i.length;r++)this.addPass(i[r])}reset(){this.passes.length=0}compile(){this._compilePasses(this.passes);for(let e=0;e<this.passes.length;e++){let t=this.passes[e];t instanceof nn&&this._compilePasses(t.children)}}_compilePasses(e){let t=this.renderTargetMap;for(let s=0;s<e.length;s++){let i=e[s];i._skipStart=!1,i._skipEnd=!1;let r=i.renderTarget;if(r!==void 0&&i.executeEnabled){let a=t.get(r);if(a){let o=i.colorArrayOps.length;for(let l=0;l<o;l++)i.colorArrayOps[l].clear||(a.colorArrayOps[l].store=!0);i.depthStencilOps.clearDepth||(a.depthStencilOps.storeDepth=!0),i.depthStencilOps.clearStencil||(a.depthStencilOps.storeStencil=!0)}t.set(r,i)}}for(let s=0;s<e.length-1;s++){let i=e[s],r=i.renderTarget,a=e[s+1],o=a.renderTarget;r!==o||r===void 0||!i.executeEnabled||!a.executeEnabled||a.depthStencilOps.clearDepth||a.depthStencilOps.clearStencil||a.colorArrayOps.some(l=>l.clear)||i.afterPasses.length>0||a.beforePasses.length>0||a.internalBeforePasses.length>0||i.onAfter||a.onBefore||(i._skipEnd=!0,a._skipStart=!0)}t.clear()}precompile(){let e=this.passes;for(let t=0;t<e.length;t++){let s=e[t];s.enabled&&s.executeEnabled&&s.precompile()}}render(e){this.compile();let t=this.passes;for(let s=0;s<t.length;s++)t[s].render()}};var Am=class{constructor(e,t){this.texture0=e,this.texture1=t}destroy(){this.texture0?.destroy(),this.texture1?.destroy()}},wg=new de,Wa=class n{static createTexture(e,t,s,i=""){return new V(e,{name:`AreaLightLUT${i}`,width:s,height:s,format:t,addressU:1,addressV:1,type:at,magFilter:1,minFilter:0,anisotropy:1,mipmaps:!1})}static applyTextures(e,t,s){wg.remove(e),wg.get(e,()=>new Am(t,t===s?null:s)),e.scope.resolve("areaLightsLutTex1").setValue(t),e.scope.resolve("areaLightsLutTex2").setValue(s)}static createPlaceholder(e){let t=n.createTexture(e,Le,2,"placeholder");t.lock().fill(0),t.unlock(),n.applyTextures(e,t,t)}static set(e,t,s){function i(d,u,m){let p=n.createTexture(d,m,64);return p.lock().set(u),p.unlock(),p}function r(d){let u=d.length,m=new Uint16Array(u),p=Gt.float2Half;for(let _=0;_<u;_++)m[_]=p(d[_]);return m}let a=t,o=s,l=r(a),c=r(o),h=i(e,l,Le),f=i(e,c,Le);n.applyTextures(e,h,f)}};var Xa="en-US",Ya={en:"en-US",es:"es-ES",zh:"zh-CN","zh-HK":"zh-TW","zh-TW":"zh-HK","zh-MO":"zh-HK",fr:"fr-FR",de:"de-DE",it:"it-IT",ru:"ru-RU",ja:"ja-JP"},Mg="change";var Rm={};function $i(n,e){for(let t=0,s=n.length;t<s;t++)Rm[n[t]]=e}function Bs(n){let e=n.indexOf("-");return e!==-1?n.substring(0,e):n}function bg(n,e){let t=n.indexOf("-");return t!==-1?e+n.substring(t):e}function Fh(n,e){if(e[n])return n;let t=Ya[n];if(t&&e[t])return t;let s=Bs(n);return t=Ya[s],e[t]?t:e[s]?s:Xa}$i(["ja","ko","th","vi","zh","id"],n=>0);$i(["fa","hi"],n=>n>=0&&n<=1?0:1);$i(["fr","pt"],n=>n>=0&&n<2?0:1);$i(["da"],n=>n===1||!Number.isInteger(n)&&n>=0&&n<=1?0:1);$i(["de","en","it","el","es","tr","fi","sv","nb","no","ur"],n=>n===1?0:1);$i(["ru","uk"],n=>{if(Number.isInteger(n)){let e=n%10,t=n%100;if(e===1&&t!==11)return 0;if(e>=2&&e<=4&&(t<12||t>14))return 1;if(e===0||e>=5&&e<=9||t>=11&&t<=14)return 2}return 3});$i(["pl"],n=>{if(Number.isInteger(n)){if(n===1)return 0;let e=n%10,t=n%100;if(e>=2&&e<=4&&(t<12||t>14))return 1;if(e>=0&&e<=1||e>=5&&e<=9||t>=12&&t<=14)return 2}return 3});$i(["ar"],n=>{if(n===0)return 0;if(n===1)return 1;if(n===2)return 2;if(Number.isInteger(n)){let e=n%100;if(e>=3&&e<=10)return 3;if(e>=11&&e<=99)return 4}return 5});var dD=Rm[Bs(Xa)];function Oh(n){return Rm[n]||dD}var ln=new RegExp("^\\s*(?:(?:[a-z]+[a-z0-9\\-+.]*:)?//|data:|blob:)","i");var Nh=class{constructor(e="",t="",s=null,i=null,r=null,a=null){this.url=e,this.filename=t,this.hash=s,this.size=i,this.opt=r,this.contents=a}equals(e){return this.url===e.url&&this.filename===e.filename&&this.hash===e.hash&&this.size===e.size&&this.opt===e.opt&&this.contents===e.contents}};var uD=-1,mD={pvr:"extCompressedTexturePVRTC",dxt:"extCompressedTextureS3TC",etc2:"extCompressedTextureETC",etc1:"extCompressedTextureETC1",basis:"canvas"},Fg=["pvr","dxt","etc2","etc1","basis"],Rt=class extends ne{static EVENT_LOAD="load";static EVENT_UNLOAD="unload";static EVENT_REMOVE="remove";static EVENT_ERROR="error";static EVENT_CHANGE="change";static EVENT_PROGRESS="progress";static EVENT_ADDLOCALIZED="add:localized";static EVENT_REMOVELOCALIZED="remove:localized";_file=null;_i18n={};_preload=!1;_resources=[];id=uD--;loaded=!1;loading=!1;loadFromUrlError=null;options={};registry=null;tags=new Nr(this);type;urlObject=null;constructor(e,t,s,i={},r={}){super(),this._name=e||"",this.type=t,this._data=i||{},this.options=r||{},s&&(this.file=s)}set name(e){if(this._name===e)return;let t=this._name;this._name=e,this.fire("name",this,this._name,t)}get name(){return this._name}set file(e){if(e&&e.variants&&["texture","textureatlas","bundle"].indexOf(this.type)!==-1){let i=this.registry?._loader?._app||Ns(),r=i?.graphicsDevice;if(r)for(let a=0,o=Fg.length;a<o;a++){let l=Fg[a];if(e.variants[l]&&r[mD[l]]){e=e.variants[l];break}if(i.bundles){let c=i.bundles.listBundlesForAsset(this);if(c&&c.find(h=>h?.file?.variants[l]))break}}}let t=this._file,s=e?new Nh(e.url,e.filename,e.hash,e.size,e.opt,e.contents):null;if(!!s!=!!t||s&&!s.equals(t)){let i=this.getFileUrl();i&&this.registry?._loader.clearCache(i,this.type),this._file=s,this.fire("change",this,"file",s,t),this.reload()}}get file(){return this._file}set data(e){let t=this._data;this._data=e,e!==t&&(this.fire("change",this,"data",e,t),this.loaded&&this.registry._loader.patch(this,this.registry))}get data(){return this._data}set resource(e){let t=this._resources[0];this._resources[0]=e,this.fire("change",this,"resource",e,t)}get resource(){return this._resources[0]}set resources(e){let t=this._resources;this._resources=e,this.fire("change",this,"resources",e,t)}get resources(){return this._resources}set preload(e){e=!!e,this._preload!==e&&(this._preload=e,this._preload&&!this.loaded&&!this.loading&&this.registry&&this.registry.load(this))}get preload(){return this._preload}set loadFaces(e){e=!!e,(!this.hasOwnProperty("_loadFaces")||e!==this._loadFaces)&&(this._loadFaces=e,this.loaded&&this.registry._loader.patch(this,this.registry))}get loadFaces(){return this._loadFaces}getFileUrl(){let e=this.file;if(!e||!e.url)return null;let t=e.url;if(this.registry&&this.registry.prefix&&!ln.test(t)&&(t=this.registry.prefix+t),this.type!=="script"&&e.hash){let s=t.indexOf("?")!==-1?"&":"?";t+=`${s}t=${e.hash}`}return t}getAbsoluteUrl(e){if(e.startsWith("blob:")||e.startsWith("data:"))return e;let t=oe.getDirectory(this.file.url);return oe.join(t,e)}getLocalizedAssetId(e){return e=Fh(e,this._i18n),this._i18n[e]||null}addLocalizedAssetId(e,t){this._i18n[e]=t,this.fire("add:localized",e,t)}removeLocalizedAssetId(e){let t=this._i18n[e];t&&(delete this._i18n[e],this.fire("remove:localized",e,t))}ready(e,t){t=t||this,this.loaded?e.call(t,this):this.once("load",s=>{e.call(t,s)})}reload(){this.loaded&&(this.loaded=!1,this.registry.load(this))}unload(){if(!this.loaded&&!this.loading&&this._resources.length===0)return;this.fire("unload",this),this.registry?.fire(`unload:${this.id}`,this);let e=this._resources;this.urlObject&&(URL.revokeObjectURL(this.urlObject),this.urlObject=null),this.resources=[],this.loaded=!1,this.loadFromUrlError=null,this.file&&this.registry?._loader.clearCache(this.getFileUrl(),this.type);for(let t=0;t<e.length;++t)e[t]?.destroy?.()}static fetchArrayBuffer(e,t,s,i=0){s?.file?.contents?setTimeout(()=>{t(null,s.file.contents)}):Mt.get(e,{cache:!0,responseType:"arraybuffer",retry:i>0,maxRetries:i,progress:s},t)}};var Bh=class{_index={};_key;constructor(e=null){this._key=e}addItem(e){let t=e.tags._list;for(let s of t)this.add(s,e)}removeItem(e){let t=e.tags._list;for(let s of t)this.remove(s,e)}add(e,t){this._index[e]&&this._index[e].list.indexOf(t)!==-1||(this._index[e]||(this._index[e]={list:[]},this._key&&(this._index[e].keys={})),this._index[e].list.push(t),this._key&&(this._index[e].keys[t[this._key]]=t))}remove(e,t){if(!this._index[e]||this._key&&!this._index[e].keys[t[this._key]])return;let s=this._index[e].list.indexOf(t);s!==-1&&(this._index[e].list.splice(s,1),this._key&&delete this._index[e].keys[t[this._key]],this._index[e].list.length===0&&delete this._index[e])}find(e){let t={},s=[],i,r,a,o,l,c=(h,f)=>this._index[h].list.length-this._index[f].list.length;for(let h=0;h<e.length;h++){if(r=e[h],r instanceof Array){if(r.length===0)continue;if(r.length===1)r=r[0];else{l=!1;for(let f=0;f<r.length;f++)if(!this._index[r[f]]){l=!0;break}if(l)continue;a=r.slice(0).sort(c),o=a.slice(1),o.length===1&&(o=o[0]);for(let f=0;f<this._index[a[0]].list.length;f++)i=this._index[a[0]].list[f],(this._key?!t[i[this._key]]:s.indexOf(i)===-1)&&i.tags.has(o)&&(this._key&&(t[i[this._key]]=!0),s.push(i));continue}}if(r&&typeof r=="string"&&this._index[r])for(let f=0;f<this._index[r].list.length;f++)i=this._index[r].list[f],this._key?t[i[this._key]]||(t[i[this._key]]=!0,s.push(i)):s.indexOf(i)===-1&&s.push(i)}return s}};var Uh=class extends ne{static EVENT_LOAD="load";static EVENT_ADD="add";static EVENT_REMOVE="remove";static EVENT_ERROR="error";_assets=new Set;_loader;_idToAsset=new Map;_urlToAsset=new Map;_nameToAsset=new Map;_tags=new Bh("id");prefix=null;bundles=null;constructor(e){super(),this._loader=e}get loader(){return this._loader}list(e={}){let t=Array.from(this._assets);return e.preload!==void 0?t.filter(s=>s.preload===e.preload):t}add(e){this._assets.has(e)||(this._assets.add(e),this._idToAsset.set(e.id,e),e.file?.url&&this._urlToAsset.set(e.file.url,e),this._nameToAsset.has(e.name)||this._nameToAsset.set(e.name,new Set),this._nameToAsset.get(e.name).add(e),e.on("name",this._onNameChange,this),e.registry=this,this._tags.addItem(e),e.tags.on("add",this._onTagAdd,this),e.tags.on("remove",this._onTagRemove,this),this.fire("add",e),this.fire(`add:${e.id}`,e),e.file?.url&&this.fire(`add:url:${e.file.url}`,e),e.preload&&this.load(e))}remove(e){if(!this._assets.has(e))return!1;if(this._assets.delete(e),this._idToAsset.delete(e.id),e.file?.url&&this._urlToAsset.delete(e.file.url),e.off("name",this._onNameChange,this),this._nameToAsset.has(e.name)){let t=this._nameToAsset.get(e.name);t.delete(e),t.size===0&&this._nameToAsset.delete(e.name)}return this._tags.removeItem(e),e.tags.off("add",this._onTagAdd,this),e.tags.off("remove",this._onTagRemove,this),e.fire("remove",e),this.fire("remove",e),this.fire(`remove:${e.id}`,e),e.file?.url&&this.fire(`remove:url:${e.file.url}`,e),!0}destroy(){for(let e of this._assets)e.off("name",this._onNameChange,this),e.tags.off("add",this._onTagAdd,this),e.tags.off("remove",this._onTagRemove,this),e.registry===this&&(e.registry=null);this._assets.clear(),this._idToAsset.clear(),this._urlToAsset.clear(),this._nameToAsset.clear(),this._tags=null,this.bundles=null,this.off()}get(e){return this._idToAsset.get(Number(e))}getByUrl(e){return this._urlToAsset.get(e)}load(e,t){if((e.loading||e.loaded)&&!t?.force)return;let s=e.file,i=()=>{this.fire("load",e),this.fire(`load:${e.id}`,e),s&&s.url&&this.fire(`load:url:${s.url}`,e),e.fire("load",e)},r=o=>{if(o instanceof Array?e.resources=o:e.resource=o,this._loader.patch(e,this),e.type==="bundle"){let l=e.data.assets;for(let h=0;h<l.length;h++){let f=this._idToAsset.get(l[h]);f&&!f.loaded&&this.load(f,{force:!0})}let c=e.resource;c.loaded?i():(this.fire("load:start",e),this.fire(`load:start:${e.id}`,e),s&&s.url&&this.fire(`load:start:url:${s.url}`,e),e.fire("load:start",e),c.on("load",i))}else i()},a=(o,l,c)=>{if(e.loaded=!0,e.loading=!1,o)this.fire("error",o,e),this.fire(`error:${e.id}`,o,e),e.fire("error",o,e);else{if(e.loadFromUrlError=null,e.type==="script"){let h=this._loader.getHandler("script");h._cache[e.id]&&h._cache[e.id].parentNode===document.head&&document.head.removeChild(h._cache[e.id]),c&&(h._cache[e.id]=c)}r(l)}};if(s||e.type==="cubemap"||e.type==="render"&&e.data.containerAsset){this.fire("load:start",e),this.fire(`load:${e.id}:start`,e),e.loading=!0;let o=e.getFileUrl();if(e.type==="bundle"){let l=e.data.assets;for(let c=0;c<l.length;c++){let h=this._idToAsset.get(l[c]);h&&(h.loaded||h.resource||h.loading||(h.loading=!0))}}this._loader.load(o,e.type,a,e,t)}else{let o=this._loader.open(e.type,e.data);e.loaded=!0,r(o)}}loadFromUrl(e,t,s){this.loadFromUrlAndFilename(e,null,t,s)}loadFromUrlAndFilename(e,t,s,i){let r=oe.getBasename(t||e),a={filename:t||r,url:e},o=this.getByUrl(e);if(!o)o=new Rt(r,s,a),this.add(o);else if(o.loaded){i(o.loadFromUrlError||null,o);return}let l=c=>{let h=d=>{c.off("error",f),s==="material"?this._loadTextures(d,(u,m)=>{i(u,d)}):i(null,d)};function f(d){c.off("load",h),d&&(c.loadFromUrlError=d),i(d,c)}c.once("load",h),c.once("error",f),this.load(c)};o.resource?i(null,o):s==="model"?this._loadModel(o,l):l(o)}_loadModel(e,t){let s=e.getFileUrl(),i=oe.getExtension(s);if(i===".json"||i===".glb"){let r=oe.getDirectory(s),a=oe.getBasename(s),o=oe.join(r,a.replace(i,".mapping.json"));this._loader.load(o,"json",(l,c)=>{l?(e.data={mapping:[]},t(e)):this._loadMaterials(e,c,(h,f)=>{e.data=c,t(e)})})}else t(e)}_loadMaterials(e,t,s){let i=[],r=0,a=(o,l)=>{this._loadTextures(l,(c,h)=>{i.push(l),i.length===r&&s(null,i)})};for(let o=0;o<t.mapping.length;o++){let l=t.mapping[o].path;if(l){r++;let c=e.getAbsoluteUrl(l);this.loadFromUrl(c,"material",a)}}r===0&&s(null,i)}_loadTextures(e,t){let s=[],i=0,r=e.data;if(r.mappingFormat!=="path"){t(null,s);return}let a=(l,c)=>{l&&console.error(`Failed to load material texture for "${e.name}": ${l?.message??l}`,l),s.push(c),s.length===i&&t(null,s)},o=sn;for(let l=0;l<o.length;l++){let c=r[o[l]];if(c&&typeof c=="string"){i++;let h=e.getAbsoluteUrl(c);this.loadFromUrl(h,"texture",a)}}i===0&&t(null,s)}_onTagAdd(e,t){this._tags.add(e,t)}_onTagRemove(e,t){this._tags.remove(e,t)}_onNameChange(e,t,s){if(this._nameToAsset.has(s)){let i=this._nameToAsset.get(s);i.delete(e),i.size===0&&this._nameToAsset.delete(s)}this._nameToAsset.has(e.name)||this._nameToAsset.set(e.name,new Set),this._nameToAsset.get(e.name).add(e)}findByTag(...e){return this._tags.find(e)}filter(e){return Array.from(this._assets).filter(t=>e(t))}find(e,t){let s=this._nameToAsset.get(e);if(!s)return null;for(let i of s)if(!t||i.type===t)return i;return null}findAll(e,t){let s=this._nameToAsset.get(e);if(!s)return[];let i=Array.from(s);return t?i.filter(r=>r.type===t):i}log(){}getAssetById(e){return this.get(e)}};var kh=class extends ne{anim;animation;audiolistener;button;camera;collision;element;gsplat;joint;layoutchild;layoutgroup;light;model;particlesystem;render;rigidbody;screen;script;scrollbar;scrollview;sound;sprite;zone;constructor(){super(),this.list=[]}add(e){let t=e.id;if(this[t])throw new Error(`ComponentSystem name '${t}' already registered or not allowed`);this[t]=e,this.list.push(e)}remove(e){let t=e.id;if(!this[t])throw new Error(`No ComponentSystem named '${t}' registered`);let s=this.list.indexOf(this[t]);s!==-1&&this.list.splice(s,1),delete this[t]}destroy(){this.off();for(let e=0;e<this.list.length;e++)this.list[e].destroy()}};var Vh=class n{constructor(e){this._handlers={},this._requests={},this._cache={},this._app=e}addHandler(e,t){this._handlers[e]=t,t._loader=this}removeHandler(e){delete this._handlers[e]}getHandler(e){return this._handlers[e]}static makeKey(e,t){return`${e}-${t}`}load(e,t,s,i,r){let a=this._handlers[t];if(!a){let l=`No resource handler for asset type: '${t}' when loading [${e}]`;s(l);return}if(!e){this._loadNull(a,s,i);return}let o=n.makeKey(e,t);if(this._cache[o]!==void 0)s(null,this._cache[o]);else if(this._requests[o])this._requests[o].push(s);else{this._requests[o]=[s];let l=this,c=function(d,u){if(d){l._onFailure(o,d);return}if(u.load instanceof DataView){if(a.openBinary){if(!l._requests[o])return;try{let m=a.openBinary(u.load);l._onSuccess(o,m)}catch(m){l._onFailure(o,m)}return}u.load=URL.createObjectURL(new Blob([u.load])),i&&(i.urlObject&&URL.revokeObjectURL(i.urlObject),i.urlObject=u.load)}a.load(u,(m,p,_)=>{if(l._requests[o]){if(m){l._onFailure(o,m);return}try{l._onSuccess(o,a.open(u.original,p,i),_)}catch(g){l._onFailure(o,g)}}},i)},h=e.split("?")[0],f=this._app.bundles;if(f?.hasUrl(h)&&!(r&&r.bundlesIgnore)){if(!f.urlIsLoadedOrLoading(h)){let d=f.listBundlesForAsset(i),u;r&&r.bundlesFilter&&(u=r.bundlesFilter(d)),u||(d?.sort((m,p)=>m.file.size-p.file.size),u=d?.[0]),u&&this._app.assets?.load(u)}f.loadUrl(h,(d,u)=>{c(d,{load:u,original:h})})}else c(null,{load:e,original:i&&i.file.filename||e})}}_loadNull(e,t,s){let i=function(r,a,o){if(r)t(r);else try{t(null,e.open(null,a,s),o)}catch(l){t(l)}};e.load(null,i,s)}_onSuccess(e,t,s){t!==null?this._cache[e]=t:delete this._cache[e];for(let i=0;i<this._requests[e].length;i++)this._requests[e][i](null,t,s);delete this._requests[e]}_onFailure(e,t){if(console.error(`Failed to load resource [${e}]: ${t?.message??t}`,t),this._requests[e]){for(let s=0;s<this._requests[e].length;s++)this._requests[e][s](t);delete this._requests[e]}}open(e,t){let s=this._handlers[e];return s?s.open(null,t):(console.warn(`No resource handler found for: ${e}`),t)}patch(e,t){let s=this._handlers[e.type];if(!s){console.warn(`No resource handler found for: ${e.type}`);return}s.patch&&s.patch(e,t)}clearCache(e,t){let s=n.makeKey(e,t);delete this._cache[s]}getFromCache(e,t){let s=n.makeKey(e,t);if(this._cache[s])return this._cache[s]}enableRetry(e=5){e=Math.max(0,Math.floor(e))||0;for(let t in this._handlers)this._handlers[t].maxRetries=e}disableRetry(){for(let e in this._handlers)this._handlers[e].maxRetries=0}set maxConcurrentRequests(e){Mt.maxConcurrentRequests=Math.max(0,Math.floor(e))||0}get maxConcurrentRequests(){return Mt.maxConcurrentRequests}set withCredentials(e){Mt.withCredentials=!!e}get withCredentials(){return Mt.withCredentials}destroy(){this._handlers={},this._requests={},this._cache={},this._app=null}};var Og=new Set(["system","entity","create","destroy","swap","move","data","scripts","_scripts","_scriptsIndex","_scriptsData","_declarationOrder","enabled","_oldState","onEnable","onDisable","onPostStateChange","_onSetEnabled","_checkState","_onBeforeRemove","_onInitializeAttributes","_onInitialize","_onPostInitialize","_onUpdate","_onPostUpdate","_callbacks","_callbackActive","has","get","on","off","fire","once","hasEvent","worker"]);var pD=/^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s\/]*)\s*/,_D=n=>n&&n[0].toLowerCase()+n.substring(1);function gD(n){if(typeof n!="function")return;if(Object.prototype.hasOwnProperty.call(n,"scriptName")&&n.scriptName)return n.scriptName;if("name"in Function.prototype)return n.name;if(n===Function||n===Function.prototype.constructor)return"Function";let e=`${n}`.match(pD);return e?e[1]:void 0}function Ng(n){if(typeof n!="function")return;if(Object.prototype.hasOwnProperty.call(n,"__name")&&n.__name)return n.__name;if(Object.prototype.hasOwnProperty.call(n,"scriptName")&&n.scriptName)return n.scriptName;let e=gD(n);return e?_D(e):void 0}var Gh=class extends ne{_scripts=new Map;_list=[];_scriptSchemas=new Map;constructor(e){super(),this.app=e}destroy(){this.app=null,this.off()}addSchema(e,t){t&&this._scriptSchemas.set(e,t)}getSchema(e){return this._scriptSchemas.get(e)}add(e){let t=Ng(e);return!t||Og.has(t)?!1:(e.__name=t,this._scripts.has(t)?(setTimeout(()=>{if(e.prototype.swap){let s=this._scripts.get(t),i=this._list.indexOf(s);this._list[i]=e,this._scripts.set(t,e),this.fire("swap",t,e),this.fire(`swap:${t}`,e)}else console.warn(`script registry already has '${t}' script, define 'swap' method for new script type to enable code hot swapping`)}),!1):(this._scripts.set(t,e),this._list.push(e),this.fire("add",t,e),this.fire(`add:${t}`,e),setTimeout(()=>{if(!this._scripts.has(t)||!this.app||!this.app.systems||!this.app.systems.script)return;let s=this.app.systems.script._components,i=[],r=[];for(s.loopIndex=0;s.loopIndex<s.length;s.loopIndex++){let a=s.items[s.loopIndex],o=a._scriptsIndex[t];if(o&&o.awaiting){let l=a.create(t,{preloading:!0,ind:a._awaitingInsertIndex(t),enabled:o.enabled,attributes:o.attributes,properties:o.properties});l&&i.push(l);for(let c of a.scripts)a.initializeAttributes(c)}}for(let a=0;a<i.length;a++)i[a].enabled&&(i[a]._initialized=!0,r.push(i[a]),i[a].initialize&&i[a].initialize());for(let a=0;a<r.length;a++)!r[a].enabled||r[a]._postInitialized||(r[a]._postInitialized=!0,r[a].postInitialize&&r[a].postInitialize())}),!0))}remove(e){let t=e,s=e;if(typeof s!="string"?s=t.__name:t=this.get(s),this.get(s)!==t)return!1;this._scripts.delete(s);let i=this._list.indexOf(t);return this._list.splice(i,1),this.fire("remove",s,t),this.fire(`remove:${s}`,t),!0}get(e){return this._scripts.get(e)||null}has(e){if(typeof e=="string")return this._scripts.has(e);if(!e)return!1;let t=e.__name;return this._scripts.get(t)===e}list(){return this._list}};var SD=(n,e)=>n.constructor.order-e.constructor.order,TD=n=>n.sort(SD),cn=[],Ug=[],ED=()=>Ug.pop()??[],Bg=n=>{n.length=0,Ug.push(n)},Ki=class n extends Nt{static EVENT_DESTROY="destroy";anim;animation;audiolistener;button;camera;collision;element;gsplat;joint;layoutchild;layoutgroup;light;model;particlesystem;render;rigidbody;screen;script;scrollbar;scrollview;sound;sprite;c={};_app;_destroying=!1;_guid=null;_template=!1;constructor(e,t=Ns()){super(e),this._app=t}addComponent(e,t){let s=this._app.systems[e];return!s||this.c[e]?null:s.addComponent(this,t)}removeComponent(e){let t=this._app.systems[e];t&&this.c[e]&&t.removeComponent(this)}findComponent(e){let t=this.findOne(s=>s.c?.[e]);return t&&t.c[e]}findComponents(e){return this.find(t=>t.c?.[e]).map(t=>t.c[e])}findScript(e){let t=this.findOne(s=>!!s.c?.script?.get(e));return t?t.c.script.get(e):void 0}findScripts(e){return this.find(s=>!!s.c?.script?.get(e)).map(s=>s.c.script.get(e))}set guid(e){let t=this._app._entityIndex;this._guid&&delete t[this._guid],this._guid=e,t[this._guid]=this}get guid(){return this._guid||(this.guid=Nm.create()),this._guid}getGuid(){return this.guid}setGuid(e){this.guid=e}_notifyHierarchyStateChanged(e,t){let s=!1;e===this&&cn.length===0&&(s=!0),e._beingEnabled=!0,e._onHierarchyStateChanged(t),e._onHierarchyStatePostChanged&&cn.push(e);let i=e._children;for(let r=0,a=i.length;r<a;r++)i[r]._enabled&&this._notifyHierarchyStateChanged(i[r],t);if(e._beingEnabled=!1,s){for(let r=0;r<cn.length;r++)cn[r]._onHierarchyStatePostChanged();cn.length=0}}_onHierarchyStateChanged(e){super._onHierarchyStateChanged(e);let t=this._getSortedComponents();for(let s=0;s<t.length;s++){let i=t[s];i.enabled&&(e?i.onEnable():i.onDisable())}Bg(t)}_onHierarchyStatePostChanged(){let e=this._getSortedComponents();for(let t=0;t<e.length;t++)e[t].onPostStateChange();Bg(e)}findByGuid(e){if(this._guid===e)return this;let t=this._app._entityIndex[e];return t&&(t===this||t.isDescendantOf(this))?t:null}destroy(){this._destroying=!0;for(let e in this.c)this.c[e].enabled=!1;for(let e in this.c)this.c[e].system.removeComponent(this);super.destroy(),this._guid&&delete this._app._entityIndex[this._guid],this._destroying=!1}clone(){let e={},t=this._cloneRecursively(e);return e[this.guid]=t,kg(this,this,t,e),t}_getSortedComponents(){let e=this.c,t=ED(),s=0;for(let i in e)if(e.hasOwnProperty(i)){let r=e[i];s|=r.constructor.order!==0,t.push(r)}return s&&t.length>1&&TD(t),t}_cloneRecursively(e){let t=new this.constructor(void 0,this._app);super._cloneInternal(t);for(let s in this.c)this.c[s].system.cloneComponent(this,t);for(let s=0;s<this._children.length;s++){let i=this._children[s];if(i instanceof n){let r=i._cloneRecursively(e);t.addChild(r),e[i.guid]=r}}return t}};function kg(n,e,t,s){if(e instanceof Ki){let i=e.c;for(let o in i){let l=i[o],c=l.system.getPropertiesOfType("entity");for(let h=0,f=c.length;h<f;h++){let u=c[h].name,m=l[u];if(!!n.findByGuid(m)){let _=s[m].guid;_&&(t.c[o][u]=_)}}}i.script&&t.script.resolveDuplicatedEntityReferenceProperties(i.script,s),i.render&&t.render.resolveDuplicatedEntityReferenceProperties(i.render,s),i.button&&t.button.resolveDuplicatedEntityReferenceProperties(i.button,s),i.joint&&t.joint.resolveDuplicatedEntityReferenceProperties(i.joint,s),i.scrollview&&t.scrollview.resolveDuplicatedEntityReferenceProperties(i.scrollview,s),i.scrollbar&&t.scrollbar.resolveDuplicatedEntityReferenceProperties(i.scrollbar,s),i.anim&&t.anim.resolveDuplicatedEntityReferenceProperties(i.anim,s);let r=e.children.filter(o=>o instanceof Ki),a=t.children.filter(o=>o instanceof Ki);for(let o=0,l=r.length;o<l;o++)kg(n,r[o],a[o],s)}}var hn=class{name;url;data=null;_loading=!1;_onLoadedCallbacks=[];constructor(e,t){this.name=e,this.url=t}get loaded(){return!!this.data}get loading(){return this._loading}};var Hh=class{_app;_list=[];_index={};_urlIndex={};constructor(e){this._app=e}destroy(){this._app=null}list(){return this._list}add(e,t){if(this._index.hasOwnProperty(e))return!1;let s=new hn(e,t),i=this._list.push(s);return this._index[s.name]=i-1,this._urlIndex[s.url]=i-1,!0}find(e){return this._index.hasOwnProperty(e)?this._list[this._index[e]]:null}findByUrl(e){return this._urlIndex.hasOwnProperty(e)?this._list[this._urlIndex[e]]:null}remove(e){if(this._index.hasOwnProperty(e)){let t=this._index[e],s=this._list[t];delete this._urlIndex[s.url],delete this._index[e],this._list.splice(t,1);for(let i=0;i<this._list.length;i++)s=this._list[i],this._index[s.name]=i,this._urlIndex[s.url]=i}}_loadSceneData(e,t,s){let i=this._app,r=e;if(typeof e=="string"&&(e=this.findByUrl(r)||this.find(r)||new hn("Untitled",r)),r=e.url,!r){s("Cannot find scene to load");return}if(e.loaded){s(null,e);return}i.assets&&i.assets.prefix&&!ln.test(r)&&(r=oe.join(i.assets.prefix,r)),e._onLoadedCallbacks.push(s),e._loading||i.loader.getHandler("hierarchy").load(r,(o,l)=>{e.data=l,e._loading=!1;for(let c=0;c<e._onLoadedCallbacks.length;c++)e._onLoadedCallbacks[c](o,e);t||(e.data=null),e._onLoadedCallbacks.length=0}),e._loading=!0}loadSceneData(e,t){this._loadSceneData(e,!0,t)}unloadSceneData(e){typeof e=="string"&&(e=this.findByUrl(e)),e&&(e.data=null)}_loadSceneHierarchy(e,t,s){this._loadSceneData(e,!1,(i,r)=>{if(i){s&&s(i);return}t&&t(r);let a=this._app,o=()=>{let l=a.loader.getHandler("hierarchy");a.systems.script.preloading=!0;let c=l.open(r.url,r.data);a.systems.script.preloading=!1,a.loader.clearCache(r.url,"hierarchy"),a.root.addChild(c),a.systems.fire("initialize",c),a.systems.fire("postInitialize",c),a.systems.fire("postPostInitialize",c),s&&s(null,c)};a._preloadScripts(r.data,o)})}loadSceneHierarchy(e,t){this._loadSceneHierarchy(e,null,t)}loadSceneSettings(e,t){this._loadSceneData(e,!1,(s,i)=>{s?t&&t(s):(this._app.applySceneSettings(i.data.settings),t&&t(null))})}changeScene(e,t){let s=this._app,i=r=>{let{children:a}=s.root;for(;a.length;)a[0].destroy();s.applySceneSettings(r.data.settings)};this._loadSceneHierarchy(e,i,t)}loadScene(e,t){let s=this._app,i=s.loader.getHandler("scene");s.assets&&s.assets.prefix&&!ln.test(e)&&(e=oe.join(s.assets.prefix,e)),i.load(e,(r,a)=>{if(r)t&&t(r);else{let o=()=>{s.systems.script.preloading=!0;let l=i.open(e,a),c=this.findByUrl(e);c&&!c.loaded&&(c.data=a),s.systems.script.preloading=!1,s.loader.clearCache(e,"scene"),s.loader.patch({resource:l,type:"scene"},s.assets),s.root.addChild(l.root),s.systems.rigidbody&&s.systems.rigidbody.gravity.set(l._gravity.x,l._gravity.y,l._gravity.z),t&&t(null,l)};s._preloadScripts(a,o)}})}};var zh=class{_app;_user=new Map;constructor(e){this._app=e;let t=e.graphicsDevice;this.frame={fps:0,ms:0,dt:0,updateStart:0,updateTime:0,renderStart:0,renderTime:0,physicsStart:0,physicsTime:0,scriptUpdateStart:0,scriptUpdate:0,scriptPostUpdateStart:0,scriptPostUpdate:0,animUpdateStart:0,animUpdate:0,animEvaluated:0,animOffscreen:0,animIntervalSkipped:0,cullTime:0,sortTime:0,skinTime:0,morphTime:0,instancingTime:0,primitives:0,gsplats:0,gsplatSort:0,gsplatBufferCopy:0,computeDispatches:0,computePasses:0,shaders:0,materials:0,cameras:0,shadowMapUpdates:0,shadowMapTime:0,depthMapTime:0,forwardTime:0,lightClustersTime:0,lightClusters:0,_timeToCountFrames:0,_fpsAccum:0},this.drawCalls={forward:0,depth:0,shadow:0,immediate:0,misc:0,total:0,skinned:0,instanced:0,removedByInstancing:0},this.misc={renderTargetCreationTime:0},this.particles={updatesPerFrame:0,_updatesPerFrame:0,frameTime:0,_frameTime:0},this.shaders=t._shaderStats,this.vram=t._vram,this.gpu=t.gpuProfiler?.passTimings??new Map}get user(){return this._user}get drawCallCount(){return this.drawCalls.total}get computeDispatchCount(){return this.frame.computeDispatches}get computePassCount(){return this.frame.computePasses}get primitiveCount(){return this.frame.primitives}get frameTime(){return this.frame.ms}get fps(){return this.frame.fps}get cpuUpdateTime(){return this.frame.updateTime}get cpuRenderTime(){return this.frame.renderTime}get cpuSystemUpdateTime(){return this.frame.scriptUpdate}get cpuSystemPostUpdateTime(){return this.frame.scriptPostUpdate}get cpuAnimationTime(){return this.frame.animUpdate}get cpuPhysicsTime(){return this.frame.physicsTime}get gpuFrameTime(){return this._app.graphicsDevice.gpuProfiler?.frameTime}get vramTotalBytes(){return this.vram.totalUsed}get vramTextureBytes(){return this.vram.tex}get vramVertexBufferBytes(){return this.vram.vb}get vramIndexBufferBytes(){return this.vram.ib}get vramUniformBufferBytes(){return this.vram.ub}get vramStorageBufferBytes(){return this.vram.sb}get scene(){return this._app.scene._stats}get lightmapper(){return this._app.lightmapper?.stats}get batcher(){let e=this._app._batcher;return e?e._stats:null}updateBasic(e,t,s,i,r){let a=this.frame;a.dt=t,a.ms=s,e>a._timeToCountFrames?(a.fps=a._fpsAccum,a._fpsAccum=0,a._timeToCountFrames=e+1e3):a._fpsAccum++,this.drawCalls.total=r._drawCallsPerFrame,r._drawCallsPerFrame=0,a.computeDispatches=r._computeDispatchesPerFrame,a.computePasses=r._computePassesPerFrame,r._computeDispatchesPerFrame=0,r._computePassesPerFrame=0,a.gsplats=i._gsplatCount,a.gsplatBufferCopy=i._gsplatBufferCopy??0}updateDetailed(e,t){let s=this.frame;s.cameras=e._camerasRendered,s.materials=e._materialSwitches,s.shaders=t._shaderSwitchesPerFrame,s.shadowMapUpdates=e._shadowMapUpdates,s.shadowMapTime=e._shadowMapTime,s.depthMapTime=e._depthMapTime,s.forwardTime=e._forwardTime,s.cullTime=e._cullTime,s.sortTime=e._sortTime,s.skinTime=e._skinTime,s.morphTime=e._morphTime,s.lightClusters=e._lightClusters,s.lightClustersTime=e._lightClustersTime,e._camerasRendered=0,e._materialSwitches=0,e._shadowMapUpdates=0,t._shaderSwitchesPerFrame=0,e._cullTime=0,e._layerCompositionUpdateTime=0,e._lightClustersTime=0,e._sortTime=0,e._skinTime=0,e._morphTime=0,e._shadowMapTime=0,e._depthMapTime=0,e._forwardTime=0,s=this.drawCalls,s.forward=e._forwardDrawCalls,s.culled=e._numDrawCallsCulled,s.depth=0,s.shadow=e._shadowDrawCalls,s.skinned=e._skinDrawCalls,s.immediate=0,s.instanced=0,s.removedByInstancing=0,s.misc=s.total-(s.forward+s.shadow),e._depthDrawCalls=0,e._shadowDrawCalls=0,e._forwardDrawCalls=0,e._numDrawCallsCulled=0,e._skinDrawCalls=0,e._immediateRendered=0,e._instancedDrawCalls=0,this.misc.renderTargetCreationTime=t.renderTargetCreationTime,s=this.particles,s.updatesPerFrame=s._updatesPerFrame,s.frameTime=s._frameTime,s._updatesPerFrame=0,s._frameTime=0}frameEnd(){this.frame.gsplatSort=0}};var Vg=`
uniform float alpha_ref;
void alphaTest(float a) {
	if (a < alpha_ref) discard;
}
`;var Gg=`
#ifdef LIT_AMBIENT_SOURCE == AMBIENTSH
	uniform vec3 ambientSH[9];
#endif
#if LIT_AMBIENT_SOURCE == ENVALATLAS
	#include "envAtlasPS"
	#ifndef ENV_ATLAS
	#define ENV_ATLAS
		uniform sampler2D {LIT_ENV_ATLAS};
	#endif
#endif
void addAmbient(vec3 worldNormal) {
	vec3 ambient = vec3(0.0);
	#ifdef LIT_AMBIENT_SOURCE == AMBIENTSH
		vec3 n = cubeMapRotate(worldNormal);
		vec3 color =
			ambientSH[0] +
			ambientSH[1] * n.x +
			ambientSH[2] * n.y +
			ambientSH[3] * n.z +
			ambientSH[4] * n.x * n.z +
			ambientSH[5] * n.z * n.y +
			ambientSH[6] * n.y * n.x +
			ambientSH[7] * (3.0 * n.z * n.z - 1.0) +
			ambientSH[8] * (n.x * n.x - n.y * n.y);
		ambient = processEnvironment(max(color, vec3(0.0)));
	#endif
	#if LIT_AMBIENT_SOURCE == ENVALATLAS
		vec3 dir = normalize(cubeMapRotate(worldNormal) * vec3(-1.0, 1.0, 1.0));
		vec2 uv = mapUv(toSphericalUv(dir), vec4(128.0, 256.0 + 128.0, 64.0, 32.0) / atlasSize);
		vec4 raw = texture2D({LIT_ENV_ATLAS}, uv);
		vec3 linear = {ambientDecode}(raw);
		ambient = processEnvironment(linear);
	#endif
	#if LIT_AMBIENT_SOURCE == CONSTANT
		ambient = light_globalAmbient;
	#endif
	dDiffuseLight += modifyAmbient(ambient, worldNormal);
}
`;var Hg=`
vec3 modifyAmbient(vec3 ambient, vec3 worldNormal) {
	return ambient;
}
float getReflectionOcclusion() {
	return 1.0;
}
`;var zg=`
#ifdef LIT_GGX_SPECULAR
	uniform float material_anisotropyIntensity;
	uniform vec2 material_anisotropyRotation;
#endif
void getAnisotropy() {
	dAnisotropy = 0.0;
	dAnisotropyRotation = vec2(1.0, 0.0);
#ifdef LIT_GGX_SPECULAR
	dAnisotropy = material_anisotropyIntensity;
	dAnisotropyRotation = material_anisotropyRotation;
#endif
	#ifdef STD_ANISOTROPY_TEXTURE
	vec3 anisotropyTex = texture2DBias({STD_ANISOTROPY_TEXTURE_NAME}, {STD_ANISOTROPY_TEXTURE_UV}, {STD_TEXTURE_BIAS}).rgb;
	dAnisotropy *= anisotropyTex.b;
	vec2 anisotropyRotationFromTex = anisotropyTex.rg * 2.0 - vec2(1.0);
	mat2 rotationMatrix = mat2(dAnisotropyRotation.x, dAnisotropyRotation.y, -dAnisotropyRotation.y, dAnisotropyRotation.x);
	dAnisotropyRotation = rotationMatrix * anisotropyRotationFromTex;
	#endif
	
	dAnisotropy = clamp(dAnisotropy, 0.0, 1.0);
}
`;var Wg=`
#if defined(STD_AO_TEXTURE) || defined(STD_AO_VERTEX)
	uniform float material_aoIntensity;
#endif
#ifdef STD_AODETAIL_TEXTURE
	#include "detailModesPS"
#endif
void getAO() {
	dAo = 1.0;
	#ifdef STD_AO_TEXTURE
		float aoBase = texture2DBias({STD_AO_TEXTURE_NAME}, {STD_AO_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_AO_TEXTURE_CHANNEL};
		#ifdef STD_AODETAIL_TEXTURE
			float aoDetail = texture2DBias({STD_AODETAIL_TEXTURE_NAME}, {STD_AODETAIL_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_AODETAIL_TEXTURE_CHANNEL};
			aoBase = detailMode_{STD_AODETAIL_DETAILMODE}(vec3(aoBase), vec3(aoDetail)).r;
		#endif
		dAo *= aoBase;
	#endif
	#ifdef STD_AO_VERTEX
		dAo *= saturate(vVertexColor.{STD_AO_VERTEX_CHANNEL});
	#endif
	#if defined(STD_AO_TEXTURE) || defined(STD_AO_VERTEX)
		dAo = mix(1.0, dAo, material_aoIntensity);
	#endif
}
`;var Xg=`
void occludeDiffuse(float ao) {
	dDiffuseLight *= ao;
	#ifdef LIT_DIFFUSE_TRANSMISSION
		dDiffuseTransmissionLight *= ao;
	#endif
}
`;var Yg=`
#if LIT_OCCLUDE_SPECULAR != NONE
	#ifdef LIT_OCCLUDE_SPECULAR_FLOAT
		uniform float material_occludeSpecularIntensity;
	#endif
#endif
void occludeSpecular(float gloss, float ao, vec3 worldNormal, vec3 viewDir) {
	#if LIT_OCCLUDE_SPECULAR == AO
		#ifdef LIT_OCCLUDE_SPECULAR_FLOAT
			float specOcc = mix(1.0, ao, material_occludeSpecularIntensity);
		#else
			float specOcc = ao;
		#endif
	#endif
	#if LIT_OCCLUDE_SPECULAR == GLOSSDEPENDENT
		float specPow = exp2(gloss * 11.0);
		float specOcc = saturate(pow(dot(worldNormal, viewDir) + ao, 0.01 * specPow) - 1.0 + ao);
		#ifdef LIT_OCCLUDE_SPECULAR_FLOAT
			specOcc = mix(1.0, specOcc, material_occludeSpecularIntensity);
		#endif
	#endif
	#if LIT_OCCLUDE_SPECULAR != NONE
		dSpecularLight *= specOcc;
		dReflection *= specOcc;
		#ifdef LIT_SHEEN
			sSpecularLight *= specOcc;
			sReflection *= specOcc;
		#endif
	#endif
}
`;var qg=`
	vec4 dirLm = texture2D(texture_dirLightMap, vUv1);
	if (bakeDir > 0.5) {
		if (dAtten > 0.00001) {
			dirLm.xyz = dirLm.xyz * 2.0 - vec3(1.0);
			dAtten = saturate(dAtten);
			gl_FragColor.rgb = normalize(dLightDirNormW.xyz*dAtten + dirLm.xyz*dirLm.w) * 0.5 + vec3(0.5);
			gl_FragColor.a = dirLm.w + dAtten;
			gl_FragColor.a = max(gl_FragColor.a, 1.0 / 255.0);
		} else {
			gl_FragColor = dirLm;
		}
	} else {
		gl_FragColor.rgb = dirLm.xyz;
		gl_FragColor.a = max(dirLm.w, dAtten > 0.00001 ? (1.0/255.0) : 0.0);
	}
`;var jg=`
#ifdef LIT_LIGHTMAP_BAKING_ADD_AMBIENT
	dDiffuseLight = ((dDiffuseLight - 0.5) * max(ambientBakeOcclusionContrast + 1.0, 0.0)) + 0.5;
	dDiffuseLight += vec3(ambientBakeOcclusionBrightness);
	dDiffuseLight = saturate(dDiffuseLight);
	dDiffuseLight *= dAmbientLight;
#endif
#ifdef LIGHTMAP_RGBM
	gl_FragColor.rgb = dDiffuseLight;
	gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(0.5));
	gl_FragColor.rgb /= 8.0;
	gl_FragColor.a = clamp( max( max( gl_FragColor.r, gl_FragColor.g ), max( gl_FragColor.b, 1.0 / 255.0 ) ), 0.0,1.0 );
	gl_FragColor.a = ceil(gl_FragColor.a * 255.0) / 255.0;
	gl_FragColor.rgb /= gl_FragColor.a;
#else
	gl_FragColor = vec4(dDiffuseLight, 1.0);
#endif
`;var $g=`
uniform vec3 view_position;
uniform vec3 light_globalAmbient;
float square(float x) {
	return x*x;
}
float saturate(float x) {
	return clamp(x, 0.0, 1.0);
}
vec3 saturate(vec3 x) {
	return clamp(x, vec3(0.0), vec3(1.0));
}
`;var Kg=`
#define NINESLICED
varying vec2 vMask;
varying vec2 vTiledUv;
uniform mediump vec4 innerOffset;
uniform mediump vec2 outerScale;
uniform mediump vec4 atlasRect;
vec2 nineSlicedUv;
`;var Zg=`
#define NINESLICED
#define NINESLICETILED
varying vec2 vMask;
varying vec2 vTiledUv;
uniform mediump vec4 innerOffset;
uniform mediump vec2 outerScale;
uniform mediump vec4 atlasRect;
vec2 nineSlicedUv;
`;var Qg=`
float bayer2(vec2 p) {
	return mod(2.0 * p.y + p.x + 1.0, 4.0);
}
float bayer4(vec2 p) {
	vec2 p1 = mod(p, 2.0);
	vec2 p2 = floor(0.5 * mod(p, 4.0));
	return 4.0 * bayer2(p1) + bayer2(p2);
}
float bayer8(vec2 p) {
	vec2 p1 = mod(p, 2.0);
	vec2 p2 = floor(0.5 * mod(p, 4.0));
	vec2 p4 = floor(0.25 * mod(p, 8.0));
	return 4.0 * (4.0 * bayer2(p1) + bayer2(p2)) + bayer2(p4);
}
float bayer16(vec2 p) {
	vec2 p1 = mod(p, 2.0);
	vec2 p2 = floor(0.5 * mod(p, 4.0));
	vec2 p4 = floor(0.25 * mod(p, 8.0));
	vec2 p8 = floor(0.125 * mod(p, 16.0));
	return 4.0 * (4.0 * (4.0 * bayer2(p1) + bayer2(p2)) + bayer2(p4)) + bayer2(p8);
}
`;var Jg=`
uniform float material_clearCoat;
void getClearCoat() {
	ccSpecularity = material_clearCoat;
	#ifdef STD_CLEARCOAT_TEXTURE
	ccSpecularity *= texture2DBias({STD_CLEARCOAT_TEXTURE_NAME}, {STD_CLEARCOAT_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_CLEARCOAT_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_CLEARCOAT_VERTEX
	ccSpecularity *= saturate(vVertexColor.{STD_CLEARCOAT_VERTEX_CHANNEL});
	#endif
}
`;var eS=`
uniform float material_clearCoatGloss;
void getClearCoatGlossiness() {
	ccGlossiness = material_clearCoatGloss;
	#ifdef STD_CLEARCOATGLOSS_TEXTURE
	ccGlossiness *= texture2DBias({STD_CLEARCOATGLOSS_TEXTURE_NAME}, {STD_CLEARCOATGLOSS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_CLEARCOATGLOSS_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_CLEARCOATGLOSS_VERTEX
	ccGlossiness *= saturate(vVertexColor.{STD_CLEARCOATGLOSS_VERTEX_CHANNEL});
	#endif
	#ifdef STD_CLEARCOATGLOSS_INVERT
	ccGlossiness = 1.0 - ccGlossiness;
	#endif
	ccGlossiness += 0.0000001;
}
`;var tS=`
#ifdef STD_CLEARCOATNORMAL_TEXTURE
uniform float material_clearCoatBumpiness;
#endif
void getClearCoatNormal() {
#ifdef STD_CLEARCOATNORMAL_TEXTURE
	vec3 normalMap = {STD_CLEARCOATNORMAL_TEXTURE_DECODE}(texture2DBias({STD_CLEARCOATNORMAL_TEXTURE_NAME}, {STD_CLEARCOATNORMAL_TEXTURE_UV}, {STD_TEXTURE_BIAS}));
	normalMap = mix(vec3(0.0, 0.0, 1.0), normalMap, material_clearCoatBumpiness);
	ccNormalW = normalize(dTBN * normalMap);
#else
	ccNormalW = dVertexNormalW;
#endif
}
`;var sS=`
#ifdef CLIP_PLANES_MESH
	uniform vec4 clipPlanes[8];
	uniform vec2 clipParams;
#endif
#if defined(CLIP_PLANES_CAMERA) && !defined(SCREENSPACE)
	#define CLIP_PLANES_CAMERA_APPLY
	uniform vec4 camera_clipPlanes[8];
	uniform vec2 camera_clipParams;
#endif
bool isBehindClipPlane(vec4 plane, vec3 positionW) {
	return dot(plane.xyz, positionW) + plane.w < 0.0;
}
void applyClipPlanes(vec3 positionW) {
	#ifdef CLIP_PLANES_MESH
	{
		int count = int(clipParams.x);
		bool behindAny = false;
		bool behindAll = count > 0;
		for (int i = 0; i < 8; i++) {
			if (i >= count) break;
			bool behind = isBehindClipPlane(clipPlanes[i], positionW);
			behindAny = behindAny || behind;
			behindAll = behindAll && behind;
		}
		if (clipParams.y > 0.5 ? behindAll : behindAny) {
			discard;
		}
	}
	#endif
	#ifdef CLIP_PLANES_CAMERA_APPLY
	{
		int count = int(camera_clipParams.x);
		bool behindAny = false;
		bool behindAll = count > 0;
		for (int i = 0; i < 8; i++) {
			if (i >= count) break;
			bool behind = isBehindClipPlane(camera_clipPlanes[i], positionW);
			behindAny = behindAny || behind;
			behindAll = behindAll && behind;
		}
		if (camera_clipParams.y > 0.5 ? behindAll : behindAny) {
			discard;
		}
	}
	#endif
}
`;var iS=`
vec2 getCubemapFaceCoordinates(const vec3 dir, out float faceIndex, out vec2 tileOffset)
{
	vec3 vAbs = abs(dir);
	float ma;
	vec2 uv;
	if (vAbs.z >= vAbs.x && vAbs.z >= vAbs.y) {
		faceIndex = dir.z < 0.0 ? 5.0 : 4.0;
		ma = 0.5 / vAbs.z;
		uv = vec2(dir.z < 0.0 ? -dir.x : dir.x, -dir.y);
		tileOffset.x = 2.0;
		tileOffset.y = dir.z < 0.0 ? 1.0 : 0.0;
	} else if(vAbs.y >= vAbs.x) {
		faceIndex = dir.y < 0.0 ? 3.0 : 2.0;
		ma = 0.5 / vAbs.y;
		uv = vec2(dir.x, dir.y < 0.0 ? -dir.z : dir.z);
		tileOffset.x = 1.0;
		tileOffset.y = dir.y < 0.0 ? 1.0 : 0.0;
	} else {
		faceIndex = dir.x < 0.0 ? 1.0 : 0.0;
		ma = 0.5 / vAbs.x;
		uv = vec2(dir.x < 0.0 ? dir.z : -dir.z, -dir.y);
		tileOffset.x = 0.0;
		tileOffset.y = dir.x < 0.0 ? 1.0 : 0.0;
	}
	return uv * ma + 0.5;
}
vec2 getCubemapAtlasCoordinates(const vec3 omniAtlasViewport, float shadowEdgePixels, float shadowTextureResolution, const vec3 dir) {
	float faceIndex;
	vec2 tileOffset;
	vec2 uv = getCubemapFaceCoordinates(dir, faceIndex, tileOffset);
	float atlasFaceSize = omniAtlasViewport.z;
	float tileSize = shadowTextureResolution * atlasFaceSize;
	float offset = shadowEdgePixels / tileSize;
	uv = uv * vec2(1.0 - offset * 2.0) + vec2(offset * 1.0);
	uv *= atlasFaceSize;
	uv += tileOffset * atlasFaceSize;
	uv += omniAtlasViewport.xy;
	return uv;
}
`;var rS=`
vec3 _getCookieClustered(TEXTURE_ACCEPT(tex), vec2 uv, float intensity, vec4 cookieChannel) {
	vec4 pixel = mix(vec4(1.0), texture2DLod(tex, uv, 0.0), intensity);
	bool isRgb = dot(cookieChannel.rgb, vec3(1.0)) == 3.0;
	return isRgb ? pixel.rgb : vec3(dot(pixel, cookieChannel));
}
vec3 getCookie2DClustered(TEXTURE_ACCEPT(tex), mat4 transform, vec3 worldPosition, float intensity, vec4 cookieChannel) {
	vec4 projPos = transform * vec4(worldPosition, 1.0);
	return _getCookieClustered(TEXTURE_PASS(tex), projPos.xy / projPos.w, intensity, cookieChannel);
}
vec3 getCookieCubeClustered(TEXTURE_ACCEPT(tex), vec3 dir, float intensity, vec4 cookieChannel, float shadowTextureResolution, float shadowEdgePixels, vec3 omniAtlasViewport) {
	vec2 uv = getCubemapAtlasCoordinates(omniAtlasViewport, shadowEdgePixels, shadowTextureResolution, dir);
	return _getCookieClustered(TEXTURE_PASS(tex), uv, intensity, cookieChannel);
}
`;var aS=`
#include "lightBufferDefinesPS"
#include "clusteredLightUtilsPS"
#ifdef CLUSTER_COOKIES
	#include "clusteredLightCookiesPS"
#endif
#ifdef CLUSTER_SHADOWS
	#include "clusteredLightShadowsPS"
#endif
uniform highp usampler2D clusterWorldTexture;
uniform highp sampler2D lightsTexture;
#ifdef CLUSTER_SHADOWS
	uniform sampler2DShadow shadowAtlasTexture;
#endif
#ifdef CLUSTER_COOKIES
	uniform sampler2D cookieAtlasTexture;
#endif
uniform int clusterMaxCells;
uniform int numClusteredLights;
uniform int clusterTextureWidth;
uniform vec3 clusterCellsCountByBoundsSize;
uniform vec3 clusterBoundsMin;
uniform vec3 clusterBoundsDelta;
uniform ivec3 clusterCellsDot;
uniform ivec3 clusterCellsMax;
uniform vec2 shadowAtlasParams;
struct ClusterLightData {
	vec3 position;
	int lightIndex;
	vec3 direction;
	uint shape;
	vec3 color;
	float shadowIntensity;
	float range;
	float biasesData;
	float cookieIntensity;
	bool isSpot;
	bool falloffModeLinear;
	bool isDynamic;
	bool isLightmapped;
};
struct ClusterLightSpotData {
	float innerConeAngleCos;
	float outerConeAngleCos;
};
struct ClusterLightShadowData {
	float shadowBias;
	float shadowNormalBias;
};
mat4 lightProjectionMatrix;
uint clusterLightData_flags;
float clusterLightData_anglesData;
uint clusterLightData_colorBFlagsData;
vec4 sampleLightTextureF(int lightIndex, int index) {
	return texelFetch(lightsTexture, ivec2(index, lightIndex), 0);
}
ClusterLightData decodeClusterLightCore(int lightIndex) {
	ClusterLightData clusterLightData;
	clusterLightData.lightIndex = lightIndex;
	vec4 halfData = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_COLOR_ANGLES_BIAS});
	clusterLightData_anglesData = halfData.z;
	clusterLightData.biasesData = halfData.w;
	clusterLightData_colorBFlagsData = floatBitsToUint(halfData.y);
	vec2 colorRG = unpackHalf2x16(floatBitsToUint(halfData.x));
	vec2 colorB_flags = unpackHalf2x16(clusterLightData_colorBFlagsData);
	clusterLightData.color = vec3(colorRG, colorB_flags.x) * {LIGHT_COLOR_DIVIDER};
	vec4 lightPosRange = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_POSITION_RANGE});
	clusterLightData.position = lightPosRange.xyz;
	clusterLightData.range = lightPosRange.w;
	vec4 lightDir_Flags = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_DIRECTION_FLAGS});
	clusterLightData.direction = lightDir_Flags.xyz;
	clusterLightData_flags = floatBitsToUint(lightDir_Flags.w);
	clusterLightData.isSpot = (clusterLightData_flags & (1u << 30u)) != 0u;
	clusterLightData.shape = (clusterLightData_flags >> 28u) & 0x3u;
	clusterLightData.falloffModeLinear = (clusterLightData_flags & (1u << 27u)) == 0u;
	clusterLightData.shadowIntensity = float((clusterLightData_flags >> 0u) & 0xFFu) / 255.0;
	clusterLightData.cookieIntensity = float((clusterLightData_flags >> 8u) & 0xFFu) / 255.0;
	clusterLightData.isDynamic = (clusterLightData_flags & (1u << 22u)) != 0u;
	clusterLightData.isLightmapped = (clusterLightData_flags & (1u << 21u)) != 0u;
	return clusterLightData;
}
ClusterLightSpotData decodeClusterLightSpot() {
	uint angleFlags = (clusterLightData_colorBFlagsData >> 16u) & 0xFFFFu;
	vec2 angleValues = unpackHalf2x16(floatBitsToUint(clusterLightData_anglesData));
	float innerVal = angleValues.x;
	float outerVal = angleValues.y;
	float innerIsVersine = float(angleFlags & 1u);
	float outerIsVersine = float((angleFlags >> 1u) & 1u);
	return ClusterLightSpotData(
		mix(innerVal, 1.0 - innerVal, innerIsVersine),
		mix(outerVal, 1.0 - outerVal, outerIsVersine)
	);
}
vec3 decodeClusterLightOmniAtlasViewport(int lightIndex) {
	return sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_PROJ_MAT_0}).xyz;
}
#ifdef CLUSTER_AREALIGHTS
	#include "clusteredLightAreaPS"
#endif
mat4 decodeClusterLightProjectionMatrixData(int lightIndex) {
	vec4 m0 = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_PROJ_MAT_0});
	vec4 m1 = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_PROJ_MAT_1});
	vec4 m2 = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_PROJ_MAT_2});
	vec4 m3 = sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_PROJ_MAT_3});
	return mat4(m0, m1, m2, m3);
}
ClusterLightShadowData decodeClusterLightShadowData(float biasesData) {
	vec2 biases = unpackHalf2x16(floatBitsToUint(biasesData));
	return ClusterLightShadowData(biases.x, biases.y);
}
vec4 decodeClusterLightCookieData() {
	uint cookieFlags = (clusterLightData_flags >> 23u) & 0x0Fu;
	vec4 mask = vec4(uvec4(cookieFlags) & uvec4(1u, 2u, 4u, 8u));
	return step(1.0, mask);
}
void evaluateLight(
	ClusterLightData light, 
	vec3 worldNormal, 
	vec3 viewDir, 
	vec3 reflectionDir,
#if defined(LIT_CLEARCOAT)
	vec3 clearcoatReflectionDir,
#endif
	float gloss, 
	vec3 specularity, 
	vec3 geometricNormal, 
	mat3 tbn, 
#if defined(LIT_IRIDESCENCE)
	vec3 iridescenceFresnel,
#endif
	vec3 clearcoat_worldNormal,
	float clearcoat_gloss,
	float sheen_gloss,
	float iridescence_intensity
) {
	vec3 cookieAttenuation = vec3(1.0);
	float falloffAttenuation = 1.0;
	#ifdef CLUSTER_AREALIGHTS
		ClusterAreaLightLobes areaLobes = ClusterAreaLightLobes(0.0, 0.0, 0.0, 0.0);
	#endif
	#ifdef LIT_DIFFUSE_TRANSMISSION
		float transmissionAttenuation = 0.0;
	#endif
	vec3 lightDirW = evalOmniLight(light.position);
	vec3 lightDirNormW = normalize(lightDirW);
	#ifdef CLUSTER_AREALIGHTS
	if (light.shape != {LIGHTSHAPE_PUNCTUAL}) {
		falloffAttenuation = prepareClusterAreaLight(light, lightDirW);
	} else
	#endif
	{
		if (light.falloffModeLinear)
			falloffAttenuation = getFalloffLinear(light.range, lightDirW);
		else
			falloffAttenuation = getFalloffInvSquared(light.range, lightDirW);
	}
	if (falloffAttenuation > 0.00001) {
		#ifdef CLUSTER_AREALIGHTS
		if (light.shape != {LIGHTSHAPE_PUNCTUAL}) {
			areaLobes = evaluateClusterAreaLightLobes(light, worldNormal, viewDir, lightDirW, lightDirNormW, clearcoat_worldNormal);
			#ifdef LIT_DIFFUSE_TRANSMISSION
				transmissionAttenuation = areaLobes.transmission * falloffAttenuation;
			#endif
		} else
		#endif
		{
			#ifdef LIT_DIFFUSE_TRANSMISSION
				transmissionAttenuation = falloffAttenuation * getLightDiffuse(-worldNormal, viewDir, lightDirNormW);
			#endif
			falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);
		}
		if (light.isSpot) {
			ClusterLightSpotData spotData = decodeClusterLightSpot();
			float spotEffect = getSpotEffect(light.direction, spotData.innerConeAngleCos, spotData.outerConeAngleCos, lightDirNormW);
			falloffAttenuation *= spotEffect;
			#ifdef LIT_DIFFUSE_TRANSMISSION
				transmissionAttenuation *= spotEffect;
			#endif
		}
		#if defined(CLUSTER_COOKIES) || defined(CLUSTER_SHADOWS)
		#ifdef LIT_DIFFUSE_TRANSMISSION
		if (max(falloffAttenuation, transmissionAttenuation) > 0.00001) {
		#else
		if (falloffAttenuation > 0.00001) {
		#endif
			if (light.shadowIntensity > 0.0 || light.cookieIntensity > 0.0) {
				vec3 omniAtlasViewport = vec3(0.0);
				if (light.isSpot) {
					lightProjectionMatrix = decodeClusterLightProjectionMatrixData(light.lightIndex);
				} else {
					omniAtlasViewport = decodeClusterLightOmniAtlasViewport(light.lightIndex);
				}
				float shadowTextureResolution = shadowAtlasParams.x;
				float shadowEdgePixels = shadowAtlasParams.y;
				#ifdef CLUSTER_COOKIES
				if (light.cookieIntensity > 0.0) {
					vec4 cookieChannelMask = decodeClusterLightCookieData();
					if (light.isSpot) {
						cookieAttenuation = getCookie2DClustered(TEXTURE_PASS(cookieAtlasTexture), lightProjectionMatrix, litArgs_worldPosition, light.cookieIntensity, cookieChannelMask);
					} else {
						cookieAttenuation = getCookieCubeClustered(TEXTURE_PASS(cookieAtlasTexture), lightDirW, light.cookieIntensity, cookieChannelMask, shadowTextureResolution, shadowEdgePixels, omniAtlasViewport);
					}
				}
				#endif
				#ifdef CLUSTER_SHADOWS
				if (light.shadowIntensity > 0.0) {
					ClusterLightShadowData shadowData = decodeClusterLightShadowData(light.biasesData);
					vec4 shadowParams = vec4(shadowTextureResolution, shadowData.shadowNormalBias, shadowData.shadowBias, 1.0 / light.range);
					#ifdef LIT_DIFFUSE_TRANSMISSION
						vec3 shadowNormal = faceforward(geometricNormal, lightDirNormW, geometricNormal);
					#else
						vec3 shadowNormal = geometricNormal;
					#endif
					if (light.isSpot) {
						vec3 shadowCoord = getShadowCoordPerspZbufferNormalOffset(lightProjectionMatrix, shadowParams, shadowNormal);
						#if defined(CLUSTER_SHADOW_TYPE_PCF1)
							float shadow = getShadowSpotClusteredPCF1(SHADOWMAP_PASS(shadowAtlasTexture), shadowCoord, shadowParams);
						#elif defined(CLUSTER_SHADOW_TYPE_PCF3)
							float shadow = getShadowSpotClusteredPCF3(SHADOWMAP_PASS(shadowAtlasTexture), shadowCoord, shadowParams);
						#elif defined(CLUSTER_SHADOW_TYPE_PCF5)
							float shadow = getShadowSpotClusteredPCF5(SHADOWMAP_PASS(shadowAtlasTexture), shadowCoord, shadowParams);
						#elif defined(CLUSTER_SHADOW_TYPE_PCSS)
							float shadow = getShadowSpotClusteredPCSS(SHADOWMAP_PASS(shadowAtlasTexture), shadowCoord, shadowParams);
						#endif
						falloffAttenuation *= mix(1.0, shadow, light.shadowIntensity);
						#ifdef LIT_DIFFUSE_TRANSMISSION
							transmissionAttenuation *= mix(1.0, shadow, light.shadowIntensity);
						#endif
					} else {
						vec3 dir = normalOffsetPointShadow(shadowParams, light.position, lightDirW, lightDirNormW, shadowNormal);
						#if defined(CLUSTER_SHADOW_TYPE_PCF1)
							float shadow = getShadowOmniClusteredPCF1(SHADOWMAP_PASS(shadowAtlasTexture), shadowParams, omniAtlasViewport, shadowEdgePixels, dir);
						#elif defined(CLUSTER_SHADOW_TYPE_PCF3)
							float shadow = getShadowOmniClusteredPCF3(SHADOWMAP_PASS(shadowAtlasTexture), shadowParams, omniAtlasViewport, shadowEdgePixels, dir);
						#elif defined(CLUSTER_SHADOW_TYPE_PCF5)
							float shadow = getShadowOmniClusteredPCF5(SHADOWMAP_PASS(shadowAtlasTexture), shadowParams, omniAtlasViewport, shadowEdgePixels, dir);
						#endif
						falloffAttenuation *= mix(1.0, shadow, light.shadowIntensity);
						#ifdef LIT_DIFFUSE_TRANSMISSION
							transmissionAttenuation *= mix(1.0, shadow, light.shadowIntensity);
						#endif
					}
				}
				#endif
			}
		}
		#endif
		#ifdef CLUSTER_AREALIGHTS
		if (light.shape != {LIGHTSHAPE_PUNCTUAL}) {
			#ifdef LIT_DIFFUSE_TRANSMISSION
				addClusterAreaLight(areaLobes, falloffAttenuation, transmissionAttenuation, light.color * cookieAttenuation);
			#else
				addClusterAreaLight(areaLobes, falloffAttenuation, 0.0, light.color * cookieAttenuation);
			#endif
		} else
		#endif
		{
			{
				vec3 punctualDiffuse = falloffAttenuation * light.color * cookieAttenuation;
				#if defined(CLUSTER_AREALIGHTS)
				#if defined(LIT_SPECULAR)
					punctualDiffuse = mix(punctualDiffuse, vec3(0), specularity);
				#endif
				#endif
				dDiffuseLight += punctualDiffuse;
				#ifdef LIT_DIFFUSE_TRANSMISSION
					vec3 punctualTransmission = transmissionAttenuation * light.color * cookieAttenuation;
					#if defined(CLUSTER_AREALIGHTS)
					#if defined(LIT_SPECULAR)
						punctualTransmission = mix(punctualTransmission, vec3(0), specularity);
					#endif
					#endif
					dDiffuseTransmissionLight += punctualTransmission;
				#endif
			}
	 
			#ifdef LIT_SPECULAR
				vec3 halfDir = normalize(-lightDirNormW + viewDir);
				
				#ifdef LIT_SPECULAR_FRESNEL
					dSpecularLight += 
						getLightSpecular(halfDir, reflectionDir, worldNormal, viewDir, lightDirNormW, gloss, tbn) * falloffAttenuation * light.color * cookieAttenuation * 
						getFresnel(
							dot(viewDir, halfDir), 
							gloss, 
							specularity
						#if defined(LIT_IRIDESCENCE)
							, iridescenceFresnel,
							iridescence_intensity
						#endif
							);
				#else
					dSpecularLight += getLightSpecular(halfDir, reflectionDir, worldNormal, viewDir, lightDirNormW, gloss, tbn) * falloffAttenuation * light.color * cookieAttenuation * specularity;
				#endif
				#ifdef LIT_CLEARCOAT
					#ifdef LIT_SPECULAR_FRESNEL
						ccSpecularLight += getLightSpecular(halfDir, clearcoatReflectionDir, clearcoat_worldNormal, viewDir, lightDirNormW, clearcoat_gloss, tbn) * falloffAttenuation * light.color * cookieAttenuation * getFresnelCC(dot(viewDir, halfDir));
					#else
						ccSpecularLight += getLightSpecular(halfDir, clearcoatReflectionDir, clearcoat_worldNormal, viewDir, lightDirNormW, clearcoat_gloss, tbn) * falloffAttenuation * light.color * cookieAttenuation; 
					#endif
				#endif
				#ifdef LIT_SHEEN
					sSpecularLight += getLightSpecularSheen(halfDir, worldNormal, viewDir, lightDirNormW, sheen_gloss) * falloffAttenuation * light.color * cookieAttenuation;
				#endif
			#endif
		}
	}
	dAtten = falloffAttenuation;
	dLightDirNormW = lightDirNormW;
}
void evaluateClusterLight(
	int lightIndex, 
	vec3 worldNormal, 
	vec3 viewDir, 
	vec3 reflectionDir, 
#if defined(LIT_CLEARCOAT)
	vec3 clearcoatReflectionDir,
#endif
	float gloss, 
	vec3 specularity, 
	vec3 geometricNormal, 
	mat3 tbn, 
#if defined(LIT_IRIDESCENCE)
	vec3 iridescenceFresnel,
#endif
	vec3 clearcoat_worldNormal,
	float clearcoat_gloss,
	float sheen_gloss,
	float iridescence_intensity
) {
	ClusterLightData clusterLightData = decodeClusterLightCore(lightIndex);
	#ifdef CLUSTER_MESH_DYNAMIC_LIGHTS
		bool acceptLightMask = clusterLightData.isDynamic;
	#else
		bool acceptLightMask = clusterLightData.isLightmapped;
	#endif
	if (acceptLightMask)
		evaluateLight(
			clusterLightData, 
			worldNormal, 
			viewDir, 
			reflectionDir, 
#if defined(LIT_CLEARCOAT)
			clearcoatReflectionDir, 
#endif
			gloss, 
			specularity, 
			geometricNormal, 
			tbn, 
#if defined(LIT_IRIDESCENCE)
			iridescenceFresnel,
#endif
			clearcoat_worldNormal,
			clearcoat_gloss,
			sheen_gloss,
			iridescence_intensity
		);
}
void addClusteredLights(
	vec3 worldNormal, 
	vec3 viewDir, 
	vec3 reflectionDir, 
#if defined(LIT_CLEARCOAT)
	vec3 clearcoatReflectionDir,
#endif
	float gloss, 
	vec3 specularity, 
	vec3 geometricNormal, 
	mat3 tbn, 
#if defined(LIT_IRIDESCENCE)
	vec3 iridescenceFresnel,
#endif
	vec3 clearcoat_worldNormal,
	float clearcoat_gloss,
	float sheen_gloss,
	float iridescence_intensity
) {
	if (numClusteredLights <= 1)
		return;
	ivec3 cellCoords = ivec3(floor((litArgs_worldPosition - clusterBoundsMin) * clusterCellsCountByBoundsSize));
	if (!(any(lessThan(cellCoords, ivec3(0))) || any(greaterThanEqual(cellCoords, clusterCellsMax)))) {
		int cellIndex = cellCoords.x * clusterCellsDot.x + cellCoords.y * clusterCellsDot.y + cellCoords.z * clusterCellsDot.z;
		int clusterV = cellIndex / clusterTextureWidth;
		int clusterU = cellIndex - clusterV * clusterTextureWidth;
		for (int lightCellIndex = 0; lightCellIndex < clusterMaxCells; lightCellIndex++) {
			uint lightIndex = texelFetch(clusterWorldTexture, ivec2(clusterU + lightCellIndex, clusterV), 0).x;
			if (lightIndex == 0u)
				break;
			evaluateClusterLight(
				int(lightIndex), 
				worldNormal, 
				viewDir, 
				reflectionDir,
#if defined(LIT_CLEARCOAT)
				clearcoatReflectionDir,
#endif
				gloss, 
				specularity, 
				geometricNormal, 
				tbn, 
#if defined(LIT_IRIDESCENCE)
				iridescenceFresnel,
#endif
				clearcoat_worldNormal,
				clearcoat_gloss,
				sheen_gloss,
				iridescence_intensity
			); 
		}
	}
}
`;var oS=`
vec3 combineColor(vec3 albedo, vec3 sheenSpecularity, float clearcoatSpecularity) {
	vec3 ret = vec3(0);
	ret += albedo * dDiffuseLight;
#ifdef LIT_DIFFUSE_TRANSMISSION
	ret += litArgs_diffuseTransmission_color * dDiffuseTransmissionLight;
#endif
#ifdef LIT_SPECULAR
	ret += dSpecularLight;
#endif
#ifdef LIT_REFLECTIONS
	ret += dReflection.rgb * dReflection.a;
#endif
#ifdef LIT_SHEEN
	float sheenScaling = 1.0 - max(max(sheenSpecularity.r, sheenSpecularity.g), sheenSpecularity.b) * 0.157;
	ret = ret * sheenScaling + (sSpecularLight + sReflection.rgb) * sheenSpecularity;
#endif
#ifdef LIT_CLEARCOAT
	float clearCoatScaling = 1.0 - ccFresnel * clearcoatSpecularity;
	ret = ret * clearCoatScaling + (ccSpecularLight + ccReflection) * clearcoatSpecularity;
#endif
	return ret;
}
`;var nS=`
	varying vec2 uv0;
	uniform sampler2D blitTexture;
	void main(void) {
		gl_FragColor = texture2D(blitTexture, uv0);
	}
`;var lS=`
	varying vec2 uv0;
	uniform samplerCube blitTexture;
	uniform mat4 invViewProj;
	void main(void) {
		vec4 projPos = vec4(uv0 * 2.0 - 1.0, 0.5, 1.0);
		vec4 worldPos = invViewProj * projPos;
		gl_FragColor = textureCube(blitTexture, worldPos.xyz);
	}
`;var cS=`
	attribute vec2 vertex_position;
	varying vec2 uv0;
	void main(void) {
		gl_Position = vec4(vertex_position, 0.5, 1.0);
		uv0 = vertex_position.xy * 0.5 + 0.5;
		#ifndef WEBGPU
			uv0.y = 1.0 - uv0.y;
		#endif
	}
`;var hS=`
vec4 getCookie2D(sampler2D tex, mat4 transform, float intensity) {
	vec4 projPos = transform * vec4(litArgs_worldPosition, 1.0);
	projPos.xy /= projPos.w;
	return mix(vec4(1.0), texture2D(tex, projPos.xy), intensity);
}
vec4 getCookie2DClip(sampler2D tex, mat4 transform, float intensity) {
	vec4 projPos = transform * vec4(litArgs_worldPosition, 1.0);
	projPos.xy /= projPos.w;
	if (projPos.x < 0.0 || projPos.x > 1.0 || projPos.y < 0.0 || projPos.y > 1.0 || projPos.z < 0.0) return vec4(0.0);
	return mix(vec4(1.0), texture2D(tex, projPos.xy), intensity);
}
vec4 getCookie2DXform(sampler2D tex, mat4 transform, float intensity, vec4 cookieMatrix, vec2 cookieOffset) {
	vec4 projPos = transform * vec4(litArgs_worldPosition, 1.0);
	projPos.xy /= projPos.w;
	projPos.xy += cookieOffset;
	vec2 uv = mat2(cookieMatrix) * (projPos.xy-vec2(0.5)) + vec2(0.5);
	return mix(vec4(1.0), texture2D(tex, uv), intensity);
}
vec4 getCookie2DClipXform(sampler2D tex, mat4 transform, float intensity, vec4 cookieMatrix, vec2 cookieOffset) {
	vec4 projPos = transform * vec4(litArgs_worldPosition, 1.0);
	projPos.xy /= projPos.w;
	projPos.xy += cookieOffset;
	if (projPos.x < 0.0 || projPos.x > 1.0 || projPos.y < 0.0 || projPos.y > 1.0 || projPos.z < 0.0) return vec4(0.0);
	vec2 uv = mat2(cookieMatrix) * (projPos.xy-vec2(0.5)) + vec2(0.5);
	return mix(vec4(1.0), texture2D(tex, uv), intensity);
}
vec4 getCookieCube(samplerCube tex, mat4 transform, float intensity) {
	return mix(vec4(1.0), textureCube(tex, dLightDirNormW * mat3(transform)), intensity);
}
`;var fS=`
#if LIT_CUBEMAP_PROJECTION == BOX
	uniform vec3 envBoxMin;
	uniform vec3 envBoxMax;
#endif
vec3 cubeMapProject(vec3 nrdir) {
	#if LIT_CUBEMAP_PROJECTION == NONE
		return cubeMapRotate(nrdir);
	#endif
	#if LIT_CUBEMAP_PROJECTION == BOX
		nrdir = cubeMapRotate(nrdir);
		vec3 rbmax = (envBoxMax - litArgs_worldPosition) / nrdir;
		vec3 rbmin = (envBoxMin - litArgs_worldPosition) / nrdir;
		vec3 rbminmax = mix(rbmin, rbmax, vec3(greaterThan(nrdir, vec3(0.0))));
		float fa = min(min(rbminmax.x, rbminmax.y), rbminmax.z);
		vec3 posonbox = litArgs_worldPosition + nrdir * fa;
		vec3 envBoxPos = (envBoxMin + envBoxMax) * 0.5;
		return normalize(posonbox - envBoxPos);
	#endif
}
`;var dS=`
#ifdef CUBEMAP_ROTATION
uniform mat3 cubeMapRotationMatrix;
#endif
vec3 cubeMapRotate(vec3 refDir) {
#ifdef CUBEMAP_ROTATION
	return refDir * cubeMapRotationMatrix;
#else
	return refDir;
#endif
}
`;var uS=`
#ifdef DEBUG_ALBEDO_PASS
gl_FragColor = vec4(gammaCorrectOutput(dAlbedo), 1.0);
#endif
#ifdef DEBUG_UV0_PASS
gl_FragColor = vec4(litArgs_albedo , 1.0);
#endif
#ifdef DEBUG_WORLD_NORMAL_PASS
gl_FragColor = vec4(litArgs_worldNormal * 0.5 + 0.5, 1.0);
#endif
#ifdef DEBUG_OPACITY_PASS
gl_FragColor = vec4(vec3(litArgs_opacity) , 1.0);
#endif
#ifdef DEBUG_SPECULARITY_PASS
gl_FragColor = vec4(litArgs_specularity, 1.0);
#endif
#ifdef DEBUG_GLOSS_PASS
gl_FragColor = vec4(vec3(litArgs_gloss) , 1.0);
#endif
#ifdef DEBUG_METALNESS_PASS
gl_FragColor = vec4(vec3(litArgs_metalness) , 1.0);
#endif
#ifdef DEBUG_AO_PASS
gl_FragColor = vec4(vec3(litArgs_ao) , 1.0);
#endif
#ifdef DEBUG_EMISSION_PASS
gl_FragColor = vec4(gammaCorrectOutput(litArgs_emission), 1.0);
#endif
`;var mS=`
#ifdef DEBUG_LIGHTING_PASS
litArgs_albedo = vec3(0.5);
#ifdef LIT_DIFFUSE_TRANSMISSION
litArgs_diffuseTransmission_color = vec3(0.5);
#endif
#endif
#ifdef DEBUG_UV0_PASS
#ifdef VARYING_VUV0
litArgs_albedo = vec3(vUv0, 0);
#else
litArgs_albedo = vec3(0);
#endif
#endif
`;var pS=`
#ifndef _DECODE_INCLUDED_
#define _DECODE_INCLUDED_
vec3 decodeLinear(vec4 raw) {
	return raw.rgb;
}
float decodeGamma(float raw) {
	return raw <= 0.04045 ? raw * 0.0773993808 : pow(raw * 0.9478672986 + 0.0521327014, 2.4);
}
vec3 decodeGamma(vec3 raw) {
	return mix(pow(raw * 0.9478672986 + 0.0521327014, vec3(2.4)), raw * 0.0773993808, lessThanEqual(raw, vec3(0.04045)));
}
vec3 decodeGamma(vec4 raw) {
	return decodeGamma(raw.xyz);
}
vec3 decodeRGBM(vec4 raw) {
	vec3 color = (8.0 * raw.a) * raw.rgb;
	return color * color;
}
vec3 decodeRGBP(vec4 raw) {
	vec3 color = raw.rgb * (-raw.a * 7.0 + 8.0);
	return color * color;
}
vec3 decodeRGBE(vec4 raw) {
	if (raw.a == 0.0) {
		return vec3(0.0, 0.0, 0.0);
	} else {
		return raw.xyz * pow(2.0, raw.w * 255.0 - 128.0);
	}
}
vec4 passThrough(vec4 raw) {
	return raw;
}
vec3 unpackNormalXYZ(vec4 nmap) {
	return nmap.xyz * 2.0 - 1.0;
}
vec3 unpackNormalXY(vec4 nmap) {
	vec3 normal;
	normal.xy = nmap.wy * 2.0 - 1.0;
	normal.z = sqrt(1.0 - clamp(dot(normal.xy, normal.xy), 0.0, 1.0));
	return normal;
}
#endif
`;var _S=`
#ifndef _DETAILMODES_INCLUDED_
#define _DETAILMODES_INCLUDED_
vec3 detailMode_mul(vec3 c1, vec3 c2) {
	return c1 * c2;
}
vec3 detailMode_add(vec3 c1, vec3 c2) {
	return c1 + c2;
}
vec3 detailMode_screen(vec3 c1, vec3 c2) {
	return 1.0 - (1.0 - c1)*(1.0 - c2);
}
vec3 detailMode_overlay(vec3 c1, vec3 c2) {
	return mix(1.0 - 2.0 * (1.0 - c1)*(1.0 - c2), 2.0 * c1 * c2, step(c1, vec3(0.5)));
}
vec3 detailMode_min(vec3 c1, vec3 c2) {
	return min(c1, c2);
}
vec3 detailMode_max(vec3 c1, vec3 c2) {
	return max(c1, c2);
}
#endif
`;var gS=`
uniform vec3 material_diffuse;
#ifdef STD_DIFFUSEDETAIL_TEXTURE
	#include "detailModesPS"
#endif
void getAlbedo() {
	dAlbedo = material_diffuse.rgb;
	#ifdef STD_DIFFUSE_TEXTURE
		vec3 albedoTexture = {STD_DIFFUSE_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, {STD_DIFFUSE_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_DIFFUSE_TEXTURE_CHANNEL};
		#ifdef STD_DIFFUSEDETAIL_TEXTURE
			vec3 albedoDetail = {STD_DIFFUSEDETAIL_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSEDETAIL_TEXTURE_NAME}, {STD_DIFFUSEDETAIL_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_DIFFUSEDETAIL_TEXTURE_CHANNEL};
			albedoTexture = detailMode_{STD_DIFFUSEDETAIL_DETAILMODE}(albedoTexture, albedoDetail);
		#endif
		dAlbedo *= albedoTexture;
	#endif
	#ifdef STD_DIFFUSE_VERTEX
		dAlbedo *= saturate(vVertexColor.{STD_DIFFUSE_VERTEX_CHANNEL});
	#endif
}
`;var SS=`
uniform float material_diffuseTransmission;
void getDiffuseTransmission() {
	float diffuseTransmission = material_diffuseTransmission;
	#ifdef STD_DIFFUSETRANSMISSION_TEXTURE
	diffuseTransmission *= texture2DBias({STD_DIFFUSETRANSMISSION_TEXTURE_NAME}, {STD_DIFFUSETRANSMISSION_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_DIFFUSETRANSMISSION_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_DIFFUSETRANSMISSION_VERTEX
	diffuseTransmission *= saturate(vVertexColor.{STD_DIFFUSETRANSMISSION_VERTEX_CHANNEL});
	#endif
	dDiffuseTransmission = diffuseTransmission;
}
`;var TS=`
uniform vec3 material_diffuseTransmissionColor;
void getDiffuseTransmissionColor() {
	vec3 diffuseTransmissionColor = material_diffuseTransmissionColor;
	#ifdef STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE
	diffuseTransmissionColor *= {STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE_NAME}, {STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_DIFFUSETRANSMISSIONCOLOR_VERTEX
	diffuseTransmissionColor *= saturate(vVertexColor.{STD_DIFFUSETRANSMISSIONCOLOR_VERTEX_CHANNEL});
	#endif
	dDiffuseTransmissionColor = diffuseTransmissionColor;
}
`;var ES=`
#ifndef MESH_COLOR
	uniform vec3 material_emissive;
#endif
uniform float material_emissiveIntensity;
void getEmission() {
	#ifdef MESH_COLOR
		dEmission = mesh_color.rgb * material_emissiveIntensity;
	#else
		dEmission = material_emissive * material_emissiveIntensity;
	#endif
	#ifdef STD_EMISSIVE_TEXTURE
	dEmission *= {STD_EMISSIVE_TEXTURE_DECODE}(texture2DBias({STD_EMISSIVE_TEXTURE_NAME}, {STD_EMISSIVE_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_EMISSIVE_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_EMISSIVE_VERTEX
	dEmission *= saturate(vVertexColor.{STD_EMISSIVE_VERTEX_CHANNEL});
	#endif
}
`;var xS=`
vec4 encodeLinear(vec3 source) {
	return vec4(source, 1.0);
}
vec4 encodeGamma(vec3 source) {
	vec3 color = max(source, vec3(0.0));
	return vec4(mix(1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055, color * 12.92, lessThanEqual(color, vec3(0.0031308))), 1.0);
}
vec4 encodeRGBM(vec3 source) {
	vec4 result;
	result.rgb = pow(source.rgb, vec3(0.5));
	result.rgb *= 1.0 / 8.0;
	result.a = saturate( max( max( result.r, result.g ), max( result.b, 1.0 / 255.0 ) ) );
	result.a = ceil(result.a * 255.0) / 255.0;
	result.rgb /= result.a;
	return result;
}
vec4 encodeRGBP(vec3 source) {
	vec3 gamma = pow(source, vec3(0.5));
	float maxVal = min(8.0, max(1.0, max(gamma.x, max(gamma.y, gamma.z))));
	float v = 1.0 - ((maxVal - 1.0) / 7.0);
	v = ceil(v * 255.0) / 255.0;
	return vec4(gamma / (-v * 7.0 + 8.0), v);	
}
vec4 encodeRGBE(vec3 source) {
	float maxVal = max(source.x, max(source.y, source.z));
	if (maxVal < 1e-32) {
		return vec4(0, 0, 0, 0);
	} else {
		float e = ceil(log2(maxVal));
		return vec4(source / pow(2.0, e), (e + 128.0) / 255.0);
	}
}
`;var vS=`
	gl_FragColor.rgb = combineColor(litArgs_albedo, litArgs_sheen_specularity, litArgs_clearcoat_specularity);
	gl_FragColor.rgb += litArgs_emission;
	gl_FragColor.rgb = addFog(gl_FragColor.rgb);
	gl_FragColor.rgb = toneMap(gl_FragColor.rgb);
	gl_FragColor.rgb = gammaCorrectOutput(gl_FragColor.rgb);
`;var CS=`
#ifndef _ENVATLAS_INCLUDED_
#define _ENVATLAS_INCLUDED_
const float atlasSize = 512.0;
const float seamSize = 1.0 / atlasSize;
vec2 mapUv(vec2 uv, vec4 rect) {
	return vec2(mix(rect.x + seamSize, rect.x + rect.z - seamSize, uv.x),
				mix(rect.y + seamSize, rect.y + rect.w - seamSize, uv.y));
}
vec2 mapRoughnessUv(vec2 uv, float level) {
	float t = 1.0 / exp2(level);
	return mapUv(uv, vec4(0, 1.0 - t, t, t * 0.5));
}
vec2 mapShinyUv(vec2 uv, float level) {
	float t = 1.0 / exp2(level);
	return mapUv(uv, vec4(1.0 - t, 1.0 - t, t, t * 0.5));
}
#endif
`;var AS=`
#ifdef LIT_SKYBOX_INTENSITY
	uniform float skyboxIntensity;
#endif
vec3 processEnvironment(vec3 color) {
	#ifdef LIT_SKYBOX_INTENSITY
		return color * skyboxIntensity;
	#else
		return color;
	#endif
}
`;var RS=`
float getFalloffWindow(float lightRadius, vec3 lightDir) {
	float sqrDist = dot(lightDir, lightDir);
	float invRadius = 1.0 / lightRadius;
	return square(saturate(1.0 - square(sqrDist * square(invRadius))));
}
float getFalloffInvSquared(float lightRadius, vec3 lightDir) {
	float sqrDist = dot(lightDir, lightDir);
	float falloff = 1.0 / (sqrDist + 1.0);
	float invRadius = 1.0 / lightRadius;
	falloff *= 16.0;
	falloff *= square(saturate(1.0 - square(sqrDist * square(invRadius))));
	return falloff;
}
`;var yS=`
float getFalloffLinear(float lightRadius, vec3 lightDir) {
	float d = length(lightDir);
	return max(((lightRadius - d) / lightRadius), 0.0);
}
`;var PS=`
#ifndef TBNBASIS
	#define TBNBASIS
	uniform float tbnBasis;
#endif
vec3 getFlatNormal(vec3 worldPos) {
	vec3 normal = cross(dFdx(worldPos), dFdy(worldPos));
	float basis = gl_FrontFacing ? tbnBasis : -tbnBasis;
	float len = length(normal);
	return len > 0.0 ? normal * (basis / len) : vec3(0.0, 1.0, 0.0);
}
`;var DS=`
#ifndef FLOAT_AS_UINT
#define FLOAT_AS_UINT
vec4 float2uint(float value) {
	uint intBits = floatBitsToUint(value);
	return vec4(
		float((intBits >> 24u) & 0xFFu) / 255.0,
		float((intBits >> 16u) & 0xFFu) / 255.0,
		float((intBits >> 8u) & 0xFFu) / 255.0,
		float(intBits & 0xFFu) / 255.0
	);
}
float uint2float(vec4 value) {
	uint intBits = 
		(uint(value.r * 255.0) << 24u) |
		(uint(value.g * 255.0) << 16u) |
		(uint(value.b * 255.0) << 8u) |
		uint(value.a * 255.0);
	return uintBitsToFloat(intBits);
}
vec4 float2vec4(float value) {
	#if defined(CAPS_TEXTURE_FLOAT_RENDERABLE)
		return vec4(value, 1.0, 1.0, 1.0);
	#else
		return float2uint(value);
	#endif
}
#endif
`;var LS=`
#ifndef SCENE_TEXTURES
#define SCENE_TEXTURES
void writeSceneTextureDepth(float linearDepth, float alpha) {
	#ifdef SCENE_TEXTURE_DEPTH
		pcFragColor{SCENE_TEXTURE_DEPTH_SLOT} = vec4(alpha / max(linearDepth, 1e-6), 0.0, 0.0, alpha);
	#endif
}
#endif
`;var IS=`
float dBlendModeFogFactor = 1.0;
#if (FOG != NONE)
	uniform vec3 fog_color;
	#if (FOG == LINEAR)
		uniform float fog_start;
		uniform float fog_end;
	#else
		uniform float fog_density;
	#endif
#endif
#ifdef VERTEXSHADER
	float getFogFactor(float depth) {
#else
	float getFogFactor() {
		#ifdef REVERSE_Z
			float depth = (1.0 - gl_FragCoord.z) / gl_FragCoord.w;
		#else
			float depth = gl_FragCoord.z / gl_FragCoord.w;
		#endif
#endif
	float fogFactor = 0.0;
	#if (FOG == LINEAR)
		fogFactor = (fog_end - depth) / (fog_end - fog_start);
	#elif (FOG == EXP)
		fogFactor = exp(-depth * fog_density);
	#elif (FOG == EXP2)
		fogFactor = exp(-depth * depth * fog_density * fog_density);
	#endif
	return clamp(fogFactor, 0.0, 1.0);
}
#ifdef VERTEXSHADER
	vec3 addFog(vec3 color, float depth) {
		#if (FOG != NONE)
			return mix(fog_color * dBlendModeFogFactor, color, getFogFactor(depth));
		#endif
		return color;
	}
#else
	vec3 addFog(vec3 color) {
		#if (FOG != NONE)
			return mix(fog_color * dBlendModeFogFactor, color, getFogFactor());
		#endif
		return color;
	}
#endif
`;var wS=`
float pow5(float x) {
	float x2 = x * x;
	return x2 * x2 * x;
}
vec3 getFresnel(
		float cosTheta, 
		float gloss, 
		vec3 specularity
#if defined(LIT_IRIDESCENCE)
		, vec3 iridescenceFresnel, 
		float iridescenceIntensity
#endif
	) {
	float fresnel = pow5(1.0 - saturate(cosTheta));
	float glossSq = gloss * gloss;
	float specIntensity = max(specularity.r, max(specularity.g, specularity.b));
	vec3 ret = specularity + (max(vec3(glossSq * specIntensity), specularity) - specularity) * fresnel;
#if defined(LIT_IRIDESCENCE)
	return mix(ret, iridescenceFresnel, iridescenceIntensity);
#else
	return ret;
#endif	
}
float getFresnelCC(float cosTheta) {
	float fresnel = pow5(1.0 - saturate(cosTheta));
	return 0.04 + (1.0 - 0.04) * fresnel;
}
`;var MS=`
attribute vec2 vertex_position;
varying vec2 vUv0;
void main(void)
{
	gl_Position = vec4(vertex_position, 0.5, 1.0);
	vUv0 = vertex_position.xy * 0.5 + 0.5;
}
`;var bS=`
#include "decodePS"
#if (GAMMA == SRGB)
	float gammaCorrectInput(float color) {
		return decodeGamma(color);
	}
	vec3 gammaCorrectInput(vec3 color) {
		return decodeGamma(color);
	}
	vec4 gammaCorrectInput(vec4 color) {
		return vec4(decodeGamma(color.xyz), color.w);
	}
	vec3 gammaCorrectOutput(vec3 color) {
		color = max(color, vec3(0.0));
		return mix(1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055, color * 12.92, lessThanEqual(color, vec3(0.0031308)));
	}
#else
	float gammaCorrectInput(float color) {
		return color;
	}
	vec3 gammaCorrectInput(vec3 color) {
		return color;
	}
	vec4 gammaCorrectInput(vec4 color) {
		return color;
	}
	vec3 gammaCorrectOutput(vec3 color) {
		return color;
	}
#endif
`;var FS=`
#ifdef STD_GLOSS_CONSTANT
uniform float material_gloss;
#endif
void getGlossiness() {
	dGlossiness = 1.0;
	#ifdef STD_GLOSS_CONSTANT
	dGlossiness *= material_gloss;
	#endif
	#ifdef STD_GLOSS_TEXTURE
	dGlossiness *= texture2DBias({STD_GLOSS_TEXTURE_NAME}, {STD_GLOSS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_GLOSS_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_GLOSS_VERTEX
	dGlossiness *= saturate(vVertexColor.{STD_GLOSS_VERTEX_CHANNEL});
	#endif
	#ifdef STD_GLOSS_INVERT
	dGlossiness = 1.0 - dGlossiness;
	#endif
	dGlossiness += 0.0000001;
}
`;var OS=`
	attribute vec2 aPosition;
	varying vec2 uv0;
	void main(void)
	{
		gl_Position = vec4(aPosition, 0.0, 1.0);
		uv0 = getImageEffectUV((aPosition.xy + 1.0) * 0.5);
	}
`;var NS=`
		#include "gammaPS"
		varying vec4 color;
		void main(void) {
			gl_FragColor = vec4(gammaCorrectOutput(decodeGamma(color.rgb)), color.a);
		}
`;var BS=`
	attribute vec4 vertex_position;
	attribute vec4 vertex_color;
	uniform mat4 matrix_model;
	uniform mat4 matrix_viewProjection;
	varying vec4 color;
	void main(void) {
		color = vertex_color;
		gl_Position = matrix_viewProjection * matrix_model * vertex_position;
	}
`;var US=`
uniform float material_iridescenceRefractionIndex;
float iridescence_iorToFresnel(float transmittedIor, float incidentIor) {
	return pow((transmittedIor - incidentIor) / (transmittedIor + incidentIor), 2.0);
}
vec3 iridescence_iorToFresnel(vec3 transmittedIor, float incidentIor) {
	return pow((transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor)), vec3(2.0));
}
vec3 iridescence_fresnelToIor(vec3 f0) {
	vec3 sqrtF0 = sqrt(f0);
	return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}
vec3 iridescence_sensitivity(float opd, vec3 shift) {
	float PI = 3.141592653589793;
	float phase = 2.0 * PI * opd * 1.0e-9;
	const vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
	const vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
	const vec3 var = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
	vec3 xyz = val * sqrt(2.0 * PI * var) * cos(pos * phase + shift) * exp(-pow(phase, 2.0) * var);
	xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift[0]) * exp(-4.5282e+09 * pow(phase, 2.0));
	xyz /= vec3(1.0685e-07);
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
	   -1.5371385,  1.8760108, -0.2040259,
	   -0.4985314,  0.0415560,  1.0572252
	);
	return XYZ_TO_REC709 * xyz;
}
float iridescence_fresnel(float cosTheta, float f0) {
	float x = clamp(1.0 - cosTheta, 0.0, 1.0);
	float x2 = x * x;
	float x5 = x * x2 * x2;
	return f0 + (1.0 - f0) * x5;
} 
vec3 iridescence_fresnel(float cosTheta, vec3 f0) {
	float x = clamp(1.0 - cosTheta, 0.0, 1.0);
	float x2 = x * x;
	float x5 = x * x2 * x2; 
	return f0 + (vec3(1.0) - f0) * x5;
}
vec3 calcIridescence(float outsideIor, float cosTheta, vec3 base_f0, float iridescenceThickness) {
	float PI = 3.141592653589793;
	float iridescenceIor = mix(outsideIor, material_iridescenceRefractionIndex, smoothstep(0.0, 0.03, iridescenceThickness));
	float sinTheta2Sq = pow(outsideIor / iridescenceIor, 2.0) * (1.0 - pow(cosTheta, 2.0));
	float cosTheta2Sq = 1.0 - sinTheta2Sq;
	if (cosTheta2Sq < 0.0) {
		return vec3(1.0);
	}
	float cosTheta2 = sqrt(cosTheta2Sq);
	float r0 = iridescence_iorToFresnel(iridescenceIor, outsideIor);
	float r12 = iridescence_fresnel(cosTheta, r0);
	float r21 = r12;
	float t121 = 1.0 - r12;
	float phi12 = iridescenceIor < outsideIor ? PI : 0.0;
	float phi21 = PI - phi12;
	vec3 baseIor = iridescence_fresnelToIor(base_f0 + vec3(0.0001));
	vec3 r1 = iridescence_iorToFresnel(baseIor, iridescenceIor);
	vec3 r23 = iridescence_fresnel(cosTheta2, r1);
	vec3 phi23 = vec3(0.0);
	if (baseIor[0] < iridescenceIor) phi23[0] = PI;
	if (baseIor[1] < iridescenceIor) phi23[1] = PI;
	if (baseIor[2] < iridescenceIor) phi23[2] = PI;
	float opd = 2.0 * iridescenceIor * iridescenceThickness * cosTheta2;
	vec3 phi = vec3(phi21) + phi23; 
	vec3 r123Sq = clamp(r12 * r23, 1e-5, 0.9999);
	vec3 r123 = sqrt(r123Sq);
	vec3 rs = pow(t121, 2.0) * r23 / (1.0 - r123Sq);
	vec3 c0 = r12 + rs;
	vec3 i = c0;
	vec3 cm = rs - t121;
	for (int m = 1; m <= 2; m++) {
		cm *= r123;
		vec3 sm = 2.0 * iridescence_sensitivity(float(m) * opd, float(m) * phi);
		i += cm * sm;
	}
	return max(i, vec3(0.0));
}
vec3 getIridescence(float cosTheta, vec3 specularity, float iridescenceThickness) {
	return calcIridescence(1.0, cosTheta, specularity, iridescenceThickness);
}
`;var kS=`
#ifdef STD_IRIDESCENCE_CONSTANT
uniform float material_iridescence;
#endif
void getIridescence() {
	float iridescence = 1.0;
	#ifdef STD_IRIDESCENCE_CONSTANT
	iridescence *= material_iridescence;
	#endif
	#ifdef STD_IRIDESCENCE_TEXTURE
	iridescence *= texture2DBias({STD_IRIDESCENCE_TEXTURE_NAME}, {STD_IRIDESCENCE_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_IRIDESCENCE_TEXTURE_CHANNEL};
	#endif
	dIridescence = iridescence; 
}
`;var VS=`
uniform float material_iridescenceThicknessMax;
#ifdef STD_IRIDESCENCETHICKNESS_TEXTURE
uniform float material_iridescenceThicknessMin;
#endif
void getIridescenceThickness() {
	#ifdef STD_IRIDESCENCETHICKNESS_TEXTURE
		float blend = texture2DBias({STD_IRIDESCENCETHICKNESS_TEXTURE_NAME}, {STD_IRIDESCENCETHICKNESS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_IRIDESCENCETHICKNESS_TEXTURE_CHANNEL};
		float iridescenceThickness = mix(material_iridescenceThicknessMin, material_iridescenceThicknessMax, blend);
	#else
		float iridescenceThickness = material_iridescenceThicknessMax;
	#endif
	dIridescenceThickness = iridescenceThickness; 
}
`;var GS=`
#ifdef STD_IOR_CONSTANT
uniform float material_refractionIndex;
#endif
void getIor() {
#ifdef STD_IOR_CONSTANT
	dIor = material_refractionIndex;
#else
	dIor = 1.0 / 1.5;
#endif
}
`;var HS=`
#if defined(LIGHT{i})
	uniform vec3 light{i}_color;
	#if LIGHT{i}TYPE == DIRECTIONAL
		uniform vec3 light{i}_direction;
	#else
		#define LIT_CODE_LIGHTS_POINT
		uniform vec3 light{i}_position;
		uniform float light{i}_radius;
		#if LIGHT{i}TYPE == SPOT
			#define LIT_CODE_LIGHTS_SPOT
			uniform vec3 light{i}_direction;
			uniform float light{i}_innerConeAngle;
			uniform float light{i}_outerConeAngle;
		#endif
	#endif
	#if LIGHT{i}SHAPE != PUNCTUAL
		#define LIT_CODE_FALLOFF_SQUARED
		#if LIGHT{i}TYPE == DIRECTIONAL
			uniform vec3 light{i}_position;
		#endif
		uniform vec3 light{i}_halfWidth;
		uniform vec3 light{i}_halfHeight;
	#else
		#if LIGHT{i}FALLOFF == LINEAR
			#define LIT_CODE_FALLOFF_LINEAR
		#endif
		#if LIGHT{i}FALLOFF == INVERSESQUARED
			#define LIT_CODE_FALLOFF_SQUARED
		#endif
	#endif
	#if defined(LIGHT{i}CASTSHADOW)
		#if LIGHT{i}TYPE != OMNI
			uniform mat4 light{i}_shadowMatrix;
		#endif
		uniform float light{i}_shadowIntensity;
		uniform vec4 light{i}_shadowParams;
		#if LIGHT{i}SHADOWTYPE == PCSS_32F
			uniform float light{i}_shadowSearchArea;
			uniform vec4 light{i}_cameraParams;
			#if LIGHT{i}TYPE == DIRECTIONAL
				uniform vec4 light{i}_softShadowParams;
				uniform mat4 light{i}_shadowCascadeParams;
			#endif
		#endif
		#if LIGHT{i}TYPE == DIRECTIONAL
			uniform mat4 light{i}_shadowMatrixPalette[4];
			uniform vec4 light{i}_shadowCascadeDistances;
			uniform int light{i}_shadowCascadeCount;
			uniform float light{i}_shadowCascadeBlend;
		#endif
		#if LIGHT{i}TYPE == OMNI
			#if defined(LIGHT{i}SHADOW_PCF)
				uniform samplerCubeShadow light{i}_shadowMap;
			#else
				uniform samplerCube light{i}_shadowMap;
			#endif
		#else
			#if defined(LIGHT{i}SHADOW_PCF)
				uniform sampler2DShadow light{i}_shadowMap;
			#else
				uniform sampler2D light{i}_shadowMap;
			#endif
		#endif
	#endif
	#if defined(LIGHT{i}COOKIE)
		#define LIT_CODE_COOKIE
		#if LIGHT{i}TYPE == OMNI
			uniform samplerCube light{i}_cookie;
			uniform float light{i}_cookieIntensity;
			uniform mat4 light{i}_shadowMatrix;
		#endif
		#if LIGHT{i}TYPE == SPOT
			uniform sampler2D light{i}_cookie;
			uniform float light{i}_cookieIntensity;
			#if !defined(LIGHT{i}CASTSHADOW)
				uniform mat4 light{i}_shadowMatrix;
			#endif
			#if defined(LIGHT{i}COOKIE_TRANSFORM)
				uniform vec4 light{i}_cookieMatrix;
				uniform vec2 light{i}_cookieOffset;
			#endif
		#endif
	#endif
#endif
`;var zS=`
float getLightDiffuse(vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm) {
	return max(dot(worldNormal, -lightDirNorm), 0.0);
}
`;var WS=`
vec3 evalOmniLight(vec3 lightPosW) {
	return litArgs_worldPosition - lightPosW;
}
`;var XS=`
#if defined(LIGHT{i})
	evaluateLight{i}(
		#if defined(LIT_IRIDESCENCE)
			iridescenceFresnel
		#endif
	);
#endif
`;var YS=`
#if defined(LIGHT{i})
void evaluateLight{i}(
	#if defined(LIT_IRIDESCENCE)
		vec3 iridescenceFresnel
	#endif
) {
	vec3 lightColor = light{i}_color;
	#if LIGHT{i}TYPE != DIRECTIONAL || !defined(LIT_SHADOW_CATCHER)
		if (all(equal(lightColor, vec3(0.0)))) {
			dAtten = 0.0;
			return;
		}
	#endif
	#if LIGHT{i}TYPE == DIRECTIONAL
		dLightDirNormW = light{i}_direction;
		dAtten = 1.0;
	#else
		
		vec3 lightDirW = evalOmniLight(light{i}_position);
		dLightDirNormW = normalize(lightDirW);
		#if defined(LIGHT{i}COOKIE)
			#if LIGHT{i}TYPE == SPOT
				#ifdef LIGHT{i}COOKIE_FALLOFF
					#ifdef LIGHT{i}COOKIE_TRANSFORM
						vec3 cookieAttenuation = getCookie2DXform(light{i}_cookie, light{i}_shadowMatrix, light{i}_cookieIntensity, light{i}_cookieMatrix, light{i}_cookieOffset).{LIGHT{i}COOKIE_CHANNEL};
					#else
						vec3 cookieAttenuation = getCookie2D(light{i}_cookie, light{i}_shadowMatrix, light{i}_cookieIntensity).{LIGHT{i}COOKIE_CHANNEL};
					#endif
				#else
					#ifdef LIGHT{i}COOKIE_TRANSFORM
						vec3 cookieAttenuation = getCookie2DClipXform(light{i}_cookie, light{i}_shadowMatrix, light{i}_cookieIntensity, light{i}_cookieMatrix, light{i}_cookieOffset).{LIGHT{i}COOKIE_CHANNEL};
					#else
						vec3 cookieAttenuation = getCookie2DClip(light{i}_cookie, light{i}_shadowMatrix, light{i}_cookieIntensity).{LIGHT{i}COOKIE_CHANNEL};
					#endif
				#endif
			#endif
			#if LIGHT{i}TYPE == OMNI
				vec3 cookieAttenuation = getCookieCube(light{i}_cookie, light{i}_shadowMatrix, light{i}_cookieIntensity).{LIGHT{i}COOKIE_CHANNEL};
			#endif
			lightColor *= cookieAttenuation;
		#endif
		#if LIGHT{i}SHAPE == PUNCTUAL
			#if LIGHT{i}FALLOFF == LINEAR
				dAtten = getFalloffLinear(light{i}_radius, lightDirW);
			#else
				dAtten = getFalloffInvSquared(light{i}_radius, lightDirW);
			#endif
		#else
			dAtten = getFalloffWindow(light{i}_radius, lightDirW);
		#endif
		#if LIGHT{i}TYPE == SPOT
			#if !defined(LIGHT{i}COOKIE) || defined(LIGHT{i}COOKIE_FALLOFF)
				dAtten *= getSpotEffect(light{i}_direction, light{i}_innerConeAngle, light{i}_outerConeAngle, dLightDirNormW);
			#endif
		#endif
	#endif
	if (dAtten < 0.00001) {
		return;
	}
	#if LIGHT{i}SHAPE != PUNCTUAL
		#if LIGHT{i}SHAPE == RECT
			calcRectLightValues(light{i}_position, light{i}_halfWidth, light{i}_halfHeight);
		#elif LIGHT{i}SHAPE == DISK
			calcDiskLightValues(light{i}_position, light{i}_halfWidth, light{i}_halfHeight);
		#elif LIGHT{i}SHAPE == SPHERE
			calcSphereLightValues(light{i}_position, light{i}_halfWidth, light{i}_halfHeight);
		#endif
	#endif
	#ifdef LIT_DIFFUSE_TRANSMISSION
		#if LIGHT{i}SHAPE == PUNCTUAL
			float attenTransmission = dAtten * getLightDiffuse(-litArgs_worldNormal, vec3(0.0), dLightDirNormW);
		#elif LIGHT{i}TYPE == DIRECTIONAL
			float attenTransmission = dAtten * getLightDiffuse(-litArgs_worldNormal, dViewDirW, dLightDirNormW);
		#elif LIGHT{i}SHAPE == RECT
			float attenTransmission = dAtten * getRectLightDiffuse(-litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
		#elif LIGHT{i}SHAPE == DISK
			float attenTransmission = dAtten * getDiskLightDiffuse(-litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
		#elif LIGHT{i}SHAPE == SPHERE
			float attenTransmission = dAtten * getSphereLightDiffuse(-litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
		#endif
	#endif
	#if LIGHT{i}SHAPE != PUNCTUAL
		#if LIGHT{i}TYPE == DIRECTIONAL
			float attenDiffuse = getLightDiffuse(litArgs_worldNormal, dViewDirW, dLightDirNormW);
		#else
			#if LIGHT{i}SHAPE == RECT
				float attenDiffuse = getRectLightDiffuse(litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
			#elif LIGHT{i}SHAPE == DISK
				float attenDiffuse = getDiskLightDiffuse(litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
			#elif LIGHT{i}SHAPE == SPHERE
				float attenDiffuse = getSphereLightDiffuse(litArgs_worldNormal, dViewDirW, lightDirW, dLightDirNormW) * 16.0;
			#endif
		#endif
	#else
		dAtten *= getLightDiffuse(litArgs_worldNormal, vec3(0.0), dLightDirNormW);
	#endif
	#ifdef LIGHT{i}CASTSHADOW
		#if LIGHT{i}TYPE == DIRECTIONAL
			float shadow = getShadow{i}(vec3(0.0));
		#else
			float shadow = getShadow{i}(lightDirW);
		#endif
		#ifdef LIGHT{i}_SHADOW_CASCADE_BLEND
			float shadowDistance = light{i}_shadowCascadeDistances.w;
			float shadowFade = smoothstep(light{i}_shadowCascadeBlend * shadowDistance, shadowDistance, dViewDepth);
			shadow = mix(shadow, 1.0, shadowFade);
		#endif
		shadow = mix(1.0, shadow, light{i}_shadowIntensity);
		dAtten *= shadow;
		#ifdef LIT_DIFFUSE_TRANSMISSION
			attenTransmission *= shadow;
		#endif
		#if defined(LIT_SHADOW_CATCHER) && LIGHT{i}TYPE == DIRECTIONAL
			dShadowCatcher *= shadow;
		#endif			
	#endif
	#if defined(STD_PARALLAX_SELF_SHADOW) && LIGHT{i}TYPE == DIRECTIONAL
		dAtten *= getParallaxSelfShadow(dLightDirNormW);
	#endif
	#if LIGHT{i}SHAPE != PUNCTUAL
		#ifdef LIT_SPECULAR
			dDiffuseLight += ((attenDiffuse * dAtten) * lightColor) * (1.0 - dLTCSpecFres);
			#ifdef LIT_DIFFUSE_TRANSMISSION
				dDiffuseTransmissionLight += (attenTransmission * lightColor) * (1.0 - dLTCSpecFres);
			#endif
		#else
			dDiffuseLight += (attenDiffuse * dAtten) * lightColor;
			#ifdef LIT_DIFFUSE_TRANSMISSION
				dDiffuseTransmissionLight += attenTransmission * lightColor;
			#endif
		#endif						
	#else
		#if defined(AREA_LIGHTS) && defined(LIT_SPECULAR)
			dDiffuseLight += (dAtten * lightColor) * (1.0 - litArgs_specularity);
			#ifdef LIT_DIFFUSE_TRANSMISSION
				dDiffuseTransmissionLight += (attenTransmission * lightColor) * (1.0 - litArgs_specularity);
			#endif
		#else
			dDiffuseLight += dAtten * lightColor;
			#ifdef LIT_DIFFUSE_TRANSMISSION
				dDiffuseTransmissionLight += attenTransmission * lightColor;
			#endif
		#endif
	#endif
	#ifdef LIGHT{i}AFFECT_SPECULARITY
		#if LIGHT{i}SHAPE != PUNCTUAL
			#ifdef LIT_CLEARCOAT
				#if LIGHT{i}SHAPE == RECT
					ccSpecularLight += ccLTCSpecFres * getRectLightSpecularCC(litArgs_clearcoat_worldNormal, dViewDirW) * dAtten * lightColor;
				#elif LIGHT{i}SHAPE == DISK
					ccSpecularLight += ccLTCSpecFres * getDiskLightSpecularCC(litArgs_clearcoat_worldNormal, dViewDirW) * dAtten * lightColor;
				#elif LIGHT{i}SHAPE == SPHERE
					ccSpecularLight += ccLTCSpecFres * getSphereLightSpecularCC(litArgs_clearcoat_worldNormal, dViewDirW) * dAtten * lightColor;
				#endif
			#endif
			#ifdef LIT_SPECULAR
				#if LIGHT{i}SHAPE == RECT
					dSpecularLight += dLTCSpecFres * getRectLightSpecular(litArgs_worldNormal, dViewDirW) * dAtten * lightColor;
				#elif LIGHT{i}SHAPE == DISK
					dSpecularLight += dLTCSpecFres * getDiskLightSpecular(litArgs_worldNormal, dViewDirW) * dAtten * lightColor;
				#elif LIGHT{i}SHAPE == SPHERE
					dSpecularLight += dLTCSpecFres * getSphereLightSpecular(litArgs_worldNormal, dViewDirW) * dAtten * lightColor;
				#endif
			#endif
		#else
			#if LIGHT{i}TYPE == DIRECTIONAL && LIT_FRESNEL_MODEL != NONE
				#define LIGHT{i}FRESNEL
			#endif
			#ifdef LIT_SPECULAR
				vec3 halfDirW = normalize(-dLightDirNormW + dViewDirW);
			#endif
			#ifdef LIT_CLEARCOAT
				vec3 lightspecularCC = getLightSpecular(halfDirW, ccReflDirW, litArgs_clearcoat_worldNormal, dViewDirW, dLightDirNormW, litArgs_clearcoat_gloss, dTBN) * dAtten * lightColor;
				#ifdef LIGHT{i}FRESNEL
					lightspecularCC *= getFresnelCC(dot(dViewDirW, halfDirW));
				#endif
				ccSpecularLight += lightspecularCC;
			#endif
			#ifdef LIT_SHEEN
				sSpecularLight += getLightSpecularSheen(halfDirW, litArgs_worldNormal, dViewDirW, dLightDirNormW, litArgs_sheen_gloss) * dAtten * lightColor;
			#endif
			#ifdef LIT_SPECULAR
				vec3 lightSpecular = getLightSpecular(halfDirW, dReflDirW, litArgs_worldNormal, dViewDirW, dLightDirNormW, litArgs_gloss, dTBN) * dAtten * lightColor;
				#ifdef LIGHT{i}FRESNEL
					#if defined(LIT_IRIDESCENCE)
						lightSpecular *= getFresnel(dot(dViewDirW, halfDirW), litArgs_gloss, litArgs_specularity, iridescenceFresnel, litArgs_iridescence_intensity);
					#else
						lightSpecular *= getFresnel(dot(dViewDirW, halfDirW), litArgs_gloss, litArgs_specularity);
					#endif
				#else
					lightSpecular *= litArgs_specularity;
				#endif
				
				dSpecularLight += lightSpecular;
			#endif
		#endif
	#endif
}
#endif
`;var qS=`
#ifdef LIGHT{i}CASTSHADOW
	#ifdef LIGHT{i}_SHADOW_SAMPLE_POINT
		vec3 getShadowSampleCoordOmni{i}(vec4 shadowParams, vec3 worldPosition, vec3 lightPos, inout vec3 lightDir, vec3 lightDirNorm, vec3 normal) {
			#ifdef LIGHT{i}_SHADOW_SAMPLE_NORMAL_OFFSET
				float distScale = length(lightDir);
				vec3 surfacePosition = worldPosition + normal * shadowParams.y * clamp(1.0 - dot(normal, -lightDirNorm), 0.0, 1.0) * distScale;
				lightDir = surfacePosition - lightPos;
			#endif
			return lightDir;
		}
	#endif
	#ifndef LIGHT{i}_SHADOW_SAMPLE_POINT
		vec3 getShadowSampleCoord{i}(mat4 shadowTransform, vec4 shadowParams, vec3 worldPosition, vec3 lightPos, inout vec3 lightDir, vec3 lightDirNorm, vec3 normal) {
			vec3 surfacePosition = worldPosition;
			#ifdef LIGHT{i}_SHADOW_SAMPLE_SOURCE_ZBUFFER
				#ifdef LIGHT{i}_SHADOW_SAMPLE_NORMAL_OFFSET
					surfacePosition = surfacePosition + normal * shadowParams.y;
				#endif
			#else
				#ifdef LIGHT{i}_SHADOW_SAMPLE_NORMAL_OFFSET
					#ifdef LIGHT{i}_SHADOW_SAMPLE_ORTHO
						float distScale = 1.0;
					#else
						float distScale = abs(dot(worldPosition - lightPos, lightDirNorm));
					#endif
					surfacePosition = surfacePosition + normal * shadowParams.y * clamp(1.0 - dot(normal, -lightDirNorm), 0.0, 1.0) * distScale;
				#endif
			#endif
			vec4 positionInShadowSpace = shadowTransform * vec4(surfacePosition, 1.0);
			#ifdef LIGHT{i}_SHADOW_SAMPLE_ORTHO
				#if LIGHT{i}SHADOWTYPE == PCSS_32F
					positionInShadowSpace.z -= 0.0001;
				#else
					positionInShadowSpace.z = saturate(positionInShadowSpace.z) - 0.0001;
				#endif
			#else
				#ifdef LIGHT{i}_SHADOW_SAMPLE_SOURCE_ZBUFFER
					positionInShadowSpace.xyz /= positionInShadowSpace.w;
				#else
					positionInShadowSpace.xy /= positionInShadowSpace.w;
					positionInShadowSpace.z = length(lightDir) * shadowParams.w;
				#endif
			#endif
			return positionInShadowSpace.xyz;
		}
	#endif
	float getShadow{i}(vec3 lightDirW) {
		#if LIGHT{i}TYPE == DIRECTIONAL
			if (dViewDepth > light{i}_shadowCascadeDistances.w) {
				return 1.0;
			}
		#endif
		#ifdef LIT_DIFFUSE_TRANSMISSION
			vec3 shadowNormal = faceforward(dVertexNormalW, dLightDirNormW, dVertexNormalW);
		#else
			vec3 shadowNormal = dVertexNormalW;
		#endif
		#if LIGHT{i}TYPE == OMNI
			vec3 shadowCoord = getShadowSampleCoordOmni{i}(light{i}_shadowParams, litArgs_worldPosition, light{i}_position, lightDirW, dLightDirNormW, shadowNormal);
		#else
			#ifdef LIGHT{i}_SHADOW_CASCADES
				int cascadeIndex = getShadowCascadeIndex(light{i}_shadowCascadeDistances, light{i}_shadowCascadeCount);
				#ifdef LIGHT{i}_SHADOW_CASCADE_BLEND
					cascadeIndex = ditherShadowCascadeIndex(cascadeIndex, light{i}_shadowCascadeDistances, light{i}_shadowCascadeCount, light{i}_shadowCascadeBlend);
				#endif
				mat4 shadowMatrix = light{i}_shadowMatrixPalette[cascadeIndex];
			#else
				mat4 shadowMatrix = light{i}_shadowMatrix;
			#endif
			#if LIGHT{i}TYPE == DIRECTIONAL
				vec3 shadowCoord = getShadowSampleCoord{i}(shadowMatrix, light{i}_shadowParams, litArgs_worldPosition, vec3(0.0), lightDirW, dLightDirNormW, shadowNormal);
			#else
				vec3 shadowCoord = getShadowSampleCoord{i}(shadowMatrix, light{i}_shadowParams, litArgs_worldPosition, light{i}_position, lightDirW, dLightDirNormW, shadowNormal);
			#endif
		#endif
		#if LIGHT{i}TYPE == DIRECTIONAL
			#if LIGHT{i}SHADOWTYPE == VSM_16F
				return getShadowVSM16(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, VSM_EXPONENT_16F);
			#endif
			#if LIGHT{i}SHADOWTYPE == VSM_32F
				return getShadowVSM32(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, VSM_EXPONENT_32F);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCSS_32F
				vec4 pcssCameraParams = light{i}_cameraParams;
				#ifdef LIGHT{i}_SHADOW_CASCADES
					pcssCameraParams = light{i}_shadowCascadeParams[cascadeIndex];
				#endif
				return getShadowPCSS(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, pcssCameraParams, light{i}_softShadowParams, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF1_16F || LIGHT{i}SHADOWTYPE == PCF1_32F
				return getShadowPCF1x1(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF3_16F || LIGHT{i}SHADOWTYPE == PCF3_32F
				return getShadowPCF3x3(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF5_16F || LIGHT{i}SHADOWTYPE == PCF5_32F
				return getShadowPCF5x5(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
		#endif
		#if LIGHT{i}TYPE == SPOT
			#if LIGHT{i}SHADOWTYPE == VSM_16F
				return getShadowSpotVSM16(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, VSM_EXPONENT_16F, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == VSM_32F
				return getShadowSpotVSM32(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, VSM_EXPONENT_32F, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCSS_32F
				#if LIGHT{i}SHAPE != PUNCTUAL
					vec2 shadowSearchArea = vec2(length(light{i}_halfWidth), length(light{i}_halfHeight)) * light{i}_shadowSearchArea;
				#else
					vec2 shadowSearchArea = vec2(light{i}_shadowSearchArea);
				#endif
				return getShadowSpotPCSS(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, light{i}_cameraParams, shadowSearchArea, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF1_16F || LIGHT{i}SHADOWTYPE == PCF1_32F
				return getShadowSpotPCF1x1(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF3_16F || LIGHT{i}SHADOWTYPE == PCF3_32F
				return getShadowSpotPCF3x3(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF5_16F || LIGHT{i}SHADOWTYPE == PCF5_32F
				return getShadowSpotPCF5x5(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams);
			#endif
		#endif
		#if LIGHT{i}TYPE == OMNI
			#if LIGHT{i}SHADOWTYPE == PCSS_32F
				#if LIGHT{i}SHAPE != PUNCTUAL
					vec2 shadowSearchArea = vec2(length(light{i}_halfWidth), length(light{i}_halfHeight)) * light{i}_shadowSearchArea;
				#else
					vec2 shadowSearchArea = vec2(light{i}_shadowSearchArea);
				#endif
				return getShadowOmniPCSS(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, light{i}_cameraParams, shadowSearchArea, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF1_16F || LIGHT{i}SHADOWTYPE == PCF1_32F
				return getShadowOmniPCF1x1(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, lightDirW);
			#endif
			#if LIGHT{i}SHADOWTYPE == PCF3_16F || LIGHT{i}SHADOWTYPE == PCF3_32F
				return getShadowOmniPCF3x3(SHADOWMAP_PASS(light{i}_shadowMap), shadowCoord, light{i}_shadowParams, lightDirW);
			#endif
		#endif
	}
#endif
`;var jS=`
#ifdef LIT_CLUSTERED_LIGHTS
	#define LIT_CODE_FALLOFF_LINEAR
	#define LIT_CODE_FALLOFF_SQUARED
	#define LIT_CODE_LIGHTS_POINT
	#define LIT_CODE_LIGHTS_SPOT
#endif
#ifdef LIT_LIGHTING
	#include "lightDiffuseLambertPS"
	#if defined(AREA_LIGHTS) || defined(LIT_CLUSTERED_AREA_LIGHTS)
		#include "ltcPS"
	#endif
#endif
#ifdef SHADOW_DIRECTIONAL
	#include "shadowCascadesPS"
#endif
#if defined(SHADOW_KIND_PCF1)
	#include "shadowPCF1PS"
#endif
#if defined(SHADOW_KIND_PCF3)
	#include "shadowPCF3PS"
#endif
#if defined(SHADOW_KIND_PCF5)
	#include "shadowPCF5PS"
#endif
#if defined(SHADOW_KIND_PCSS_LOCAL)
	#include "linearizeDepthPS"
	#include "shadowPCSSPS"
#endif
#if defined(SHADOW_KIND_PCSS_DIRECTIONAL)
	#include "shadowSoftPS"
#endif
#if defined(SHADOW_KIND_VSM)
	#include "shadowEVSMExponentPS"
	#include "shadowEVSMPS"
#endif
#ifdef LIT_CODE_FALLOFF_LINEAR
	#include "falloffLinearPS"
#endif
#ifdef LIT_CODE_FALLOFF_SQUARED
	#include "falloffInvSquaredPS"
#endif
#ifdef LIT_CODE_LIGHTS_POINT
	#include "lightDirPointPS"
#endif
#ifdef LIT_CODE_LIGHTS_SPOT
	#include "spotPS"
#endif
#ifdef LIT_CODE_COOKIE
	#include "cookiePS"
#endif
#ifdef LIT_CLUSTERED_LIGHTS
	#include "clusteredLightPS"
#endif
#ifdef LIGHT_COUNT > 0
	#include "lightFunctionShadowPS, LIGHT_COUNT"
	#include "lightFunctionLightPS, LIGHT_COUNT"
#endif
`;var $S=`
void addLightMap(
	vec3 lightmap, 
	vec3 dir, 
	vec3 worldNormal, 
	vec3 viewDir, 
	vec3 reflectionDir, 
	float gloss, 
	vec3 specularity, 
	vec3 vertexNormal, 
	mat3 tbn
#if defined(LIT_IRIDESCENCE)
	vec3 iridescenceFresnel, 
	float iridescenceIntensity
#endif
) {
	#if defined(LIT_SPECULAR) && defined(LIT_DIR_LIGHTMAP)
		if (dot(dir, dir) < 0.0001) {
				dDiffuseLight += lightmap;
		} else {
			float vlight = saturate(dot(dir, -vertexNormal));
			float flight = saturate(dot(dir, -worldNormal));
			float nlight = (flight / max(vlight, 0.01)) * 0.5;
			dDiffuseLight += lightmap * nlight * 2.0;
			vec3 halfDir = normalize(-dir + viewDir);
			vec3 specularLight = lightmap * getLightSpecular(halfDir, reflectionDir, worldNormal, viewDir, dir, gloss, tbn);
			#ifdef LIT_SPECULAR_FRESNEL
				specularLight *= 
					getFresnel(dot(viewDir, halfDir), 
					gloss, 
					specularity
				#if defined(LIT_IRIDESCENCE)
					, iridescenceFresnel,
					iridescenceIntensity
				#endif
					);
			#endif
			dSpecularLight += specularLight;
		}
	#else
		dDiffuseLight += lightmap;
	#endif
}
`;var KS=`
#ifdef STD_LIGHTMAP_DIR
	vec3 dLightmapDir;
	uniform sampler2D texture_dirLightMap;
#endif
void getLightMap() {
	dLightmap = vec3(1.0);
	#ifdef STD_LIGHT_TEXTURE
		dLightmap *= {STD_LIGHT_TEXTURE_DECODE}(texture2DBias({STD_LIGHT_TEXTURE_NAME}, {STD_LIGHT_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_LIGHT_TEXTURE_CHANNEL};
		#ifdef STD_LIGHTMAP_DIR
			vec3 dir = texture2DBias(texture_dirLightMap, {STD_LIGHT_TEXTURE_UV}, {STD_TEXTURE_BIAS}).xyz * 2.0 - 1.0;
			float dirDot = dot(dir, dir);
			dLightmapDir = (dirDot > 0.001) ? dir / sqrt(dirDot) : vec3(0.0);
		#endif
	#endif
	#ifdef STD_LIGHT_VERTEX
		dLightmap *= saturate(vVertexColor.{STD_LIGHT_VERTEX_CHANNEL});
	#endif
}
`;var ZS=`
float calcLightSpecular(float gloss, vec3 worldNormal, vec3 viewDir, vec3 h, vec3 lightDirNorm, mat3 tbn) {
	float PI = 3.141592653589793;
	float roughness = max((1.0 - gloss) * (1.0 - gloss), 0.001);
	float alphaRoughness = roughness * roughness;
	float anisotropy = dAnisotropy;
	vec2 direction = dAnisotropyRotation;
	float at = mix(alphaRoughness, 1.0, anisotropy * anisotropy);
	float ab = clamp(alphaRoughness, 0.001, 1.0);
	vec3 anisotropicT = normalize(tbn * vec3(direction, 0.0));
	vec3 anisotropicB = normalize(cross(tbn[2], anisotropicT));
	float NoH = dot(worldNormal, h);
	float ToH = dot(anisotropicT, h);
	float BoH = dot(anisotropicB, h);
	float a2 = at * ab;
	vec3 v = vec3(ab * ToH, at * BoH, a2 * NoH);
	float v2 = dot(v, v);
	float w2 = a2 / v2;
	float D = a2 * w2 * w2 * (1.0 / PI);
	float ToV = dot(anisotropicT, viewDir);
	float BoV = dot(anisotropicB, viewDir);
	float ToL = dot(anisotropicT, -lightDirNorm);
	float BoL = dot(anisotropicB, -lightDirNorm);
	float NoV = dot(worldNormal, viewDir);
	float NoL = dot(worldNormal, -lightDirNorm);
	float lambdaV = NoL * length(vec3(at * ToV, ab * BoV, NoV));
	float lambdaL = NoV * length(vec3(at * ToL, ab * BoL, NoL));
	float G = 0.5 / (lambdaV + lambdaL);
	return D * G;
}
float getLightSpecular(vec3 h, vec3 reflDir, vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm, float gloss, mat3 tbn) {
	return calcLightSpecular(gloss, worldNormal, viewDir, h, lightDirNorm, tbn);
}
`;var QS=`
float calcLightSpecular(float gloss, vec3 worldNormal, vec3 viewDir, vec3 h, vec3 lightDirNorm) {
	const float PI = 3.141592653589793;
	float roughness = max((1.0 - gloss) * (1.0 - gloss), 0.001);
	float alpha = roughness * roughness;
	float NoH = max(dot(worldNormal, h), 0.0);
	float NoV = max(dot(worldNormal, viewDir), 0.0);
	float NoL = max(dot(worldNormal, -lightDirNorm), 0.0);
	float NoH2 = NoH * NoH;
	float denom = NoH2 * (alpha - 1.0) + 1.0;
	float D = alpha / (PI * denom * denom);
	float alpha2 = alpha * alpha;
	float lambdaV = NoL * sqrt(NoV * NoV * (1.0 - alpha2) + alpha2);
	float lambdaL = NoV * sqrt(NoL * NoL * (1.0 - alpha2) + alpha2);
	float G = 0.5 / max(lambdaV + lambdaL, 0.00001);
	return D * G;
}
float getLightSpecular(vec3 h, vec3 reflDir, vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm, float gloss, mat3 tbn) {
	return calcLightSpecular(gloss, worldNormal, viewDir, h, lightDirNorm);
}
`;var JS=`
float calcLightSpecular(float gloss, vec3 worldNormal, vec3 h) {
	float nh = max( dot( h, worldNormal ), 0.0 );
	float specPow = exp2(gloss * 11.0);
	specPow = max(specPow, 0.0001);
	return pow(nh, specPow) * (specPow + 2.0) / 8.0;
}
float getLightSpecular(vec3 h, vec3 reflDir, vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm, float gloss, mat3 tbn) {
	return calcLightSpecular(gloss, worldNormal, h);
}
`;var eT=`
float sheenD(vec3 normal, vec3 h, float roughness) {
	const float PI = 3.141592653589793;
	float invR = 1.0 / max(roughness * roughness, 0.001);
	float cos2h = max(dot(normal, h), 0.0);
	cos2h *= cos2h;
	float sin2h = max(1.0 - cos2h, 0.0078125);
	return (2.0 + invR) * pow(sin2h, invR * 0.5) / (2.0 * PI);
}
float sheenV(vec3 normal, vec3 viewDir, vec3 light) {
	float NoV = max(dot(normal, viewDir), 0.000001);
	float NoL = max(dot(normal, light), 0.000001);
	return 1.0 / (4.0 * (NoL + NoV - NoL * NoV));
}
float getLightSpecularSheen(vec3 h, vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm, float sheenGloss) {
	float D = sheenD(worldNormal, h, 1.0 - sheenGloss);
	float V = sheenV(worldNormal, viewDir, -lightDirNorm);
	return D * V;
}
`;var tT=`
#ifndef LINEARIZE_DEPTH
#define LINEARIZE_DEPTH
float linearizeDepthWithParams(float z, vec4 cameraParams) {
	if (cameraParams.w == 0.0)
		return (cameraParams.z * cameraParams.y) / (cameraParams.y + z * (cameraParams.z - cameraParams.y));
	else
		return cameraParams.z + z * (cameraParams.y - cameraParams.z);
}
#ifndef CAMERAPLANES
	#define CAMERAPLANES
	uniform vec4 camera_params;
#endif
float linearizeDepth(float z) {
	return linearizeDepthWithParams(z, camera_params);
}
#endif
`;var sT=`
void evaluateBackend() {
	#ifdef LIT_SSAO
		litArgs_ao *= texture2DLod(ssaoTexture, gl_FragCoord.xy * ssaoTextureSizeInv, 0.0).r;
	#endif
	#ifdef LIT_NEEDS_NORMAL
		#ifdef LIT_SPECULAR
			getReflDir(litArgs_worldNormal, dViewDirW, litArgs_gloss, dTBN);
		#endif
		#ifdef LIT_CLEARCOAT
			ccReflDirW = normalize(-reflect(dViewDirW, litArgs_clearcoat_worldNormal));
		#endif
	#endif
	#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
		#ifdef LIT_METALNESS
			float f0 = 1.0 / litArgs_ior;
			f0 = (f0 - 1.0) / (f0 + 1.0);
			f0 *= f0;
			#ifdef LIT_SPECULARITY_FACTOR
				litArgs_specularity = getSpecularModulate(litArgs_specularity, litArgs_albedo, litArgs_metalness, f0, litArgs_specularityFactor);
			#else
				litArgs_specularity = getSpecularModulate(litArgs_specularity, litArgs_albedo, litArgs_metalness, f0, 1.0);
			#endif
			litArgs_albedo = getAlbedoModulate(litArgs_albedo, litArgs_metalness);
			#ifdef LIT_DIFFUSE_TRANSMISSION
				litArgs_diffuseTransmission_color = getAlbedoModulate(litArgs_diffuseTransmission_color, litArgs_metalness);
			#endif
		#endif
		#ifdef LIT_IRIDESCENCE
			vec3 iridescenceFresnel = getIridescence(saturate(dot(dViewDirW, litArgs_worldNormal)), litArgs_specularity, litArgs_iridescence_thickness);
		#endif
	#endif
	#ifdef LIT_ADD_AMBIENT
		#ifdef LIT_DIFFUSE_TRANSMISSION
			addAmbient(-litArgs_worldNormal);
			dDiffuseTransmissionLight = dDiffuseLight;
			dDiffuseLight = vec3(0);
		#endif
		addAmbient(litArgs_worldNormal);
		#ifdef LIT_SPECULAR
			dDiffuseLight = dDiffuseLight * (1.0 - litArgs_specularity);
			#ifdef LIT_DIFFUSE_TRANSMISSION
				dDiffuseTransmissionLight *= 1.0 - litArgs_specularity;
			#endif
		#endif
		#ifdef LIT_SEPARATE_AMBIENT
			vec3 dAmbientLight = dDiffuseLight;
			dDiffuseLight = vec3(0);
		#endif
	#endif
	dDiffuseLight *= litArgs_ambient;
	#ifdef LIT_DIFFUSE_TRANSMISSION
		dDiffuseTransmissionLight *= litArgs_ambient;
	#endif
	#ifdef LIT_AO
		occludeDiffuse(mix(litArgs_ao, 1.0, material_occludeDirect));
	#endif
	#ifdef LIT_LIGHTMAP
		addLightMap(
			litArgs_lightmap, 
			litArgs_lightmapDir, 
			litArgs_worldNormal, 
			dViewDirW, 
			dReflDirW, 
			litArgs_gloss, 
			litArgs_specularity, 
			dVertexNormalW,
			dTBN
		#if defined(LIT_IRIDESCENCE)
			, iridescenceFresnel,
			litArgs_iridescence_intensity
		#endif
		);
	#endif
	#ifdef LIT_LIGHTING || LIT_REFLECTIONS
		#ifdef LIT_REFLECTIONS
			#ifdef LIT_CLEARCOAT
				addReflectionCC(ccReflDirW, litArgs_clearcoat_gloss);
			
				#ifdef LIT_SPECULAR_FRESNEL
					ccFresnel = getFresnelCC(dot(dViewDirW, litArgs_clearcoat_worldNormal));
					ccReflection *= ccFresnel;
				#else
					ccFresnel = 0.0;
				#endif
			#endif
			#ifdef LIT_SPECULARITY_FACTOR
				ccReflection *= litArgs_specularityFactor;
			#endif
			#ifdef LIT_SHEEN
				addReflectionSheen(litArgs_worldNormal, dViewDirW, litArgs_sheen_gloss);
			#endif
			addReflection(dReflDirW, litArgs_gloss);
			#ifdef LIT_FRESNEL_MODEL
				dReflection.rgb *= getFresnel(
					dot(dViewDirW, litArgs_worldNormal), 
					litArgs_gloss, 
					litArgs_specularity
				#if defined(LIT_IRIDESCENCE)
					, iridescenceFresnel,
					litArgs_iridescence_intensity
				#endif
					);
			#else
				dReflection.rgb *= litArgs_specularity;
			#endif
			#ifdef LIT_ADD_AMBIENT
				float reflectionOcclusion = getReflectionOcclusion();
				dReflection.rgb *= reflectionOcclusion;
				#ifdef LIT_CLEARCOAT
					ccReflection *= reflectionOcclusion;
				#endif
				#ifdef LIT_SHEEN
					sReflection *= reflectionOcclusion;
				#endif
			#endif
		#endif
		#ifdef AREA_LIGHTS
			dSpecularLight *= litArgs_specularity;
			#ifdef LIT_SPECULAR
				#ifdef LIT_SPECULAR_FRESNEL
					float ccLTCReflectance = 0.04;
				#else
					float ccLTCReflectance = 1.0;
				#endif
				calcLTCLightValues(litArgs_gloss, litArgs_worldNormal, dViewDirW, litArgs_specularity, litArgs_clearcoat_gloss, litArgs_clearcoat_worldNormal, ccLTCReflectance);
			#endif
		#endif
		
		#ifdef LIGHT_COUNT > 0
			#include "lightEvaluationPS, LIGHT_COUNT"
		#endif
		#ifdef LIT_CLUSTERED_LIGHTS
			addClusteredLights(litArgs_worldNormal, dViewDirW, dReflDirW,
				#if defined(LIT_CLEARCOAT)
						ccReflDirW,
				#endif
						litArgs_gloss, litArgs_specularity, dVertexNormalW, dTBN, 
				#if defined(LIT_IRIDESCENCE)
						iridescenceFresnel,
				#endif
						litArgs_clearcoat_worldNormal, litArgs_clearcoat_gloss, litArgs_sheen_gloss, litArgs_iridescence_intensity
			);
		#endif
		#ifdef AREA_LIGHTS
			#ifdef LIT_SPECULAR
				litArgs_specularity = vec3(1);
			#endif
		#endif
	#endif
	#ifdef LIT_DIFFUSE_TRANSMISSION
		dDiffuseLight *= 1.0 - litArgs_diffuseTransmission_intensity;
		dDiffuseTransmissionLight *= litArgs_diffuseTransmission_intensity;
	#endif
	#ifdef LIT_REFRACTION
		addRefraction(
			litArgs_worldNormal,
			dViewDirW,
			litArgs_thickness,
			litArgs_gloss,
			litArgs_specularity,
			litArgs_albedo,
			litArgs_transmission,
			litArgs_ior,
			litArgs_dispersion
			#if defined(LIT_IRIDESCENCE)
				, iridescenceFresnel,
				litArgs_iridescence_intensity
			#endif
		);
		#ifdef LIT_DIFFUSE_TRANSMISSION
			dDiffuseTransmissionLight *= 1.0 - litArgs_transmission;
		#endif
	#endif
	#ifdef LIT_AO
		occludeDiffuse(mix(1.0, litArgs_ao, material_occludeDirect));
		#if LIT_OCCLUDE_SPECULAR != NONE
			occludeSpecular(litArgs_gloss, litArgs_ao, litArgs_worldNormal, dViewDirW);
		#endif
	#endif
	#if !defined(LIT_OPACITY_FADES_SPECULAR)
		#if LIT_BLEND_TYPE == NORMAL || LIT_BLEND_TYPE == PREMULTIPLIED
			float specLum = dot((dSpecularLight + dReflection.rgb * dReflection.a), vec3( 0.2126, 0.7152, 0.0722 ));
			#ifdef LIT_CLEARCOAT
				specLum += dot(ccSpecularLight * litArgs_clearcoat_specularity + ccReflection * litArgs_clearcoat_specularity, vec3( 0.2126, 0.7152, 0.0722 ));
			#endif
			litArgs_opacity = clamp(litArgs_opacity + gammaCorrectInput(specLum), 0.0, 1.0);
		#endif
		litArgs_opacity *= material_alphaFade;
	#endif
	#ifdef LIT_LIGHTMAP_BAKING
		#ifdef LIT_LIGHTMAP_BAKING_COLOR
			#include "bakeLmEndPS"
		#endif
		#ifdef LIT_LIGHTMAP_BAKING_DIR
			#include "bakeDirLmEndPS"
		#endif
	#else
		#include "endPS"
		#include "outputAlphaPS"
	#endif
	#ifdef LIT_MSDF
		gl_FragColor = applyMsdf(gl_FragColor);
	#endif
	#include "outputPS"
	#include "debugOutputPS"
	#ifdef LIT_SHADOW_CATCHER
		gl_FragColor.rgb = vec3(dShadowCatcher);
	#endif
	#include "outlineOutputPS"
}
`;var iT=`
vec3 litArgs_worldPosition;
float dViewDepth;
vec3 sReflection;
vec3 dVertexNormalW;
vec3 dTangentW;
vec3 dBinormalW;
vec3 dViewDirW;
vec3 dReflDirW;
vec3 ccReflDirW;
vec3 dLightDirNormW;
float dAtten;
mat3 dTBN;
vec4 dReflection;
vec3 dDiffuseLight;
vec3 dSpecularLight;
float ccFresnel;
vec3 ccReflection;
vec3 ccSpecularLight;
float ccSpecularityNoFres;
vec3 sSpecularLight;
#ifdef LIT_DIFFUSE_TRANSMISSION
	vec3 dDiffuseTransmissionLight = vec3(0.0);
#endif
#ifndef LIT_OPACITY_FADES_SPECULAR
	uniform float material_alphaFade;
#endif
#ifdef LIT_AO
	uniform float material_occludeDirect;
#endif
#ifdef LIT_NEEDS_NORMAL
	uniform float material_twoSidedLighting;
#endif
#ifdef LIT_SSAO
	uniform sampler2D ssaoTexture;
	uniform vec2 ssaoTextureSizeInv;
#endif
#ifdef LIT_SCENE_COLOR
	uniform sampler2D uSceneColorMap;
#endif
#ifdef LIT_SCREEN_SIZE
	uniform vec4 screen_size;
#endif
#ifdef LIT_TRANSFORMS
	uniform mat4 matrix_viewProjection;
#endif
#ifdef LIT_SHADOW_CATCHER
	float dShadowCatcher = 1.0;
#endif
#if LIGHT_COUNT > 0
	#include "lightDeclarationPS, LIGHT_COUNT"
#endif
#ifdef STD_LIGHTMAP_DIR
	uniform float bakeDir;
#endif
#ifdef LIT_LIGHTMAP_BAKING_ADD_AMBIENT
	uniform float ambientBakeOcclusionContrast;
	uniform float ambientBakeOcclusionBrightness;
#endif
`;var rT=`
#include "sceneTexturesPS"
void main(void) {
	#ifdef CLIP_PLANES
		applyClipPlanes(vPositionW);
	#endif
	litArgs_worldPosition = vPositionW;
	dViewDepth = 1.0 / gl_FragCoord.w;
	#include "litUserMainStartPS"
	dReflection = vec4(0);
	#ifdef LIT_CLEARCOAT
		ccSpecularLight = vec3(0);
		ccReflection = vec3(0);
	#endif
	#if LIT_NONE_SLICE_MODE == SLICED
		#include "startNineSlicedPS"
	#elif LIT_NONE_SLICE_MODE == TILED
		#include "startNineSlicedTiledPS"
	#endif
	#ifdef LIT_NEEDS_NORMAL
		#ifdef FLAT_SHADING
			dVertexNormalW = getFlatNormal(vPositionW);
		#else
			dVertexNormalW = normalize(vNormalW);
		#endif
		#ifdef LIT_TANGENTS
			#if defined(LIT_HEIGHTS) || defined(LIT_USE_NORMALS) || defined(LIT_USE_CLEARCOAT_NORMALS) || defined(LIT_GGX_SPECULAR)
				dTangentW = vTangentW;
				dBinormalW = vBinormalW;
			#endif
		#endif
		getViewDir();
		#ifdef LIT_TBN
			getTBN(dTangentW, dBinormalW, dVertexNormalW);
		#endif
		if (material_twoSidedLighting != 0.0) {
			handleTwoSidedLighting();
		}
	#endif
	evaluateFrontend();
	#include "debugProcessFrontendPS"
	evaluateBackend();
	#ifdef SCENE_TEXTURE_DEPTH
		writeSceneTextureDepth(vLinearDepth, 1.0);
	#endif
	#include "litUserMainEndPS"
}
`;var aT=`
#ifdef LIT_NEEDS_NORMAL
	#include "cubeMapRotatePS"
	#include "cubeMapProjectPS"
	#include "envProcPS"
#endif
#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
	#ifdef LIT_METALNESS
		#include "metalnessModulatePS"
	#endif
	#ifdef LIT_IRIDESCENCE
		#include "iridescenceDiffractionPS"
	#endif
#endif
#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
	#if LIT_FRESNEL_MODEL == SCHLICK
		#include "fresnelSchlickPS"
	#endif
#endif
#ifdef LIT_AO
	#include "aoDiffuseOccPS"
	#include "aoSpecOccPS"
#endif
#if LIT_REFLECTION_SOURCE == ENVATLASHQ
	#include "envAtlasPS"
	#include "reflectionEnvHQPS"
#elif LIT_REFLECTION_SOURCE == ENVATLAS
	#include "envAtlasPS"
	#include "reflectionEnvPS"
#elif LIT_REFLECTION_SOURCE == CUBEMAP
	#include "reflectionCubePS"
#elif LIT_REFLECTION_SOURCE == SPHEREMAP
	#include "reflectionSpherePS"
#elif LIT_REFLECTION_SOURCE == PLANAR
	#include "reflectionPlanarPS"
#endif
#ifdef LIT_REFLECTIONS
	#ifdef LIT_CLEARCOAT
		#include "reflectionCCPS"
	#endif
	#ifdef LIT_SHEEN
		#include "reflectionSheenPS"
	#endif
#endif
#ifdef LIT_REFRACTION
	#if defined(LIT_DYNAMIC_REFRACTION)
		#include "refractionDynamicPS"
	#elif LIT_REFLECTION_SOURCE != NONE
		#include "refractionCubePS"
	#endif
#endif
#ifdef LIT_SHEEN
	#include "lightSheenPS"
#endif
#ifdef LIT_SPECULAR
	#ifdef LIT_LIGHTING
		#ifdef LIT_GGX_SPECULAR
			#ifdef LIT_ANISOTROPY
				#include "lightSpecularAnisoGGXPS"
			#else
				#include "lightSpecularGGXPS"
			#endif
		#else
			#include "lightSpecularBlinnPS"
		#endif
	#endif
#endif
#include "combinePS"
#ifdef LIT_LIGHTMAP
	#include "lightmapAddPS"
#endif
#ifdef LIT_ADD_AMBIENT
	#include "ambientModifierPS"
	#include "ambientPS"
#endif
#ifdef LIT_MSDF
	#include "msdfPS"
#endif
#ifdef LIT_NEEDS_NORMAL
	#include "viewDirPS"
	#ifdef LIT_SPECULAR
		#ifdef LIT_ANISOTROPY
			#include "reflDirAnisoPS"
		#else
			#include "reflDirPS"
		#endif
	#endif
#endif
#include "lightingPS"
`;var oT=`
#include "basePS"
#include "sphericalPS"
#include "decodePS"
#include "gammaPS"
#include "tonemappingPS"
#include "fogPS"
#if LIT_NONE_SLICE_MODE == SLICED
	#include "baseNineSlicedPS"
#elif LIT_NONE_SLICE_MODE == TILED
	#include "baseNineSlicedTiledPS"
#endif
#ifdef FLAT_SHADING
	#include "flatNormalPS"
#endif
#ifdef LIT_TBN
	#include "TBNPS"
#endif
#ifdef LIT_NEEDS_NORMAL
	#include "twoSidedLightingPS"
#endif
`;var nT=`
#include "varyingsPS"
#include "litUserDeclarationPS"
#include "frontendDeclPS"
#include "outlineDeclarationPS"
#ifdef CLIP_PLANES
	#include "clipPlanesPS"
#endif
#if defined(PICK_PASS) || defined(PREPASS_PASS)
	#include "frontendCodePS"
	#include "litUserCodePS"
	#include "litOtherMainPS"
#elif defined(SHADOW_PASS)
	#include "frontendCodePS"
	#include "litUserCodePS"
	#include "litShadowMainPS"
#else
	#include "litForwardDeclarationPS"
	#include "litForwardPreCodePS"
	#include "frontendCodePS"
	#include "litForwardPostCodePS"
	#include "litForwardBackendPS"
	#include "litUserCodePS"
	#include "litForwardMainPS"
#endif
`;var lT=`
#include "varyingsVS"
#include  "litUserDeclarationVS"
#ifdef VERTEX_COLOR
	attribute vec4 vertex_color;
#endif
#ifdef NINESLICED
	varying vec2 vMask;
	varying vec2 vTiledUv;
	uniform mediump vec4 innerOffset;
	uniform mediump vec2 outerScale;
	uniform mediump vec4 atlasRect;
#endif
vec3 dPositionW;
mat4 dModelMatrix;
#include "transformCoreVS"
#ifdef UV0
	attribute vec2 vertex_texCoord0;
	#include "uv0VS"
#endif
#ifdef UV1
	attribute vec2 vertex_texCoord1;
	#include "uv1VS"
#endif
#include "uvSetAttributeVS, UV_SET_COUNT"
#ifdef LINEAR_DEPTH
	#ifndef VIEWMATRIX
	#define VIEWMATRIX
		uniform mat4 matrix_view;
	#endif
#endif
#include "transformVS"
#ifdef NORMALS
	#include "normalCoreVS"
	#include "normalVS"
#endif
#ifdef TANGENTS
	attribute vec4 vertex_tangent;
#endif
#include "uvTransformUniformsPS, UV_TRANSFORMS_COUNT"
#ifdef MSDF
	#include "msdfVS"
#endif
#include  "litUserCodeVS"
#ifdef VERTEX_COLOR
	vec3 decodeGamma(vec3 raw) {
		return mix(pow(raw * 0.9478672986 + 0.0521327014, vec3(2.4)), raw * 0.0773993808, lessThanEqual(raw, vec3(0.04045)));
	}
	vec4 gammaCorrectInput(vec4 color) {
		return vec4(decodeGamma(color.xyz), color.w);
	}
#endif
void main(void) {
	#include "litUserMainStartVS"
	gl_PointSize = 1.0;
	gl_Position = getPosition();
	vPositionW = getWorldPosition();
	#ifdef NORMALS
		vNormalW = getNormal();
	#endif
	#ifdef TANGENTS
		vTangentW = normalize(dNormalMatrix * vertex_tangent.xyz);
		vBinormalW = cross(vNormalW, vTangentW) * vertex_tangent.w;
	#elif defined(GGX_SPECULAR)
		vObjectSpaceUpW = normalize(dNormalMatrix * vec3(0, 1, 0));
	#endif
	#ifdef UV0
		vec2 uv0 = getUv0();
		#ifdef UV0_UNMODIFIED
			vUv0 = uv0;
		#endif
	#endif
	#ifdef UV1
		vec2 uv1 = getUv1();
		#ifdef UV1_UNMODIFIED
			vUv1 = uv1;
		#endif
	#endif
	#include "uvSetVS, UV_SET_COUNT"
	#include "uvSetVaryingVS, UV_VARYING_SET_COUNT"
	#include "uvTransformVS, UV_TRANSFORMS_COUNT"
	#ifdef VERTEX_COLOR
		#ifdef STD_VERTEX_COLOR_GAMMA
			vVertexColor = gammaCorrectInput(vertex_color);
		#else
			vVertexColor = vertex_color;
		#endif
	#endif
	#ifdef LINEAR_DEPTH
		vLinearDepth = -(matrix_view * vec4(vPositionW, 1.0)).z;
	#endif
	#ifdef LIT_DYNAMIC_REFRACTION
		vModelScale = vec3(length(dModelMatrix[0].xyz), length(dModelMatrix[1].xyz), length(dModelMatrix[2].xyz));
	#endif
	#ifdef LIT_DITHER_ID
		vDitherId = 64.0 * fract(sin(dot(dModelMatrix[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
	#endif
	#ifdef MSDF
		unpackMsdfParams();
	#endif
	#include "litUserMainEndVS"
}
`;var cT=`
#ifdef PICK_PASS
	#include "pickPS"
#endif
#ifdef PREPASS_PASS
	#include "floatAsUintPS"
#endif
void main(void) {
	#ifdef CLIP_PLANES
		applyClipPlanes(vPositionW);
	#endif
	#include "litUserMainStartPS"
	evaluateFrontend();
	#ifdef PICK_PASS
		pcFragColor0 = getPickOutput();
		#ifdef DEPTH_PICK_PASS
			pcFragColor1 = getPickDepth();
		#endif
	#endif
	#ifdef PREPASS_PASS
		gl_FragColor = float2vec4(vLinearDepth);
	#endif
	#include "litUserMainEndPS"
}
`;var hT=`
vec3 litArgs_albedo;
float litArgs_opacity;
vec3 litArgs_emission;
vec3 litArgs_worldNormal;
float litArgs_ao;
vec3 litArgs_ambient = vec3(1.0);
vec3 litArgs_lightmap;
vec3 litArgs_lightmapDir;
float litArgs_metalness;
vec3 litArgs_specularity;
float litArgs_specularityFactor;
float litArgs_gloss;
float litArgs_sheen_gloss;
vec3 litArgs_sheen_specularity;
float litArgs_transmission;
float litArgs_thickness;
float litArgs_ior;
float litArgs_dispersion;
float litArgs_diffuseTransmission_intensity;
vec3 litArgs_diffuseTransmission_color;
float litArgs_iridescence_intensity;
float litArgs_iridescence_thickness;
vec3 litArgs_clearcoat_worldNormal;
float litArgs_clearcoat_specularity;
float litArgs_clearcoat_gloss;
`;var fT=`
	uniform float textureBias;
	#if LIT_NONE_SLICE_MODE == TILED
		#define {STD_TEXTURE_BIAS} (-1000.0)
	#else
		#define {STD_TEXTURE_BIAS} textureBias
	#endif
	#include "litShaderArgsPS"
`;var dT=`
#ifdef STD_METALNESS_CONSTANT
uniform float material_metalness;
#endif
void getMetalness() {
	float metalness = 1.0;
	#ifdef STD_METALNESS_CONSTANT
	metalness *= material_metalness;
	#endif
	#ifdef STD_METALNESS_TEXTURE
	metalness *= texture2DBias({STD_METALNESS_TEXTURE_NAME}, {STD_METALNESS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_METALNESS_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_METALNESS_VERTEX
	metalness *= saturate(vVertexColor.{STD_METALNESS_VERTEX_CHANNEL});
	#endif
	dMetalness = metalness;
}
`;var uT=`
uniform sampler2D texture_msdfMap;
float median(float r, float g, float b) {
	return max(min(r, g), min(max(r, g), b));
}
uniform float font_sdfIntensity;
uniform float font_pxrange;
#ifndef LIT_MSDF_TEXT_ATTRIBUTE
	uniform vec4 outline_color;
	uniform float outline_thickness;
	uniform vec4 shadow_color;
	uniform vec2 shadow_offset;
#else
	varying vec4 outline_color;
	varying float outline_thickness;
	varying vec4 shadow_color;
	varying vec2 shadow_offset;
#endif
vec4 applyMsdf(vec4 color) {
	float srcAlpha = max(color.a, 0.0001);
	color.rgb = gammaCorrectInput(color.rgb / srcAlpha) * srcAlpha;
	vec3 tsample = texture2D(texture_msdfMap, vUv0).rgb;
	vec2 uvShdw = vUv0 - shadow_offset;
	vec3 ssample = texture2D(texture_msdfMap, uvShdw).rgb;
	float sigDist = median(tsample.r, tsample.g, tsample.b);
	float sigDistShdw = median(ssample.r, ssample.g, ssample.b);
	float edge = 0.5 - 0.5 * font_sdfIntensity;
	vec2 unitRange = vec2(font_pxrange) / vec2(textureSize(texture_msdfMap, 0));
	float screenPxRange = max(0.5 * dot(unitRange, 1.0 / max(fwidth(vUv0), vec2(1e-6))), 2.5);
	float inside = clamp(screenPxRange * (sigDist - edge) + 0.5, 0.0, 1.0);
	float outline = clamp(screenPxRange * (sigDist + outline_thickness - edge) + 0.5, 0.0, 1.0);
	float shadow = clamp(screenPxRange * (sigDistShdw + outline_thickness - edge) + 0.5, 0.0, 1.0);
	vec4 tcolor = (outline > inside) ? outline * vec4(outline_color.a * outline_color.rgb, outline_color.a) : vec4(0.0);
	tcolor = mix(tcolor, color, inside);
	vec4 scolor = (shadow > outline) ? shadow * vec4(shadow_color.a * shadow_color.rgb, shadow_color.a) : tcolor;
	tcolor = mix(scolor, tcolor, outline);
	tcolor.rgb = gammaCorrectOutput(tcolor.rgb / max(tcolor.a, 0.0001)) * tcolor.a;
	
	return tcolor;
}
`;var mT=`
vec3 getSpecularModulate(in vec3 specularity, in vec3 albedo, in float metalness, in float f0, in float specularityFactor) {
	vec3 dielectricF0 = f0 * specularity * specularityFactor;
	return mix(dielectricF0, albedo, metalness);
}
vec3 getAlbedoModulate(in vec3 albedo, in float metalness) {
	return albedo * (1.0 - metalness);
}
`;var pT=`
	varying vec2 uv0;
	uniform sampler2DArray morphTexture;
	uniform highp float morphFactor[{MORPH_TEXTURE_MAX_COUNT}];
	uniform highp uint morphIndex[{MORPH_TEXTURE_MAX_COUNT}];
	uniform int count;
	#ifdef MORPH_INT
		uniform vec3 aabbSize;
		uniform vec3 aabbMin;
	#endif
	void main (void) {
		highp vec3 color = vec3(0, 0, 0);
		ivec2 pixelCoords = ivec2(uv0 * vec2(textureSize(morphTexture, 0).xy));
		
		for (int i = 0; i < count; i++) {
			uint textureIndex = morphIndex[i];
			vec3 delta = texelFetch(morphTexture, ivec3(pixelCoords, int(textureIndex)), 0).xyz;
			color += morphFactor[i] * delta;
		}
		#ifdef MORPH_INT
			color = (color - aabbMin) / aabbSize * 65535.0;
			gl_FragColor = uvec4(color, 1u);
		#else
			gl_FragColor = vec4(color, 1.0);
		#endif
	}
`;var _T=`
	attribute vec2 vertex_position;
	varying vec2 uv0;
	void main(void) {
		gl_Position = vec4(vertex_position, 0.5, 1.0);
		uv0 = vertex_position.xy * 0.5 + 0.5;
	}
`;var gT=`
attribute vec3 vertex_outlineParameters;
attribute vec3 vertex_shadowParameters;
varying vec4 outline_color;
varying float outline_thickness;
varying vec4 shadow_color;
varying vec2 shadow_offset;
void unpackMsdfParams() {
	vec3 little = mod(vertex_outlineParameters, 256.);
	vec3 big = (vertex_outlineParameters - little) / 256.;
	outline_color.rb = little.xy / 255.;
	outline_color.ga = big.xy / 255.;
	outline_thickness = little.z / 255. * 0.2;
	little = mod(vertex_shadowParameters, 256.);
	big = (vertex_shadowParameters - little) / 256.;
	shadow_color.rb = little.xy / 255.;
	shadow_color.ga = big.xy / 255.;
	shadow_offset = (vec2(little.z, big.z) / 127. - 1.) * 0.005;
}
`;var ST=`
mat3 dNormalMatrix;
vec3 getNormal() {
	dNormalMatrix = getNormalMatrix(dModelMatrix);
	vec3 localNormal = getLocalNormal(vertex_normal);
	return normalize(dNormalMatrix * localNormal);
}
`;var TT=`
attribute vec3 vertex_normal;
#ifdef MORPHING_NORMAL
	#ifdef MORPHING_INT
		uniform highp usampler2D morphNormalTex;
	#else
		uniform highp sampler2D morphNormalTex;
	#endif
#endif
vec3 getLocalNormal(vec3 vertexNormal) {
	vec3 localNormal = vertex_normal;
	#ifdef MORPHING_NORMAL
		ivec2 morphUV = getTextureMorphCoords();
		#ifdef MORPHING_INT
			vec3 morphNormal = vec3(texelFetch(morphNormalTex, ivec2(morphUV), 0).xyz) / 65535.0 * 2.0 - 1.0;
		#else
			vec3 morphNormal = texelFetch(morphNormalTex, ivec2(morphUV), 0).xyz;
		#endif
		localNormal += morphNormal;
	#endif
	return localNormal;
}
#if defined(SKIN) || defined(BATCH) || defined(INSTANCING) || defined(SHADOW_PASS)
	mat3 getNormalMatrix(mat4 modelMatrix) {
		return mat3(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);
	}
#else
	uniform mat3 matrix_normal;
	mat3 getNormalMatrix(mat4 modelMatrix) {
		return matrix_normal;
	}
#endif
`;var ET=`
#ifdef STD_NORMAL_TEXTURE
	uniform float material_bumpiness;
#endif
#ifdef STD_NORMALDETAIL_TEXTURE
	uniform float material_normalDetailMapBumpiness;
	vec3 blendNormals(vec3 n1, vec3 n2) {
		n1 += vec3(0, 0, 1);
		n2 *= vec3(-1, -1, 1);
		return n1 * dot(n1, n2) / n1.z - n2;
	}
#endif
void getNormal() {
#ifdef STD_NORMAL_TEXTURE
	vec3 normalMap = {STD_NORMAL_TEXTURE_DECODE}(texture2DBias({STD_NORMAL_TEXTURE_NAME}, {STD_NORMAL_TEXTURE_UV}, {STD_TEXTURE_BIAS}));
	normalMap = mix(vec3(0.0, 0.0, 1.0), normalMap, material_bumpiness);
	#ifdef STD_NORMALDETAIL_TEXTURE
		vec3 normalDetailMap = {STD_NORMALDETAIL_TEXTURE_DECODE}(texture2DBias({STD_NORMALDETAIL_TEXTURE_NAME}, {STD_NORMALDETAIL_TEXTURE_UV}, {STD_TEXTURE_BIAS}));
		normalDetailMap = mix(vec3(0.0, 0.0, 1.0), normalDetailMap, material_normalDetailMapBumpiness);
		normalMap = blendNormals(normalMap, normalDetailMap);
	#endif
	dNormalW = normalize(dTBN * normalMap);
#else
	dNormalW = dVertexNormalW;
#endif
}
`;var xT=`
#ifndef MESH_COLOR
	uniform float material_opacity;
#endif
uniform float material_alphaDitherScale;
void getOpacity() {
	#ifdef MESH_COLOR
		dAlpha = mesh_color.a;
	#else
		dAlpha = material_opacity;
	#endif
	#ifdef STD_OPACITY_TEXTURE
	dAlpha *= texture2DBias({STD_OPACITY_TEXTURE_NAME}, {STD_OPACITY_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_OPACITY_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_OPACITY_VERTEX
	dAlpha *= clamp(vVertexColor.{STD_OPACITY_VERTEX_CHANNEL}, 0.0, 1.0);
	#endif
}
`;var vT=`
#if STD_OPACITY_DITHER == BAYER2 || STD_OPACITY_DITHER == BAYER4 || STD_OPACITY_DITHER == BAYER8 || STD_OPACITY_DITHER == BAYER16
	#include "bayerPS"
#endif
uniform vec4 blueNoiseJitter;
#if STD_OPACITY_DITHER == BLUENOISE
	uniform sampler2D blueNoiseTex32;
#endif
void opacityDither(float alpha, float id) {
	if (alpha <= 0.0)
		discard;
	if (alpha >= 1.0)
		return;
	#if STD_OPACITY_DITHER == BAYER8
		float noise = bayer8(floor(mod(gl_FragCoord.xy + blueNoiseJitter.xy + vec2(id, id * 1.6180339), 8.0))) / 64.0;
	#else
		#if STD_OPACITY_DITHER == BAYER2
			float noise = bayer2(floor(mod(gl_FragCoord.xy + blueNoiseJitter.xy + vec2(id, id * 1.6180339), 2.0))) / 4.0;
		#endif
		#if STD_OPACITY_DITHER == BAYER4
			float noise = bayer4(floor(mod(gl_FragCoord.xy + blueNoiseJitter.xy + vec2(id, id * 1.6180339), 4.0))) / 16.0;
		#endif
		#if STD_OPACITY_DITHER == BAYER16
			float noise = bayer16(floor(mod(gl_FragCoord.xy + blueNoiseJitter.xy + vec2(id, id * 1.6180339), 16.0))) / 256.0;
		#endif
		#if STD_OPACITY_DITHER == BLUENOISE
			vec2 uv = fract(gl_FragCoord.xy / 32.0 + blueNoiseJitter.xy + vec2(id, id * 1.6180339));
			float noise = texture2DLod(blueNoiseTex32, uv, 0.0).y;
		#endif
		#if STD_OPACITY_DITHER == IGNNOISE
			vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
			float noise = fract(magic.z * fract(dot(gl_FragCoord.xy + blueNoiseJitter.xy + vec2(id, id * 1.6180339), magic.xy)));
		#endif
	#endif
	noise = pow(noise, 2.2);
	if (alpha < noise)
		discard;
}
`;var CT=`
#ifdef PCOUTLINE_PASS
uniform vec3 pcOutlineColor;
#endif
`;var AT=`
#ifdef PCOUTLINE_PASS
gl_FragColor.rgb = gammaCorrectOutput(pcOutlineColor);
#endif
`;var RT=`
`;var yT=`
#if LIT_BLEND_TYPE == NORMAL || LIT_BLEND_TYPE == ADDITIVEALPHA || defined(LIT_ALPHA_TO_COVERAGE)
	gl_FragColor.a = litArgs_opacity;
#elif LIT_BLEND_TYPE == PREMULTIPLIED
	gl_FragColor.rgb *= litArgs_opacity;
	gl_FragColor.a = litArgs_opacity;
#else
	gl_FragColor.a = 1.0;
#endif
`;var PT=`
varying vec2 vUv0;
uniform sampler2D source;
void main(void) {
	gl_FragColor = texture2D(source, vUv0);
}
`;var DT=`
uniform vec3 material_sheen;
void getSheen() {
	vec3 sheenColor = material_sheen;
	#ifdef STD_SHEEN_TEXTURE
	sheenColor *= {STD_SHEEN_TEXTURE_DECODE}(texture2DBias({STD_SHEEN_TEXTURE_NAME}, {STD_SHEEN_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_SHEEN_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_SHEEN_VERTEX
	sheenColor *= saturate(vVertexColor.{STD_SHEEN_VERTEX_CHANNEL});
	#endif
	sSpecularity = sheenColor;
}
`;var LT=`
uniform float material_sheenGloss;
void getSheenGlossiness() {
	float sheenGlossiness = material_sheenGloss;
	#ifdef STD_SHEENGLOSS_TEXTURE
	sheenGlossiness *= texture2DBias({STD_SHEENGLOSS_TEXTURE_NAME}, {STD_SHEENGLOSS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_SHEENGLOSS_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_SHEENGLOSS_VERTEX
	sheenGlossiness *= saturate(vVertexColor.{STD_SHEENGLOSS_VERTEX_CHANNEL});
	#endif
	#ifdef STD_SHEENGLOSS_INVERT
	sheenGlossiness = 1.0 - sheenGlossiness;
	#endif
	sGlossiness = sheenGlossiness + 0.0000001;
}
`;var IT=`
uniform float material_heightMapFactor;
uniform float material_heightMapBase;
#if STD_PARALLAX == OCCLUSION
	uniform float material_parallaxSamples;
	const float parallaxMaxSlope = 5.0;
	const float parallaxTexelsPerStep = 2.0;
	const float parallaxFadeMin = 1.0;
	const float parallaxFadeMax = 3.0;
	const int parallaxRefineSteps = 5;
#endif
void getParallax() {
	float parallaxScale = material_heightMapFactor;
	vec3 viewDirT = normalize(dViewDirW * dTBN);
	vec2 viewDirUv = vec2(viewDirT.x, -viewDirT.y);
	#if STD_PARALLAX == OCCLUSION
		vec2 march = -parallaxScale * viewDirUv / max(viewDirT.z, 0.0001);
		float marchLength = length(march);
		float maxMarchLength = parallaxScale * parallaxMaxSlope;
		vec2 uvSpan = marchLength > maxMarchLength ? march * (maxMarchLength / marchLength) : march;
		float geomDepth = 1.0 - material_heightMapBase;
		vec2 entryUv = {STD_HEIGHT_TEXTURE_UV} - uvSpan * geomDepth;
		vec2 heightMapSize = vec2(textureSize({STD_HEIGHT_TEXTURE_NAME}, 0));
		vec2 uvTexels = {STD_HEIGHT_TEXTURE_UV} * heightMapSize;
		vec2 texelsDx = dFdx(uvTexels);
		vec2 texelsDy = dFdy(uvTexels);
		float lod = max(0.0, 0.5 * log2(max(dot(texelsDx, texelsDx), dot(texelsDy, texelsDy))));
		float marchTexels = length(uvSpan * heightMapSize) / exp2(lod);
		float fade = clamp((marchTexels - parallaxFadeMin) / (parallaxFadeMax - parallaxFadeMin), 0.0, 1.0);
		dUvOffset = vec2(0.0);
		#ifdef STD_PARALLAX_SELF_SHADOW
			dParallaxHitDepth = 0.0;
			dParallaxLod = lod;
		#endif
		if (fade > 0.0) {
			float steps = clamp(marchTexels / parallaxTexelsPerStep, 1.0, material_parallaxSamples);
			float stepSize = 1.0 / steps;
			float rayDepth = 0.0;
			float surfaceDepth = 1.0 - texture2DLod({STD_HEIGHT_TEXTURE_NAME}, entryUv, lod).{STD_HEIGHT_TEXTURE_CHANNEL};
			float prevRayDepth = rayDepth;
			float prevSurfaceDepth = surfaceDepth;
			for (float i = 0.0; i < steps; i += 1.0) {
				if (rayDepth >= surfaceDepth) {
					break;
				}
				prevRayDepth = rayDepth;
				prevSurfaceDepth = surfaceDepth;
				rayDepth += stepSize;
				surfaceDepth = 1.0 - texture2DLod({STD_HEIGHT_TEXTURE_NAME}, entryUv + uvSpan * rayDepth, lod).{STD_HEIGHT_TEXTURE_CHANNEL};
			}
			float hitDepth = rayDepth;
			if (rayDepth >= surfaceDepth) {
				float interval = (rayDepth - prevRayDepth) * 0.5;
				hitDepth = rayDepth - interval;
				for (int i = 0; i < parallaxRefineSteps; i++) {
					interval *= 0.5;
					float refineDepth = 1.0 - texture2DLod({STD_HEIGHT_TEXTURE_NAME}, entryUv + uvSpan * hitDepth, lod).{STD_HEIGHT_TEXTURE_CHANNEL};
					hitDepth += hitDepth >= refineDepth ? -interval : interval;
				}
			}
			float hitBelowTop = clamp(hitDepth, 0.0, 1.0);
			dUvOffset = uvSpan * ((hitBelowTop - geomDepth) * fade);
			#ifdef STD_PARALLAX_SELF_SHADOW
				dParallaxHitDepth = hitBelowTop * fade;
			#endif
		}
	#else
		float height = texture2DBias({STD_HEIGHT_TEXTURE_NAME}, {STD_HEIGHT_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_HEIGHT_TEXTURE_CHANNEL};
		height = (height - material_heightMapBase) * parallaxScale;
		dUvOffset = height * viewDirUv;
	#endif
}
#ifdef STD_PARALLAX_SELF_SHADOW
	uniform float material_parallaxShadowSamples;
	const float parallaxShadowHardness = 16.0;
	const float parallaxShadowMaxSlope = 20.0;
	float getParallaxSelfShadow(vec3 lightDirNormW) {
		if (dParallaxHitDepth <= 0.0) {
			return 1.0;
		}
		vec3 lightDirT = normalize(-lightDirNormW * dTBN);
		vec2 lightDirUv = vec2(lightDirT.x, -lightDirT.y);
		if (lightDirT.z <= 0.0) {
			return 1.0;
		}
		float parallaxScale = material_heightMapFactor;
		vec2 climb = parallaxScale * lightDirUv / lightDirT.z;
		float climbLength = length(climb);
		float maxClimbLength = parallaxScale * parallaxShadowMaxSlope;
		vec2 uvPerDepth = climbLength > maxClimbLength ? climb * (maxClimbLength / climbLength) : climb;
		vec2 heightMapSize = vec2(textureSize({STD_HEIGHT_TEXTURE_NAME}, 0));
		float marchTexels = length(uvPerDepth * dParallaxHitDepth * heightMapSize) / exp2(dParallaxLod);
		float steps = clamp(marchTexels / parallaxTexelsPerStep, 1.0, material_parallaxShadowSamples);
		vec2 hitUv = {STD_HEIGHT_TEXTURE_UV} + dUvOffset;
		float blocked = 0.0;
		for (float i = 0.0; i < steps; i += 1.0) {
			float t = (i + 1.0) / steps;
			float climbed = dParallaxHitDepth * t;
			float rayDepth = dParallaxHitDepth - climbed;
			float fieldDepth = 1.0 - texture2DLod({STD_HEIGHT_TEXTURE_NAME}, hitUv + uvPerDepth * climbed, dParallaxLod).{STD_HEIGHT_TEXTURE_CHANNEL};
			blocked = max(blocked, max(0.0, rayDepth - fieldDepth) * max(0.0, 1.0 - t));
		}
		return clamp(1.0 - blocked * parallaxShadowHardness, 0.0, 1.0);
	}
#endif
`;var wT=`
vec4 encodePickOutput(uint id) {
	const vec4 inv = vec4(1.0 / 255.0);
	const uvec4 shifts = uvec4(16, 8, 0, 24);
	uvec4 col = (uvec4(id) >> shifts) & uvec4(0xff);
	return vec4(col) * inv;
}
#ifndef PICK_CUSTOM_ID
	uniform uint meshInstanceId;
	vec4 getPickOutput() {
		return encodePickOutput(meshInstanceId);
	}
#endif
#ifdef DEPTH_PICK_PASS
	#include "floatAsUintPS"
	#ifndef CAMERAPLANES
		#define CAMERAPLANES
		uniform vec4 camera_params;
	#endif
	vec4 getPickDepth() {
		float linearDepth;
		if (camera_params.w > 0.5) {
			linearDepth = gl_FragCoord.z;
		} else {
			float viewDist = 1.0 / gl_FragCoord.w;
			linearDepth = (viewDist - camera_params.z) / (camera_params.y - camera_params.z);
		}
		return float2uint(linearDepth);
	}
#endif
`;var MT=`
void getReflDir(vec3 worldNormal, vec3 viewDir, float gloss, mat3 tbn) {
	dReflDirW = normalize(-reflect(viewDir, worldNormal));
}
`;var bT=`
void getReflDir(vec3 worldNormal, vec3 viewDir, float gloss, mat3 tbn) {
	float roughness = sqrt(1.0 - min(gloss, 1.0));
	vec2 direction = dAnisotropyRotation;
	vec3 anisotropicT = normalize(tbn * vec3(direction, 0.0));
	vec3 anisotropicB = normalize(cross(tbn[2], anisotropicT));
	float anisotropy = dAnisotropy;
	vec3 anisotropicDirection = anisotropicB;
	vec3 anisotropicTangent = cross(anisotropicDirection, viewDir);
	vec3 anisotropicNormal = cross(anisotropicTangent, anisotropicDirection);
	float bendFactor = 1.0 - anisotropy * (1.0 - roughness);
	float bendFactor4 = bendFactor * bendFactor * bendFactor * bendFactor;
	vec3 bentNormal = normalize(mix(normalize(anisotropicNormal), normalize(worldNormal), bendFactor4));
	dReflDirW = reflect(-viewDir, bentNormal);
}
`;var FT=`
#ifdef LIT_CLEARCOAT
void addReflectionCC(vec3 reflDir, float gloss) {
	ccReflection += calcReflection(reflDir, gloss);
}
#endif
`;var OT=`
uniform samplerCube {LIT_ENV_CUBEMAP};
uniform float material_reflectivity;
vec3 calcReflection(vec3 reflDir, float gloss) {
	vec3 lookupVec = cubeMapProject(reflDir);
	lookupVec.x *= -1.0;
	return {reflectionDecode}(textureCube({LIT_ENV_CUBEMAP}, lookupVec));
}
void addReflection(vec3 reflDir, float gloss) {   
	dReflection += vec4(calcReflection(reflDir, gloss), material_reflectivity);
}
`;var NT=`
#ifndef ENV_ATLAS
	#define ENV_ATLAS
	uniform sampler2D {LIT_ENV_ATLAS};
#endif
uniform samplerCube {LIT_ENV_CUBEMAP};
uniform float material_reflectivity;
vec3 calcReflection(vec3 reflDir, float gloss) {
	vec3 dir = cubeMapProject(reflDir) * vec3(-1.0, 1.0, 1.0);
	vec2 uv = toSphericalUv(dir);
	float level = saturate(1.0 - gloss) * 5.0;
	float ilevel = floor(level);
	float flevel = level - ilevel;
	vec3 sharp = {reflectionCubemapDecode}(textureCube({LIT_ENV_CUBEMAP}, dir));
	vec3 roughA = {reflectionDecode}(texture2D({LIT_ENV_ATLAS}, mapRoughnessUv(uv, ilevel)));
	vec3 roughB = {reflectionDecode}(texture2D({LIT_ENV_ATLAS}, mapRoughnessUv(uv, ilevel + 1.0)));
	return processEnvironment(mix(sharp, mix(roughA, roughB, flevel), min(level, 1.0)));
}
void addReflection(vec3 reflDir, float gloss) {   
	dReflection += vec4(calcReflection(reflDir, gloss), material_reflectivity);
}
`;var BT=`
#ifndef ENV_ATLAS
#define ENV_ATLAS
	uniform sampler2D {LIT_ENV_ATLAS};
#endif
uniform float material_reflectivity;
float shinyMipLevel(vec2 uv) {
	vec2 dx = dFdx(uv);
	vec2 dy = dFdy(uv);
	vec2 uv2 = vec2(fract(uv.x + 0.5), uv.y);
	vec2 dx2 = dFdx(uv2);
	vec2 dy2 = dFdy(uv2);
	float maxd = min(max(dot(dx, dx), dot(dy, dy)), max(dot(dx2, dx2), dot(dy2, dy2)));
	return clamp(0.5 * log2(maxd) - 1.0 + textureBias, 0.0, 5.0);
}
vec3 calcReflection(vec3 reflDir, float gloss) {
	vec3 dir = cubeMapProject(reflDir) * vec3(-1.0, 1.0, 1.0);
	vec2 uv = toSphericalUv(dir);
	float level = saturate(1.0 - gloss) * 5.0;
	float ilevel = floor(level);
	float level2 = shinyMipLevel(uv * atlasSize);
	float ilevel2 = floor(level2);
	vec2 uv0, uv1;
	float weight;
	if (ilevel == 0.0) {
		uv0 = mapShinyUv(uv, ilevel2);
		uv1 = mapShinyUv(uv, ilevel2 + 1.0);
		weight = level2 - ilevel2;
	} else {
		uv0 = uv1 = mapRoughnessUv(uv, ilevel);
		weight = 0.0;
	}
	vec3 linearA = {reflectionDecode}(texture2D({LIT_ENV_ATLAS}, uv0));
	vec3 linearB = {reflectionDecode}(texture2D({LIT_ENV_ATLAS}, uv1));
	vec3 linear0 = mix(linearA, linearB, weight);
	vec3 linear1 = {reflectionDecode}(texture2D({LIT_ENV_ATLAS}, mapRoughnessUv(uv, ilevel + 1.0)));
	return processEnvironment(mix(linear0, linear1, level - ilevel));
}
void addReflection(vec3 reflDir, float gloss) {   
	dReflection += vec4(calcReflection(reflDir, gloss), material_reflectivity);
}
`;var UT=`
uniform sampler2D texture_planarReflectionMap;
uniform mat4 planarReflectionMatrix;
uniform float planarReflectionMipmaps;
uniform float material_reflectivity;
vec4 planarCubicWeights(float v) {
	vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
	vec4 s = n * n * n;
	float x = s.x;
	float y = s.y - 4.0 * s.x;
	float z = s.z - 4.0 * s.y + 6.0 * s.x;
	return vec4(x, y, z, 6.0 - x - y - z) * (1.0 / 6.0);
}
vec3 samplePlanarBicubic(vec2 uv, float level) {
	vec2 size = vec2(textureSize(texture_planarReflectionMap, int(level)));
	vec2 texel = uv * size - 0.5;
	vec2 f = fract(texel);
	texel -= f;
	vec4 wx = planarCubicWeights(f.x);
	vec4 wy = planarCubicWeights(f.y);
	vec4 c = texel.xxyy + vec2(-0.5, 1.5).xyxy;
	vec4 s = vec4(wx.xz + wx.yw, wy.xz + wy.yw);
	vec4 offset = (c + vec4(wx.yw, wy.yw) / s) / size.xxyy;
	vec3 s0 = {reflectionDecode}(texture2DLod(texture_planarReflectionMap, offset.xz, level));
	vec3 s1 = {reflectionDecode}(texture2DLod(texture_planarReflectionMap, offset.yz, level));
	vec3 s2 = {reflectionDecode}(texture2DLod(texture_planarReflectionMap, offset.xw, level));
	vec3 s3 = {reflectionDecode}(texture2DLod(texture_planarReflectionMap, offset.yw, level));
	float sx = s.x / (s.x + s.y);
	float sy = s.z / (s.z + s.w);
	return mix(mix(s3, s2, sx), mix(s1, s0, sx), sy);
}
vec3 calcReflection(vec3 reflDir, float gloss) {
	vec4 clipPos = planarReflectionMatrix * vec4(litArgs_worldPosition + reflDir * 0.2, 1.0);
	vec2 uv = getGrabScreenPos(clipPos);
	vec2 size = vec2(textureSize(texture_planarReflectionMap, 0));
	float maxLevel = floor(log2(max(size.x, size.y))) * planarReflectionMipmaps;
	float lod = min((1.0 - gloss) * log2(size.x), maxLevel);
	float level = floor(lod);
	vec3 reflection;
	if (level < 1.0) {
		reflection = {reflectionDecode}(texture2DLod(texture_planarReflectionMap, uv, 0.0));
	} else {
		reflection = samplePlanarBicubic(uv, level);
	}
	if (lod > level) {
		reflection = mix(reflection, samplePlanarBicubic(uv, level + 1.0), lod - level);
	}
	return reflection;
}
void addReflection(vec3 reflDir, float gloss) {
	dReflection += vec4(calcReflection(reflDir, gloss), material_reflectivity);
}
`;var kT=`
#ifndef VIEWMATRIX
	#define VIEWMATRIX
	uniform mat4 matrix_view;
#endif
uniform sampler2D texture_sphereMap;
uniform float material_reflectivity;
vec3 calcReflection(vec3 reflDir, float gloss) {
	vec3 reflDirV = (mat3(matrix_view) * reflDir);
	float m = 2.0 * sqrt(dot(reflDirV.xy, reflDirV.xy) + (reflDirV.z + 1.0) * (reflDirV.z + 1.0));
	vec2 sphereMapUv = reflDirV.xy / m + 0.5;
	return {reflectionDecode}(texture2D(texture_sphereMap, sphereMapUv));
}
void addReflection(vec3 reflDir, float gloss) {   
	dReflection += vec4(calcReflection(reflDir, gloss), material_reflectivity);
}
`;var VT=`
void addReflectionSheen(vec3 worldNormal, vec3 viewDir, float gloss) {
	float NoV = dot(worldNormal, viewDir);
	float roughness = 1.0 - gloss;
	float alphaG = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * alphaG + 161.4 * roughness - 25.9 : -8.48 * alphaG + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * alphaG - 23.7 * roughness + 3.26 : 1.97 * alphaG - 3.27 * roughness + 0.72;
	float DG = exp( a * NoV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	sReflection += calcReflection(worldNormal, 0.0) * saturate(DG);
}
`;var GT=`
vec3 refract2(vec3 viewVec, vec3 normal, float IOR) {
	float vn = dot(viewVec, normal);
	float k = 1.0 - IOR * IOR * (1.0 - vn * vn);
	vec3 refrVec = IOR * viewVec - (IOR * vn + sqrt(k)) * normal;
	return refrVec;
}
void addRefraction(
	vec3 worldNormal, 
	vec3 viewDir, 
	float thickness, 
	float gloss, 
	vec3 specularity, 
	vec3 albedo, 
	float transmission,
	float refractionIndex,
	float dispersion
#if defined(LIT_IRIDESCENCE)
	, vec3 iridescenceFresnel,
	float iridescenceIntensity
#endif 
) {
	vec4 tmpRefl = dReflection;
	vec3 reflectionDir = refract2(-viewDir, worldNormal, refractionIndex);
	dReflection = vec4(0);
	addReflection(reflectionDir, gloss);
	dDiffuseLight = mix(dDiffuseLight, dReflection.rgb * albedo, transmission);
	dReflection = tmpRefl;
}
`;var HT=`
uniform float material_invAttenuationDistance;
uniform vec3 material_attenuation;
vec3 evalRefractionColor(vec3 refractionVector, float gloss, float refractionIndex) {
	vec4 pointOfRefraction = vec4(litArgs_worldPosition + refractionVector, 1.0);
	vec4 projectionPoint = matrix_viewProjection * pointOfRefraction;
	vec2 uv = getGrabScreenPos(projectionPoint);
	float iorToRoughness = (1.0 - gloss) * clamp((1.0 / refractionIndex) * 2.0 - 2.0, 0.0, 1.0);
	float refractionLod = log2(screen_size.x) * iorToRoughness;
	vec3 refraction = texture2DLod(uSceneColorMap, uv, refractionLod).rgb;
	#ifdef SCENE_COLORMAP_GAMMA
		refraction = decodeGamma(refraction);
	#endif
	return refraction;
}
void addRefraction(
	vec3 worldNormal, 
	vec3 viewDir, 
	float thickness, 
	float gloss, 
	vec3 specularity, 
	vec3 albedo, 
	float transmission,
	float refractionIndex,
	float dispersion
#if defined(LIT_IRIDESCENCE)
	, vec3 iridescenceFresnel,
	float iridescenceIntensity
#endif
) {
	vec3 scale = thickness * vModelScale;
	vec3 refractionVector = normalize(refract(-viewDir, worldNormal, refractionIndex)) * scale;
	vec3 refraction = evalRefractionColor(refractionVector, gloss, refractionIndex);
	#ifdef LIT_DISPERSION
		float halfSpread = (1.0 / refractionIndex - 1.0) * 0.025 * dispersion;
		float refractionIndexR = refractionIndex - halfSpread;
		refractionVector = normalize(refract(-viewDir, worldNormal, refractionIndexR)) * scale;
		refraction.r = evalRefractionColor(refractionVector, gloss, refractionIndexR).r;
		float refractionIndexB = refractionIndex + halfSpread;
		refractionVector = normalize(refract(-viewDir, worldNormal, refractionIndexB)) * scale;
		refraction.b = evalRefractionColor(refractionVector, gloss, refractionIndexB).b;
	#endif
	vec3 transmittance;
	if (material_invAttenuationDistance != 0.0)
	{
		vec3 attenuation = -log(material_attenuation) * material_invAttenuationDistance;
		transmittance = exp(-attenuation * length(refractionVector));
	}
	else
	{
		transmittance = vec3(1.0);
	}
	vec3 fresnel = vec3(1.0) - 
		getFresnel(
			dot(viewDir, worldNormal), 
			gloss, 
			specularity
		#if defined(LIT_IRIDESCENCE)
			, iridescenceFresnel,
			iridescenceIntensity
		#endif
		);
	dDiffuseLight = mix(dDiffuseLight, refraction * transmittance * fresnel, transmission);
}
`;var zT=`
varying vec2 vUv0;
#ifdef CUBEMAP_SOURCE
	uniform samplerCube sourceCube;
#else
	uniform sampler2D sourceTex;
#endif
#ifdef USE_SAMPLES_TEX
	uniform sampler2D samplesTex;
	uniform vec2 samplesTexInverseSize;
#endif
uniform vec3 params;
float targetFace() { return params.x; }
float targetTotalPixels() { return params.y; }
float sourceTotalPixels() { return params.z; }
float PI = 3.141592653589793;
float saturate(float x) {
	return clamp(x, 0.0, 1.0);
}
#include "decodePS"
#include "encodePS"
vec3 modifySeams(vec3 dir, float scale) {
	vec3 adir = abs(dir);
	float M = max(max(adir.x, adir.y), adir.z);
	return dir / M * vec3(
		adir.x == M ? 1.0 : scale,
		adir.y == M ? 1.0 : scale,
		adir.z == M ? 1.0 : scale
	);
}
vec2 toSpherical(vec3 dir) {
	return vec2(dir.xz == vec2(0.0) ? 0.0 : atan(dir.x, dir.z), asin(dir.y));
}
vec3 fromSpherical(vec2 uv) {
	return vec3(cos(uv.y) * sin(uv.x),
				sin(uv.y),
				cos(uv.y) * cos(uv.x));
}
vec3 getDirectionEquirect() {
	return fromSpherical((vec2(vUv0.x, 1.0 - vUv0.y) * 2.0 - 1.0) * vec2(PI, PI * 0.5));
}
float signNotZero(float k){
	return(k >= 0.0) ? 1.0 : -1.0;
}
vec2 signNotZero(vec2 v) {
	return vec2(signNotZero(v.x), signNotZero(v.y));
}
vec3 octDecode(vec2 o) {
	vec3 v = vec3(o.x, 1.0 - abs(o.x) - abs(o.y), o.y);
	if (v.y < 0.0) {
		v.xz = (1.0 - abs(v.zx)) * signNotZero(v.xz);
	}
	return normalize(v);
}
vec3 getDirectionOctahedral() {
	return octDecode(vec2(vUv0.x, 1.0 - vUv0.y) * 2.0 - 1.0);
}
vec2 octEncode(in vec3 v) {
	float l1norm = abs(v.x) + abs(v.y) + abs(v.z);
	vec2 result = v.xz * (1.0 / l1norm);
	if (v.y < 0.0) {
		result = (1.0 - abs(result.yx)) * signNotZero(result.xy);
	}
	return result;
}
#ifdef CUBEMAP_SOURCE
	vec4 sampleCubemap(vec3 dir) {
		return textureCube(sourceCube, modifySeams(dir, 1.0));
	}
	vec4 sampleCubemap(vec2 sph) {
		return sampleCubemap(fromSpherical(sph));
	}
	vec4 sampleCubemap(vec3 dir, float mipLevel) {
		return textureCubeLod(sourceCube, modifySeams(dir, 1.0), mipLevel);
	}
	vec4 sampleCubemap(vec2 sph, float mipLevel) {
		return sampleCubemap(fromSpherical(sph), mipLevel);
	}
#else
	vec4 sampleEquirect(vec2 sph) {
		vec2 uv = sph / vec2(PI * 2.0, PI) + 0.5;
		return texture2D(sourceTex, vec2(uv.x, 1.0 - uv.y));
	}
	vec4 sampleEquirect(vec3 dir) {
		return sampleEquirect(toSpherical(dir));
	}
	vec4 sampleEquirect(vec2 sph, float mipLevel) {
		vec2 uv = sph / vec2(PI * 2.0, PI) + 0.5;
		return texture2DLod(sourceTex, vec2(uv.x, 1.0 - uv.y), mipLevel);
	}
	vec4 sampleEquirect(vec3 dir, float mipLevel) {
		return sampleEquirect(toSpherical(dir), mipLevel);
	}
	vec4 sampleOctahedral(vec3 dir) {
		vec2 uv = octEncode(dir) * 0.5 + 0.5;
		return texture2D(sourceTex, vec2(uv.x, 1.0 - uv.y));
	}
	vec4 sampleOctahedral(vec2 sph) {
		return sampleOctahedral(fromSpherical(sph));
	}
	vec4 sampleOctahedral(vec3 dir, float mipLevel) {
		vec2 uv = octEncode(dir) * 0.5 + 0.5;
		return texture2DLod(sourceTex, vec2(uv.x, 1.0 - uv.y), mipLevel);
	}
	vec4 sampleOctahedral(vec2 sph, float mipLevel) {
		return sampleOctahedral(fromSpherical(sph), mipLevel);
	}
#endif
vec3 getDirectionCubemap() {
	vec2 st = vUv0 * 2.0 - 1.0;
	float face = targetFace();
	vec3 vec;
	if (face == 0.0) {
		vec = vec3(1, -st.y, -st.x);
	} else if (face == 1.0) {
		vec = vec3(-1, -st.y, st.x);
	} else if (face == 2.0) {
		vec = vec3(st.x, 1, st.y);
	} else if (face == 3.0) {
		vec = vec3(st.x, -1, -st.y);
	} else if (face == 4.0) {
		vec = vec3(st.x, -st.y, 1);
	} else {
		vec = vec3(-st.x, -st.y, -1);
	}
	return normalize(modifySeams(vec, 1.0));
}
mat3 matrixFromVector(vec3 n) {
	float a = 1.0 / (1.0 + n.z);
	float b = -n.x * n.y * a;
	vec3 b1 = vec3(1.0 - n.x * n.x * a, b, -n.x);
	vec3 b2 = vec3(b, 1.0 - n.y * n.y * a, -n.y);
	return mat3(b1, b2, n);
}
mat3 matrixFromVectorSlow(vec3 n) {
	vec3 up = (1.0 - abs(n.y) <= 0.0000001) ? vec3(0.0, 0.0, n.y > 0.0 ? 1.0 : -1.0) : vec3(0.0, 1.0, 0.0);
	vec3 x = normalize(cross(up, n));
	vec3 y = cross(n, x);
	return mat3(x, y, n);
}
vec4 reproject() {
	if ({NUM_SAMPLES} <= 1) {
		return {ENCODE_FUNC}({DECODE_FUNC}({SOURCE_FUNC}({TARGET_FUNC}())));
	} else {
		vec3 t = {TARGET_FUNC}();
		vec3 tu = dFdx(t);
		vec3 tv = dFdy(t);
		vec3 result = vec3(0.0);
		for (float u = 0.0; u < {NUM_SAMPLES_SQRT}; ++u) {
			for (float v = 0.0; v < {NUM_SAMPLES_SQRT}; ++v) {
				result += {DECODE_FUNC}({SOURCE_FUNC}(normalize(t +
															tu * (u / {NUM_SAMPLES_SQRT} - 0.5) +
															tv * (v / {NUM_SAMPLES_SQRT} - 0.5))));
			}
		}
		return {ENCODE_FUNC}(result / ({NUM_SAMPLES_SQRT} * {NUM_SAMPLES_SQRT}));
	}
}
vec4 unpackFloat = vec4(1.0, 1.0 / 255.0, 1.0 / 65025.0, 1.0 / 16581375.0);
#ifdef USE_SAMPLES_TEX
	void unpackSample(int i, out vec3 L, out float mipLevel) {
		float u = (float(i * 4) + 0.5) * samplesTexInverseSize.x;
		float v = (floor(u) + 0.5) * samplesTexInverseSize.y;
		vec4 raw;
		raw.x = dot(texture2D(samplesTex, vec2(u, v)), unpackFloat); u += samplesTexInverseSize.x;
		raw.y = dot(texture2D(samplesTex, vec2(u, v)), unpackFloat); u += samplesTexInverseSize.x;
		raw.z = dot(texture2D(samplesTex, vec2(u, v)), unpackFloat); u += samplesTexInverseSize.x;
		raw.w = dot(texture2D(samplesTex, vec2(u, v)), unpackFloat);
		L.xyz = raw.xyz * 2.0 - 1.0;
		mipLevel = raw.w * 8.0;
	}
	vec4 prefilterSamples() {
		mat3 vecSpace = matrixFromVectorSlow({TARGET_FUNC}());
		vec3 L;
		float mipLevel;
		vec3 result = vec3(0.0);
		float totalWeight = 0.0;
		for (int i = 0; i < {NUM_SAMPLES}; ++i) {
			unpackSample(i, L, mipLevel);
			result += {DECODE_FUNC}({SOURCE_FUNC}(vecSpace * L, mipLevel)) * L.z;
			totalWeight += L.z;
		}
		return {ENCODE_FUNC}(result / totalWeight);
	}
	vec4 prefilterSamplesUnweighted() {
		mat3 vecSpace = matrixFromVectorSlow({TARGET_FUNC}());
		vec3 L;
		float mipLevel;
		vec3 result = vec3(0.0);
		float totalWeight = 0.0;
		for (int i = 0; i < {NUM_SAMPLES}; ++i) {
			unpackSample(i, L, mipLevel);
			result += {DECODE_FUNC}({SOURCE_FUNC}(vecSpace * L, mipLevel));
		}
		return {ENCODE_FUNC}(result / float({NUM_SAMPLES}));
	}
#endif
void main(void) {
	gl_FragColor = {PROCESS_FUNC}();
}
`;var WT=`
attribute vec2 vertex_position;
uniform vec4 uvMod;
varying vec2 vUv0;
void main(void) {
	gl_Position = vec4(vertex_position, 0.5, 1.0);
	vUv0 = getImageEffectUV((vertex_position.xy * 0.5 + 0.5) * uvMod.xy + uvMod.zw);
}
`;var XT=`
#ifndef _REVERSIBLETONEMAP_INCLUDED_
#define _REVERSIBLETONEMAP_INCLUDED_
vec3 reversibleTonemap(vec3 color) {
	return color / (1.0 + max(color.r, max(color.g, color.b)));
}
vec3 reversibleTonemapInverse(vec3 color) {
	return color / max(1.0 - max(color.r, max(color.g, color.b)), 1e-4);
}
#endif
`;var YT=`
#ifndef _SCREENDEPTH_INCLUDED_
#define _SCREENDEPTH_INCLUDED_
uniform highp sampler2D uSceneDepthMap;
#if defined(SCENE_DEPTHMAP_LINEAR) && defined(SCENE_DEPTHMAP_PACKED)
	#include "floatAsUintPS"
#endif
#ifndef SCREENSIZE
	#define SCREENSIZE
	uniform vec4 screen_size;
#endif
#ifndef VIEWMATRIX
	#define VIEWMATRIX
	uniform mat4 matrix_view;
#endif
#ifndef LINEARIZE_DEPTH
	#define LINEARIZE_DEPTH
	
	#ifndef CAMERAPLANES
		#define CAMERAPLANES
		uniform vec4 camera_params;
	#endif
	float linearizeDepth(float z) {
		if (camera_params.w == 0.0)
			return (camera_params.z * camera_params.y) / (camera_params.y + z * (camera_params.z - camera_params.y));
		else
			return camera_params.z + z * (camera_params.y - camera_params.z);
	}
#endif
float delinearizeDepth(float linearDepth) {
	if (camera_params.w == 0.0) {
		return (camera_params.y * (camera_params.z - linearDepth)) / (linearDepth * (camera_params.z - camera_params.y));
	} else {
		return (linearDepth - camera_params.z) / (camera_params.y - camera_params.z);
	}
}
float getLinearScreenDepth(vec2 uv) {
	#ifdef SCENE_DEPTHMAP_LINEAR
		#ifdef SCENE_DEPTHMAP_PACKED
			ivec2 texel = ivec2(uv * vec2(textureSize(uSceneDepthMap, 0)));
			return uint2float(texelFetch(uSceneDepthMap, texel, 0));
		#elif defined(SCENE_DEPTHMAP_RECIPROCAL)
			float recip = texture2D(uSceneDepthMap, uv).r;
			return recip > 0.0 ? 1.0 / recip : camera_params.y;
		#else
			return texture2D(uSceneDepthMap, uv).r;
		#endif
	#else
		return linearizeDepth(texture2D(uSceneDepthMap, uv).r);
	#endif
}
#ifndef VERTEXSHADER
	float getLinearScreenDepth() {
		vec2 uv = gl_FragCoord.xy * screen_size.zw;
		return getLinearScreenDepth(uv);
	}
#endif
float getLinearDepth(vec3 pos) {
	return -(matrix_view * vec4(pos, 1.0)).z;
}
#endif
`;var qT=`
attribute float vertex_boneIndices;
uniform highp sampler2D texture_poseMap;
mat4 getBoneMatrix(const in float indexFloat) {
	int width = textureSize(texture_poseMap, 0).x;
	int index = int(indexFloat + 0.5) * 3;
	int iy = index / width;
	int ix = index % width;
	vec4 v1 = texelFetch(texture_poseMap, ivec2(ix + 0, iy), 0);
	vec4 v2 = texelFetch(texture_poseMap, ivec2(ix + 1, iy), 0);
	vec4 v3 = texelFetch(texture_poseMap, ivec2(ix + 2, iy), 0);
	return mat4(
		v1.x, v2.x, v3.x, 0,
		v1.y, v2.y, v3.y, 0,
		v1.z, v2.z, v3.z, 0,
		v1.w, v2.w, v3.w, 1
	);
}
`;var jT=`
attribute vec4 vertex_boneWeights;
attribute vec4 vertex_boneIndices;
uniform highp sampler2D texture_poseMap;
void getBoneMatrix(const in int width, const in int index, out vec4 v1, out vec4 v2, out vec4 v3) {
	int v = index / width;
	int u = index % width;
	v1 = texelFetch(texture_poseMap, ivec2(u + 0, v), 0);
	v2 = texelFetch(texture_poseMap, ivec2(u + 1, v), 0);
	v3 = texelFetch(texture_poseMap, ivec2(u + 2, v), 0);
}
mat4 getSkinMatrix(const in vec4 indicesFloat, const in vec4 weights) {
	int width = textureSize(texture_poseMap, 0).x;
	ivec4 indices = ivec4(indicesFloat + 0.5) * 3;
	vec4 a1, a2, a3;
	getBoneMatrix(width, indices.x, a1, a2, a3);
	vec4 b1, b2, b3;
	getBoneMatrix(width, indices.y, b1, b2, b3);
	vec4 c1, c2, c3;
	getBoneMatrix(width, indices.z, c1, c2, c3);
	vec4 d1, d2, d3;
	getBoneMatrix(width, indices.w, d1, d2, d3);
	vec4 v1 = a1 * weights.x + b1 * weights.y + c1 * weights.z + d1 * weights.w;
	vec4 v2 = a2 * weights.x + b2 * weights.y + c2 * weights.z + d2 * weights.w;
	vec4 v3 = a3 * weights.x + b3 * weights.y + c3 * weights.z + d3 * weights.w;
	float one = dot(weights, vec4(1.0));
	return mat4(
		v1.x, v2.x, v3.x, 0,
		v1.y, v2.y, v3.y, 0,
		v1.z, v2.z, v3.z, 0,
		v1.w, v2.w, v3.w, one
	);
}
`;var $T=`
	#define LIT_SKYBOX_INTENSITY
	#include "envProcPS"
	#include "gammaPS"
	#include "tonemappingPS"
	#include "sceneTexturesPS"
	#if defined(PREPASS_PASS) || (defined(SCENE_TEXTURE_DEPTH) && defined(SKYMESH))
		varying float vLinearDepth;
	#endif
	#ifdef PREPASS_PASS
		#include "floatAsUintPS"
	#endif
	varying vec3 vViewDir;
	uniform float skyboxHighlightMultiplier;
	#if defined(SKY_FISHEYE) && !defined(SKYMESH)
		uniform float fisheye_k;
		uniform float fisheye_invK;
		uniform float fisheye_projMat00;
		uniform float fisheye_projMat11;
		uniform mat4 matrix_view;
		uniform mat3 cubeMapRotationMatrix;
		varying vec3 vClipXYW;
	#endif
	#ifdef SKY_CUBEMAP
		uniform samplerCube texture_cubeMap;
		#ifdef SKYMESH
			varying vec3 vWorldPos;
			uniform mat3 cubeMapRotationMatrix;
			uniform vec3 projectedSkydomeCenter;
		#endif
	#else
		#include "sphericalPS"
		#include "envAtlasPS"
		uniform sampler2D texture_envAtlas;
		uniform float mipLevel;
	#endif
	void main(void) {
		#ifdef PREPASS_PASS
			gl_FragColor = float2vec4(vLinearDepth);
		#else
			#if defined(SKY_FISHEYE) && !defined(SKYMESH)
				vec2 ndc = vClipXYW.xy / vClipXYW.z;
				float px = ndc.x / fisheye_projMat00;
				float py = ndc.y / fisheye_projMat11;
				float r = sqrt(px * px + py * py);
				float theta = fisheye_k * atan(r * fisheye_invK);
				float sinT = sin(theta);
				float cosT = cos(theta);
				vec3 camDir = (r > 1e-6)
					? vec3(px / r * sinT, py / r * sinT, -cosT)
					: vec3(0.0, 0.0, -1.0);
				vec3 dir = transpose(mat3(matrix_view)) * camDir;
				dir = dir * cubeMapRotationMatrix;
			#elif defined(SKY_CUBEMAP) && defined(SKYMESH)
				vec3 envDir = normalize(vWorldPos - projectedSkydomeCenter);
				vec3 dir = envDir * cubeMapRotationMatrix;
			#else
				vec3 dir = vViewDir;
			#endif
			#ifdef SKY_CUBEMAP
				dir.x *= -1.0;
				vec3 linear = {SKYBOX_DECODE_FNC}(textureCube(texture_cubeMap, dir));
			#else
				dir *= vec3(-1.0, 1.0, 1.0);
				vec2 uv = toSphericalUv(normalize(dir));
				vec3 linear = {SKYBOX_DECODE_FNC}(texture2D(texture_envAtlas, mapRoughnessUv(uv, mipLevel)));
			#endif
			if (any(greaterThanEqual(linear, vec3(64.0)))) {
				linear *= skyboxHighlightMultiplier;
			}
			gl_FragColor = vec4(gammaCorrectOutput(toneMap(processEnvironment(linear))), 1.0);
			#if defined(SCENE_TEXTURE_DEPTH) && defined(SKYMESH)
				writeSceneTextureDepth(vLinearDepth, 1.0);
			#endif
		#endif
	}
`;var KT=`
attribute vec4 aPosition;
uniform mat4 matrix_view;
uniform mat4 matrix_projectionSkybox;
uniform mat3 cubeMapRotationMatrix;
varying vec3 vViewDir;
#ifdef SKY_FISHEYE
	varying vec3 vClipXYW;
	uniform float projectionFlipY;
#endif
#if defined(PREPASS_PASS) || (defined(SCENE_TEXTURE_DEPTH) && defined(SKYMESH))
	varying float vLinearDepth;
#endif
#ifdef SKYMESH
	uniform mat4 matrix_model;
	varying vec3 vWorldPos;
#endif
void main(void) {
	mat4 view = matrix_view;
	#ifdef SKYMESH
		vec4 worldPos = matrix_model * aPosition;
		vWorldPos = worldPos.xyz;
		gl_Position = matrix_projectionSkybox * (view * worldPos);
		#if defined(PREPASS_PASS) || defined(SCENE_TEXTURE_DEPTH)
			vLinearDepth = -(matrix_view * vec4(vWorldPos, 1.0)).z;
		#endif
	#else
		view[3][0] = view[3][1] = view[3][2] = 0.0;
		vViewDir = aPosition.xyz * cubeMapRotationMatrix;
		#ifdef SKY_FISHEYE
			vec4 viewPos = view * aPosition;
			vClipXYW = vec3(viewPos.xy, -viewPos.z);
			gl_Position = vec4(viewPos.x, viewPos.y * projectionFlipY, 0.0, -viewPos.z);
		#else
			gl_Position = matrix_projectionSkybox * (view * aPosition);
		#endif
		#ifdef PREPASS_PASS
			vLinearDepth = -gl_Position.w;
		#endif
	#endif
	#ifdef REVERSE_Z
		gl_Position.z = 0.0;
	#else
		gl_Position.z = gl_Position.w - 1.0e-7;
	#endif
}
`;var ZT=`
#ifdef STD_SPECULAR_CONSTANT
uniform vec3 material_specular;
#endif
void getSpecularity() {
	vec3 specularColor = vec3(1,1,1);
	#ifdef STD_SPECULAR_CONSTANT
	specularColor *= material_specular;
	#endif
	#ifdef STD_SPECULAR_TEXTURE
	specularColor *= {STD_SPECULAR_TEXTURE_DECODE}(texture2DBias({STD_SPECULAR_TEXTURE_NAME}, {STD_SPECULAR_TEXTURE_UV}, {STD_TEXTURE_BIAS})).{STD_SPECULAR_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_SPECULAR_VERTEX
	specularColor *= saturate(vVertexColor.{STD_SPECULAR_VERTEX_CHANNEL});
	#endif
	dSpecularity = specularColor;
}
`;var QT=`
vec2 toSpherical(vec3 dir) {
	return vec2(dir.xz == vec2(0.0) ? 0.0 : atan(dir.x, dir.z), asin(dir.y));
}
vec2 toSphericalUv(vec3 dir) {
	const float PI = 3.141592653589793;
	vec2 uv = toSpherical(dir) / vec2(PI * 2.0, PI) + 0.5;
	return vec2(uv.x, 1.0 - uv.y);
}
`;var JT=`
#ifdef STD_SPECULARITYFACTOR_CONSTANT
uniform float material_specularityFactor;
#endif
void getSpecularityFactor() {
	float specularityFactor = 1.0;
	#ifdef STD_SPECULARITYFACTOR_CONSTANT
	specularityFactor *= material_specularityFactor;
	#endif
	#ifdef STD_SPECULARITYFACTOR_TEXTURE
	specularityFactor *= texture2DBias({STD_SPECULARITYFACTOR_TEXTURE_NAME}, {STD_SPECULARITYFACTOR_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_SPECULARITYFACTOR_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_SPECULARITYFACTOR_VERTEX
	specularityFactor *= saturate(vVertexColor.{STD_SPECULARITYFACTOR_VERTEX_CHANNEL});
	#endif
	dSpecularityFactor = specularityFactor;
}
`;var eE=`
float getSpotEffect(vec3 lightSpotDir, float lightInnerConeAngle, float lightOuterConeAngle, vec3 lightDirNorm) {
	float cosAngle = dot(lightDirNorm, lightSpotDir);
	return smoothstep(lightOuterConeAngle, lightInnerConeAngle, cosAngle);
}
`;var tE=`
	nineSlicedUv = vec2(vUv0.x, 1.0 - vUv0.y);
`;var sE=`
	vec2 tileMask = step(vMask, vec2(0.99999));
	vec2 tileSize = 0.5 * (innerOffset.xy + innerOffset.zw);
	vec2 tileScale = vec2(1.0) / (vec2(1.0) - tileSize);
	vec2 clampedUv = mix(innerOffset.xy * 0.5, vec2(1.0) - innerOffset.zw * 0.5, fract((vTiledUv - tileSize) * tileScale));
	clampedUv = clampedUv * atlasRect.zw + atlasRect.xy;
	nineSlicedUv = vUv0 * tileMask + clampedUv * (vec2(1.0) - tileMask);
	nineSlicedUv.y = 1.0 - nineSlicedUv.y;
	
`;var iE=`
	#ifdef MESH_COLOR
		uniform vec4 mesh_color;
	#endif
	float dAlpha = 1.0;
	#if LIT_BLEND_TYPE != NONE || defined(LIT_ALPHA_TEST) || defined(LIT_ALPHA_TO_COVERAGE) || STD_OPACITY_DITHER != NONE
		#ifdef STD_OPACITY_TEXTURE_ALLOCATE
			uniform sampler2D texture_opacityMap;
		#endif
	#endif
	#ifdef FORWARD_PASS
		vec3 dAlbedo;
		vec3 dNormalW;
		vec3 dSpecularity = vec3(0.0);
		float dGlossiness = 0.0;
		uniform vec3 material_ambient;
		#ifdef LIT_DISPERSION
			uniform float material_dispersion;
		#endif
		#ifdef LIT_REFRACTION
			float dTransmission;
			float dThickness;
			#ifndef LIT_METALNESS
				float dIor;
			#endif
		#endif
		#ifdef STD_HEIGHT_MAP
			vec2 dUvOffset;
			#ifdef STD_PARALLAX_SELF_SHADOW
				float dParallaxHitDepth;
				float dParallaxLod;
			#endif
			#ifdef STD_HEIGHT_TEXTURE_ALLOCATE
				uniform sampler2D texture_heightMap;
			#endif
		#endif
		#ifdef STD_DIFFUSE_TEXTURE_ALLOCATE
			uniform sampler2D texture_diffuseMap;
		#endif
		#ifdef STD_DIFFUSEDETAIL_TEXTURE_ALLOCATE
			uniform sampler2D texture_diffuseDetailMap;
		#endif
		#ifdef LIT_DIFFUSE_TRANSMISSION
			float dDiffuseTransmission;
			vec3 dDiffuseTransmissionColor;
			#ifdef STD_DIFFUSETRANSMISSION_TEXTURE_ALLOCATE
				uniform sampler2D texture_diffuseTransmissionMap;
			#endif
			#ifdef STD_DIFFUSETRANSMISSIONCOLOR_TEXTURE_ALLOCATE
				uniform sampler2D texture_diffuseTransmissionColorMap;
			#endif
		#endif
		#ifdef STD_NORMAL_TEXTURE_ALLOCATE
			uniform sampler2D texture_normalMap;
		#endif
		#ifdef STD_NORMALDETAIL_TEXTURE_ALLOCATE
			uniform sampler2D texture_normalDetailMap;
		#endif
		#ifdef STD_THICKNESS_TEXTURE_ALLOCATE
			uniform sampler2D texture_thicknessMap;
		#endif
		#ifdef STD_REFRACTION_TEXTURE_ALLOCATE
			uniform sampler2D texture_refractionMap;
		#endif
		#ifdef LIT_IRIDESCENCE
			float dIridescence;
			float dIridescenceThickness;
			#ifdef STD_IRIDESCENCETHICKNESS_TEXTURE_ALLOCATE
				uniform sampler2D texture_iridescenceThicknessMap;
			#endif
			#ifdef STD_IRIDESCENCE_TEXTURE_ALLOCATE
				uniform sampler2D texture_iridescenceMap;
			#endif
		#endif
		#ifdef LIT_CLEARCOAT
			float ccSpecularity;
			float ccGlossiness;
			vec3 ccNormalW;
		#endif
		#ifdef LIT_GGX_SPECULAR
			float dAnisotropy;
			vec2 dAnisotropyRotation;
		#endif
		#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
			#ifdef LIT_SHEEN
				vec3 sSpecularity;
				float sGlossiness;
				#ifdef STD_SHEEN_TEXTURE_ALLOCATE
					uniform sampler2D texture_sheenMap;
				#endif
				#ifdef STD_SHEENGLOSS_TEXTURE_ALLOCATE
					uniform sampler2D texture_sheenGlossMap;
				#endif
			#endif
			#ifdef LIT_METALNESS
				float dMetalness;
				float dIor;
				#ifdef STD_METALNESS_TEXTURE_ALLOCATE
					uniform sampler2D texture_metalnessMap;
				#endif
			#endif
			#ifdef LIT_SPECULARITY_FACTOR
				float dSpecularityFactor;
				#ifdef STD_SPECULARITYFACTOR_TEXTURE_ALLOCATE
					uniform sampler2D texture_specularityFactorMap;
				#endif
			#endif
			#ifdef STD_SPECULAR_COLOR
				#ifdef STD_SPECULAR_TEXTURE_ALLOCATE
					uniform sampler2D texture_specularMap;
				#endif
			#endif
			#ifdef STD_GLOSS_TEXTURE_ALLOCATE
				uniform sampler2D texture_glossMap;
			#endif
		#endif
		#ifdef STD_AO
			float dAo;
			#ifdef STD_AO_TEXTURE_ALLOCATE
				uniform sampler2D texture_aoMap;
			#endif
			#ifdef STD_AODETAIL_TEXTURE_ALLOCATE
				uniform sampler2D texture_aoDetailMap;
			#endif
		#endif
		vec3 dEmission;
		#ifdef STD_EMISSIVE_TEXTURE_ALLOCATE
			uniform sampler2D texture_emissiveMap;
		#endif
		#ifdef LIT_CLEARCOAT
			#ifdef STD_CLEARCOAT_TEXTURE_ALLOCATE
				uniform sampler2D texture_clearCoatMap;
			#endif
			#ifdef STD_CLEARCOATGLOSS_TEXTURE_ALLOCATE
				uniform sampler2D texture_clearCoatGlossMap;
			#endif
			#ifdef STD_CLEARCOATNORMAL_TEXTURE_ALLOCATE
				uniform sampler2D texture_clearCoatNormalMap;
			#endif
		#endif
		
		#ifdef LIT_GGX_SPECULAR
			#ifdef STD_ANISOTROPY_TEXTURE_ALLOCATE
				uniform sampler2D texture_anisotropyMap;
			#endif
		#endif
		#if defined(STD_LIGHTMAP) || defined(STD_LIGHT_VERTEX_COLOR)
			vec3 dLightmap;
			#ifdef STD_LIGHT_TEXTURE_ALLOCATE
				uniform sampler2D {STD_LIGHT_TEXTURE_NAME};
			#endif
		#endif
	#endif
	#include "litShaderCorePS"
`;var rE=`
	#if defined(FORWARD_PASS) && defined(STD_HEIGHT_MAP)
		#include "parallaxPS"
	#endif
	#if LIT_BLEND_TYPE != NONE || defined(LIT_ALPHA_TEST) || defined(LIT_ALPHA_TO_COVERAGE) || STD_OPACITY_DITHER != NONE
		#include "opacityPS"
		#if defined(LIT_ALPHA_TEST)
			#include "alphaTestPS"
		#endif
		#if STD_OPACITY_DITHER != NONE
			#include "opacityDitherPS"
		#endif
	#endif
	#ifdef FORWARD_PASS
		#include  "diffusePS"
		#ifdef LIT_DIFFUSE_TRANSMISSION
			#include "diffuseTransmissionPS"
			#include "diffuseTransmissionColorPS"
		#endif
		#ifdef LIT_NEEDS_NORMAL
			#include "normalMapPS"
		#endif
		#ifdef LIT_REFRACTION
			#include "transmissionPS"
			#include "thicknessPS"
			#ifndef LIT_METALNESS
				#include "iorPS"
			#endif
		#endif
		#ifdef LIT_IRIDESCENCE
			#include "iridescencePS"
			#include "iridescenceThicknessPS"
		#endif
		#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
			#ifdef LIT_SHEEN
				#include "sheenPS"
				#include "sheenGlossPS"
			#endif
			#ifdef LIT_METALNESS
				#include "metalnessPS"
				#include "iorPS"
			#endif
			#ifdef LIT_SPECULARITY_FACTOR
				#include "specularityFactorPS"
			#endif
			#ifdef STD_SPECULAR_COLOR
				#include "specularPS"
			#else
				void getSpecularity() { 
					dSpecularity = vec3(1);
				}
			#endif
			#include "glossPS"
		#endif
		#ifdef STD_AO
			#include "aoPS"
		#endif
		#include "emissivePS"
		#ifdef LIT_CLEARCOAT
			#include "clearCoatPS"
			#include "clearCoatGlossPS"
			#include "clearCoatNormalPS"
		#endif
		#if defined(LIT_SPECULAR) && defined(LIT_LIGHTING) && defined(LIT_GGX_SPECULAR)
			#include "anisotropyPS"
		#endif
		#if defined(STD_LIGHTMAP) || defined(STD_LIGHT_VERTEX_COLOR)
			#include "lightmapPS"
		#endif
	#endif
	void evaluateFrontend() {
		#if defined(FORWARD_PASS) && defined(STD_HEIGHT_MAP)
			getParallax();
		#endif
		#if LIT_BLEND_TYPE != NONE || defined(LIT_ALPHA_TEST) || defined(LIT_ALPHA_TO_COVERAGE) || STD_OPACITY_DITHER != NONE
			getOpacity();
			#if defined(LIT_ALPHA_TEST)
				alphaTest(dAlpha);
			#endif
			#if STD_OPACITY_DITHER != NONE
				#ifdef LIT_DITHER_ID
					opacityDither(dAlpha * material_alphaDitherScale, vDitherId);
				#else
					opacityDither(dAlpha * material_alphaDitherScale, 0.0);
				#endif
			#endif
			litArgs_opacity = dAlpha;
		#endif
		#ifdef FORWARD_PASS
			getAlbedo();
			litArgs_albedo = dAlbedo;
			litArgs_ambient = material_ambient;
			#ifdef LIT_DIFFUSE_TRANSMISSION
				getDiffuseTransmission();
				getDiffuseTransmissionColor();
				litArgs_diffuseTransmission_intensity = dDiffuseTransmission;
				litArgs_diffuseTransmission_color = dDiffuseTransmissionColor;
			#endif
			#ifdef LIT_NEEDS_NORMAL
				getNormal();
				litArgs_worldNormal = dNormalW;
			#endif
			#ifdef LIT_REFRACTION
				getRefraction();
				litArgs_transmission = dTransmission;
				getThickness();
				litArgs_thickness = dThickness;
				#ifndef LIT_METALNESS
					getIor();
					litArgs_ior = dIor;
				#endif
				#ifdef LIT_DISPERSION
					litArgs_dispersion = material_dispersion;
				#endif
			#endif
			#ifdef LIT_IRIDESCENCE
				getIridescence();
				getIridescenceThickness();
				litArgs_iridescence_intensity = dIridescence;
				litArgs_iridescence_thickness = dIridescenceThickness;
			#endif
			#if defined(LIT_SPECULAR_OR_REFLECTION) || defined(LIT_REFRACTION)
				#ifdef LIT_SHEEN
					getSheen();
					litArgs_sheen_specularity = sSpecularity;
					getSheenGlossiness();
					litArgs_sheen_gloss = sGlossiness;
				#endif
				#ifdef LIT_METALNESS
					getMetalness();
					litArgs_metalness = dMetalness;
					getIor();
					litArgs_ior = dIor;
				#endif
				#ifdef LIT_SPECULARITY_FACTOR
					getSpecularityFactor();
					litArgs_specularityFactor = dSpecularityFactor;
				#endif
				getGlossiness();
				getSpecularity();
				litArgs_specularity = dSpecularity;
				litArgs_gloss = dGlossiness;
			#endif
			#ifdef STD_AO
				getAO();
				litArgs_ao = dAo;
			#endif
			getEmission();
			litArgs_emission = dEmission;
			#ifdef LIT_CLEARCOAT
				getClearCoat();
				getClearCoatGlossiness();
				getClearCoatNormal();
				litArgs_clearcoat_specularity = ccSpecularity;
				litArgs_clearcoat_gloss = ccGlossiness;
				litArgs_clearcoat_worldNormal = ccNormalW;
			#endif
			#if defined(LIT_SPECULAR) && defined(LIT_LIGHTING) && defined(LIT_GGX_SPECULAR)
				getAnisotropy();
			#endif
			#if defined(STD_LIGHTMAP) || defined(STD_LIGHT_VERTEX_COLOR)
				getLightMap();
				litArgs_lightmap = dLightmap;
				#ifdef STD_LIGHTMAP_DIR
					litArgs_lightmapDir = dLightmapDir;
				#endif
			#endif
		#endif
	}
`;var aE=`
#ifdef LIT_TANGENTS
	#define TBN_TANGENTS
#else
	#if defined(LIT_USE_NORMALS) || defined(LIT_USE_CLEARCOAT_NORMALS) || defined(LIT_HEIGHTS)
		#define TBN_DERIVATIVES
	#endif
#endif
#if defined(TBN_DERIVATIVES)
	#ifndef TBNBASIS
		#define TBNBASIS
		uniform float tbnBasis;
	#endif
#endif
void getTBN(vec3 tangent, vec3 binormal, vec3 normal) {
	#ifdef TBN_TANGENTS
		dTBN = mat3(normalize(tangent), normalize(binormal), normalize(normal));
	#elif defined(TBN_DERIVATIVES)
		vec2 uv = {lightingUv};
		vec3 dp1 = dFdx( vPositionW );
		vec3 dp2 = dFdy( vPositionW );
		vec2 duv1 = dFdx( uv );
		vec2 duv2 = dFdy( uv );
		vec3 dp2perp = cross( dp2, normal );
		vec3 dp1perp = cross( normal, dp1 );
		vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
		vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
		float denom = max( dot(T,T), dot(B,B) );
		float invmax = (denom == 0.0) ? 0.0 : tbnBasis / sqrt( denom );
		dTBN = mat3(T * invmax, -B * invmax, normal );
	#else
		vec3 B = cross(normal, vObjectSpaceUpW);
		vec3 T = cross(normal, B);
		if (dot(B,B)==0.0)
		{
			float major=max(max(normal.x, normal.y), normal.z);
			if (normal.x == major)
			{
				B = cross(normal, vec3(0,1,0));
				T = cross(normal, B);
			}
			else if (normal.y == major)
			{
				B = cross(normal, vec3(0,0,1));
				T = cross(normal, B);
			}
			else if (normal.z == major)
			{
				B = cross(normal, vec3(1,0,0));
				T = cross(normal, B);
			}
		}
		dTBN = mat3(normalize(T), normalize(B), normalize(normal));
	#endif
}
`;var oE=`
#ifdef STD_THICKNESS_CONSTANT
uniform float material_thickness;
#endif
void getThickness() {
	dThickness = 1.0;
	#ifdef STD_THICKNESS_CONSTANT
	dThickness *= material_thickness;
	#endif
	#ifdef STD_THICKNESS_TEXTURE
	dThickness *= texture2DBias({STD_THICKNESS_TEXTURE_NAME}, {STD_THICKNESS_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_THICKNESS_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_THICKNESS_VERTEX
	dThickness *= saturate(vVertexColor.{STD_THICKNESS_VERTEX_CHANNEL});
	#endif
}
`;var nE=`
#ifndef TONEMAP_NO_EXPOSURE_UNIFORM
	#if TONEMAP != NONE
		uniform float exposure;
		float getExposure() { return exposure; }
	#else
		float getExposure() { return 1.0; }
	#endif
#endif
#if (TONEMAP == NONE)
	#include "tonemappingNonePS"
#elif TONEMAP == FILMIC
	#include "tonemappingFilmicPS"
#elif TONEMAP == LINEAR
	#include "tonemappingLinearPS"
#elif TONEMAP == HEJL
	#include "tonemappingHejlPS"
#elif TONEMAP == ACES
	#include "tonemappingAcesPS"
#elif TONEMAP == ACES2
	#include "tonemappingAces2PS"
#elif TONEMAP == NEUTRAL
	#include "tonemappingNeutralPS"
#elif TONEMAP == AGX
	#include "tonemappingAgxPS"
#elif TONEMAP == AGX_PUNCHY
	#include "tonemappingAgxPS"
#endif
`;var lE=`
vec3 toneMap(vec3 color) {
	float tA = 2.51;
	float tB = 0.03;
	float tC = 2.43;
	float tD = 0.59;
	float tE = 0.14;
	vec3 x = color * getExposure();
	return (x*(tA*x+tB))/(x*(tC*x+tD)+tE);
}
`;var cE=`
const mat3 ACESInputMat = mat3(
	0.59719, 0.35458, 0.04823,
	0.07600, 0.90834, 0.01566,
	0.02840, 0.13383, 0.83777
);
const mat3 ACESOutputMat = mat3(
	 1.60475, -0.53108, -0.07367,
	-0.10208,  1.10813, -0.00605,
	-0.00327, -0.07276,  1.07602
);
vec3 RRTAndODTFit(vec3 v) {
	vec3 a = v * (v + 0.0245786) - 0.000090537;
	vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
	return a / b;
}
vec3 toneMap(vec3 color) {
	color *= getExposure() / 0.6;
	color = color * ACESInputMat;
	color = RRTAndODTFit(color);
	color = color * ACESOutputMat;
	color = clamp(color, 0.0, 1.0);
	return color;
}
`;var hE=`
const mat3 agxInsetMatrix = mat3(
	vec3(0.5449046634, 0.1404396285, 0.0888268956),
	vec3(0.3737799450, 0.7541105648, 0.1788773492),
	vec3(0.0813857278, 0.1054334821, 0.7322502399)
);
const mat3 agxOutsetMatrix = mat3(
	vec3(1.1271005818, -0.1413297635, -0.1413297635),
	vec3(-0.1106066431, 1.1578237022, -0.1106066431),
	vec3(-0.0164939387, -0.0164939387, 1.2519364066)
);
const mat3 agxRec2020ToSrgb = mat3(
	vec3(1.6602133532, -0.1245520386, -0.0181550265),
	vec3(-0.5875643107, 1.1329461928, -0.1006047909),
	vec3(-0.0728275822, -0.0083483300, 1.1188316722)
);
const float agxMinEv = -12.47393;
const float agxMaxEv = 4.026069;
vec3 agxContrastApprox(vec3 x) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		   - 40.14 * x4 * x
		   + 31.96 * x4
		   - 6.868 * x2 * x
		   + 0.4298 * x2
		   + 0.1191 * x
		   - 0.00232;
}
vec3 toneMap(vec3 color) {
	color = agxInsetMatrix * max(color * getExposure(), 0.0);
	color = clamp((log2(max(color, 1e-10)) - agxMinEv) / (agxMaxEv - agxMinEv), 0.0, 1.0);
	color = agxContrastApprox(color);
	#if TONEMAP == AGX_PUNCHY
		color = pow(max(color, 0.0), vec3(1.35));
		float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
		color = luma + 1.4 * (color - luma);
	#endif
	color = agxOutsetMatrix * color;
	color = pow(max(color, 0.0), vec3(2.2));
	return clamp(agxRec2020ToSrgb * color, 0.0, 1.0);
}
`;var fE=`
const float A =  0.15;
const float B =  0.50;
const float C =  0.10;
const float D =  0.20;
const float E =  0.02;
const float F =  0.30;
const float W =  11.2;
vec3 uncharted2Tonemap(vec3 x) {
	 return ((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;
}
vec3 toneMap(vec3 color) {
	color = uncharted2Tonemap(color * getExposure());
	vec3 whiteScale = 1.0 / uncharted2Tonemap(vec3(W,W,W));
	color = color * whiteScale;
	return color;
}
`;var dE=`
vec3 toneMap(vec3 color) {
	color *= getExposure();
	const float  A = 0.22, B = 0.3, C = .1, D = 0.2, E = .01, F = 0.3;
	const float Scl = 1.25;
	vec3 h = max( vec3(0.0), color - vec3(0.004) );
	return (h*((Scl*A)*h+Scl*vec3(C*B,C*B,C*B))+Scl*vec3(D*E,D*E,D*E)) / (h*(A*h+vec3(B,B,B))+vec3(D*F,D*F,D*F)) - Scl*vec3(E/F,E/F,E/F);
}
`;var uE=`
vec3 toneMap(vec3 color) {
	return color * getExposure();
}
`;var mE=`
vec3 toneMap(vec3 color) {
	color *= getExposure();
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, newPeak * vec3(1, 1, 1), g);
}
`;var pE=`
vec3 toneMap(vec3 color) {
	return color;
}
`;var _E=`
#ifdef PIXELSNAP
uniform vec4 screen_size;
#endif
#ifdef SCREENSPACE
uniform float projectionFlipY;
#endif
vec4 evalWorldPosition(vec3 vertexPosition, mat4 modelMatrix) {
	vec3 localPos = getLocalPosition(vertexPosition);
	#ifdef NINESLICED
		localPos.xz *= outerScale;
		vec2 positiveUnitOffset = clamp(vertexPosition.xz, vec2(0.0), vec2(1.0));
		vec2 negativeUnitOffset = clamp(-vertexPosition.xz, vec2(0.0), vec2(1.0));
		localPos.xz += (-positiveUnitOffset * innerOffset.xy + negativeUnitOffset * innerOffset.zw) * vertex_texCoord0.xy;
		vTiledUv = (localPos.xz - outerScale + innerOffset.xy) * -0.5 + 1.0;
		localPos.xz *= -0.5;
		localPos = localPos.xzy;
	#endif
	vec4 posW = modelMatrix * vec4(localPos, 1.0);
	#ifdef SCREENSPACE
		#ifdef REVERSE_Z
			posW.zw = vec2(1.0, 1.0);
		#else
			posW.zw = vec2(0.0, 1.0);
		#endif
	#endif
	return posW;
}
vec4 getPosition() {
	dModelMatrix = getModelMatrix();
	vec4 posW = evalWorldPosition(vertex_position.xyz, dModelMatrix);
	dPositionW = posW.xyz;
	vec4 screenPos;
	#ifdef UV1LAYOUT
		screenPos = vec4(vertex_texCoord1.xy * 2.0 - 1.0, 0.5, 1);
		#ifdef WEBGPU
			screenPos.y *= -1.0;
		#endif
	#else
		#ifdef SCREENSPACE
			screenPos = posW;
			screenPos.y *= projectionFlipY;
		#else
			screenPos = matrix_viewProjection * posW;
		#endif
		#ifdef PIXELSNAP
			screenPos.xy = (screenPos.xy * 0.5) + 0.5;
			screenPos.xy *= screen_size.xy;
			screenPos.xy = floor(screenPos.xy);
			screenPos.xy *= screen_size.zw;
			screenPos.xy = (screenPos.xy * 2.0) - 1.0;
		#endif
	#endif
	return screenPos;
}
vec3 getWorldPosition() {
	return dPositionW;
}
`;var gE=`
attribute vec4 vertex_position;
uniform mat4 matrix_viewProjection;
uniform mat4 matrix_model;
#ifdef MORPHING
	uniform vec2 morph_tex_params;
	attribute uint morph_vertex_id;
	ivec2 getTextureMorphCoords() {
		ivec2 textureSize = ivec2(morph_tex_params);
		int morphGridV = int(morph_vertex_id) / textureSize.x;
		int morphGridU = int(morph_vertex_id) - (morphGridV * textureSize.x);
		#ifdef WEBGPU
			morphGridV = textureSize.y - morphGridV - 1;
		#endif
		return ivec2(morphGridU, morphGridV);
	}
	#ifdef MORPHING_POSITION
		#ifdef MORPHING_INT
			uniform vec3 aabbSize;
			uniform vec3 aabbMin;
			uniform usampler2D morphPositionTex;
		#else
			uniform highp sampler2D morphPositionTex;
		#endif
	#endif
#endif
#ifdef defined(BATCH)
	#include "skinBatchVS"
	mat4 getModelMatrix() {
		return getBoneMatrix(vertex_boneIndices);
	}
#elif defined(SKIN)
	#include "skinVS"
	mat4 getModelMatrix() {
		return matrix_model * getSkinMatrix(vertex_boneIndices, vertex_boneWeights);
	}
#elif defined(INSTANCING)
	#include "transformInstancingVS"
#else
	mat4 getModelMatrix() {
		return matrix_model;
	}
#endif
vec3 getLocalPosition(vec3 vertexPosition) {
	vec3 localPos = vertexPosition;
	#ifdef MORPHING_POSITION
		ivec2 morphUV = getTextureMorphCoords();
		#ifdef MORPHING_INT
			vec3 morphPos = vec3(texelFetch(morphPositionTex, ivec2(morphUV), 0).xyz) / 65535.0 * aabbSize + aabbMin;
		#else
			vec3 morphPos = texelFetch(morphPositionTex, ivec2(morphUV), 0).xyz;
		#endif
		localPos += morphPos;
	#endif
	return localPos;
}
`;var SE=`
attribute vec4 instance_line1;
attribute vec4 instance_line2;
attribute vec4 instance_line3;
attribute vec4 instance_line4;
mat4 getModelMatrix() {
	return matrix_model * mat4(instance_line1, instance_line2, instance_line3, instance_line4);
}
`;var TE=`
#ifdef STD_REFRACTION_CONSTANT
uniform float material_refraction;
#endif
void getRefraction() {
	float refraction = 1.0;
	#ifdef STD_REFRACTION_CONSTANT
	refraction = material_refraction;
	#endif
	#ifdef STD_REFRACTION_TEXTURE
	refraction *= texture2DBias({STD_REFRACTION_TEXTURE_NAME}, {STD_REFRACTION_TEXTURE_UV}, {STD_TEXTURE_BIAS}).{STD_REFRACTION_TEXTURE_CHANNEL};
	#endif
	#ifdef STD_REFRACTION_VERTEX
	refraction *= saturate(vVertexColor.{STD_REFRACTION_VERTEX_CHANNEL});
	#endif
	dTransmission = refraction;
}
`;var EE=`
void handleTwoSidedLighting() {
	if (!gl_FrontFacing) {
		dVertexNormalW = -dVertexNormalW;
		#ifdef LIT_TBN
			dTBN[2] = -dTBN[2];
		#endif
	}
}
`;var xE=`
#ifdef NINESLICED
	vec2 getUv0() {
		vec2 uv = vertex_position.xz;
		vec2 positiveUnitOffset = clamp(vertex_position.xz, vec2(0.0), vec2(1.0));
		vec2 negativeUnitOffset = clamp(-vertex_position.xz, vec2(0.0), vec2(1.0));
		uv += (-positiveUnitOffset * innerOffset.xy + negativeUnitOffset * innerOffset.zw) * vertex_texCoord0.xy;
		uv = uv * -0.5 + 0.5;
		uv = uv * atlasRect.zw + atlasRect.xy;
		vMask = vertex_texCoord0.xy;
		return uv;
	}
#else
	vec2 getUv0() {
		return vertex_texCoord0;
	}
#endif
`;var vE=`
vec2 getUv1() {
	return vertex_texCoord1;
}
`;var CE=`
attribute vec2 vertex_texCoord{UV_SET_{i}};
`;var AE=`
vec2 uv{UV_SET_{i}} = vertex_texCoord{UV_SET_{i}};
`;var RE=`
vUv{UV_VARYING_SET_{i}} = uv{UV_VARYING_SET_{i}};
`;var yE=`
vUV{TRANSFORM_UV_{i}}_{TRANSFORM_ID_{i}} = vec2(
	dot(vec3(uv{TRANSFORM_UV_{i}}, 1), {TRANSFORM_NAME_{i}}0),
	dot(vec3(uv{TRANSFORM_UV_{i}}, 1), {TRANSFORM_NAME_{i}}1)
);
`;var PE=`
	uniform vec3 {TRANSFORM_NAME_{i}}0;
	uniform vec3 {TRANSFORM_NAME_{i}}1;
`;var DE=`
void getViewDir() {
	dViewDirW = normalize(view_position - vPositionW);
}
`;var LE={alphaTestPS:Vg,ambientPS:Gg,ambientModifierPS:Hg,anisotropyPS:zg,aoPS:Wg,aoDiffuseOccPS:Xg,aoSpecOccPS:Yg,bakeDirLmEndPS:qg,bakeLmEndPS:jg,basePS:$g,baseNineSlicedPS:Kg,baseNineSlicedTiledPS:Zg,bayerPS:Qg,clearCoatPS:Jg,clearCoatGlossPS:eS,clearCoatNormalPS:tS,clipPlanesPS:sS,clusteredLightCookiesPS:rS,clusteredLightUtilsPS:iS,clusteredLightPS:aS,combinePS:oS,cookieBlit2DPS:nS,cookieBlitCubePS:lS,cookieBlitVS:cS,cookiePS:hS,cubeMapProjectPS:fS,cubeMapRotatePS:dS,debugOutputPS:uS,debugProcessFrontendPS:mS,detailModesPS:_S,diffusePS:gS,diffuseTransmissionPS:SS,diffuseTransmissionColorPS:TS,decodePS:pS,emissivePS:ES,encodePS:xS,endPS:vS,envAtlasPS:CS,envProcPS:AS,falloffInvSquaredPS:RS,falloffLinearPS:yS,flatNormalPS:PS,floatAsUintPS:DS,sceneTexturesPS:LS,fogPS:IS,fresnelSchlickPS:wS,fullscreenQuadVS:MS,gammaPS:bS,glossPS:FS,quadVS:OS,immediateLinePS:NS,immediateLineVS:BS,iridescenceDiffractionPS:US,iridescencePS:kS,iridescenceThicknessPS:VS,iorPS:GS,lightDeclarationPS:HS,lightDiffuseLambertPS:zS,lightDirPointPS:WS,lightEvaluationPS:XS,lightFunctionLightPS:YS,lightFunctionShadowPS:qS,lightingPS:jS,lightmapAddPS:$S,lightmapPS:KS,lightSpecularAnisoGGXPS:ZS,lightSpecularGGXPS:QS,lightSpecularBlinnPS:JS,lightSheenPS:eT,linearizeDepthPS:tT,litForwardBackendPS:sT,litForwardDeclarationPS:iT,litForwardMainPS:rT,litForwardPostCodePS:aT,litForwardPreCodePS:oT,litMainPS:nT,litMainVS:lT,litOtherMainPS:cT,litShaderArgsPS:hT,litShaderCorePS:fT,litUserDeclarationPS:"",litUserDeclarationVS:"",litUserCodePS:"",litUserCodeVS:"",litUserMainStartPS:"",litUserMainStartVS:"",litUserMainEndPS:"",litUserMainEndVS:"",metalnessPS:dT,metalnessModulatePS:mT,morphPS:pT,morphVS:_T,msdfPS:uT,msdfVS:gT,normalVS:ST,normalCoreVS:TT,normalMapPS:ET,opacityPS:xT,opacityDitherPS:vT,outlineDeclarationPS:CT,outlineOutputPS:AT,outputPS:RT,outputAlphaPS:yT,outputTex2DPS:PT,sheenPS:DT,sheenGlossPS:LT,parallaxPS:IT,pickPS:wT,reflDirPS:MT,reflDirAnisoPS:bT,reflectionCCPS:FT,reflectionCubePS:OT,reflectionEnvHQPS:NT,reflectionEnvPS:BT,reflectionPlanarPS:UT,reflectionSpherePS:kT,reflectionSheenPS:VT,refractionCubePS:GT,refractionDynamicPS:HT,reprojectPS:zT,reprojectVS:WT,reversibleTonemapPS:XT,screenDepthPS:YT,skinBatchVS:qT,skinVS:jT,skyboxPS:$T,skyboxVS:KT,specularPS:ZT,sphericalPS:QT,specularityFactorPS:JT,spotPS:eE,startNineSlicedPS:tE,startNineSlicedTiledPS:sE,stdDeclarationPS:iE,stdFrontEndPS:rE,TBNPS:aE,thicknessPS:oE,tonemappingPS:nE,tonemappingAcesPS:lE,tonemappingAces2PS:cE,tonemappingAgxPS:hE,tonemappingFilmicPS:fE,tonemappingHejlPS:dE,tonemappingLinearPS:uE,tonemappingNeutralPS:mE,tonemappingNonePS:pE,transformVS:_E,transformCoreVS:gE,transformInstancingVS:SE,transmissionPS:TE,twoSidedLightingPS:EE,uv0VS:xE,uv1VS:vE,uvSetAttributeVS:CE,uvSetVS:AE,uvSetVaryingVS:RE,uvTransformVS:yE,uvTransformUniformsPS:PE,viewDirPS:DE};var IE="";var wE="";var ME="";var bE="";var FE="";var OE="";var NE="";var BE="";var UE="";var kE="";var VE="";var GE="";var HE="";var zE="";var WE="";var XE="";var YE="";var qE="";var jE="";var $E="";var KE="";var ZE="";var QE="";var JE="";var ex="";var tx="";var sx="";var ix="";var rx="";var ax="";var ox="";var nx="";var lx="";var cx="";var hx="";var fx="";var dx="";var ux="";var mx="";var px="";var _x="";var gx="";var Sx="";var Tx="";var Ex="";var xx="";var vx="";var Cx="";var Ax="";var Rx="";var yx="";var Px="";var Dx="";var Lx="";var Ix="";var wx="";var Mx="";var bx="";var Fx="";var Ox="";var Nx="";var Bx="";var Ux="";var kx="";var Vx="";var Gx="";var Hx="";var zx="";var Wx="";var Xx="";var Yx="";var qx="";var jx="";var $x="";var Kx="";var Zx="";var Qx="";var Jx="";var ev="";var tv="";var sv="";var iv="";var rv="";var av="";var ov="";var nv="";var lv="";var cv="";var hv="";var fv="";var dv="";var uv="";var mv="";var pv="";var _v="";var gv="";var Sv="";var Tv="";var Ev="";var xv="";var vv="";var Cv="";var Av="";var Rv="";var yv="";var Pv="";var Dv="";var Lv="";var Iv="";var wv="";var Mv="";var bv="";var Fv="";var Ov="";var Nv="";var Bv="";var Uv="";var kv="";var Vv="";var Gv="";var Hv="";var zv="";var Wv="";var Xv="";var Yv="";var qv="";var jv="";var $v="";var Kv="";var Zv="";var Qv="";var Jv="";var eC="";var tC="";var sC="";var iC="";var rC="";var aC="";var oC="";var nC="";var lC="";var cC="";var hC="";var fC="";var dC="";var uC="";var mC="";var pC="";var _C="";var gC="";var SC="";var TC="";var EC="";var xC="";var vC={alphaTestPS:IE,ambientPS:wE,ambientModifierPS:ME,anisotropyPS:bE,aoPS:FE,aoDiffuseOccPS:OE,aoSpecOccPS:NE,bakeDirLmEndPS:BE,bakeLmEndPS:UE,basePS:kE,baseNineSlicedPS:VE,baseNineSlicedTiledPS:GE,bayerPS:HE,clearCoatPS:zE,clearCoatGlossPS:WE,clearCoatNormalPS:XE,clipPlanesPS:YE,clusteredLightCookiesPS:jE,clusteredLightUtilsPS:qE,clusteredLightPS:$E,combinePS:KE,cookieBlit2DPS:ZE,cookieBlitCubePS:QE,cookieBlitVS:JE,cubeMapProjectPS:ex,cubeMapRotatePS:tx,debugOutputPS:sx,debugProcessFrontendPS:ix,detailModesPS:ax,diffusePS:ox,diffuseTransmissionPS:nx,diffuseTransmissionColorPS:lx,decodePS:rx,emissivePS:cx,encodePS:hx,endPS:fx,envAtlasPS:dx,envProcPS:ux,falloffInvSquaredPS:mx,falloffLinearPS:px,flatNormalPS:_x,floatAsUintPS:gx,sceneTexturesPS:Sx,fogPS:Tx,fogMathPS:Ex,fresnelSchlickPS:xx,fullscreenQuadVS:vx,gammaPS:Cx,glossPS:Ax,quadVS:Rx,indirectCoreCS:yx,immediateLinePS:Px,immediateLineVS:Dx,iridescenceDiffractionPS:Lx,iridescencePS:Ix,iridescenceThicknessPS:wx,iorPS:Mx,lightDeclarationPS:bx,lightDiffuseLambertPS:Fx,lightDirPointPS:Ox,lightEvaluationPS:Nx,lightFunctionLightPS:Bx,lightFunctionShadowPS:Ux,lightingPS:kx,lightmapAddPS:Vx,lightmapPS:Gx,lightSpecularAnisoGGXPS:Hx,lightSpecularGGXPS:zx,lightSpecularBlinnPS:Wx,lightSheenPS:Xx,linearizeDepthPS:Yx,litForwardBackendPS:qx,litForwardDeclarationPS:jx,litForwardMainPS:$x,litForwardPostCodePS:Kx,litForwardPreCodePS:Zx,litMainPS:Qx,litMainVS:Jx,litOtherMainPS:ev,litShaderArgsPS:tv,litShaderCorePS:sv,litUserDeclarationPS:"",litUserDeclarationVS:"",litUserCodePS:"",litUserCodeVS:"",litUserMainStartPS:"",litUserMainStartVS:"",litUserMainEndPS:"",litUserMainEndVS:"",meshInstanceStorageVS:iv,metalnessPS:rv,metalnessModulatePS:ov,morphPS:nv,morphVS:lv,msdfPS:av,msdfVS:cv,normalVS:hv,normalCoreVS:fv,normalMapPS:dv,opacityPS:uv,opacityDitherPS:mv,outlineDeclarationPS:pv,outlineOutputPS:_v,outputPS:gv,outputAlphaPS:Sv,outputTex2DPS:Tv,sheenPS:Ev,sheenGlossPS:xv,parallaxPS:vv,pickPS:Cv,reflDirPS:Av,reflDirAnisoPS:Rv,reflectionCCPS:yv,reflectionCubePS:Pv,reflectionEnvHQPS:Dv,reflectionEnvPS:Lv,reflectionPlanarPS:Iv,reflectionSpherePS:wv,reflectionSheenPS:Mv,refractionCubePS:bv,refractionDynamicPS:Fv,reprojectPS:Ov,reprojectVS:Nv,reversibleTonemapPS:Bv,screenDepthPS:Uv,skinBatchVS:kv,skinVS:Vv,skyboxPS:Gv,skyboxVS:Hv,sortIndirectArgsCS:zv,specularPS:Wv,sphericalPS:Xv,specularityFactorPS:Yv,spotPS:qv,startNineSlicedPS:jv,startNineSlicedTiledPS:$v,stdDeclarationPS:Kv,stdFrontEndPS:Zv,TBNPS:Qv,thicknessPS:Jv,tonemappingPS:eC,tonemappingAcesPS:tC,tonemappingAces2PS:sC,tonemappingAgxPS:iC,tonemappingFilmicPS:rC,tonemappingHejlPS:aC,tonemappingLinearPS:oC,tonemappingNeutralPS:nC,tonemappingNonePS:lC,transformVS:cC,transformCoreVS:hC,transformInstancingVS:fC,transmissionPS:dC,twoSidedLightingPS:uC,uv0VS:mC,uv1VS:pC,uvSetAttributeVS:_C,uvSetVS:gC,uvSetVaryingVS:SC,uvTransformVS:TC,uvTransformUniformsPS:EC,viewDirPS:xC};var me=class{name;chunks;install;requires;constructor({chunks:e=null,install:t=null,requires:s=[]}){this.chunks=e,this.install=t,this.requires=s}};var Wh=class{_idToBundle=new Map;_assetToBundles=new Map;_urlsToBundles=new Map;_fileRequests=new Map;constructor(e){this._assets=e,this._assets.bundles=this,this._assets.on("add",this._onAssetAdd,this),this._assets.on("remove",this._onAssetRemove,this)}_onAssetAdd(e){if(e.type==="bundle"){this._idToBundle.set(e.id,e),this._assets.on(`load:start:${e.id}`,this._onBundleLoadStart,this),this._assets.on(`load:${e.id}`,this._onBundleLoad,this),this._assets.on(`error:${e.id}`,this._onBundleError,this);let t=e.data.assets;for(let s=0;s<t.length;s++)this._indexAssetInBundle(t[s],e)}else this._assetToBundles.has(e.id)&&this._indexAssetFileUrls(e)}_unbindAssetEvents(e){this._assets.off(`load:start:${e}`,this._onBundleLoadStart,this),this._assets.off(`load:${e}`,this._onBundleLoad,this),this._assets.off(`error:${e}`,this._onBundleError,this)}_indexAssetInBundle(e,t){let s=this._assetToBundles.get(e);s||(s=new Set,this._assetToBundles.set(e,s)),s.add(t);let i=this._assets.get(e);i&&this._indexAssetFileUrls(i)}_indexAssetFileUrls(e){let t=this._getAssetFileUrls(e);if(t)for(let s=0;s<t.length;s++){let i=this._assetToBundles.get(e.id);i&&this._urlsToBundles.set(t[s],i)}}_getAssetFileUrls(e){let t=e.getFileUrl();if(!t)return null;t=t.split("?")[0];let s=[t];if(e.type==="font"){let i=e.data.info.maps.length;for(let r=1;r<i;r++)s.push(t.replace(".png",`${r}.png`))}return s}_onAssetRemove(e){if(e.type==="bundle"){this._idToBundle.delete(e.id),this._unbindAssetEvents(e.id);let t=e.data.assets;for(let s=0;s<t.length;s++){let i=this._assetToBundles.get(t[s]);if(i&&(i.delete(e),i.size===0)){this._assetToBundles.delete(t[s]);for(let[r,a]of this._urlsToBundles)a===i&&this._urlsToBundles.delete(r)}}this._onBundleError(`Bundle ${e.id} was removed`)}else{if(!this._assetToBundles.get(e.id))return;this._assetToBundles.delete(e.id);let s=this._getAssetFileUrls(e);if(!s)return;for(let i=0;i<s.length;i++)this._urlsToBundles.delete(s[i])}}_onBundleLoadStart(e){e.resource.on("add",(t,s)=>{let i=this._fileRequests.get(t);if(i){for(let r=0;r<i.length;r++)i[r](null,s);this._fileRequests.delete(t)}})}_onBundleLoad(e){if(!e.resource){this._onBundleError(`Bundle ${e.id} failed to load`);return}if(this._fileRequests)for(let[t,s]of this._fileRequests){let i=this._urlsToBundles.get(t);if(!i||!i.has(e))continue;let r=decodeURIComponent(t),a,o;if(e.resource.has(r))o=e.resource.get(r);else if(e.resource.loaded)a=`Bundle ${e.id} does not contain URL ${t}`;else continue;for(let l=0;l<s.length;l++)s[l](a,a||o);this._fileRequests.delete(t)}}_onBundleError(e){for(let[t,s]of this._fileRequests)if(!this._findLoadedOrLoadingBundleForUrl(t)){for(let r=0;r<s.length;r++)s[r](e);this._fileRequests.delete(t)}}_findLoadedOrLoadingBundleForUrl(e){let t=this._urlsToBundles.get(e);if(!t)return null;let s=null;for(let i of t){if(i.loaded&&i.resource)return i;i.loading&&(s=i)}return s}listBundlesForAsset(e){let t=this._assetToBundles.get(e.id);return t?Array.from(t):null}list(){return Array.from(this._idToBundle.values())}hasUrl(e){return this._urlsToBundles.has(e)}urlIsLoadedOrLoading(e){return!!this._findLoadedOrLoadingBundleForUrl(e)}loadUrl(e,t){let s=this._findLoadedOrLoadingBundleForUrl(e);if(!s){t(`URL ${e} not found in any bundles`);return}if(s.loaded){let r=decodeURIComponent(e),a=s.resource;if(a.has(r)){t(null,a.get(r));return}else if(a.loaded){t(`Bundle ${s.id} does not contain URL ${e}`);return}}let i=this._fileRequests.get(e);i||(i=[],this._fileRequests.set(e,i)),i.push(t)}destroy(){this._assets.off("add",this._onAssetAdd,this),this._assets.off("remove",this._onAssetRemove,this);for(let e of this._idToBundle.keys())this._unbindAssetEvents(e);this._assets=null,this._idToBundle.clear(),this._idToBundle=null,this._assetToBundles.clear(),this._assetToBundles=null,this._urlsToBundles.clear(),this._urlsToBundles=null,this._fileRequests.clear(),this._fileRequests=null}};var Xh=class extends ne{_index=new Map;_loaded=!1;static EVENT_ADD="add";static EVENT_LOAD="load";addFile(e,t){this._index.has(e)||(this._index.set(e,t),this.fire("add",e,t))}has(e){return this._index.has(e)}get(e){return this._index.get(e)||null}destroy(){this._index.clear()}set loaded(e){!e||this._loaded||(this._loaded=!0,this.fire("load"))}get loaded(){return this._loaded}};var Yh=512,qh=class extends ne{reader=null;chunks=[];chunkIndex=0;chunkOffset=0;bytesAvailable=0;bytesToSkip=0;ended=!1;decoder=null;prefix="";headerRead=!1;fileName="";fileSize=0;fileType="";constructor(e,t=""){super(),this.prefix=t||"",this.reader=e.body.getReader(),this.reader.read().then(s=>{this.pump(s.done,s.value)}).catch(s=>{this.fire("error",s)})}pump(e,t){if(e)return this.fire("done"),null;if(!this.ended&&t.byteLength>0)for(this.chunks.push(t),this.bytesAvailable+=t.byteLength;this.readFile(););return this.reader.read().then(s=>{this.pump(s.done,s.value)}).catch(s=>{this.fire("error",s)})}readFile(){if(this.ended)return!1;if(this.bytesToSkip>0){let t=Math.min(this.bytesToSkip,this.bytesAvailable);if(this.skip(t),this.bytesToSkip-=t,this.bytesToSkip>0)return!1}if(!this.headerRead){if(this.bytesAvailable<Yh)return!1;let t=this.take(Yh);if(t[0]===0)return this.end(),!1;this.decoder??(this.decoder=new TextDecoder("windows-1252"));let s=this.decoder.decode(t);if(this.fileName=s.substring(0,100).replace(/\0/g,""),this.fileSize=parseInt(s.substring(124,136),8),this.fileType=s.substring(156,157),Number.isNaN(this.fileSize))return this.end(),!1;if(s.substring(257,263).indexOf("ustar")!==-1){let r=s.substring(345,500).replace(/\0/g,"");r.length>0&&(this.fileName=r.trim()+this.fileName.trim())}this.headerRead=!0}if(this.bytesAvailable<this.fileSize)return!1;if(this.fileType===""||this.fileType==="0"){let t=this.take(this.fileSize);this.fire("file",{name:this.prefix+this.fileName,size:this.fileSize,data:new DataView(t.buffer,t.byteOffset,t.byteLength)})}else this.skip(this.fileSize);this.headerRead=!1;let e=this.fileSize%Yh;return this.bytesToSkip=e===0?0:Yh-e,!0}take(e){let t=this.chunks[this.chunkIndex];if(e===0||!t)return new Uint8Array(0);if(this.chunkOffset+e<=t.byteLength){let r=t.subarray(this.chunkOffset,this.chunkOffset+e);return this.skip(e),r}let s=new Uint8Array(e),i=0;for(;i<e;){let r=this.chunks[this.chunkIndex],a=Math.min(e-i,r.byteLength-this.chunkOffset);s.set(r.subarray(this.chunkOffset,this.chunkOffset+a),i),i+=a,this.skip(a)}return s}skip(e){this.bytesAvailable-=e,this.chunkOffset+=e;let t=this.chunks;for(;this.chunkIndex<t.length&&this.chunkOffset>=t[this.chunkIndex].byteLength;)this.chunkOffset-=t[this.chunkIndex].byteLength,this.chunkIndex++;this.chunkIndex>0&&this.chunkIndex*2>=t.length&&(t.splice(0,this.chunkIndex),this.chunkIndex=0)}end(){this.ended=!0,this.chunks.length=0,this.chunkIndex=0,this.chunkOffset=0,this.bytesAvailable=0}};var jh=class{handlerType="";_app;_maxRetries=0;_parsers=[];constructor(e,t){this._app=e,this.handlerType=t}get app(){return this._app}set maxRetries(e){this._maxRetries=e}get maxRetries(){return this._maxRetries}addParser(e,t){!e||typeof e.canParse!="function"||(e.handler=this,this._parsers.push(e))}removeParser(e){let t=this._parsers.indexOf(e);t!==-1&&(this._parsers.splice(t,1),e.handler=null)}get parsers(){return this._parsers.slice()}fetch(e,t,s,i){if(typeof e=="string"&&(e={load:e,original:e}),t===xr.ResponseType.ARRAY_BUFFER){Rt.fetchArrayBuffer(e.load,s,i,this.maxRetries);return}Mt.get(e.load,{responseType:t,retry:this.maxRetries>0,maxRetries:this.maxRetries},s)}_makeContext(e,t){let s=e&&typeof e=="object"?e.original:e,i=s?s.split("?")[0]:"";return{url:s??null,ext:s?oe.getExtension(i).toLowerCase().replace(".",""):"",basename:s?oe.getBasename(i).toLowerCase():"",asset:t,app:this._app}}_selectParser(e){for(let t=this._parsers.length-1;t>=0;t--)if(this._parsers[t].canParse(e))return this._parsers[t];return null}load(e,t,s){if(this._parsers.length===0)return;typeof e=="string"&&(e={load:e,original:e});let i=this._makeContext(e,s),r=this._selectParser(i);if(!r){t(`No parser found for resource: ${i.url}`);return}r.load(e,t,s)}open(e,t,s){if(this._parsers.length===0)return t;let i=this._selectParser(this._makeContext(e,s));return i?.open?i.open(e,t,s):t}patch(e,t){}};var xD=5e3,$h=class extends jh{constructor(e){super(e,"bundle"),this._assets=e.assets}_fetchRetries(e,t){return new Promise((s,i)=>{let r=0,a=()=>{fetch(e,t).then(s).catch(o=>{if(r<this.maxRetries){r++;let l=R.clamp(Math.pow(2,r)*xr.retryDelay,0,xD);setTimeout(a,l)}else i(o)})};a()})}load(e,t){typeof e=="string"&&(e={load:e,original:e}),this._fetchRetries(e.load,{mode:"cors",credentials:Yp()}).then(s=>{if(!s.ok)throw new Error(`Error loading bundle: ${s.status} ${s.statusText}`);let i=new Xh;t(null,i);let r=new qh(s,this._assets.prefix);r.on("file",a=>{i.addFile(a.name,a.data)}),r.on("done",()=>{i.loaded=!0}),r.on("error",a=>{t(a)})}).catch(s=>{t(s)})}open(e,t){return t}};function vD(n){let e=n;e.bundles=new Wh(e.assets),e.loader.addHandler("bundle",new $h(e))}var CC=new me({install:vD});var Kh=class{_validate(e){if(!e.header)throw new Error('I18n#addData: Missing "header" field');if(!e.header.version)throw new Error('I18n#addData: Missing "header.version" field');if(e.header.version!==1)throw new Error('I18n#addData: Invalid "header.version" field');if(e.data){if(!Array.isArray(e.data))throw new Error('I18n#addData: "data" field must be an array')}else throw new Error('I18n#addData: Missing "data" field');for(let t=0,s=e.data.length;t<s;t++){let i=e.data[t];if(!i.info)throw new Error(`I18n#addData: missing "data[${t}].info" field`);if(!i.info.locale)throw new Error(`I18n#addData: missing "data[${t}].info.locale" field`);if(typeof i.info.locale!="string")throw new Error(`I18n#addData: "data[${t}].info.locale" must be a string`);if(!i.messages)throw new Error(`I18n#addData: missing "data[${t}].messages" field`)}}parse(e){return e.data}};var Zh=class n extends ne{static EVENT_CHANGE=Mg;constructor(e){super(),this.locale=Xa,this._translations={},this._availableLangs={},this._app=e,this._assets=[],this._parser=new Kh}set assets(e){let t={};for(let i=0,r=e.length;i<r;i++){let a=e[i]instanceof Rt?e[i].id:e[i];t[a]=!0}let s=this._assets.length;for(;s--;){let i=this._assets[s];if(!t[i]){this._app.assets.off(`add:${i}`,this._onAssetAdd,this);let r=this._app.assets.get(i);r&&this._onAssetRemove(r),this._assets.splice(s,1)}}for(let i in t){let r=parseInt(i,10);if(this._assets.indexOf(r)!==-1)continue;this._assets.push(r);let a=this._app.assets.get(r);a?this._onAssetAdd(a):this._app.assets.once(`add:${r}`,this._onAssetAdd,this)}}get assets(){return this._assets}set locale(e){if(this._locale===e)return;let t=Bs(e);if(t==="in"&&(t="id",e=bg(e,t),this._locale===e))return;let s=this._locale;this._locale=e,this._lang=t,this._pluralFn=Oh(this._lang),this.fire(n.EVENT_CHANGE,e,s)}get locale(){return this._locale}static findAvailableLocale(e,t){return Fh(e,t)}findAvailableLocale(e){if(this._translations[e])return e;let t=Bs(e);return this._findFallbackLocale(e,t)}getText(e,t){let s=e,i;t||(t=this._locale,i=this._lang);let r=this._translations[t];return r||(i||(i=Bs(t)),t=this._findFallbackLocale(t,i),r=this._translations[t]),r&&r.hasOwnProperty(e)&&(s=r[e],Array.isArray(s)&&(s=s[0]),s==null&&(s=e)),s}getPluralText(e,t,s){let i=e,r,a;s?(r=Bs(s),a=Oh(r)):(s=this._locale,r=this._lang,a=this._pluralFn);let o=this._translations[s];if(o||(s=this._findFallbackLocale(s,r),r=Bs(s),a=Oh(r),o=this._translations[s]),o&&o[e]&&a){let l=a(t);i=o[e][l],i==null&&(i=e)}return i}addData(e){let t;try{t=this._parser.parse(e)}catch(s){console.error(`I18n.addData: failed to parse localization data: ${s?.message??s}`,s);return}for(let s=0,i=t.length;s<i;s++){let r=t[s],a=r.info.locale,o=r.messages;if(!this._translations[a]){this._translations[a]={};let l=Bs(a);this._availableLangs[l]||(this._availableLangs[l]=a)}Object.assign(this._translations[a],o),this.fire("data:add",a,o)}}removeData(e){let t;try{t=this._parser.parse(e)}catch(s){console.error(`I18n.removeData: failed to parse localization data: ${s?.message??s}`,s);return}for(let s=0,i=t.length;s<i;s++){let r=t[s],a=r.info.locale,o=this._translations[a];if(!o)continue;let l=r.messages;for(let c in l)delete o[c];Object.keys(o).length===0&&(delete this._translations[a],delete this._availableLangs[Bs(a)]),this.fire("data:remove",a,l)}}destroy(){this._translations=null,this._availableLangs=null,this._assets=null,this._parser=null,this.off()}_findFallbackLocale(e,t){let s=Ya[e];return s&&this._translations[s]||(s=Ya[t],s&&this._translations[s])||(s=this._availableLangs[t],s&&this._translations[s])?s:Xa}_onAssetAdd(e){e.on("load",this._onAssetLoad,this),e.on("change",this._onAssetChange,this),e.on("remove",this._onAssetRemove,this),e.on("unload",this._onAssetUnload,this),e.resource&&this._onAssetLoad(e)}_onAssetLoad(e){this.addData(e.resource)}_onAssetChange(e){e.resource&&this.addData(e.resource)}_onAssetRemove(e){e.off("load",this._onAssetLoad,this),e.off("change",this._onAssetChange,this),e.off("remove",this._onAssetRemove,this),e.off("unload",this._onAssetUnload,this),e.resource&&this.removeData(e.resource),this._app.assets.once(`add:${e.id}`,this._onAssetAdd,this)}_onAssetUnload(e){e.resource&&this.removeData(e.resource)}};function CD(n){let e=n;e.i18n=new Zh(e)}var AC=new me({install:CD});var RC=`
highp float fractSinRand(const in vec2 uv) {
	const float PI = 3.141592653589793;
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot(uv.xy, vec2(a, b)), sn = mod(dt, PI);
	return fract(sin(sn) * c);
}
struct VogelDiskData {
	float invNumSamples;
	float initialAngle;
	float currentPointId;
};
void prepareDiskConstants(out VogelDiskData data, int sampleCount, float randomSeed) {
	const float pi2 = 6.28318530718;
	data.invNumSamples = 1.0 / float(sampleCount);
	data.initialAngle = randomSeed * pi2;
	data.currentPointId = 0.0;
}
vec2 generateDiskSample(inout VogelDiskData data) {
	const float GOLDEN_ANGLE = 2.399963;
	float r = sqrt((data.currentPointId + 0.5) * data.invNumSamples);
	float theta = data.currentPointId * GOLDEN_ANGLE + data.initialAngle;
	vec2 offset = vec2(cos(theta), sin(theta)) * pow(r, 1.33);
	data.currentPointId += 1.0;
	return offset;
}
void PCSSFindBlocker(TEXTURE_ACCEPT(shadowMap), out float avgBlockerDepth, out int numBlockers,
	vec2 shadowCoords, float z, int shadowBlockerSamples, float searchWidthUv, float randomSeed) {
	VogelDiskData diskData;
	prepareDiskConstants(diskData, shadowBlockerSamples, randomSeed);
	float blockerSum = 0.0;
	numBlockers = 0;
	for( int i = 0; i < shadowBlockerSamples; ++i ) {
		vec2 diskUV = generateDiskSample(diskData);
		vec2 sampleUV = shadowCoords + diskUV * searchWidthUv;
		float shadowMapDepth = texture2DLod(shadowMap, sampleUV, 0.0).r;
		if ( shadowMapDepth < z ) {
			blockerSum += shadowMapDepth;
			numBlockers++;
		}
	}
	avgBlockerDepth = blockerSum / float(numBlockers);
}
float PCSSFilter(TEXTURE_ACCEPT(shadowMap), vec2 uv, float receiverDepth, int shadowSamples, float filterRadius, float randomSeed) {
	VogelDiskData diskData;
	prepareDiskConstants(diskData, shadowSamples, randomSeed);
	float sum = 0.0;
	for (int i = 0; i < shadowSamples; i++) {
		vec2 offsetUV = generateDiskSample(diskData) * filterRadius;
		float depth = texture2DLod(shadowMap, uv + offsetUV, 0.0).r;
		sum += step(receiverDepth, depth);
	}
	return sum / float(shadowSamples);
}
float PCSSDirectional(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoords, vec4 cameraParams, vec4 softShadowParams) {
	float receiverDepth = shadowCoords.z;
	float receiverDepthClamped = min(receiverDepth, 0.9999);
	float randomSeed = fractSinRand(gl_FragCoord.xy);
	int shadowSamples = int(softShadowParams.x);
	int shadowBlockerSamples = int(softShadowParams.y);
	float penumbraSize = softShadowParams.z;
	float penumbraFalloff = softShadowParams.w;
	float orthoRadius = cameraParams.x;
	float depthRange = cameraParams.y - cameraParams.z;
	float worldPerUv = 2.0 * orthoRadius;
	float filterRadius;
	if (shadowBlockerSamples > 0) {
		float searchWidthUv = (penumbraSize * depthRange) / worldPerUv;
		float avgBlockerDepth = 0.0;
		int numBlockers = 0;
		PCSSFindBlocker(TEXTURE_PASS(shadowMap), avgBlockerDepth, numBlockers, shadowCoords.xy, receiverDepthClamped, shadowBlockerSamples, searchWidthUv, randomSeed);
		if (numBlockers < 1)
			return 1.0f;
		float worldDist = max((receiverDepth - avgBlockerDepth) * depthRange, 0.0);
		float t = clamp(worldDist / depthRange, 0.0, 1.0);
		float shape = 1.0 - pow(1.0 - t, penumbraFalloff);
		float penumbraWorld = shape * penumbraSize * depthRange;
		filterRadius = penumbraWorld / worldPerUv;
	} else {
		filterRadius = penumbraSize / worldPerUv;
	}
	return PCSSFilter(TEXTURE_PASS(shadowMap), shadowCoords.xy, receiverDepthClamped, shadowSamples, filterRadius, randomSeed);
}
float getShadowPCSS(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, vec4 cameraParams, vec4 softShadowParams, vec3 lightDir) {
	return PCSSDirectional(TEXTURE_PASS(shadowMap), shadowCoord, cameraParams, softShadowParams);
}
`;var yC={language:L,chunks:{shadowSoftPS:RC}};var PC="";var DC={language:b,chunks:{shadowSoftPS:PC}};var Qh=class extends et{perView=!1;constructor(e,t,s,i,r){super(e),this.shadowRenderer=t,this.light=s,this.camera=i,this.cascadeMask=r,this.allCascadesRendering=r===(1<<s.numShadowFaces)-1}frameUpdate(){super.frameUpdate(),this.enabled&&this.executeEnabled&&this.shadowRenderer.renderer.culler.requestDirectionalShadowCull(this.light,this.camera,this.cascadeMask)}execute(){let{light:e,cascadeMask:t,allCascadesRendering:s}=this;this.renderCascades();let i=e.shadowUpdateOverrides;if(i)for(let r=0;r<e.numShadowFaces;r++)t&1<<r&&i[r]===ht&&(i[r]=Ze);s&&(e._shadowCascadesInvalidated=!1)}precompile(){this.device.startPrecompilePass(this.renderTarget),this.renderCascades(),this.device.endPrecompilePass(),this.shadowRenderer.renderVsm(this.light,this.camera,this.cascadeMask,!0)}renderCascades(){let{light:e,camera:t,shadowRenderer:s,allCascadesRendering:i,cascadeMask:r}=this;t&&e._shadowCascadeDistances.set(e.getRenderData(t,0).shadowCascadeDistances);for(let a=0;a<e.numShadowFaces;a++)r&1<<a&&s.renderFace(e,t,a,!i)}after(){this.executeEnabled&&this.shadowRenderer.renderVsm(this.light,this.camera,this.cascadeMask)}};var ym=new Ne,LC=[new Ne,new Ne,new Ne,new Ne],IC=[!1,!1,!1,!1],wC=[0,0,0,0],fi=new S,MC=new M,AD=new S,RD=new S,yD=new S,fn=new S,bC=new S,FC=2;function Jh(n,e){return Math.abs(n.x)*e.x+Math.abs(n.y)*e.y+Math.abs(n.z)*e.z}var xe=[new S,new S,new S,new S,new S,new S,new S,new S],Pm={min:0,max:0};function PD(n,e,t){xe[0].x=xe[1].x=xe[2].x=xe[3].x=e.x,xe[1].y=xe[3].y=xe[7].y=xe[5].y=e.y,xe[2].z=xe[3].z=xe[6].z=xe[7].z=e.z,xe[4].x=xe[5].x=xe[6].x=xe[7].x=t.x,xe[0].y=xe[2].y=xe[4].y=xe[6].y=t.y,xe[0].z=xe[1].z=xe[4].z=xe[5].z=t.z;let s=9999999999,i=-9999999999;for(let r=0;r<8;++r){n.transformPoint(xe[r],xe[r]);let a=xe[r].z;a<s&&(s=a),a>i&&(i=a)}return Pm.min=s,Pm.max=i,Pm}var ef=class{renderer;shadowRenderer;device;constructor(e,t){this.renderer=e,this.shadowRenderer=t,this.device=e.device}prepareShadowMap(e,t=null){if(e.visibleThisFrame=!0,e._shadowMap||(e._shadowMap=Ms.create(this.device,e)),e._shadowBounds)this.shadowRenderer.prepareFace(e,null,0);else if(t)for(let s=0;s<e.numCascades;s++)this.shadowRenderer.prepareFace(e,t,s)}cullBounds(e,t){let s=e._shadowBounds,i=e.getRenderData(null,0),r=i.shadowCamera,a=r._node;a.setRotation(e._node.getRotation()),a.rotateLocal(-90,0,0);let o=AD.copy(a.right),l=RD.copy(a.up),c=yD.copy(a.forward),{center:h,halfExtents:f}=s,d=Math.max(Jh(o,f),Jh(l,f),1e-4),u=Jh(c,f),m=h.dot(o),p=h.dot(l),_=h.dot(c),g=e._shadowResolution,E=(e._isVsm?Math.max(FC,(e._vsmBlurSize>>1)+1):FC)/g,x=1-2*E;i.shadowViewport.set(E,E,x,x),i.shadowScissor.set(E,E,x,x);let v=g*x;d*=v/(v-1);let C=2*d/v;m=Math.round(m/C)*C,p=Math.round(p/C)*C,fn.copy(o).mulScalar(m),fn.add(bC.copy(l).mulScalar(p)),fn.add(bC.copy(c).mulScalar(_)),a.setPosition(fn),a.translateLocal(0,0,1e6),r.nearClip=.01,r.farClip=2e6,r.orthoHeight=d,r.aspectRatio=1,r.updateFrustum();let A=i.visibleCasters;this.shadowRenderer.cullShadowCasters(t,e,A,r);let y=_+u,P=_-u,B=0,U=A.length;for(let K=0;K<U;K++){let O=A[K];if(O.shadowCascadeMask&1){let j=O.aabb,ve=j.center.dot(c)-Jh(c,j.halfExtents);ve<=y&&(A[B++]=O,P=Math.min(P,ve))}}A.length=B,a.setPosition(fn),a.translateLocal(0,0,_-P+.1),r.farClip=y-P+.2,i.projectionCompensation=d/x}cull(e,t,s,i=null,r=this.getCascadeMask(e)){var a;let o=s._nearClip,l=(a=e.getRenderData(s,0)).shadowCascadeDistances??(a.shadowCascadeDistances=new Float32Array(4));this.generateSplitDistances(e,o,Math.min(s._farClip,e.shadowDistance),l);for(let h=0;h<e.numCascades;h++){if(!(r&1<<h))continue;let f=e.getRenderData(s,h),d=f.shadowCamera;f.shadowViewport.copy(e.cascades[h]),f.shadowScissor.copy(e.cascades[h]);let u=d._node,m=e._node;u.setPosition(m.getPosition()),u.setRotation(m.getRotation()),u.rotateLocal(-90,0,0);let p=h===0?o:l[h-1],_=l[h],g=s.getFrustumCorners(p,_);fi.set(0,0,0);let T=s.node.getWorldTransform();for(let Oe=0;Oe<8;Oe++)T.transformPoint(g[Oe],g[Oe]),fi.add(g[Oe]);fi.mulScalar(1/8);let E=0;for(let Oe=0;Oe<8;Oe++){let Ge=g[Oe].sub(fi).length();Ge>E&&(E=Ge)}let x=u.right,v=u.up,C=u.forward,A=.25*e._shadowResolution/E,y=Math.ceil(fi.dot(v)*A)/A,P=Math.ceil(fi.dot(x)*A)/A,B=v.mulScalar(y),U=x.mulScalar(P),K=fi.dot(C),O=C.mulScalar(K);fi.add2(B,U).add(O),u.setPosition(fi),u.translateLocal(0,0,1e6),d.nearClip=.01,d.farClip=2e6,d.orthoHeight=E,d.updateFrustum(),this.shadowRenderer.cullShadowCasters(t,e,f.visibleCasters,d,i);let j=1<<h,ve=f.visibleCasters,le=ve.length,ae=0,ut=LC[h];for(let Oe=0;Oe<le;Oe++){let Ge=ve[Oe];Ge.shadowCascadeMask&j&&(ve[ae++]=Ge,ae===1?ut.copy(Ge.aabb):ut.add(Ge.aabb))}le!==ae&&(ve.length=ae),IC[h]=ae>0,wC[h]=E,e._isPcss&&(f.shadowCasterAabbValid=ae>0,f.shadowCasterAabbValid&&(f.shadowCasterAabb??(f.shadowCasterAabb=new Ne),f.shadowCasterAabb.copy(ut)))}let c=!1;if(e._isPcss)for(let h=0;h<e.numCascades;h++){let f=e.getRenderData(s,h);f.shadowCasterAabbValid&&(c?ym.add(f.shadowCasterAabb):(ym.copy(f.shadowCasterAabb),c=!0))}for(let h=0;h<e.numCascades;h++){if(!(r&1<<h))continue;let f;if(c)f=ym;else if(IC[h])f=LC[h];else continue;let d=e.getRenderData(s,h),u=d.shadowCamera,m=u._node;MC.copy(m.getWorldTransform()).invert();let p=PD(MC,f.getMin(),f.getMax());m.translateLocal(0,0,p.max+.1),u.farClip=p.max-p.min+.2,d.projectionCompensation=wC[h]}}generateSplitDistances(e,t,s,i){i.fill(s);for(let r=1;r<e.numCascades;r++){let a=r/e.numCascades,o=t+(s-t)*a,l=t*(s/t)**a,c=R.lerp(o,l,e.cascadeDistribution);i[r-1]=c}}getCascadeMask(e){let t=e.shadowCascadeCount;if(e._shadowCascadesInvalidated)return(1<<t)-1;let s=0;for(let i=0;i<t;i++)e.shadowUpdateOverrides?.[i]!==Ze&&(s|=1<<i);return s}getLightRenderPass(e,t){let s=null;if(this.shadowRenderer.needsShadowRendering(e)){let i=this.getCascadeMask(e);if(!i)return null;let r=e.numShadowFaces,a;for(let o=0;o<r;o++)a=this.shadowRenderer.prepareFace(e,t,o);s=new Qh(this.device,this.shadowRenderer,e,t,i),this.shadowRenderer.setupRenderPass(s,a,s.allCascadesRendering)}return s}};var OC=`
int getShadowCascadeIndex(vec4 shadowCascadeDistances, int shadowCascadeCount) {
	float depth = dViewDepth;
	vec4 comparisons = step(shadowCascadeDistances, vec4(depth));
	int cascadeIndex = int(dot(comparisons, vec4(1.0)));
	return min(cascadeIndex, shadowCascadeCount - 1);
}
int ditherShadowCascadeIndex(int cascadeIndex, vec4 shadowCascadeDistances, int shadowCascadeCount, float blendFactor) {
 
	if (cascadeIndex < shadowCascadeCount - 1) {
		float currentRangeEnd = shadowCascadeDistances[cascadeIndex];
		float transitionStart = blendFactor * currentRangeEnd;
		float depth = dViewDepth;
		if (depth > transitionStart) {
			float transitionFactor = smoothstep(transitionStart, currentRangeEnd, depth);
			float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
			if (dither < transitionFactor) {
				cascadeIndex += 1;
			}
		}
	}
	return cascadeIndex;
}
`;var NC={language:L,chunks:{shadowCascadesPS:OC}};var BC="";var UC={language:b,chunks:{shadowCascadesPS:BC}};var tf=class{constructor(){this.cache=new Map}destroy(){this.clear(),this.cache=null}clear(){this.cache.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.cache.clear()}getKey(e){let t=e._type===ie,s=e._shadowType,i=e._shadowResolution;return`${t}-${s}-${i}`}get(e,t){let s=this.getKey(t),i=this.cache.get(s);if(i&&i.length)return i.pop();let r=Ms.create(e,t);return r.cached=!0,r}add(e,t){let s=this.getKey(e),i=this.cache.get(s);i?i.push(t):this.cache.set(s,[t])}};var Dm=new Set,DD=new zi,Us=[],sf=[],kC=new M,VC=new M,Mr=new Float32Array(2),Lm=new F(1,1,0,0),GC=new M;function LD(n,e){return Math.exp(-(n*n)/(2*e*e))}function ID(n){let e=(n-1)/6,t=(n-1)*.5,s=new Array(n),i=0;for(let r=0;r<n;++r)s[r]=LD(r-t,e),i+=s[r];for(let r=0;r<n;++r)s[r]/=i;return s}var rf=class{shadowPassCache=[];_casterLists=[];_vsmBlurPasses=new Map;constructor(e,t,s){this.device=e.device,this.renderer=e,this.lightTextureAtlas=t,this.shadowMapCache=s;let i=this.device.scope;this.sourceId=i.resolve("source"),this.pixelOffsetId=i.resolve("pixelOffset"),this.weightId=i.resolve("weight[0]"),this.blurVsmShader=[{},{}],this.blurVsmWeights={},this.shadowMapLightRadiusId=i.resolve("light_radius"),this.shadowMapLightRadiusId.setValue(0),this.viewUniformFormat=null,this.blendStateWrite=new se,this.blendStateNoWrite=new se,this.blendStateNoWrite.setColorWrite(!1,!1,!1,!1)}_cullShadowCastersInternal(e,t,s){let i=this.renderer.culler.processingMeshInstances,r=e.length;for(let a=0;a<r;a++){let o=e[a];o.castShadows&&o.visible&&(!o.cull||o._isVisible(s))&&(o.visibleThisFrame=!0,t.push(o),(o.skinInstance||o.morphInstance)&&i.add(o))}}cullShadowCasters(e,t,s,i,r){this.renderer.scene?.fire(No,null),s.length=0;let a=this._collectCasterLists(e,t,r);for(let o=0;o<a.length;o++)this._cullShadowCastersInternal(a[o],s,i);this.renderer.meshInstanceSorter.sortMaterialMesh(s),this.renderer.scene?.fire(Bo,null)}_collectCasterLists(e,t,s){let i=this._casterLists;if(i.length=0,s)i.push(s);else{let r=e.layerList,a=r.length;for(let o=0;o<a;o++){let l=r[o];l._lightsSet.has(t)&&(Dm.has(l)||(Dm.add(l),i.push(l.shadowCasters)))}Dm.clear()}return i}cullShadowCastersOmni(e,t,s){this.renderer.scene?.fire(No,null);for(let p=0;p<6;p++){let _=t.getRenderData(null,p),g=_.visibleCasters;g.length=0,Us[p]=g,sf[p]=_.shadowCamera}let i=t._node.getPosition(),r=i.x,a=i.y,o=i.z,l=sf[0],c=l.nearClip,h=l.farClip,f=Math.tan(l.fov*.5*R.DEG_TO_RAD),d=h*f,u=this._collectCasterLists(e,t,s);for(let p=0;p<u.length;p++){let _=u[p],g=_.length;for(let T=0;T<g;T++){let E=_[T];if(!E.castShadows||!E.visible)continue;if(!E.cull||E.isVisibleFunc){for(let En=0;En<6;En++)(!E.cull||E._isVisible(sf[En]))&&(E.visibleThisFrame=!0,Us[En].push(E));continue}let x=E.aabb.center,v=E._aabb.halfExtents,C=v.x,A=v.y,y=v.z,P=x.x-r,B=x.y-a,U=x.z-o;if(P>d+C||P<-d-C||B>d+A||B<-d-A||U>d+y||U<-d-y)continue;let K=f*P,O=f*B,j=f*U,ve=-(f*C+A),le=-(f*C+y),ae=-(f*A+C),ut=-(f*A+y),Oe=-(f*y+C),Ge=-(f*y+A),Ji=!1;P+C>c&&P-C<h&&K-B>ve&&K+B>ve&&K-U>le&&K+U>le&&(Us[0].push(E),Ji=!0),-P+C>c&&-P-C<h&&-K-B>ve&&-K+B>ve&&-K-U>le&&-K+U>le&&(Us[1].push(E),Ji=!0),B+A>c&&B-A<h&&O-P>ae&&O+P>ae&&O-U>ut&&O+U>ut&&(Us[2].push(E),Ji=!0),-B+A>c&&-B-A<h&&-O-P>ae&&-O+P>ae&&-O-U>ut&&-O+U>ut&&(Us[3].push(E),Ji=!0),U+y>c&&U-y<h&&j-P>Oe&&j+P>Oe&&j-B>Ge&&j+B>Ge&&(Us[4].push(E),Ji=!0),-U+y>c&&-U-y<h&&-j-P>Oe&&-j+P>Oe&&-j-B>Ge&&-j+B>Ge&&(Us[5].push(E),Ji=!0),Ji&&(E.visibleThisFrame=!0)}}let m=this.renderer.meshInstanceSorter;for(let p=0;p<6;p++)m.sortMaterialMesh(Us[p]),Us[p]=null,sf[p]=null;this.renderer.scene?.fire(Bo,null)}setupRenderState(e,t){let i=this.renderer.scene.clusteredLightingEnabled?t._isPcf:t._isPcf&&t._type!==ie;e.setBlendState(i?this.blendStateNoWrite:this.blendStateWrite),e.setDepthState(t.shadowDepthState),e.setStencilState(null,null)}dispatchUniforms(e,t,s,i){let r=t._node;e._type!==H&&(this.renderer.dispatchViewPos(r.getPosition()),this.shadowMapLightRadiusId.setValue(e.attenuationEnd)),kC.setTRS(r.getPosition(),r.getRotation(),S.ONE).invert(),VC.mul2(t.projectionMatrix,kC);let a=s.shadowViewport;t.rect=a,t.scissorRect=s.shadowScissor,GC.setViewport(a.x,a.y,a.z,a.w),s.shadowMatrix.mul2(GC,VC),e._type===H&&e._shadowMatrixPalette.set(s.shadowMatrix.data,i*16)}getShadowPass(e){let t=e._type,s=e._shadowType,i=this.shadowPassCache[t]?.[s];if(!i){let r=`ShadowPass_${t}_${s}`;i=Xe.get(this.device).allocate(r,{isShadow:!0,lightType:t,shadowType:s}),this.shadowPassCache[t]||(this.shadowPassCache[t]=[]),this.shadowPassCache[t][s]=i}return i.index}submitCasters(e,t,s){let i=this.device,r=this.renderer,a=r.scene,o=this.getShadowPass(t),l=s.shaderParams,c=s.renderTarget.flipY?-1:1,h=null,f=null;r.normalMatrixId.setValue(ss.IDENTITY.data);let d=e.length;for(let u=0;u<d;u++){let m=e[u],p=m.mesh,_=m.instancingData;if(_&&_.count<=0&&!m.getDrawCommands(s))continue;m.ensureMaterial(i);let g=m.material;r.setSkinning(i,m),g!==h?(h=g,g.prepareForRender(i,a),g.setParameters(i),r.setupMaterialBindGroup(g),r.alphaTestId.setValue(g.alphaTest)):r.restoreMaterialOverrides(f,g),r.setupCullModeAndFrontFace(!0,c,m),r.needsMaterialOverrideBindGroup(m,g)&&r.setupMaterialOverrideBindGroup(m),m.setParameters(i),f=m;let T=m.getShaderInstance(o,DD,a,l,this.viewUniformFormat),E=T.shader;if(E.failed){m._scopeParameters.length>0&&m.restoreReplacedParameters(g);continue}i.setShader(E),r.setupViewBindGroup(E),r.setVertexBuffers(i,p),r.setMorphing(i,m.morphInstance),_&&i.setVertexBuffer(_.vertexBuffer),r.setMeshInstanceMatrices(m);let x=E.usesMeshInstanceStorage?r.updateStorageSlot(m,E):0;r.setupMeshUniformBuffers(T);let v=m.renderStyle,C=m.getDrawCommands(s);i.draw(p.primitive[v],p.indexBuffer[v],_?.count,C,!0,!0,x),m._scopeParameters.length>0&&m.restoreReplacedParameters(g),r._shadowDrawCalls++,_&&r._instancedDrawCalls++}}needsShadowRendering(e){return hg(e)}getLightRenderData(e,t,s){return e.getRenderData(e._type===H?t:null,s)}setupRenderPass(e,t,s){let i=t.renderTarget;e.init(i),e.setClearDepth(s?1:void 0),i.depthBuffer?e.setStoreDepth(!0):(e.setClearColor(s?t.clearColor:void 0),e.setStoreDepth(!1))}prepareFace(e,t,s){let i=e._type,a=this.getLightRenderData(e,t,s).shadowCamera,o=i===H?0:s;return a.renderTarget=e._shadowMap.renderTargets[o],a}renderFace(e,t,s,i){let r=this.device,a=N(),o=this.getLightRenderData(e,t,s),l=o.shadowCamera;this.dispatchUniforms(e,l,o,s);let c=l.renderTarget,h=this.renderer;h.setCameraUniforms(l,c),h.setupViewUniformBuffers(this.viewUniformFormat,null),h.setupViewport(l,c),i&&h.clear(l),this.setupRenderState(r,e),this.submitCasters(o.visibleCasters,e,l),h._shadowMapTime+=N()-a}renderVsm(e,t,s=(1<<e.numShadowFaces)-1,i=!1){e._isVsm&&e._vsmBlurSize>1&&(!this.renderer.scene.clusteredLightingEnabled||e._type===H)&&this.applyVsmBlur(e,t,s,i)}getVsmBlurShader(e,t){let s=this.blurVsmShader,i=s[e][t];if(!i){this.blurVsmWeights[t]=ID(t);let r=new Map;r.set("{SAMPLES}",t),e===1&&r.set("GAUSS",""),i=W.createShader(this.device,{uniqueName:`blurVsm${e}${t}`,attributes:{vertex_position:k},vertexChunk:"fullscreenQuadVS",fragmentChunk:"blurVSMPS",fragmentDefines:r}),s[e][t]=i}return i}destroy(){this._vsmBlurPasses.forEach(e=>e.destroy()),this._vsmBlurPasses.clear()}_renderVsmBlur(e,t,s){let i=this._vsmBlurPasses.get(e);i||(i=new _e(this.device),i.name="VSMShadowBlur",i.shader=e,i.viewport=new F,i.scissor=Lm,this._vsmBlurPasses.set(e,i)),i.init(t),i.viewport.set(0,0,t.width,t.height),s?i.precompile():i.render()}applyVsmBlur(e,t,s,i=!1){let r=this.device;r.setBlendState(se.NOBLEND);let l=e.getRenderData(e._type===H?t:null,0).shadowCamera.renderTarget,c=this.shadowMapCache.get(r,e),h=c.renderTargets[0],f=e.vsmBlurMode,d=e._vsmBlurSize,u=this.getVsmBlurShader(f,d),m=e._shadowResolution;if(Lm.set(1,1,m-2,m-2),this.sourceId.setValue(l.colorBuffer),Mr[0]=1/e._shadowResolution,Mr[1]=0,this.pixelOffsetId.setValue(Mr),f===mc&&this.weightId.setValue(this.blurVsmWeights[d]),this._renderVsmBlur(u,h,i),this.sourceId.setValue(h.colorBuffer),Mr[1]=Mr[0],Mr[0]=0,this.pixelOffsetId.setValue(Mr),e._type===H&&s!==(1<<e.shadowCascadeCount)-1)for(let p=0;p<e.shadowCascadeCount;p++){if(!(s&1<<p))continue;let _=e.cascades[p],g=Math.max(1,_.x*m),T=Math.max(1,_.y*m),E=Math.min(m-1,(_.x+_.z)*m),x=Math.min(m-1,(_.y+_.w)*m);Lm.set(g,T,E-g,x-T),this._renderVsmBlur(u,l,i)}else this._renderVsmBlur(u,l,i);this.shadowMapCache.add(e,c)}initViewUniformFormat(){this.viewUniformFormat||(this.viewUniformFormat=new Cs(this.device,[new G("matrix_viewProjection",Be),new G("camera_params",Re),new G("blueNoiseJitter",Re),new G("view_position",Q),new G("light_radius",w),new G("textureBias",w)],{pack:!0}))}frameUpdate(){this.initViewUniformFormat()}};var HC=`
varying vec2 vUv0;
uniform sampler2D source;
uniform vec2 pixelOffset;
#ifdef GAUSS
	uniform float weight[{SAMPLES}];
#endif
void main(void) {
	vec3 moments = vec3(0.0);
	vec2 uv = vUv0 - pixelOffset * (float({SAMPLES}) * 0.5);
	for (int i = 0; i < {SAMPLES}; i++) {
		vec4 c = texture2D(source, uv + pixelOffset * float(i));
		#ifdef GAUSS
			moments += c.xyz * weight[i];
		#else
			moments += c.xyz;
		#endif
	}
	#ifndef GAUSS
		moments *= 1.0 / float({SAMPLES});
	#endif
	gl_FragColor = vec4(moments.x, moments.y, moments.z, 1.0);
}
`;var zC=`
#if LIGHT_TYPE != DIRECTIONAL
	uniform vec3 view_position;
	uniform float light_radius;
#endif
#if SHADOW_TYPE == PCSS_32F
	#include "linearizeDepthPS"
#endif
#if SHADOW_TYPE == VSM_16F || SHADOW_TYPE == VSM_32F
	#include "shadowEVSMExponentPS"
#endif
void main(void) {
	#ifdef CLIP_PLANES
		applyClipPlanes(vPositionW);
	#endif
	#include "litUserMainStartPS"
	evaluateFrontend();
	#ifdef PERSPECTIVE_DEPTH
		float depth = gl_FragCoord.z;
		#if SHADOW_TYPE == PCSS_32F
			#if LIGHT_TYPE != DIRECTIONAL
				depth = linearizeDepthWithParams(depth, camera_params);
			#endif
		#endif
	#else
		float depth = min(distance(view_position, vPositionW) / light_radius, 0.99999);
		#define MODIFIED_DEPTH
	#endif
	#if SHADOW_TYPE == VSM_16F || SHADOW_TYPE == VSM_32F
		if (!(depth >= 0.0 && depth <= 1.0)) discard;
		#if SHADOW_TYPE == VSM_32F
			float exponent = VSM_EXPONENT_32F;
		#else
			float exponent = VSM_EXPONENT_16F;
		#endif
		depth = 2.0 * depth - 1.0;
		depth =  exp(exponent * depth);
		gl_FragColor = vec4(depth, depth*depth, 1.0, 1.0);
	#else
		#if SHADOW_TYPE == PCSS_32F
			gl_FragColor.r = depth;
		#else
			#ifdef MODIFIED_DEPTH
				gl_FragDepth = depth;
			#endif
			gl_FragColor = vec4(1.0);
		#endif
	#endif
	#include "litUserMainEndPS"
}
`;var WC=`
#if SHADOW_TYPE == VSM_16F || SHADOW_TYPE == VSM_32F
	#include "shadowEVSMExponentPS"
#endif
vec4 getShadowOutput() {
	float depth = gl_FragCoord.z;
	#if SHADOW_TYPE == VSM_16F || SHADOW_TYPE == VSM_32F
		if (!(depth >= 0.0 && depth <= 1.0)) discard;
		#if SHADOW_TYPE == VSM_32F
			float exponent = VSM_EXPONENT_32F;
		#else
			float exponent = VSM_EXPONENT_16F;
		#endif
		depth = 2.0 * depth - 1.0;
		depth = exp(exponent * depth);
		return vec4(depth, depth * depth, 1.0, 1.0);
	#elif SHADOW_TYPE == PCSS_32F
		return vec4(depth, 0.0, 0.0, 1.0);
	#else
		return vec4(1.0);
	#endif
}
`;var XC=`
float linstep(float a, float b, float v) {
	return saturate((v - a) / (b - a));
}
float reduceLightBleeding(float pMax, float amount) {
	 return linstep(amount, 1.0, pMax);
}
float chebyshevUpperBound(vec2 moments, float mean, float minVariance, float lightBleedingReduction) {
	float variance = moments.y - (moments.x * moments.x);
	variance = max(variance, minVariance);
	float d = mean - moments.x;
	float pMax = variance / (variance + (d * d));
	pMax = reduceLightBleeding(pMax, lightBleedingReduction);
	return (mean <= moments.x ? 1.0 : pMax);
}
float calculateEVSM(vec3 moments, float Z, float vsmBias, float exponent) {
	Z = 2.0 * Z - 1.0;
	float warpedDepth = exp(exponent * Z);
	moments.xy += vec2(warpedDepth, warpedDepth*warpedDepth) * (1.0 - moments.z);
	float VSMBias = vsmBias;
	float depthScale = VSMBias * exponent * warpedDepth;
	float minVariance1 = depthScale * depthScale;
	return chebyshevUpperBound(moments.xy, warpedDepth, minVariance1, 0.1);
}
float VSM16(TEXTURE_ACCEPT(tex), vec2 texCoords, float resolution, float Z, float vsmBias, float exponent) {
	vec3 moments = texture2DLod(tex, texCoords, 0.0).xyz;
	return calculateEVSM(moments, Z, vsmBias, exponent);
}
float getShadowVSM16(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, float exponent) {
	return VSM16(TEXTURE_PASS(shadowMap), shadowCoord.xy, shadowParams.x, shadowCoord.z, shadowParams.y, exponent);
}
float getShadowSpotVSM16(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, float exponent, vec3 lightDir) {
	return VSM16(TEXTURE_PASS(shadowMap), shadowCoord.xy, shadowParams.x, length(lightDir) * shadowParams.w + shadowParams.z, shadowParams.y, exponent);
}
float VSM32(TEXTURE_ACCEPT(tex), vec2 texCoords, float resolution, float Z, float vsmBias, float exponent) {
	#ifdef CAPS_TEXTURE_FLOAT_FILTERABLE
		vec3 moments = texture2DLod(tex, texCoords, 0.0).xyz;
	#else
		float pixelSize = 1.0 / resolution;
		texCoords -= vec2(pixelSize);
		vec3 s00 = texture2DLod(tex, texCoords, 0.0).xyz;
		vec3 s10 = texture2DLod(tex, texCoords + vec2(pixelSize, 0), 0.0).xyz;
		vec3 s01 = texture2DLod(tex, texCoords + vec2(0, pixelSize), 0.0).xyz;
		vec3 s11 = texture2DLod(tex, texCoords + vec2(pixelSize), 0.0).xyz;
		vec2 fr = fract(texCoords * resolution);
		vec3 h0 = mix(s00, s10, fr.x);
		vec3 h1 = mix(s01, s11, fr.x);
		vec3 moments = mix(h0, h1, fr.y);
	#endif
	return calculateEVSM(moments, Z, vsmBias, exponent);
}
float getShadowVSM32(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, float exponent) {
	return VSM32(TEXTURE_PASS(shadowMap), shadowCoord.xy, shadowParams.x, shadowCoord.z, shadowParams.y, exponent);
}
float getShadowSpotVSM32(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, float exponent, vec3 lightDir) {
	float Z = length(lightDir) * shadowParams.w + shadowParams.z;
	return VSM32(TEXTURE_PASS(shadowMap), shadowCoord.xy, shadowParams.x, Z, shadowParams.y, exponent);
}
`;var YC=`
#ifndef _SHADOW_EVSM_EXPONENT_INCLUDED_
#define _SHADOW_EVSM_EXPONENT_INCLUDED_
const float VSM_EXPONENT_16F = 5.54;
const float VSM_EXPONENT_32F = 15.0;
#endif
`;var qC=`
float getShadowPCF1x1(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return textureShadow(shadowMap, shadowCoord);
}
float getShadowSpotPCF1x1(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return textureShadow(shadowMap, shadowCoord);
}
#ifndef WEBGPU
float getShadowOmniPCF1x1(samplerCubeShadow shadowMap, vec3 shadowCoord, vec4 shadowParams, vec3 lightDir) {
	float shadowZ = length(lightDir) * shadowParams.w + shadowParams.z;
	return texture(shadowMap, vec4(lightDir, shadowZ));
}
#endif
`;var jC=`
float _getShadowPCF3x3(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec3 shadowParams) {
	float z = shadowCoord.z;
	vec2 uv = shadowCoord.xy * shadowParams.x;
	float shadowMapSizeInv = 1.0 / shadowParams.x;
	vec2 base_uv = floor(uv + 0.5);
	float s = (uv.x + 0.5 - base_uv.x);
	float t = (uv.y + 0.5 - base_uv.y); 
	base_uv -= vec2(0.5);
	base_uv *= shadowMapSizeInv;
	float sum = 0.0;
	float uw0 = (3.0 - 2.0 * s);
	float uw1 = (1.0 + 2.0 * s);
	float u0 = (2.0 - s) / uw0 - 1.0;
	float u1 = s / uw1 + 1.0;
	float vw0 = (3.0 - 2.0 * t);
	float vw1 = (1.0 + 2.0 * t);
	float v0 = (2.0 - t) / vw0 - 1.0;
	float v1 = t / vw1 + 1.0;
	u0 = u0 * shadowMapSizeInv + base_uv.x;
	v0 = v0 * shadowMapSizeInv + base_uv.y;
	u1 = u1 * shadowMapSizeInv + base_uv.x;
	v1 = v1 * shadowMapSizeInv + base_uv.y;
	sum += uw0 * vw0 * textureShadow(shadowMap, vec3(u0, v0, z));
	sum += uw1 * vw0 * textureShadow(shadowMap, vec3(u1, v0, z));
	sum += uw0 * vw1 * textureShadow(shadowMap, vec3(u0, v1, z));
	sum += uw1 * vw1 * textureShadow(shadowMap, vec3(u1, v1, z));
	sum *= 1.0f / 16.0;
	return sum;
}
float getShadowPCF3x3(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return _getShadowPCF3x3(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams.xyz);
}
float getShadowSpotPCF3x3(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return _getShadowPCF3x3(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams.xyz);
}
#ifndef WEBGPU
float getShadowOmniPCF3x3(samplerCubeShadow shadowMap, vec4 shadowParams, vec3 dir) {
	
	float shadowZ = length(dir) * shadowParams.w + shadowParams.z;
	float z = 1.0 / float(textureSize(shadowMap, 0));
	vec3 tc = normalize(dir);
	mediump vec4 shadows;
	shadows.x = texture(shadowMap, vec4(tc + vec3( z, z, z), shadowZ));
	shadows.y = texture(shadowMap, vec4(tc + vec3(-z,-z, z), shadowZ));
	shadows.z = texture(shadowMap, vec4(tc + vec3(-z, z,-z), shadowZ));
	shadows.w = texture(shadowMap, vec4(tc + vec3( z,-z,-z), shadowZ));
	return dot(shadows, vec4(0.25));
}
float getShadowOmniPCF3x3(samplerCubeShadow shadowMap, vec3 shadowCoord, vec4 shadowParams, vec3 lightDir) {
	return getShadowOmniPCF3x3(shadowMap, shadowParams, lightDir);
}
#endif
`;var $C=`
float _getShadowPCF5x5(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec3 shadowParams) {
	float z = shadowCoord.z;
	vec2 uv = shadowCoord.xy * shadowParams.x;
	float shadowMapSizeInv = 1.0 / shadowParams.x;
	vec2 base_uv = floor(uv + 0.5);
	float s = (uv.x + 0.5 - base_uv.x);
	float t = (uv.y + 0.5 - base_uv.y);
	base_uv -= vec2(0.5);
	base_uv *= shadowMapSizeInv;
	float uw0 = (4.0 - 3.0 * s);
	float uw1 = 7.0;
	float uw2 = (1.0 + 3.0 * s);
	float u0 = (3.0 - 2.0 * s) / uw0 - 2.0;
	float u1 = (3.0 + s) / uw1;
	float u2 = s / uw2 + 2.0;
	float vw0 = (4.0 - 3.0 * t);
	float vw1 = 7.0;
	float vw2 = (1.0 + 3.0 * t);
	float v0 = (3.0 - 2.0 * t) / vw0 - 2.0;
	float v1 = (3.0 + t) / vw1;
	float v2 = t / vw2 + 2.0;
	float sum = 0.0;
	u0 = u0 * shadowMapSizeInv + base_uv.x;
	v0 = v0 * shadowMapSizeInv + base_uv.y;
	u1 = u1 * shadowMapSizeInv + base_uv.x;
	v1 = v1 * shadowMapSizeInv + base_uv.y;
	u2 = u2 * shadowMapSizeInv + base_uv.x;
	v2 = v2 * shadowMapSizeInv + base_uv.y;
	sum += uw0 * vw0 * textureShadow(shadowMap, vec3(u0, v0, z));
	sum += uw1 * vw0 * textureShadow(shadowMap, vec3(u1, v0, z));
	sum += uw2 * vw0 * textureShadow(shadowMap, vec3(u2, v0, z));
	sum += uw0 * vw1 * textureShadow(shadowMap, vec3(u0, v1, z));
	sum += uw1 * vw1 * textureShadow(shadowMap, vec3(u1, v1, z));
	sum += uw2 * vw1 * textureShadow(shadowMap, vec3(u2, v1, z));
	sum += uw0 * vw2 * textureShadow(shadowMap, vec3(u0, v2, z));
	sum += uw1 * vw2 * textureShadow(shadowMap, vec3(u1, v2, z));
	sum += uw2 * vw2 * textureShadow(shadowMap, vec3(u2, v2, z));
	sum *= 1.0f / 144.0;
	sum = saturate(sum);
	return sum;
}
float getShadowPCF5x5(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return _getShadowPCF5x5(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams.xyz);
}
float getShadowSpotPCF5x5(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return _getShadowPCF5x5(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams.xyz);
}
`;var KC={language:L,chunks:{blurVSMPS:HC,litShadowMainPS:zC,shadowCasterPS:WC,shadowEVSMPS:XC,shadowEVSMExponentPS:YC,shadowPCF1PS:qC,shadowPCF3PS:jC,shadowPCF5PS:$C}};var ZC="";var QC="";var JC="";var eA="";var tA="";var sA="";var iA="";var rA="";var aA={language:b,chunks:{blurVSMPS:ZC,litShadowMainPS:QC,shadowCasterPS:JC,shadowEVSMPS:eA,shadowEVSMExponentPS:tA,shadowPCF1PS:sA,shadowPCF3PS:iA,shadowPCF5PS:rA}};function wD(n){let e=n.renderer;if(!e)return;let t=new tf;e.shadowMapCache=t,e.shadowRenderer=new rf(e,e.lightTextureAtlas,t)}var oA=new me({install:wD}),af=new me({chunks:KC,requires:[oA]}),of=new me({chunks:aA,requires:[oA]});function MD(n){let e=n.renderer;e?.shadowRenderer&&(e._shadowRendererDirectional=new ef(e,e.shadowRenderer))}var nA=new me({install:MD}),nf=new me({chunks:NC,requires:[af,nA]}),lf=new me({chunks:UC,requires:[of,nA]});var lA=new me({}),cA=new me({chunks:yC,requires:[nf,lA]}),hA=new me({chunks:DC,requires:[lf,lA]});var fA=`
struct ClusterLightAreaData {
	vec3 halfWidth;
	vec3 halfHeight;
};
struct ClusterAreaLightLobes {
	float diffuse;
	float transmission;
	float specular;
	float specularCC;
};
ClusterLightAreaData decodeClusterLightAreaData(int lightIndex) {
	return ClusterLightAreaData(
		sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_AREA_DATA_WIDTH}).xyz,
		sampleLightTextureF(lightIndex, {CLUSTER_TEXTURE_AREA_DATA_HEIGHT}).xyz
	);
}
float prepareClusterAreaLight(ClusterLightData light, vec3 lightDirW) {
	ClusterLightAreaData areaData = decodeClusterLightAreaData(light.lightIndex);
	#ifdef CLUSTER_AREALIGHT_SPHERE
	if (light.shape == {LIGHTSHAPE_SPHERE}) {
		calcSphereLightValues(light.position, areaData.halfWidth, areaData.halfHeight);
	} else
	#endif
	{
		calcRectLightValues(light.position, areaData.halfWidth, areaData.halfHeight);
	}
	return getFalloffWindow(light.range, lightDirW);
}
ClusterAreaLightLobes evaluateClusterAreaLightLobes(ClusterLightData light, vec3 worldNormal, vec3 viewDir, vec3 lightDirW, vec3 lightDirNormW, vec3 clearcoat_worldNormal) {
	ClusterAreaLightLobes lobes = ClusterAreaLightLobes(0.0, 0.0, 0.0, 0.0);
	bool areaIsRect = light.shape == {LIGHTSHAPE_RECT};
	bool areaIsDisk = light.shape == {LIGHTSHAPE_DISK};
	#ifdef LIT_SPECULAR
		mat3 areaSpecularInvMat = getLTCLightInvMat(dLTCUV);
	#endif
	#ifdef LIT_CLEARCOAT
		mat3 areaClearcoatInvMat = getLTCLightInvMat(ccLTCUV);
	#endif
	for (int lobe = 0; lobe < 4; lobe++) {
		#ifndef LIT_DIFFUSE_TRANSMISSION
			if (lobe == 1) continue;
		#endif
		#ifndef LIT_SPECULAR
			if (lobe == 2) break;
		#endif
		#ifndef LIT_CLEARCOAT
			if (lobe == 3) break;
		#endif
		vec3 lobeNormal = lobe == 1 ? -worldNormal : worldNormal;
		mat3 lobeInvMat = mat3(1.0);
		#ifdef LIT_SPECULAR
			if (lobe >= 2) lobeInvMat = areaSpecularInvMat;
		#endif
		#ifdef LIT_CLEARCOAT
			if (lobe == 3) {
				lobeNormal = clearcoat_worldNormal;
				lobeInvMat = areaClearcoatInvMat;
			}
		#endif
		float lobeValue = 0.0;
		#ifdef CLUSTER_AREALIGHT_RECT
		if (areaIsRect) {
			lobeValue = LTC_EvaluateRect(lobeNormal, viewDir, litArgs_worldPosition, lobeInvMat, dLTCCoords);
		} else
		#endif
		#if defined(CLUSTER_AREALIGHT_DISK) || defined(CLUSTER_AREALIGHT_SPHERE)
		if (areaIsDisk || lobe >= 2) {
			lobeValue = LTC_EvaluateDisk(lobeNormal, viewDir, litArgs_worldPosition, lobeInvMat, dLTCCoords);
			if (lobe < 2) lobeValue = FixNan(lobeValue);
		} else
		#endif
		{
			#ifdef CLUSTER_AREALIGHT_SPHERE
				lobeValue = getSphereLightDiffuse(lobeNormal, viewDir, lightDirW, lightDirNormW);
			#endif
		}
		if (lobe == 0) lobes.diffuse = lobeValue * 16.0;
		if (lobe == 1) lobes.transmission = lobeValue * 16.0;
		if (lobe == 2) lobes.specular = lobeValue;
		if (lobe == 3) lobes.specularCC = lobeValue;
	}
	return lobes;
}
void addClusterAreaLight(ClusterAreaLightLobes lobes, float falloffAttenuation, float transmissionAttenuation, vec3 lightColor) {
	vec3 areaDiffuse = (lobes.diffuse * falloffAttenuation) * lightColor;
	#if defined(LIT_SPECULAR)
		areaDiffuse = mix(areaDiffuse, vec3(0), dLTCSpecFres);
	#endif
	dDiffuseLight += areaDiffuse;
	#ifdef LIT_DIFFUSE_TRANSMISSION
		vec3 areaTransmission = transmissionAttenuation * lightColor;
		#if defined(LIT_SPECULAR)
			areaTransmission = mix(areaTransmission, vec3(0), dLTCSpecFres);
		#endif
		dDiffuseTransmissionLight += areaTransmission;
	#endif
	#ifdef LIT_SPECULAR
		dSpecularLight += dLTCSpecFres * lobes.specular * falloffAttenuation * lightColor;
		#ifdef LIT_CLEARCOAT
			ccSpecularLight += ccLTCSpecFres * lobes.specularCC * falloffAttenuation * lightColor;
		#endif
	#endif
}
`;var dA=`
uniform highp sampler2D areaLightsLutTex1;
uniform highp sampler2D areaLightsLutTex2;
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
struct Coords {
	vec3 coord0;
	vec3 coord1;
	vec3 coord2;
	vec3 coord3;
};
float LTC_EvaluateRect( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in Coords rectCoords) {
	vec3 v1 = rectCoords.coord1 - rectCoords.coord0;
	vec3 v2 = rectCoords.coord3 - rectCoords.coord0;
	
	vec3 lightNormal = cross( v1, v2 );
	float factor = sign(-dot( lightNormal, P - rectCoords.coord0 ));
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 =  factor * cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords.coord0 - P );
	coords[ 1 ] = mat * ( rectCoords.coord1 - P );
	coords[ 2 ] = mat * ( rectCoords.coord2 - P );
	coords[ 3 ] = mat * ( rectCoords.coord3 - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return result;
}
Coords dLTCCoords;
Coords getLTCLightCoords(vec3 lightPos, vec3 halfWidth, vec3 halfHeight){
	Coords coords;
	coords.coord0 = lightPos + halfWidth - halfHeight;
	coords.coord1 = lightPos - halfWidth - halfHeight;
	coords.coord2 = lightPos - halfWidth + halfHeight;
	coords.coord3 = lightPos + halfWidth + halfHeight;
	return coords;
}
float dSphereRadius;
Coords getSphereLightCoords(vec3 lightPos, vec3 halfWidth, vec3 halfHeight){
	dSphereRadius = max(length(halfWidth), length(halfHeight));
	vec3 f = reflect(normalize(lightPos - view_position), vNormalW);
	vec3 w = normalize(cross(f, halfHeight));
	vec3 h = normalize(cross(f, w));
	return getLTCLightCoords(lightPos, w * dSphereRadius, h * dSphereRadius);
}
vec2 dLTCUV;
#ifdef LIT_CLEARCOAT
	vec2 ccLTCUV;
#endif
vec2 getLTCLightUV(float gloss, vec3 worldNormal, vec3 viewDir)
{
	float roughness = max((1.0 - gloss) * (1.0 - gloss), 0.001);
	return LTC_Uv( worldNormal, viewDir, roughness );
}
vec3 dLTCSpecFres;
#ifdef LIT_CLEARCOAT
	vec3 ccLTCSpecFres;
#endif
vec3 getLTCLightSpecFres(vec2 uv, vec3 specularity)
{
	vec4 t2 = texture2DLod(areaLightsLutTex2, uv, 0.0);
	return specularity * t2.x + ( vec3( 1.0 ) - specularity) * t2.y;
}
void calcLTCLightValues(float gloss, vec3 worldNormal, vec3 viewDir, vec3 specularity, float clearcoatGloss, vec3 clearcoatWorldNormal, float clearcoatReflectance)
{
	dLTCUV = getLTCLightUV(gloss, worldNormal, viewDir);
	dLTCSpecFres = getLTCLightSpecFres(dLTCUV, specularity); 
#ifdef LIT_CLEARCOAT
	ccLTCUV = getLTCLightUV(clearcoatGloss, clearcoatWorldNormal, viewDir);
	ccLTCSpecFres = getLTCLightSpecFres(ccLTCUV, vec3(clearcoatReflectance));
#endif
}
void calcRectLightValues(vec3 lightPos, vec3 halfWidth, vec3 halfHeight) {
	dLTCCoords = getLTCLightCoords(lightPos, halfWidth, halfHeight);
}
void calcDiskLightValues(vec3 lightPos, vec3 halfWidth, vec3 halfHeight) {
	calcRectLightValues(lightPos, halfWidth, halfHeight);
}
void calcSphereLightValues(vec3 lightPos, vec3 halfWidth, vec3 halfHeight) {
	dLTCCoords = getSphereLightCoords(lightPos, halfWidth, halfHeight);
}
vec3 SolveCubic(vec4 Coefficient)
{
	float pi = 3.14159;
	Coefficient.xyz /= Coefficient.w;
	Coefficient.yz /= 3.0;
	float A = Coefficient.w;
	float B = Coefficient.z;
	float C = Coefficient.y;
	float D = Coefficient.x;
	vec3 Delta = vec3(
		-Coefficient.z * Coefficient.z + Coefficient.y,
		-Coefficient.y * Coefficient.z + Coefficient.x,
		dot(vec2(Coefficient.z, -Coefficient.y), Coefficient.xy)
	);
	float Discriminant = dot(vec2(4.0 * Delta.x, -Delta.y), Delta.zy);
	vec2 xlc, xsc;
	{
		float A_a = 1.0;
		float C_a = Delta.x;
		float D_a = -2.0 * B * Delta.x + Delta.y;
		float Theta = atan(sqrt(Discriminant), -D_a) / 3.0;
		float x_1a = 2.0 * sqrt(-C_a) * cos(Theta);
		float x_3a = 2.0 * sqrt(-C_a) * cos(Theta + (2.0 / 3.0) * pi);
		float xl;
		if ((x_1a + x_3a) > 2.0 * B)
			xl = x_1a;
		else
			xl = x_3a;
		xlc = vec2(xl - B, A);
	}
	{
		float A_d = D;
		float C_d = Delta.z;
		float D_d = -D * Delta.y + 2.0 * C * Delta.z;
		float Theta = atan(D * sqrt(Discriminant), -D_d) / 3.0;
		float x_1d = 2.0 * sqrt(-C_d) * cos(Theta);
		float x_3d = 2.0 * sqrt(-C_d) * cos(Theta + (2.0 / 3.0) * pi);
		float xs;
		if (x_1d + x_3d < 2.0 * C)
			xs = x_1d;
		else
			xs = x_3d;
		xsc = vec2(-D, xs + C);
	}
	float E =  xlc.y * xsc.y;
	float F = -xlc.x * xsc.y - xlc.y * xsc.x;
	float G =  xlc.x * xsc.x;
	vec2 xmc = vec2(C * F - B * G, -B * F + C * E);
	vec3 Root = vec3(xsc.x / xsc.y, xmc.x / xmc.y, xlc.x / xlc.y);
	if (Root.x < Root.y && Root.x < Root.z)
		Root.xyz = Root.yxz;
	else if (Root.z < Root.x && Root.z < Root.y)
		Root.xyz = Root.xzy;
	return Root;
}
float LTC_EvaluateDisk(vec3 N, vec3 V, vec3 P, mat3 Minv, Coords points)
{
	vec3 T1 = normalize(V - N * dot(V, N));
	vec3 T2 = cross(N, T1);
	mat3 R = transposeMat3( mat3( T1, T2, N ) );
	vec3 L_[ 3 ];
	L_[ 0 ] = R * ( points.coord0 - P );
	L_[ 1 ] = R * ( points.coord1 - P );
	L_[ 2 ] = R * ( points.coord2 - P );
	vec3 C  = 0.5 * (L_[0] + L_[2]);
	vec3 V1 = 0.5 * (L_[1] - L_[2]);
	vec3 V2 = 0.5 * (L_[1] - L_[0]);
	C  = Minv * C;
	V1 = Minv * V1;
	V2 = Minv * V2;
	float a, b;
	float d11 = dot(V1, V1);
	float d22 = dot(V2, V2);
	float d12 = dot(V1, V2);
	if (abs(d12) / sqrt(d11 * d22) > 0.0001)
	{
		float tr = d11 + d22;
		float det = -d12 * d12 + d11 * d22;
		det = sqrt(det);
		float u = 0.5 * sqrt(tr - 2.0 * det);
		float v = 0.5 * sqrt(tr + 2.0 * det);
		float e_max = (u + v) * (u + v);
		float e_min = (u - v) * (u - v);
		vec3 V1_, V2_;
		if (d11 > d22)
		{
			V1_ = d12 * V1 + (e_max - d11) * V2;
			V2_ = d12 * V1 + (e_min - d11) * V2;
		}
		else
		{
			V1_ = d12*V2 + (e_max - d22)*V1;
			V2_ = d12*V2 + (e_min - d22)*V1;
		}
		a = 1.0 / e_max;
		b = 1.0 / e_min;
		V1 = normalize(V1_);
		V2 = normalize(V2_);
	}
	else
	{
		a = 1.0 / dot(V1, V1);
		b = 1.0 / dot(V2, V2);
		V1 *= sqrt(a);
		V2 *= sqrt(b);
	}
	vec3 V3 = normalize(cross(V1, V2));
	if (dot(C, V3) < 0.0)
		V3 *= -1.0;
	float L  = dot(V3, C);
	float x0 = dot(V1, C) / L;
	float y0 = dot(V2, C) / L;
	float E1 = inversesqrt(a);
	float E2 = inversesqrt(b);
	a *= L * L;
	b *= L * L;
	float c0 = a * b;
	float c1 = a * b * (1.0 + x0 * x0 + y0 * y0) - a - b;
	float c2 = 1.0 - a * (1.0 + x0 * x0) - b * (1.0 + y0 * y0);
	float c3 = 1.0;
	vec3 roots = SolveCubic(vec4(c0, c1, c2, c3));
	float e1 = roots.x;
	float e2 = roots.y;
	float e3 = roots.z;
	vec3 avgDir = vec3(a * x0 / (a - e2), b * y0 / (b - e2), 1.0);
	mat3 rotate = mat3(V1, V2, V3);
	avgDir = rotate * avgDir;
	avgDir = normalize(avgDir);
	float L1 = sqrt(-e2 / e3);
	float L2 = sqrt(-e2 / e1);
	float formFactor = max(0.0, L1 * L2 * inversesqrt((1.0 + L1 * L1) * (1.0 + L2 * L2)));
	
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	vec2 uv = vec2(avgDir.z * 0.5 + 0.5, formFactor);
	uv = uv*LUT_SCALE + LUT_BIAS;
	float scale = texture2DLod(areaLightsLutTex2, uv, 0.0).w;
	return formFactor*scale;
}
float FixNan(float value) {
	#ifdef WEBGPU
		return value != value ? 0.0 : value;
	#else
		return isnan(value) ? 0.0 : value;
	#endif
}
float getRectLightDiffuse(vec3 worldNormal, vec3 viewDir, vec3 lightDir, vec3 lightDirNorm) {
	return LTC_EvaluateRect( worldNormal, viewDir, litArgs_worldPosition, mat3( 1.0 ), dLTCCoords );
}
float getDiskLightDiffuse(vec3 worldNormal, vec3 viewDir, vec3 lightDir, vec3 lightDirNorm) {
	return FixNan(LTC_EvaluateDisk( worldNormal, viewDir, litArgs_worldPosition, mat3( 1.0 ), dLTCCoords ));
}
float getSphereLightDiffuse(vec3 worldNormal, vec3 viewDir, vec3 lightDir, vec3 lightDirNorm) {
	float falloff = dSphereRadius / (dot(lightDir, lightDir) + dSphereRadius);
	return FixNan(getLightDiffuse(worldNormal, viewDir, lightDirNorm) * falloff);
}
mat3 getLTCLightInvMat(vec2 uv)
{
	vec4 t1 = texture2DLod(areaLightsLutTex1, uv, 0.0);
	return mat3(
		vec3( t1.x, 0, t1.y ),
		vec3(	0, 1,	0 ),
		vec3( t1.z, 0, t1.w )
	);
}
float calcRectLightSpecular(vec3 worldNormal, vec3 viewDir, vec2 uv) {
	mat3 mInv = getLTCLightInvMat(uv);
	return LTC_EvaluateRect( worldNormal, viewDir, litArgs_worldPosition, mInv, dLTCCoords );
}
float getRectLightSpecular(vec3 worldNormal, vec3 viewDir) {
	return calcRectLightSpecular(worldNormal, viewDir, dLTCUV);
}
float calcDiskLightSpecular(vec3 worldNormal, vec3 viewDir, vec2 uv) {
	mat3 mInv = getLTCLightInvMat(uv);
	return LTC_EvaluateDisk( worldNormal, viewDir, litArgs_worldPosition, mInv, dLTCCoords );
}
float getDiskLightSpecular(vec3 worldNormal, vec3 viewDir) {
	return calcDiskLightSpecular(worldNormal, viewDir, dLTCUV);
}
float getSphereLightSpecular(vec3 worldNormal, vec3 viewDir) {
	return calcDiskLightSpecular(worldNormal, viewDir, dLTCUV);
}
#ifdef LIT_CLEARCOAT
	float getRectLightSpecularCC(vec3 worldNormal, vec3 viewDir) {
		return calcRectLightSpecular(worldNormal, viewDir, ccLTCUV);
	}
	float getDiskLightSpecularCC(vec3 worldNormal, vec3 viewDir) {
		return calcDiskLightSpecular(worldNormal, viewDir, ccLTCUV);
	}
	float getSphereLightSpecularCC(vec3 worldNormal, vec3 viewDir) {
		return calcDiskLightSpecular(worldNormal, viewDir, ccLTCUV);
	}
#endif
`;var uA={language:L,chunks:{clusteredLightAreaPS:fA,ltcPS:dA}};var mA="";var pA="";var _A={language:b,chunks:{clusteredLightAreaPS:mA,ltcPS:pA}};function bD(n){Wa.createPlaceholder(n.graphicsDevice)}var gA=new me({install:bD}),SA=new me({chunks:uA,requires:[gA]}),TA=new me({chunks:_A,requires:[gA]});var cf=class extends et{constructor(e,t,s,i,r){super(e),this.shadowRenderer=t,this.light=s,this.face=i,this.applyVsm=r,this.shadowCamera=t.prepareFace(s,null,i),t.setupRenderPass(this,this.shadowCamera,!0)}frameUpdate(){super.frameUpdate(),this.enabled&&this.executeEnabled&&this.shadowRenderer.renderer.culler.requestLocalShadowCull(this.light)}precompile(){this.precompileExecute(),this.applyVsm&&this.shadowRenderer.renderVsm(this.light,this.shadowCamera,void 0,!0)}execute(){this.shadowRenderer.renderFace(this.light,null,this.face,!1)}after(){this.executeEnabled&&this.applyVsm&&this.shadowRenderer.renderVsm(this.light,this.shadowCamera)}};var hf=class{shadowLights=[];renderer;shadowRenderer;device;constructor(e,t){this.renderer=e,this.shadowRenderer=t,this.device=e.device}prepareShadowMap(e){!this.renderer.scene.clusteredLightingEnabled&&!e._shadowMap&&(e._shadowMap=Ms.create(this.device,e))}cull(e,t,s=null){let i=this.renderer.scene.clusteredLightingEnabled;e.visibleThisFrame=!0,this.prepareShadowMap(e);let r=e._type,a=r===re?1:6;for(let o=0;o<a;o++){let l=e.getRenderData(null,o),c=l.shadowCamera;c.nearClip=e.attenuationEnd/1e3,c.farClip=e.attenuationEnd;let h=c._node,f=e._node;if(h.setPosition(f.getPosition()),r===re)c.fov=e._outerConeAngle*2,h.setRotation(f.getRotation()),h.rotateLocal(-90,0,0);else if(r===ie)if(i){let m=2/(this.shadowRenderer.lightTextureAtlas.shadowAtlasResolution*e.atlasViewport.z/3)*this.shadowRenderer.lightTextureAtlas.shadowEdgePixels;c.fov=Math.atan(1+m)*R.RAD_TO_DEG*2}else c.fov=90;c.updateFrustum(),r===re&&this.shadowRenderer.cullShadowCasters(t,e,l.visibleCasters,c,s)}r===ie&&this.shadowRenderer.cullShadowCastersOmni(t,e,s)}prepareLights(e,t){e.length=0;let s;for(let i=0;i<t.length;i++){let r=t[i];if(this.shadowRenderer.needsShadowRendering(r)&&r.atlasViewportAllocated){e.push(r);for(let a=0;a<r.numShadowFaces;a++)s=this.shadowRenderer.prepareFace(r,null,a)}}return s}buildNonClusteredRenderPasses(e,t){for(let s=0;s<t.length;s++){let i=t[s];if(this.shadowRenderer.needsShadowRendering(i)){let r=i._type===re,a=i.numShadowFaces;for(let o=0;o<a;o++){let l=new cf(this.device,this.shadowRenderer,i,o,r);e.addPass(l)}}}}};var EA=`
vec3 _getShadowCoordPerspZbuffer(mat4 shadowMatrix, vec4 shadowParams, vec3 wPos) {
	vec4 projPos = shadowMatrix * vec4(wPos, 1.0);
	projPos.xyz /= projPos.w;
	return projPos.xyz;
}
vec3 getShadowCoordPerspZbufferNormalOffset(mat4 shadowMatrix, vec4 shadowParams, vec3 normal) {
	vec3 wPos = litArgs_worldPosition + normal * shadowParams.y;
	return _getShadowCoordPerspZbuffer(shadowMatrix, shadowParams, wPos);
}
vec3 normalOffsetPointShadow(vec4 shadowParams, vec3 lightPos, vec3 lightDir, vec3 lightDirNorm, vec3 normal) {
	float distScale = length(lightDir);
	vec3 wPos = litArgs_worldPosition + normal * shadowParams.y * clamp(1.0 - dot(normal, -lightDirNorm), 0.0, 1.0) * distScale;
	vec3 dir = wPos - lightPos;
	return dir;
}
#if defined(CLUSTER_SHADOW_TYPE_PCF1)
float getShadowOmniClusteredPCF1(SHADOWMAP_ACCEPT(shadowMap), vec4 shadowParams, vec3 omniAtlasViewport, float shadowEdgePixels, vec3 lightDir) {
	float shadowTextureResolution = shadowParams.x;
	vec2 uv = getCubemapAtlasCoordinates(omniAtlasViewport, shadowEdgePixels, shadowTextureResolution, lightDir);
	float shadowZ = length(lightDir) * shadowParams.w + shadowParams.z;
	return textureShadow(shadowMap, vec3(uv, shadowZ));
}
#endif
#if defined(CLUSTER_SHADOW_TYPE_PCF3)
float getShadowOmniClusteredPCF3(SHADOWMAP_ACCEPT(shadowMap), vec4 shadowParams, vec3 omniAtlasViewport, float shadowEdgePixels, vec3 lightDir) {
	float shadowTextureResolution = shadowParams.x;
	vec2 uv = getCubemapAtlasCoordinates(omniAtlasViewport, shadowEdgePixels, shadowTextureResolution, lightDir);
	float shadowZ = length(lightDir) * shadowParams.w + shadowParams.z;
	vec3 shadowCoord = vec3(uv, shadowZ);
	return getShadowPCF3x3(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams);
}
#endif
#if defined(CLUSTER_SHADOW_TYPE_PCF5)
float getShadowOmniClusteredPCF5(SHADOWMAP_ACCEPT(shadowMap), vec4 shadowParams, vec3 omniAtlasViewport, float shadowEdgePixels, vec3 lightDir) {
	float shadowTextureResolution = shadowParams.x;
	vec2 uv = getCubemapAtlasCoordinates(omniAtlasViewport, shadowEdgePixels, shadowTextureResolution, lightDir);
	float shadowZ = length(lightDir) * shadowParams.w + shadowParams.z;
	vec3 shadowCoord = vec3(uv, shadowZ);
	return getShadowPCF5x5(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams);
}
#endif
#if defined(CLUSTER_SHADOW_TYPE_PCF1)
float getShadowSpotClusteredPCF1(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return textureShadow(shadowMap, shadowCoord);
}
#endif
#if defined(CLUSTER_SHADOW_TYPE_PCF3)
float getShadowSpotClusteredPCF3(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return getShadowSpotPCF3x3(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams);
}
#endif
#if defined(CLUSTER_SHADOW_TYPE_PCF5)
float getShadowSpotClusteredPCF5(SHADOWMAP_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams) {
	return getShadowPCF5x5(SHADOWMAP_PASS(shadowMap), shadowCoord, shadowParams);
}
#endif
`;var xA=`
#define PCSS_SAMPLE_COUNT 16
uniform float pcssDiskSamples[PCSS_SAMPLE_COUNT];
uniform float pcssSphereSamples[PCSS_SAMPLE_COUNT];
vec2 vogelDisk(int sampleIndex, float count, float phi, float r) {
	const float GoldenAngle = 2.4;
	float theta = float(sampleIndex) * GoldenAngle + phi;
	float sine = sin(theta);
	float cosine = cos(theta);
	return vec2(r * cosine, r * sine);
}
vec3 vogelSphere(int sampleIndex, float count, float phi, float r) {
	const float GoldenAngle = 2.4;
	float theta = float(sampleIndex) * GoldenAngle + phi;
	float weight = float(sampleIndex) / count;
	return vec3(cos(theta) * r, weight, sin(theta) * r);
}
float noise(vec2 screenPos) {
	const float PHI = 1.61803398874989484820459;
	return fract(sin(dot(screenPos * PHI, screenPos)) * screenPos.x);
}
float viewSpaceDepth(float depth, mat4 invProjection) {
	float z = depth * 2.0 - 1.0;
	vec4 clipSpace = vec4(0.0, 0.0, z, 1.0);
	vec4 viewSpace = invProjection * clipSpace;
	return viewSpace.z;
}
float PCSSBlockerDistance(TEXTURE_ACCEPT(shadowMap), vec2 sampleCoords[PCSS_SAMPLE_COUNT], vec2 shadowCoords, vec2 searchSize, float z, vec4 cameraParams) {
	float blockers = 0.0;
	float averageBlocker = 0.0;
	for (int i = 0; i < PCSS_SAMPLE_COUNT; i++) {
		vec2 offset = sampleCoords[i] * searchSize;
		vec2 sampleUV = shadowCoords + offset;
		float blocker = texture2DLod(shadowMap, sampleUV, 0.0).r;
		float isBlocking = step(blocker, z);
		blockers += isBlocking;
		averageBlocker += blocker * isBlocking;
	}
	if (blockers > 0.0)
		return averageBlocker / blockers;
	return -1.0;
}
float PCSS(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoords, vec4 cameraParams, vec2 shadowSearchArea) {
	float receiverDepth = linearizeDepthWithParams(shadowCoords.z, cameraParams);
	vec2 samplePoints[PCSS_SAMPLE_COUNT];
	const float PI = 3.141592653589793;
	float noise = noise( gl_FragCoord.xy ) * 2.0 * PI;
	for (int i = 0; i < PCSS_SAMPLE_COUNT; i++) {
		float pcssPresample = pcssDiskSamples[i];
		samplePoints[i] = vogelDisk(i, float(PCSS_SAMPLE_COUNT), noise, pcssPresample);
	}
	float averageBlocker = PCSSBlockerDistance(TEXTURE_PASS(shadowMap), samplePoints, shadowCoords.xy, shadowSearchArea, receiverDepth, cameraParams);
	if (averageBlocker == -1.0) {
		return 1.0;
	} else {
		float depthDifference = (receiverDepth - averageBlocker) / 3.0;
		vec2 filterRadius = depthDifference * shadowSearchArea;
		float shadow = 0.0;
		for (int i = 0; i < PCSS_SAMPLE_COUNT; i ++)
		{
			vec2 sampleUV = samplePoints[i] * filterRadius;
			sampleUV = shadowCoords.xy + sampleUV;
			float depth = texture2DLod(shadowMap, sampleUV, 0.0).r;
			shadow += step(receiverDepth, depth);
		}
		return shadow / float(PCSS_SAMPLE_COUNT);
	} 
}
#ifndef WEBGPU
float PCSSCubeBlockerDistance(samplerCube shadowMap, vec3 lightDirNorm, vec3 samplePoints[PCSS_SAMPLE_COUNT], float z, float shadowSearchArea) {
	float blockers = 0.0;
	float averageBlocker = 0.0;
	for (int i = 0; i < PCSS_SAMPLE_COUNT; i++) {
		vec3 sampleDir = lightDirNorm + samplePoints[i] * shadowSearchArea;
		sampleDir = normalize(sampleDir);
		float blocker = textureCubeLod(shadowMap, sampleDir, 0.0).r;
		float isBlocking = step(blocker, z);
		blockers += isBlocking;
		averageBlocker += blocker * isBlocking;
	}
	if (blockers > 0.0)
		return averageBlocker / blockers;
	return -1.0;
}
float PCSSCube(samplerCube shadowMap, vec4 shadowParams, vec3 shadowCoords, vec4 cameraParams, float shadowSearchArea, vec3 lightDir) {
	
	vec3 samplePoints[PCSS_SAMPLE_COUNT];
	const float PI = 3.141592653589793;
	float noise = noise( gl_FragCoord.xy ) * 2.0 * PI;
	for (int i = 0; i < PCSS_SAMPLE_COUNT; i++) {
		float r = pcssSphereSamples[i];
		samplePoints[i] = vogelSphere(i, float(PCSS_SAMPLE_COUNT), noise, r);
	}
	float receiverDepth = length(lightDir) * shadowParams.w + shadowParams.z;
	vec3 lightDirNorm = normalize(lightDir);
	
	float averageBlocker = PCSSCubeBlockerDistance(shadowMap, lightDirNorm, samplePoints, receiverDepth, shadowSearchArea);
	if (averageBlocker == -1.0) {
		return 1.0;
	} else {
		float filterRadius = ((receiverDepth - averageBlocker) / averageBlocker) * shadowSearchArea;
		float shadow = 0.0;
		for (int i = 0; i < PCSS_SAMPLE_COUNT; i++)
		{
			vec3 offset = samplePoints[i] * filterRadius;
			vec3 sampleDir = lightDirNorm + offset;
			sampleDir = normalize(sampleDir);
			float depth = textureCubeLod(shadowMap, sampleDir, 0.0).r;
			shadow += step(receiverDepth, depth);
		}
		return shadow / float(PCSS_SAMPLE_COUNT);
	}
}
float getShadowOmniPCSS(samplerCube shadowMap, vec3 shadowCoord, vec4 shadowParams, vec4 cameraParams, vec2 shadowSearchArea, vec3 lightDir) {
	return PCSSCube(shadowMap, shadowParams, shadowCoord, cameraParams, shadowSearchArea.x, lightDir);
}
#endif
float getShadowSpotPCSS(TEXTURE_ACCEPT(shadowMap), vec3 shadowCoord, vec4 shadowParams, vec4 cameraParams, vec2 shadowSearchArea, vec3 lightDir) {
	return PCSS(TEXTURE_PASS(shadowMap), shadowCoord, cameraParams, shadowSearchArea);
}
`;var vA={language:L,chunks:{clusteredLightShadowsPS:EA,shadowPCSSPS:xA}};var CA="";var AA={language:b,chunks:{clusteredLightShadowsPS:CA}};function FD(n){let e=n.renderer;e?.shadowRenderer&&(e._shadowRendererLocal=new hf(e,e.shadowRenderer))}var RA=new me({install:FD}),yA=new me({chunks:vA,requires:[af,RA]}),PA=new me({chunks:AA,requires:[of,RA]});var DA=new me({requires:[nf,yA]}),LA=new me({requires:[lf,PA]});var Im=(n,e)=>{let t=n.graphicsDevice,s=t.features;for(let i of e){if(s.has(i))continue;s.add(i),Im(n,i.requires);let r=i.chunks;r&&I.get(t,r.language).add(r.chunks),i.install?.(n)}};var dn=null,OD=1,ff=class n extends ne{_batcher=null;_destroyRequested=!1;_inFrameUpdate=!1;_devtoolsRegistered=!1;_librariesLoaded=!1;_fillMode=vm;_resolutionMode=Pg;_allowResize=!0;_skyboxAsset=null;_soundManager;_visibilityChangeHandler;_entityIndex={};_inTools=!1;_scriptPrefix="";_time=0;frameRequestId;tick=(e,t)=>{if(!this.graphicsDevice)return;this.frameRequestId&&(this.xr?.session?.cancelAnimationFrame(this.frameRequestId),cancelAnimationFrame(this.frameRequestId),this.frameRequestId=null),Mh(this),dn=this;let s=this._processTimestamp(e)||N(),i=s-(this._time||s),r=i/1e3;if(r=R.clamp(r,0,this.maxDeltaTime),r*=this.timeScale,this._time=s,this.requestAnimationFrame(),this.graphicsDevice.contextLost)return;this._inFrameUpdate=!0,this.stats.updateBasic(s,r,i,this.renderer,this.graphicsDevice),this.stats.updateDetailed(this.renderer,this.graphicsDevice),this.fire("frameupdate",i);let a=!1;t?a=!this.xr?.update(t):this.xr?.session&&(a=!0),a||(this.update(r),this.fire("framerender"),this._precompile&&this._precompileFrame()?this.graphicsDevice.precompileFrameEnd():(this.autoRender||this.renderNextFrame)&&(this.render(),this.renderNextFrame=!1),this.fire("frameend"),this.stats.frameEnd()),this._inFrameUpdate=!1,this._destroyRequested&&this.destroy()};timeScale=1;maxDeltaTime=.1;frame=0;frameGraph=new bh;renderer;scriptsOrder=[];_stats;autoRender=!0;renderNextFrame=!1;_precompile=null;graphicsDevice;root;scene;lightmapper=null;loader=new Vh(this);assets=new Uh(this.loader);bundles=null;scenes=new Hh(this);scripts=new Gh(this);systems=new kh;i18n;keyboard=null;mouse=null;touch=null;gamepads=null;elementInput=null;xr=null;constructor(e){super(),n._applications[e.id]=this,Mh(this),dn=this,this.root=new Ki,this.root._enabledInHierarchy=!0}init(e){let{assetPrefix:t,batchManager:s,componentSystems:i,elementInput:r,gamepads:a,graphicsDevice:o,keyboard:l,lightmapper:c,mouse:h,physicsWorld:f,resourceHandlers:d,scriptsOrder:u,scriptPrefix:m,soundManager:p,touch:_,xr:g}=e;this.graphicsDevice=o,I.get(o,L).add(LE),I.get(o,b).add(vC),this._initDefaultMaterial(),this._initProgramLibrary(),this._stats=new zh(this),this._soundManager=p,this.scene=new Eh(o),this._registerSceneImmediate(this.scene),t&&(this.assets.prefix=t),this.scriptsOrder=u||[],this.defaultLayerWorld=new es({name:"World",id:bi}),this.defaultLayerDepth=new es({name:"Depth",id:ke,enabled:!1,opaqueSortMode:Da}),this.defaultLayerSkybox=new es({name:"Skybox",id:Fi,opaqueSortMode:Da}),this.defaultLayerUi=new es({name:"UI",id:Ta,transparentSortMode:l_}),this.defaultLayerImmediate=new es({name:"Immediate",id:Oi,opaqueSortMode:Da});let T=new Qo("default");T.pushOpaque(this.defaultLayerWorld),T.pushOpaque(this.defaultLayerDepth),T.pushOpaque(this.defaultLayerSkybox),T.pushTransparent(this.defaultLayerWorld),T.pushOpaque(this.defaultLayerImmediate),T.pushTransparent(this.defaultLayerImmediate),T.pushTransparent(this.defaultLayerUi),this.scene.layers=T,this.renderer=new Ua(o,this.scene),Im(this,[DA,LA,cA,hA,SA,TA,CC,AC]),c&&(this.lightmapper=new c(o,this.root,this.scene,this.renderer,this.assets),this.once("prerender",this._firstBake,this)),s&&(this._batcher=new s(o,this.root,this.scene),this.once("prerender",this._firstBatch,this)),this.keyboard=l||null,this.mouse=h||null,this.touch=_||null,this.gamepads=a||null,r&&(this.elementInput=r,this.elementInput.app=this),this.xr=g?new g(this):null,this.elementInput&&this.elementInput.attachSelectEvents(),this._scriptPrefix=m||"",d.forEach(x=>{let v=new x(this);this.loader.addHandler(v.handlerType,v)}),this.loader.enableRetry(),i.forEach(x=>{this.systems.add(new x(this))}),f&&this.systems.rigidbody?.setPhysicsWorld(f),this._visibilityChangeHandler=this.onVisibilityChange.bind(this),typeof document<"u"&&document.addEventListener("visibilitychange",this._visibilityChangeHandler,!1);let E=e.devtools!==!1?globalThis[Symbol.for("playcanvas.inspector")]:void 0;if(E?.register){this._devtoolsRegistered=!0;try{E.register(this,{version:vn,revision:Om,protocol:OD})}catch{}}}static _applications={};static getApplication(e){return e?n._applications[e]:Ns()}_initDefaultMaterial(){let e=new Os;e.name="Default Material",F_(this.graphicsDevice,e)}_initProgramLibrary(){let e=new wh(this.graphicsDevice);v_(this.graphicsDevice,e)}get soundManager(){return this._soundManager}get batcher(){return this._batcher}get fillMode(){return this._fillMode}get stats(){return this._stats}get resolutionMode(){return this._resolutionMode}configure(e,t){Mt.get(e,(s,i)=>{if(s){t(s);return}let r=i.application_properties,a=i.scenes,o=i.assets;this._parseApplicationProperties(r,l=>{this._parseScenes(a),this._parseAssets(o),t(l||null)})})}preload(e){this.fire("preload:start");let t=this.assets.list({preload:!0});if(t.length===0){this.fire("preload:end"),e();return}let s=0,i=()=>{s++,this.fire("preload:progress",s/t.length),s===t.length&&(this.fire("preload:end"),e())};t.forEach(r=>{r.loaded?i():(r.once("load",i),r.once("error",i),this.assets.load(r))})}_preloadScripts(e,t){t()}_parseApplicationProperties(e,t){if(typeof e.maxAssetRetries=="number"&&e.maxAssetRetries>0&&this.loader.enableRetry(e.maxAssetRetries),typeof e.maxConcurrentRequests=="number"&&e.maxConcurrentRequests>=0&&(this.loader.maxConcurrentRequests=e.maxConcurrentRequests),typeof e.withCredentials=="boolean"&&(this.loader.withCredentials=e.withCredentials),e.useDevicePixelRatio||(e.useDevicePixelRatio=e.use_device_pixel_ratio),e.resolutionMode||(e.resolutionMode=e.resolution_mode),e.fillMode||(e.fillMode=e.fill_mode),this._width=e.width,this._height=e.height,e.useDevicePixelRatio&&(this.graphicsDevice.maxPixelRatio=window.devicePixelRatio),this.setCanvasResolution(e.resolutionMode,this._width,this._height),this.setCanvasFillMode(e.fillMode,this._width,this._height),e.layers&&e.layerOrder){let s=new Qo("application"),i={};for(let r in e.layers){let a=e.layers[r];a.id=parseInt(r,10),a.enabled=a.id!==ke,i[r]=new es(a)}for(let r=0,a=e.layerOrder.length;r<a;r++){let o=e.layerOrder[r],l=i[o.layer];l&&(o.transparent?s.pushTransparent(l):s.pushOpaque(l),s.subLayerEnabled[r]=o.enabled)}this.scene.layers=s}if(e.batchGroups){let s=this.batcher;if(s)for(let i=0,r=e.batchGroups.length;i<r;i++){let a=e.batchGroups[i];s.addGroup(a.name,a.dynamic,a.maxAabbSize,a.id,a.layers)}}e.i18nAssets&&(this.i18n.assets=e.i18nAssets),this._loadLibraries(e.libraries,t)}_loadLibraries(e,t){let s=e.length,i=s,r=/^https?:\/\//;if(s){let a=(o,l)=>{i--,o?t(o):i===0&&(this.onLibrariesLoaded(),t(null))};for(let o=0;o<s;++o){let l=e[o];!r.test(l.toLowerCase())&&this._scriptPrefix&&(l=oe.join(this._scriptPrefix,l)),this.loader.load(l,"script",a)}}else this.onLibrariesLoaded(),t(null)}_parseScenes(e){if(e)for(let t=0;t<e.length;t++)this.scenes.add(e[t].name,e[t].url)}_parseAssets(e){let t=[],s={},i={};for(let r=0;r<this.scriptsOrder.length;r++){let a=this.scriptsOrder[r];e[a]&&(s[a]=!0,t.push(e[a]))}for(let r in e)e[r].type==="bundle"&&(i[r]=!0,t.push(e[r]));for(let r in e)s[r]||i[r]||t.push(e[r]);for(let r=0;r<t.length;r++){let a=t[r],o=new Rt(a.name,a.type,a.file,a.data);if(o.id=parseInt(a.id,10),o.preload=a.preload?a.preload:!1,o.loaded=a.type==="script"&&a.data&&a.data.loadingType>0,o.tags.add(a.tags),a.i18n)for(let l in a.i18n)o.addLocalizedAssetId(l,a.i18n[l]);this.assets.add(o)}}start(){this.frame=0,this.fire("start",{timestamp:N(),target:this}),this._librariesLoaded||this.onLibrariesLoaded(),this.systems.fire("initialize",this.root),this.fire("initialize"),this.systems.fire("postInitialize",this.root),this.systems.fire("postPostInitialize",this.root),this.fire("postinitialize"),this.requestAnimationFrame()}requestAnimationFrame(){if(this.xr?.session)this.frameRequestId=this.xr.session.requestAnimationFrame(this.tick);else{let e=typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function";this.frameRequestId=e?requestAnimationFrame(this.tick):null}}inputUpdate(e){this.mouse&&this.mouse.update(),this.keyboard&&this.keyboard.update(),this.gamepads&&this.gamepads.update()}update(e){this.frame++,this.graphicsDevice.update(),this.stats.frame.updateStart=N(),this.stats.frame.scriptUpdateStart=N(),this.systems.fire(this._inTools?"toolsUpdate":"update",e),this.stats.frame.scriptUpdate=N()-this.stats.frame.scriptUpdateStart,this.stats.frame.animUpdateStart=N(),this.systems.fire("animationUpdate",e),this.stats.frame.animUpdate=N()-this.stats.frame.animUpdateStart,this.stats.frame.scriptPostUpdateStart=N(),this.systems.fire("postUpdate",e),this.stats.frame.scriptPostUpdate=N()-this.stats.frame.scriptPostUpdateStart,this.fire("update",e),this.inputUpdate(e),this.stats.frame.updateTime=N()-this.stats.frame.updateStart}render(){this.updateCanvasSize(),this.graphicsDevice.frameStart(),this.stats.frame.renderStart=N(),this.fire("prerender"),this.root.syncHierarchy(),this._batcher&&this._batcher.updateAll(),Ua._skipRenderCounter=0,this.renderComposition(this.scene.layers),this.fire("postrender"),this.stats.frame.renderTime=N()-this.stats.frame.renderStart,this.graphicsDevice.frameEnd()}precompile(e={}){if(!this._precompile){let t={options:e,started:!1,total:0,done:-1,startTime:N(),stats:null,promise:null,resolve:null,deviceLost:null};t.promise=new Promise(s=>{t.resolve=s}),t.deviceLost=this.graphicsDevice.on("devicelost",()=>{t.started=!1}),this._precompile=t}return this._precompile.promise}_precompileFrame(){let e=this._precompile,t=this.graphicsDevice;if(e.started){let s=t.getPrecompilePendingCount();e.total=Math.max(e.total,s);let i=e.total-s;if(i!==e.done&&(e.done=i,this.fire("precompile:progress",e.total>0?i/e.total:1)),s===0)return t.precompileNeedsWarmup&&(t.precompileWarmup=!0,this.precompileScene(e.options),t.precompileWarmup=!1),this._precompile=null,e.deviceLost.off(),e.stats.time=N()-e.startTime,this.fire("precompile:end",e.stats),e.resolve(e.stats),!1}else{let s=e.stats!==null;e.started=!0;let i=t.shaders.length,r=t.renderPipeline?.asyncCount??0,a=N();this.precompileScene(e.options),e.stats={shaders:t.shaders.length-i,pipelines:(t.renderPipeline?.asyncCount??0)-r,frameTime:N()-a,time:0},e.total=t.getPrecompilePendingCount(),e.done=-1,s||this.fire("precompile:start")}return this.scene.immediate.onPostRender(),!0}precompileScene(e){this.updateCanvasSize(),this.root.syncHierarchy(),this._batcher?.updateAll();let t=this.scene.layers,s=this.renderer;s.update(t),s.buildFrameGraph(this.frameGraph,t);let i=e.frustumCulling?null:t.cameras.map(a=>a.camera),r=i?.map(a=>{let o=a.frustumCulling;return a.frustumCulling=!1,o});s.cull(t,!0),i?.forEach((a,o)=>{a.frustumCulling=r[o]}),this.frameGraph.precompile()}renderComposition(e){this.renderer.update(e),this.renderer.buildFrameGraph(this.frameGraph,e),this.renderer.cull(e),this.frameGraph.render(this.graphicsDevice)}setCanvasFillMode(e,t,s){this._fillMode=e,this.resizeCanvas(t,s)}setCanvasResolution(e,t,s){this._resolutionMode=e,e===Cm&&t===void 0&&(t=this.graphicsDevice.canvas.clientWidth,s=this.graphicsDevice.canvas.clientHeight),this.graphicsDevice.resizeCanvas(t,s)}isHidden(){return document.hidden}onVisibilityChange(){this.isHidden()?this._soundManager&&this._soundManager.suspend():this._soundManager&&this._soundManager.resume()}resizeCanvas(e,t){if(!this._allowResize||this.xr&&this.xr.session)return;let s=window.innerWidth,i=window.innerHeight;if(this._fillMode===vm){let r=this.graphicsDevice.canvas.width/this.graphicsDevice.canvas.height,a=s/i;r>a?(e=s,t=e/r):(t=i,e=t*r)}else this._fillMode===yg&&(e=s,t=i);return this.graphicsDevice.canvas.style.width=`${e}px`,this.graphicsDevice.canvas.style.height=`${t}px`,this.updateCanvasSize(),{width:e,height:t}}updateCanvasSize(){if(!(!this._allowResize||this.xr?.active)&&this._resolutionMode===Cm){let e=this.graphicsDevice.canvas;this.graphicsDevice.resizeCanvas(e.clientWidth,e.clientHeight)}}onLibrariesLoaded(){this._librariesLoaded=!0,this.systems.rigidbody&&this.systems.rigidbody.onLibraryLoaded()}applySceneSettings(e){let t;if(this.systems.rigidbody){let[s,i,r]=e.physics.gravity;this.systems.rigidbody.gravity.set(s,i,r)}this.scene.applySettings(e),e.render.hasOwnProperty("skybox")&&(e.render.skybox?(t=this.assets.get(e.render.skybox),t?this.setSkybox(t):this.assets.once(`add:${e.render.skybox}`,this.setSkybox,this)):this.setSkybox(null))}setAreaLightLuts(e,t){e&&t&&Wa.set(this.graphicsDevice,e,t)}setSkybox(e){e!==this._skyboxAsset&&(this._skyboxAsset&&(this.assets.off(`load:${this._skyboxAsset.id}`,this._onSkyboxChanged,this),this.assets.off(`remove:${this._skyboxAsset.id}`,this._onSkyboxRemoved,this),this._skyboxAsset.off("change",this._onSkyboxChanged,this),this.scene.off("set:skyboxMip",this._onSkyboxMipChanged,this)),this._skyboxAsset=e,this._skyboxAsset&&(this.assets.on(`load:${this._skyboxAsset.id}`,this._onSkyboxChanged,this),this.assets.once(`remove:${this._skyboxAsset.id}`,this._onSkyboxRemoved,this),this._skyboxAsset.on("change",this._onSkyboxChanged,this),this.scene.on("set:skyboxMip",this._onSkyboxMipChanged,this),this._onSkyboxMipChanged(),this.assets.load(this._skyboxAsset)),this._onSkyboxChanged())}_onSkyboxMipChanged(){let e=this._skyboxAsset;e&&this.scene.skyboxMip===0&&!e.loadFaces&&(e.loadFaces=!0)}_onSkyboxRemoved(){this.setSkybox(null)}_onSkyboxChanged(){this.scene.setSkybox(this._skyboxAsset?this._skyboxAsset.resources:null)}_firstBake(){this.lightmapper?.bake(null,this.scene.lightmapMode)}_firstBatch(){this.batcher?.generate()}_processTimestamp(e){return e}drawLine(e,t,s,i,r){this.scene.drawLine(e,t,s,i,r)}drawLines(e,t,s=!0,i=this.scene.defaultDrawLayer){this.scene.drawLines(e,t,s,i)}drawLineArrays(e,t,s=!0,i=this.scene.defaultDrawLayer){this.scene.drawLineArrays(e,t,s,i)}drawWireSphere(){}drawWireAlignedBox(){}drawMeshInstance(){}drawMesh(){}drawQuad(){}drawTexture(){}drawDepthTexture(){}destroy(){if(this._inFrameUpdate){this._destroyRequested=!0;return}if(this._devtoolsRegistered){this._devtoolsRegistered=!1;try{globalThis[Symbol.for("playcanvas.inspector")]?.unregister?.(this)}catch{}}let e=this.graphicsDevice.canvas.id;this.fire("destroy",this),this.off("librariesloaded");let t=this._precompile;if(t){this._precompile=null,t.deviceLost.off();let r=t.stats??{shaders:0,pipelines:0,frameTime:0,time:0};r.time=N()-t.startTime,t.resolve(r)}this._gsplatSortedEvt?.off(),this._gsplatSortedEvt=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this._visibilityChangeHandler,!1),this._visibilityChangeHandler=null,this.root.destroy(),this.root=null,this.mouse&&(this.mouse.off(),this.mouse.detach(),this.mouse=null),this.keyboard&&(this.keyboard.off(),this.keyboard.detach(),this.keyboard=null),this.touch&&(this.touch.off(),this.touch.detach(),this.touch=null),this.elementInput&&(this.elementInput.detach(),this.elementInput=null),this.gamepads&&(this.gamepads.destroy(),this.gamepads=null),this.systems.destroy(),this.bundles?.destroy(),this.bundles=null,this.i18n?.destroy(),this.i18n=null,this.loader.getHandler("script")?.clearCache(),this.loader.destroy(),this.loader=null,this.systems=null,this.context=null,this.scripts.destroy(),this.scripts=null,this.scenes.destroy(),this.scenes=null,this.lightmapper?.destroy(),this.lightmapper=null,this._batcher&&(this._batcher.destroy(),this._batcher=null),this._entityIndex={},this.defaultLayerDepth.onDisable=null,this.defaultLayerDepth.onEnable=null,this.defaultLayerDepth=null,this.defaultLayerWorld=null,this.xr?.end(),this.xr?.destroy(),this.renderer.destroy(),this.renderer=null;let i=this.assets.list();for(let r=0;r<i.length;r++)i[r].unload(),i[r].off();this.assets.destroy(),this.assets=null,this.scene.destroy(),this.scene=null,this.graphicsDevice.destroy(),this.graphicsDevice=null,this.off(),this._soundManager?.destroy(),this._soundManager=null,Ig.app=null,n._applications[e]===this&&(n._applications[e]=null),Ns()===this&&Mh(null),dn===this&&(dn=null),n.cancelTick(this)}static cancelTick(e){e.frameRequestId&&(cancelAnimationFrame(e.frameRequestId),e.frameRequestId=void 0)}getEntityFromIndex(e){return this._entityIndex[e]}_registerSceneImmediate(e){this.on("postrender",e.immediate.onPostRender,e.immediate),this._gsplatSortedEvt=e.on("gsplat:sorted",t=>{this.stats.frame.gsplatSort+=t})}isFullscreen(){return!!document.fullscreenElement}enableFullscreen(e,t,s){e=e||this.graphicsDevice.canvas;let i=function(){t(),document.removeEventListener("fullscreenchange",i)},r=function(){s(),document.removeEventListener("fullscreenerror",r)};t&&document.addEventListener("fullscreenchange",i,!1),s&&document.addEventListener("fullscreenerror",r,!1),e.requestFullscreen?e.requestFullscreen(Element.ALLOW_KEYBOARD_INPUT):s()}disableFullscreen(e){let t=function(){e(),document.removeEventListener("fullscreenchange",t)};e&&document.addEventListener("fullscreenchange",t,!1),document.exitFullscreen()}getSceneUrl(e){let t=this.scenes.find(e);return t?t.url:null}loadScene(e,t){this.scenes.loadScene(e,t)}loadSceneHierarchy(e,t){this.scenes.loadSceneHierarchy(e,t)}loadSceneSettings(e,t){this.scenes.loadSceneSettings(e,t)}};Ua.prototype.renderComposition=function(n){Ns().renderComposition(n)};var df=class{elementInput;keyboard;mouse;touch;gamepads;scriptPrefix;assetPrefix;scriptsOrder;soundManager;physicsWorld;graphicsDevice;lightmapper;batchManager;xr;componentSystems=[];resourceHandlers=[];devtools=!0};var qa=class extends ne{id;extraDataProperties=[];_validProps=null;constructor(e){super(),this.app=e,this.store={},this.schema=[]}addComponent(e,t={}){let s=new this.ComponentType(this,e),i=this.DataType?new this.DataType:{};return this.store[e.guid]={entity:e,data:i},e[this.id]=s,e.c[this.id]=s,this.initializeComponentData(s,t),this.fire("add",e,s),s}removeComponent(e){let t=this.id,s=this.store[e.guid],i=e.c[t];i.fire("beforeremove"),this.fire("beforeremove",e,i),delete this.store[e.guid],e[t]=void 0,delete e.c[t],this.fire("remove",e,s.data)}cloneComponent(e,t){let s=this.store[e.guid];return this.addComponent(t,s.data)}initializeComponentData(e,t={},s){if(s)for(let i=0,r=s.length;i<r;i++){let a=s[i],o,l;typeof a=="object"?(o=a.name,l=a.type):(o=a,l=void 0);let c=t[o];c!==void 0?(l!==void 0&&(c=ND(c,l)),e[o]=c):e.data&&o in e.data&&(e[o]=e.data[o])}else t.enabled!==void 0&&(e.enabled=t.enabled);e.enabled&&e.entity.enabled&&e.onEnable()}getPropertiesOfType(e){let t=[];return(this.schema||[]).forEach(i=>{i&&typeof i=="object"&&i.type===e&&t.push(i)}),t}destroy(){this.off()}};function ND(n,e){if(!n)return n;switch(e){case"rgb":return n instanceof D?n.clone():new D(n[0],n[1],n[2]);case"rgba":return n instanceof D?n.clone():new D(n[0],n[1],n[2],n[3]);case"vec2":return n instanceof J?n.clone():new J(n[0],n[1]);case"vec3":return n instanceof S?n.clone():new S(n[0],n[1],n[2]);case"vec4":return n instanceof F?n.clone():new F(n[0],n[1],n[2],n[3]);case"boolean":case"number":case"string":return n;case"entity":return n;default:throw new Error(`Could not convert unhandled type: ${e}`)}}var ja=class n extends ne{static order=0;system;entity;_enabled=!0;constructor(e,t){super(),this.system=e,this.entity=t,this.system.schema?.length&&!this._accessorsBuilt&&this.buildAccessors(this.system.schema),this.on("set",function(s,i,r){this.fire(`set_${s}`,s,i,r)}),this.on("set_enabled",this.onSetEnabled,this)}static _buildAccessors(e,t){t.forEach(s=>{let i=typeof s=="object"?s.name:s;Object.defineProperty(e,i,{get:function(){return this.data[i]},set:function(r){let a=this.data,o=a[i];a[i]=r,this.fire("set",i,o,r)},configurable:!0})}),e._accessorsBuilt=!0}buildAccessors(e){n._buildAccessors(this,e)}onSetEnabled(e,t,s){t!==s&&this.entity.enabled&&(s?this.onEnable():this.onDisable())}onEnable(){}onDisable(){}onPostStateChange(){}get data(){let e=this.system.store[this.entity.guid];return e?e.data:null}set enabled(e){let t=this._enabled;this._enabled=e,this.fire("set","enabled",t,e)}get enabled(){return this._enabled}};var wm=class{constructor(e,t){this.effect=e,this.inputTarget=t,this.outputTarget=null,this.name=e.constructor.name}},uf=class{constructor(e,t){this.app=e,this.camera=t,this.destinationRenderTarget=null,this.effects=[],this.enabled=!1,this.depthTarget=null,t.on("set:rect",this.onCameraRectChanged,this)}_allocateColorBuffer(e,t){let s=this.camera.rect,i=this.destinationRenderTarget,r=this.app.graphicsDevice,a=Math.floor(s.z*(i?.width??r.width)),o=Math.floor(s.w*(i?.height??r.height));return V.createDataTexture2D(r,t,a,o,e)}_createOffscreenTarget(e,t){let s=this.app.graphicsDevice,r=(this.destinationRenderTarget??s.backBuffer).isColorBufferSrgb(0),a=(t&&s.getRenderableHdrFormat([Le,Ie],!0))??(r?as:q),o=`${this.camera.entity.name}-posteffect-${this.effects.length}`,l=this._allocateColorBuffer(a,o);return new Z({colorBuffer:l,depth:e,stencil:e&&this.app.graphicsDevice.supportsStencil,samples:e?s.samples:1})}_resizeOffscreenTarget(e){let t=e.colorBuffer.format,s=e.colorBuffer.name;e.destroyFrameBuffers(),e.destroyTextureBuffers(),e._colorBuffer=this._allocateColorBuffer(t,s),e._colorBuffers=[e._colorBuffer],e.evaluateDimensions()}_destroyOffscreenTarget(e){e.destroyTextureBuffers(),e.destroy()}addEffect(e){let t=this.effects,s=t.length===0,i=this._createOffscreenTarget(s,e.hdr),r=new wm(e,i);t.push(r),this._sourceTarget=r.inputTarget,t.length>1&&(t[t.length-2].outputTarget=r.inputTarget),this._newPostEffect=e,e.needsDepthBuffer&&this._requestDepthMap(),this.enable(),this._newPostEffect=void 0}removeEffect(e){let t=-1;for(let s=0,i=this.effects.length;s<i;s++)if(this.effects[s].effect===e){t=s;break}t>=0&&(t>0?this.effects[t-1].outputTarget=t+1<this.effects.length?this.effects[t+1].inputTarget:null:this.effects.length>1&&(this.effects[1].inputTarget._depth||(this._destroyOffscreenTarget(this.effects[1].inputTarget),this.effects[1].inputTarget=this._createOffscreenTarget(!0,this.effects[1].hdr),this._sourceTarget=this.effects[1].inputTarget),this.camera.renderTarget=this.effects[1].inputTarget),this._destroyOffscreenTarget(this.effects[t].inputTarget),this.effects.splice(t,1)),this.enabled&&e.needsDepthBuffer&&this._releaseDepthMap(),this.effects.length===0&&this.disable()}_requestDepthMaps(){for(let e=0,t=this.effects.length;e<t;e++){let s=this.effects[e].effect;this._newPostEffect!==s&&s.needsDepthBuffer&&this._requestDepthMap()}}_releaseDepthMaps(){for(let e=0,t=this.effects.length;e<t;e++)this.effects[e].effect.needsDepthBuffer&&this._releaseDepthMap()}_requestDepthMap(){let e=this.app.scene.layers.getLayerById(ke);e&&(e.incrementCounter(),this.camera.requestSceneDepthMap(!0))}_releaseDepthMap(){let e=this.app.scene.layers.getLayerById(ke);e&&(e.decrementCounter(),this.camera.requestSceneDepthMap(!1))}destroy(){for(let e=0,t=this.effects.length;e<t;e++)this.effects[e].inputTarget.destroy();this.effects.length=0,this.disable()}enable(){!this.enabled&&this.effects.length&&(this.enabled=!0,this._requestDepthMaps(),this.app.graphicsDevice.on("resizecanvas",this._onCanvasResized,this),this.destinationRenderTarget=this.camera.renderTarget,this.camera.renderTarget=this.effects[0].inputTarget,this.camera.onPostprocessing=()=>{if(this.enabled){let e=null,t=this.effects.length;if(t)for(let s=0;s<t;s++){let i=this.effects[s],r=i.outputTarget;s===t-1&&(e=this.camera.rect,this.destinationRenderTarget&&(r=this.destinationRenderTarget)),i.effect.render(i.inputTarget,r,e)}}})}disable(){this.enabled&&(this.enabled=!1,this.app.graphicsDevice.off("resizecanvas",this._onCanvasResized,this),this._releaseDepthMaps(),this._destroyOffscreenTarget(this._sourceTarget),this.camera.renderTarget=this.destinationRenderTarget,this.camera.onPostprocessing=null)}_onCanvasResized(e,t){let s=this.camera.rect,i=this.destinationRenderTarget;e=i?.width??e,t=i?.height??t,this.camera.camera.aspectRatio=e*s.z/(t*s.w),this.resizeRenderTargets()}resizeRenderTargets(){let e=this.app.graphicsDevice,t=this.destinationRenderTarget,s=t?.width??e.width,i=t?.height??e.height,r=this.camera.rect,a=Math.floor(r.z*s),o=Math.floor(r.w*i),l=this.effects;for(let c=0,h=l.length;c<h;c++){let f=l[c];(f.inputTarget.width!==a||f.inputTarget.height!==o)&&this._resizeOffscreenTarget(f.inputTarget)}}onCameraRectChanged(e,t,s){this.enabled&&this.resizeRenderTargets()}};var mf=class extends ja{onPostprocessing=null;_renderSceneDepthMap=0;_renderSceneColorMap=0;_sceneDepthMapRequested=!1;_sceneColorMapRequested=!1;_priority=0;_disablePostEffectsLayer=Ta;_camera;_evtLayersChanged=null;_evtLayerAdded=null;_evtLayerRemoved=null;constructor(e,t){super(e,t),this._camera=new ws(e.app.graphicsDevice),this._camera.node=t,this._postEffects=new uf(e.app,this)}setShaderPass(e){let t=Xe.get(this.system.app.graphicsDevice),s=e?t.allocate(e,{isForward:!0}):null;return this._camera.shaderPassInfo=s,s?.index??Ui}getShaderPass(){return this._camera.shaderPassInfo?.name}set framePasses(e){this._camera.framePasses=e||[],this.dirtyLayerCompositionCameras(),this.system.app.scene.updateShaders=!0}get framePasses(){return this._camera.framePasses}get beforePasses(){return this._camera.beforePasses}get afterPasses(){return this._camera.afterPasses}set renderPasses(e){this.framePasses=e}get renderPasses(){return this.framePasses}get shaderParams(){return this._camera.shaderParams}set gammaCorrection(e){this.camera.shaderParams.gammaCorrection=e}get gammaCorrection(){return this.camera.shaderParams.gammaCorrection}set toneMapping(e){this.camera.shaderParams.toneMapping=e}get toneMapping(){return this.camera.shaderParams.toneMapping}set fog(e){this._camera.fogParams=e}get fog(){return this._camera.fogParams}set clippingPlanes(e){this._camera.clippingPlanes=e}get clippingPlanes(){return this._camera.clippingPlanes}set clipIntersection(e){this._camera.clipIntersection=e}get clipIntersection(){return this._camera.clipIntersection}set aperture(e){this._camera.aperture=e}get aperture(){return this._camera.aperture}set aspectRatio(e){this._camera.aspectRatio=e}get aspectRatio(){return this._camera.aspectRatio}set aspectRatioMode(e){this._camera.aspectRatioMode=e}get aspectRatioMode(){return this._camera.aspectRatioMode}set calculateProjection(e){this._camera.calculateProjection=e}get calculateProjection(){return this._camera.calculateProjection}set calculateTransform(e){this._camera.calculateTransform=e}get calculateTransform(){return this._camera.calculateTransform}get camera(){return this._camera}set clearColor(e){this._camera.clearColor=e}get clearColor(){return this._camera.clearColor}setClearColor(e,t){this._camera.setClearColor(e,t)}getClearColor(e){return this._camera.getClearColor(e)}set clearColorBuffer(e){this._camera.clearColorBuffer=e,this.dirtyLayerCompositionCameras()}get clearColorBuffer(){return this._camera.clearColorBuffer}set clearDepth(e){this._camera.clearDepth=e}get clearDepth(){return this._camera.clearDepth}set clearDepthBuffer(e){this._camera.clearDepthBuffer=e,this.dirtyLayerCompositionCameras()}get clearDepthBuffer(){return this._camera.clearDepthBuffer}set clearStencilBuffer(e){this._camera.clearStencilBuffer=e,this.dirtyLayerCompositionCameras()}get clearStencilBuffer(){return this._camera.clearStencilBuffer}set cullFaces(e){this._camera.cullFaces=e}get cullFaces(){return this._camera.cullFaces}set disablePostEffectsLayer(e){this._disablePostEffectsLayer=e,this.dirtyLayerCompositionCameras()}get disablePostEffectsLayer(){return this._disablePostEffectsLayer}set farClip(e){this._camera.farClip=e,this.fire("set:farClip",e)}get farClip(){return this._camera.farClip}set flipFaces(e){this._camera.flipFaces=e}get flipFaces(){return this._camera.flipFaces}set fov(e){this._camera.fov=e}get fov(){return this._camera.fov}get frustum(){return this._camera.frustum}set frustumCulling(e){this._camera.frustumCulling=e}get frustumCulling(){return this._camera.frustumCulling}set reverseZ(e){this._camera.reverseZ=e}get reverseZ(){return this._camera.reverseZ}set horizontalFov(e){this._camera.horizontalFov=e}get horizontalFov(){return this._camera.horizontalFov}set layers(e){let t=this._camera.layers,s=this.system.app.scene;t.forEach(i=>{s.layers.getLayerById(i)?.removeCamera(this)}),this._camera.layers=e,this.enabled&&this.entity.enabled&&e.forEach(i=>{s.layers.getLayerById(i)?.addCamera(this)}),this.fire("set:layers")}get layers(){return this._camera.layers}get layersSet(){return this._camera.layersSet}set jitter(e){this._camera.jitter=e}get jitter(){return this._camera.jitter}set nearClip(e){this._camera.nearClip=e,this.fire("set:nearClip",e)}get nearClip(){return this._camera.nearClip}set orthoHeight(e){this._camera.orthoHeight=e}get orthoHeight(){return this._camera.orthoHeight}get postEffects(){return this._postEffects}get postEffectsEnabled(){return this._postEffects.enabled}set priority(e){this._priority=e,this.dirtyLayerCompositionCameras()}get priority(){return this._priority}set projection(e){this._camera.projection=e}get projection(){return this._camera.projection}get projectionMatrix(){return this._camera.projectionMatrix}set projectionOffset(e){this._camera.projectionOffset=e}get projectionOffset(){return this._camera.projectionOffset}set rect(e){this._camera.rect=e,this.fire("set:rect",this._camera.rect)}get rect(){return this._camera.rect}set renderSceneColorMap(e){e&&!this._sceneColorMapRequested?(this.requestSceneColorMap(!0),this._sceneColorMapRequested=!0):!e&&this._sceneColorMapRequested&&(this.requestSceneColorMap(!1),this._sceneColorMapRequested=!1)}get renderSceneColorMap(){return this._renderSceneColorMap>0}set renderSceneDepthMap(e){e&&!this._sceneDepthMapRequested?(this.requestSceneDepthMap(!0),this._sceneDepthMapRequested=!0):!e&&this._sceneDepthMapRequested&&(this.requestSceneDepthMap(!1),this._sceneDepthMapRequested=!1)}get renderSceneDepthMap(){return this._renderSceneDepthMap>0}get sceneDepthMapHandle(){return this._camera.sceneDepthMapHandle}get sceneColorMapHandle(){return this._camera.sceneColorMapHandle}set sceneColorMapMipmaps(e){this._camera.sceneColorMapMipmaps=e}get sceneColorMapMipmaps(){return this._camera.sceneColorMapMipmaps}set sceneColorMapMipmapFilter(e){this._camera.sceneColorMapMipmapFilter=e}get sceneColorMapMipmapFilter(){return this._camera.sceneColorMapMipmapFilter}set renderTarget(e){this._camera.renderTarget=e,this.dirtyLayerCompositionCameras()}get renderTarget(){return this._camera.renderTarget}set scissorRect(e){this._camera.scissorRect=e}get scissorRect(){return this._camera.scissorRect}set sensitivity(e){this._camera.sensitivity=e}get sensitivity(){return this._camera.sensitivity}set shutter(e){this._camera.shutter=e}get shutter(){return this._camera.shutter}get viewMatrix(){return this._camera.viewMatrix}_enableDepthLayer(e){if(this.layers.find(s=>s===ke)){let s=this.system.app.scene.layers.getLayerById(ke);e?s?.incrementCounter():s?.decrementCounter()}else if(e)return!1;return!0}requestSceneColorMap(e){this._renderSceneColorMap+=e?1:-1;let t=this._enableDepthLayer(e);this.camera._enableRenderPassColorGrab(this.system.app.graphicsDevice,this.renderSceneColorMap),this.system.app.scene.layers.markDirty()}requestSceneDepthMap(e){this._renderSceneDepthMap+=e?1:-1;let t=this._enableDepthLayer(e);this.camera._enableRenderPassDepthGrab(this.system.app.graphicsDevice,this.system.app.renderer,this.renderSceneDepthMap),this.system.app.scene.layers.markDirty()}publishSceneDepthMap(e,t={}){let{flipY:s=!1}=t,{sceneDepthMapLinear:i,sceneDepthMapPacked:r,sceneDepthMapReciprocal:a}=this._camera.shaderParams;this._camera.publishSceneDepthMap(e,this.system.app.graphicsDevice.renderVersion,i,r,a,s)}dirtyLayerCompositionCameras(){let e=this.system.app.scene.layers;e._dirty=!0}screenToWorld(e,t,s,i,r,a){let{clientRect:o}=this.system.app.graphicsDevice;return this._camera.screenToWorld(e,t,s,r??o.width,a??o.height,i)}worldToScreen(e,t,s,i){let{clientRect:r}=this.system.app.graphicsDevice;return this._camera.worldToScreen(e,s??r.width,i??r.height,t)}onAppPrerender(){this._camera._viewMatDirty=!0,this._camera._viewProjMatDirty=!0}addCameraToLayers(){let e=this.layers;for(let t=0;t<e.length;t++){let s=this.system.app.scene.layers.getLayerById(e[t]);s&&s.addCamera(this)}}removeCameraFromLayers(){let e=this.layers;for(let t=0;t<e.length;t++){let s=this.system.app.scene.layers.getLayerById(e[t]);s&&s.removeCamera(this)}}onLayersChanged(e,t){this.addCameraToLayers(),this._evtLayerAdded?.off(),this._evtLayerAdded=t.on("add",this.onLayerAdded,this),this._evtLayerRemoved?.off(),this._evtLayerRemoved=t.on("remove",this.onLayerRemoved,this)}onLayerAdded(e){this.layers.indexOf(e.id)<0||e.addCamera(this)}onLayerRemoved(e){this.layers.indexOf(e.id)<0||e.removeCamera(this)}onEnable(){let e=this.system.app.scene,t=e.layers;this.system.addCamera(this),this._evtLayersChanged?.off(),this._evtLayersChanged=e.on("set:layers",this.onLayersChanged,this),t&&(this._evtLayerAdded?.off(),this._evtLayerAdded=t.on("add",this.onLayerAdded,this),this._evtLayerRemoved?.off(),this._evtLayerRemoved=t.on("remove",this.onLayerRemoved,this)),this.enabled&&this.entity.enabled&&this.addCameraToLayers(),this.postEffects.enable()}onDisable(){let t=this.system.app.scene.layers;this.postEffects.disable(),this.removeCameraFromLayers(),this._evtLayersChanged?.off(),this._evtLayersChanged=null,t&&(this._evtLayerAdded?.off(),this._evtLayerAdded=null,this._evtLayerRemoved?.off(),this._evtLayerRemoved=null),this.system.removeCamera(this)}onBeforeRemove(){this.onDisable(),this.off(),this.camera.destroy()}calculateAspectRatio(e){return this._camera.calculateAspectRatio(e)}startXr(e,t,s){this.system.app.xr.start(this,e,t,s)}endXr(e){let t=this.system.app.xr;if(t?.camera!==this.entity){e&&e(new Error("Camera is not in XR"));return}t.end(e)}copy(e){this.aperture=e.aperture,this.aspectRatio=e.aspectRatio,this.aspectRatioMode=e.aspectRatioMode,this.calculateProjection=e.calculateProjection,this.calculateTransform=e.calculateTransform,this.clearColor=e.clearColor,this._camera._clearColors=null,e._camera._clearColors?.forEach((t,s)=>this.setClearColor(s,t)),this.clearColorBuffer=e.clearColorBuffer,this.clearDepthBuffer=e.clearDepthBuffer,this.clearStencilBuffer=e.clearStencilBuffer,this.cullFaces=e.cullFaces,this.disablePostEffectsLayer=e.disablePostEffectsLayer,this.farClip=e.farClip,this.flipFaces=e.flipFaces,this.fov=e.fov,this.frustumCulling=e.frustumCulling,this.horizontalFov=e.horizontalFov,this.reverseZ=e.reverseZ,this.layers=e.layers,this.nearClip=e.nearClip,this.orthoHeight=e.orthoHeight,this.priority=e.priority,this.projection=e.projection,this.projectionOffset=e.projectionOffset,this.rect=e.rect,this.renderTarget=e.renderTarget,this.scissorRect=e.scissorRect,this.sensitivity=e.sensitivity,this.shutter=e.shutter}};var pf=["aspectRatio","aspectRatioMode","calculateProjection","calculateTransform","clearColor","clearColorBuffer","clearDepth","clearDepthBuffer","clearStencilBuffer","clipIntersection","clippingPlanes","renderSceneColorMap","renderSceneDepthMap","sceneColorMapMipmaps","sceneColorMapMipmapFilter","cullFaces","farClip","flipFaces","fog","fov","frustumCulling","horizontalFov","layers","renderTarget","nearClip","orthoHeight","projection","projectionOffset","priority","rect","reverseZ","scissorRect","aperture","shutter","sensitivity","gammaCorrection","toneMapping"],_f=class extends qa{cameras=[];constructor(e){super(e),this.id="camera",this.ComponentType=mf,this.on("beforeremove",this.onBeforeRemove,this),this.app.on("prerender",this.onAppPrerender,this)}initializeComponentData(e,t){for(let s=0;s<pf.length;s++){let i=pf[s];if(t.hasOwnProperty(i)){let r=t[i];switch(i){case"rect":case"scissorRect":Array.isArray(r)?e[i]=new F(r[0],r[1],r[2],r[3]):e[i]=r;break;case"clearColor":Array.isArray(r)?e[i]=new D(r[0],r[1],r[2],r[3]):e[i]=r;break;case"projectionOffset":Array.isArray(r)?e[i]=new J(r[0],r[1]):e[i]=r;break;default:e[i]=r;break}}}super.initializeComponentData(e,t)}cloneComponent(e,t){let s=e.camera,i={enabled:s.enabled};for(let a=0;a<pf.length;a++){let o=pf[a];i[o]=s[o]}i.clippingPlanes=s._camera._clipPlanes.assigned;let r=this.addComponent(t,i);return s._camera._clearColors?.forEach((a,o)=>r.setClearColor(o,a)),r}onBeforeRemove(e,t){this.removeCamera(t),t.onBeforeRemove()}onAppPrerender(){for(let e=0,t=this.cameras.length;e<t;e++)this.cameras[e].onAppPrerender()}addCamera(e){this.cameras.push(e),Zo(this.cameras)}removeCamera(e){let t=this.cameras.indexOf(e);t>=0&&(this.cameras.splice(t,1),Zo(this.cameras))}destroy(){this.app.off("prerender",this.onAppPrerender,this),super.destroy()}};var br=["type","color","intensity","luminance","shape","affectSpecularity","castShadows","shadowDistance","shadowBounds","shadowIntensity","shadowResolution","shadowBias","numCascades","cascadeBlend","bakeNumSamples","bakeArea","cascadeDistribution","normalOffsetBias","range","innerConeAngle","outerConeAngle","falloffMode","shadowType","vsmBlurSize","vsmBlurMode","vsmBias","cookieAsset","cookie","cookieIntensity","cookieFalloff","cookieChannel","cookieAngle","cookieScale","cookieOffset","shadowUpdateMode","mask","affectDynamic","affectLightmapped","bake","bakeDir","isStatic","layers","penumbraSize","penumbraFalloff","shadowSamples","shadowBlockerSamples","volumetricScattering"],gf=class extends ja{_light;_evtLayersChanged=null;_evtLayerAdded=null;_evtLayerRemoved=null;_cookieAsset=null;_cookieAssetId=null;_cookieAssetAdd=!1;_cookieMatrix=null;_shadowBias=.05;_cookieAngle=0;_cookieScale=null;_castShadows=!1;_affectSpecularity=!0;_affectDynamic=!0;_affectLightmapped=!1;_bake=!1;_layers=[bi];_type="directional";constructor(e,t){super(e,t),this._light=new sh(e.app.graphicsDevice,e.app.scene.clusteredLightingEnabled),this._light._node=t,this._light.setColor(1,1,1)}get light(){return this._light}set type(e){this._type!==e&&(this.removeLightFromLayers(),this._type=e,this._light.type=cg[e],this.refreshProperties())}get type(){return this._type}set color(e){this._light.setColor(e)}get color(){return this._light.getColor()}set intensity(e){this._light.intensity=e}get intensity(){return this._light.intensity}set luminance(e){this._light.luminance=e}get luminance(){return this._light.luminance}set shape(e){this._light.shape=e}get shape(){return this._light.shape}set affectSpecularity(e){this._affectSpecularity=e,this._light.affectSpecularity=e}get affectSpecularity(){return this._affectSpecularity}set castShadows(e){this._castShadows=e,this._light.castShadows=e}get castShadows(){return this._castShadows}set shadowDistance(e){this._light.shadowDistance=e}get shadowDistance(){return this._light.shadowDistance}set shadowBounds(e){this._light.shadowBounds=e}get shadowBounds(){return this._light.shadowBounds}set shadowIntensity(e){this._light.shadowIntensity=e}get shadowIntensity(){return this._light.shadowIntensity}set volumetricScattering(e){this._light.volumetricScattering=e}get volumetricScattering(){return this._light.volumetricScattering}set shadowResolution(e){this._light.shadowResolution=e}get shadowResolution(){return this._light.shadowResolution}set shadowBias(e){this._shadowBias=e,this._light.shadowBias=-.01*R.clamp(e,0,1)}get shadowBias(){return this._shadowBias}set numCascades(e){this._light.numCascades=R.clamp(Math.floor(e),1,4)}get numCascades(){return this._light.numCascades}set cascadeBlend(e){this._light.cascadeBlend=R.clamp(e,0,1)}get cascadeBlend(){return this._light.cascadeBlend}set bakeNumSamples(e){this._light.bakeNumSamples=R.clamp(Math.floor(e),1,255)}get bakeNumSamples(){return this._light.bakeNumSamples}set bakeArea(e){this._light.bakeArea=R.clamp(e,0,180)}get bakeArea(){return this._light.bakeArea}set cascadeDistribution(e){this._light.cascadeDistribution=R.clamp(e,0,1)}get cascadeDistribution(){return this._light.cascadeDistribution}set normalOffsetBias(e){this._light.normalOffsetBias=R.clamp(e,0,1)}get normalOffsetBias(){return this._light.normalOffsetBias}set range(e){this._light.attenuationEnd=e}get range(){return this._light.attenuationEnd}set innerConeAngle(e){this._light.innerConeAngle=e}get innerConeAngle(){return this._light.innerConeAngle}set outerConeAngle(e){this._light.outerConeAngle=e}get outerConeAngle(){return this._light.outerConeAngle}set falloffMode(e){this._light.falloffMode=e}get falloffMode(){return this._light.falloffMode}set shadowType(e){this._light.shadowType=e}get shadowType(){return this._light.shadowType}set vsmBlurSize(e){this._light.vsmBlurSize=e}get vsmBlurSize(){return this._light.vsmBlurSize}set vsmBlurMode(e){this._light.vsmBlurMode=e}get vsmBlurMode(){return this._light.vsmBlurMode}set vsmBias(e){this._light.vsmBias=R.clamp(e,0,1)}get vsmBias(){return this._light.vsmBias}set cookieAsset(e){if(!(this._cookieAssetId&&(e instanceof Rt&&e.id===this._cookieAssetId||e===this._cookieAssetId))){if(this.onCookieAssetRemove(),this._cookieAssetId=null,e instanceof Rt)this._cookieAssetId=e.id,this.onCookieAssetAdd(e);else if(typeof e=="number"){this._cookieAssetId=e;let t=this.system.app.assets.get(e);t?this.onCookieAssetAdd(t):(this._cookieAssetAdd=!0,this.system.app.assets.on(`add:${this._cookieAssetId}`,this.onCookieAssetAdd,this))}}}get cookieAsset(){return this._cookieAssetId}set cookie(e){this._light.cookie=e}get cookie(){return this._light.cookie}set cookieIntensity(e){this._light.cookieIntensity=R.clamp(e,0,1)}get cookieIntensity(){return this._light.cookieIntensity}set cookieFalloff(e){this._light.cookieFalloff=e}get cookieFalloff(){return this._light.cookieFalloff}set cookieChannel(e){this._light.cookieChannel=e}get cookieChannel(){return this._light.cookieChannel}set cookieAngle(e){if(this._cookieAngle!==e)if(this._cookieAngle=e,e!==0||this._cookieScale!==null){this._cookieMatrix||(this._cookieMatrix=new F);let t=1,s=1;this._cookieScale&&(t=this._cookieScale.x,s=this._cookieScale.y);let i=Math.cos(e*R.DEG_TO_RAD),r=Math.sin(e*R.DEG_TO_RAD);this._cookieMatrix.set(i/t,-r/t,r/s,i/s),this._light.cookieTransform=this._cookieMatrix}else this._light.cookieTransform=null}get cookieAngle(){return this._cookieAngle}set cookieScale(e){if(this._cookieScale=e,e!==null||this._cookieAngle!==0){this._cookieMatrix||(this._cookieMatrix=new F);let t=e?e.x:1,s=e?e.y:1,i=Math.cos(this._cookieAngle*R.DEG_TO_RAD),r=Math.sin(this._cookieAngle*R.DEG_TO_RAD);this._cookieMatrix.set(i/t,-r/t,r/s,i/s),this._light.cookieTransform=this._cookieMatrix}else this._light.cookieTransform=null}get cookieScale(){return this._cookieScale}set cookieOffset(e){this._light.cookieOffset=e}get cookieOffset(){return this._light.cookieOffset}set shadowUpdateMode(e){this._light.shadowUpdateMode=e}get shadowUpdateMode(){return this._light.shadowUpdateMode}set mask(e){this._light.mask=e}get mask(){return this._light.mask}set affectDynamic(e){this._affectDynamic!==e&&(this._affectDynamic=e,e?this._light.mask|=Se:this._light.mask&=~Se,this._light.layersDirty())}get affectDynamic(){return this._affectDynamic}set affectLightmapped(e){this._affectLightmapped!==e&&(this._affectLightmapped=e,e?(this._light.mask|=Ve,this._bake&&(this._light.mask&=~We)):(this._light.mask&=~Ve,this._bake&&(this._light.mask|=We)))}get affectLightmapped(){return this._affectLightmapped}set bake(e){this._bake!==e&&(this._bake=e,e?(this._light.mask|=We,this._affectLightmapped&&(this._light.mask&=~Ve)):(this._light.mask&=~We,this._affectLightmapped&&(this._light.mask|=Ve)),this._light.layersDirty())}get bake(){return this._bake}set bakeDir(e){this._light.bakeDir=e}get bakeDir(){return this._light.bakeDir}set isStatic(e){this._light.isStatic=e}get isStatic(){return this._light.isStatic}set layers(e){let t=this._layers;for(let s=0;s<t.length;s++){let i=this.system.app.scene.layers.getLayerById(t[s]);i&&(i.removeLight(this),this._light.removeLayer(i))}this._layers=e;for(let s=0;s<e.length;s++){let i=this.system.app.scene.layers.getLayerById(e[s]);i&&this.enabled&&this.entity.enabled&&(i.addLight(this),this._light.addLayer(i))}}get layers(){return this._layers}set shadowUpdateOverrides(e){this._light.shadowUpdateOverrides=e}get shadowUpdateOverrides(){return this._light.shadowUpdateOverrides}set shadowSamples(e){this._light.shadowSamples=e}get shadowSamples(){return this._light.shadowSamples}set shadowBlockerSamples(e){this._light.shadowBlockerSamples=e}get shadowBlockerSamples(){return this._light.shadowBlockerSamples}set penumbraSize(e){this._light.penumbraSize=e}get penumbraSize(){return this._light.penumbraSize}set penumbraFalloff(e){this._light.penumbraFalloff=e}get penumbraFalloff(){return this._light.penumbraFalloff}addLightToLayers(){for(let e=0;e<this._layers.length;e++){let t=this.system.app.scene.layers.getLayerById(this._layers[e]);t&&(t.addLight(this),this._light.addLayer(t))}}removeLightFromLayers(){for(let e=0;e<this._layers.length;e++){let t=this.system.app.scene.layers.getLayerById(this._layers[e]);t&&(t.removeLight(this),this._light.removeLayer(t))}}onLayersChanged(e,t){this.enabled&&this.entity.enabled&&this.addLightToLayers(),this._evtLayerAdded?.off(),this._evtLayerAdded=t.on("add",this.onLayerAdded,this),this._evtLayerRemoved?.off(),this._evtLayerRemoved=t.on("remove",this.onLayerRemoved,this)}onLayerAdded(e){this._layers.indexOf(e.id)>=0&&this.enabled&&this.entity.enabled&&(e.addLight(this),this._light.addLayer(e))}onLayerRemoved(e){this._layers.indexOf(e.id)>=0&&(e.removeLight(this),this._light.removeLayer(e))}refreshProperties(){for(let e=0;e<br.length;e++){let t=br[e];this[t]=this[t]}this.enabled&&this.entity.enabled&&this.onEnable()}onCookieAssetSet(){let e=!1;this._cookieAsset.type==="cubemap"&&!this._cookieAsset.loadFaces&&(this._cookieAsset.loadFaces=!0,e=!0),(!this._cookieAsset.resource||e)&&this.system.app.assets.load(this._cookieAsset),this._cookieAsset.resource&&this.onCookieAssetLoad()}onCookieAssetAdd(e){this._cookieAssetId===e.id&&(this._cookieAsset=e,this._light.enabled&&this.onCookieAssetSet(),this._cookieAsset.on("load",this.onCookieAssetLoad,this),this._cookieAsset.on("remove",this.onCookieAssetRemove,this))}onCookieAssetLoad(){!this._cookieAsset||!this._cookieAsset.resource||(this.cookie=this._cookieAsset.resource)}onCookieAssetRemove(){this._cookieAssetId&&(this._cookieAssetAdd&&(this.system.app.assets.off(`add:${this._cookieAssetId}`,this.onCookieAssetAdd,this),this._cookieAssetAdd=!1),this._cookieAsset&&(this._cookieAsset.off("load",this.onCookieAssetLoad,this),this._cookieAsset.off("remove",this.onCookieAssetRemove,this),this._cookieAsset=null),this.cookie=null)}onEnable(){let e=this.system.app.scene,t=e.layers;this._light.enabled=!0,this._evtLayersChanged?.off(),this._evtLayersChanged=e.on("set:layers",this.onLayersChanged,this),t&&(this._evtLayerAdded?.off(),this._evtLayerAdded=t.on("add",this.onLayerAdded,this),this._evtLayerRemoved?.off(),this._evtLayerRemoved=t.on("remove",this.onLayerRemoved,this)),this.enabled&&this.entity.enabled&&this.addLightToLayers(),this._cookieAsset&&!this.cookie&&this.onCookieAssetSet()}onDisable(){let t=this.system.app.scene.layers;this._light.enabled=!1,this._evtLayersChanged?.off(),this._evtLayersChanged=null,t&&(this._evtLayerAdded?.off(),this._evtLayerAdded=null,this._evtLayerRemoved?.off(),this._evtLayerRemoved=null),this.removeLightFromLayers()}onBeforeRemove(){this.onDisable(),this._light.destroy(),this.cookieAsset=null}};var Sf=class extends qa{constructor(e){super(e),this.id="light",this.ComponentType=gf,this.extraDataProperties=["enable"],this.on("beforeremove",this.onBeforeRemove,this)}initializeComponentData(e,t){let s={...t};s.layers&&Array.isArray(s.layers)&&(s.layers=s.layers.slice(0)),s.color&&Array.isArray(s.color)&&(s.color=new D(s.color[0],s.color[1],s.color[2])),s.cookieOffset&&s.cookieOffset instanceof Array&&(s.cookieOffset=new J(s.cookieOffset[0],s.cookieOffset[1])),s.cookieScale&&s.cookieScale instanceof Array&&(s.cookieScale=new J(s.cookieScale[0],s.cookieScale[1])),s.hasOwnProperty("enable")&&(console.warn("WARNING: enable: Property is deprecated. Set enabled property instead."),s.enabled=s.enable);for(let i=0;i<br.length;i++){let r=br[i];s.hasOwnProperty(r)&&(e[r]=s[r])}super.initializeComponentData(e,s)}onBeforeRemove(e,t){t.onBeforeRemove()}cloneComponent(e,t){let s=e.light,i={enabled:s.enabled};for(let r=0;r<br.length;r++){let a=br[r],o=s[a];o&&o.clone?i[a]=o.clone():i[a]=o}return this.addComponent(t,i)}};var $a="none",Ka="lighting",Mm="combine",un="scene";var BD="output",IA=[un,"hdr","ldr",BD],dt="depth",Zi="prepassDepth",Za="sceneColorHalf",Tf="sceneColorGrab",Ef="sceneTarget";var wA=`
	uniform sampler2D bloomTexture;
	uniform float bloomIntensity;
	vec3 dBloom;
	vec3 applyBloom(vec3 color, vec2 uv) {
		dBloom = texture2DLod(bloomTexture, uv, 0.0).rgb;
		return color + dBloom * bloomIntensity;
	}
	vec3 debugBloom() {
		return dBloom * bloomIntensity;
	}
`;var MA=`
	var bloomTexture: texture_2d<f32>;
	var bloomTextureSampler: sampler;
	uniform bloomIntensity: f32;
	var<private> dBloom: vec3f;
	fn applyBloom(color: vec3f, uv: vec2f) -> vec3f {
		dBloom = textureSampleLevel(bloomTexture, bloomTextureSampler, uv, 0.0).rgb;
		return color + dBloom * uniform.bloomIntensity;
	}
	fn debugBloom() -> vec3f {
		return dBloom * uniform.bloomIntensity;
	}
`;var bA=n=>n.charAt(0).toUpperCase()+n.slice(1),UD=0,De=class n{device;enabled=!0;cameraFrame=null;_uid=UD++;_id;_slot;_glsl;_wgsl;_debugViews;_chunkName;_entryPoint;_requires;_defines=new Map;_definesVersion=0;_uniforms=new Map;constructor(e,t,s={}){this.device=e,this._id=t,this._slot=s.slot??null,this._glsl=s.glsl??null,this._wgsl=s.wgsl??null,this._debugViews=s.debugViews??[],this._chunkName=s.chunkName??null,this._entryPoint=s.entryPoint??null,this._requires=s.requires??[]}get id(){return this._id}get slot(){return this._slot}get glsl(){return this._glsl}get wgsl(){return this._wgsl}get debugViews(){return this._debugViews}get chunkName(){return this._chunkName??`compose${bA(this.id)}PS`}get entryPoint(){return this._entryPoint??`apply${bA(this.id)}`}get defineName(){return this.id.replace(/([a-z0-9])([A-Z])/g,"$1_$2").toUpperCase()}get requires(){return this._requires}get _ownsPasses(){return this.createPasses!==n.prototype.createPasses}get active(){return this.enabled}getChunk(e){return e===b?this._wgsl:this._glsl}setDefine(e,t){let s=this._defines;t===!1||t===null||t===void 0?s.delete(e)&&this._definesVersion++:s.get(e)!==t&&(s.set(e,t),this._definesVersion++)}createPasses(e,t){}destroyPasses(){}buildKey(){return""}resolveScene(e){}get cameraJitter(){return 0}get rendersSky(){return!1}get cameraExposureScale(){return 1}setUniform(e,t){let s=this._uniforms.get(e);s||(s={scopeId:this.device.scope.resolve(e),value:null},this._uniforms.set(e,s)),s.value=t}_bindUniforms(){for(let e of this._uniforms.values())e.scopeId.setValue(e.value)}update(){}frameUpdate(e){}destroy(){this.cameraFrame?.removeEffect(this),this.destroyPasses(),this.device=null}_attach(e){this.cameraFrame=e}_detach(){this.cameraFrame=null}};var FA=`
uniform sampler2D sourceTexture;
uniform vec2 sourceInvResolution;
varying vec2 uv0;
#ifdef PREMULTIPLY
	uniform sampler2D premultiplyTexture;
#endif
#ifdef PREFILTER
	uniform vec2 prefilterThresholdKnee;
#endif
void main()
{
	vec3 e = texture2D (sourceTexture, uv0).rgb;
	#ifdef BOXFILTER
		vec3 value = e;
		#ifdef PREMULTIPLY
			float premultiply = texture2D(premultiplyTexture, uv0).{PREMULTIPLY_SRC_CHANNEL};
			value *= vec3(premultiply);
		#endif
	#else
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 b = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y + 2.0 * y)).rgb;
		vec3 c = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 d = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y)).rgb;
		vec3 f = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y)).rgb;
		vec3 g = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 h = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y - 2.0 * y)).rgb;
		vec3 i = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 j = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 k = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 l = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 m = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.125;
		value += (a + c + g + i) * 0.03125;
		value += (b + d + f + h) * 0.0625;
		value += (j + k + l + m) * 0.125;
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, vec3(0.0));
	#endif
	#ifdef PREFILTER
		float luminance = max(value.r, max(value.g, value.b));
		float threshold = prefilterThresholdKnee.x;
		float knee = prefilterThresholdKnee.y;
		float soft = clamp(luminance - threshold + knee, 0.0, 2.0 * knee);
		soft = soft * soft / (4.0 * knee + 1e-4);
		value *= clamp(max(soft, luminance - threshold) / max(luminance, 1e-4), 0.0, 1.0);
	#endif
	gl_FragColor = vec4(value, 1.0);
}
`;var OA=`
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
varying uv0: vec2f;
#ifdef PREMULTIPLY
	var premultiplyTexture: texture_2d<f32>;
	var premultiplyTextureSampler: sampler;
#endif
#ifdef PREFILTER
	uniform prefilterThresholdKnee: vec2f;
#endif
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, input.uv0).rgb);
	#ifdef BOXFILTER
		var value: half3 = e;
		#ifdef PREMULTIPLY
			let premultiply: half = half(textureSample(premultiplyTexture, premultiplyTextureSampler, input.uv0).{PREMULTIPLY_SRC_CHANNEL});
			value *= premultiply;
		#endif
	#else
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y + 2.0 * y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y - 2.0 * y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let j: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let k: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let l: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let m: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.125);
		value += (a + c + g + i) * half(0.03125);
		value += (b + d + f + h) * half(0.0625);
		value += (j + k + l + m) * half(0.125);
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, half3(0.0));
	#endif
	#ifdef PREFILTER
		let luminance: half = max(value.r, max(value.g, value.b));
		let threshold: half = half(uniform.prefilterThresholdKnee.x);
		let knee: half = half(uniform.prefilterThresholdKnee.y);
		var soft: half = clamp(luminance - threshold + knee, half(0.0), half(2.0) * knee);
		soft = soft * soft / (half(4.0) * knee + half(1e-4));
		value *= clamp(max(soft, luminance - threshold) / max(luminance, half(1e-4)), half(0.0), half(1.0));
	#endif
	output.color = vec4f(vec3f(value), 1.0);
	return output;
}
`;var Qi=class extends _e{constructor(e,t,s={}){super(e),this.sourceTexture=t,this.premultiplyTexture=s.premultiplyTexture,this.prefilter=s.prefilter??!1,this.prefilterThreshold=0,this.prefilterKnee=0,I.get(e,L).set("downsamplePS",FA),I.get(e,b).set("downsamplePS",OA);let i=s.boxFilter??!1,r=`${i?"Box":""}-${s.premultiplyTexture?"Premultiply":""}-${s.premultiplySrcChannel??""}-${s.removeInvalid?"RemoveInvalid":""}-${this.prefilter?"Prefilter":""}`,a=new Map;i&&a.set("BOXFILTER",""),s.premultiplyTexture&&a.set("PREMULTIPLY",""),s.removeInvalid&&a.set("REMOVE_INVALID",""),this.prefilter&&a.set("PREFILTER",""),a.set("{PREMULTIPLY_SRC_CHANNEL}",s.premultiplySrcChannel??"x"),this.shader=W.createShader(e,{uniqueName:`DownSampleShader:${r}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"downsamplePS",fragmentDefines:a}),this.sourceTextureId=e.scope.resolve("sourceTexture"),this.premultiplyTextureId=e.scope.resolve("premultiplyTexture"),this.sourceInvResolutionId=e.scope.resolve("sourceInvResolution"),this.sourceInvResolutionValue=new Float32Array(2),this.prefilterThresholdKneeId=e.scope.resolve("prefilterThresholdKnee"),this.prefilterThresholdKneeValue=new Float32Array(2)}setSourceTexture(e){this.sourceTexture=e,this.resizeSource=e}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.premultiplyTexture&&this.premultiplyTextureId.setValue(this.premultiplyTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),this.prefilter&&(this.prefilterThresholdKneeValue[0]=this.prefilterThreshold,this.prefilterThresholdKneeValue[1]=this.prefilterKnee,this.prefilterThresholdKneeId.setValue(this.prefilterThresholdKneeValue)),super.execute()}};var NA=`
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	varying vec2 uv0;
	void main()
	{
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 b = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y + y)).rgb;
		vec3 c = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 d = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y)).rgb;
		vec3 e = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y)).rgb;
		vec3 f = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y)).rgb;
		vec3 g = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 h = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y - y)).rgb;
		vec3 i = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.25;
		value += (b + d + f + h) * 0.125;
		value += (a + c + g + i) * 0.0625;
		gl_FragColor = vec4(value, 1.0);
	}
`;var BA=`
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	uniform sourceInvResolution: vec2f;
	varying uv0: vec2f;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y + y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y)).rgb);
		let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y - y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.25);
		value += (b + d + f + h) * half(0.125);
		value += (a + c + g + i) * half(0.0625);
		output.color = vec4f(vec3f(value), 1.0);
		return output;
	}
`;var xf=class extends _e{constructor(e,t){super(e),this.sourceTexture=t,I.get(e,L).set("upsamplePS",NA),I.get(e,b).set("upsamplePS",BA),this.shader=W.createShader(e,{uniqueName:"UpSampleShader",attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"upsamplePS"}),this.sourceTextureId=e.scope.resolve("sourceTexture"),this.sourceInvResolutionId=e.scope.resolve("sourceInvResolution"),this.sourceInvResolutionValue=new Float32Array(2)}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}};var vf=class extends Fe{bloomTexture;blurLevel=16;threshold=0;bloomRenderTarget;textureFormat;renderTargets=[];prefilterPass=null;_firstPass=null;_removeInvalid;_prefilterEnabled=!1;constructor(e,t,s,i={}){super(e),this._sourceTexture=t,this.textureFormat=s,this._removeInvalid=i.removeInvalid??!1,this.bloomRenderTarget=this.createRenderTarget(0),this.bloomTexture=this.bloomRenderTarget.colorBuffer}destroy(){this.destroyRenderPasses(),this.destroyRenderTargets(1),this.bloomRenderTarget?.destroyTextureBuffers(),this.bloomRenderTarget?.destroy(),this.bloomRenderTarget=null,this.bloomTexture=null,super.destroy()}destroyRenderTargets(e=0){for(let t=e;t<this.renderTargets.length;t++){let s=this.renderTargets[t];s.destroyTextureBuffers(),s.destroy()}this.renderTargets.length=0}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0,this.prefilterPass=null,this._firstPass=null}setSourceTexture(e){this._sourceTexture=e,this._firstPass?.setSourceTexture(e)}createRenderTarget(e){return new Z({depth:!1,colorBuffer:new V(this.device,{name:`BloomTexture${e}`,width:1,height:1,format:this.textureFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})})}createRenderTargets(e){for(let t=0;t<e;t++){let s=t===0?this.bloomRenderTarget:this.createRenderTarget(t);this.renderTargets.push(s)}}calcMipLevels(e,t,s){let i=Math.min(e,t);return Math.floor(Math.log2(i)-Math.log2(s))}createRenderPasses(e){let t=this.device,s=this.threshold>0;this._prefilterEnabled=s;let i=this._sourceTexture;for(let r=0;r<e;r++){let a=new Qi(t,i,{prefilter:s&&r===0,removeInvalid:this._removeInvalid&&r===0});r===0&&(this._firstPass=a),a.prefilter&&(this.prefilterPass=a);let o=this.renderTargets[r];a.init(o,{resizeSource:i,scaleX:.5,scaleY:.5}),a.setClearColor(D.BLACK),this.beforePasses.push(a),i=o.colorBuffer}i=this.renderTargets[e-1].colorBuffer;for(let r=e-2;r>=0;r--){let a=new xf(t,i),o=this.renderTargets[r];a.init(o),a.blendState=se.ADDBLEND,this.beforePasses.push(a),i=o.colorBuffer}}onDisable(){this.renderTargets[0]?.resize(1,1),this.destroyRenderPasses(),this.destroyRenderTargets(1)}frameUpdate(){super.frameUpdate();let e=this.calcMipLevels(this._sourceTexture.width,this._sourceTexture.height,1),t=R.clamp(e,1,this.blurLevel);(this.renderTargets.length!==t||this._prefilterEnabled!==this.threshold>0)&&(this.destroyRenderPasses(),this.destroyRenderTargets(1),this.createRenderTargets(t),this.createRenderPasses(t)),this.prefilterPass&&(this.prefilterPass.prefilterThreshold=this.threshold,this.prefilterPass.prefilterKnee=this.threshold*.5)}};var kD=[Za],VD=[],Cf=class extends De{intensity=0;blurLevel=16;threshold=0;highQuality=!1;_pass=null;_fullResolution=!1;constructor(e){super(e,"bloom",{slot:"hdr",glsl:wA,wgsl:MA,debugViews:["bloom"]})}get active(){return this.enabled&&this.intensity>0&&this.cameraFrame?.hdrFormat!==q}get requires(){return this.highQuality?VD:kD}createPasses(e,t){this._fullResolution=this.highQuality,this._pass=new vf(this.device,e.sceneColorHalf??null,this.cameraFrame.hdrFormat,{removeInvalid:this._fullResolution}),t.postResolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._fullResolution=!1}update(){let e=this._pass;e.blurLevel=this._fullResolution?this.blurLevel+1:this.blurLevel,e.threshold=this.threshold,this.setUniform("bloomTexture",e.bloomTexture),this.setUniform("bloomIntensity",this.intensity)}frameUpdate(e){this._fullResolution&&this._pass.setSourceTexture(e.sceneTexture)}};var UA=`
	uniform float sharpness;
	#ifdef CAS_HDR
		#include "reversibleTonemapPS"
		vec3 toSDR(vec3 c) { return reversibleTonemap(c); }
		vec3 toHDR(vec3 c) { return reversibleTonemapInverse(c); }
	#else
		vec3 toSDR(vec3 c) { return c; }
		vec3 toHDR(vec3 c) { return c; }
	#endif
	vec4 applyCas(vec4 scene, vec2 uv) {
		float x = sceneTextureSize.z;
		float y = sceneTextureSize.w;
		vec3 a = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, -y), 0.0).rgb);
		vec3 b = toSDR(texture2DLod(sceneTexture, uv + vec2(-x, 0.0), 0.0).rgb);
		vec3 c = toSDR(scene.rgb);
		vec3 d = toSDR(texture2DLod(sceneTexture, uv + vec2(x, 0.0), 0.0).rgb);
		vec3 e = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, y), 0.0).rgb);
		float min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
		float max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
		float sharpening_amount = sqrt(min(1.0 - max_g, min_g) / max(max_g, 1e-4));
		float w = sharpening_amount * sharpness;
		vec3 res = (w * (a + b + d + e) + c) / (4.0 * w + 1.0);
		res = max(res, 0.0);
		return vec4(toHDR(res), scene.a);
	}
`;var kA=`
	uniform sharpness: f32;
	#ifdef CAS_HDR
		#include "reversibleTonemapPS"
		fn toSDR(c: vec3f) -> vec3f { return reversibleTonemap(c); }
		fn toHDR(c: vec3f) -> vec3f { return reversibleTonemapInverse(c); }
	#else
		fn toSDR(c: vec3f) -> vec3f { return c; }
		fn toHDR(c: vec3f) -> vec3f { return c; }
	#endif
	fn applyCas(scene: vec4f, uv: vec2f) -> vec4f {
		let x = uniform.sceneTextureSize.z;
		let y = uniform.sceneTextureSize.w;
		let a: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, -y), 0.0).rgb));
		let b: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(-x, 0.0), 0.0).rgb));
		let c: half3 = half3(toSDR(scene.rgb));
		let d: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(x, 0.0), 0.0).rgb));
		let e: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, y), 0.0).rgb));
		let min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
		let max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
		let sharpening_amount = sqrt(min(half(1.0) - max_g, min_g) / max(max_g, half(1e-4)));
		let w = sharpening_amount * half(uniform.sharpness);
		var res = (w * (a + b + d + e) + c) / (half(4.0) * w + half(1.0));
		res = max(res, half3(0.0));
		return vec4f(toHDR(vec3f(res)), scene.a);
	}
`;var Af=class extends De{sharpness=0;constructor(e){super(e,"cas",{slot:un,glsl:UA,wgsl:kA}),this.setDefine("CAS_HDR",!0)}get active(){return this.enabled&&this.sharpness>0}update(){let e=this.cameraFrame?.hdrFormat;e!==void 0&&this.setDefine("CAS_HDR",e!==q),this.setUniform("sharpness",R.lerp(-.125,-.2,this.sharpness))}};var VA=`
	uniform vec4 colorEnhanceParams;
	uniform float colorEnhanceMidtones;
	vec3 applyColorEnhance(vec3 color, vec2 uv) {
		float maxChannel = max(color.r, max(color.g, color.b));
		float lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
		if (colorEnhanceParams.x != 0.0 || colorEnhanceParams.y != 0.0) {
			float logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
			logLum = clamp(logLum, 0.0, 1.0);
			float shadowWeight = pow(1.0 - logLum, 2.0);
			float highlightWeight = pow(logLum, 2.0);
			color *= pow(2.0, colorEnhanceParams.x * shadowWeight);
			color *= pow(2.0, colorEnhanceParams.y * highlightWeight);
		}
		if (colorEnhanceMidtones != 0.0) {
			const float pivot = 0.18;
			const float widthStops = 1.25;
			const float maxStops = 2.0;
			float y = max(dot(color, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
			float d = log2(y / pivot);
			float w = exp(-(d * d) / (2.0 * widthStops * widthStops));
			float stops = colorEnhanceMidtones * maxStops * w;
			color *= exp2(stops);
		}
		if (colorEnhanceParams.z != 0.0) {
			float minChannel = min(color.r, min(color.g, color.b));
			maxChannel = max(color.r, max(color.g, color.b));
			float sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
			lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
			float normalizedLum = lum / max(1.0, maxChannel);
			vec3 gray = vec3(normalizedLum) * maxChannel;
			float satBoost = colorEnhanceParams.z * (1.0 - sat);
			color = mix(gray, color, 1.0 + satBoost);
		}
		if (colorEnhanceParams.w != 0.0) {
			maxChannel = max(color.r, max(color.g, color.b));
			float scale = max(1.0, maxChannel);
			vec3 normalized = color / scale;
			float darkChannel = min(normalized.r, min(normalized.g, normalized.b));
			float atmosphericLight = 0.95;
			float t = 1.0 - colorEnhanceParams.w * darkChannel / atmosphericLight;
			t = max(t, 0.1);
			vec3 dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
			color = dehazed * scale;
		}
		return max(vec3(0.0), color);
	}
`;var GA=`
	uniform colorEnhanceParams: vec4f;
	uniform colorEnhanceMidtones: f32;
	fn applyColorEnhance(color: vec3f, uv: vec2f) -> vec3f {
		var colorOut = color;
		var maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
		var lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
		if (uniform.colorEnhanceParams.x != 0.0 || uniform.colorEnhanceParams.y != 0.0) {
			var logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
			logLum = clamp(logLum, 0.0, 1.0);
			let shadowWeight = pow(1.0 - logLum, 2.0);
			let highlightWeight = pow(logLum, 2.0);
			colorOut *= pow(2.0, uniform.colorEnhanceParams.x * shadowWeight);
			colorOut *= pow(2.0, uniform.colorEnhanceParams.y * highlightWeight);
		}
		if (uniform.colorEnhanceMidtones != 0.0) {
			let pivot = 0.18;
			let widthStops = 1.25;
			let maxStops = 2.0;
			let y = max(dot(colorOut, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
			let d = log2(y / pivot);
			let w = exp(-(d * d) / (2.0 * widthStops * widthStops));
			let stops = uniform.colorEnhanceMidtones * maxStops * w;
			colorOut *= exp2(stops);
		}
		if (uniform.colorEnhanceParams.z != 0.0) {
			let minChannel = min(colorOut.r, min(colorOut.g, colorOut.b));
			maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
			let sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
			lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
			let normalizedLum = lum / max(1.0, maxChannel);
			let gray = vec3f(normalizedLum) * maxChannel;
			let satBoost = uniform.colorEnhanceParams.z * (1.0 - sat);
			colorOut = mix(gray, colorOut, 1.0 + satBoost);
		}
		if (uniform.colorEnhanceParams.w != 0.0) {
			maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
			let scale = max(1.0, maxChannel);
			let normalized = colorOut / scale;
			let darkChannel = min(normalized.r, min(normalized.g, normalized.b));
			let atmosphericLight = 0.95;
			var t = 1.0 - uniform.colorEnhanceParams.w * darkChannel / atmosphericLight;
			t = max(t, 0.1);
			let dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
			colorOut = dehazed * scale;
		}
		return max(vec3f(0.0), colorOut);
	}
`;var Rf=class extends De{enabled=!1;shadows=0;highlights=0;vibrance=0;midtones=0;dehaze=0;_params=new Float32Array(4);constructor(e){super(e,"colorEnhance",{slot:"hdr",glsl:VA,wgsl:GA})}update(){let e=this._params;e[0]=this.shadows,e[1]=this.highlights,e[2]=this.vibrance,e[3]=this.dehaze,this.setUniform("colorEnhanceParams",e),this.setUniform("colorEnhanceMidtones",this.midtones)}};var HA=`
	const float COLOR_LUT_N = 16.0;
	const float COLOR_LUT_W = 256.0;
	const float COLOR_LUT_MAX = COLOR_LUT_N - 1.0;
	const float COLOR_LUT_HALF_PX_X = 0.5 / COLOR_LUT_W;
	const float COLOR_LUT_HALF_PX_Y = 0.5 / COLOR_LUT_N;
	const float COLOR_LUT_R_SCALE = COLOR_LUT_MAX / COLOR_LUT_W;
	const float COLOR_LUT_G_SCALE = COLOR_LUT_MAX / COLOR_LUT_N;
	const float COLOR_LUT_SLICE = 1.0 / COLOR_LUT_N;
	uniform vec3 colorLUTParams;
	uniform sampler2D colorLUT;
	#ifdef COLOR_LUT2
		uniform sampler2D colorLUT2;
	#endif
	vec3 sampleColorLUT(sampler2D lut, vec2 uv_l, vec2 uv_h, float t) {
		vec3 color_l = texture2DLod(lut, uv_l, 0.0).rgb;
		vec3 color_h = texture2DLod(lut, uv_h, 0.0).rgb;
		return mix(color_l, color_h, t);
	}
	vec3 applyColorLut(vec3 color, vec2 uv) {
		vec3 linearColor = max(color, vec3(0.0));
		vec3 srgbCoord = mix(1.055 * pow(linearColor, vec3(1.0 / 2.4)) - 0.055, linearColor * 12.92, lessThanEqual(linearColor, vec3(0.0031308)));
		vec3 c = clamp(srgbCoord, 0.0, 1.0);
		float cell = c.b * COLOR_LUT_MAX;
		float cell_l = floor(cell);
		float cell_h = ceil(cell);
		float t = fract(cell);
		float r_offset = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
		float g_offset = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
		vec2 uv_l = vec2(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
		vec2 uv_h = vec2(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
		vec3 lut1 = sampleColorLUT(colorLUT, uv_l, uv_h, t);
		#ifdef COLOR_LUT2
			vec3 lut2 = sampleColorLUT(colorLUT2, uv_l, uv_h, t);
			float w1 = colorLUTParams.x * (1.0 - colorLUTParams.z);
			float w2 = colorLUTParams.y * colorLUTParams.z;
			return color + (lut1 - color) * w1 + (lut2 - color) * w2;
		#else
			return mix(color, lut1, colorLUTParams.x);
		#endif
	}
`;var zA=`
	const COLOR_LUT_N: f32 = 16.0;
	const COLOR_LUT_W: f32 = 256.0;
	const COLOR_LUT_MAX: f32 = COLOR_LUT_N - 1.0;
	const COLOR_LUT_HALF_PX_X: f32 = 0.5 / COLOR_LUT_W;
	const COLOR_LUT_HALF_PX_Y: f32 = 0.5 / COLOR_LUT_N;
	const COLOR_LUT_R_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_W;
	const COLOR_LUT_G_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_N;
	const COLOR_LUT_SLICE: f32 = 1.0 / COLOR_LUT_N;
	uniform colorLUTParams: vec3f;
	var colorLUT: texture_2d<f32>;
	var colorLUTSampler: sampler;
	#ifdef COLOR_LUT2
		var colorLUT2: texture_2d<f32>;
		var colorLUT2Sampler: sampler;
	#endif
	fn sampleColorLUT(lut: texture_2d<f32>, lutSampler: sampler, uv_l: vec2f, uv_h: vec2f, t: f32) -> vec3f {
		let color_l: vec3f = textureSampleLevel(lut, lutSampler, uv_l, 0.0).rgb;
		let color_h: vec3f = textureSampleLevel(lut, lutSampler, uv_h, 0.0).rgb;
		return mix(color_l, color_h, vec3f(t));
	}
	fn applyColorLut(color: vec3f, uv: vec2f) -> vec3f {
		let linearColor: vec3f = max(color, vec3f(0.0));
		let srgbCoord: vec3f = select(1.055 * pow(linearColor, vec3f(1.0 / 2.4)) - vec3f(0.055), linearColor * 12.92, linearColor <= vec3f(0.0031308));
		let c: vec3f = clamp(srgbCoord, vec3f(0.0), vec3f(1.0));
		let cell: f32 = c.b * COLOR_LUT_MAX;
		let cell_l: f32 = floor(cell);
		let cell_h: f32 = ceil(cell);
		let t: f32 = fract(cell);
		let r_offset: f32 = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
		let g_offset: f32 = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
		let uv_l: vec2f = vec2f(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
		let uv_h: vec2f = vec2f(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
		let lut1: vec3f = sampleColorLUT(colorLUT, colorLUTSampler, uv_l, uv_h, t);
		#ifdef COLOR_LUT2
			let lut2: vec3f = sampleColorLUT(colorLUT2, colorLUT2Sampler, uv_l, uv_h, t);
			let w1: f32 = uniform.colorLUTParams.x * (1.0 - uniform.colorLUTParams.z);
			let w2: f32 = uniform.colorLUTParams.y * uniform.colorLUTParams.z;
			return color + (lut1 - color) * w1 + (lut2 - color) * w2;
		#else
			return mix(color, lut1, vec3f(uniform.colorLUTParams.x));
		#endif
	}
`;var yf=class extends De{texture=null;intensity=1;texture2=null;intensity2=1;blend=0;_params=new Float32Array(3);_validated=[null,null];constructor(e){super(e,"colorLut",{slot:"ldr",glsl:HA,wgsl:zA})}get active(){return this.enabled&&!!this.texture}update(){this.setDefine("COLOR_LUT2",!!this.texture2);let e=this._params;e[0]=this.intensity,e[1]=this.intensity2,e[2]=this.blend,this.setUniform("colorLUTParams",e),this.setUniform("colorLUT",this.texture),this.texture2&&this.setUniform("colorLUT2",this.texture2)}};var WA=`
	uniform sampler2D cocTexture;
	uniform sampler2D blurTexture;
	
	vec2 dCoc;
	vec3 dBlur;
	vec3 getDofBlur(vec2 uv) {
		dCoc = texture2DLod(cocTexture, uv, 0.0).rg;
		#if DOF_UPSCALE
			vec2 blurTexelSize = 1.0 / vec2(textureSize(blurTexture, 0));
			vec3 bilinearBlur = vec3(0.0);
			float totalWeight = 0.0;
			for (int i = -1; i <= 1; i++) {
				for (int j = -1; j <= 1; j++) {
					vec2 offset = vec2(i, j) * blurTexelSize;
					vec2 cocSample = texture2DLod(cocTexture, uv + offset, 0.0).rg;
					vec3 blurSample = texture2DLod(blurTexture, uv + offset, 0.0).rgb;
					float cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
					bilinearBlur += blurSample * cocWeight;
					totalWeight += cocWeight;
				}
			}
			if (totalWeight > 0.0) {
				bilinearBlur /= totalWeight;
			}
			dBlur = bilinearBlur;
			return bilinearBlur;
		#else
			dBlur = texture2DLod(blurTexture, uv, 0.0).rgb;
			return dBlur;
		#endif
	}
	vec3 applyDof(vec3 color, vec2 uv) {
		vec3 blur = getDofBlur(uv);
		return mix(color, blur, dCoc.r + dCoc.g);
	}
	vec3 debugDofcoc() {
		return vec3(dCoc, 0.0);
	}
	vec3 debugDofblur() {
		return dBlur;
	}
`;var XA=`
	var cocTexture: texture_2d<f32>;
	var cocTextureSampler: sampler;
	var blurTexture: texture_2d<f32>;
	var blurTextureSampler: sampler;
	
	var<private> dCoc: vec2f;
	var<private> dBlur: vec3f;
	fn getDofBlur(uv: vec2f) -> vec3f {
		dCoc = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).rg;
		#if DOF_UPSCALE
			let blurTexelSize = 1.0 / vec2f(textureDimensions(blurTexture, 0));
			var bilinearBlur = vec3f(0.0);
			var totalWeight = 0.0;
			for (var i = -1; i <= 1; i++) {
				for (var j = -1; j <= 1; j++) {
					let offset = vec2f(f32(i), f32(j)) * blurTexelSize;
					let cocSample = textureSampleLevel(cocTexture, cocTextureSampler, uv + offset, 0.0).rg;
					let blurSample = textureSampleLevel(blurTexture, blurTextureSampler, uv + offset, 0.0).rgb;
					let cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
					bilinearBlur += blurSample * cocWeight;
					totalWeight += cocWeight;
				}
			}
			if (totalWeight > 0.0) {
				bilinearBlur /= totalWeight;
			}
			dBlur = bilinearBlur;
			return bilinearBlur;
		#else
			dBlur = textureSampleLevel(blurTexture, blurTextureSampler, uv, 0.0).rgb;
			return dBlur;
		#endif
	}
	fn applyDof(color: vec3f, uv: vec2f) -> vec3f {
		let blur = getDofBlur(uv);
		return mix(color, blur, dCoc.r + dCoc.g);
	}
	fn debugDofcoc() -> vec3f {
		return vec3f(dCoc, 0.0);
	}
	fn debugDofblur() -> vec3f {
		return dBlur;
	}
`;var YA=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform vec3 params;
	void main()
	{
		float depth = getLinearScreenDepth(uv0);
		float focusDistance = params.x;
		float focusRange = params.y;
		float invRange = params.z;
		float farRange = focusDistance + focusRange * 0.5;
		
		float cocFar = min((depth - farRange) * invRange, 1.0);
		#ifdef NEAR_BLUR
			float nearRange = focusDistance - focusRange * 0.5;
			float cocNear = min((nearRange - depth) * invRange, 1.0);
		#else
			float cocNear = 0.0;
		#endif
		gl_FragColor = vec4(cocFar, cocNear, 0.0, 0.0);
	}
`;var qA=`
#include "screenDepthPS"
varying uv0: vec2f;
uniform params: vec3f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = getLinearScreenDepth(uv0);
	let focusDistance: f32 = uniform.params.x;
	let focusRange: f32 = uniform.params.y;
	let invRange: f32 = uniform.params.z;
	let farRange: f32 = focusDistance + focusRange * 0.5;
	let cocFar: f32 = min((depth - farRange) * invRange, 1.0);
	#ifdef NEAR_BLUR
		let nearRange: f32 = focusDistance - focusRange * 0.5;
		var cocNear: f32 = min((nearRange - depth) * invRange, 1.0);
	#else
		var cocNear: f32 = 0.0;
	#endif
	output.color = vec4f(cocFar, cocNear, 0.0, 0.0);
	return output;
}
`;var Pf=class extends _e{focusDistance;focusRange;constructor(e,t,s){super(e),this.cameraComponent=t,I.get(e,L).set("cocPS",YA),I.get(e,b).set("cocPS",qA);let i=new Map;s&&i.set("NEAR_BLUR","");let r=W.addScreenDepthChunkDefines(t.shaderParams,i);this.shader=W.createShader(e,{uniqueName:`CocShader-${s}${r}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"cocPS",fragmentDefines:i}),this.paramsId=e.scope.resolve("params"),this.paramsValue=new Float32Array(3),this.cameraParams=new Float32Array(4),this.cameraParamsId=e.scope.resolve("camera_params")}execute(){let{paramsValue:e,focusRange:t}=this;e[0]=this.focusDistance+.001,e[1]=t,e[2]=1/t,this.paramsId.setValue(e);let s=this.cameraComponent.camera;this.cameraParamsId.setValue(s.fillShaderParams(this.cameraParams)),super.execute()}};var jA=`
	#if defined(NEAR_BLUR)
		uniform sampler2D nearTexture;
	#endif
	uniform sampler2D farTexture;
	uniform sampler2D cocTexture;
	uniform vec2 kernel[{KERNEL_COUNT}];
	uniform float blurRadiusNear;
	uniform float blurRadiusFar;
	varying vec2 uv0;
	void main()
	{
		vec2 coc = texture2D(cocTexture, uv0).rg;
		float cocFar = coc.r;
		vec3 sum = vec3(0.0, 0.0, 0.0);
		#if defined(NEAR_BLUR)
			float cocNear = coc.g;
			if (cocNear > 0.0001) {
				vec2 nearTextureSize = vec2(textureSize(nearTexture, 0));
				vec2 step = cocNear * blurRadiusNear * vec2(nearTextureSize.y / nearTextureSize.x, 1.0);
				for (int i = 0; i < {KERNEL_COUNT}; i++) {
					vec2 uv = uv0 + step * kernel[i];
					vec3 tap = texture2DLod(nearTexture, uv, 0.0).rgb;
					sum += tap.rgb;
				}
				sum *= float({INV_KERNEL_COUNT});
			} else
		#endif
			
			if (cocFar > 0.0001) {
			vec2 farTextureSize = vec2(textureSize(farTexture, 0));
			vec2 step = cocFar * blurRadiusFar * vec2(farTextureSize.y / farTextureSize.x, 1.0);
			float sumCoC = 0.0; 
			for (int i = 0; i < {KERNEL_COUNT}; i++) {
				vec2 uv = uv0 + step * kernel[i];
				vec3 tap = texture2DLod(farTexture, uv, 0.0).rgb;
				float cocThis = texture2DLod(cocTexture, uv, 0.0).r;
				tap *= cocThis;
				sumCoC += cocThis;
				sum += tap;
			}
			if (sumCoC > 0.0)
				sum /= sumCoC;
			sum /= cocFar;
		}
		pcFragColor0 = vec4(sum, 1.0);
	}
`;var $A=`
#if defined(NEAR_BLUR)
	var nearTexture: texture_2d<f32>;
	var nearTextureSampler: sampler;
#endif
var farTexture: texture_2d<f32>;
var farTextureSampler: sampler;
var cocTexture: texture_2d<f32>;
var cocTextureSampler: sampler;
uniform kernel: array<vec2f, {KERNEL_COUNT}>;
uniform blurRadiusNear: f32;
uniform blurRadiusFar: f32;
varying uv0: vec2f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let coc: vec2f = textureSample(cocTexture, cocTextureSampler, input.uv0).rg;
	let cocFar: f32 = coc.r;
	var sum: vec3f = vec3f(0.0, 0.0, 0.0);
	#if defined(NEAR_BLUR)
		let cocNear: f32 = coc.g;
		if (cocNear > 0.0001) {
			let nearTextureSize: vec2f = vec2f(textureDimensions(nearTexture, 0));
			let step: vec2f = cocNear * uniform.blurRadiusNear * vec2f(nearTextureSize.y / nearTextureSize.x, 1.0);
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				let tap: vec3f = textureSampleLevel(nearTexture, nearTextureSampler, uv, 0.0).rgb;
				sum = sum + tap;
			}
			sum = sum * f32({INV_KERNEL_COUNT});
		} else
	#endif
		if (cocFar > 0.0001) {
			let farTextureSize: vec2f = vec2f(textureDimensions(farTexture, 0));
			let step: vec2f = cocFar * uniform.blurRadiusFar * vec2f(farTextureSize.y / farTextureSize.x, 1.0);
			var sumCoC: f32 = 0.0;
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				var tap: vec3f = textureSampleLevel(farTexture, farTextureSampler, uv, 0.0).rgb;
				let cocThis: f32 = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).r;
				tap = tap * cocThis;
				sumCoC = sumCoC + cocThis;
				sum = sum + tap;
			}
			if (sumCoC > 0.0) {
				sum = sum / sumCoC;
			}
			sum = sum / cocFar;
		}
	output.color = vec4f(sum, 1.0);
	return output;
}
`;var Df=class extends _e{blurRadiusNear=1;blurRadiusFar=1;_blurRings=3;_blurRingPoints=3;referenceHeight=540;constructor(e,t,s,i){super(e),this.nearTexture=t,this.farTexture=s,this.cocTexture=i,I.get(e,L).set("dofBlurPS",jA),I.get(e,b).set("dofBlurPS",$A);let{scope:r}=e;this.kernelId=r.resolve("kernel[0]"),this.kernelCountId=r.resolve("kernelCount"),this.blurRadiusNearId=r.resolve("blurRadiusNear"),this.blurRadiusFarId=r.resolve("blurRadiusFar"),this.nearTextureId=r.resolve("nearTexture"),this.farTextureId=r.resolve("farTexture"),this.cocTextureId=r.resolve("cocTexture")}set blurRings(e){this._blurRings!==e&&(this._blurRings=e,this.shader=null)}get blurRings(){return this._blurRings}set blurRingPoints(e){this._blurRingPoints!==e&&(this._blurRingPoints=e,this.shader=null)}get blurRingPoints(){return this._blurRingPoints}createShader(){this.kernel=new Float32Array(yn.concentric(this.blurRings,this.blurRingPoints));let e=this.kernel.length>>1,t=this.nearTexture!==null,s=new Map;s.set("{KERNEL_COUNT}",e),s.set("{INV_KERNEL_COUNT}",1/e),t&&s.set("NEAR_BLUR",""),this.shader=W.createShader(this.device,{uniqueName:`DofBlurShader-${e}-${t?"nearBlur":"noNearBlur"}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"dofBlurPS",fragmentDefines:s})}execute(){this.shader||this.createShader(),this.nearTextureId.setValue(this.nearTexture),this.farTextureId.setValue(this.farTexture),this.cocTextureId.setValue(this.cocTexture),this.kernelId.setValue(this.kernel),this.kernelCountId.setValue(this.kernel.length>>1);let t=1/(this.referenceHeight>0?this.referenceHeight:540);this.blurRadiusNearId.setValue(this.blurRadiusNear*t),this.blurRadiusFarId.setValue(this.blurRadiusFar*t),super.execute()}};var Lf=class extends Fe{focusDistance=100;focusRange=50;blurRadius=1;blurRings=3;blurRingPoints=3;highQuality=!0;cocTexture=null;blurTexture=null;cocPass=null;farPass=null;blurPass=null;constructor(e,t,s,i,r,a){super(e),this.highQuality=r,this.cocPass=this.setupCocPass(e,t,s,a),this.beforePasses.push(this.cocPass);let o=r?null:i;this.farPass=this.setupFarPass(e,o,i.format,.5),this.beforePasses.push(this.farPass),this.blurPass=this.setupBlurPass(e,i,a,r?2:.5),this.beforePasses.push(this.blurPass)}destroy(){this.destroyRenderPasses(),this.cocPass=null,this.farPass=null,this.blurPass=null,this.destroyRT(this.cocRT),this.destroyRT(this.farRt),this.destroyRT(this.blurRt),this.cocRT=null,this.farRt=null,this.blurRt=null,super.destroy()}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}destroyRT(e){e&&(e.destroyTextureBuffers(),e.destroy())}setupCocPass(e,t,s,i){let r=i?ir:zt;this.cocRT=this.createRenderTarget("CoCTexture",r),this.cocTexture=this.cocRT.colorBuffer;let a=new Pf(e,t,i);return a.init(this.cocRT,{resizeSource:s}),a.setClearColor(D.BLACK),a}setupFarPass(e,t,s,i){this.farRt=this.createRenderTarget("FarDofTexture",s);let r=new Qi(e,t,{boxFilter:!0,premultiplyTexture:this.cocTexture,premultiplySrcChannel:"r"});return r.init(this.farRt,{resizeSource:t,scaleX:i,scaleY:i}),r.setClearColor(D.BLACK),r}setupBlurPass(e,t,s,i){let r=this.farRt?.colorBuffer;this.blurRt=this.createRenderTarget("DofBlurTexture",t.format),this.blurTexture=this.blurRt.colorBuffer;let a=new Df(e,s?t:null,r,this.cocTexture);return a.init(this.blurRt,{resizeSource:t,scaleX:i,scaleY:i}),a.setClearColor(D.BLACK),a}createTexture(e,t){return new V(this.device,{name:e,width:1,height:1,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})}createRenderTarget(e,t){return new Z({colorBuffer:this.createTexture(e,t),depth:!1,stencil:!1})}setSceneTexture(e){this.highQuality&&this.farPass.setSourceTexture(e)}frameUpdate(){super.frameUpdate(),this.cocPass.focusDistance=this.focusDistance,this.cocPass.focusRange=this.focusRange,this.blurPass.blurRadiusNear=this.blurRadius,this.blurPass.blurRadiusFar=this.blurRadius,this.blurPass.blurRings=this.blurRings,this.blurPass.blurRingPoints=this.blurRingPoints}};var If=class extends De{enabled=!1;nearBlur=!1;focusDistance=100;focusRange=10;blurRadius=3;blurRings=4;blurRingPoints=5;highQuality=!0;_pass=null;_highQuality=!1;constructor(e){super(e,"dof",{slot:"hdr",glsl:WA,wgsl:XA,debugViews:["dofcoc","dofblur"],requires:[dt,Za]})}buildKey(){return`${this.nearBlur}-${this.highQuality}`}createPasses(e,t){this._highQuality=this.highQuality,this._pass=new Lf(this.device,this.cameraFrame.cameraComponent,e.depth.texture,e.sceneColorHalf,this.highQuality,this.nearBlur),t.postResolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._highQuality=!1}update(){let e=this._pass;e.focusDistance=this.focusDistance,e.focusRange=this.focusRange,e.blurRadius=this.blurRadius,e.blurRings=this.blurRings,e.blurRingPoints=this.blurRingPoints,this.setUniform("cocTexture",e.cocTexture),this.setUniform("blurTexture",e.blurTexture),this.setDefine("DOF_UPSCALE",!this._highQuality)}frameUpdate(e){this._highQuality&&this._pass.setSceneTexture(e.sceneTexture)}};var KA=`
	uniform float fringingIntensity;
	vec4 applyFringing(vec4 scene, vec2 uv) {
		vec2 centerDistance = uv - 0.5;
		vec2 offset = fringingIntensity * centerDistance * centerDistance;
		scene.r = texture2D(sceneTexture, uv - offset).r;
		scene.b = texture2D(sceneTexture, uv + offset).b;
		return scene;
	}
`;var ZA=`
	uniform fringingIntensity: f32;
	fn applyFringing(scene: vec4f, uv: vec2f) -> vec4f {
		let centerDistance = uv - 0.5;
		let offset = uniform.fringingIntensity * centerDistance * centerDistance;
		var sceneOut = scene;
		sceneOut.r = textureSample(sceneTexture, sceneTextureSampler, uv - offset).r;
		sceneOut.b = textureSample(sceneTexture, sceneTextureSampler, uv + offset).b;
		return sceneOut;
	}
`;var wf=class extends De{intensity=0;constructor(e){super(e,"fringing",{slot:un,glsl:KA,wgsl:ZA})}get active(){return this.enabled&&this.intensity>0}update(){this.setUniform("fringingIntensity",this.intensity/1024)}};var QA=`
	uniform vec3 brightnessContrastSaturation;
	uniform vec3 gradingMixerRed;
	uniform vec3 gradingMixerGreen;
	uniform vec3 gradingMixerBlue;
	vec3 colorGradingHDR(vec3 color, float brt, float sat, float con) {
		color = vec3(dot(gradingMixerRed, color), dot(gradingMixerGreen, color), dot(gradingMixerBlue, color));
		color = color * brt;
		float gray = dot(color, vec3(0.3, 0.59, 0.11));
		gray = gray / max(1.0, max(color.r, max(color.g, color.b)));
		color = mix(vec3(gray), color, sat);
		return mix(vec3(0.5), color, con);
	}
	vec3 applyGrading(vec3 color, vec2 uv) {
		return colorGradingHDR(color, 
			brightnessContrastSaturation.x, 
			brightnessContrastSaturation.z, 
			brightnessContrastSaturation.y);
	}
`;var JA=`
	uniform brightnessContrastSaturation: vec3f;
	uniform gradingMixerRed: vec3f;
	uniform gradingMixerGreen: vec3f;
	uniform gradingMixerBlue: vec3f;
	fn colorGradingHDR(color: vec3f, brt: f32, sat: f32, con: f32) -> vec3f {
		var colorOut = vec3f(
			dot(uniform.gradingMixerRed, color),
			dot(uniform.gradingMixerGreen, color),
			dot(uniform.gradingMixerBlue, color)
		);
		colorOut = colorOut * brt;
		let gray = dot(colorOut, vec3f(0.3, 0.59, 0.11));
		let normalizedGray = gray / max(1.0, max(colorOut.r, max(colorOut.g, colorOut.b)));
		colorOut = mix(vec3f(normalizedGray), colorOut, sat);
		return mix(vec3f(0.5), colorOut, con);
	}
	fn applyGrading(color: vec3f, uv: vec2f) -> vec3f {
		return colorGradingHDR(color, 
			uniform.brightnessContrastSaturation.x, 
			uniform.brightnessContrastSaturation.z, 
			uniform.brightnessContrastSaturation.y);
	}
`;var Mf=class extends De{enabled=!1;brightness=1;contrast=1;saturation=1;tint=new D(1,1,1,1);mixerRed=new S(1,0,0);mixerGreen=new S(0,1,0);mixerBlue=new S(0,0,1);_bcs=new Float32Array(3);_mixerRed=new Float32Array(3);_mixerGreen=new Float32Array(3);_mixerBlue=new Float32Array(3);constructor(e){super(e,"grading",{slot:"hdr",glsl:QA,wgsl:JA})}update(){let e=this._bcs;e[0]=this.brightness,e[1]=this.contrast,e[2]=this.saturation,this.setUniform("brightnessContrastSaturation",e);let{tint:t}=this;this._setMixerRow("gradingMixerRed",this._mixerRed,this.mixerRed,t.r),this._setMixerRow("gradingMixerGreen",this._mixerGreen,this.mixerGreen,t.g),this._setMixerRow("gradingMixerBlue",this._mixerBlue,this.mixerBlue,t.b)}_setMixerRow(e,t,s,i){t[0]=s.x*i,t[1]=s.y*i,t[2]=s.z*i,this.setUniform(e,t)}};var eR=`
	uniform sampler2D ssaoTexture;
	float dSsao;
	vec3 applySsao(vec3 color, vec2 uv) {
		#ifdef SSAO_LIGHTING
			#if DEBUG_COMPOSE == ssao
				dSsao = texture2DLod(ssaoTexture, uv, 0.0).r;
			#endif
			return color;
		#else
			dSsao = texture2DLod(ssaoTexture, uv, 0.0).r;
			return color * dSsao;
		#endif
	}
	vec3 debugSsao() {
		return vec3(dSsao);
	}
`;var tR=`
	var ssaoTexture: texture_2d<f32>;
	var ssaoTextureSampler: sampler;
	var<private> dSsao: f32;
	fn applySsao(color: vec3f, uv: vec2f) -> vec3f {
		#ifdef SSAO_LIGHTING
			#if DEBUG_COMPOSE == ssao
				dSsao = textureSampleLevel(ssaoTexture, ssaoTextureSampler, uv, 0.0).r;
			#endif
			return color;
		#else
			dSsao = textureSampleLevel(ssaoTexture, ssaoTextureSampler, uv, 0.0).r;
			return color * dSsao;
		#endif
	}
	fn debugSsao() -> vec3f {
		return vec3f(dSsao);
	}
`;var sR=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	uniform int filterSize;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	mediump float bilateralWeight(in mediump float depth, in mediump float sampleDepth) {
		mediump float diff = (sampleDepth - depth);
		return max(0.0, 1.0 - diff * diff);
	}
	void tap(inout float sum, inout float totalWeight, float weight, float depth, vec2 position) {
		mediump float color = texture2D(sourceTexture, position).r;
		mediump float textureDepth = -getLinearScreenDepth(position);
	
		mediump float bilateral = bilateralWeight(depth, textureDepth);
		bilateral *= weight;
		sum += color * bilateral;
		totalWeight += bilateral;
	}
	void main() {
		mediump float depth = -getLinearScreenDepth(uv0);
		mediump float totalWeight = 1.0;
		mediump float color = texture2D(sourceTexture, uv0 ).r;
		mediump float sum = color * totalWeight;
		for (mediump int i = -filterSize; i <= filterSize; i++) {
			mediump float weight = 1.0;
			#ifdef HORIZONTAL
				vec2 offset = vec2(i, 0) * sourceInvResolution;
			#else
				vec2 offset = vec2(0, i) * sourceInvResolution;
			#endif
			tap(sum, totalWeight, weight, depth, uv0 + offset);
		}
		mediump float ao = sum / totalWeight;
		gl_FragColor.r = ao;
	}
`;var iR=`
#include "screenDepthPS"
varying uv0: vec2f;
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
uniform filterSize: i32;
fn random(w: vec2f) -> f32 {
	const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
	return fract(m.z * fract(dot(w, m.xy)));
}
fn bilateralWeight(depth: f32, sampleDepth: f32) -> f32 {
	let diff: f32 = (sampleDepth - depth);
	return max(0.0, 1.0 - diff * diff);
}
fn tap(sum_ptr: ptr<function, f32>, totalWeight_ptr: ptr<function, f32>, weight: f32, depth: f32, position: vec2f) {
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, position).r;
	let textureDepth: f32 = -getLinearScreenDepth(position);
	let bilateral: f32 = bilateralWeight(depth, textureDepth) * weight;
	*sum_ptr = *sum_ptr + color * bilateral;
	*totalWeight_ptr = *totalWeight_ptr + bilateral;
}
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = -getLinearScreenDepth(input.uv0);
	var totalWeight: f32 = 1.0;
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, input.uv0 ).r;
	var sum: f32 = color * totalWeight;
	for (var i: i32 = -uniform.filterSize; i <= uniform.filterSize; i = i + 1) {
		let weight: f32 = 1.0;
		#ifdef HORIZONTAL
			var offset: vec2f = vec2f(f32(i), 0.0) * uniform.sourceInvResolution;
		#else
			var offset: vec2f = vec2f(0.0, f32(i)) * uniform.sourceInvResolution;
		#endif
		tap(&sum, &totalWeight, weight, depth, input.uv0 + offset);
	}
	let ao: f32 = sum / totalWeight;
	output.color = vec4f(ao, ao, ao, 1.0);
	return output;
}
`;var mn=class extends _e{constructor(e,t,s,i){super(e),this.sourceTexture=t,I.get(e,L).set("depthAwareBlurPS",sR),I.get(e,b).set("depthAwareBlurPS",iR);let r=new Map;i&&r.set("HORIZONTAL","");let a=W.addScreenDepthChunkDefines(s.shaderParams,r);this.shader=W.createShader(e,{uniqueName:`DepthAware${i?"Horizontal":"Vertical"}BlurShader${a}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"depthAwareBlurPS",fragmentDefines:r});let o=this.device.scope;this.sourceTextureId=o.resolve("sourceTexture"),this.sourceInvResolutionId=o.resolve("sourceInvResolution"),this.sourceInvResolutionValue=new Float32Array(2),this.filterSizeId=o.resolve("filterSize")}execute(){this.filterSizeId.setValue(4),this.sourceTextureId.setValue(this.sourceTexture);let{width:e,height:t}=this.sourceTexture;this.sourceInvResolutionValue[0]=1/e,this.sourceInvResolutionValue[1]=1/t,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}};var rR=`
	#include "screenDepthPS"
	
	varying vec2 uv0;
	uniform vec2 uInvResolution;
	uniform vec2 uPositionParams;
	uniform float uOrthographic;
	#define saturate(x) clamp(x,0.0,1.0)
	highp float getWFromProjectionMatrix(const mat4 p, const vec3 v) {
		return -v.z;
	}
	highp float getViewSpaceZFromW(const mat4 p, const float w) {
		return -w;
	}
	const float kLog2LodRate = 3.0;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	highp vec2 getFragCoord() {
		return gl_FragCoord.xy;
	}
	highp vec3 computeViewSpacePositionFromDepth(highp vec2 uv, highp float linearDepth) {
		return vec3((0.5 - uv) * uPositionParams * mix(linearDepth, -1.0, uOrthographic), linearDepth);
	}
	highp vec2 snapToDepthTexelCenter(const highp vec2 uv) {
		vec2 size = vec2(textureSize(uSceneDepthMap, 0));
		return (floor(uv * size) + 0.5) / size;
	}
	highp vec3 faceNormal(highp vec3 dpdx, highp vec3 dpdy) {
		return normalize(cross(dpdx, dpdy));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position) {
		return faceNormal(dFdx(position), dFdy(position));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position, const highp vec2 uv) {
		highp vec2 uvdx = snapToDepthTexelCenter(uv + vec2(uInvResolution.x, 0.0));
		highp vec2 uvdy = snapToDepthTexelCenter(uv + vec2(0.0, uInvResolution.y));
		highp vec3 px = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		highp vec3 py = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		highp vec3 dpdx = px - position;
		highp vec3 dpdy = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform vec2 uSampleCount;
	uniform float uSpiralTurns;
	#define PI (3.14159)
	mediump vec3 tapLocation(mediump float i, const mediump float noise) {
		mediump float offset = ((2.0 * PI) * 2.4) * noise;
		mediump float angle = ((i * uSampleCount.y) * uSpiralTurns) * (2.0 * PI) + offset;
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(cos(angle), sin(angle), radius * radius);
	}
	highp vec2 startPosition(const float noise) {
		float angle = ((2.0 * PI) * 2.4) * noise;
		return vec2(cos(angle), sin(angle));
	}
	uniform vec2 uAngleIncCosSin;
	highp mat2 tapAngleStep() {
		highp vec2 t = uAngleIncCosSin;
		return mat2(t.x, t.y, -t.y, t.x);
	}
	mediump vec3 tapLocationFast(mediump float i, mediump vec2 p, const mediump float noise) {
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(p, radius * radius);
	}
	uniform float uMaxLevel;
	uniform float uInvRadiusSquared;
	uniform float uMinHorizonAngleSineSquared;
	uniform float uBias;
	uniform float uPeak2;
	void computeAmbientOcclusionSAO(inout mediump float occlusion, mediump float i, mediump float ssDiskRadius,
			const highp vec2 uv, const highp vec3 origin, const mediump vec3 normal,
			const mediump vec2 tapPosition, const float noise) {
		mediump vec3 tap = tapLocationFast(i, tapPosition, noise);
		mediump float ssRadius = max(1.0, tap.z * ssDiskRadius);
		mediump vec2 uvSamplePos = snapToDepthTexelCenter(uv + vec2(ssRadius * tap.xy) * uInvResolution);
		mediump float level = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, float(uMaxLevel));
		highp float occlusionDepth = -getLinearScreenDepth(uvSamplePos);
		highp vec3 p = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		vec3 v = p - origin;
		float vv = dot(v, v);
		float vn = dot(v, normal);
		mediump float w = max(0.0, 1.0 - vv * uInvRadiusSquared);
		w = w * w;
		w *= step(vv * uMinHorizonAngleSineSquared, vn * vn);
		occlusion += w * max(0.0, vn + origin.z * uBias) / (vv + uPeak2);
	}
	uniform float uProjectionScaleRadius;
	uniform float uIntensity;
	uniform float uRandomize;
	float scalableAmbientObscurance(highp vec2 uv, highp vec3 origin, vec3 normal) {
		float noise = random(getFragCoord()) + uRandomize;
		highp vec2 tapPosition = startPosition(noise);
		highp mat2 angleStep = tapAngleStep();
		float ssDiskRadius = uProjectionScaleRadius / mix(-origin.z, 1.0, uOrthographic);
		float occlusion = 0.0;
		for (float i = 0.0; i < uSampleCount.x; i += 1.0) {
			computeAmbientOcclusionSAO(occlusion, i, ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform float uPower;
	void main() {
		highp vec2 uv = snapToDepthTexelCenter(uv0);
		highp float depth = -getLinearScreenDepth(uv);
		highp vec3 origin = computeViewSpacePositionFromDepth(uv, depth);
		vec3 normal = computeViewSpaceNormal(origin, uv);
		float occlusion = 0.0;
		if (uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		float ao = max(0.0, 1.0 - occlusion * uIntensity);
		ao = pow(ao, uPower);
		gl_FragColor = vec4(ao, ao, ao, 1.0);
	}
`;var aR=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	uniform uInvResolution: vec2f;
	uniform uPositionParams: vec2f;
	uniform uOrthographic: f32;
	fn getWFromProjectionMatrix(p: mat4x4f, v: vec3f) -> f32 {
		return -v.z;
	}
	fn getViewSpaceZFromW(p: mat4x4f, w: f32) -> f32 {
		return -w;
	}
	const kLog2LodRate: f32 = 3.0;
	fn random(w: vec2f) -> f32 {
		const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	fn getFragCoord() -> vec2f {
		return pcPosition.xy;
	}
	fn computeViewSpacePositionFromDepth(uv: vec2f, linearDepth: f32) -> vec3f {
		return vec3f((0.5 - uv) * uniform.uPositionParams * mix(linearDepth, -1.0, uniform.uOrthographic), linearDepth);
	}
	fn snapToDepthTexelCenter(uv: vec2f) -> vec2f {
		let size: vec2f = vec2f(textureDimensions(uSceneDepthMap, 0));
		return (floor(uv * size) + vec2f(0.5)) / size;
	}
	fn faceNormal(dpdx: vec3f, dpdy: vec3f) -> vec3f {
		return normalize(cross(dpdx, dpdy));
	}
	fn computeViewSpaceNormalDeriv(position: vec3f) -> vec3f {
		return faceNormal(dpdx(position), dpdy(position));
	}
	fn computeViewSpaceNormalDepth(position: vec3f, uv: vec2f) -> vec3f {
		let uvdx: vec2f = snapToDepthTexelCenter(uv + vec2f(uniform.uInvResolution.x, 0.0));
		let uvdy: vec2f = snapToDepthTexelCenter(uv + vec2f(0.0, uniform.uInvResolution.y));
		let px: vec3f = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		let py: vec3f = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		let dpdx: vec3f = px - position;
		let dpdy: vec3f = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform uSampleCount: vec2f;
	uniform uSpiralTurns: f32;
	const PI: f32 = 3.14159;
	fn tapLocation(i: f32, noise: f32) -> vec3f {
		let offset: f32 = ((2.0 * PI) * 2.4) * noise;
		let angle: f32 = ((i * uniform.uSampleCount.y) * uniform.uSpiralTurns) * (2.0 * PI) + offset;
		let radius: f32 = (i + noise + 0.5) * uniform.uSampleCount.y;
		return vec3f(cos(angle), sin(angle), radius * radius);
	}
	fn startPosition(noise: f32) -> vec2f {
		let angle: f32 = ((2.0 * PI) * 2.4) * noise;
		return vec2f(cos(angle), sin(angle));
	}
	uniform uAngleIncCosSin: vec2f;
	fn tapAngleStep() -> mat2x2f {
		let t: vec2f = uniform.uAngleIncCosSin;
		return mat2x2f(vec2f(t.x, t.y), vec2f(-t.y, t.x));
	}
	fn tapLocationFast(i: f32, p: vec2f, noise_in: f32) -> vec3f {
		let radius: f32 = (i + noise_in + 0.5) * uniform.uSampleCount.y;
		return vec3f(p.x, p.y, radius * radius);
	}
	uniform uMaxLevel: f32;
	uniform uInvRadiusSquared: f32;
	uniform uMinHorizonAngleSineSquared: f32;
	uniform uBias: f32;
	uniform uPeak2: f32;
	fn computeAmbientOcclusionSAO(occlusion_ptr: ptr<function, f32>, i: f32, ssDiskRadius: f32,
			uv: vec2f, origin: vec3f, normal: vec3f,
			tapPosition: vec2f, noise: f32) {
		let tap: vec3f = tapLocationFast(i, tapPosition, noise);
		let ssRadius: f32 = max(1.0, tap.z * ssDiskRadius);
		let uvSamplePos: vec2f = snapToDepthTexelCenter(uv + (ssRadius * tap.xy) * uniform.uInvResolution);
		let level: f32 = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, uniform.uMaxLevel);
		let occlusionDepth: f32 = -getLinearScreenDepth(uvSamplePos);
		let p: vec3f = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		let v: vec3f = p - origin;
		let vv: f32 = dot(v, v);
		let vn: f32 = dot(v, normal);
		var w_val: f32 = max(0.0, 1.0 - vv * uniform.uInvRadiusSquared);
		w_val = w_val * w_val;
		w_val = w_val * step(vv * uniform.uMinHorizonAngleSineSquared, vn * vn);
		*occlusion_ptr = *occlusion_ptr + w_val * max(0.0, vn + origin.z * uniform.uBias) / (vv + uniform.uPeak2);
	}
	uniform uProjectionScaleRadius: f32;
	uniform uIntensity: f32;
	uniform uRandomize: f32;
	fn scalableAmbientObscurance(uv: vec2f, origin: vec3f, normal: vec3f) -> f32 {
		let noise: f32 = random(getFragCoord()) + uniform.uRandomize;
		var tapPosition: vec2f = startPosition(noise);
		let angleStep: mat2x2f = tapAngleStep();
		let ssDiskRadius: f32 = uniform.uProjectionScaleRadius / mix(-origin.z, 1.0, uniform.uOrthographic);
		var occlusion: f32 = 0.0;
		for (var i: i32 = 0; i < i32(uniform.uSampleCount.x); i = i + 1) {
			computeAmbientOcclusionSAO(&occlusion, f32(i), ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform uPower: f32;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let uv: vec2f = snapToDepthTexelCenter(input.uv0);
		let depth: f32 = -getLinearScreenDepth(uv);
		let origin: vec3f = computeViewSpacePositionFromDepth(uv, depth);
		let normal: vec3f = computeViewSpaceNormalDepth(origin, uv);
		var occlusion: f32 = 0.0;
		if (uniform.uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		var ao: f32 = max(0.0, 1.0 - occlusion * uniform.uIntensity);
		ao = pow(ao, uniform.uPower);
		output.color = vec4f(ao, ao, ao, 1.0);
		return output;
	}
`;var bf=class extends _e{radius=5;intensity=1;power=1;sampleCount=10;minAngle=5;randomize=!1;ssaoTexture;_scale=1;_blueNoise=new Oa(19);_invResolution=new Float32Array(2);_positionParams=new Float32Array(2);_sampleCount=new Float32Array(2);_angleIncCosSin=new Float32Array(2);_ssaoTextureSizeInv=new Float32Array(2);constructor(e,t,s,i){super(e),this.sourceTexture=t,this.cameraComponent=s,I.get(e,L).set("ssaoPS",rR),I.get(e,b).set("ssaoPS",aR);let r=new Map,a=W.addScreenDepthChunkDefines(s.shaderParams,r);this.shader=W.createShader(e,{uniqueName:`SsaoShader${a}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"ssaoPS",fragmentDefines:r});let o=this.createRenderTarget("SsaoFinalTexture");this.ssaoTexture=o.colorBuffer,this.init(o,{resizeSource:this.sourceTexture});let l=new D(0,0,0,0);if(this.setClearColor(l),i){let h=this.createRenderTarget("SsaoTempTexture"),f=new mn(e,o.colorBuffer,s,!0);f.init(h,{resizeSource:o.colorBuffer}),f.setClearColor(l);let d=new mn(e,h.colorBuffer,s,!1);d.init(o,{resizeSource:o.colorBuffer}),d.setClearColor(l),this.afterPasses.push(f),this.afterPasses.push(d)}let c=e.scope;this.ssaoTextureId=c.resolve("ssaoTexture"),this.ssaoTextureSizeInvId=c.resolve("ssaoTextureSizeInv"),this.positionParamsId=c.resolve("uPositionParams"),this.orthographicId=c.resolve("uOrthographic"),this.invResolutionId=c.resolve("uInvResolution"),this.sampleCountId=c.resolve("uSampleCount"),this.minHorizonAngleSineSquaredId=c.resolve("uMinHorizonAngleSineSquared"),this.spiralTurnsId=c.resolve("uSpiralTurns"),this.angleIncCosSinId=c.resolve("uAngleIncCosSin"),this.maxLevelId=c.resolve("uMaxLevel"),this.invRadiusSquaredId=c.resolve("uInvRadiusSquared"),this.biasId=c.resolve("uBias"),this.peak2Id=c.resolve("uPeak2"),this.intensityId=c.resolve("uIntensity"),this.powerId=c.resolve("uPower"),this.projectionScaleRadiusId=c.resolve("uProjectionScaleRadius"),this.randomizeId=c.resolve("uRandomize")}destroy(){if(this.renderTarget?.destroyTextureBuffers(),this.renderTarget?.destroy(),this.renderTarget=null,this.afterPasses.length>0){let e=this.afterPasses[0].renderTarget;e?.destroyTextureBuffers(),e?.destroy()}this.afterPasses.forEach(e=>e.destroy()),this.afterPasses.length=0,super.destroy()}set scale(e){this._scale=e,this.scaleX=e,this.scaleY=e}get scale(){return this._scale}createRenderTarget(e){return new Z({depth:!1,colorBuffer:V.createDataTexture2D(this.device,e,1,1,zt)})}execute(){let{sampleCount:e,minAngle:t,cameraComponent:s}=this,{width:i,height:r}=this.renderTarget.colorBuffer,a=s.camera.projectionMatrix.data,o=this._positionParams;o[0]=2/a[0],o[1]=2/a[5],this.positionParamsId.setValue(o),this.orthographicId.setValue(s.projection===va?1:0);let l=this._invResolution;l[0]=1/i,l[1]=1/r,this.invResolutionId.setValue(l);let c=this._sampleCount;c[0]=e,c[1]=1/e,this.sampleCountId.setValue(c);let h=Math.sin(t*R.DEG_TO_RAD);this.minHorizonAngleSineSquaredId.setValue(h*h);let f=10,d=1/(e-.5)*f*2*3.141,u=this.radius,m=.001,p=.1*u,_=2*(p*2*3.141)*this.intensity/e,g=.5*r*a[5];this.spiralTurnsId.setValue(f);let T=this._angleIncCosSin;T[0]=Math.cos(d),T[1]=Math.sin(d),this.angleIncCosSinId.setValue(T),this.maxLevelId.setValue(0),this.invRadiusSquaredId.setValue(1/(u*u)),this.biasId.setValue(m),this.peak2Id.setValue(p*p),this.intensityId.setValue(_),this.powerId.setValue(this.power),this.projectionScaleRadiusId.setValue(g*u),this.randomizeId.setValue(this.randomize?this._blueNoise.value():0),super.execute()}after(){this.ssaoTextureId.setValue(this.ssaoTexture);let e=this.sourceTexture,t=this._ssaoTextureSizeInv;t[0]=1/e.width,t[1]=1/e.height,this.ssaoTextureSizeInvId.setValue(t)}};var HD=[dt],zD=[Zi],Ff=class extends De{type=$a;blurEnabled=!0;randomize=!1;intensity=.5;radius=30;samples=12;power=6;minAngle=10;scale=1;_pass=null;_lighting=!1;constructor(e){super(e,"ssao",{slot:"hdr",glsl:eR,wgsl:tR,debugViews:["ssao"]})}get active(){return this.enabled&&this.type!==$a}get requires(){return this.type===Ka?zD:HD}buildKey(){return this.blurEnabled?"blur":""}createPasses(e,t){let s=this.type===Ka;this._lighting=s;let{cameraComponent:i}=this.cameraFrame,r=s?e.prepassDepth:e.depth;this._pass=new bf(this.device,r.texture,i,this.blurEnabled),s?(i.shaderParams.ssaoEnabled=!0,t.preScene.push(this._pass)):t.postScene.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._lighting=!1}update(){let e=this._pass;e.intensity=this.intensity,e.power=this.power,e.radius=this.radius,e.sampleCount=this.samples,e.minAngle=this.minAngle,e.scale=this.scale,e.randomize=this.randomize,this.setUniform("ssaoTexture",e.ssaoTexture),this.setDefine("SSAO_LIGHTING",this._lighting)}};var oR=`
vec4 SampleTextureCatmullRom(TEXTURE_ACCEPT(tex), vec2 uv, vec2 texSize) {
	vec2 samplePos = uv * texSize;
	vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
	vec2 f = samplePos - texPos1;
	vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
	vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
	vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
	vec2 w3 = f * f * (-0.5 + 0.5 * f);
	vec2 w12 = w1 + w2;
	vec2 offset12 = w2 / (w1 + w2);
	vec2 texPos0 = (texPos1 - 1.0) / texSize;
	vec2 texPos3 = (texPos1 + 2.0) / texSize;
	vec2 texPos12 = (texPos1 + offset12) / texSize;
	vec4 result = vec4(0.0);
	result += texture2DLod(tex, vec2(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`;var nR=`
fn SampleTextureCatmullRom(tex: texture_2d<f32>, texSampler: sampler, uv: vec2f, texSize: vec2f) -> vec4f {
	let samplePos: vec2f = uv * texSize;
	let texPos1: vec2f = floor(samplePos - 0.5) + 0.5;
	let f: vec2f = samplePos - texPos1;
	let w0: vec2f = f * (-0.5 + f * (1.0 - 0.5 * f));
	let w1: vec2f = 1.0 + f * f * (-2.5 + 1.5 * f);
	let w2: vec2f = f * (0.5 + f * (2.0 - 1.5 * f));
	let w3: vec2f = f * f * (-0.5 + 0.5 * f);
	let w12: vec2f = w1 + w2;
	let offset12: vec2f = w2 / w12;
	let texPos0: vec2f = (texPos1 - 1.0) / texSize;
	let texPos3: vec2f = (texPos1 + 2.0) / texSize;
	let texPos12: vec2f = (texPos1 + offset12) / texSize;
	var result: vec4f = vec4f(0.0);
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`;var lR=`
	#include  "sampleCatmullRomPS"
	#include  "reversibleTonemapPS"
	#include  "screenDepthPS"
	uniform sampler2D sourceTexture;
	uniform sampler2D historyTexture;
	uniform mat4 matrix_viewProjectionPrevious;
	uniform mat4 matrix_viewProjectionInverse;
	uniform float taaExposure;
	uniform vec4 jitters;
	uniform vec2 textureSize;
	uniform vec2 historySize;
	varying vec2 uv0;
	const float TAA_MOTION_BLEND = 0.5;
	const float TAA_MOTION_PIXELS = 32.0;
	vec2 reproject(vec2 uv, float depth) {
		depth = depth * 2.0 - 1.0;
		vec4 ndc = vec4(uv * 2.0 - 1.0, depth, 1.0);
		ndc.xy -= jitters.xy;
		vec4 worldPosition = matrix_viewProjectionInverse * ndc;
		worldPosition /= worldPosition.w;
		vec4 screenPrevious = matrix_viewProjectionPrevious * worldPosition;
		return (screenPrevious.xy / screenPrevious.w + jitters.zw) * 0.5 + 0.5;
	}
	vec3 colorClampPremul(vec2 uv, vec3 historyPremul) {
		vec3 minPremul = vec3(9999.0);
		vec3 maxPremul = vec3(-9999.0);
		for(float x = -1.0; x <= 1.0; ++x) {
			for(float y = -1.0; y <= 1.0; ++y) {
				vec4 s = texture2D(sourceTexture, uv + vec2(x, y) / textureSize);
				vec3 premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	#ifdef TAA_UPSCALE
		vec4 upscaleCurrent(vec2 uv, out float weight, out vec3 minPremul, out vec3 maxPremul) {
			vec2 position = uv * textureSize;
			vec2 jitter = jitters.xy * 0.5 * textureSize;
			vec2 nearest = floor(position - jitter);
			float scale = historySize.x / textureSize.x;
			vec4 sum = vec4(0.0);
			float sumWeight = 0.0;
			vec4 nearestColor = vec4(0.0);
			weight = 0.0;
			minPremul = vec3(9999.0);
			maxPremul = vec3(-9999.0);
			for (float x = -1.0; x <= 1.0; ++x) {
				for (float y = -1.0; y <= 1.0; ++y) {
					vec2 texel = nearest + vec2(x, y);
					vec4 s = texture2DLod(sourceTexture, (texel + 0.5) / textureSize, 0.0);
					vec3 premul = s.rgb * s.a;
					minPremul = min(minPremul, premul);
					maxPremul = max(maxPremul, premul);
					if (x == 0.0 && y == 0.0) {
						nearestColor = s;
					}
					vec2 d = (texel + 0.5 + jitter - position) * scale;
					float w = exp(-2.29 * dot(d, d));
					sum += s * w;
					sumWeight += w;
					weight = max(weight, w);
				}
			}
			return sumWeight > 1e-4 ? sum / sumWeight : nearestColor;
		}
	#endif
	void main()
	{
		#ifdef TAA_UPSCALE
			float currentWeight;
			vec3 minPremul;
			vec3 maxPremul;
			vec4 srcColor = upscaleCurrent(uv0, currentWeight, minPremul, maxPremul);
		#else
			vec4 srcColor = texture2D(sourceTexture, uv0);
		#endif
		float linearDepth = getLinearScreenDepth(uv0);
		float depth = delinearizeDepth(linearDepth);
		vec2 historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			vec4 historySample = SampleTextureCatmullRom(TEXTURE_PASS(historyTexture), historyUv, historySize);
		#else
			vec4 historySample = texture2D(historyTexture, historyUv);
		#endif
		vec3 historyPremul = historySample.rgb * historySample.a;
		vec3 srcPremul = srcColor.rgb * srcColor.a;
		#ifdef TAA_UPSCALE
			vec3 historyPremulClamped = clamp(historyPremul, minPremul, maxPremul);
			float blend = 0.1 * currentWeight;
		#else
			vec3 historyPremulClamped = colorClampPremul(uv0, historyPremul);
			float blend = 0.05;
		#endif
		float motion = length((uv0 - historyUv) * historySize);
		blend = mix(blend, max(blend, TAA_MOTION_BLEND), clamp(motion / TAA_MOTION_PIXELS, 0.0, 1.0));
		float mixFactor = (historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0) ?
			1.0 : blend;
		float e = max(taaExposure, 1e-6);
		vec3 mixedPremul = reversibleTonemapInverse(mix(reversibleTonemap(historyPremulClamped * e), reversibleTonemap(srcPremul * e), mixFactor)) / e;
		float a = srcColor.a;
		const float UNPREMUL_EPS = 1.0 / 255.0;
		vec3 rgbStraight = (a > UNPREMUL_EPS) ? (mixedPremul / a) : srcColor.rgb;
		gl_FragColor = vec4(rgbStraight, a);
	}
`;var cR=`
	#include "sampleCatmullRomPS"
	#include "reversibleTonemapPS"
	#include "screenDepthPS"
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	var historyTexture: texture_2d<f32>;
	var historyTextureSampler: sampler;
	uniform matrix_viewProjectionPrevious: mat4x4f;
	uniform matrix_viewProjectionInverse: mat4x4f;
	uniform taaExposure: f32;
	uniform jitters: vec4f;
	uniform textureSize: vec2f;
	uniform historySize: vec2f;
	varying uv0: vec2f;
	const TAA_MOTION_BLEND: f32 = 0.5;
	const TAA_MOTION_PIXELS: f32 = 32.0;
	fn reproject(uv_in: vec2f, depth: f32) -> vec2f {
		var uv = vec2f(uv_in.x, 1.0 - uv_in.y);
		var ndc = vec4f(uv * 2.0 - 1.0, depth, 1.0);
		ndc = vec4f(ndc.xy - uniform.jitters.xy, ndc.zw);
		var worldPosition = uniform.matrix_viewProjectionInverse * ndc;
		worldPosition = worldPosition / worldPosition.w;
		let screenPrevious = uniform.matrix_viewProjectionPrevious * worldPosition;
		var result = (screenPrevious.xy / screenPrevious.w + uniform.jitters.zw) * 0.5 + 0.5;
		result.y = 1.0 - result.y;
		return result;
	}
	fn colorClampPremul(uv: vec2f, historyPremul: vec3f) -> vec3f {
		var minPremul = vec3f(9999.0);
		var maxPremul = vec3f(-9999.0);
		for (var ix: i32 = -1; ix <= 1; ix = ix + 1) {
			for (var iy: i32 = -1; iy <= 1; iy = iy + 1) {
				let s = textureSample(sourceTexture, sourceTextureSampler, uv + vec2f(f32(ix), f32(iy)) / uniform.textureSize);
				let premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	#ifdef TAA_UPSCALE
		struct UpscaleSample {
			color: vec4f,
			weight: f32,
			minPremul: vec3f,
			maxPremul: vec3f
		};
		fn upscaleCurrent(uv: vec2f) -> UpscaleSample {
			let position = uv * uniform.textureSize;
			let jitter = vec2f(uniform.jitters.x, -uniform.jitters.y) * 0.5 * uniform.textureSize;
			let nearest = floor(position - jitter);
			let scale = uniform.historySize.x / uniform.textureSize.x;
			var result: UpscaleSample;
			var sum = vec4f(0.0);
			var sumWeight: f32 = 0.0;
			var nearestColor = vec4f(0.0);
			result.weight = 0.0;
			result.minPremul = vec3f(9999.0);
			result.maxPremul = vec3f(-9999.0);
			for (var ix: i32 = -1; ix <= 1; ix = ix + 1) {
				for (var iy: i32 = -1; iy <= 1; iy = iy + 1) {
					let texel = nearest + vec2f(f32(ix), f32(iy));
					let s = textureSampleLevel(sourceTexture, sourceTextureSampler, (texel + 0.5) / uniform.textureSize, 0.0);
					let premul = s.rgb * s.a;
					result.minPremul = min(result.minPremul, premul);
					result.maxPremul = max(result.maxPremul, premul);
					if (ix == 0 && iy == 0) {
						nearestColor = s;
					}
					let d = (texel + 0.5 + jitter - position) * scale;
					let w = exp(-2.29 * dot(d, d));
					sum = sum + s * w;
					sumWeight = sumWeight + w;
					result.weight = max(result.weight, w);
				}
			}
			result.color = select(nearestColor, sum / max(sumWeight, 1e-6), sumWeight > 1e-4);
			return result;
		}
	#endif
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		#ifdef TAA_UPSCALE
			let upscaled = upscaleCurrent(uv0);
			let srcColor = upscaled.color;
		#else
			let srcColor = textureSample(sourceTexture, sourceTextureSampler, uv0);
		#endif
		let linearDepth = getLinearScreenDepth(uv0);
		let depth = delinearizeDepth(linearDepth);
		let historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			var historySample: vec4f = SampleTextureCatmullRom(historyTexture, historyTextureSampler, historyUv, uniform.historySize);
		#else
			var historySample: vec4f = textureSample(historyTexture, historyTextureSampler, historyUv);
		#endif
		let historyPremul = historySample.rgb * historySample.a;
		let srcPremul = srcColor.rgb * srcColor.a;
		#ifdef TAA_UPSCALE
			let historyPremulClamped = clamp(historyPremul, upscaled.minPremul, upscaled.maxPremul);
			let baseBlend = 0.1 * upscaled.weight;
		#else
			let historyPremulClamped = colorClampPremul(uv0, historyPremul);
			let baseBlend: f32 = 0.05;
		#endif
		let motion = length((uv0 - historyUv) * uniform.historySize);
		let blend = mix(baseBlend, max(baseBlend, TAA_MOTION_BLEND), clamp(motion / TAA_MOTION_PIXELS, 0.0, 1.0));
		let mixFactor_condition = historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0;
		let mixFactor = select(blend, 1.0, mixFactor_condition);
		let e = max(uniform.taaExposure, 1e-6);
		let mixedPremul = reversibleTonemapInverse(mix(reversibleTonemap(historyPremulClamped * e), reversibleTonemap(srcPremul * e), mixFactor)) / e;
		let a = srcColor.a;
		let UNPREMUL_EPS = 1.0 / 255.0;
		let rgbStraight = select(srcColor.rgb, mixedPremul / a, a > UNPREMUL_EPS);
		output.color = vec4f(rgbStraight, a);
		return output;
	}
`;var Of=class extends _e{historyIndex=0;historyTexture=null;historyTextures=[];historyRenderTargets=[];sourceTexture=null;upscale=!1;toneMapping=Ni;constructor(e,t,s={}){super(e),this.cameraComponent=t,this.upscale=s.upscale??!1,I.get(e,L).set("sampleCatmullRomPS",oR),I.get(e,b).set("sampleCatmullRomPS",nR),I.get(e,L).set("taaResolvePS",lR),I.get(e,b).set("taaResolvePS",cR);let i=new Map;i.set("QUALITY_HIGH",!0),this.upscale&&i.set("TAA_UPSCALE",!0);let{depth:r}=s,a;r?(r.defines.forEach((l,c)=>i.set(c,l)),a=r.key):a=W.addScreenDepthChunkDefines(t.shaderParams,i),this.shader=W.createShader(e,{uniqueName:`TaaResolveShader${this.upscale?"Upscale":""}${a}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"taaResolvePS",fragmentDefines:i});let{scope:o}=e;this.sourceTextureId=o.resolve("sourceTexture"),this.textureSizeId=o.resolve("textureSize"),this.textureSize=new Float32Array(2),this.historySizeId=o.resolve("historySize"),this.historySize=new Float32Array(2),this.historyTextureId=o.resolve("historyTexture"),this.viewProjPrevId=o.resolve("matrix_viewProjectionPrevious"),this.viewProjInvId=o.resolve("matrix_viewProjectionInverse"),this.jittersId=o.resolve("jitters"),this.cameraParams=new Float32Array(4),this.cameraParamsId=o.resolve("camera_params"),this.exposureId=o.resolve("exposure"),this.taaExposureId=o.resolve("taaExposure"),this.setup(s.format??q)}destroy(){this.historyRenderTargets.forEach(e=>{e.destroyTextureBuffers(),e.destroy()}),this.historyRenderTargets.length=0,this.historyTextures.length=0,this.historyTexture=null,this.renderTarget=null,this.sourceTexture=null,super.destroy()}setup(e){let t=this.device.getRenderableHdrFormat([Le,Ie],!0)??e;for(let s=0;s<2;++s)this.historyTextures[s]=new V(this.device,{name:`TAA-History-${s}`,width:4,height:4,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.historyRenderTargets[s]=new Z({colorBuffer:this.historyTextures[s],depth:!1});this.historyTexture=this.historyTextures[0],this.init(this.historyRenderTargets[0],{resizeSource:this.upscale?this.cameraComponent.renderTarget:null})}setSourceTexture(e){this.sourceTexture=e,this.upscale||(this.resizeSource=e)}before(){let e=this.historyTextures[1-this.historyIndex];this.sourceTextureId.setValue(this.sourceTexture),this.historyTextureId.setValue(e),this.textureSize[0]=this.sourceTexture.width,this.textureSize[1]=this.sourceTexture.height,this.textureSizeId.setValue(this.textureSize),this.historySize[0]=e.width,this.historySize[1]=e.height,this.historySizeId.setValue(this.historySize);let t=this.cameraComponent.camera;this.viewProjPrevId.setValue(t._viewProjPrevious.data),this.viewProjInvId.setValue(t._viewProjInverse.data),this.jittersId.setValue(t._jitters),this.cameraParamsId.setValue(t.fillShaderParams(this.cameraParams)),this.taaExposureId.setValue(this.toneMapping===ys?1:this.exposureId.value??1)}update(){return this.historyIndex=1-this.historyIndex,this.historyTexture=this.historyTextures[this.historyIndex],this.renderTarget=this.historyRenderTargets[this.historyIndex],this.historyTexture}};var Nf=class extends De{enabled=!1;jitter=1;upscale=!1;_pass=null;_upscale=!1;constructor(e){super(e,"taa",{requires:[dt]})}get cameraJitter(){return this.jitter}buildKey(){return`${this.upscale}`}createPasses(e,t){let{cameraFrame:s}=this;this._upscale=this.upscale,this._pass=new Of(this.device,s.cameraComponent,{upscale:this.upscale,format:s.hdrFormat,depth:e.depth}),t.resolve.push(this._pass)}destroyPasses(){this._pass?.destroy(),this._pass=null,this._upscale=!1}update(){this._pass.toneMapping=this.cameraFrame.rendering.toneMapping}resolveScene(e){let t=this._pass;if(t.setSourceTexture(e.texture),e.texture=t.update(),this._upscale){let s=t.cameraComponent.renderTarget??t.device.backBuffer;e.width=s.width,e.height=s.height}}};var hR=`
	uniform vec4 vignetterParams;
	uniform vec3 vignetteColor;
	
	float dVignette;
	
	float calcVignette(vec2 uv) {
		float inner = vignetterParams.x;
		float outer = vignetterParams.y;
		float curvature = vignetterParams.z;
		float intensity = vignetterParams.w;
		vec2 curve = pow(abs(uv * 2.0 -1.0), vec2(1.0 / curvature));
		float edge = pow(length(curve), curvature);
		dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
		return dVignette;
	}
	vec3 applyVignette(vec3 color, vec2 uv) {
		return mix(vignetteColor, color, calcVignette(uv));
	}
	vec3 debugVignette() {
		return vec3(dVignette);
	}
`;var fR=`
	uniform vignetterParams: vec4f;
	uniform vignetteColor: vec3f;
	
	var<private> dVignette: f32;
	
	fn calcVignette(uv: vec2f) -> f32 {
		let inner = uniform.vignetterParams.x;
		let outer = uniform.vignetterParams.y;
		let curvature = uniform.vignetterParams.z;
		let intensity = uniform.vignetterParams.w;
		let curve = pow(abs(uv * 2.0 - 1.0), vec2f(1.0 / curvature));
		let edge = pow(length(curve), curvature);
		dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
		return dVignette;
	}
	fn applyVignette(color: vec3f, uv: vec2f) -> vec3f {
		return mix(uniform.vignetteColor, color, calcVignette(uv));
	}
	fn debugVignette() -> vec3f {
		return vec3f(dVignette);
	}
`;var Bf=class extends De{intensity=0;inner=.5;outer=1;curvature=.5;color=new D(0,0,0);_params=new Float32Array(4);_color=new Float32Array(3);constructor(e){super(e,"vignette",{slot:"ldr",glsl:hR,wgsl:fR,debugViews:["vignette"]})}get active(){return this.enabled&&this.intensity>0}update(){let e=this._params;e[0]=this.inner,e[1]=this.outer,e[2]=this.curvature,e[3]=this.intensity,this.setUniform("vignetterParams",e);let{color:t,_color:s}=this;s[0]=t.r,s[1]=t.g,s[2]=t.b,this.setUniform("vignetteColor",s)}};var dR=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform vec3 uFogCameraPos;
	uniform vec3 uFogCameraFwd;
	uniform mat4 uFogInvView;
	uniform vec2 uFogProjScale;
	uniform vec3 uFogTint;
	uniform vec3 uFogLightColor;
	uniform vec3 uFogLightDir;
	uniform vec3 uFogAmbient;
	uniform vec4 uFogParams;
	uniform vec4 uFogScatterParams;
	uniform float uFogExtinction;
	#ifdef FOG_SHADOWS
		uniform mat4 uFogShadowMatrixPalette[4];
		uniform vec4 uFogShadowCascadeDistances;
		uniform vec4 uFogShadowParams;
		#ifdef FOG_SHADOW_PCF
			uniform sampler2DShadow uFogShadowMap;
		#else
			uniform sampler2D uFogShadowMap;
		#endif
		#ifdef FOG_SHADOW_VSM
			float saturate(float x) {
				return clamp(x, 0.0, 1.0);
			}
			#include "shadowEVSMExponentPS"
			#include "shadowEVSMPS"
			#ifdef FOG_SHADOW_VSM_32F
				const float fogVsmExponent = VSM_EXPONENT_32F;
			#else
				const float fogVsmExponent = VSM_EXPONENT_16F;
			#endif
		#endif
		float sampleFogShadow(vec3 worldPos, float viewDepth) {
			if (viewDepth >= uFogShadowParams.w) return 1.0;
			vec4 comparisons = step(uFogShadowCascadeDistances, vec4(viewDepth));
			int cascadeIndex = int(min(dot(comparisons, vec4(1.0)), uFogShadowParams.x - 1.0));
			vec3 shadowCoord = (uFogShadowMatrixPalette[cascadeIndex] * vec4(worldPos, 1.0)).xyz;
			float z = min(shadowCoord.z - uFogShadowParams.y, 0.9999);
			#if defined(FOG_SHADOW_PCF)
				return textureShadow(uFogShadowMap, vec3(shadowCoord.xy, z));
			#elif defined(FOG_SHADOW_VSM)
				vec3 moments = texture2DLod(uFogShadowMap, shadowCoord.xy, 0.0).xyz;
				return calculateEVSM(moments, z, uFogShadowParams.z, fogVsmExponent);
			#else
				return step(z, texture2D(uFogShadowMap, shadowCoord.xy).r);
			#endif
		}
	#endif
	float fogNoise(vec2 fragCoord) {
		const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	float fogPhase(float cosTheta, float g) {
		float g2 = g * g;
		float denom = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	void main() {
		vec2 ndcUV = uv0;
		#ifdef WEBGPU
			ndcUV.y = 1.0 - ndcUV.y;
		#endif
		vec2 ndc = ndcUV * 2.0 - 1.0;
		vec3 rayDir = normalize((uFogInvView * vec4(ndc * uFogProjScale, -1.0, 0.0)).xyz);
		float rayDot = max(dot(rayDir, uFogCameraFwd), 0.001);
		float rayLength = min(getLinearScreenDepth(uv0) / rayDot, uFogParams.w);
		float stepCount = uFogScatterParams.y;
		float dt = rayLength / stepCount;
		float noise = fract(fogNoise(gl_FragCoord.xy) + uFogScatterParams.z);
		vec3 sunLight = uFogLightColor * fogPhase(dot(rayDir, uFogLightDir), uFogScatterParams.x);
		vec3 inscatter = vec3(0.0);
		float transmittance = 1.0;
		for (float i = 0.0; i < stepCount; i += 1.0) {
			float t = (i + noise) * dt;
			vec3 pos = uFogCameraPos + rayDir * t;
			float density = uFogParams.x * exp(-uFogParams.z * max(pos.y - uFogParams.y, 0.0));
			float shadow = 1.0;
			#ifdef FOG_SHADOWS
				shadow = mix(1.0, sampleFogShadow(pos, t * rayDot), uFogScatterParams.w);
			#endif
			vec3 radiance = sunLight * shadow + uFogAmbient;
			inscatter += transmittance * uFogTint * radiance * (density * dt);
			transmittance *= exp(-uFogExtinction * density * dt);
			if (transmittance < 0.005) break;
		}
		gl_FragColor = vec4(inscatter, transmittance);
	}
`;var uR=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	uniform uFogCameraPos: vec3f;
	uniform uFogCameraFwd: vec3f;
	uniform uFogInvView: mat4x4f;
	uniform uFogProjScale: vec2f;
	uniform uFogTint: vec3f;
	uniform uFogLightColor: vec3f;
	uniform uFogLightDir: vec3f;
	uniform uFogAmbient: vec3f;
	uniform uFogParams: vec4f;
	uniform uFogScatterParams: vec4f;
	uniform uFogExtinction: f32;
	#ifdef FOG_SHADOWS
		uniform uFogShadowMatrixPalette: array<mat4x4f, 4>;
		uniform uFogShadowCascadeDistances: vec4f;
		uniform uFogShadowParams: vec4f;
		#ifdef FOG_SHADOW_PCF
			var uFogShadowMap: texture_depth_2d;
			var uFogShadowMapSampler: sampler_comparison;
		#else
			var uFogShadowMap: texture_2d<f32>;
			var uFogShadowMapSampler: sampler;
		#endif
		#ifdef FOG_SHADOW_VSM
			#include "shadowEVSMExponentPS"
			#include "shadowEVSMPS"
			#ifdef FOG_SHADOW_VSM_32F
				const fogVsmExponent: f32 = VSM_EXPONENT_32F;
			#else
				const fogVsmExponent: f32 = VSM_EXPONENT_16F;
			#endif
		#endif
		fn sampleFogShadow(worldPos: vec3f, viewDepth: f32) -> f32 {
			if (viewDepth >= uniform.uFogShadowParams.w) {
				return 1.0;
			}
			let comparisons: vec4f = step(uniform.uFogShadowCascadeDistances, vec4f(viewDepth));
			let cascadeIndex: i32 = i32(min(dot(comparisons, vec4f(1.0)), uniform.uFogShadowParams.x - 1.0));
			let shadowCoord: vec3f = (uniform.uFogShadowMatrixPalette[cascadeIndex] * vec4f(worldPos, 1.0)).xyz;
			let z: f32 = min(shadowCoord.z - uniform.uFogShadowParams.y, 0.9999);
			#if defined(FOG_SHADOW_PCF)
				return textureSampleCompareLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, z);
			#elif defined(FOG_SHADOW_VSM)
				let moments: vec3f = textureSampleLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, 0.0).xyz;
				return calculateEVSM(moments, z, uniform.uFogShadowParams.z, fogVsmExponent);
			#else
				return step(z, textureSampleLevel(uFogShadowMap, uFogShadowMapSampler, shadowCoord.xy, 0.0).r);
			#endif
		}
	#endif
	fn fogNoise(fragCoord: vec2f) -> f32 {
		const magic: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	fn fogPhase(cosTheta: f32, g: f32) -> f32 {
		let g2: f32 = g * g;
		let denom: f32 = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let ndcUV: vec2f = vec2f(input.uv0.x, 1.0 - input.uv0.y);
		let ndc: vec2f = ndcUV * 2.0 - 1.0;
		let rayDir: vec3f = normalize((uniform.uFogInvView * vec4f(ndc * uniform.uFogProjScale, -1.0, 0.0)).xyz);
		let rayDot: f32 = max(dot(rayDir, uniform.uFogCameraFwd), 0.001);
		let rayLength: f32 = min(getLinearScreenDepth(input.uv0) / rayDot, uniform.uFogParams.w);
		let stepCount: f32 = uniform.uFogScatterParams.y;
		let dt: f32 = rayLength / stepCount;
		let noise: f32 = fract(fogNoise(pcPosition.xy) + uniform.uFogScatterParams.z);
		let sunLight: vec3f = uniform.uFogLightColor * fogPhase(dot(rayDir, uniform.uFogLightDir), uniform.uFogScatterParams.x);
		var inscatter: vec3f = vec3f(0.0);
		var transmittance: f32 = 1.0;
		for (var i: f32 = 0.0; i < stepCount; i += 1.0) {
			let t: f32 = (i + noise) * dt;
			let pos: vec3f = uniform.uFogCameraPos + rayDir * t;
			let density: f32 = uniform.uFogParams.x * exp(-uniform.uFogParams.z * max(pos.y - uniform.uFogParams.y, 0.0));
			var shadow: f32 = 1.0;
			#ifdef FOG_SHADOWS
				shadow = mix(1.0, sampleFogShadow(pos, t * rayDot), uniform.uFogScatterParams.w);
			#endif
			let radiance: vec3f = sunLight * shadow + uniform.uFogAmbient;
			inscatter += transmittance * uniform.uFogTint * radiance * (density * dt);
			transmittance *= exp(-uniform.uFogExtinction * density * dt);
			if (transmittance < 0.005) {
				break;
			}
		}
		output.color = vec4f(inscatter, transmittance);
		return output;
	}
`;var mR=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform sampler2D uFogTexture;
	uniform vec4 uFogTextureSize;
	void main() {
		float depth = getLinearScreenDepth(uv0);
		vec2 texel = uv0 * uFogTextureSize.xy - 0.5;
		vec2 base = (floor(texel) + 0.5) * uFogTextureSize.zw;
		vec2 f = fract(texel);
		vec2 uvs[4];
		uvs[0] = base;
		uvs[1] = base + vec2(uFogTextureSize.z, 0.0);
		uvs[2] = base + vec2(0.0, uFogTextureSize.w);
		uvs[3] = base + uFogTextureSize.zw;
		vec4 bilinear = vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
		vec4 sum = vec4(0.0);
		float sumWeight = 0.0;
		for (int i = 0; i < 4; i++) {
			float sampleDepth = getLinearScreenDepth(uvs[i]);
			float w = bilinear[i] / (1.0 + 16.0 * abs(sampleDepth - depth) / max(depth, 0.001));
			sum += texture2D(uFogTexture, uvs[i]) * w;
			sumWeight += w;
		}
		gl_FragColor = sum / max(sumWeight, 0.0001);
	}
`;var pR=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	var uFogTexture: texture_2d<f32>;
	var uFogTextureSampler: sampler;
	uniform uFogTextureSize: vec4f;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let depth: f32 = getLinearScreenDepth(input.uv0);
		let texel: vec2f = input.uv0 * uniform.uFogTextureSize.xy - 0.5;
		let base: vec2f = (floor(texel) + 0.5) * uniform.uFogTextureSize.zw;
		let f: vec2f = fract(texel);
		var uvs: array<vec2f, 4>;
		uvs[0] = base;
		uvs[1] = base + vec2f(uniform.uFogTextureSize.z, 0.0);
		uvs[2] = base + vec2f(0.0, uniform.uFogTextureSize.w);
		uvs[3] = base + uniform.uFogTextureSize.zw;
		let bilinear: vec4f = vec4f((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
		var sum: vec4f = vec4f(0.0);
		var sumWeight: f32 = 0.0;
		for (var i: i32 = 0; i < 4; i += 1) {
			let sampleDepth: f32 = getLinearScreenDepth(uvs[i]);
			let w: f32 = bilinear[i] / (1.0 + 16.0 * abs(sampleDepth - depth) / max(depth, 0.001));
			sum += textureSampleLevel(uFogTexture, uFogTextureSampler, uvs[i], 0.0) * w;
			sumWeight += w;
		}
		output.color = sum / max(sumWeight, 0.0001);
		return output;
	}
`;var _R=`
	#include "screenDepthPS"
	#include "clusteredLightUtilsPS"
	float square(float x) {
		return x * x;
	}
	float saturate(float x) {
		return clamp(x, 0.0, 1.0);
	}
	#include "falloffInvSquaredPS"
	#include "falloffLinearPS"
	#include "spotPS"
	#ifdef VOL_COOKIES
		#include "clusteredLightCookiesPS"
	#endif
	varying vec2 uv0;
	uniform vec3 uVolCameraPos;
	uniform vec3 uVolCameraFwd;
	uniform mat4 uVolInvView;
	uniform vec2 uVolProjScale;
	uniform vec3 uVolTint;
	uniform vec4 uVolFogParams;
	uniform vec4 uVolMarchParams;
	uniform vec4 uVolLightPosRange;
	uniform vec4 uVolLightSphere;
	uniform vec3 uVolLightColor;
	uniform vec4 uVolLightDir;
	uniform vec4 uVolLightSpot;
	uniform vec4 uVolLightAtten;
	#if defined(VOL_SHADOWS) || defined(VOL_COOKIES)
		uniform mat4 uVolLightProjMatrix;
		uniform vec4 uVolLightAtlas;
		uniform vec2 shadowAtlasParams;
	#endif
	#ifdef VOL_SHADOWS
		uniform sampler2DShadow shadowAtlasTexture;
		float volSampleShadow(vec3 pos, vec3 lightVec, float spiral) {
			vec2 tapOffset = vec2(cos(spiral), sin(spiral)) / shadowAtlasParams.x;
			if (uVolLightDir.w > 0.0) {
				vec4 projPos = uVolLightProjMatrix * vec4(pos, 1.0);
				vec3 shadowCoord = projPos.xyz / projPos.w;
				return textureShadow(shadowAtlasTexture, vec3(shadowCoord.xy + tapOffset, shadowCoord.z));
			}
			vec2 uv = getCubemapAtlasCoordinates(uVolLightAtlas.xyz, shadowAtlasParams.y, shadowAtlasParams.x, lightVec);
			float shadowZ = length(lightVec) / uVolLightPosRange.w + uVolLightAtlas.w;
			return textureShadow(shadowAtlasTexture, vec3(uv + tapOffset, shadowZ));
		}
	#endif
	#ifdef VOL_COOKIES
		uniform sampler2D cookieAtlasTexture;
		uniform vec4 uVolLightCookieChannel;
		vec3 volSampleCookie(vec3 pos, vec3 lightVec) {
			if (uVolLightDir.w > 0.0) {
				return getCookie2DClustered(TEXTURE_PASS(cookieAtlasTexture), uVolLightProjMatrix, pos,
					uVolLightSpot.w, uVolLightCookieChannel);
			}
			return getCookieCubeClustered(TEXTURE_PASS(cookieAtlasTexture), lightVec, uVolLightSpot.w,
				uVolLightCookieChannel, shadowAtlasParams.x, shadowAtlasParams.y, uVolLightAtlas.xyz);
		}
	#endif
	float fogNoise(vec2 fragCoord) {
		const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	float fogPhase(float cosTheta, float g) {
		float g2 = g * g;
		float denom = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	float volFogSegmentDepth(float s0, float s1, float h0, float rayDirY) {
		if (s1 <= s0) return 0.0;
		float density = uVolFogParams.x;
		float falloff = uVolFogParams.z;
		float hMid = h0 + rayDirY * (s0 + s1) * 0.5;
		if (hMid <= 0.0) {
			return density * (s1 - s0);
		}
		float scale = falloff * rayDirY;
		if (abs(scale) < 1e-6) {
			return density * exp(-falloff * hMid) * (s1 - s0);
		}
		return density * (exp(-falloff * (h0 + rayDirY * s0)) - exp(-falloff * (h0 + rayDirY * s1))) / scale;
	}
	vec2 volClipCone(vec2 span, float root, float gradient, float axial) {
		if (axial < 0.0) return span;
		return gradient > 0.0 ? vec2(max(span.x, root), span.y) : vec2(span.x, min(span.y, root));
	}
	float volFogOpticalDepth(float t, float rayDirY) {
		float h0 = uVolCameraPos.y - uVolFogParams.y;
		float sCross = abs(rayDirY) > 1e-6 ? clamp(-h0 / rayDirY, 0.0, t) : 0.0;
		float depth = volFogSegmentDepth(0.0, sCross, h0, rayDirY) +
					  volFogSegmentDepth(sCross, t, h0, rayDirY);
		return depth * uVolMarchParams.w;
	}
	void main() {
		vec2 ndcUV = uv0;
		#ifdef WEBGPU
			ndcUV.y = 1.0 - ndcUV.y;
		#endif
		vec2 ndc = ndcUV * 2.0 - 1.0;
		vec3 rayDir = normalize((uVolInvView * vec4(ndc * uVolProjScale, -1.0, 0.0)).xyz);
		float rayDot = max(dot(rayDir, uVolCameraFwd), 0.001);
		float sceneT = min(getLinearScreenDepth(uv0) / rayDot, uVolFogParams.w);
		vec3 sphereToCam = uVolCameraPos - uVolLightSphere.xyz;
		float halfB = dot(sphereToCam, rayDir);
		float c = dot(sphereToCam, sphereToCam) - uVolLightSphere.w * uVolLightSphere.w;
		float discriminant = halfB * halfB - c;
		if (discriminant <= 0.0) discard;
		float rootOffset = sqrt(discriminant);
		float t0 = max(-halfB - rootOffset, 0.0);
		float t1 = min(-halfB + rootOffset, sceneT);
		if (uVolLightDir.w > 0.0) {
			vec3 apexToCam = uVolCameraPos - uVolLightPosRange.xyz;
			float axisStart = dot(apexToCam, uVolLightDir.xyz);
			float axisRate = dot(rayDir, uVolLightDir.xyz);
			if (abs(axisRate) > 1e-6) {
				float tApex = -axisStart / axisRate;
				float tRange = (uVolLightPosRange.w - axisStart) / axisRate;
				t0 = max(t0, min(tApex, tRange));
				t1 = min(t1, max(tApex, tRange));
			} else if (axisStart < 0.0 || axisStart > uVolLightPosRange.w) {
				discard;
			}
			float cosSqr = uVolLightSpot.y * uVolLightSpot.y;
			float qa = axisRate * axisRate - cosSqr;
			float qb = axisRate * axisStart - cosSqr * dot(rayDir, apexToCam);
			float qc = axisStart * axisStart - cosSqr * dot(apexToCam, apexToCam);
			vec2 span = vec2(t0, t1);
			if (abs(qa) > 1e-6) {
				float discriminantCone = qb * qb - qa * qc;
				if (discriminantCone > 0.0) {
					float rootOffsetCone = sqrt(discriminantCone);
					float rootA = (-qb - rootOffsetCone) / qa;
					float rootB = (-qb + rootOffsetCone) / qa;
					span = volClipCone(span, rootA, qa * rootA + qb, axisStart + rootA * axisRate);
					span = volClipCone(span, rootB, qa * rootB + qb, axisStart + rootB * axisRate);
				}
			} else if (abs(qb) > 1e-6) {
				float root = -0.5 * qc / qb;
				span = volClipCone(span, root, qb, axisStart + root * axisRate);
			}
			t0 = span.x;
			t1 = span.y;
		}
		if (t1 <= t0) discard;
		float stepCount = uVolMarchParams.y;
		float dt = (t1 - t0) / stepCount;
		float noise = fract(fogNoise(gl_FragCoord.xy) + uVolMarchParams.z);
		vec3 inscatter = vec3(0.0);
		for (float i = 0.0; i < stepCount; i += 1.0) {
			float t = t0 + (i + noise) * dt;
			vec3 pos = uVolCameraPos + rayDir * t;
			float density = uVolFogParams.x * exp(-uVolFogParams.z * max(pos.y - uVolFogParams.y, 0.0));
			vec3 lightVec = pos - uVolLightPosRange.xyz;
			vec3 lightDirNorm = normalize(lightVec);
			float atten = uVolLightAtten.x > 0.0 ?
				getFalloffLinear(uVolLightPosRange.w, lightVec) :
				getFalloffInvSquared(uVolLightPosRange.w, lightVec);
			if (uVolLightDir.w > 0.0) {
				atten *= getSpotEffect(uVolLightDir.xyz, uVolLightSpot.x, uVolLightSpot.y, lightDirNorm);
			}
			if (atten > 0.00001) {
				#ifdef VOL_SHADOWS
					if (uVolLightSpot.z > 0.0) {
						float spiral = (i + noise) * 2.39996;
						atten *= mix(1.0, volSampleShadow(pos, lightVec, spiral), uVolLightSpot.z);
					}
				#endif
				vec3 radiance = uVolLightColor;
				#ifdef VOL_COOKIES
					if (uVolLightSpot.w > 0.0) {
						radiance *= volSampleCookie(pos, lightVec);
					}
				#endif
				float transmittance = exp(-volFogOpticalDepth(t, rayDir.y));
				float phase = fogPhase(dot(rayDir, -lightDirNorm), uVolMarchParams.x);
				inscatter += transmittance * uVolTint * radiance * (atten * phase * density * dt);
			}
		}
		gl_FragColor = vec4(inscatter, 1.0);
	}
`;var gR=`
	#include "screenDepthPS"
	#include "clusteredLightUtilsPS"
	fn square(x: f32) -> f32 {
		return x * x;
	}
	#include "falloffInvSquaredPS"
	#include "falloffLinearPS"
	#include "spotPS"
	#ifdef VOL_COOKIES
		#include "clusteredLightCookiesPS"
	#endif
	varying uv0: vec2f;
	uniform uVolCameraPos: vec3f;
	uniform uVolCameraFwd: vec3f;
	uniform uVolInvView: mat4x4f;
	uniform uVolProjScale: vec2f;
	uniform uVolTint: vec3f;
	uniform uVolFogParams: vec4f;
	uniform uVolMarchParams: vec4f;
	uniform uVolLightPosRange: vec4f;
	uniform uVolLightSphere: vec4f;
	uniform uVolLightColor: vec3f;
	uniform uVolLightDir: vec4f;
	uniform uVolLightSpot: vec4f;
	uniform uVolLightAtten: vec4f;
	#if defined(VOL_SHADOWS) || defined(VOL_COOKIES)
		uniform uVolLightProjMatrix: mat4x4f;
		uniform uVolLightAtlas: vec4f;
		uniform shadowAtlasParams: vec2f;
	#endif
	#ifdef VOL_SHADOWS
		var shadowAtlasTexture: texture_depth_2d;
		var shadowAtlasTextureSampler: sampler_comparison;
		fn volSampleShadow(pos: vec3f, lightVec: vec3f, spiral: f32) -> f32 {
			let tapOffset: vec2f = vec2f(cos(spiral), sin(spiral)) / uniform.shadowAtlasParams.x;
			if (uniform.uVolLightDir.w > 0.0) {
				let projPos: vec4f = uniform.uVolLightProjMatrix * vec4f(pos, 1.0);
				let shadowCoord: vec3f = projPos.xyz / projPos.w;
				return textureSampleCompareLevel(shadowAtlasTexture, shadowAtlasTextureSampler, shadowCoord.xy + tapOffset, shadowCoord.z);
			}
			let uv: vec2f = getCubemapAtlasCoordinates(uniform.uVolLightAtlas.xyz, uniform.shadowAtlasParams.y, uniform.shadowAtlasParams.x, lightVec);
			let shadowZ: f32 = length(lightVec) / uniform.uVolLightPosRange.w + uniform.uVolLightAtlas.w;
			return textureSampleCompareLevel(shadowAtlasTexture, shadowAtlasTextureSampler, uv + tapOffset, shadowZ);
		}
	#endif
	#ifdef VOL_COOKIES
		var cookieAtlasTexture: texture_2d<f32>;
		var cookieAtlasTextureSampler: sampler;
		uniform uVolLightCookieChannel: vec4f;
		fn volSampleCookie(pos: vec3f, lightVec: vec3f) -> vec3f {
			if (uniform.uVolLightDir.w > 0.0) {
				return getCookie2DClustered(cookieAtlasTexture, cookieAtlasTextureSampler, uniform.uVolLightProjMatrix,
					pos, uniform.uVolLightSpot.w, uniform.uVolLightCookieChannel);
			}
			return getCookieCubeClustered(cookieAtlasTexture, cookieAtlasTextureSampler, lightVec,
				uniform.uVolLightSpot.w, uniform.uVolLightCookieChannel, uniform.shadowAtlasParams.x,
				uniform.shadowAtlasParams.y, uniform.uVolLightAtlas.xyz);
		}
	#endif
	fn fogNoise(fragCoord: vec2f) -> f32 {
		const magic: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(magic.z * fract(dot(fragCoord, magic.xy)));
	}
	fn fogPhase(cosTheta: f32, g: f32) -> f32 {
		let g2: f32 = g * g;
		let denom: f32 = 1.0 + g2 - 2.0 * g * cosTheta;
		return (1.0 - g2) / (12.56637 * denom * sqrt(denom));
	}
	fn volFogSegmentDepth(s0: f32, s1: f32, h0: f32, rayDirY: f32) -> f32 {
		if (s1 <= s0) {
			return 0.0;
		}
		let density: f32 = uniform.uVolFogParams.x;
		let falloff: f32 = uniform.uVolFogParams.z;
		let hMid: f32 = h0 + rayDirY * (s0 + s1) * 0.5;
		if (hMid <= 0.0) {
			return density * (s1 - s0);
		}
		let scale: f32 = falloff * rayDirY;
		if (abs(scale) < 1e-6) {
			return density * exp(-falloff * hMid) * (s1 - s0);
		}
		return density * (exp(-falloff * (h0 + rayDirY * s0)) - exp(-falloff * (h0 + rayDirY * s1))) / scale;
	}
	fn volClipCone(span: vec2f, root: f32, gradient: f32, axial: f32) -> vec2f {
		if (axial < 0.0) {
			return span;
		}
		if (gradient > 0.0) {
			return vec2f(max(span.x, root), span.y);
		}
		return vec2f(span.x, min(span.y, root));
	}
	fn volFogOpticalDepth(t: f32, rayDirY: f32) -> f32 {
		let h0: f32 = uniform.uVolCameraPos.y - uniform.uVolFogParams.y;
		var sCross: f32 = 0.0;
		if (abs(rayDirY) > 1e-6) {
			sCross = clamp(-h0 / rayDirY, 0.0, t);
		}
		let depth: f32 = volFogSegmentDepth(0.0, sCross, h0, rayDirY) +
						volFogSegmentDepth(sCross, t, h0, rayDirY);
		return depth * uniform.uVolMarchParams.w;
	}
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let ndcUV: vec2f = vec2f(input.uv0.x, 1.0 - input.uv0.y);
		let ndc: vec2f = ndcUV * 2.0 - 1.0;
		let rayDir: vec3f = normalize((uniform.uVolInvView * vec4f(ndc * uniform.uVolProjScale, -1.0, 0.0)).xyz);
		let rayDot: f32 = max(dot(rayDir, uniform.uVolCameraFwd), 0.001);
		let sceneT: f32 = min(getLinearScreenDepth(input.uv0) / rayDot, uniform.uVolFogParams.w);
		let sphereToCam: vec3f = uniform.uVolCameraPos - uniform.uVolLightSphere.xyz;
		let halfB: f32 = dot(sphereToCam, rayDir);
		let c: f32 = dot(sphereToCam, sphereToCam) - uniform.uVolLightSphere.w * uniform.uVolLightSphere.w;
		let discriminant: f32 = halfB * halfB - c;
		if (discriminant <= 0.0) {
			discard;
			return output;
		}
		let rootOffset: f32 = sqrt(discriminant);
		var t0: f32 = max(-halfB - rootOffset, 0.0);
		var t1: f32 = min(-halfB + rootOffset, sceneT);
		if (uniform.uVolLightDir.w > 0.0) {
			let apexToCam: vec3f = uniform.uVolCameraPos - uniform.uVolLightPosRange.xyz;
			let axisStart: f32 = dot(apexToCam, uniform.uVolLightDir.xyz);
			let axisRate: f32 = dot(rayDir, uniform.uVolLightDir.xyz);
			if (abs(axisRate) > 1e-6) {
				let tApex: f32 = -axisStart / axisRate;
				let tRange: f32 = (uniform.uVolLightPosRange.w - axisStart) / axisRate;
				t0 = max(t0, min(tApex, tRange));
				t1 = min(t1, max(tApex, tRange));
			} else if (axisStart < 0.0 || axisStart > uniform.uVolLightPosRange.w) {
				discard;
				return output;
			}
			let cosSqr: f32 = uniform.uVolLightSpot.y * uniform.uVolLightSpot.y;
			let qa: f32 = axisRate * axisRate - cosSqr;
			let qb: f32 = axisRate * axisStart - cosSqr * dot(rayDir, apexToCam);
			let qc: f32 = axisStart * axisStart - cosSqr * dot(apexToCam, apexToCam);
			var span: vec2f = vec2f(t0, t1);
			if (abs(qa) > 1e-6) {
				let discriminantCone: f32 = qb * qb - qa * qc;
				if (discriminantCone > 0.0) {
					let rootOffsetCone: f32 = sqrt(discriminantCone);
					let rootA: f32 = (-qb - rootOffsetCone) / qa;
					let rootB: f32 = (-qb + rootOffsetCone) / qa;
					span = volClipCone(span, rootA, qa * rootA + qb, axisStart + rootA * axisRate);
					span = volClipCone(span, rootB, qa * rootB + qb, axisStart + rootB * axisRate);
				}
			} else if (abs(qb) > 1e-6) {
				let root: f32 = -0.5 * qc / qb;
				span = volClipCone(span, root, qb, axisStart + root * axisRate);
			}
			t0 = span.x;
			t1 = span.y;
		}
		if (t1 <= t0) {
			discard;
			return output;
		}
		let stepCount: f32 = uniform.uVolMarchParams.y;
		let dt: f32 = (t1 - t0) / stepCount;
		let noise: f32 = fract(fogNoise(pcPosition.xy) + uniform.uVolMarchParams.z);
		var inscatter: vec3f = vec3f(0.0);
		for (var i: f32 = 0.0; i < stepCount; i += 1.0) {
			let t: f32 = t0 + (i + noise) * dt;
			let pos: vec3f = uniform.uVolCameraPos + rayDir * t;
			let density: f32 = uniform.uVolFogParams.x * exp(-uniform.uVolFogParams.z * max(pos.y - uniform.uVolFogParams.y, 0.0));
			let lightVec: vec3f = pos - uniform.uVolLightPosRange.xyz;
			let lightDirNorm: vec3f = normalize(lightVec);
			var atten: f32 = select(
				getFalloffInvSquared(uniform.uVolLightPosRange.w, lightVec),
				getFalloffLinear(uniform.uVolLightPosRange.w, lightVec),
				uniform.uVolLightAtten.x > 0.0);
			if (uniform.uVolLightDir.w > 0.0) {
				atten = atten * getSpotEffect(uniform.uVolLightDir.xyz, uniform.uVolLightSpot.x, uniform.uVolLightSpot.y, lightDirNorm);
			}
			if (atten > 0.00001) {
				#ifdef VOL_SHADOWS
					if (uniform.uVolLightSpot.z > 0.0) {
						let spiral: f32 = (i + noise) * 2.39996;
						atten = atten * mix(1.0, volSampleShadow(pos, lightVec, spiral), uniform.uVolLightSpot.z);
					}
				#endif
				var radiance: vec3f = uniform.uVolLightColor;
				#ifdef VOL_COOKIES
					if (uniform.uVolLightSpot.w > 0.0) {
						radiance = radiance * volSampleCookie(pos, lightVec);
					}
				#endif
				let transmittance: f32 = exp(-volFogOpticalDepth(t, rayDir.y));
				let phase: f32 = fogPhase(dot(rayDir, -lightDirNorm), uniform.uVolMarchParams.x);
				inscatter += transmittance * uniform.uVolTint * radiance * (atten * phase * density * dt);
			}
		}
		output.color = vec4f(inscatter, 1.0);
		return output;
	}
`;var SR=`
	attribute vec2 aPosition;
	uniform vec4 uVolLightRect;
	varying vec2 uv0;
	void main(void)
	{
		vec2 ndc = mix(uVolLightRect.xy, uVolLightRect.zw, aPosition * 0.5 + 0.5);
		gl_Position = vec4(ndc, 0.0, 1.0);
		uv0 = getImageEffectUV(ndc * 0.5 + 0.5);
	}
`;var TR=`
	attribute aPosition: vec2f;
	uniform uVolLightRect: vec4f;
	varying uv0: vec2f;
	@vertex fn vertexMain(input: VertexInput) -> VertexOutput {
		var output: VertexOutput;
		let ndc: vec2f = mix(uniform.uVolLightRect.xy, uniform.uVolLightRect.zw, input.aPosition * 0.5 + 0.5);
		output.position = vec4f(ndc, 0.0, 1.0);
		output.uv0 = getImageEffectUV(ndc * 0.5 + 0.5);
		return output;
	}
`;var Uf=new S,WD=new Float32Array([1e30,1e30,1e30,1e30]),kf=class extends _e{light=null;shadowsEnabled=!1;lightRenderData=null;tint=new D(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new D(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;noiseOffset=0;exposure=1;_variantKey=null;constructor(e,t){super(e),this.cameraComponent=t;let s=e.scope;this.cameraPosId=s.resolve("uFogCameraPos"),this.cameraFwdId=s.resolve("uFogCameraFwd"),this.invViewId=s.resolve("uFogInvView"),this.projScaleId=s.resolve("uFogProjScale"),this.tintId=s.resolve("uFogTint"),this.lightColorId=s.resolve("uFogLightColor"),this.lightDirId=s.resolve("uFogLightDir"),this.ambientId=s.resolve("uFogAmbient"),this.fogParamsId=s.resolve("uFogParams"),this.scatterParamsId=s.resolve("uFogScatterParams"),this.extinctionId=s.resolve("uFogExtinction"),this.shadowMapId=s.resolve("uFogShadowMap"),this.shadowMatrixPaletteId=s.resolve("uFogShadowMatrixPalette[0]"),this.shadowCascadeDistancesId=s.resolve("uFogShadowCascadeDistances"),this.shadowParamsId=s.resolve("uFogShadowParams"),this._cameraPos=new Float32Array(3),this._cameraFwd=new Float32Array(3),this._projScale=new Float32Array(2),this._tint=new Float32Array(3),this._lightColor=new Float32Array(3),this._lightDir=new Float32Array(3),this._ambient=new Float32Array(3),this._fogParams=new Float32Array(4),this._scatterParams=new Float32Array(4),this._shadowParams=new Float32Array(4)}updateShaderVariant(e,t){let s=e?Ke.get(t):null,i=!!s?.pcf,r=!!s?.vsm,a=r&&t===vr,o=W.getScreenDepthChunkKey(this.cameraComponent.shaderParams),l=`${e}-${i}-${r}-${a}${o}`;if(this._variantKey!==l){this._variantKey=l;let c=new Map;W.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,c),e&&c.set("FOG_SHADOWS",""),i&&c.set("FOG_SHADOW_PCF",""),r&&c.set("FOG_SHADOW_VSM",""),a&&c.set("FOG_SHADOW_VSM_32F",""),this.shader=W.createShader(this.device,{uniqueName:`VolumetricFogShader-${l}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"volumetricFogPS",fragmentDefines:c})}}execute(){let{light:e}=this,t=this.cameraComponent.camera,s=t._node;this.invViewId.setValue(s.getWorldTransform().data);let i=s.getPosition();this._cameraPos[0]=i.x,this._cameraPos[1]=i.y,this._cameraPos[2]=i.z,this.cameraPosId.setValue(this._cameraPos);let r=s.forward;this._cameraFwd[0]=r.x,this._cameraFwd[1]=r.y,this._cameraFwd[2]=r.z,this.cameraFwdId.setValue(this._cameraFwd);let a=t.projectionMatrix.data;this._projScale[0]=1/a[0],this._projScale[1]=1/a[5],this.projScaleId.setValue(this._projScale);let o=this.intensity*this.exposure;if(e){e._node.getWorldTransform().getY(Uf).normalize(),this._lightDir[0]=Uf.x,this._lightDir[1]=Uf.y,this._lightDir[2]=Uf.z;let d=e._colorLinear;this._lightColor[0]=d[0]*o,this._lightColor[1]=d[1]*o,this._lightColor[2]=d[2]*o}else this._lightDir[0]=0,this._lightDir[1]=1,this._lightDir[2]=0,this._lightColor[0]=0,this._lightColor[1]=0,this._lightColor[2]=0;if(this.lightDirId.setValue(this._lightDir),this.lightColorId.setValue(this._lightColor),this.shadowsEnabled&&e&&this.lightRenderData){let d=this.lightRenderData,u=e._getUniformBiasValues(d),m=e.shadowBounds;this.shadowMapId.setValue(d.shadowBuffer),this.shadowMatrixPaletteId.setValue(e._shadowMatrixPalette),this.shadowCascadeDistancesId.setValue(m?WD:e._shadowCascadeDistances),this._shadowParams[0]=e.shadowCascadeCount,this._shadowParams[1]=u.bias,this._shadowParams[2]=e._isVsm?u.normalBias:0,this._shadowParams[3]=m?1e30:e.shadowDistance,this.shadowParamsId.setValue(this._shadowParams)}let{tint:l,ambientColor:c,ambientIntensity:h}=this;this._tint[0]=l.r,this._tint[1]=l.g,this._tint[2]=l.b,this.tintId.setValue(this._tint);let f=h*this.exposure;this._ambient[0]=c.r*f,this._ambient[1]=c.g*f,this._ambient[2]=c.b*f,this.ambientId.setValue(this._ambient),this._fogParams[0]=this.density,this._fogParams[1]=this.heightBase,this._fogParams[2]=this.heightFalloff,this._fogParams[3]=this.maxDistance,this.fogParamsId.setValue(this._fogParams),this.extinctionId.setValue(this.extinction),this._scatterParams[0]=this.anisotropy,this._scatterParams[1]=this.steps,this._scatterParams[2]=this.noiseOffset,this._scatterParams[3]=e?e.shadowIntensity:1,this.scatterParamsId.setValue(this._scatterParams),super.execute()}};var Vf=class extends _e{constructor(e,t,s){super(e),this.fogTexture=s;let i=new Map,r=W.addScreenDepthChunkDefines(t.shaderParams,i);this.shader=W.createShader(e,{uniqueName:`VolumetricFogCombineShader${r}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"volumetricFogCombinePS",fragmentDefines:i}),this.blendState=new se(!0,0,1,6,0,0,1),this.fogTextureId=e.scope.resolve("uFogTexture"),this.fogTextureSizeId=e.scope.resolve("uFogTextureSize"),this._fogTextureSize=new Float32Array(4)}execute(){let{fogTexture:e}=this;this.fogTextureId.setValue(e),this._fogTextureSize[0]=e.width,this._fogTextureSize[1]=e.height,this._fogTextureSize[2]=1/e.width,this._fogTextureSize[3]=1/e.height,this.fogTextureSizeId.setValue(this._fogTextureSize),super.execute()}};var Gf=new S,pn=new S,Or=new Vr,ER=new F,_n=new F,gn=new F,xR={rrr:[1,0,0,0],ggg:[0,1,0,0],bbb:[0,0,1,0],aaa:[0,0,0,1],rgb:[1,1,1,0]},vR=[0,0,0,0],XD=[],Hf=class extends _e{scenePass=null;omniLights=!0;spotLights=!0;tint=new D(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;maxDistance=300;steps=12;noiseOffset=0;exposure=1;_variantKey=null;_precompiling=!1;_lightProjMatrix=M.IDENTITY.data;_lightCookieChannel=vR;constructor(e,t){super(e),this.cameraComponent=t,this.blendState=new se(!0,0,1,1,0,0,1);let s=e.scope;this.cameraPosId=s.resolve("uVolCameraPos"),this.cameraFwdId=s.resolve("uVolCameraFwd"),this.invViewId=s.resolve("uVolInvView"),this.projScaleId=s.resolve("uVolProjScale"),this.tintId=s.resolve("uVolTint"),this.fogParamsId=s.resolve("uVolFogParams"),this.marchParamsId=s.resolve("uVolMarchParams"),this.lightRectId=s.resolve("uVolLightRect"),this.lightPosRangeId=s.resolve("uVolLightPosRange"),this.lightSphereId=s.resolve("uVolLightSphere"),this.lightColorId=s.resolve("uVolLightColor"),this.lightDirId=s.resolve("uVolLightDir"),this.lightSpotId=s.resolve("uVolLightSpot"),this.lightAttenId=s.resolve("uVolLightAtten"),this.lightProjMatrixId=s.resolve("uVolLightProjMatrix"),this.lightAtlasId=s.resolve("uVolLightAtlas"),this.lightCookieChannelId=s.resolve("uVolLightCookieChannel"),this._cameraPos=new Float32Array(3),this._cameraFwd=new Float32Array(3),this._projScale=new Float32Array(2),this._tint=new Float32Array(3),this._fogParams=new Float32Array(4),this._marchParams=new Float32Array(4),this._lightRect=new Float32Array(4),this._lightPosRange=new Float32Array(4),this._lightSphere=new Float32Array(4),this._lightColor=new Float32Array(3),this._lightDir=new Float32Array(4),this._lightSpot=new Float32Array(4),this._lightAtten=new Float32Array(4),this._lightAtlas=new Float32Array(4)}updateShaderVariant(e,t){let s=W.getScreenDepthChunkKey(this.cameraComponent.shaderParams),i=`${e}-${t}${s}`;if(this._variantKey!==i){this._variantKey=i;let r=new Map;W.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,r),e&&r.set("VOL_SHADOWS",""),t&&r.set("VOL_COOKIES",""),this.shader=W.createShader(this.device,{uniqueName:`VolumetricFogLocalShader-${i}`,attributes:{aPosition:k},vertexChunk:"volumetricFogLocalVS",fragmentChunk:"volumetricFogLocalPS",fragmentDefines:r})}}_getLightClusters(){let e=this.scenePass?.layerRenderSteps;if(e)for(let t=0;t<e.length;t++){let s=e[t].lightClusters;if(s&&s.usedLights.length>1)return s}return null}_evalLightRect(e,t,s){e.getBoundingSphere(Or);let i=Or.radius;if(t.viewMatrix.transformPoint(Or.center,pn),-pn.z-i<=t.nearClip)return s.set(-1,-1,1,1),!0;let r=t.projectionMatrix,a=1/0,o=1/0,l=-1/0,c=-1/0;for(let h=0;h<8;h++){ER.set(pn.x+(h&1?i:-i),pn.y+(h&2?i:-i),pn.z+(h&4?i:-i),1),r.transformVec4(ER,_n);let f=_n.x/_n.w,d=_n.y/_n.w;a=Math.min(a,f),o=Math.min(o,d),l=Math.max(l,f),c=Math.max(c,d)}return s.set(Math.max(a,-1),Math.max(o,-1),Math.min(l,1),Math.min(c,1)),s.x<s.z&&s.y<s.w}_setupLight(e,t,s){let i=this.cameraComponent.camera,r=e._type===re;if(!this._evalLightRect(e,i,gn))return!1;this._lightRect[0]=gn.x,this._lightRect[1]=gn.y,this._lightRect[2]=gn.z,this._lightRect[3]=gn.w,this._lightSphere[0]=Or.center.x,this._lightSphere[1]=Or.center.y,this._lightSphere[2]=Or.center.z,this._lightSphere[3]=Or.radius;let a=e._node.getPosition();this._lightPosRange[0]=a.x,this._lightPosRange[1]=a.y,this._lightPosRange[2]=a.z,this._lightPosRange[3]=e.attenuationEnd;let o=this.intensity*this.exposure*e.volumetricScattering,l=e._colorLinear;this._lightColor[0]=l[0]*o,this._lightColor[1]=l[1]*o,this._lightColor[2]=l[2]*o,r&&e._node.getWorldTransform().getY(Gf).mulScalar(-1).normalize(),this._lightDir[0]=r?Gf.x:0,this._lightDir[1]=r?Gf.y:0,this._lightDir[2]=r?Gf.z:0,this._lightDir[3]=r?1:0,this._lightAtten[0]=e._falloffMode===Co?1:0;let c=e.atlasViewportAllocated,h=t&&c&&e.castShadows,f=h&&e.shadowIntensity>0,d=s&&c&&!!e._cookie&&e.cookieIntensity>0;if(this._lightSpot[0]=e._innerConeAngleCos,this._lightSpot[1]=e._outerConeAngleCos,this._lightSpot[2]=f?e.shadowIntensity:0,this._lightSpot[3]=d?e.cookieIntensity:0,t||s){let u=h?e.getRenderData(null,0):null;if(r){let p=u?.shadowMatrix??(d?Bt.evalSpotCookieMatrix(e):M.IDENTITY);this._lightProjMatrix=p.data}else this._lightProjMatrix=M.IDENTITY.data;let m=e.atlasViewport;this._lightAtlas[0]=m.x,this._lightAtlas[1]=m.y,this._lightAtlas[2]=m.z/3,this._lightAtlas[3]=u?e._getUniformBiasValues(u).bias:0}return s&&(this._lightCookieChannel=d?xR[e._cookieChannel]??xR.rgb:vR),!0}_bindLightUniforms(e,t){this.lightRectId.setValue(this._lightRect),this.lightSphereId.setValue(this._lightSphere),this.lightPosRangeId.setValue(this._lightPosRange),this.lightColorId.setValue(this._lightColor),this.lightDirId.setValue(this._lightDir),this.lightAttenId.setValue(this._lightAtten),this.lightSpotId.setValue(this._lightSpot),(e||t)&&(this.lightProjMatrixId.setValue(this._lightProjMatrix),this.lightAtlasId.setValue(this._lightAtlas)),t&&this.lightCookieChannelId.setValue(this._lightCookieChannel)}precompile(){this._precompiling=!0,super.precompile(),this._precompiling=!1}execute(){let e=this._getLightClusters();if(!this.quadRender||!e&&!this._precompiling)return;let t=this.cameraComponent.camera,s=t._node,{lighting:i}=this.cameraComponent.system.app.scene;this.invViewId.setValue(s.getWorldTransform().data);let r=s.getPosition();this._cameraPos[0]=r.x,this._cameraPos[1]=r.y,this._cameraPos[2]=r.z,this.cameraPosId.setValue(this._cameraPos);let a=s.forward;this._cameraFwd[0]=a.x,this._cameraFwd[1]=a.y,this._cameraFwd[2]=a.z,this.cameraFwdId.setValue(this._cameraFwd);let o=t.projectionMatrix.data;this._projScale[0]=1/o[0],this._projScale[1]=1/o[5],this.projScaleId.setValue(this._projScale);let{tint:l}=this;this._tint[0]=l.r,this._tint[1]=l.g,this._tint[2]=l.b,this.tintId.setValue(this._tint),this._fogParams[0]=this.density,this._fogParams[1]=this.heightBase,this._fogParams[2]=this.heightFalloff,this._fogParams[3]=this.maxDistance,this.fogParamsId.setValue(this._fogParams),this._marchParams[0]=this.anisotropy,this._marchParams[1]=this.steps,this._marchParams[2]=this.noiseOffset,this._marchParams[3]=this.extinction,this.marchParamsId.setValue(this._marchParams);let{shadowsEnabled:c,cookiesEnabled:h}=i,{omniLights:f,spotLights:d}=this,u=e?.usedLights??XD,m=0;for(let p=1;p<u.length;p++){let _=u[p].light;_?.volumetricScattering>0&&(_._type===re?d:f)&&this._setupLight(_,c,h)&&(this._bindLightUniforms(c,h),super.execute(),m++)}this._precompiling&&m===0&&(this._bindLightUniforms(c,h),super.execute())}};var zf=class extends Fe{light=null;tint=new D(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new D(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;temporalDither=!1;localOmniLights=!1;localSpotLights=!1;localIntensity=1;localSteps=12;_scale=.5;_frameIndex=0;constructor(e,t,s,i,r=null){super(e),this.cameraComponent=t,I.get(e,L).set("volumetricFogPS",dR),I.get(e,b).set("volumetricFogPS",uR),I.get(e,L).set("volumetricFogCombinePS",mR),I.get(e,b).set("volumetricFogCombinePS",pR),I.get(e,L).set("volumetricFogLocalPS",_R),I.get(e,b).set("volumetricFogLocalPS",gR),I.get(e,L).set("volumetricFogLocalVS",SR),I.get(e,b).set("volumetricFogLocalVS",TR);let a=e.getRenderableHdrFormat([Le,Ie],!0,1)??q;this.fogTexture=new V(e,{name:"VolumetricFogTexture",width:4,height:4,format:a,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.fogRenderTarget=new Z({name:"VolumetricFogRT",colorBuffer:this.fogTexture,depth:!1}),this.fogPass=new kf(e,t),this.fogPass.init(this.fogRenderTarget,{resizeSource:s,scaleX:this._scale,scaleY:this._scale}),this.fogPass.setClearColor(new D(0,0,0,1)),this.beforePasses.push(this.fogPass),this.localPass=new Hf(e,t),this.localPass.scenePass=r,this.localPass.init(this.fogRenderTarget),this.beforePasses.push(this.localPass),this.combinePass=new Vf(e,t,this.fogTexture),this.combinePass.init(i),this.beforePasses.push(this.combinePass)}destroy(){this.beforePasses.forEach(e=>e.destroy()),this.beforePasses.length=0,this.fogPass=null,this.localPass=null,this.combinePass=null,this.fogRenderTarget&&(this.fogRenderTarget.destroyTextureBuffers(),this.fogRenderTarget.destroy(),this.fogRenderTarget=null,this.fogTexture=null),super.destroy()}set scale(e){this._scale=e,this.fogPass.scaleX=e,this.fogPass.scaleY=e}get scale(){return this._scale}frameUpdate(){super.frameUpdate();let{light:e,fogPass:t,localPass:s}=this,i=this.cameraComponent.camera,r=this.cameraComponent.system.app.scene,a=!1,o=null;e&&e.castShadows&&e.shadowIntensity>0&&(o=e.getRenderData(e.shadowBounds?null:i,0),a=!!o.shadowBuffer),t.updateShaderVariant(a,e?._shadowType),t.shadowsEnabled=a,t.lightRenderData=a?o:null,t.light=e,t.tint.copy(this.tint),t.density=this.density,t.heightBase=this.heightBase,t.heightFalloff=this.heightFalloff,t.extinction=this.extinction,t.anisotropy=this.anisotropy,t.intensity=this.intensity,t.ambientColor.copy(this.ambientColor),t.ambientIntensity=this.ambientIntensity,t.maxDistance=this.maxDistance,t.steps=Math.max(1,Math.floor(this.steps)),t.exposure=r.exposure,this._frameIndex=(this._frameIndex+1)%16,t.noiseOffset=this.temporalDither?this._frameIndex*.618034:0;let{localOmniLights:l,localSpotLights:c}=this;if(s.enabled=(l||c)&&r.clusteredLightingEnabled,s.enabled){let{shadowsEnabled:h,cookiesEnabled:f}=r.lighting;s.updateShaderVariant(h,f),s.omniLights=l,s.spotLights=c,s.tint.copy(this.tint),s.density=this.density,s.heightBase=this.heightBase,s.heightFalloff=this.heightFalloff,s.extinction=this.extinction,s.anisotropy=this.anisotropy,s.maxDistance=this.maxDistance,s.intensity=this.localIntensity,s.steps=Math.max(1,Math.floor(this.localSteps)),s.exposure=r.exposure,s.noiseOffset=t.noiseOffset}}};var Wf=class extends De{enabled=!1;light=null;localOmniLights=!1;localSpotLights=!1;localIntensity=1;localSteps=12;tint=new D(1,1,1);density=.01;heightBase=0;heightFalloff=.05;extinction=1;anisotropy=.6;intensity=1;ambientColor=new D(1,1,1);ambientIntensity=.02;maxDistance=300;steps=24;scale=.5;_pass=null;_passesCameraFrame=null;constructor(e){super(e,"volumetricFog",{requires:[dt,Ef]})}get active(){let e=this.cameraFrame?.cameraComponent;if(!this.enabled||!e)return!1;let{light:t}=this;if(t&&t.type!=="directional")return!1;let s=this.localOmniLights||this.localSpotLights;return s&&!e.system.app.scene.clusteredLightingEnabled&&(s=!1),!(!t&&!s||e.projection!==Tt)}createPasses(e,t){let{sceneTarget:s}=e;this._pass=new zf(this.device,this.cameraFrame.cameraComponent,s.colorBuffer,s),t.postScene.push(this._pass),this._passesCameraFrame=this.cameraFrame}destroyPasses(){this._pass?.destroy(),this._pass=null,this._passesCameraFrame=null}update(){let e=this._pass;e.light=this.light?.light??null,e.localOmniLights=this.localOmniLights,e.localSpotLights=this.localSpotLights,e.localIntensity=this.localIntensity,e.localSteps=R.clamp(this.localSteps,2,64),e.tint.copy(this.tint),e.density=this.density,e.heightBase=this.heightBase,e.heightFalloff=this.heightFalloff,e.extinction=Math.max(this.extinction,0),e.anisotropy=R.clamp(this.anisotropy,0,.95),e.intensity=this.intensity,e.ambientColor.copy(this.ambientColor),e.ambientIntensity=this.ambientIntensity,e.maxDistance=this.maxDistance,e.steps=R.clamp(this.steps,4,128),e.scale=R.clamp(this.scale,.25,1),e.temporalDither=this.cameraFrame.taa.enabled}frameUpdate(e){this._pass.localPass.scenePass=this._passesCameraFrame.renderPassCamera.scenePass}};var CR=`
	#include "tonemappingPS"
	#include "gammaPS"
	varying vec2 uv0;
	uniform sampler2D sceneTexture;
	uniform vec4 sceneTextureSize;
	uniform float composeTargetFlipY;
	#ifdef COMPOSE_SCENE_DEPTH
		#include "screenDepthPS"
	#endif
	#include "composeEffectDeclarationsPS"
	#include "composeDeclarationsPS"
	void main() {
		#include "composeMainStartPS"
		vec2 uv = vec2(uv0.x, mix(uv0.y, 1.0 - uv0.y, composeTargetFlipY));
		vec4 scene = texture2DLod(sceneTexture, uv, 0.0);
		#include "composeSlotSceneCallPS, COMPOSE_SCENE_COUNT"
		vec3 result = scene.rgb;
		#include "composeSlotHdrCallPS, COMPOSE_HDR_COUNT"
		result = toneMap(max(vec3(0.0), result));
		#include "composeSlotLdrCallPS, COMPOSE_LDR_COUNT"
		#include "composeMainEndPS"
		#ifdef DEBUG_COMPOSE
			#if DEBUG_COMPOSE == scene
				result = texture2DLod(sceneTexture, uv, 0.0).rgb;
			#elif DEBUG_COMPOSE == depth
				float dDepth = getLinearScreenDepth(uv);
				result = vec3(clamp((dDepth - camera_params.z) / (camera_params.y - camera_params.z), 0.0, 1.0));
			#elif DEBUG_COMPOSE == depthmissing
				result = vec3(0.0);
			#endif
			#include "composeEffectDebugPS"
		#endif
		result = gammaCorrectOutput(result);
		#include "composeSlotOutputCallPS, COMPOSE_OUTPUT_COUNT"
		gl_FragColor = vec4(result, scene.a);
	}
`;var AR={composePS:CR,composeDeclarationsPS:"",composeMainStartPS:"",composeMainEndPS:"",composeEffectDeclarationsPS:"",composeSlotSceneCallPS:`        scene = {COMPOSE_SCENE_FN{i}}(scene, uv);
`,composeSlotHdrCallPS:`        result = {COMPOSE_HDR_FN{i}}(result, uv);
`,composeSlotLdrCallPS:`        result = {COMPOSE_LDR_FN{i}}(result, uv);
`,composeSlotOutputCallPS:`        result = {COMPOSE_OUTPUT_FN{i}}(result, uv);
`,composeEffectDebugPS:`
				#ifdef COMPOSE_EFFECT_DEBUG
						result = {COMPOSE_DEBUG_FN}();
				#endif
		`};var RR="";var yR={composePS:RR,composeDeclarationsPS:"",composeMainStartPS:"",composeMainEndPS:"",composeEffectDeclarationsPS:"",composeSlotSceneCallPS:`        scene = {COMPOSE_SCENE_FN{i}}(scene, uv);
`,composeSlotHdrCallPS:`        result = {COMPOSE_HDR_FN{i}}(result, uv);
`,composeSlotLdrCallPS:`        result = {COMPOSE_LDR_FN{i}}(result, uv);
`,composeSlotOutputCallPS:`        result = {COMPOSE_OUTPUT_FN{i}}(result, uv);
`,composeEffectDebugPS:`
				#ifdef COMPOSE_EFFECT_DEBUG
						result = {COMPOSE_DEBUG_FN}();
				#endif
		`};var PR=["composeDeclarationsPS","composeMainStartPS","composeMainEndPS"],Xf=class extends _e{sceneTexture=null;_toneMapping=Ni;_shaderDirty=!0;_gammaCorrection=Ft;_key="";_debug=null;_sceneDepthAvailable=!1;_customComposeChunks=new Map(PR.map(e=>[e,""]));_effects=[];_effectVersions=[];_effectsRequireDepth=!1;constructor(e,t){super(e),this.cameraComponent=t,I.get(e,L).add(AR,!1),I.get(e,b).add(yR,!1);let{scope:s}=e;this.sceneTextureId=s.resolve("sceneTexture"),this.sceneTextureSizeId=s.resolve("sceneTextureSize"),this.sceneTextureSizeValue=new Float32Array(4),this.composeTargetFlipYId=s.resolve("composeTargetFlipY"),this.cameraParams=new Float32Array(4),this.cameraParamsId=s.resolve("camera_params")}set effects(e){let t=!1;for(let a=0;a<e.length;a++){let o=e[a];if(o.slot){let{requires:l}=o;t||(t=l.includes(dt)||l.includes(Zi))}}let s=this._effects,i=this._effectVersions,r=s.length!==e.length||t!==this._effectsRequireDepth;for(let a=0;!r&&a<e.length;a++)r=s[a]!==e[a]||i[a]!==e[a]._definesVersion;if(r){this._effectsRequireDepth=t,s.length=0,i.length=0;for(let a=0;a<e.length;a++)s.push(e[a]),i.push(e[a]._definesVersion);this._trackEffectChunks(),this._shaderDirty=!0}}get effects(){return this._effects}_trackEffectChunks(){let e=this.device.shaderLanguage,t=I.get(this.device,e),s=this._customComposeChunks;for(let i of s.keys())PR.includes(i)||s.delete(i);for(let i of this._effects)if(i.getChunk(e)){let r=i.chunkName;s.set(r,t.get(r))}}_buildEffectChunks(e,t){let s=I.get(this.device,e),i=[],r=new Map,a=this._debugMode;for(let o of this._effects){t.set(o.defineName,!0),o._defines.forEach((h,f)=>t.set(f,h));let l=o.getChunk(e);l&&i.push(s.get(o.chunkName)??l);let{slot:c}=o;if(c&&l){let h=r.get(c)??0;t.set(`{COMPOSE_${c.toUpperCase()}_FN${h}}`,o.entryPoint),r.set(c,h+1)}a&&o.debugViews.includes(a)&&(t.set("COMPOSE_EFFECT_DEBUG",!0),t.set("{COMPOSE_DEBUG_FN}",`debug${a.charAt(0).toUpperCase()}${a.slice(1)}`))}for(let o of IA)t.set(`COMPOSE_${o.toUpperCase()}_COUNT`,String(r.get(o)??0));return new Map([["composeEffectDeclarationsPS",i.join(`
`)]])}set debug(e){this._debug!==e&&(this._debug=e,this._shaderDirty=!0)}get debug(){return this._debug}set sceneDepthAvailable(e){this._sceneDepthAvailable!==e&&(this._sceneDepthAvailable=e,this._shaderDirty=!0)}get sceneDepthAvailable(){return this._sceneDepthAvailable}get _debugMode(){return this._debug==="depth"&&!this._sceneDepthAvailable?"depthmissing":this._debug}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._shaderDirty=!0)}get toneMapping(){return this._toneMapping}postInit(){this.setClearColor(D.BLACK),this.setClearDepth(1),this.setClearStencil(0)}frameUpdate(){super.frameUpdate();let s=(this.renderTarget??this.device.backBuffer).isColorBufferSrgb(0)?Rs:Ft;this._gammaCorrection!==s&&(this._gammaCorrection=s,this._shaderDirty=!0);let i=this.device.shaderLanguage,r=I.get(this.device,i);for(let[a,o]of this._customComposeChunks.entries()){let l=r.get(a);l!==o&&(this._customComposeChunks.set(a,l),this._shaderDirty=!0)}if(this._shaderDirty){this._shaderDirty=!1;let{key:a,defines:o,includes:l}=this.getShaderVariant(i);this._key!==a&&(this._key=a,this.shader=W.createShader(this.device,{uniqueName:`ComposeShader-${a}`,attributes:{aPosition:k},vertexChunk:"quadVS",fragmentChunk:"composePS",fragmentDefines:o,fragmentIncludes:l}))}}getShaderVariant(e){let t=pc[this._gammaCorrection],s=this._customComposeChunks,i=Me(s.get("composeDeclarationsPS")??""),r=Me(s.get("composeMainStartPS")??""),a=Me(s.get("composeMainEndPS")??""),o=this._debugMode,l=o==="depth"||this._effectsRequireDepth,c=new Map,h=l?`-depth${W.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,c)}`:"",f=`${this.toneMapping}-${t}-${o??""}${h}-decl${i}-start${r}-end${a}`,d=new Map;d.set("TONEMAP",Ca[this.toneMapping]),d.set("GAMMA",t),o&&d.set("DEBUG_COMPOSE",o),l&&d.set("COMPOSE_SCENE_DEPTH",!0),c.forEach((g,T)=>d.set(T,g));let u=new Map,m=this._buildEffectChunks(e,u),p="",_=0;for(let g of this._effects)p+=`${p?",":""}${g.id}`;return u.forEach((g,T)=>{d.set(T,g),_=Me(`${_}-${T}=${g}`)}),m.forEach(g=>{_=Me(`${_}-${g}`)}),{key:`${f}-fx:${p}-${_}`,defines:d,includes:m}}execute(){(this._debugMode==="depth"||this._effectsRequireDepth)&&this.cameraParamsId.setValue(this.cameraComponent.camera.fillShaderParams(this.cameraParams));let e=this.sceneTexture;this.sceneTextureId.setValue(e);let t=this.sceneTextureSizeValue;t[0]=e.width,t[1]=e.height,t[2]=1/e.width,t[3]=1/e.height,this.sceneTextureSizeId.setValue(t),this.composeTargetFlipYId.setValue(this.renderTarget?.flipY?1:0);let s=this._effects;for(let i=0;i<s.length;i++)s[i]._bindUniforms();super.execute()}};var bm=[],Yf=class extends et{linearDepthTexture;linearDepthClearValue=new D(0,0,0,0);_qualifiedLayerIndices=[];constructor(e,t,s,i,r){super(e),this.scene=t,this.renderer=s,this.camera=i,this.setupRenderTarget(r)}destroy(){super.destroy(),this.camera.shaderParams.sceneDepthMapLinear=!1,this.camera.shaderParams.sceneDepthMapPacked=!1,this.camera.shaderParams.sceneDepthMapReciprocal=!1,this.renderTarget?.destroy(),this.renderTarget=null,this.linearDepthTexture?.destroy(),this.linearDepthTexture=null}setupRenderTarget(e){let{device:t}=this;this.linearDepthFormat=t.textureFloatRenderable?ye:q,this.linearDepthTexture=V.createDataTexture2D(t,"SceneLinearDepthTexture",1,1,this.linearDepthFormat);let s=new Z({name:"PrepassRT",colorBuffer:this.linearDepthTexture,depth:!0,samples:1}),{shaderParams:i}=this.camera;i.sceneDepthMapLinear=!0,i.sceneDepthMapPacked=this.linearDepthFormat===q,i.sceneDepthMapReciprocal=!1,this.init(s,e)}after(){this.camera.camera.publishSceneDepthMap(this.linearDepthTexture,this.device.renderVersion,!0,this.linearDepthFormat===q,!1,this.renderTarget.flipY)}execute(){let{renderer:e,scene:t,renderTarget:s}=this,i=this.camera.camera,r=t.layers.layerList,a=t.layers.subLayerList;for(let o of this._qualifiedLayerIndices){let c=r[o].getCulledInstances(i),h=a[o]?c.transparent:c.opaque;for(let f=0;f<h.length;f++){let d=h[f];d.material?.depthWrite&&bm.push(d)}e.renderForwardLayer(i,s,null,void 0,Et,{meshInstances:bm}),bm.length=0}}precompile(){this.precompileExecute(),this.after()}frameUpdate(){super.frameUpdate();let{camera:e}=this;this.setClearDepth(e.clearDepthBuffer?1:void 0);let t;if(e.clearDepthBuffer){let c=e.farClip-Number.MIN_VALUE;t=this.linearDepthClearValue,this.linearDepthFormat===ye?t.r=c:Gt.float2RGBA8(c,t)}this.setClearColor(t);let{renderer:s,scene:i}=this,r=this.camera.camera,a=i.layers,o=a.layerList,l=this._qualifiedLayerIndices;l.length=0;for(let c=0;c<o.length&&o[c].id!==ke;c++)a.isSubLayerRenderedByCamera(c,r)&&(l.push(c),s.culler.requestMeshInstanceCull(r,o[c]))}};var Sn=class{formats;stencil=!1;samples=1;sceneColorMap=!1;lastGrabLayerId=Fi;lastGrabLayerIsTransparent=!1;lastSceneLayerId=Oi;lastSceneLayerIsTransparent=!0;effectPasses="";depthRequired=!1;prepassDepthRequired=!1;prepassEnabled=!1;sceneTextureDepth=!1},YD=[ye,ns],Tn=class n extends Fe{app;prePass;scenePass;composePass;scenePassHalf;_effectContext={sceneTexture:null,sceneWidth:0,sceneHeight:0,renderWidth:0,renderHeight:0,dt:0};_resolvedScene={texture:null,width:0,height:0};_passEffects=[];_stagePasses={preScene:[],postOpaque:[],postScene:[],resolve:[],postResolve:[]};_renderTargetScale=1;layersDirty=!1;cameraFrame;rt=null;_sceneTextureNames=[];sceneDepthTexture=null;sceneDepthSlot=0;rtSceneColor=null;_sceneDepthClearValue=new D(0,0,0,1);constructor(e,t,s,i={}){super(e.graphicsDevice),this.app=e,this.cameraComponent=s,this.cameraFrame=t,this.options=this.sanitizeOptions(i),this.setupRenderPasses(this.options)}destroy(){this.reset(),super.destroy()}reset(){if(this.sceneTexture=null,this.sceneTextureHalf=null,this.sceneDepthTexture){this.sceneDepthTexture=null,this.sceneDepthSlot=0,this._sceneTextureNames.length=0;let{shaderParams:s}=this.cameraComponent;s.sceneDepthMapLinear=!1,s.sceneDepthMapPacked=!1,s.sceneDepthMapReciprocal=!1}this.rtSceneColor&&(this.rtSceneColor.destroy(),this.rtSceneColor=null),this.rt&&(this.rt.destroyTextureBuffers(),this.rt.destroy(),this.rt=null),this.rtHalf&&(this.rtHalf.destroyTextureBuffers(),this.rtHalf.destroy(),this.rtHalf=null);let e=new Set;for(let s of Object.values(this._stagePasses))s.forEach(i=>e.add(i)),s.length=0;this._passEffects.length=0;let{effects:t}=this.cameraFrame;for(let s=0;s<t.length;s++)t[s]._ownsPasses&&t[s].destroyPasses();this.beforePasses.forEach(s=>{e.has(s)||s.destroy()}),this.beforePasses.length=0,this.prePass=null,this.scenePass=null,this.scenePassTransparent=null,this.colorGrabPass=null,this.composePass=null,this.afterPass=null,this.scenePassHalf=null}sanitizeOptions(e){e=Object.assign(new Sn,e);let t=e.depthRequired,s=this.needsInSceneDepth(e),i=this.app.scene.getGsplatParams()?.sceneDepthWrite??!1,r=n.isSceneTextureDepthSupported(this.device),a=this.sceneTexturesUnsupportedReason(e),o=s||this.sceneDepthFormat!==ye;return e.sceneTextureDepth=t&&r&&!a&&(!o||i),e.prepassEnabled=s||t&&!e.sceneTextureDepth,e}rendersGSplats(){return!1}needsInSceneDepth(e){return e.prepassEnabled||e.prepassDepthRequired}sceneTexturesUnsupportedReason(e){return e.samples>1?"multi-sampling is enabled on the CameraFrame, which the scene depth cannot be rendered with":this.cameraComponent.camera.fullSizeClearRect?this.needsInSceneDepth(e)?"the depth prepass this camera also needs stores the depth differently, and the two cannot be told apart by the shaders sampling them":null:"this camera does not clear the whole render target, and the clear it uses instead would also clear the scene depth"}get sceneDepthFormat(){return n.getSceneDepthFormat(this.device)}static getSceneDepthFormat(e){return e.getRenderableHdrFormat(YD,!1,1,!0)}static isSceneTextureDepthSupported(e){return e.supportsIndependentBlending&&n.getSceneDepthFormat(e)!==void 0}set renderTargetScale(e){this._renderTargetScale=e,this.scenePass&&(this.scenePass.scaleX=e,this.scenePass.scaleY=e),this.prePass&&(this.prePass.scaleX=e,this.prePass.scaleY=e)}get renderTargetScale(){return this._renderTargetScale}needsReset(e){let t=this.options,s=(i,r)=>i!==r&&(!(Array.isArray(i)&&Array.isArray(r))||i.length!==r.length||!i.every((a,o)=>a===r[o]));return e.depthRequired!==t.depthRequired||e.prepassDepthRequired!==t.prepassDepthRequired||e.samples!==t.samples||e.stencil!==t.stencil||e.effectPasses!==t.effectPasses||e.prepassEnabled!==t.prepassEnabled||e.sceneTextureDepth!==t.sceneTextureDepth||e.sceneColorMap!==t.sceneColorMap||s(e.formats,t.formats)}update(e){e=this.sanitizeOptions(e),(this.needsReset(e)||this.layersDirty)&&(this.layersDirty=!1,this.reset()),this.options=e,this.sceneTexture||this.setupRenderPasses(this.options)}createRenderTarget(e,t,s,i,r){let a=new V(this.device,{name:e,width:4,height:4,format:this.hdrFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1});return new Z({colorBuffers:r?.length?[a,...r]:[a],depth:t,stencil:s,samples:i})}setupRenderPasses(e){let{device:t}=this,s=this.cameraComponent,i=s.renderTarget;this.hdrFormat=this.cameraFrame.hdrFormat;let{effects:r}=this.cameraFrame;for(let c=0;c<r.length;c++){let h=r[c];h._ownsPasses&&h.active&&this._passEffects.push(h)}this._sceneHalfEnabled=this.effectsRequire(Za),s.shaderParams.ssaoEnabled=!1;let a=[],o=this._sceneTextureNames;if(o.length=0,e.sceneTextureDepth&&(this.sceneDepthTexture=V.createDataTexture2D(t,"SceneTextureDepth",4,4,this.sceneDepthFormat),a.push(this.sceneDepthTexture),o.push(Ds),this.sceneDepthSlot=a.length),this.rt=this.createRenderTarget("SceneColor",!0,e.stencil,e.samples,a),this.sceneTexture=this.rt.colorBuffer,this.sceneDepthTexture){let{shaderParams:c}=s;c.sceneDepthMapLinear=!0,c.sceneDepthMapPacked=!1,c.sceneDepthMapReciprocal=!0,this.rtSceneColor=new Z({name:"SceneColorOnly",colorBuffers:[this.sceneTexture],depth:!1,samples:1})}this._sceneHalfEnabled&&(this.rtHalf=this.createRenderTarget("SceneColorHalf",!1,!1,1),this.sceneTextureHalf=this.rtHalf.colorBuffer),this.sceneOptions={resizeSource:i,scaleX:this.renderTargetScale,scaleY:this.renderTargetScale},this.createPasses(e);let l=this.collectPasses();this.beforePasses=l.filter(c=>c!=null)}collectPasses(){let e=this._stagePasses;return[this.prePass,...e.preScene,this.scenePass,this.colorGrabPass,...e.postOpaque,this.scenePassTransparent,...e.postScene,...e.resolve,this.scenePassHalf,...e.postResolve,this.composePass,this.afterPass]}createPasses(e){this.setupScenePrepass(e),this.setupEffectPasses();let t=this.setupScenePass(e);this.setupSceneHalfPass(e,this.sceneTexture),this.setupComposePass(e),this.setupAfterPass(e,t)}setupScenePrepass(e){if(e.prepassEnabled){let{app:t,device:s,cameraComponent:i}=this,{scene:r,renderer:a}=t;this.prePass=new Yf(s,r,a,i,this.sceneOptions)}}setupScenePassSettings(e){e.gammaCorrection=Rs,e.toneMapping=ys,e.sceneTextures=this._sceneTextureNames}addCameraLayers(e,t,s,i,r=!0){let a=this.cameraComponent.camera,{layerList:o,subLayerList:l}=e.layerComposition,c=s,h=t;for(;h<o.length;){let f=o[h],d=l[h];if(a.layersSet.has(f.id)&&(e.addLayer(f,d,c),c=!1),h++,f.id===i&&d===r)break}return h}setupScenePass(e){let{app:t,device:s}=this,{scene:i}=t;this.scenePass=new Xi(s,i,this.cameraComponent),this.setupScenePassSettings(this.scenePass),this.scenePass.init(this.rt,this.sceneOptions);let r=e.sceneColorMap||this._stagePasses.postOpaque.length>0,a=r?e.lastGrabLayerId:e.lastSceneLayerId,o=r?e.lastGrabLayerIsTransparent:e.lastSceneLayerIsTransparent,l={lastAddedIndex:0,clearRenderTarget:!0};l.lastAddedIndex=this.addCameraLayers(this.scenePass,l.lastAddedIndex,l.clearRenderTarget,a,o),l.clearRenderTarget=!1,r&&(e.sceneColorMap&&(this.colorGrabPass=new ba(s,this.cameraComponent.camera),this.colorGrabPass.source=this.rt,this.colorGrabPass.gammaCorrection=Rs),this.scenePassTransparent=new Xi(s,i,this.cameraComponent),this.setupScenePassSettings(this.scenePassTransparent),this.scenePassTransparent.init(this.rt),l.lastAddedIndex=this.addCameraLayers(this.scenePassTransparent,l.lastAddedIndex,l.clearRenderTarget,e.lastSceneLayerId,e.lastSceneLayerIsTransparent),this.scenePassTransparent.rendersAnything||(this.scenePassTransparent.destroy(),this.scenePassTransparent=null),this.scenePassTransparent&&e.prepassEnabled&&this.scenePassTransparent.setStoreDepth(!0));let c=this.cameraComponent.camera;return(this.scenePassTransparent??this.scenePass).sceneTexturesCamera=c,this.scenePassTransparent&&this._stagePasses.postOpaque.length>0&&(this.scenePass.sceneTexturesCamera=c,this.scenePassTransparent.clearSceneTextures=!0),this.scenePass.clearSceneTextures=e.sceneTextureDepth&&!e.prepassEnabled,l}setupSceneHalfPass(e,t){this._sceneHalfEnabled&&(this.scenePassHalf=new Qi(this.device,t,{boxFilter:!0,removeInvalid:!0}),this.scenePassHalf.name="RenderPassSceneHalf",this.scenePassHalf.init(this.rtHalf,{resizeSource:t,scaleX:.5,scaleY:.5}),this.scenePassHalf.setClearColor(D.BLACK))}effectsRequire(e){return this._passEffects.some(t=>t.requires.includes(e))}hasEffectPasses(e){return this._passEffects.includes(e)}createEffectDepth(){let e=this.sceneDepthTexture??this.prePass?.linearDepthTexture,t=new Map,s=W.addScreenDepthChunkDefines(this.cameraComponent.shaderParams,t);return{texture:e,defines:t,key:s}}setupEffectPasses(){let e=null,t=this._stagePasses,s=this._passEffects;for(let i=0;i<s.length;i++){let r=s[i],a={};for(let l of r.requires)l===dt||l===Zi?(e??(e=this.createEffectDepth()),a[l]=e):l===Ef?a[l]=this.rtSceneColor??this.rt:l===Tf?a[l]=this.cameraComponent.sceneColorMapHandle:a[l]=this.sceneTextureHalf;let o={preScene:[],postOpaque:[],postScene:[],resolve:[],postResolve:[]};r.createPasses(a,o),t.preScene.push(...o.preScene),t.postOpaque.push(...o.postOpaque),t.postScene.push(...o.postScene),t.resolve.push(...o.resolve),t.postResolve.push(...o.postResolve)}}setupComposePass(e){this.composePass=new Xf(this.device,this.cameraComponent),this.composePass.effects=this.cameraFrame._activeEffects;let s=this.cameraComponent.renderTarget;this.composePass.init(s)}setupAfterPass(e,t){let{app:s,cameraComponent:i}=this,{scene:r}=s,a=i.renderTarget;this.afterPass=new Xi(this.device,r,this.cameraComponent),this.afterPass.init(a),this.addCameraLayers(this.afterPass,t.lastAddedIndex,t.clearRenderTarget)}frameUpdate(){this.layersDirty&&this.cameraFrame.update(),super.frameUpdate();let{options:e,composePass:t}=this,s=e.sceneTextureDepth||e.prepassEnabled;t.sceneDepthAvailable=s;let{scenePass:i}=this,r=i.resizeSource??this.device.backBuffer,a=Math.floor(r.width*i.scaleX),o=Math.floor(r.height*i.scaleY);if(this.sceneDepthTexture){this.rtSceneColor.resize(a,o);let p=this._sceneDepthClearValue;p.r=1/this.cameraComponent.camera.farClip,this.scenePass.setClearColor(p,this.sceneDepthSlot)}let l=this._resolvedScene;l.texture=this.rt.colorBuffer,l.width=a,l.height=o;let c=this._passEffects;for(let p=0;p<c.length;p++)c[p].resolveScene(l);let h=l.texture;this.composePass.sceneTexture=h,this.scenePassHalf?.setSourceTexture(h);let f=this._effectContext;f.sceneTexture=h,f.sceneWidth=l.width,f.sceneHeight=l.height,f.renderWidth=a,f.renderHeight=o;let{cameraFrame:d}=this;f.dt=d._frameTime,d._frameTime=0;let u=d._activeEffects;for(let p=0;p<u.length;p++)u[p].frameUpdate(f);let m=1;for(let p=0;p<u.length;p++)m*=u[p].cameraExposureScale;this.cameraComponent.camera.exposureScale=m}};var qf=class{_enabled=!0;rendering={renderFormats:[Gs,Le,Ie],stencil:!1,renderTargetScale:1,samples:1,sceneColorMap:!1,sceneDepthMap:!1,toneMapping:0,sharpness:0};ssao;bloom;grading;colorLUT;vignette;effects=[];_builtInEffects=[];_hdrFormat=q;_activeEffects=[];_frameTime=0;_cas;taa;fringing;colorEnhance;dof;volumetricFog;debug=null;options=new Sn;cameraComponent;renderPassCamera=null;constructor(e,t){this.app=e,this.cameraComponent=t;let s=e.graphicsDevice;this.taa=new Nf(s),this.fringing=new wf(s),this._cas=new Af(s),this.dof=new If(s),this.ssao=new Ff(s),this.volumetricFog=new Wf(s),this.bloom=new Cf(s),this.colorEnhance=new Rf(s),this.grading=new Mf(s),this.colorLUT=new yf(s),this.vignette=new Bf(s),this._builtInEffects=[this.taa,this.fringing,this._cas,this.dof,this.ssao,this.volumetricFog,this.bloom,this.colorEnhance,this.grading,this.colorLUT,this.vignette],this._builtInEffects.forEach(r=>this.addEffect(r));let i=this._cas;Object.defineProperty(this.rendering,"sharpness",{get:()=>i.sharpness,set:r=>{i.sharpness=r},enumerable:!0}),this.enable(),this.cameraLayersChanged=t.on("set:layers",()=>{this.renderPassCamera&&(this.renderPassCamera.layersDirty=!0)}),this._appUpdate=e.on("update",r=>{this._frameTime+=r})}destroy(){this._builtInEffects.forEach(e=>e.destroy()),this.disable(),this.effects.forEach(e=>e._detach()),this.effects.length=0,this.cameraLayersChanged.off(),this._appUpdate.off()}get device(){return this.app.graphicsDevice}get hdrFormat(){return this._hdrFormat}addEffect(e){this.insertEffect(e,this.effects.length)}insertEffectBefore(e,t){let s=this.effects.findIndex(i=>i===t||i.id===t);this.insertEffect(e,s>=0?s:this.effects.length)}insertEffect(e,t){this.effects.splice(t,0,e),e._attach(this)}removeEffect(e){let t=this.effects.indexOf(e);t>=0&&(this.effects.splice(t,1),e._detach())}getEffect(e){return this.effects.find(t=>t.id===e)}_applyEffects(){let e=this._activeEffects;e.length=0;let{effects:t,renderPassCamera:s}=this,i=0,r=!1;for(let o=0;o<t.length;o++){let l=t[o];l.active&&(!l._ownsPasses||s?.hasEffectPasses(l))&&(e.push(l),l.update(),i=Math.max(i,l.cameraJitter),r||(r=l.rendersSky))}this.cameraComponent.jitter=i,this.cameraComponent.camera.skyVisible=!r;let a=this.renderPassCamera?.composePass;a&&(a.effects=e)}enable(){this.updateOptions(),this.renderPassCamera=this.createRenderPass();let e=this.cameraComponent;e.framePasses=[...e.framePasses,this.renderPassCamera],this._applyEffects()}disable(){let e=this.cameraComponent,t=this.renderPassCamera;e.framePasses=e.framePasses.filter(s=>s!==t),t?.destroy(),this.renderPassCamera=null,e.rendering=null,e.jitter=0,e.camera.exposureScale=1,e.camera.skyVisible=!0,e.shaderParams.ssaoEnabled=!1}createRenderPass(){return new Tn(this.app,this,this.cameraComponent,this.options)}set enabled(e){this._enabled!==e&&(e?this.enable():this.disable(),this._enabled=e)}get enabled(){return this._enabled}updateOptions(){let{options:e,rendering:t}=this;e.stencil=t.stencil,e.samples=t.samples,e.prepassEnabled=t.sceneDepthMap,e.formats=t.renderFormats.slice(),this._hdrFormat=this.device.getRenderableHdrFormat(e.formats,!0,e.samples)||q;let s="",i=!1,r=!1,a=!1,{effects:o}=this;for(let l=0;l<o.length;l++){let c=o[l];if(c.active){let{requires:h}=c;i||(i=h.includes(dt)),r||(r=h.includes(Zi)),a||(a=h.includes(Tf)),c._ownsPasses&&(s+=`${c._uid}:${h}:${c.buildKey()};`)}}e.effectPasses=s,e.depthRequired=i,e.prepassDepthRequired=r,e.sceneColorMap=t.sceneColorMap||a}static isSplatSceneDepthSupported(e){return Tn.isSceneTextureDepthSupported(e)}update(){if(!this._enabled)return;let{options:e,renderPassCamera:t,rendering:s}=this;this.updateOptions(),t.update(e);let{composePass:i}=t;t.renderTargetScale=R.clamp(s.renderTargetScale,.1,1),i.toneMapping=s.toneMapping,this._applyEffects(),i.debug=this.debug;let r=this.effects.find(a=>a.debugViews.includes(i.debug));r&&!this._activeEffects.includes(r)&&(i.debug=null)}};var DR={};IR(DR,{ADDRESS_CLAMP_TO_EDGE:()=>Y,ADDRESS_MIRRORED_REPEAT:()=>Vm,ADDRESS_REPEAT:()=>Vs,BLEND_ADDITIVEALPHA:()=>vo,BLEND_MULTIPLICATIVE:()=>xo,BLEND_NONE:()=>lt,BLEND_NORMAL:()=>Mi,BUFFER_DYNAMIC:()=>er,BUFFER_STATIC:()=>st,CULLFACE_BACK:()=>Gr,CULLFACE_FRONT:()=>Vn,CULLFACE_NONE:()=>os,FILTER_LINEAR:()=>ce,FILTER_LINEAR_MIPMAP_LINEAR:()=>tr,FILTER_LINEAR_MIPMAP_NEAREST:()=>zn,FILTER_NEAREST:()=>ge,FILTER_NEAREST_MIPMAP_LINEAR:()=>Hn,FILTER_NEAREST_MIPMAP_NEAREST:()=>Gn,FOG_EXP2:()=>jp,FOG_NONE:()=>bt,INDEXFORMAT_UINT16:()=>di,INDEXFORMAT_UINT32:()=>Hr,LAYERID_WORLD:()=>bi,PIXELFORMAT_R8:()=>zt,PIXELFORMAT_RGBA8:()=>q,PIXELFORMAT_SRGBA8:()=>as,PRIMITIVE_LINELOOP:()=>Ym,PRIMITIVE_LINES:()=>Yr,PRIMITIVE_LINESTRIP:()=>qm,PRIMITIVE_POINTS:()=>pl,PRIMITIVE_TRIANGLES:()=>cs,SEMANTIC_ATTR11:()=>fr,SEMANTIC_ATTR12:()=>dr,SEMANTIC_ATTR14:()=>ur,SEMANTIC_ATTR15:()=>fs,SEMANTIC_COLOR:()=>Qe,SEMANTIC_NORMAL:()=>Wt,SEMANTIC_POSITION:()=>k,SEMANTIC_TEXCOORD0:()=>rr,SEMANTIC_TEXCOORD1:()=>ar,SEMANTIC_TEXCOORD2:()=>or,SEMANTIC_TEXCOORD3:()=>nr,SEMANTIC_TEXCOORD4:()=>lr,SEMANTIC_TEXCOORD5:()=>cr,SEMANTIC_TEXCOORD6:()=>hr,SHADERLANGUAGE_GLSL:()=>L,SHADOWUPDATE_NONE:()=>Ze,SHADOWUPDATE_REALTIME:()=>Ec,SHADOWUPDATE_THISFRAME:()=>ht,SHADOW_PCF1_32F:()=>Ao,SHADOW_PCF3_32F:()=>ct,SHADOW_PCF5_32F:()=>fu,SHADOW_PCSS_32F:()=>ei,SHADOW_VSM_16F:()=>xa,SSAOTYPE_COMBINE:()=>Mm,SSAOTYPE_LIGHTING:()=>Ka,SSAOTYPE_NONE:()=>$a,TONEMAP_ACES2:()=>t_,TONEMAP_LINEAR:()=>Ni,TYPE_FLOAT32:()=>fe,TYPE_INT16:()=>Jr,TYPE_INT8:()=>Zr,TYPE_UINT16:()=>xl,TYPE_UINT8:()=>Qr});export{ff as AppBase,df as AppOptions,se as BlendState,Ne as BoundingBox,_f as CameraComponentSystem,qf as CameraFrame,D as Color,Ki as Entity,Nt as GraphNode,xs as IndexBuffer,DR as K,es as Layer,Sf as LightComponentSystem,M as Mat4,Is as Mesh,Hi as MeshInstance,Ae as Quat,Z as RenderTarget,I as ShaderChunks,qi as ShaderMaterial,Os as StandardMaterial,vs as StencilParameters,V as Texture,S as Vec3,F as Vec4,Zt as VertexBuffer,Li as VertexFormat,fc as WebglGraphicsDevice};
