import{k,p,m,_,Zt,Qt,Jt,Kt,Dt,ue,ea,ge}from"./chunk-r1s7et53.js";var zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Yl=1,Ja=2;var Zl=1,Cn=2;var Jl=4;var Ws=1000;var $a="srgb";class xi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=1234567,as=Math.PI/180,ls=180/Math.PI;function Ni(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[t&255]+rn[t>>8&255]+rn[t>>16&255]+rn[t>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function qe(t,e,n){return Math.max(e,Math.min(n,t))}function Ka(t,e){return(t%e+e)%e}function Qc(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function th(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Ns(t,e,n){return(1-n)*t+n*e}function eh(t,e,n,i){return Ns(t,e,1-Math.exp(-n*i))}function nh(t,e=1){return e-Math.abs(Ka(t,e*2)-e)}function ih(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function sh(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function rh(t,e){return t+Math.floor(Math.random()*(e-t+1))}function ah(t,e){return t+Math.random()*(e-t)}function oh(t){return t*(0.5-Math.random())}function lh(t){if(t!==void 0)ko=t;let e=ko+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ch(t){return t*as}function hh(t){return t*ls}function uh(t){return(t&t-1)===0&&t!==0}function dh(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function fh(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ph(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),c=o(n/2),h=r((e+i)/2),d=o((e+i)/2),l=r((e-i)/2),f=o((e-i)/2),v=r((i-e)/2),S=o((i-e)/2);switch(s){case"XYX":t.set(a*d,c*l,c*f,a*h);break;case"YZY":t.set(c*f,a*d,c*l,a*h);break;case"ZXZ":t.set(c*l,c*f,a*d,a*h);break;case"XZX":t.set(a*d,c*S,c*v,a*h);break;case"YXY":t.set(c*v,a*d,c*S,a*h);break;case"ZYZ":t.set(c*S,c*v,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function hn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var $l={DEG2RAD:as,RAD2DEG:ls,generateUUID:Ni,clamp:qe,euclideanModulo:Ka,mapLinear:Qc,inverseLerp:th,lerp:Ns,damp:eh,pingpong:nh,smoothstep:ih,smootherstep:sh,randInt:rh,randFloat:ah,randFloatSpread:oh,seededRandom:lh,degToRad:ch,radToDeg:hh,isPowerOfTwo:uh,ceilPowerOfTwo:dh,floorPowerOfTwo:fh,setQuaternionFromProperEuler:ph,normalize:hn,denormalize:is};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,i,s,r,o,a,c){if(me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,c)}set(t,e,n,i,s,r,o,a,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=a,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],c=n[1],h=n[4],d=n[7],l=n[2],f=n[5],v=n[8],S=i[0],E=i[3],g=i[6],x=i[1],L=i[4],A=i[7],I=i[2],K=i[5],O=i[8];return s[0]=r*S+o*x+a*I,s[3]=r*E+o*L+a*K,s[6]=r*g+o*A+a*O,s[1]=c*S+h*x+d*I,s[4]=c*E+h*L+d*K,s[7]=c*g+h*A+d*O,s[2]=l*S+f*x+v*I,s[5]=l*E+f*L+v*K,s[8]=l*g+f*A+v*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*a+i*s*c-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8],d=h*r-o*c,l=o*a-h*s,f=c*s-r*a,v=e*d+n*l+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=d*S,t[1]=(i*c-h*n)*S,t[2]=(o*n-i*r)*S,t[3]=l*S,t[4]=(h*e-i*a)*S,t[5]=(i*s-o*e)*S,t[6]=f*S,t[7]=(n*a-c*e)*S,t[8]=(r*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*r+c*o)+r+t,-i*c,i*a,-i*(-c*r+a*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ca=new me;function Kl(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Or(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mh(){let t=Or("canvas");return t.style.display="block",t}var Go={};function Ls(t){if(t in Go)return;Go[t]=!0,console.warn(t)}function gh(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function _h(t){let e=t.elements;e[2]=0.5*e[2]+0.5*e[3],e[6]=0.5*e[6]+0.5*e[7],e[10]=0.5*e[10]+0.5*e[11],e[14]=0.5*e[14]+0.5*e[15]}function xh(t){let e=t.elements;if(e[11]===-1)e[10]=-e[10]-1,e[14]=-e[14];else e[10]=-e[10],e[14]=-e[14]+1}var we={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;if(this.spaces[e].transfer==="srgb")t.r=ii(t.r),t.g=ii(t.g),t.b=ii(t.b);if(this.spaces[e].primaries!==this.spaces[n].primaries)t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ);if(this.spaces[n].transfer==="srgb")t.r=os(t.r),t.g=os(t.g),t.b=os(t.b);return t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function ii(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function os(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Wo=[0.64,0.33,0.3,0.6,0.15,0.06],Vo=[0.2126,0.7152,0.0722],Xo=[0.3127,0.329],qo=new me().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Yo=new me().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);we.define({["srgb-linear"]:{primaries:Wo,whitePoint:Xo,transfer:"linear",toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:Vo,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Wo,whitePoint:Xo,transfer:"srgb",toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:Vo,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Wi;class jl{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{if(Wi===void 0)Wi=Or("canvas");Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");if(t instanceof ImageData)n.putImageData(t,0,0);else n.drawImage(t,0,0,t.width,t.height);e=Wi}if(e.width>2048||e.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",0.6);else return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ii(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ii(e[n]/255)*255);else e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var yh=0;class ja{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ha(i[r].image));else s.push(ha(i[r]))}else s=ha(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ha(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return jl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var vh=0;class ln extends xi{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,c=ln.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Ni(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=300;ln.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,i=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,c=a[0],h=a[4],d=a[8],l=a[1],f=a[5],v=a[9],S=a[2],E=a[6],g=a[10];if(Math.abs(h-l)<0.01&&Math.abs(d-S)<0.01&&Math.abs(v-E)<0.01){if(Math.abs(h+l)<0.1&&Math.abs(d+S)<0.1&&Math.abs(v+E)<0.1&&Math.abs(c+f+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,A=(f+1)/2,I=(g+1)/2,K=(h+l)/4,O=(d+S)/4,B=(v+E)/4;if(L>A&&L>I)if(L<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(L),i=K/n,s=O/n;else if(A>I)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=K/i,s=B/i;else if(I<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(I),n=O/s,i=B/s;return this.set(n,i,s,e),this}let x=Math.sqrt((E-v)*(E-v)+(d-S)*(d-S)+(l-h)*(l-h));if(Math.abs(x)<0.001)x=1;return this.x=(E-v)/x,this.y=(d-S)/x,this.z=(l-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ql extends xi{constructor(t=1,e=1,n={}){super();this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new ln(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);if(this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Ql{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Qa extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tc extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],l=s[r+0],f=s[r+1],v=s[r+2],S=s[r+3];if(o===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=l,t[e+1]=f,t[e+2]=v,t[e+3]=S;return}if(d!==S||a!==l||c!==f||h!==v){let E=1-o,g=a*l+c*f+h*v+d*S,x=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){let I=Math.sqrt(L),K=Math.atan2(I,g*x);E=Math.sin(E*K)/I,o=Math.sin(o*K)/I}let A=o*x;if(a=a*E+l*A,c=c*E+f*A,h=h*E+v*A,d=d*E+S*A,E===1-o){let I=1/Math.sqrt(a*a+c*c+h*h+d*d);a*=I,c*=I,h*=I,d*=I}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],c=n[i+2],h=n[i+3],d=s[r],l=s[r+1],f=s[r+2],v=s[r+3];return t[e]=o*v+h*d+a*f-c*l,t[e+1]=a*v+h*l+c*d-o*f,t[e+2]=c*v+h*f+o*l-a*d,t[e+3]=h*v-o*d-a*l-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,c=o(n/2),h=o(i/2),d=o(s/2),l=a(n/2),f=a(i/2),v=a(s/2);switch(r){case"XYZ":this._x=l*h*d+c*f*v,this._y=c*f*d-l*h*v,this._z=c*h*v+l*f*d,this._w=c*h*d-l*f*v;break;case"YXZ":this._x=l*h*d+c*f*v,this._y=c*f*d-l*h*v,this._z=c*h*v-l*f*d,this._w=c*h*d+l*f*v;break;case"ZXY":this._x=l*h*d-c*f*v,this._y=c*f*d+l*h*v,this._z=c*h*v+l*f*d,this._w=c*h*d-l*f*v;break;case"ZYX":this._x=l*h*d-c*f*v,this._y=c*f*d+l*h*v,this._z=c*h*v-l*f*d,this._w=c*h*d+l*f*v;break;case"YZX":this._x=l*h*d+c*f*v,this._y=c*f*d+l*h*v,this._z=c*h*v-l*f*d,this._w=c*h*d-l*f*v;break;case"XZY":this._x=l*h*d-c*f*v,this._y=c*f*d-l*h*v,this._z=c*h*v+l*f*d,this._w=c*h*d+l*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],h=e[6],d=e[10],l=n+o+d;if(l>0){let f=0.5/Math.sqrt(l+1);this._w=0.25/f,this._x=(h-a)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-a)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(a+h)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<Number.EPSILON)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:c,_w:h}=e;return this._x=n*h+r*o+i*c-s*a,this._y=i*h+r*a+s*o-n*c,this._z=s*h+r*c+n*a-i*o,this._w=r*h-n*o-i*a-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o;else this.copy(t);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,l=Math.sin(e*h)/c;return this._w=r*d+this._w*l,this._x=n*d+this._x*l,this._y=i*d+this._y*l,this._z=s*d+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,c=2*(r*i-o*n),h=2*(o*e-s*i),d=2*(s*n-r*e);return this.x=e+a*c+r*d-o*h,this.y=n+a*h+o*c-s*d,this.z=i+a*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ua=new F,Zo=new Pn;class In{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,Fn);else Fn.fromBufferAttribute(s,r);Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ar.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ar.copy(n.boundingBox)}ar.applyMatrix4(t.matrixWorld),this.union(ar)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),or.subVectors(this.max,Ts),Vi.subVectors(t.a,Ts),Xi.subVectors(t.b,Ts),qi.subVectors(t.c,Ts),hi.subVectors(Xi,Vi),ui.subVectors(qi,Xi),wi.subVectors(Vi,qi);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-wi.z,wi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,wi.z,0,-wi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-wi.y,wi.x,0];if(!da(e,Vi,Xi,qi,or))return!1;if(e=[1,0,0,0,1,0,0,0,1],!da(e,Vi,Xi,qi,or))return!1;return lr.crossVectors(hi,ui),e=[lr.x,lr.y,lr.z],da(e,Vi,Xi,qi,or)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Fn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var jn=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,ar=new In,Vi=new F,Xi=new F,qi=new F,hi=new F,ui=new F,wi=new F,Ts=new F,or=new F,lr=new F,Ai=new F;function da(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ai.fromArray(t,r);let a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=e.dot(Ai),h=n.dot(Ai),d=i.dot(Ai);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var Mh=new In,ws=new F,fa=new F;class Fi{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Mh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);let e=ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(fa)),this.expandByPoint(ws.copy(t.center).sub(fa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Qn=new F,pa=new F,cr=new F,di=new F,ma=new F,hr=new F,ga=new F;class hs{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){pa.copy(t).add(e).multiplyScalar(0.5),cr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(pa);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(cr),o=di.dot(this.direction),a=-di.dot(cr),c=di.lengthSq(),h=Math.abs(1-r*r),d,l,f,v;if(h>0)if(d=r*a-o,l=r*o-a,v=s*h,d>=0)if(l>=-v)if(l<=v){let S=1/h;d*=S,l*=S,f=d*(d+r*l+2*o)+l*(r*d+l+2*a)+c}else l=s,d=Math.max(0,-(r*l+o)),f=-d*d+l*(l+2*a)+c;else l=-s,d=Math.max(0,-(r*l+o)),f=-d*d+l*(l+2*a)+c;else if(l<=-v)d=Math.max(0,-(-r*s+o)),l=d>0?-s:Math.min(Math.max(-s,-a),s),f=-d*d+l*(l+2*a)+c;else if(l<=v)d=0,l=Math.min(Math.max(-s,-a),s),f=l*(l+2*a)+c;else d=Math.max(0,-(r*s+o)),l=d>0?s:Math.min(Math.max(-s,-a),s),f=-d*d+l*(l+2*a)+c;else l=r>0?-s:s,d=Math.max(0,-(r*l+o)),f=-d*d+l*(l+2*a)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(pa).addScaledVector(cr,l);return f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,l=this.origin;if(c>=0)n=(t.min.x-l.x)*c,i=(t.max.x-l.x)*c;else n=(t.max.x-l.x)*c,i=(t.min.x-l.x)*c;if(h>=0)s=(t.min.y-l.y)*h,r=(t.max.y-l.y)*h;else s=(t.max.y-l.y)*h,r=(t.min.y-l.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)o=(t.min.z-l.z)*d,a=(t.max.z-l.z)*d;else o=(t.max.z-l.z)*d,a=(t.min.z-l.z)*d;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,s){ma.subVectors(e,t),hr.subVectors(n,t),ga.crossVectors(ma,hr);let r=this.direction.dot(ga),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;di.subVectors(this.origin,t);let a=o*this.direction.dot(hr.crossVectors(di,hr));if(a<0)return null;let c=o*this.direction.dot(ma.cross(di));if(c<0)return null;if(a+c>r)return null;let h=-o*di.dot(ga);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,n,i,s,r,o,a,c,h,d,l,f,v,S,E){if(Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,c,h,d,l,f,v,S,E)}set(t,e,n,i,s,r,o,a,c,h,d,l,f,v,S,E){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=o,g[13]=a,g[2]=c,g[6]=h,g[10]=d,g[14]=l,g[3]=f,g[7]=v,g[11]=S,g[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),s=1/Yi.setFromMatrixColumn(t,1).length(),r=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let l=r*h,f=r*d,v=o*h,S=o*d;e[0]=a*h,e[4]=-a*d,e[8]=c,e[1]=f+v*c,e[5]=l-S*c,e[9]=-o*a,e[2]=S-l*c,e[6]=v+f*c,e[10]=r*a}else if(t.order==="YXZ"){let l=a*h,f=a*d,v=c*h,S=c*d;e[0]=l+S*o,e[4]=v*o-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-v,e[6]=S+l*o,e[10]=r*a}else if(t.order==="ZXY"){let l=a*h,f=a*d,v=c*h,S=c*d;e[0]=l-S*o,e[4]=-r*d,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*h,e[9]=S-l*o,e[2]=-r*c,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let l=r*h,f=r*d,v=o*h,S=o*d;e[0]=a*h,e[4]=v*c-f,e[8]=l*c+S,e[1]=a*d,e[5]=S*c+l,e[9]=f*c-v,e[2]=-c,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let l=r*a,f=r*c,v=o*a,S=o*c;e[0]=a*h,e[4]=S-l*d,e[8]=v*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+v,e[10]=l-S*d}else if(t.order==="XZY"){let l=r*a,f=r*c,v=o*a,S=o*c;e[0]=a*h,e[4]=-d,e[8]=c*h,e[1]=l*d+S,e[5]=r*h,e[9]=f*d-v,e[2]=v*d-f,e[6]=o*h,e[10]=S*d+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sh,t,Eh)}lookAt(t,e,n){let i=this.elements;if(vn.subVectors(t,e),vn.lengthSq()===0)vn.z=1;if(vn.normalize(),fi.crossVectors(n,vn),fi.lengthSq()===0){if(Math.abs(n.z)===1)vn.x+=0.0001;else vn.z+=0.0001;vn.normalize(),fi.crossVectors(n,vn)}return fi.normalize(),ur.crossVectors(vn,fi),i[0]=fi.x,i[4]=ur.x,i[8]=vn.x,i[1]=fi.y,i[5]=ur.y,i[9]=vn.y,i[2]=fi.z,i[6]=ur.z,i[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],c=n[12],h=n[1],d=n[5],l=n[9],f=n[13],v=n[2],S=n[6],E=n[10],g=n[14],x=n[3],L=n[7],A=n[11],I=n[15],K=i[0],O=i[4],B=i[8],it=i[12],C=i[1],P=i[5],W=i[9],j=i[13],et=i[2],nt=i[6],ct=i[10],H=i[14],Z=i[3],z=i[7],vt=i[11],b=i[15];return s[0]=r*K+o*C+a*et+c*Z,s[4]=r*O+o*P+a*nt+c*z,s[8]=r*B+o*W+a*ct+c*vt,s[12]=r*it+o*j+a*H+c*b,s[1]=h*K+d*C+l*et+f*Z,s[5]=h*O+d*P+l*nt+f*z,s[9]=h*B+d*W+l*ct+f*vt,s[13]=h*it+d*j+l*H+f*b,s[2]=v*K+S*C+E*et+g*Z,s[6]=v*O+S*P+E*nt+g*z,s[10]=v*B+S*W+E*ct+g*vt,s[14]=v*it+S*j+E*H+g*b,s[3]=x*K+L*C+A*et+I*Z,s[7]=x*O+L*P+A*nt+I*z,s[11]=x*B+L*W+A*ct+I*vt,s[15]=x*it+L*j+A*H+I*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],c=t[13],h=t[2],d=t[6],l=t[10],f=t[14],v=t[3],S=t[7],E=t[11],g=t[15];return v*(+s*a*d-i*c*d-s*o*l+n*c*l+i*o*f-n*a*f)+S*(+e*a*f-e*c*l+s*r*l-i*r*f+i*c*h-s*a*h)+E*(+e*c*d-e*o*f-s*r*d+n*r*f+s*o*h-n*c*h)+g*(-i*o*h-e*a*d+e*o*l+i*r*d-n*r*l+n*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],h=t[8],d=t[9],l=t[10],f=t[11],v=t[12],S=t[13],E=t[14],g=t[15],x=d*E*c-S*l*c+S*a*f-o*E*f-d*a*g+o*l*g,L=v*l*c-h*E*c-v*a*f+r*E*f+h*a*g-r*l*g,A=h*S*c-v*d*c+v*o*f-r*S*f-h*o*g+r*d*g,I=v*d*a-h*S*a-v*o*l+r*S*l+h*o*E-r*d*E,K=e*x+n*L+i*A+s*I;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/K;return t[0]=x*O,t[1]=(S*l*s-d*E*s-S*i*f+n*E*f+d*i*g-n*l*g)*O,t[2]=(o*E*s-S*a*s+S*i*c-n*E*c-o*i*g+n*a*g)*O,t[3]=(d*a*s-o*l*s-d*i*c+n*l*c+o*i*f-n*a*f)*O,t[4]=L*O,t[5]=(h*E*s-v*l*s+v*i*f-e*E*f-h*i*g+e*l*g)*O,t[6]=(v*a*s-r*E*s-v*i*c+e*E*c+r*i*g-e*a*g)*O,t[7]=(r*l*s-h*a*s+h*i*c-e*l*c-r*i*f+e*a*f)*O,t[8]=A*O,t[9]=(v*d*s-h*S*s-v*n*f+e*S*f+h*n*g-e*d*g)*O,t[10]=(r*S*s-v*o*s+v*n*c-e*S*c-r*n*g+e*o*g)*O,t[11]=(h*o*s-r*d*s-h*n*c+e*d*c+r*n*f-e*o*f)*O,t[12]=I*O,t[13]=(h*S*i-v*d*i+v*n*l-e*S*l-h*n*E+e*d*E)*O,t[14]=(v*o*i-r*S*i-v*n*a+e*S*a+r*n*E-e*o*E)*O,t[15]=(r*d*i-h*o*i+h*n*a-e*d*a-r*n*l+e*o*l)*O,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*a,c*a+i*o,0,c*o+i*a,h*o+n,h*a-i*r,0,c*a-i*o,h*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,c=s+s,h=r+r,d=o+o,l=s*c,f=s*h,v=s*d,S=r*h,E=r*d,g=o*d,x=a*c,L=a*h,A=a*d,{x:I,y:K,z:O}=n;return i[0]=(1-(S+g))*I,i[1]=(f+A)*I,i[2]=(v-L)*I,i[3]=0,i[4]=(f-A)*K,i[5]=(1-(l+g))*K,i[6]=(E+x)*K,i[7]=0,i[8]=(v+L)*O,i[9]=(E-x)*O,i[10]=(1-(l+S))*O,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Yi.set(i[0],i[1],i[2]).length(),r=Yi.set(i[4],i[5],i[6]).length(),o=Yi.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;t.x=i[12],t.y=i[13],t.z=i[14],On.copy(this);let c=1/s,h=1/r,d=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=2000){let a=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),l=(n+i)/(n-i),f,v;if(o===2000)f=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===2001)f=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=h,a[9]=l,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=v,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000){let a=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-s),l=(e+t)*c,f=(n+i)*h,v,S;if(o===2000)v=(r+s)*d,S=-2*d;else if(o===2001)v=s*d,S=-1*d;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-l,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=S,a[14]=-v,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Yi=new F,On=new Re,Sh=new F(0,0,0),Eh=new F(1,1,1),fi=new F,ur=new F,vn=new F,Jo=new Re,$o=new Pn;class Vn{constructor(t=0,e=0,n=0,i=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],h=i[9],d=i[2],l=i[6],f=i[10];switch(e){case"XYZ":if(this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(l,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(o,f),this._z=Math.atan2(a,c);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(qe(l,-1,1)),Math.abs(l)<0.9999999)this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(l,f),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(o,f);break;case"XZY":if(this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(l,c),this._y=Math.atan2(o,s);else this._x=Math.atan2(-h,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Jo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $o.setFromEuler(this),this.setFromQuaternion($o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Hr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var bh=0,Ko=new F,Zi=new Pn,ti=new Re,dr=new F,As=new F,Th=new F,wh=new Pn,jo=new F(1,0,0),Qo=new F(0,1,0),tl=new F(0,0,1),el={type:"added"},Ah={type:"removed"},Ji={type:"childadded",child:null},_a={type:"childremoved",child:null};class Xe extends xi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();let t=new F,e=new Vn,n=new Pn,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new me}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(jo,t)}rotateY(t){return this.rotateOnAxis(Qo,t)}rotateZ(t){return this.rotateOnAxis(tl,t)}translateOnAxis(t,e){return Ko.copy(t).applyQuaternion(this.quaternion),this.position.add(Ko.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jo,t)}translateY(t){return this.translateOnAxis(Qo,t)}translateZ(t){return this.translateOnAxis(tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)dr.copy(t);else dr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ti.lookAt(As,dr,this.up);else ti.lookAt(dr,As,this.up);if(this.quaternion.setFromRotationMatrix(ti),i)ti.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(ti),this.quaternion.premultiply(Zi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(el),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ah),_a.child=t,this.dispatchEvent(_a),_a.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld);return t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(el),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o)=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius};if(this.boundingBox!==null)i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let d=a[c];s(t.shapes,d)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),l=r(t.skeletons),f=r(t.animations),v=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(c.length>0)n.textures=c;if(h.length>0)n.images=h;if(d.length>0)n.shapes=d;if(l.length>0)n.skeletons=l;if(f.length>0)n.animations=f;if(v.length>0)n.nodes=v}return n.object=i,n;function r(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}}Xe.DEFAULT_UP=new F(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new F,ei=new F,xa=new F,ni=new F,$i=new F,Ki=new F,nl=new F,ya=new F,va=new F,Ma=new F,Sa=new Ue,Ea=new Ue,ba=new Ue;class An{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Bn.subVectors(t,e),i.cross(Bn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Bn.subVectors(i,e),ei.subVectors(n,e),xa.subVectors(t,e);let r=Bn.dot(Bn),o=Bn.dot(ei),a=Bn.dot(xa),c=ei.dot(ei),h=ei.dot(xa),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;let l=1/d,f=(c*a-o*h)*l,v=(r*h-o*a)*l;return s.set(1-f-v,v,f)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,ni)===null)return!1;return ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,ni)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,ni.x),a.addScaledVector(r,ni.y),a.addScaledVector(o,ni.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return Sa.setScalar(0),Ea.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Sa,s.x),r.addScaledVector(Ea,s.y),r.addScaledVector(ba,s.z),r}static isFrontFacing(t,e,n,i){return Bn.subVectors(n,e),ei.subVectors(t,e),Bn.cross(ei).dot(i)<0?!0:!1}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Bn.cross(ei).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return An.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;$i.subVectors(i,n),Ki.subVectors(s,n),ya.subVectors(t,n);let a=$i.dot(ya),c=Ki.dot(ya);if(a<=0&&c<=0)return e.copy(n);va.subVectors(t,i);let h=$i.dot(va),d=Ki.dot(va);if(h>=0&&d<=h)return e.copy(i);let l=a*d-h*c;if(l<=0&&a>=0&&h<=0)return r=a/(a-h),e.copy(n).addScaledVector($i,r);Ma.subVectors(t,s);let f=$i.dot(Ma),v=Ki.dot(Ma);if(v>=0&&f<=v)return e.copy(s);let S=f*c-a*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Ki,o);let E=h*v-f*d;if(E<=0&&d-h>=0&&f-v>=0)return nl.subVectors(s,i),o=(d-h)/(d-h+(f-v)),e.copy(i).addScaledVector(nl,o);let g=1/(E+S+l);return r=S*g,o=l*g,e.copy(n).addScaledVector($i,r).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ta(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class _e{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Ka(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ta(r,s,t+0.3333333333333333),this.g=Ta(r,s,t),this.b=Ta(r,s,t-0.3333333333333333)}return we.toWorkingColorSpace(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=ec[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return we.fromWorkingColorSpace(an.copy(this),t),Math.round(qe(an.r*255,0,255))*65536+Math.round(qe(an.g*255,0,255))*256+Math.round(qe(an.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(an.copy(this),e);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),o=Math.min(n,i,s),a,c,h=(o+r)/2;if(o===r)a=0,c=0;else{let d=r-o;switch(c=h<=0.5?d/(r+o):d/(2-r-o),r){case n:a=(i-s)/d+(i<s?6:0);break;case i:a=(s-n)/d+2;break;case s:a=(n-i)/d+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t="srgb"){we.fromWorkingColorSpace(an.copy(this),t);let{r:e,g:n,b:i}=an;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(fr);let n=Ns(pi.h,fr.h,e),i=Ns(pi.s,fr.s,e),s=Ns(pi.l,fr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new _e;_e.NAMES=ec;var Rh=0;class yi extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Ni(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oi extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Ve=new F,pr=new mt;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=is(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=hn(n,this.array);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=is(e,this.array);return e}setX(t,e){if(this.normalized)e=hn(e,this.array);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=is(e,this.array);return e}setY(t,e){if(this.normalized)e=hn(e,this.array);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=is(e,this.array);return e}setZ(t,e){if(this.normalized)e=hn(e,this.array);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=is(e,this.array);return e}setW(t,e){if(this.normalized)e=hn(e,this.array);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=hn(e,this.array),n=hn(n,this.array);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=hn(e,this.array),n=hn(n,this.array),i=hn(i,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=hn(e,this.array),n=hn(n,this.array),i=hn(i,this.array),s=hn(s,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class to extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eo extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ce extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Ch=0,wn=new Re,wa=new Xe,ji=new F,Mn=new In,Rs=new In,Ke=new F;class je extends xi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Kl(t))?eo:to)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}if(t.length>e.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new In;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Mn.setFromBufferAttribute(s),this.morphTargetsRelative)Ke.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ke);else this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Fi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Rs.setFromBufferAttribute(o),this.morphTargetsRelative)Ke.addVectors(Mn.min,Rs.min),Mn.expandByPoint(Ke),Ke.addVectors(Mn.max,Rs.max),Mn.expandByPoint(Ke);else Mn.expandByPoint(Rs.min),Mn.expandByPoint(Rs.max)}Mn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++){if(Ke.fromBufferAttribute(o,c),a)ji.fromBufferAttribute(t,c),Ke.add(ji);i=Math.max(i,n.distanceToSquared(Ke))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let B=0;B<n.count;B++)o[B]=new F,a[B]=new F;let c=new F,h=new F,d=new F,l=new mt,f=new mt,v=new mt,S=new F,E=new F;function g(B,it,C){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,it),d.fromBufferAttribute(n,C),l.fromBufferAttribute(s,B),f.fromBufferAttribute(s,it),v.fromBufferAttribute(s,C),h.sub(c),d.sub(c),f.sub(l),v.sub(l);let P=1/(f.x*v.y-v.x*f.y);if(!isFinite(P))return;S.copy(h).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(P),E.copy(d).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(P),o[B].add(S),o[it].add(S),o[C].add(S),a[B].add(E),a[it].add(E),a[C].add(E)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let B=0,it=x.length;B<it;++B){let C=x[B],{start:P,count:W}=C;for(let j=P,et=P+W;j<et;j+=3)g(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let L=new F,A=new F,I=new F,K=new F;function O(B){I.fromBufferAttribute(i,B),K.copy(I);let it=o[B];L.copy(it),L.sub(I.multiplyScalar(I.dot(it))).normalize(),A.crossVectors(K,it);let P=A.dot(a[B])<0?-1:1;r.setXYZW(B,L.x,L.y,L.z,P)}for(let B=0,it=x.length;B<it;++B){let C=x[B],{start:P,count:W}=C;for(let j=P,et=P+W;j<et;j+=3)O(t.getX(j+0)),O(t.getX(j+1)),O(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let i=new F,s=new F,r=new F,o=new F,a=new F,c=new F,h=new F,d=new F;if(t)for(let l=0,f=t.count;l<f;l+=3){let v=t.getX(l+0),S=t.getX(l+1),E=t.getX(l+2);i.fromBufferAttribute(e,v),s.fromBufferAttribute(e,S),r.fromBufferAttribute(e,E),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,v),a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,E),o.add(h),a.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z)}else for(let l=0,f=e.count;l<f;l+=3)i.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),r.fromBufferAttribute(e,l+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,a){let{array:c,itemSize:h,normalized:d}=o,l=new c.constructor(a.length*h),f=0,v=0;for(let S=0,E=a.length;S<E;S++){if(o.isInterleavedBufferAttribute)f=a[S]*o.data.stride+o.offset;else f=a[S]*h;for(let g=0;g<h;g++)l[v++]=c[f++]}return new Rn(l,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new je,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=t(a,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let l=c[h],f=t(l,n);a.push(f)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let a=this.parameters;for(let c in a)if(a[c]!==void 0)t[c]=a[c];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let d=0,l=c.length;d<l;d++){let f=c[d];h.push(f.toJSON(t.data))}if(h.length>0)i[a]=h,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere={center:o.center.toArray(),radius:o.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let l=0,f=d.length;l<f;l++)h.push(d[l].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var il=new Re,Ri=new hs,mr=new Fi,sl=new F,gr=new F,_r=new F,xr=new F,Aa=new F,yr=new F,rl=new F,vr=new F;class jt extends Xe{constructor(t=new je,e=new Oi){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){yr.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=o[a],d=s[a];if(h===0)continue;if(Aa.fromBufferAttribute(d,t),r)yr.addScaledVector(Aa,h);else yr.addScaledVector(Aa.sub(e),h)}e.add(yr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(mr.copy(n.boundingSphere),mr.applyMatrix4(s),Ri.copy(t.ray).recast(t.near),mr.containsPoint(Ri.origin)===!1){if(Ri.intersectSphere(mr,sl)===null)return;if(Ri.origin.distanceToSquared(sl)>(t.far-t.near)**2)return}if(il.copy(s).invert(),Ri.copy(t.ray).applyMatrix4(il),n.boundingBox!==null){if(Ri.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ri)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,{groups:l,drawRange:f}=s;if(o!==null)if(Array.isArray(r))for(let v=0,S=l.length;v<S;v++){let E=l[v],g=r[E.materialIndex],x=Math.max(E.start,f.start),L=Math.min(o.count,Math.min(E.start+E.count,f.start+f.count));for(let A=x,I=L;A<I;A+=3){let K=o.getX(A),O=o.getX(A+1),B=o.getX(A+2);if(i=Mr(this,g,t,n,c,h,d,K,O,B),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=E.materialIndex,e.push(i)}}else{let v=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let E=v,g=S;E<g;E+=3){let x=o.getX(E),L=o.getX(E+1),A=o.getX(E+2);if(i=Mr(this,r,t,n,c,h,d,x,L,A),i)i.faceIndex=Math.floor(E/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let v=0,S=l.length;v<S;v++){let E=l[v],g=r[E.materialIndex],x=Math.max(E.start,f.start),L=Math.min(a.count,Math.min(E.start+E.count,f.start+f.count));for(let A=x,I=L;A<I;A+=3){let K=A,O=A+1,B=A+2;if(i=Mr(this,g,t,n,c,h,d,K,O,B),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=E.materialIndex,e.push(i)}}else{let v=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let E=v,g=S;E<g;E+=3){let x=E,L=E+1,A=E+2;if(i=Mr(this,r,t,n,c,h,d,x,L,A),i)i.faceIndex=Math.floor(E/3),e.push(i)}}}}function Ph(t,e,n,i,s,r,o,a){let c;if(e.side===1)c=i.intersectTriangle(o,r,s,!0,a);else c=i.intersectTriangle(s,r,o,e.side===0,a);if(c===null)return null;vr.copy(a),vr.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(vr);if(h<n.near||h>n.far)return null;return{distance:h,point:vr.clone(),object:t}}function Mr(t,e,n,i,s,r,o,a,c,h){t.getVertexPosition(a,gr),t.getVertexPosition(c,_r),t.getVertexPosition(h,xr);let d=Ph(t,e,n,i,gr,_r,xr,rl);if(d){let l=new F;if(An.getBarycoord(rl,gr,_r,xr,l),s)d.uv=An.getInterpolatedAttribute(s,a,c,h,l,new mt);if(r)d.uv1=An.getInterpolatedAttribute(r,a,c,h,l,new mt);if(o){if(d.normal=An.getInterpolatedAttribute(o,a,c,h,l,new F),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let f={a,b:c,c:h,normal:new F,materialIndex:0};An.getNormal(gr,_r,xr,f.normal),d.face=f,d.barycoord=l}return d}class nn extends je{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],h=[],d=[],l=0,f=0;v("z","y","x",-1,-1,n,e,t,r,s,0),v("z","y","x",1,-1,n,e,-t,r,s,1),v("x","z","y",1,1,t,n,e,i,r,2),v("x","z","y",1,-1,t,n,-e,i,r,3),v("x","y","z",1,-1,t,e,n,i,s,4),v("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function v(S,E,g,x,L,A,I,K,O,B,it){let C=A/O,P=I/B,W=A/2,j=I/2,et=K/2,nt=O+1,ct=B+1,H=0,Z=0,z=new F;for(let vt=0;vt<ct;vt++){let b=vt*P-j;for(let zt=0;zt<nt;zt++){let $t=zt*C-W;z[S]=$t*x,z[E]=b*L,z[g]=et,c.push(z.x,z.y,z.z),z[S]=0,z[E]=0,z[g]=K>0?1:-1,h.push(z.x,z.y,z.z),d.push(zt/O),d.push(1-vt/B),H+=1}}for(let vt=0;vt<B;vt++)for(let b=0;b<O;b++){let zt=l+b+nt*vt,$t=l+b+nt*(vt+1),at=l+(b+1)+nt*(vt+1),xt=l+(b+1)+nt*vt;a.push(zt,$t,xt),a.push($t,at,xt),Z+=6}o.addGroup(f,Z,it),f+=Z,l+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))e[n][i]=s.slice();else e[n][i]=s}}return e}function un(t){let e={};for(let n=0;n<t.length;n++){let i=cs(t[n]);for(let s in i)e[s]=i[s]}return e}function Ih(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function nc(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return we.workingColorSpace}var Dh={clone:cs,merge:un},Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends yi{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}}class no extends Xe{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=2000}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var mi=new F,al=new mt,ol=new mt;class on extends no{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(as*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(as*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,al,ol),e.subVectors(ol,al)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(as*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:c}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/c,i*=r.width/a,n*=r.height/c}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}var Qi=-90,ts=1;class ic extends Xe{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Qi,ts,t,e);i.layers=this.layers,this.add(i);let s=new on(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new on(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new on(Qi,ts,t,e);o.layers=this.layers,this.add(o);let a=new on(Qi,ts,t,e);a.layers=this.layers,this.add(a);let c=new on(Qi,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let c of e)this.remove(c);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,c,h]=this.children,d=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,a),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,l,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class io extends ln{constructor(t,e,n,i,s,r,o,a,c,h){t=t!==void 0?t:[],e=e!==void 0?e:301;super(t,e,n,i,s,r,o,a,c,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sc extends _i{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new io(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new nn(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let r=new jt(i,s),o=e.minFilter;if(e.minFilter===1008)e.minFilter=1006;return new ic(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}var Ra=new F,Nh=new F,Fh=new me;class Sn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ra.subVectors(n,e).cross(Nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ra),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let s=-(t.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fh.getNormalMatrix(t),i=this.coplanarPoint(Ra).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ci=new Fi,Sr=new F;class kr{constructor(t=new Sn,e=new Sn,n=new Sn,i=new Sn,s=new Sn,r=new Sn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000){let n=this.planes,i=t.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],h=i[5],d=i[6],l=i[7],f=i[8],v=i[9],S=i[10],E=i[11],g=i[12],x=i[13],L=i[14],A=i[15];if(n[0].setComponents(a-s,l-c,E-f,A-g).normalize(),n[1].setComponents(a+s,l+c,E+f,A+g).normalize(),n[2].setComponents(a+r,l+h,E+v,A+x).normalize(),n[3].setComponents(a-r,l-h,E-v,A-x).normalize(),n[4].setComponents(a-o,l-d,E-S,A-L).normalize(),e===2000)n[5].setComponents(a+o,l+d,E+S,A+L).normalize();else if(e===2001)n[5].setComponents(o,d,S,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=0.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rc(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){if(e===!0)return;if(n===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Oh(t){let e=new WeakMap;function n(a,c){let{array:h,usage:d}=a,l=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,d),a.onUploadCallback();let v;if(h instanceof Float32Array)v=t.FLOAT;else if(h instanceof Uint16Array)if(a.isFloat16BufferAttribute)v=t.HALF_FLOAT;else v=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=t.SHORT;else if(h instanceof Uint32Array)v=t.UNSIGNED_INT;else if(h instanceof Int32Array)v=t.INT;else if(h instanceof Int8Array)v=t.BYTE;else if(h instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:l}}function i(a,c,h){let{array:d,updateRanges:l}=c;if(t.bindBuffer(h,a),l.length===0)t.bufferSubData(h,0,d);else{l.sort((v,S)=>v.start-S.start);let f=0;for(let v=1;v<l.length;v++){let S=l[f],E=l[v];if(E.start<=S.start+S.count+1)S.count=Math.max(S.count,E.start+E.count-S.start);else++f,l[f]=E}l.length=f+1;for(let v=0,S=l.length;v<S;v++){let E=l[v];t.bufferSubData(h,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return e.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let c=e.get(a);if(c)t.deleteBuffer(c.buffer),e.delete(a)}function o(a,c){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let d=e.get(a);if(!d||d.version<a.version)e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,n(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}class qn extends je{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),c=o+1,h=a+1,d=t/o,l=e/a,f=[],v=[],S=[],E=[];for(let g=0;g<h;g++){let x=g*l-r;for(let L=0;L<c;L++){let A=L*d-s;v.push(A,-x,0),S.push(0,0,1),E.push(L/o),E.push(1-g/a)}}for(let g=0;g<a;g++)for(let x=0;x<o;x++){let L=x+c*g,A=x+c*(g+1),I=x+1+c*(g+1),K=x+1+c*g;f.push(L,A,K),f.push(A,I,K)}this.setIndex(f),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(S,3)),this.setAttribute("uv",new Ce(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$h=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ou=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Au=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Du=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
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
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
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
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ou=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`;var Bu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ku=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ad=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ed=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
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
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Id=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$d=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ef=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,af=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,of=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,df=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_f=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:Bh,alphahash_pars_fragment:zh,alphamap_fragment:Hh,alphamap_pars_fragment:kh,alphatest_fragment:Gh,alphatest_pars_fragment:Wh,aomap_fragment:Vh,aomap_pars_fragment:Xh,batching_pars_vertex:qh,batching_vertex:Yh,begin_vertex:Zh,beginnormal_vertex:Jh,bsdfs:$h,iridescence_fragment:Kh,bumpmap_pars_fragment:jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:tu,clipping_planes_pars_vertex:eu,clipping_planes_vertex:nu,color_fragment:iu,color_pars_fragment:su,color_pars_vertex:ru,color_vertex:au,common:ou,cube_uv_reflection_fragment:lu,defaultnormal_vertex:cu,displacementmap_pars_vertex:hu,displacementmap_vertex:uu,emissivemap_fragment:du,emissivemap_pars_fragment:fu,colorspace_fragment:pu,colorspace_pars_fragment:mu,envmap_fragment:gu,envmap_common_pars_fragment:_u,envmap_pars_fragment:xu,envmap_pars_vertex:yu,envmap_physical_pars_fragment:Pu,envmap_vertex:vu,fog_vertex:Mu,fog_pars_vertex:Su,fog_fragment:Eu,fog_pars_fragment:bu,gradientmap_pars_fragment:Tu,lightmap_pars_fragment:wu,lights_lambert_fragment:Au,lights_lambert_pars_fragment:Ru,lights_pars_begin:Cu,lights_toon_fragment:Iu,lights_toon_pars_fragment:Du,lights_phong_fragment:Lu,lights_phong_pars_fragment:Uu,lights_physical_fragment:Nu,lights_physical_pars_fragment:Fu,lights_fragment_begin:Ou,lights_fragment_maps:Bu,lights_fragment_end:zu,logdepthbuf_fragment:Hu,logdepthbuf_pars_fragment:ku,logdepthbuf_pars_vertex:Gu,logdepthbuf_vertex:Wu,map_fragment:Vu,map_pars_fragment:Xu,map_particle_fragment:qu,map_particle_pars_fragment:Yu,metalnessmap_fragment:Zu,metalnessmap_pars_fragment:Ju,morphinstance_vertex:$u,morphcolor_vertex:Ku,morphnormal_vertex:ju,morphtarget_pars_vertex:Qu,morphtarget_vertex:td,normal_fragment_begin:ed,normal_fragment_maps:nd,normal_pars_fragment:id,normal_pars_vertex:sd,normal_vertex:rd,normalmap_pars_fragment:ad,clearcoat_normal_fragment_begin:od,clearcoat_normal_fragment_maps:ld,clearcoat_pars_fragment:cd,iridescence_pars_fragment:hd,opaque_fragment:ud,packing:dd,premultiplied_alpha_fragment:fd,project_vertex:pd,dithering_fragment:md,dithering_pars_fragment:gd,roughnessmap_fragment:_d,roughnessmap_pars_fragment:xd,shadowmap_pars_fragment:yd,shadowmap_pars_vertex:vd,shadowmap_vertex:Md,shadowmask_pars_fragment:Sd,skinbase_vertex:Ed,skinning_pars_vertex:bd,skinning_vertex:Td,skinnormal_vertex:wd,specularmap_fragment:Ad,specularmap_pars_fragment:Rd,tonemapping_fragment:Cd,tonemapping_pars_fragment:Pd,transmission_fragment:Id,transmission_pars_fragment:Dd,uv_pars_fragment:Ld,uv_pars_vertex:Ud,uv_vertex:Nd,worldpos_vertex:Fd,background_vert:Od,background_frag:Bd,backgroundCube_vert:zd,backgroundCube_frag:Hd,cube_vert:kd,cube_frag:Gd,depth_vert:Wd,depth_frag:Vd,distanceRGBA_vert:Xd,distanceRGBA_frag:qd,equirect_vert:Yd,equirect_frag:Zd,linedashed_vert:Jd,linedashed_frag:$d,meshbasic_vert:Kd,meshbasic_frag:jd,meshlambert_vert:Qd,meshlambert_frag:tf,meshmatcap_vert:ef,meshmatcap_frag:nf,meshnormal_vert:sf,meshnormal_frag:rf,meshphong_vert:af,meshphong_frag:of,meshphysical_vert:lf,meshphysical_frag:cf,meshtoon_vert:hf,meshtoon_frag:uf,points_vert:df,points_frag:ff,shadow_vert:pf,shadow_frag:mf,sprite_vert:gf,sprite_frag:_f},At={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new mt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Wn={basic:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new _e(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:un([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:un([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new _e(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:un([At.points,At.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:un([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:un([At.common,At.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:un([At.sprite,At.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:un([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:un([At.lights,At.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Wn.physical={uniforms:un([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Er={r:0,b:0,g:0},Pi=new Vn,xf=new Re;function yf(t,e,n,i,s,r,o){let a=new _e(0),c=r===!0?0:1,h,d,l=null,f=0,v=null;function S(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture)A=(L.backgroundBlurriness>0?n:e).get(A);return A}function E(L){let A=!1,I=S(L);if(I===null)x(a,c);else if(I&&I.isColor)x(I,1),A=!0;let K=t.xr.getEnvironmentBlendMode();if(K==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(K==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(t.autoClear||A)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(L,A){let I=S(A);if(I&&(I.isCubeTexture||I.mapping===306)){if(d===void 0)d=new jt(new nn(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:cs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(K,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(Pi.copy(A.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)Pi.y*=-1,Pi.z*=-1;if(d.material.uniforms.envMap.value=I,d.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(xf.makeRotationFromEuler(Pi)),d.material.toneMapped=we.getTransfer(I.colorSpace)!=="srgb",l!==I||f!==I.version||v!==t.toneMapping)d.material.needsUpdate=!0,l=I,f=I.version,v=t.toneMapping;d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null)}else if(I&&I.isTexture){if(h===void 0)h=new jt(new qn(2,2),new si({name:"BackgroundMaterial",uniforms:cs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=we.getTransfer(I.colorSpace)!=="srgb",I.matrixAutoUpdate===!0)I.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(I.matrix),l!==I||f!==I.version||v!==t.toneMapping)h.material.needsUpdate=!0,l=I,f=I.version,v=t.toneMapping;h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)}}function x(L,A){L.getRGB(Er,nc(t)),i.buffers.color.setClear(Er.r,Er.g,Er.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(L,A=1){a.set(L),c=A,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(L){c=L,x(a,c)},render:E,addToRenderList:g}}function vf(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(P,W,j,et,nt){let ct=!1,H=l(et,j,W);if(r!==H)r=H,h(r.object);if(ct=v(P,et,j,nt),ct)S(P,et,j,nt);if(nt!==null)e.update(nt,t.ELEMENT_ARRAY_BUFFER);if(ct||o){if(o=!1,I(P,W,j,et),nt!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(nt).buffer)}}function c(){return t.createVertexArray()}function h(P){return t.bindVertexArray(P)}function d(P){return t.deleteVertexArray(P)}function l(P,W,j){let et=j.wireframe===!0,nt=i[P.id];if(nt===void 0)nt={},i[P.id]=nt;let ct=nt[W.id];if(ct===void 0)ct={},nt[W.id]=ct;let H=ct[et];if(H===void 0)H=f(c()),ct[et]=H;return H}function f(P){let W=[],j=[],et=[];for(let nt=0;nt<n;nt++)W[nt]=0,j[nt]=0,et[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:j,attributeDivisors:et,object:P,attributes:{},index:null}}function v(P,W,j,et){let nt=r.attributes,ct=W.attributes,H=0,Z=j.getAttributes();for(let z in Z)if(Z[z].location>=0){let b=nt[z],zt=ct[z];if(zt===void 0){if(z==="instanceMatrix"&&P.instanceMatrix)zt=P.instanceMatrix;if(z==="instanceColor"&&P.instanceColor)zt=P.instanceColor}if(b===void 0)return!0;if(b.attribute!==zt)return!0;if(zt&&b.data!==zt.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==et)return!0;return!1}function S(P,W,j,et){let nt={},ct=W.attributes,H=0,Z=j.getAttributes();for(let z in Z)if(Z[z].location>=0){let b=ct[z];if(b===void 0){if(z==="instanceMatrix"&&P.instanceMatrix)b=P.instanceMatrix;if(z==="instanceColor"&&P.instanceColor)b=P.instanceColor}let zt={};if(zt.attribute=b,b&&b.data)zt.data=b.data;nt[z]=zt,H++}r.attributes=nt,r.attributesNum=H,r.index=et}function E(){let P=r.newAttributes;for(let W=0,j=P.length;W<j;W++)P[W]=0}function g(P){x(P,0)}function x(P,W){let j=r.newAttributes,et=r.enabledAttributes,nt=r.attributeDivisors;if(j[P]=1,et[P]===0)t.enableVertexAttribArray(P),et[P]=1;if(nt[P]!==W)t.vertexAttribDivisor(P,W),nt[P]=W}function L(){let P=r.newAttributes,W=r.enabledAttributes;for(let j=0,et=W.length;j<et;j++)if(W[j]!==P[j])t.disableVertexAttribArray(j),W[j]=0}function A(P,W,j,et,nt,ct,H){if(H===!0)t.vertexAttribIPointer(P,W,j,nt,ct);else t.vertexAttribPointer(P,W,j,et,nt,ct)}function I(P,W,j,et){E();let nt=et.attributes,ct=j.getAttributes(),H=W.defaultAttributeValues;for(let Z in ct){let z=ct[Z];if(z.location>=0){let vt=nt[Z];if(vt===void 0){if(Z==="instanceMatrix"&&P.instanceMatrix)vt=P.instanceMatrix;if(Z==="instanceColor"&&P.instanceColor)vt=P.instanceColor}if(vt!==void 0){let b=vt.normalized,zt=vt.itemSize,$t=e.get(vt);if($t===void 0)continue;let{buffer:at,type:xt,bytesPerElement:Wt}=$t,Ft=xt===t.INT||xt===t.UNSIGNED_INT||vt.gpuType===1013;if(vt.isInterleavedBufferAttribute){let Et=vt.data,ee=Et.stride,xe=vt.offset;if(Et.isInstancedInterleavedBuffer){for(let ne=0;ne<z.locationSize;ne++)x(z.location+ne,Et.meshPerAttribute);if(P.isInstancedMesh!==!0&&et._maxInstanceCount===void 0)et._maxInstanceCount=Et.meshPerAttribute*Et.count}else for(let ne=0;ne<z.locationSize;ne++)g(z.location+ne);t.bindBuffer(t.ARRAY_BUFFER,at);for(let ne=0;ne<z.locationSize;ne++)A(z.location+ne,zt/z.locationSize,xt,b,ee*Wt,(xe+zt/z.locationSize*ne)*Wt,Ft)}else{if(vt.isInstancedBufferAttribute){for(let Et=0;Et<z.locationSize;Et++)x(z.location+Et,vt.meshPerAttribute);if(P.isInstancedMesh!==!0&&et._maxInstanceCount===void 0)et._maxInstanceCount=vt.meshPerAttribute*vt.count}else for(let Et=0;Et<z.locationSize;Et++)g(z.location+Et);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Et=0;Et<z.locationSize;Et++)A(z.location+Et,zt/z.locationSize,xt,b,zt*Wt,zt/z.locationSize*Et*Wt,Ft)}}else if(H!==void 0){let b=H[Z];if(b!==void 0)switch(b.length){case 2:t.vertexAttrib2fv(z.location,b);break;case 3:t.vertexAttrib3fv(z.location,b);break;case 4:t.vertexAttrib4fv(z.location,b);break;default:t.vertexAttrib1fv(z.location,b)}}}}L()}function K(){it();for(let P in i){let W=i[P];for(let j in W){let et=W[j];for(let nt in et)d(et[nt].object),delete et[nt];delete W[j]}delete i[P]}}function O(P){if(i[P.id]===void 0)return;let W=i[P.id];for(let j in W){let et=W[j];for(let nt in et)d(et[nt].object),delete et[nt];delete W[j]}delete i[P.id]}function B(P){for(let W in i){let j=i[W];if(j[P.id]===void 0)continue;let et=j[P.id];for(let nt in et)d(et[nt].object),delete et[nt];delete j[P.id]}}function it(){if(C(),o=!0,r===s)return;r=s,h(r.object)}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:it,resetDefaultState:C,dispose:K,releaseStatesOfGeometry:O,releaseStatesOfProgram:B,initAttributes:E,enableAttribute:g,disableUnusedAttributes:L}}function Mf(t,e,n){let i;function s(h){i=h}function r(h,d){t.drawArrays(i,h,d),n.update(d,i,1)}function o(h,d,l){if(l===0)return;t.drawArraysInstanced(i,h,d,l),n.update(d,i,l)}function a(h,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,l);let v=0;for(let S=0;S<l;S++)v+=d[S];n.update(v,i,1)}function c(h,d,l,f){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let S=0;S<h.length;S++)o(h[S],d[S],f[S]);else{v.multiDrawArraysInstancedWEBGL(i,h,0,d,0,f,0,l);let S=0;for(let E=0;E<l;E++)S+=d[E]*f[E];n.update(S,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sf(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){if(B!==1023&&i.convert(B)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(B){let it=B===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(B!==1009&&i.convert(B)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==1015&&!it)return!1;return!0}function c(B){if(B==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";B="mediump"}if(B==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",d=c(h);if(d!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d;let l=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),L=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),I=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),K=S>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:v,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:I,vertexTextures:K,maxSamples:O}}function Ef(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Sn,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let v=l.length!==0||f||i!==0||s;return s=f,i=l.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){n=d(l,f,0)},this.setState=function(l,f,v){let{clippingPlanes:S,clipIntersection:E,clipShadows:g}=l,x=t.get(l);if(!s||S===null||S.length===0||r&&!g)if(r)d(null);else h();else{let L=r?0:i,A=L*4,I=x.clippingState||null;c.value=I,I=d(S,f,A,v);for(let K=0;K!==A;++K)I[K]=n[K];x.clippingState=I,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=L}};function h(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function d(l,f,v,S){let E=l!==null?l.length:0,g=null;if(E!==0){if(g=c.value,S!==!0||g===null){let x=v+E*4,L=f.matrixWorldInverse;if(a.getNormalMatrix(L),g===null||g.length<x)g=new Float32Array(x);for(let A=0,I=v;A!==E;++A,I+=4)o.copy(l[A]).applyMatrix4(L,a),o.normal.toArray(g,I),g[I+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,g}}function bf(t){let e=new WeakMap;function n(o,a){if(a===303)o.mapping=301;else if(a===304)o.mapping=302;return o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===303||a===304)if(e.has(o)){let c=e.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new sc(c.height);return h.fromEquirectangularTexture(t,o),e.set(o,h),o.addEventListener("dispose",s),n(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);if(c!==void 0)e.delete(a),c.dispose()}function r(){e=new WeakMap}return{get:i,dispose:r}}class Vs extends no{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,a=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}var ss=4,ll=[0.125,0.215,0.35,0.446,0.526,0.582],Li=20,Ca=new Vs,cl=new _e,Pa=null,Ia=0,Da=0,La=!1,Di=(1+Math.sqrt(5))/2,es=1/Di,hl=[new F(-Di,es,0),new F(Di,es,0),new F(-es,0,Di),new F(es,0,Di),new F(0,Di,-es),new F(0,Di,es),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class zs{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=0.1,i=100){Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();if(s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0)this._blur(s,0,0,e);return this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Ia,Da),this._renderer.xr.enabled=La,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Pa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=ul(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ul(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tf(s)),this._blurMaterial=wf(s,t,e)}return i}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,i){let o=new on(90,1,e,n),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,{autoClear:d,toneMapping:l}=h;h.getClearColor(cl),h.toneMapping=0,h.autoClear=!1;let f=new Oi({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),v=new jt(new nn,f),S=!1,E=t.background;if(E){if(E.isColor)f.color.copy(E),t.background=null,S=!0}else f.color.copy(cl),S=!0;for(let g=0;g<6;g++){let x=g%3;if(x===0)o.up.set(0,a[g],0),o.lookAt(c[g],0,0);else if(x===1)o.up.set(0,0,a[g]),o.lookAt(0,c[g],0);else o.up.set(0,a[g],0),o.lookAt(0,0,c[g]);let L=this._cubeSize;if(br(i,x*L,g>2?L:0,L,L),h.setRenderTarget(i),S)h.render(v,o);h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=l,h.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===301||t.mapping===302;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=fl();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=dl();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new jt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let a=this._cubeSize;br(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(r,Ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hl[(i-s-1)%hl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){let a=this._renderer,c=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new jt(this._lodPlanes[i],c),l=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Li-1),S=s/v,E=isFinite(s)?1+Math.floor(h*S):Li;if(E>Li)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${Li}`);let g=[],x=0;for(let O=0;O<Li;++O){let B=O/S,it=Math.exp(-B*B/2);if(g.push(it),O===0)x+=it;else if(O<E)x+=2*it}for(let O=0;O<g.length;O++)g[O]=g[O]/x;if(l.envMap.value=t.texture,l.samples.value=E,l.weights.value=g,l.latitudinal.value=r==="latitudinal",o)l.poleAxis.value=o;let{_lodMax:L}=this;l.dTheta.value=v,l.mipInt.value=L-n;let A=this._sizeLods[i],I=3*A*(i>L-ss?i-L+ss:0),K=4*(this._cubeSize-A);br(e,I,K,3*A,2*A),a.setRenderTarget(e),a.render(d,Ca)}}function Tf(t){let e=[],n=[],i=[],s=t,r=t-ss+1+ll.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;if(o>t-ss)c=ll[o-t+ss-1];else if(o===0)c=0;i.push(c);let h=1/(a-2),d=-h,l=1+h,f=[d,d,l,d,l,l,d,d,l,l,d,l],v=6,S=6,E=3,g=2,x=1,L=new Float32Array(E*S*v),A=new Float32Array(g*S*v),I=new Float32Array(x*S*v);for(let O=0;O<v;O++){let B=O%3*2/3-1,it=O>2?0:-1,C=[B,it,0,B+0.6666666666666666,it,0,B+0.6666666666666666,it+1,0,B,it,0,B+0.6666666666666666,it+1,0,B,it+1,0];L.set(C,E*S*O),A.set(f,g*S*O);let P=[O,O,O,O,O,O];I.set(P,x*S*O)}let K=new je;if(K.setAttribute("position",new Rn(L,E)),K.setAttribute("uv",new Rn(A,g)),K.setAttribute("faceIndex",new Rn(I,x)),e.push(K),s>ss)s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function ul(t,e,n){let i=new _i(t,e,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function wf(t,e,n){let i=new Float32Array(Li),s=new F(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function so(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Af(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===303||c===304,d=c===301||c===302;if(h||d){let l=e.get(a),f=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f){if(n===null)n=new zs(t);return l=h?n.fromEquirectangular(a,l):n.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture}else if(l!==void 0)return l.texture;else{let v=a.image;if(h&&v&&v.height>0||d&&v&&s(v)){if(n===null)n=new zs(t);return l=h?n.fromEquirectangular(a):n.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let d=0;d<h;d++)if(a[d]!==void 0)c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);if(h!==void 0)e.delete(c),h.dispose()}function o(){if(e=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function Rf(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Ls("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Cf(t,e,n,i){let s={},r=new WeakMap;function o(l){let f=l.target;if(f.index!==null)e.remove(f.index);for(let S in f.attributes)e.remove(f.attributes[S]);for(let S in f.morphAttributes){let E=f.morphAttributes[S];for(let g=0,x=E.length;g<x;g++)e.remove(E[g])}f.removeEventListener("dispose",o),delete s[f.id];let v=r.get(f);if(v)e.remove(v),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function a(l,f){if(s[f.id]===!0)return f;return f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++,f}function c(l){let f=l.attributes;for(let S in f)e.update(f[S],t.ARRAY_BUFFER);let v=l.morphAttributes;for(let S in v){let E=v[S];for(let g=0,x=E.length;g<x;g++)e.update(E[g],t.ARRAY_BUFFER)}}function h(l){let f=[],v=l.index,S=l.attributes.position,E=0;if(v!==null){let L=v.array;E=v.version;for(let A=0,I=L.length;A<I;A+=3){let K=L[A+0],O=L[A+1],B=L[A+2];f.push(K,O,O,B,B,K)}}else if(S!==void 0){let L=S.array;E=S.version;for(let A=0,I=L.length/3-1;A<I;A+=3){let K=A+0,O=A+1,B=A+2;f.push(K,O,O,B,B,K)}}else return;let g=new((Kl(f))?eo:to)(f,1);g.version=E;let x=r.get(l);if(x)e.remove(x);r.set(l,g)}function d(l){let f=r.get(l);if(f){let v=l.index;if(v!==null){if(f.version<v.version)h(l)}}else h(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:d}}function Pf(t,e,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,v){t.drawElements(i,v,r,f*o),n.update(v,i,1)}function h(f,v,S){if(S===0)return;t.drawElementsInstanced(i,v,r,f*o,S),n.update(v,i,S)}function d(f,v,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,r,f,0,S);let g=0;for(let x=0;x<S;x++)g+=v[x];n.update(g,i,1)}function l(f,v,S,E){if(S===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f.length;x++)h(f[x]/o,v[x],E[x]);else{g.multiDrawElementsInstancedWEBGL(i,v,0,r,f,0,E,0,S);let x=0;for(let L=0;L<S;L++)x+=v[L]*E[L];n.update(x,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function If(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Df(t,e,n){let i=new WeakMap,s=new Ue;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=d!==void 0?d.length:0,f=i.get(a);if(f===void 0||f.count!==l){let C=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(f!==void 0)f.texture.dispose();let v=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],L=a.morphAttributes.color||[],A=0;if(v===!0)A=1;if(S===!0)A=2;if(E===!0)A=3;let I=a.attributes.position.count*A,K=1;if(I>e.maxTextureSize)K=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize;let O=new Float32Array(I*K*4*l),B=new Qa(O,I,K,l);B.type=1015,B.needsUpdate=!0;let it=A*4;for(let P=0;P<l;P++){let W=g[P],j=x[P],et=L[P],nt=I*K*4*P;for(let ct=0;ct<W.count;ct++){let H=ct*it;if(v===!0)s.fromBufferAttribute(W,ct),O[nt+H+0]=s.x,O[nt+H+1]=s.y,O[nt+H+2]=s.z,O[nt+H+3]=0;if(S===!0)s.fromBufferAttribute(j,ct),O[nt+H+4]=s.x,O[nt+H+5]=s.y,O[nt+H+6]=s.z,O[nt+H+7]=0;if(E===!0)s.fromBufferAttribute(et,ct),O[nt+H+8]=s.x,O[nt+H+9]=s.y,O[nt+H+10]=s.z,O[nt+H+11]=et.itemSize===4?s.w:1}}f={count:l,texture:B,size:new mt(I,K)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let E=0;E<h.length;E++)v+=h[E];let S=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(t,"morphTargetBaseInfluence",S),c.getUniforms().setValue(t,"morphTargetInfluences",h)}c.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function Lf(t,e,n,i){let s=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,l=e.get(c,d);if(s.get(l)!==h)e.update(l),s.set(l,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",a)===!1)c.addEventListener("dispose",a);if(s.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);s.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(s.get(f)!==h)f.update(),s.set(f,h)}return l}function o(){s=new WeakMap}function a(c){let h=c.target;if(h.removeEventListener("dispose",a),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}class ro extends ln{constructor(t,e,n,i,s,r,o,a,c,h=1026){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(n===void 0&&h===1026)n=1014;if(n===void 0&&h===1027)n=1020;super(null,i,s,r,o,a,h,n,c);this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:1003,this.minFilter=a!==void 0?a:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);if(this.compareFunction!==null)e.compareFunction=this.compareFunction;return e}}var ac=new ln,pl=new ro(1,1),oc=new Qa,lc=new tc,cc=new io,ml=[],gl=[],_l=new Float32Array(16),xl=new Float32Array(9),yl=new Float32Array(4);function us(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=ml[s];if(r===void 0)r=new Float32Array(s),ml[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ye(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ze(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Gr(t,e){let n=gl[e];if(n===void 0)n=new Int32Array(e),gl[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Uf(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Nf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2fv(this.addr,e),Ze(n,e)}}function Ff(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ye(n,e))return;t.uniform3fv(this.addr,e),Ze(n,e)}}function Of(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4fv(this.addr,e),Ze(n,e)}}function Bf(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;yl.set(i),t.uniformMatrix2fv(this.addr,!1,yl),Ze(n,i)}}function zf(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;xl.set(i),t.uniformMatrix3fv(this.addr,!1,xl),Ze(n,i)}}function Hf(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;_l.set(i),t.uniformMatrix4fv(this.addr,!1,_l),Ze(n,i)}}function kf(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Gf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2iv(this.addr,e),Ze(n,e)}}function Wf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3iv(this.addr,e),Ze(n,e)}}function Vf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4iv(this.addr,e),Ze(n,e)}}function Xf(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function qf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2uiv(this.addr,e),Ze(n,e)}}function Yf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3uiv(this.addr,e),Ze(n,e)}}function Zf(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4uiv(this.addr,e),Ze(n,e)}}function Jf(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)pl.compareFunction=515,r=pl;else r=ac;n.setTexture2D(e||r,s)}function $f(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||lc,s)}function Kf(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(e||cc,s)}function jf(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||oc,s)}function Qf(t){switch(t){case 5126:return Uf;case 35664:return Nf;case 35665:return Ff;case 35666:return Of;case 35674:return Bf;case 35675:return zf;case 35676:return Hf;case 5124:case 35670:return kf;case 35667:case 35671:return Gf;case 35668:case 35672:return Wf;case 35669:case 35673:return Vf;case 5125:return Xf;case 36294:return qf;case 36295:return Yf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return jf}}function tp(t,e){t.uniform1fv(this.addr,e)}function ep(t,e){let n=us(e,this.size,2);t.uniform2fv(this.addr,n)}function np(t,e){let n=us(e,this.size,3);t.uniform3fv(this.addr,n)}function ip(t,e){let n=us(e,this.size,4);t.uniform4fv(this.addr,n)}function sp(t,e){let n=us(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function rp(t,e){let n=us(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ap(t,e){let n=us(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function op(t,e){t.uniform1iv(this.addr,e)}function lp(t,e){t.uniform2iv(this.addr,e)}function cp(t,e){t.uniform3iv(this.addr,e)}function hp(t,e){t.uniform4iv(this.addr,e)}function up(t,e){t.uniform1uiv(this.addr,e)}function dp(t,e){t.uniform2uiv(this.addr,e)}function fp(t,e){t.uniform3uiv(this.addr,e)}function pp(t,e){t.uniform4uiv(this.addr,e)}function mp(t,e,n){let i=this.cache,s=e.length,r=Gr(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture2D(e[o]||ac,r[o])}function gp(t,e,n){let i=this.cache,s=e.length,r=Gr(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||lc,r[o])}function _p(t,e,n){let i=this.cache,s=e.length,r=Gr(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTextureCube(e[o]||cc,r[o])}function xp(t,e,n){let i=this.cache,s=e.length,r=Gr(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||oc,r[o])}function yp(t){switch(t){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return dp;case 36295:return fp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}class hc{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qf(e.type)}}class uc{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}}class dc{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Ua=/(\w+)(\])?(\[|\.)?/g;function vl(t,e){t.seq.push(e),t.map[e.id]=e}function vp(t,e,n){let i=t.name,s=i.length;Ua.lastIndex=0;while(!0){let r=Ua.exec(i),o=Ua.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c)a=a|0;if(h===void 0||h==="["&&o+2===s){vl(n,h===void 0?new hc(a,t,e):new uc(a,t,e));break}else{let l=n.map[a];if(l===void 0)l=new dc(a),vl(n,l);n=l}}}class Fs{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);vp(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Ml(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Mp=37297,Sp=0;function Ep(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Sl=new me;function bp(t){we._getMatrix(Sl,we.workingColorSpace,t);let e=`mat3( ${Sl.elements.map((n)=>n.toFixed(4))} )`;switch(we.getTransfer(t)){case"linear":return[e,"LinearTransferOETF"];case"srgb":return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function El(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Ep(t.getShaderSource(e),o)}else return s}function Tp(t,e){let n=bp(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function wp(t,e){let n;switch(e){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Tr=new F;function Ap(){we.getLuminanceCoefficients(Tr);let t=Tr.x.toFixed(4),e=Tr.y.toFixed(4),n=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Rp(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Cp(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Pp(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Us(t){return t!==""}function bl(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tl(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(t){return t.replace(Ip,Lp)}var Dp=new Map;function Lp(t,e){let n=ve[e];if(n===void 0){let i=Dp.get(e);if(i!==void 0)n=ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw Error("Can not resolve #include <"+e+">")}return Ga(n)}var Up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(t){return t.replace(Up,Np)}function Np(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Al(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}function Fp(t){let e="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)e="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)e="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)e="SHADOWMAP_TYPE_VSM";return e}function Op(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bp(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function zp(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Hp(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function kp(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,c=Fp(n),h=Op(n),d=Bp(n),l=zp(n),f=Hp(n),v=Rp(n),S=Cp(r),E=s.createProgram(),g,x,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(Us).join(`
`),g.length>0)g+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(Us).join(`
`),x.length>0)x+=`
`}else g=[Al(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),x=[Al(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?ve.tonemapping_pars_fragment:"",n.toneMapping!==0?wp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Tp("linearToOutputTexel",n.outputColorSpace),Ap(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Us).join(`
`);if(o=Ga(o),o=bl(o,n),o=Tl(o,n),a=Ga(a),a=bl(a,n),a=Tl(a,n),o=wl(o),a=wl(a),n.isRawShaderMaterial!==!0)L=`#version 300 es
`,g=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let A=L+g+o,I=L+x+a,K=Ml(s,s.VERTEX_SHADER,A),O=Ml(s,s.FRAGMENT_SHADER,I);if(s.attachShader(E,K),s.attachShader(E,O),n.index0AttributeName!==void 0)s.bindAttribLocation(E,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(E,0,"position");s.linkProgram(E);function B(W){if(t.debug.checkShaderErrors){let j=s.getProgramInfoLog(E).trim(),et=s.getShaderInfoLog(K).trim(),nt=s.getShaderInfoLog(O).trim(),ct=!0,H=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ct=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,E,K,O);else{let Z=El(s,K,"vertex"),z=El(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+j+`
`+Z+`
`+z)}else if(j!=="")console.warn("THREE.WebGLProgram: Program Info Log:",j);else if(et===""||nt==="")H=!1;if(H)W.diagnostics={runnable:ct,programLog:j,vertexShader:{log:et,prefix:g},fragmentShader:{log:nt,prefix:x}}}s.deleteShader(K),s.deleteShader(O),it=new Fs(s,E),C=Pp(s,E)}let it;this.getUniforms=function(){if(it===void 0)B(this);return it};let C;this.getAttributes=function(){if(C===void 0)B(this);return C};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(E,Mp);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sp++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=K,this.fragmentShader=O,this}var Gp=0;class fc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:e,fragmentShader:n}=t,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new pc(t),e.set(t,n);return n}}class pc{constructor(t){this.id=Gp++,this.code=t,this.usedTimes=0}}function Wp(t,e,n,i,s,r,o){let a=new Hr,c=new fc,h=new Set,d=[],{logarithmicDepthBuffer:l,vertexTextures:f,precision:v}=s,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(C){if(h.add(C),C===0)return"uv";return`uv${C}`}function g(C,P,W,j,et){let nt=j.fog,ct=et.geometry,H=C.isMeshStandardMaterial?j.environment:null,Z=(C.isMeshStandardMaterial?n:e).get(C.envMap||H),z=!!Z&&Z.mapping===306?Z.image.height:null,vt=S[C.type];if(C.precision!==null){if(v=s.getMaxPrecision(C.precision),v!==C.precision)console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",v,"instead.")}let b=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,zt=b!==void 0?b.length:0,$t=0;if(ct.morphAttributes.position!==void 0)$t=1;if(ct.morphAttributes.normal!==void 0)$t=2;if(ct.morphAttributes.color!==void 0)$t=3;let at,xt,Wt,Ft;if(vt){let be=Wn[vt];at=be.vertexShader,xt=be.fragmentShader}else at=C.vertexShader,xt=C.fragmentShader,c.update(C),Wt=c.getVertexShaderID(C),Ft=c.getFragmentShaderID(C);let Et=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),xe=et.isInstancedMesh===!0,ne=et.isBatchedMesh===!0,ht=!!C.map,Mt=!!C.matcap,N=!!Z,Nt=!!C.aoMap,gt=!!C.lightMap,Ht=!!C.bumpMap,ft=!!C.normalMap,se=!!C.displacementMap,It=!!C.emissiveMap,Ot=!!C.metalnessMap,U=!!C.roughnessMap,T=C.anisotropy>0,J=C.clearcoat>0,ot=C.dispersion>0,ut=C.iridescence>0,rt=C.sheen>0,qt=C.transmission>0,bt=T&&!!C.anisotropyMap,Rt=J&&!!C.clearcoatMap,ae=J&&!!C.clearcoatNormalMap,_t=J&&!!C.clearcoatRoughnessMap,Pt=ut&&!!C.iridescenceMap,Me=ut&&!!C.iridescenceThicknessMap,Yt=rt&&!!C.sheenColorMap,Lt=rt&&!!C.sheenRoughnessMap,he=!!C.specularMap,ye=!!C.specularColorMap,Pe=!!C.specularIntensityMap,V=qt&&!!C.transmissionMap,pt=qt&&!!C.thicknessMap,st=!!C.gradientMap,dt=!!C.alphaMap,Ct=C.alphaTest>0,Tt=!!C.alphaHash,Xt=!!C.extensions,Be=0;if(C.toneMapped){if(Et===null||Et.isXRRenderTarget===!0)Be=t.toneMapping}let ke={shaderID:vt,shaderType:C.type,shaderName:C.name,vertexShader:at,fragmentShader:xt,defines:C.defines,customVertexShaderID:Wt,customFragmentShaderID:Ft,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:v,batching:ne,batchingColor:ne&&et._colorsTexture!==null,instancing:xe,instancingColor:xe&&et.instanceColor!==null,instancingMorph:xe&&et.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?t.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:"srgb-linear",alphaToCoverage:!!C.alphaToCoverage,map:ht,matcap:Mt,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:z,aoMap:Nt,lightMap:gt,bumpMap:Ht,normalMap:ft,displacementMap:f&&se,emissiveMap:It,normalMapObjectSpace:ft&&C.normalMapType===1,normalMapTangentSpace:ft&&C.normalMapType===0,metalnessMap:Ot,roughnessMap:U,anisotropy:T,anisotropyMap:bt,clearcoat:J,clearcoatMap:Rt,clearcoatNormalMap:ae,clearcoatRoughnessMap:_t,dispersion:ot,iridescence:ut,iridescenceMap:Pt,iridescenceThicknessMap:Me,sheen:rt,sheenColorMap:Yt,sheenRoughnessMap:Lt,specularMap:he,specularColorMap:ye,specularIntensityMap:Pe,transmission:qt,transmissionMap:V,thicknessMap:pt,gradientMap:st,opaque:C.transparent===!1&&C.blending===1&&C.alphaToCoverage===!1,alphaMap:dt,alphaTest:Ct,alphaHash:Tt,combine:C.combine,mapUv:ht&&E(C.map.channel),aoMapUv:Nt&&E(C.aoMap.channel),lightMapUv:gt&&E(C.lightMap.channel),bumpMapUv:Ht&&E(C.bumpMap.channel),normalMapUv:ft&&E(C.normalMap.channel),displacementMapUv:se&&E(C.displacementMap.channel),emissiveMapUv:It&&E(C.emissiveMap.channel),metalnessMapUv:Ot&&E(C.metalnessMap.channel),roughnessMapUv:U&&E(C.roughnessMap.channel),anisotropyMapUv:bt&&E(C.anisotropyMap.channel),clearcoatMapUv:Rt&&E(C.clearcoatMap.channel),clearcoatNormalMapUv:ae&&E(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&E(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&E(C.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&E(C.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&E(C.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&E(C.sheenRoughnessMap.channel),specularMapUv:he&&E(C.specularMap.channel),specularColorMapUv:ye&&E(C.specularColorMap.channel),specularIntensityMapUv:Pe&&E(C.specularIntensityMap.channel),transmissionMapUv:V&&E(C.transmissionMap.channel),thicknessMapUv:pt&&E(C.thicknessMap.channel),alphaMapUv:dt&&E(C.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(ft||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(ht||dt),fog:!!nt,useFog:C.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:ee,skinning:et.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:$t,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:t.shadowMap.enabled&&W.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:ht&&C.map.isVideoTexture===!0&&we.getTransfer(C.map.colorSpace)==="srgb",decodeVideoTextureEmissive:It&&C.emissiveMap.isVideoTexture===!0&&we.getTransfer(C.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===2,flipSided:C.side===1,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Xt&&C.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&C.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ke.vertexUv1s=h.has(1),ke.vertexUv2s=h.has(2),ke.vertexUv3s=h.has(3),h.clear(),ke}function x(C){let P=[];if(C.shaderID)P.push(C.shaderID);else P.push(C.customVertexShaderID),P.push(C.customFragmentShaderID);if(C.defines!==void 0)for(let W in C.defines)P.push(W),P.push(C.defines[W]);if(C.isRawShaderMaterial===!1)L(P,C),A(P,C),P.push(t.outputColorSpace);return P.push(C.customProgramCacheKey),P.join()}function L(C,P){C.push(P.precision),C.push(P.outputColorSpace),C.push(P.envMapMode),C.push(P.envMapCubeUVHeight),C.push(P.mapUv),C.push(P.alphaMapUv),C.push(P.lightMapUv),C.push(P.aoMapUv),C.push(P.bumpMapUv),C.push(P.normalMapUv),C.push(P.displacementMapUv),C.push(P.emissiveMapUv),C.push(P.metalnessMapUv),C.push(P.roughnessMapUv),C.push(P.anisotropyMapUv),C.push(P.clearcoatMapUv),C.push(P.clearcoatNormalMapUv),C.push(P.clearcoatRoughnessMapUv),C.push(P.iridescenceMapUv),C.push(P.iridescenceThicknessMapUv),C.push(P.sheenColorMapUv),C.push(P.sheenRoughnessMapUv),C.push(P.specularMapUv),C.push(P.specularColorMapUv),C.push(P.specularIntensityMapUv),C.push(P.transmissionMapUv),C.push(P.thicknessMapUv),C.push(P.combine),C.push(P.fogExp2),C.push(P.sizeAttenuation),C.push(P.morphTargetsCount),C.push(P.morphAttributeCount),C.push(P.numDirLights),C.push(P.numPointLights),C.push(P.numSpotLights),C.push(P.numSpotLightMaps),C.push(P.numHemiLights),C.push(P.numRectAreaLights),C.push(P.numDirLightShadows),C.push(P.numPointLightShadows),C.push(P.numSpotLightShadows),C.push(P.numSpotLightShadowsWithMaps),C.push(P.numLightProbes),C.push(P.shadowMapType),C.push(P.toneMapping),C.push(P.numClippingPlanes),C.push(P.numClipIntersection),C.push(P.depthPacking)}function A(C,P){if(a.disableAll(),P.supportsVertexTextures)a.enable(0);if(P.instancing)a.enable(1);if(P.instancingColor)a.enable(2);if(P.instancingMorph)a.enable(3);if(P.matcap)a.enable(4);if(P.envMap)a.enable(5);if(P.normalMapObjectSpace)a.enable(6);if(P.normalMapTangentSpace)a.enable(7);if(P.clearcoat)a.enable(8);if(P.iridescence)a.enable(9);if(P.alphaTest)a.enable(10);if(P.vertexColors)a.enable(11);if(P.vertexAlphas)a.enable(12);if(P.vertexUv1s)a.enable(13);if(P.vertexUv2s)a.enable(14);if(P.vertexUv3s)a.enable(15);if(P.vertexTangents)a.enable(16);if(P.anisotropy)a.enable(17);if(P.alphaHash)a.enable(18);if(P.batching)a.enable(19);if(P.dispersion)a.enable(20);if(P.batchingColor)a.enable(21);if(C.push(a.mask),a.disableAll(),P.fog)a.enable(0);if(P.useFog)a.enable(1);if(P.flatShading)a.enable(2);if(P.logarithmicDepthBuffer)a.enable(3);if(P.reverseDepthBuffer)a.enable(4);if(P.skinning)a.enable(5);if(P.morphTargets)a.enable(6);if(P.morphNormals)a.enable(7);if(P.morphColors)a.enable(8);if(P.premultipliedAlpha)a.enable(9);if(P.shadowMapEnabled)a.enable(10);if(P.doubleSided)a.enable(11);if(P.flipSided)a.enable(12);if(P.useDepthPacking)a.enable(13);if(P.dithering)a.enable(14);if(P.transmission)a.enable(15);if(P.sheen)a.enable(16);if(P.opaque)a.enable(17);if(P.pointsUvs)a.enable(18);if(P.decodeVideoTexture)a.enable(19);if(P.decodeVideoTextureEmissive)a.enable(20);if(P.alphaToCoverage)a.enable(21);C.push(a.mask)}function I(C){let P=S[C.type],W;if(P){let j=Wn[P];W=Dh.clone(j.uniforms)}else W=C.uniforms;return W}function K(C,P){let W;for(let j=0,et=d.length;j<et;j++){let nt=d[j];if(nt.cacheKey===P){W=nt,++W.usedTimes;break}}if(W===void 0)W=new kp(t,P,C,r),d.push(W);return W}function O(C){if(--C.usedTimes===0){let P=d.indexOf(C);d[P]=d[d.length-1],d.pop(),C.destroy()}}function B(C){c.remove(C)}function it(){c.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:I,acquireProgram:K,releaseProgram:O,releaseShaderCache:B,programs:d,dispose:it}}function Vp(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,c){t.get(o)[a]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Xp(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Rl(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Cl(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(l,f,v,S,E,g){let x=t[e];if(x===void 0)x={id:l.id,object:l,geometry:f,material:v,groupOrder:S,renderOrder:l.renderOrder,z:E,group:g},t[e]=x;else x.id=l.id,x.object=l,x.geometry=f,x.material=v,x.groupOrder=S,x.renderOrder=l.renderOrder,x.z=E,x.group=g;return e++,x}function a(l,f,v,S,E,g){let x=o(l,f,v,S,E,g);if(v.transmission>0)i.push(x);else if(v.transparent===!0)s.push(x);else n.push(x)}function c(l,f,v,S,E,g){let x=o(l,f,v,S,E,g);if(v.transmission>0)i.unshift(x);else if(v.transparent===!0)s.unshift(x);else n.unshift(x)}function h(l,f){if(n.length>1)n.sort(l||Xp);if(i.length>1)i.sort(f||Rl);if(s.length>1)s.sort(f||Rl)}function d(){for(let l=e,f=t.length;l<f;l++){let v=t[l];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function qp(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Cl,t.set(i,[o]);else if(s>=r.length)o=new Cl,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Yp(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new _e};break;case"SpotLight":n={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":n={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function Zp(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Jp=0;function $p(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Kp(t){let e=new Yp,n=Zp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);let s=new F,r=new Re,o=new Re;function a(h){let d=0,l=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let v=0,S=0,E=0,g=0,x=0,L=0,A=0,I=0,K=0,O=0,B=0;h.sort($p);for(let C=0,P=h.length;C<P;C++){let W=h[C],{color:j,intensity:et,distance:nt}=W,ct=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)d+=j.r*et,l+=j.g*et,f+=j.b*et;else if(W.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(W.sh.coefficients[H],et);B++}else if(W.isDirectionalLight){let H=e.get(W);if(H.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let Z=W.shadow,z=n.get(W);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,i.directionalShadow[v]=z,i.directionalShadowMap[v]=ct,i.directionalShadowMatrix[v]=W.shadow.matrix,L++}i.directional[v]=H,v++}else if(W.isSpotLight){let H=e.get(W);H.position.setFromMatrixPosition(W.matrixWorld),H.color.copy(j).multiplyScalar(et),H.distance=nt,H.coneCos=Math.cos(W.angle),H.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),H.decay=W.decay,i.spot[E]=H;let Z=W.shadow;if(W.map){if(i.spotLightMap[K]=W.map,K++,Z.updateMatrices(W),W.castShadow)O++}if(i.spotLightMatrix[E]=Z.matrix,W.castShadow){let z=n.get(W);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,i.spotShadow[E]=z,i.spotShadowMap[E]=ct,I++}E++}else if(W.isRectAreaLight){let H=e.get(W);H.color.copy(j).multiplyScalar(et),H.halfWidth.set(W.width*0.5,0,0),H.halfHeight.set(0,W.height*0.5,0),i.rectArea[g]=H,g++}else if(W.isPointLight){let H=e.get(W);if(H.color.copy(W.color).multiplyScalar(W.intensity),H.distance=W.distance,H.decay=W.decay,W.castShadow){let Z=W.shadow,z=n.get(W);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,i.pointShadow[S]=z,i.pointShadowMap[S]=ct,i.pointShadowMatrix[S]=W.shadow.matrix,A++}i.point[S]=H,S++}else if(W.isHemisphereLight){let H=e.get(W);H.skyColor.copy(W.color).multiplyScalar(et),H.groundColor.copy(W.groundColor).multiplyScalar(et),i.hemi[x]=H,x++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2;else i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=l,i.ambient[2]=f;let it=i.hash;if(it.directionalLength!==v||it.pointLength!==S||it.spotLength!==E||it.rectAreaLength!==g||it.hemiLength!==x||it.numDirectionalShadows!==L||it.numPointShadows!==A||it.numSpotShadows!==I||it.numSpotMaps!==K||it.numLightProbes!==B)i.directional.length=v,i.spot.length=E,i.rectArea.length=g,i.point.length=S,i.hemi.length=x,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=I+K-O,i.spotLightMap.length=K,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=B,it.directionalLength=v,it.pointLength=S,it.spotLength=E,it.rectAreaLength=g,it.hemiLength=x,it.numDirectionalShadows=L,it.numPointShadows=A,it.numSpotShadows=I,it.numSpotMaps=K,it.numLightProbes=B,i.version=Jp++}function c(h,d){let l=0,f=0,v=0,S=0,E=0,g=d.matrixWorldInverse;for(let x=0,L=h.length;x<L;x++){let A=h[x];if(A.isDirectionalLight){let I=i.directional[l];I.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),l++}else if(A.isSpotLight){let I=i.spot[v];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),v++}else if(A.isRectAreaLight){let I=i.rectArea[S];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(A.width*0.5,0,0),I.halfHeight.set(0,A.height*0.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(A.isPointLight){let I=i.point[f];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let I=i.hemi[E];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(g),E++}}}return{setup:a,setupView:c,state:i}}function Pl(t){let e=new Kp(t),n=[],i=[];function s(d){h.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jp(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Pl(t),e.set(s,[a]);else if(r>=o.length)a=new Pl(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}class mc extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gc extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function em(t,e,n){let i=new kr,s=new mt,r=new mt,o=new Ue,a=new mc({depthPacking:3201}),c=new gc,h={},d=n.maxTextureSize,l={[0]:1,[1]:0,[2]:2},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Qp,fragmentShader:tm}),v=f.clone();v.defines.HORIZONTAL_PASS=1;let S=new je;S.setAttribute("position",new Rn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let E=new jt(S,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(O,B,it){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(O.length===0)return;let C=t.getRenderTarget(),P=t.getActiveCubeFace(),W=t.getActiveMipmapLevel(),j=t.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let et=x!==3&&this.type===3,nt=x===3&&this.type!==3;for(let ct=0,H=O.length;ct<H;ct++){let Z=O[ct],z=Z.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let vt=z.getFrameExtents();if(s.multiply(vt),r.copy(z.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/vt.x),s.x=r.x*vt.x,z.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/vt.y),s.y=r.y*vt.y,z.mapSize.y=r.y}if(z.map===null||et===!0||nt===!0){let zt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(z.map!==null)z.map.dispose();z.map=new _i(s.x,s.y,zt),z.map.texture.name=Z.name+".shadowMap",z.camera.updateProjectionMatrix()}t.setRenderTarget(z.map),t.clear();let b=z.getViewportCount();for(let zt=0;zt<b;zt++){let $t=z.getViewport(zt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),j.viewport(o),z.updateMatrices(Z,zt),i=z.getFrustum(),I(B,it,z.camera,Z,this.type)}if(z.isPointLightShadow!==!0&&this.type===3)L(z,it);z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,t.setRenderTarget(C,P,W)};function L(O,B){let it=e.update(E);if(f.defines.VSM_SAMPLES!==O.blurSamples)f.defines.VSM_SAMPLES=O.blurSamples,v.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,v.needsUpdate=!0;if(O.mapPass===null)O.mapPass=new _i(s.x,s.y);f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(B,null,it,f,E,null),v.uniforms.shadow_pass.value=O.mapPass.texture,v.uniforms.resolution.value=O.mapSize,v.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(B,null,it,v,E,null)}function A(O,B,it,C){let P=null,W=it.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)P=W;else if(P=it.isPointLight===!0?c:a,t.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let j=P.uuid,et=B.uuid,nt=h[j];if(nt===void 0)nt={},h[j]=nt;let ct=nt[et];if(ct===void 0)ct=P.clone(),nt[et]=ct,B.addEventListener("dispose",K);P=ct}if(P.visible=B.visible,P.wireframe=B.wireframe,C===3)P.side=B.shadowSide!==null?B.shadowSide:B.side;else P.side=B.shadowSide!==null?B.shadowSide:l[B.side];if(P.alphaMap=B.alphaMap,P.alphaTest=B.alphaTest,P.map=B.map,P.clipShadows=B.clipShadows,P.clippingPlanes=B.clippingPlanes,P.clipIntersection=B.clipIntersection,P.displacementMap=B.displacementMap,P.displacementScale=B.displacementScale,P.displacementBias=B.displacementBias,P.wireframeLinewidth=B.wireframeLinewidth,P.linewidth=B.linewidth,it.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let j=t.properties.get(P);j.light=it}return P}function I(O,B,it,C,P){if(O.visible===!1)return;if(O.layers.test(B.layers)&&(O.isMesh||O.isLine||O.isPoints)){if((O.castShadow||O.receiveShadow&&P===3)&&(!O.frustumCulled||i.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,O.matrixWorld);let et=e.update(O),nt=O.material;if(Array.isArray(nt)){let ct=et.groups;for(let H=0,Z=ct.length;H<Z;H++){let z=ct[H],vt=nt[z.materialIndex];if(vt&&vt.visible){let b=A(O,vt,C,P);O.onBeforeShadow(t,O,B,it,et,b,z),t.renderBufferDirect(it,null,et,b,O,z),O.onAfterShadow(t,O,B,it,et,b,z)}}}else if(nt.visible){let ct=A(O,nt,C,P);O.onBeforeShadow(t,O,B,it,et,ct,null),t.renderBufferDirect(it,null,et,ct,O,null),O.onAfterShadow(t,O,B,it,et,ct,null)}}}let j=O.children;for(let et=0,nt=j.length;et<nt;et++)I(j[et],B,it,C,P)}function K(O){O.target.removeEventListener("dispose",K);for(let it in h){let C=h[it],P=O.target.uuid;if(P in C)C[P].dispose(),delete C[P]}}}var nm={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function im(t,e){function n(){let V=!1,pt=new Ue,st=null,dt=new Ue(0,0,0,0);return{setMask:function(Ct){if(st!==Ct&&!V)t.colorMask(Ct,Ct,Ct,Ct),st=Ct},setLocked:function(Ct){V=Ct},setClear:function(Ct,Tt,Xt,Be,ke){if(ke===!0)Ct*=Be,Tt*=Be,Xt*=Be;if(pt.set(Ct,Tt,Xt,Be),dt.equals(pt)===!1)t.clearColor(Ct,Tt,Xt,Be),dt.copy(pt)},reset:function(){V=!1,st=null,dt.set(-1,0,0,0)}}}function i(){let V=!1,pt=!1,st=null,dt=null,Ct=null;return{setReversed:function(Tt){if(pt!==Tt){let Xt=e.get("EXT_clip_control");if(pt)Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT);else Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Be=Ct;Ct=null,this.setClear(Be)}pt=Tt},getReversed:function(){return pt},setTest:function(Tt){if(Tt)Et(t.DEPTH_TEST);else ee(t.DEPTH_TEST)},setMask:function(Tt){if(st!==Tt&&!V)t.depthMask(Tt),st=Tt},setFunc:function(Tt){if(pt)Tt=nm[Tt];if(dt!==Tt){switch(Tt){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}dt=Tt}},setLocked:function(Tt){V=Tt},setClear:function(Tt){if(Ct!==Tt){if(pt)Tt=1-Tt;t.clearDepth(Tt),Ct=Tt}},reset:function(){V=!1,st=null,dt=null,Ct=null,pt=!1}}}function s(){let V=!1,pt=null,st=null,dt=null,Ct=null,Tt=null,Xt=null,Be=null,ke=null;return{setTest:function(be){if(!V)if(be)Et(t.STENCIL_TEST);else ee(t.STENCIL_TEST)},setMask:function(be){if(pt!==be&&!V)t.stencilMask(be),pt=be},setFunc:function(be,Ln,Un){if(st!==be||dt!==Ln||Ct!==Un)t.stencilFunc(be,Ln,Un),st=be,dt=Ln,Ct=Un},setOp:function(be,Ln,Un){if(Tt!==be||Xt!==Ln||Be!==Un)t.stencilOp(be,Ln,Un),Tt=be,Xt=Ln,Be=Un},setLocked:function(be){V=be},setClear:function(be){if(ke!==be)t.clearStencil(be),ke=be},reset:function(){V=!1,pt=null,st=null,dt=null,Ct=null,Tt=null,Xt=null,Be=null,ke=null}}}let r=new n,o=new i,a=new s,c=new WeakMap,h=new WeakMap,d={},l={},f=new WeakMap,v=[],S=null,E=!1,g=null,x=null,L=null,A=null,I=null,K=null,O=null,B=new _e(0,0,0),it=0,C=!1,P=null,W=null,j=null,et=null,nt=null,ct=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,z=t.getParameter(t.VERSION);if(z.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Z>=1;else if(z.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Z>=2;let vt=null,b={},zt=t.getParameter(t.SCISSOR_BOX),$t=t.getParameter(t.VIEWPORT),at=new Ue().fromArray(zt),xt=new Ue().fromArray($t);function Wt(V,pt,st,dt){let Ct=new Uint8Array(4),Tt=t.createTexture();t.bindTexture(V,Tt),t.texParameteri(V,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Xt=0;Xt<st;Xt++)if(V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY)t.texImage3D(pt,0,t.RGBA,1,1,dt,0,t.RGBA,t.UNSIGNED_BYTE,Ct);else t.texImage2D(pt+Xt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ct);return Tt}let Ft={};Ft[t.TEXTURE_2D]=Wt(t.TEXTURE_2D,t.TEXTURE_2D,1),Ft[t.TEXTURE_CUBE_MAP]=Wt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[t.TEXTURE_2D_ARRAY]=Wt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ft[t.TEXTURE_3D]=Wt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(t.DEPTH_TEST),o.setFunc(3),Ht(!1),ft(1),Et(t.CULL_FACE),Nt(0);function Et(V){if(d[V]!==!0)t.enable(V),d[V]=!0}function ee(V){if(d[V]!==!1)t.disable(V),d[V]=!1}function xe(V,pt){if(l[V]!==pt){if(t.bindFramebuffer(V,pt),l[V]=pt,V===t.DRAW_FRAMEBUFFER)l[t.FRAMEBUFFER]=pt;if(V===t.FRAMEBUFFER)l[t.DRAW_FRAMEBUFFER]=pt;return!0}return!1}function ne(V,pt){let st=v,dt=!1;if(V){if(st=f.get(pt),st===void 0)st=[],f.set(pt,st);let Ct=V.textures;if(st.length!==Ct.length||st[0]!==t.COLOR_ATTACHMENT0){for(let Tt=0,Xt=Ct.length;Tt<Xt;Tt++)st[Tt]=t.COLOR_ATTACHMENT0+Tt;st.length=Ct.length,dt=!0}}else if(st[0]!==t.BACK)st[0]=t.BACK,dt=!0;if(dt)t.drawBuffers(st)}function ht(V){if(S!==V)return t.useProgram(V),S=V,!0;return!1}let Mt={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Mt[103]=t.MIN,Mt[104]=t.MAX;let N={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Nt(V,pt,st,dt,Ct,Tt,Xt,Be,ke,be){if(V===0){if(E===!0)ee(t.BLEND),E=!1;return}if(E===!1)Et(t.BLEND),E=!0;if(V!==5){if(V!==g||be!==C){if(x!==100||I!==100)t.blendEquation(t.FUNC_ADD),x=100,I=100;if(be)switch(V){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}L=null,A=null,K=null,O=null,B.set(0,0,0),it=0,g=V,C=be}return}if(Ct=Ct||pt,Tt=Tt||st,Xt=Xt||dt,pt!==x||Ct!==I)t.blendEquationSeparate(Mt[pt],Mt[Ct]),x=pt,I=Ct;if(st!==L||dt!==A||Tt!==K||Xt!==O)t.blendFuncSeparate(N[st],N[dt],N[Tt],N[Xt]),L=st,A=dt,K=Tt,O=Xt;if(Be.equals(B)===!1||ke!==it)t.blendColor(Be.r,Be.g,Be.b,ke),B.copy(Be),it=ke;g=V,C=!1}function gt(V,pt){V.side===2?ee(t.CULL_FACE):Et(t.CULL_FACE);let st=V.side===1;if(pt)st=!st;Ht(st),V.blending===1&&V.transparent===!1?Nt(0):Nt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let dt=V.stencilWrite;if(a.setTest(dt),dt)a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass);It(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Et(t.SAMPLE_ALPHA_TO_COVERAGE):ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(V){if(P!==V){if(V)t.frontFace(t.CW);else t.frontFace(t.CCW);P=V}}function ft(V){if(V!==0){if(Et(t.CULL_FACE),V!==W)if(V===1)t.cullFace(t.BACK);else if(V===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ee(t.CULL_FACE);W=V}function se(V){if(V!==j){if(H)t.lineWidth(V);j=V}}function It(V,pt,st){if(V){if(Et(t.POLYGON_OFFSET_FILL),et!==pt||nt!==st)t.polygonOffset(pt,st),et=pt,nt=st}else ee(t.POLYGON_OFFSET_FILL)}function Ot(V){if(V)Et(t.SCISSOR_TEST);else ee(t.SCISSOR_TEST)}function U(V){if(V===void 0)V=t.TEXTURE0+ct-1;if(vt!==V)t.activeTexture(V),vt=V}function T(V,pt,st){if(st===void 0)if(vt===null)st=t.TEXTURE0+ct-1;else st=vt;let dt=b[st];if(dt===void 0)dt={type:void 0,texture:void 0},b[st]=dt;if(dt.type!==V||dt.texture!==pt){if(vt!==st)t.activeTexture(st),vt=st;t.bindTexture(V,pt||Ft[V]),dt.type=V,dt.texture=pt}}function J(){let V=b[vt];if(V!==void 0&&V.type!==void 0)t.bindTexture(V.type,null),V.type=void 0,V.texture=void 0}function ot(){try{t.compressedTexImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{t.compressedTexImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{t.texSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{t.texSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{t.texStorage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{t.texStorage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{t.texImage2D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{t.texImage3D.apply(t,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(V){if(at.equals(V)===!1)t.scissor(V.x,V.y,V.z,V.w),at.copy(V)}function Lt(V){if(xt.equals(V)===!1)t.viewport(V.x,V.y,V.z,V.w),xt.copy(V)}function he(V,pt){let st=h.get(pt);if(st===void 0)st=new WeakMap,h.set(pt,st);let dt=st.get(V);if(dt===void 0)dt=t.getUniformBlockIndex(pt,V.name),st.set(V,dt)}function ye(V,pt){let dt=h.get(pt).get(V);if(c.get(pt)!==dt)t.uniformBlockBinding(pt,dt,V.__bindingPointIndex),c.set(pt,dt)}function Pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},vt=null,b={},l={},f=new WeakMap,v=[],S=null,E=!1,g=null,x=null,L=null,A=null,I=null,K=null,O=null,B=new _e(0,0,0),it=0,C=!1,P=null,W=null,j=null,et=null,nt=null,at.set(0,0,t.canvas.width,t.canvas.height),xt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:ee,bindFramebuffer:xe,drawBuffers:ne,useProgram:ht,setBlending:Nt,setMaterial:gt,setFlipSided:Ht,setCullFace:ft,setLineWidth:se,setPolygonOffset:It,setScissorTest:Ot,activeTexture:U,bindTexture:T,unbindTexture:J,compressedTexImage2D:ot,compressedTexImage3D:ut,texImage2D:Pt,texImage3D:Me,updateUBOMapping:he,uniformBlockBinding:ye,texStorage2D:ae,texStorage3D:_t,texSubImage2D:rt,texSubImage3D:qt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Rt,scissor:Yt,viewport:Lt,reset:Pe}}function Il(t,e,n,i){let s=sm(i);switch(n){case 1021:return t*e;case 1024:return t*e;case 1025:return t*e*2;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function rm(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,d=new WeakMap,l,f=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(U){}function S(U,T){return v?new OffscreenCanvas(U,T):Or("canvas")}function E(U,T,J){let ot=1,ut=Ot(U);if(ut.width>J||ut.height>J)ot=J/Math.max(ut.width,ut.height);if(ot<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let rt=Math.floor(ot*ut.width),qt=Math.floor(ot*ut.height);if(l===void 0)l=S(rt,qt);let bt=T?S(rt,qt):l;return bt.width=rt,bt.height=qt,bt.getContext("2d").drawImage(U,0,0,rt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+qt+")."),bt}else{if("data"in U)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+").");return U}return U}function g(U){return U.generateMipmaps}function x(U){t.generateMipmap(U)}function L(U){if(U.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(U.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(U,T,J,ot,ut=!1){if(U!==null){if(t[U]!==void 0)return t[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let rt=T;if(T===t.RED){if(J===t.FLOAT)rt=t.R32F;if(J===t.HALF_FLOAT)rt=t.R16F;if(J===t.UNSIGNED_BYTE)rt=t.R8}if(T===t.RED_INTEGER){if(J===t.UNSIGNED_BYTE)rt=t.R8UI;if(J===t.UNSIGNED_SHORT)rt=t.R16UI;if(J===t.UNSIGNED_INT)rt=t.R32UI;if(J===t.BYTE)rt=t.R8I;if(J===t.SHORT)rt=t.R16I;if(J===t.INT)rt=t.R32I}if(T===t.RG){if(J===t.FLOAT)rt=t.RG32F;if(J===t.HALF_FLOAT)rt=t.RG16F;if(J===t.UNSIGNED_BYTE)rt=t.RG8}if(T===t.RG_INTEGER){if(J===t.UNSIGNED_BYTE)rt=t.RG8UI;if(J===t.UNSIGNED_SHORT)rt=t.RG16UI;if(J===t.UNSIGNED_INT)rt=t.RG32UI;if(J===t.BYTE)rt=t.RG8I;if(J===t.SHORT)rt=t.RG16I;if(J===t.INT)rt=t.RG32I}if(T===t.RGB_INTEGER){if(J===t.UNSIGNED_BYTE)rt=t.RGB8UI;if(J===t.UNSIGNED_SHORT)rt=t.RGB16UI;if(J===t.UNSIGNED_INT)rt=t.RGB32UI;if(J===t.BYTE)rt=t.RGB8I;if(J===t.SHORT)rt=t.RGB16I;if(J===t.INT)rt=t.RGB32I}if(T===t.RGBA_INTEGER){if(J===t.UNSIGNED_BYTE)rt=t.RGBA8UI;if(J===t.UNSIGNED_SHORT)rt=t.RGBA16UI;if(J===t.UNSIGNED_INT)rt=t.RGBA32UI;if(J===t.BYTE)rt=t.RGBA8I;if(J===t.SHORT)rt=t.RGBA16I;if(J===t.INT)rt=t.RGBA32I}if(T===t.RGB){if(J===t.UNSIGNED_INT_5_9_9_9_REV)rt=t.RGB9_E5}if(T===t.RGBA){let qt=ut?"linear":we.getTransfer(ot);if(J===t.FLOAT)rt=t.RGBA32F;if(J===t.HALF_FLOAT)rt=t.RGBA16F;if(J===t.UNSIGNED_BYTE)rt=qt==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(J===t.UNSIGNED_SHORT_4_4_4_4)rt=t.RGBA4;if(J===t.UNSIGNED_SHORT_5_5_5_1)rt=t.RGB5_A1}if(rt===t.R16F||rt===t.R32F||rt===t.RG16F||rt===t.RG32F||rt===t.RGBA16F||rt===t.RGBA32F)e.get("EXT_color_buffer_float");return rt}function I(U,T){let J;if(U){if(T===null||T===1014||T===1020)J=t.DEPTH24_STENCIL8;else if(T===1015)J=t.DEPTH32F_STENCIL8;else if(T===1012)J=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===1014||T===1020)J=t.DEPTH_COMPONENT24;else if(T===1015)J=t.DEPTH_COMPONENT32F;else if(T===1012)J=t.DEPTH_COMPONENT16;return J}function K(U,T){if(g(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006)return Math.log2(Math.max(T.width,T.height))+1;else if(U.mipmaps!==void 0&&U.mipmaps.length>0)return U.mipmaps.length;else if(U.isCompressedTexture&&Array.isArray(U.image))return T.mipmaps.length;else return 1}function O(U){let T=U.target;if(T.removeEventListener("dispose",O),it(T),T.isVideoTexture)d.delete(T)}function B(U){let T=U.target;T.removeEventListener("dispose",B),P(T)}function it(U){let T=i.get(U);if(T.__webglInit===void 0)return;let J=U.source,ot=f.get(J);if(ot){let ut=ot[T.__cacheKey];if(ut.usedTimes--,ut.usedTimes===0)C(U);if(Object.keys(ot).length===0)f.delete(J)}i.remove(U)}function C(U){let T=i.get(U);t.deleteTexture(T.__webglTexture);let J=U.source,ot=f.get(J);delete ot[T.__cacheKey],o.memory.textures--}function P(U){let T=i.get(U);if(U.depthTexture)U.depthTexture.dispose(),i.remove(U.depthTexture);if(U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let ut=0;ut<T.__webglFramebuffer[ot].length;ut++)t.deleteFramebuffer(T.__webglFramebuffer[ot][ut]);else t.deleteFramebuffer(T.__webglFramebuffer[ot]);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)t.deleteFramebuffer(T.__webglFramebuffer[ot]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)t.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)if(T.__webglColorRenderbuffer[ot])t.deleteRenderbuffer(T.__webglColorRenderbuffer[ot])}if(T.__webglDepthRenderbuffer)t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=U.textures;for(let ot=0,ut=J.length;ot<ut;ot++){let rt=i.get(J[ot]);if(rt.__webglTexture)t.deleteTexture(rt.__webglTexture),o.memory.textures--;i.remove(J[ot])}i.remove(U)}let W=0;function j(){W=0}function et(){let U=W;if(U>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures);return W+=1,U}function nt(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ct(U,T){let J=i.get(U);if(U.isVideoTexture)se(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){let ot=U.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(J,U,T);return}}n.bindTexture(t.TEXTURE_2D,J.__webglTexture,t.TEXTURE0+T)}function H(U,T){let J=i.get(U);if(U.version>0&&J.__version!==U.version){xt(J,U,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,J.__webglTexture,t.TEXTURE0+T)}function Z(U,T){let J=i.get(U);if(U.version>0&&J.__version!==U.version){xt(J,U,T);return}n.bindTexture(t.TEXTURE_3D,J.__webglTexture,t.TEXTURE0+T)}function z(U,T){let J=i.get(U);if(U.version>0&&J.__version!==U.version){Wt(J,U,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture,t.TEXTURE0+T)}let vt={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},b={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},zt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function $t(U,T){if(T.type===1015&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===1006||T.magFilter===1007||T.magFilter===1005||T.magFilter===1008||T.minFilter===1006||T.minFilter===1007||T.minFilter===1005||T.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(U,t.TEXTURE_WRAP_S,vt[T.wrapS]),t.texParameteri(U,t.TEXTURE_WRAP_T,vt[T.wrapT]),U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)t.texParameteri(U,t.TEXTURE_WRAP_R,vt[T.wrapR]);if(t.texParameteri(U,t.TEXTURE_MAG_FILTER,b[T.magFilter]),t.texParameteri(U,t.TEXTURE_MIN_FILTER,b[T.minFilter]),T.compareFunction)t.texParameteri(U,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(U,t.TEXTURE_COMPARE_FUNC,zt[T.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003)return;if(T.minFilter!==1005&&T.minFilter!==1008)return;if(T.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function at(U,T){let J=!1;if(U.__webglInit===void 0)U.__webglInit=!0,T.addEventListener("dispose",O);let ot=T.source,ut=f.get(ot);if(ut===void 0)ut={},f.set(ot,ut);let rt=nt(T);if(rt!==U.__cacheKey){if(ut[rt]===void 0)ut[rt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,J=!0;ut[rt].usedTimes++;let qt=ut[U.__cacheKey];if(qt!==void 0){if(ut[U.__cacheKey].usedTimes--,qt.usedTimes===0)C(T)}U.__cacheKey=rt,U.__webglTexture=ut[rt].texture}return J}function xt(U,T,J){let ot=t.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(T.isData3DTexture)ot=t.TEXTURE_3D;let ut=at(U,T),rt=T.source;n.bindTexture(ot,U.__webglTexture,t.TEXTURE0+J);let qt=i.get(rt);if(rt.version!==qt.__version||ut===!0){n.activeTexture(t.TEXTURE0+J);let bt=we.getPrimaries(we.workingColorSpace),Rt=T.colorSpace===""?null:we.getPrimaries(T.colorSpace),ae=T.colorSpace===""||bt===Rt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let _t=E(T.image,!1,s.maxTextureSize);_t=It(T,_t);let Pt=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),Yt=A(T.internalFormat,Pt,Me,T.colorSpace,T.isVideoTexture);$t(ot,T);let Lt,he=T.mipmaps,ye=T.isVideoTexture!==!0,Pe=qt.__version===void 0||ut===!0,V=rt.dataReady,pt=K(T,_t);if(T.isDepthTexture){if(Yt=I(T.format===1027,T.type),Pe)if(ye)n.texStorage2D(t.TEXTURE_2D,1,Yt,_t.width,_t.height);else n.texImage2D(t.TEXTURE_2D,0,Yt,_t.width,_t.height,0,Pt,Me,null)}else if(T.isDataTexture)if(he.length>0){if(ye&&Pe)n.texStorage2D(t.TEXTURE_2D,pt,Yt,he[0].width,he[0].height);for(let st=0,dt=he.length;st<dt;st++)if(Lt=he[st],ye){if(V)n.texSubImage2D(t.TEXTURE_2D,st,0,0,Lt.width,Lt.height,Pt,Me,Lt.data)}else n.texImage2D(t.TEXTURE_2D,st,Yt,Lt.width,Lt.height,0,Pt,Me,Lt.data);T.generateMipmaps=!1}else if(ye){if(Pe)n.texStorage2D(t.TEXTURE_2D,pt,Yt,_t.width,_t.height);if(V)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_t.width,_t.height,Pt,Me,_t.data)}else n.texImage2D(t.TEXTURE_2D,0,Yt,_t.width,_t.height,0,Pt,Me,_t.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(ye&&Pe)n.texStorage3D(t.TEXTURE_2D_ARRAY,pt,Yt,he[0].width,he[0].height,_t.depth);for(let st=0,dt=he.length;st<dt;st++)if(Lt=he[st],T.format!==1023)if(Pt!==null)if(ye){if(V)if(T.layerUpdates.size>0){let Ct=Il(Lt.width,Lt.height,T.format,T.type);for(let Tt of T.layerUpdates){let Xt=Lt.data.subarray(Tt*Ct/Lt.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/Lt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,Tt,Lt.width,Lt.height,1,Pt,Xt)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,0,Lt.width,Lt.height,_t.depth,Pt,Lt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,st,Yt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ye){if(V)n.texSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,0,Lt.width,Lt.height,_t.depth,Pt,Me,Lt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,st,Yt,Lt.width,Lt.height,_t.depth,0,Pt,Me,Lt.data)}else{if(ye&&Pe)n.texStorage2D(t.TEXTURE_2D,pt,Yt,he[0].width,he[0].height);for(let st=0,dt=he.length;st<dt;st++)if(Lt=he[st],T.format!==1023)if(Pt!==null)if(ye){if(V)n.compressedTexSubImage2D(t.TEXTURE_2D,st,0,0,Lt.width,Lt.height,Pt,Lt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,st,Yt,Lt.width,Lt.height,0,Lt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ye){if(V)n.texSubImage2D(t.TEXTURE_2D,st,0,0,Lt.width,Lt.height,Pt,Me,Lt.data)}else n.texImage2D(t.TEXTURE_2D,st,Yt,Lt.width,Lt.height,0,Pt,Me,Lt.data)}else if(T.isDataArrayTexture)if(ye){if(Pe)n.texStorage3D(t.TEXTURE_2D_ARRAY,pt,Yt,_t.width,_t.height,_t.depth);if(V)if(T.layerUpdates.size>0){let st=Il(_t.width,_t.height,T.format,T.type);for(let dt of T.layerUpdates){let Ct=_t.data.subarray(dt*st/_t.data.BYTES_PER_ELEMENT,(dt+1)*st/_t.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,dt,_t.width,_t.height,1,Pt,Me,Ct)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Pt,Me,_t.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Yt,_t.width,_t.height,_t.depth,0,Pt,Me,_t.data);else if(T.isData3DTexture)if(ye){if(Pe)n.texStorage3D(t.TEXTURE_3D,pt,Yt,_t.width,_t.height,_t.depth);if(V)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Pt,Me,_t.data)}else n.texImage3D(t.TEXTURE_3D,0,Yt,_t.width,_t.height,_t.depth,0,Pt,Me,_t.data);else if(T.isFramebufferTexture){if(Pe)if(ye)n.texStorage2D(t.TEXTURE_2D,pt,Yt,_t.width,_t.height);else{let st=_t.width,dt=_t.height;for(let Ct=0;Ct<pt;Ct++)n.texImage2D(t.TEXTURE_2D,Ct,Yt,st,dt,0,Pt,Me,null),st>>=1,dt>>=1}}else if(he.length>0){if(ye&&Pe){let st=Ot(he[0]);n.texStorage2D(t.TEXTURE_2D,pt,Yt,st.width,st.height)}for(let st=0,dt=he.length;st<dt;st++)if(Lt=he[st],ye){if(V)n.texSubImage2D(t.TEXTURE_2D,st,0,0,Pt,Me,Lt)}else n.texImage2D(t.TEXTURE_2D,st,Yt,Pt,Me,Lt);T.generateMipmaps=!1}else if(ye){if(Pe){let st=Ot(_t);n.texStorage2D(t.TEXTURE_2D,pt,Yt,st.width,st.height)}if(V)n.texSubImage2D(t.TEXTURE_2D,0,0,0,Pt,Me,_t)}else n.texImage2D(t.TEXTURE_2D,0,Yt,Pt,Me,_t);if(g(T))x(ot);if(qt.__version=rt.version,T.onUpdate)T.onUpdate(T)}U.__version=T.version}function Wt(U,T,J){if(T.image.length!==6)return;let ot=at(U,T),ut=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+J);let rt=i.get(ut);if(ut.version!==rt.__version||ot===!0){n.activeTexture(t.TEXTURE0+J);let qt=we.getPrimaries(we.workingColorSpace),bt=T.colorSpace===""?null:we.getPrimaries(T.colorSpace),Rt=T.colorSpace===""||qt===bt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,_t=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let dt=0;dt<6;dt++){if(!ae&&!_t)Pt[dt]=E(T.image[dt],!0,s.maxCubemapSize);else Pt[dt]=_t?T.image[dt].image:T.image[dt];Pt[dt]=It(T,Pt[dt])}let Me=Pt[0],Yt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),he=A(T.internalFormat,Yt,Lt,T.colorSpace),ye=T.isVideoTexture!==!0,Pe=rt.__version===void 0||ot===!0,V=ut.dataReady,pt=K(T,Me);$t(t.TEXTURE_CUBE_MAP,T);let st;if(ae){if(ye&&Pe)n.texStorage2D(t.TEXTURE_CUBE_MAP,pt,he,Me.width,Me.height);for(let dt=0;dt<6;dt++){st=Pt[dt].mipmaps;for(let Ct=0;Ct<st.length;Ct++){let Tt=st[Ct];if(T.format!==1023)if(Yt!==null)if(ye){if(V)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,Tt.width,Tt.height,Yt,Tt.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,he,Tt.width,Tt.height,0,Tt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ye){if(V)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,Tt.width,Tt.height,Yt,Lt,Tt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,he,Tt.width,Tt.height,0,Yt,Lt,Tt.data)}}}else{if(st=T.mipmaps,ye&&Pe){if(st.length>0)pt++;let dt=Ot(Pt[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pt,he,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(_t){if(ye){if(V)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Pt[dt].width,Pt[dt].height,Yt,Lt,Pt[dt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,he,Pt[dt].width,Pt[dt].height,0,Yt,Lt,Pt[dt].data);for(let Ct=0;Ct<st.length;Ct++){let Xt=st[Ct].image[dt].image;if(ye){if(V)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,Xt.width,Xt.height,Yt,Lt,Xt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,he,Xt.width,Xt.height,0,Yt,Lt,Xt.data)}}else{if(ye){if(V)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Yt,Lt,Pt[dt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,he,Yt,Lt,Pt[dt]);for(let Ct=0;Ct<st.length;Ct++){let Tt=st[Ct];if(ye){if(V)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,Yt,Lt,Tt.image[dt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,he,Yt,Lt,Tt.image[dt])}}}if(g(T))x(t.TEXTURE_CUBE_MAP);if(rt.__version=ut.version,T.onUpdate)T.onUpdate(T)}U.__version=T.version}function Ft(U,T,J,ot,ut,rt){let qt=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),Rt=A(J.internalFormat,qt,bt,J.colorSpace),ae=i.get(T),_t=i.get(J);if(_t.__renderTarget=T,!ae.__hasExternalTextures){let Pt=Math.max(1,T.width>>rt),Me=Math.max(1,T.height>>rt);if(ut===t.TEXTURE_3D||ut===t.TEXTURE_2D_ARRAY)n.texImage3D(ut,rt,Rt,Pt,Me,T.depth,0,qt,bt,null);else n.texImage2D(ut,rt,Rt,Pt,Me,0,qt,bt,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,U),ft(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,ut,_t.__webglTexture,0,Ht(T));else if(ut===t.TEXTURE_2D||ut>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,ut,_t.__webglTexture,rt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Et(U,T,J){if(t.bindRenderbuffer(t.RENDERBUFFER,U),T.depthBuffer){let ot=T.depthTexture,ut=ot&&ot.isDepthTexture?ot.type:null,rt=I(T.stencilBuffer,ut),qt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,bt=Ht(T);if(ft(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt,rt,T.width,T.height);else if(J)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt,rt,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,rt,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,qt,t.RENDERBUFFER,U)}else{let ot=T.textures;for(let ut=0;ut<ot.length;ut++){let rt=ot[ut],qt=r.convert(rt.format,rt.colorSpace),bt=r.convert(rt.type),Rt=A(rt.internalFormat,qt,bt,rt.colorSpace),ae=Ht(T);if(J&&ft(T)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,Rt,T.width,T.height);else if(ft(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,Rt,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,Rt,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ee(U,T){if(T&&T.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(T.depthTexture);if(ot.__renderTarget=T,!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0;ct(T.depthTexture,0);let ut=ot.__webglTexture,rt=Ht(T);if(T.depthTexture.format===1026)if(ft(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ut,0,rt);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ut,0);else if(T.depthTexture.format===1027)if(ft(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ut,0,rt);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ut,0);else throw Error("Unknown depthTexture format")}function xe(U){let T=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let ot=U.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(ot){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",ut)};ot.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=ot}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw Error("target.depthTexture not supported in Cube render targets");ee(T.__webglFramebuffer,U)}else if(J){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=t.createRenderbuffer(),Et(T.__webglDepthbuffer[ot],U,!1);else{let ut=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,rt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ut,t.RENDERBUFFER,rt)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Et(T.__webglDepthbuffer,U,!1);else{let ot=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,ot,t.RENDERBUFFER,ut)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ne(U,T,J){let ot=i.get(U);if(T!==void 0)Ft(ot.__webglFramebuffer,U,U.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(J!==void 0)xe(U)}function ht(U){let T=U.texture,J=i.get(U),ot=i.get(T);U.addEventListener("dispose",B);let ut=U.textures,rt=U.isWebGLCubeRenderTarget===!0,qt=ut.length>1;if(!qt){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=T.version,o.memory.textures++}if(rt){J.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[bt]=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)J.__webglFramebuffer[bt][Rt]=t.createFramebuffer()}else J.__webglFramebuffer[bt]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let bt=0;bt<T.mipmaps.length;bt++)J.__webglFramebuffer[bt]=t.createFramebuffer()}else J.__webglFramebuffer=t.createFramebuffer();if(qt)for(let bt=0,Rt=ut.length;bt<Rt;bt++){let ae=i.get(ut[bt]);if(ae.__webglTexture===void 0)ae.__webglTexture=t.createTexture(),o.memory.textures++}if(U.samples>0&&ft(U)===!1){J.__webglMultisampledFramebuffer=t.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let bt=0;bt<ut.length;bt++){let Rt=ut[bt];J.__webglColorRenderbuffer[bt]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,J.__webglColorRenderbuffer[bt]);let ae=r.convert(Rt.format,Rt.colorSpace),_t=r.convert(Rt.type),Pt=A(Rt.internalFormat,ae,_t,Rt.colorSpace,U.isXRRenderTarget===!0),Me=Ht(U);t.renderbufferStorageMultisample(t.RENDERBUFFER,Me,Pt,U.width,U.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+bt,t.RENDERBUFFER,J.__webglColorRenderbuffer[bt])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),U.depthBuffer)J.__webglDepthRenderbuffer=t.createRenderbuffer(),Et(J.__webglDepthRenderbuffer,U,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(rt){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),$t(t.TEXTURE_CUBE_MAP,T);for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)Ft(J.__webglFramebuffer[bt][Rt],U,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt);else Ft(J.__webglFramebuffer[bt],U,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);if(g(T))x(t.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(qt){for(let bt=0,Rt=ut.length;bt<Rt;bt++){let ae=ut[bt],_t=i.get(ae);if(n.bindTexture(t.TEXTURE_2D,_t.__webglTexture),$t(t.TEXTURE_2D,ae),Ft(J.__webglFramebuffer,U,ae,t.COLOR_ATTACHMENT0+bt,t.TEXTURE_2D,0),g(ae))x(t.TEXTURE_2D)}n.unbindTexture()}else{let bt=t.TEXTURE_2D;if(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)bt=U.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(bt,ot.__webglTexture),$t(bt,T),T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)Ft(J.__webglFramebuffer[Rt],U,T,t.COLOR_ATTACHMENT0,bt,Rt);else Ft(J.__webglFramebuffer,U,T,t.COLOR_ATTACHMENT0,bt,0);if(g(T))x(bt);n.unbindTexture()}if(U.depthBuffer)xe(U)}function Mt(U){let T=U.textures;for(let J=0,ot=T.length;J<ot;J++){let ut=T[J];if(g(ut)){let rt=L(U),qt=i.get(ut).__webglTexture;n.bindTexture(rt,qt),x(rt),n.unbindTexture()}}}let N=[],Nt=[];function gt(U){if(U.samples>0){if(ft(U)===!1){let{textures:T,width:J,height:ot}=U,ut=t.COLOR_BUFFER_BIT,rt=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,qt=i.get(U),bt=T.length>1;if(bt)for(let Rt=0;Rt<T.length;Rt++)n.bindFramebuffer(t.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Rt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,qt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Rt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){if(U.resolveDepthBuffer){if(U.depthBuffer)ut|=t.DEPTH_BUFFER_BIT;if(U.stencilBuffer&&U.resolveStencilBuffer)ut|=t.STENCIL_BUFFER_BIT}if(bt){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,qt.__webglColorRenderbuffer[Rt]);let ae=i.get(T[Rt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0)}if(t.blitFramebuffer(0,0,J,ot,0,0,J,ot,ut,t.NEAREST),c===!0){if(N.length=0,Nt.length=0,N.push(t.COLOR_ATTACHMENT0+Rt),U.depthBuffer&&U.resolveDepthBuffer===!1)N.push(rt),Nt.push(rt),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Nt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,N)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),bt)for(let Rt=0;Rt<T.length;Rt++){n.bindFramebuffer(t.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Rt,t.RENDERBUFFER,qt.__webglColorRenderbuffer[Rt]);let ae=i.get(T[Rt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,qt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Rt,t.TEXTURE_2D,ae,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let T=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ht(U){return Math.min(s.maxSamples,U.samples)}function ft(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function se(U){let T=o.render.frame;if(d.get(U)!==T)d.set(U,T),U.update()}function It(U,T){let{colorSpace:J,format:ot,type:ut}=U;if(U.isCompressedTexture===!0||U.isVideoTexture===!0)return T;if(J!=="srgb-linear"&&J!=="")if(we.getTransfer(J)==="srgb"){if(ot!==1023||ut!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",J);return T}function Ot(U){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement)h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height;else if(typeof VideoFrame<"u"&&U instanceof VideoFrame)h.width=U.displayWidth,h.height=U.displayHeight;else h.width=U.width,h.height=U.height;return h}this.allocateTextureUnit=et,this.resetTextureUnits=j,this.setTexture2D=ct,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=ne,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ft}function am(t,e){function n(i,s=""){let r,o=we.getTransfer(s);if(i===1009)return t.UNSIGNED_BYTE;if(i===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return t.BYTE;if(i===1011)return t.SHORT;if(i===1012)return t.UNSIGNED_SHORT;if(i===1013)return t.INT;if(i===1014)return t.UNSIGNED_INT;if(i===1015)return t.FLOAT;if(i===1016)return t.HALF_FLOAT;if(i===1021)return t.ALPHA;if(i===1022)return t.RGB;if(i===1023)return t.RGBA;if(i===1024)return t.LUMINANCE;if(i===1025)return t.LUMINANCE_ALPHA;if(i===1026)return t.DEPTH_COMPONENT;if(i===1027)return t.DEPTH_STENCIL;if(i===1028)return t.RED;if(i===1029)return t.RED_INTEGER;if(i===1030)return t.RG;if(i===1031)return t.RG_INTEGER;if(i===1033)return t.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o==="srgb")if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}class _c extends on{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class wt extends Xe{constructor(){super();this.isGroup=!0,this.type="Group"}}var om={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let E=e.getJointPose(S,n),g=this._getHandJoint(c,S);if(E!==null)g.matrix.fromArray(E.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=E.radius;g.visible=E!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],l=h.position.distanceTo(d.position),f=0.02,v=0.005;if(c.inputState.pinching&&l>f+v)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!c.inputState.pinching&&l<=f-v)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(om)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new ln,s=t.properties.get(i);if(s.__webglTexture=e.texture,e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=i}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:lm,fragmentShader:cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new qn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yc extends xi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,h=null,d=null,l=null,f=null,v=null,S=new xc,E=e.getContextAttributes(),g=null,x=null,L=[],A=[],I=new mt,K=null,O=new on;O.viewport=new Ue;let B=new on;B.viewport=new Ue;let it=[O,B],C=new _c,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let xt=L[at];if(xt===void 0)xt=new Fr,L[at]=xt;return xt.getTargetRaySpace()},this.getControllerGrip=function(at){let xt=L[at];if(xt===void 0)xt=new Fr,L[at]=xt;return xt.getGripSpace()},this.getHand=function(at){let xt=L[at];if(xt===void 0)xt=new Fr,L[at]=xt;return xt.getHandSpace()};function j(at){let xt=A.indexOf(at.inputSource);if(xt===-1)return;let Wt=L[xt];if(Wt!==void 0)Wt.update(at.inputSource,at.frame,c||r),Wt.dispatchEvent({type:at.type,data:at.inputSource})}function et(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",et),i.removeEventListener("inputsourceschange",nt);for(let at=0;at<L.length;at++){let xt=A[at];if(xt===null)continue;A[at]=null,L[at].disconnect(xt)}P=null,W=null,S.reset(),t.setRenderTarget(g),f=null,l=null,d=null,i=null,x=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(K),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){if(s=at,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){if(o=at,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(at){if(i=at,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",et),i.addEventListener("inputsourceschange",nt),E.xrCompatible!==!0)await e.makeXRCompatible();if(K=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){let xt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new _i(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil})}else{let xt=null,Wt=null,Ft=null;if(E.depth)Ft=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=E.stencil?1027:1026,Wt=E.stencil?1020:1014;let Et={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};d=new XRWebGLBinding(i,e),l=d.createProjectionLayer(Et),i.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),x=new _i(l.textureWidth,l.textureHeight,{format:1023,type:1009,depthTexture:new ro(l.textureWidth,l.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function nt(at){for(let xt=0;xt<at.removed.length;xt++){let Wt=at.removed[xt],Ft=A.indexOf(Wt);if(Ft>=0)A[Ft]=null,L[Ft].disconnect(Wt)}for(let xt=0;xt<at.added.length;xt++){let Wt=at.added[xt],Ft=A.indexOf(Wt);if(Ft===-1){for(let ee=0;ee<L.length;ee++)if(ee>=A.length){A.push(Wt),Ft=ee;break}else if(A[ee]===null){A[ee]=Wt,Ft=ee;break}if(Ft===-1)break}let Et=L[Ft];if(Et)Et.connect(Wt)}}let ct=new F,H=new F;function Z(at,xt,Wt){ct.setFromMatrixPosition(xt.matrixWorld),H.setFromMatrixPosition(Wt.matrixWorld);let Ft=ct.distanceTo(H),Et=xt.projectionMatrix.elements,ee=Wt.projectionMatrix.elements,xe=Et[14]/(Et[10]-1),ne=Et[14]/(Et[10]+1),ht=(Et[9]+1)/Et[5],Mt=(Et[9]-1)/Et[5],N=(Et[8]-1)/Et[0],Nt=(ee[8]+1)/ee[0],gt=xe*N,Ht=xe*Nt,ft=Ft/(-N+Nt),se=ft*-N;if(xt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(se),at.translateZ(ft),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Et[10]===-1)at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let It=xe+ft,Ot=ne+ft,U=gt-se,T=Ht+(Ft-se),J=ht*ne/Ot*It,ot=Mt*ne/Ot*It;at.projectionMatrix.makePerspective(U,T,J,ot,It,Ot),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function z(at,xt){if(xt===null)at.matrixWorld.copy(at.matrix);else at.matrixWorld.multiplyMatrices(xt.matrixWorld,at.matrix);at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(i===null)return;let{near:xt,far:Wt}=at;if(S.texture!==null){if(S.depthNear>0)xt=S.depthNear;if(S.depthFar>0)Wt=S.depthFar}if(C.near=B.near=O.near=xt,C.far=B.far=O.far=Wt,P!==C.near||W!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,W=C.far;O.layers.mask=at.layers.mask|2,B.layers.mask=at.layers.mask|4,C.layers.mask=O.layers.mask|B.layers.mask;let Ft=at.parent,Et=C.cameras;z(C,Ft);for(let ee=0;ee<Et.length;ee++)z(Et[ee],Ft);if(Et.length===2)Z(C,O,B);else C.projectionMatrix.copy(O.projectionMatrix);vt(at,C,Ft)};function vt(at,xt,Wt){if(Wt===null)at.matrix.copy(xt.matrixWorld);else at.matrix.copy(Wt.matrixWorld),at.matrix.invert(),at.matrix.multiply(xt.matrixWorld);if(at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse),at.isPerspectiveCamera)at.fov=ls*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(l===null&&f===null)return;return a},this.setFoveation=function(at){if(a=at,l!==null)l.fixedFoveation=at;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=at},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(C)};let b=null;function zt(at,xt){if(h=xt.getViewerPose(c||r),v=xt,h!==null){let Wt=h.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let Ft=!1;if(Wt.length!==C.cameras.length)C.cameras.length=0,Ft=!0;for(let ee=0;ee<Wt.length;ee++){let xe=Wt[ee],ne=null;if(f!==null)ne=f.getViewport(xe);else{let Mt=d.getViewSubImage(l,xe);if(ne=Mt.viewport,ee===0)t.setRenderTargetTextures(x,Mt.colorTexture,l.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(x)}let ht=it[ee];if(ht===void 0)ht=new on,ht.layers.enable(ee),ht.viewport=new Ue,it[ee]=ht;if(ht.matrix.fromArray(xe.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(xe.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ne.x,ne.y,ne.width,ne.height),ee===0)C.matrix.copy(ht.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(Ft===!0)C.cameras.push(ht)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let ee=d.getDepthInformation(Wt[0]);if(ee&&ee.isValid&&ee.texture)S.init(t,ee,i.renderState)}}for(let Wt=0;Wt<L.length;Wt++){let Ft=A[Wt],Et=L[Wt];if(Ft!==null&&Et!==void 0)Et.update(Ft,xt,c||r)}if(b)b(at,xt);if(xt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:xt});v=null}let $t=new rc;$t.setAnimationLoop(zt),this.setAnimationLoop=function(at){b=at},this.dispose=function(){}}}var Ii=new Vn,hm=new Re;function um(t,e){function n(g,x){if(g.matrixAutoUpdate===!0)g.updateMatrix();x.value.copy(g.matrix)}function i(g,x){if(x.color.getRGB(g.fogColor.value,nc(t)),x.isFog)g.fogNear.value=x.near,g.fogFar.value=x.far;else if(x.isFogExp2)g.fogDensity.value=x.density}function s(g,x,L,A,I){if(x.isMeshBasicMaterial)r(g,x);else if(x.isMeshLambertMaterial)r(g,x);else if(x.isMeshToonMaterial)r(g,x),l(g,x);else if(x.isMeshPhongMaterial)r(g,x),d(g,x);else if(x.isMeshStandardMaterial){if(r(g,x),f(g,x),x.isMeshPhysicalMaterial)v(g,x,I)}else if(x.isMeshMatcapMaterial)r(g,x),S(g,x);else if(x.isMeshDepthMaterial)r(g,x);else if(x.isMeshDistanceMaterial)r(g,x),E(g,x);else if(x.isMeshNormalMaterial)r(g,x);else if(x.isLineBasicMaterial){if(o(g,x),x.isLineDashedMaterial)a(g,x)}else if(x.isPointsMaterial)c(g,x,L,A);else if(x.isSpriteMaterial)h(g,x);else if(x.isShadowMaterial)g.color.value.copy(x.color),g.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function r(g,x){if(g.opacity.value=x.opacity,x.color)g.diffuse.value.copy(x.color);if(x.emissive)g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)g.map.value=x.map,n(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.bumpMap){if(g.bumpMap.value=x.bumpMap,n(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===1)g.bumpScale.value*=-1}if(x.normalMap){if(g.normalMap.value=x.normalMap,n(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===1)g.normalScale.value.negate()}if(x.displacementMap)g.displacementMap.value=x.displacementMap,n(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias;if(x.emissiveMap)g.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,g.emissiveMapTransform);if(x.specularMap)g.specularMap.value=x.specularMap,n(x.specularMap,g.specularMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest;let L=e.get(x),{envMap:A,envMapRotation:I}=L;if(A){if(g.envMap.value=A,Ii.copy(I),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)Ii.y*=-1,Ii.z*=-1;g.envMapRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Ii)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio}if(x.lightMap)g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,g.lightMapTransform);if(x.aoMap)g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,g.aoMapTransform)}function o(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map)g.map.value=x.map,n(x.map,g.mapTransform)}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,L,A){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*L,g.scale.value=A*0.5,x.map)g.map.value=x.map,n(x.map,g.uvTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function h(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map)g.map.value=x.map,n(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,0.0001)}function l(g,x){if(x.gradientMap)g.gradientMap.value=x.gradientMap}function f(g,x){if(g.metalness.value=x.metalness,x.metalnessMap)g.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=x.roughness,x.roughnessMap)g.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,g.roughnessMapTransform);if(x.envMap)g.envMapIntensity.value=x.envMapIntensity}function v(g,x,L){if(g.ior.value=x.ior,x.sheen>0){if(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)g.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,g.sheenColorMapTransform);if(x.sheenRoughnessMap)g.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)g.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,g.clearcoatMapTransform);if(x.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(g.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)g.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)g.dispersion.value=x.dispersion;if(x.iridescence>0){if(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)g.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,g.iridescenceMapTransform);if(x.iridescenceThicknessMap)g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(x.transmission>0){if(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap)g.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=x.thickness,x.thicknessMap)g.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)g.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap)g.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,g.specularColorMapTransform);if(x.specularIntensityMap)g.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,g.specularIntensityMapTransform)}function S(g,x){if(x.matcap)g.matcap.value=x.matcap}function E(g,x){let L=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dm(t,e,n,i){let s={},r={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(L,A){let I=A.program;i.uniformBlockBinding(L,I)}function h(L,A){let I=s[L.id];if(I===void 0)S(L),I=d(L),s[L.id]=I,L.addEventListener("dispose",g);let K=A.program;i.updateUBOMapping(L,K);let O=e.render.frame;if(r[L.id]!==O)f(L),r[L.id]=O}function d(L){let A=l();L.__bindingPointIndex=A;let I=t.createBuffer(),{__size:K,usage:O}=L;return t.bindBuffer(t.UNIFORM_BUFFER,I),t.bufferData(t.UNIFORM_BUFFER,K,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,A,I),I}function l(){for(let L=0;L<a;L++)if(o.indexOf(L)===-1)return o.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(L){let A=s[L.id],{uniforms:I,__cache:K}=L;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let O=0,B=I.length;O<B;O++){let it=Array.isArray(I[O])?I[O]:[I[O]];for(let C=0,P=it.length;C<P;C++){let W=it[C];if(v(W,O,C,K)===!0){let j=W.__offset,et=Array.isArray(W.value)?W.value:[W.value],nt=0;for(let ct=0;ct<et.length;ct++){let H=et[ct],Z=E(H);if(typeof H==="number"||typeof H==="boolean")W.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,j+nt,W.__data);else if(H.isMatrix3)W.__data[0]=H.elements[0],W.__data[1]=H.elements[1],W.__data[2]=H.elements[2],W.__data[3]=0,W.__data[4]=H.elements[3],W.__data[5]=H.elements[4],W.__data[6]=H.elements[5],W.__data[7]=0,W.__data[8]=H.elements[6],W.__data[9]=H.elements[7],W.__data[10]=H.elements[8],W.__data[11]=0;else H.toArray(W.__data,nt),nt+=Z.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,j,W.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function v(L,A,I,K){let O=L.value,B=A+"_"+I;if(K[B]===void 0){if(typeof O==="number"||typeof O==="boolean")K[B]=O;else K[B]=O.clone();return!0}else{let it=K[B];if(typeof O==="number"||typeof O==="boolean"){if(it!==O)return K[B]=O,!0}else if(it.equals(O)===!1)return it.copy(O),!0}return!1}function S(L){let A=L.uniforms,I=0,K=16;for(let B=0,it=A.length;B<it;B++){let C=Array.isArray(A[B])?A[B]:[A[B]];for(let P=0,W=C.length;P<W;P++){let j=C[P],et=Array.isArray(j.value)?j.value:[j.value];for(let nt=0,ct=et.length;nt<ct;nt++){let H=et[nt],Z=E(H),z=I%K,vt=z%Z.boundary,b=z+vt;if(I+=vt,b!==0&&K-b<Z.storage)I+=K-b;j.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=I,I+=Z.storage}}}let O=I%K;if(O>0)I+=K-O;return L.__size=I,L.__cache={},this}function E(L){let A={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")A.boundary=4,A.storage=4;else if(L.isVector2)A.boundary=8,A.storage=8;else if(L.isVector3||L.isColor)A.boundary=16,A.storage=12;else if(L.isVector4)A.boundary=16,A.storage=16;else if(L.isMatrix3)A.boundary=48,A.storage=48;else if(L.isMatrix4)A.boundary=64,A.storage=64;else if(L.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L);return A}function g(L){let A=L.target;A.removeEventListener("dispose",g);let I=o.indexOf(A.__bindingPointIndex);o.splice(I,1),t.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let L in s)t.deleteBuffer(s[L]);o=[],s={},r={}}return{bind:c,update:h,dispose:x}}class ao{constructor(t={}){let{canvas:e=mh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let v=new Uint32Array(4),S=new Int32Array(4),E=null,g=null,x=[],L=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let A=this,I=!1,K=0,O=0,B=null,it=-1,C=null,P=new Ue,W=new Ue,j=null,et=new _e(0),nt=0,{width:ct,height:H}=e,Z=1,z=null,vt=null,b=new Ue(0,0,ct,H),zt=new Ue(0,0,ct,H),$t=!1,at=new kr,xt=!1,Wt=!1,Ft=new Re,Et=new Re,ee=new F,xe=new Ue,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Mt(){return B===null?Z:1}let N=n;function Nt(R,Y){return e.getContext(R,Y)}try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e)e.setAttribute("data-engine","three.js r170");if(e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),N===null){if(N=Nt("webgl2",R),N===null)if(Nt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let gt,Ht,ft,se,It,Ot,U,T,J,ot,ut,rt,qt,bt,Rt,ae,_t,Pt,Me,Yt,Lt,he,ye,Pe;function V(){if(gt=new Rf(N),gt.init(),he=new am(N,gt),Ht=new Sf(N,gt,t,he),ft=new im(N,gt),Ht.reverseDepthBuffer&&l)ft.buffers.depth.setReversed(!0);se=new If(N),It=new Vp,Ot=new rm(N,gt,ft,It,Ht,he,se),U=new bf(A),T=new Af(A),J=new Oh(N),ye=new vf(N,J),ot=new Cf(N,J,se,ye),ut=new Lf(N,ot,J,se),Me=new Df(N,Ht,Ot),ae=new Ef(It),rt=new Wp(A,U,T,gt,Ht,ye,ae),qt=new um(A,It),bt=new qp,Rt=new jp(gt),Pt=new yf(A,U,T,ft,ut,f,a),_t=new em(A,ut,Ht),Pe=new dm(N,se,Ht,ft),Yt=new Mf(N,gt,se),Lt=new Pf(N,gt,se),se.programs=rt.programs,A.capabilities=Ht,A.extensions=gt,A.properties=It,A.renderLists=bt,A.shadowMap=_t,A.state=ft,A.info=se}V();let pt=new yc(A,N);this.xr=pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=gt.get("WEBGL_lose_context");if(R)R.loseContext()},this.forceContextRestore=function(){let R=gt.get("WEBGL_lose_context");if(R)R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){if(R===void 0)return;Z=R,this.setSize(ct,H,!1)},this.getSize=function(R){return R.set(ct,H)},this.setSize=function(R,Y,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ct=R,H=Y,e.width=Math.floor(R*Z),e.height=Math.floor(Y*Z),tt===!0)e.style.width=R+"px",e.style.height=Y+"px";this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(ct*Z,H*Z).floor()},this.setDrawingBufferSize=function(R,Y,tt){ct=R,H=Y,Z=tt,e.width=Math.floor(R*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(b)},this.setViewport=function(R,Y,tt,Q){if(R.isVector4)b.set(R.x,R.y,R.z,R.w);else b.set(R,Y,tt,Q);ft.viewport(P.copy(b).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(zt)},this.setScissor=function(R,Y,tt,Q){if(R.isVector4)zt.set(R.x,R.y,R.z,R.w);else zt.set(R,Y,tt,Q);ft.scissor(W.copy(zt).multiplyScalar(Z).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(R){ft.setScissorTest($t=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){vt=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(R=!0,Y=!0,tt=!0){let Q=0;if(R){let q=!1;if(B!==null){let yt=B.texture.format;q=yt===1033||yt===1031||yt===1029}if(q){let yt=B.texture.type,St=yt===1009||yt===1014||yt===1012||yt===1020||yt===1017||yt===1018,Bt=Pt.getClearColor(),kt=Pt.getClearAlpha(),{r:oe,g:fe,b:Gt}=Bt;if(St)v[0]=oe,v[1]=fe,v[2]=Gt,v[3]=kt,N.clearBufferuiv(N.COLOR,0,v);else S[0]=oe,S[1]=fe,S[2]=Gt,S[3]=kt,N.clearBufferiv(N.COLOR,0,S)}else Q|=N.COLOR_BUFFER_BIT}if(Y)Q|=N.DEPTH_BUFFER_BIT;if(tt)Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),bt.dispose(),Rt.dispose(),It.dispose(),U.dispose(),T.dispose(),ut.dispose(),ye.dispose(),Pe.dispose(),rt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Un),pt.removeEventListener("sessionend",ta),mn.stop()};function st(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=se.autoReset,Y=_t.enabled,tt=_t.autoUpdate,Q=_t.needsUpdate,q=_t.type;V(),se.autoReset=R,_t.enabled=Y,_t.autoUpdate=tt,_t.needsUpdate=Q,_t.type=q}function Ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){let Y=R.target;Y.removeEventListener("dispose",Tt),Xt(Y)}function Xt(R){Be(R),It.remove(R)}function Be(R){let Y=It.get(R).programs;if(Y!==void 0){if(Y.forEach(function(tt){rt.releaseProgram(tt)}),R.isShaderMaterial)rt.releaseShaderCache(R)}}this.renderBufferDirect=function(R,Y,tt,Q,q,yt){if(Y===null)Y=ne;let St=q.isMesh&&q.matrixWorld.determinant()<0,Bt=er(R,Y,tt,Q,q);ft.setMaterial(Q,St);let kt=tt.index,oe=1;if(Q.wireframe===!0){if(kt=ot.getWireframeAttribute(tt),kt===void 0)return;oe=2}let fe=tt.drawRange,Gt=tt.attributes.position,Se=fe.start*oe,de=(fe.start+fe.count)*oe;if(yt!==null)Se=Math.max(Se,yt.start*oe),de=Math.min(de,(yt.start+yt.count)*oe);if(kt!==null)Se=Math.max(Se,0),de=Math.min(de,kt.count);else if(Gt!==void 0&&Gt!==null)Se=Math.max(Se,0),de=Math.min(de,Gt.count);let Ee=de-Se;if(Ee<0||Ee===1/0)return;ye.setup(q,Q,Bt,tt,kt);let Qe,Te=Yt;if(kt!==null)Qe=J.get(kt),Te=Lt,Te.setIndex(Qe);if(q.isMesh)if(Q.wireframe===!0)ft.setLineWidth(Q.wireframeLinewidth*Mt()),Te.setMode(N.LINES);else Te.setMode(N.TRIANGLES);else if(q.isLine){let Vt=Q.linewidth;if(Vt===void 0)Vt=1;if(ft.setLineWidth(Vt*Mt()),q.isLineSegments)Te.setMode(N.LINES);else if(q.isLineLoop)Te.setMode(N.LINE_LOOP);else Te.setMode(N.LINE_STRIP)}else if(q.isPoints)Te.setMode(N.POINTS);else if(q.isSprite)Te.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Te.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(!gt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Vt,_multiDrawCounts:cn,_multiDrawCount:ie}=q,dn=kt?J.get(kt).bytesPerElement:1,gn=It.get(Q).currentProgram.getUniforms();for(let sn=0;sn<ie;sn++)gn.setValue(N,"_gl_DrawID",sn),Te.render(Vt[sn]/dn,cn[sn])}else Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Te.renderInstances(Se,Ee,q.count);else if(tt.isInstancedBufferGeometry){let Vt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,cn=Math.min(tt.instanceCount,Vt);Te.renderInstances(Se,Ee,cn)}else Te.render(Se,Ee)};function ke(R,Y,tt){if(R.transparent===!0&&R.side===2&&R.forceSinglePass===!1)R.side=1,R.needsUpdate=!0,Hi(R,Y,tt),R.side=0,R.needsUpdate=!0,Hi(R,Y,tt),R.side=2;else Hi(R,Y,tt)}this.compile=function(R,Y,tt=null){if(tt===null)tt=R;if(g=Rt.get(tt),g.init(Y),L.push(g),tt.traverseVisible(function(q){if(q.isLight&&q.layers.test(Y.layers)){if(g.pushLight(q),q.castShadow)g.pushShadow(q)}}),R!==tt)R.traverseVisible(function(q){if(q.isLight&&q.layers.test(Y.layers)){if(g.pushLight(q),q.castShadow)g.pushShadow(q)}});g.setupLights();let Q=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let St=0;St<yt.length;St++){let Bt=yt[St];ke(Bt,tt,q),Q.add(Bt)}else ke(yt,tt,q),Q.add(yt)}),L.pop(),g=null,Q},this.compileAsync=function(R,Y,tt=null){let Q=this.compile(R,Y,tt);return new Promise((q)=>{function yt(){if(Q.forEach(function(St){if(It.get(St).currentProgram.isReady())Q.delete(St)}),Q.size===0){q(R);return}setTimeout(yt,10)}if(gt.get("KHR_parallel_shader_compile")!==null)yt();else setTimeout(yt,10)})};let be=null;function Ln(R){if(be)be(R)}function Un(){mn.stop()}function ta(){mn.start()}let mn=new rc;if(mn.setAnimationLoop(Ln),typeof self<"u")mn.setContext(self);this.setAnimationLoop=function(R){be=R,pt.setAnimationLoop(R),R===null?mn.stop():mn.start()},pt.addEventListener("sessionstart",Un),pt.addEventListener("sessionend",ta),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0)R.updateMatrixWorld();if(Y.parent===null&&Y.matrixWorldAutoUpdate===!0)Y.updateMatrixWorld();if(pt.enabled===!0&&pt.isPresenting===!0){if(pt.cameraAutoUpdate===!0)pt.updateCamera(Y);Y=pt.getCamera()}if(R.isScene===!0)R.onBeforeRender(A,R,Y,B);if(g=Rt.get(R,L.length),g.init(Y),L.push(g),Et.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),at.setFromProjectionMatrix(Et),Wt=this.localClippingEnabled,xt=ae.init(this.clippingPlanes,Wt),E=bt.get(R,x.length),E.init(),x.push(E),pt.enabled===!0&&pt.isPresenting===!0){let yt=A.xr.getDepthSensingMesh();if(yt!==null)$n(yt,Y,-1/0,A.sortObjects)}if($n(R,Y,0,A.sortObjects),E.finish(),A.sortObjects===!0)E.sort(z,vt);if(ht=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ht)Pt.addToRenderList(E,R);if(this.info.render.frame++,xt===!0)ae.beginShadows();let tt=g.state.shadowsArray;if(_t.render(tt,R,Y),xt===!0)ae.endShadows();if(this.info.autoReset===!0)this.info.reset();let Q=E.opaque,q=E.transmissive;if(g.setupLights(),Y.isArrayCamera){let yt=Y.cameras;if(q.length>0)for(let St=0,Bt=yt.length;St<Bt;St++){let kt=yt[St];vi(Q,q,R,kt)}if(ht)Pt.render(R);for(let St=0,Bt=yt.length;St<Bt;St++){let kt=yt[St];xs(E,R,kt,kt.viewport)}}else{if(q.length>0)vi(Q,q,R,Y);if(ht)Pt.render(R);xs(E,R,Y)}if(B!==null)Ot.updateMultisampleRenderTarget(B),Ot.updateRenderTargetMipmap(B);if(R.isScene===!0)R.onAfterRender(A,R,Y);if(ye.resetDefaultState(),it=-1,C=null,L.pop(),L.length>0){if(g=L[L.length-1],xt===!0)ae.setGlobalState(A.clippingPlanes,g.state.camera)}else g=null;if(x.pop(),x.length>0)E=x[x.length-1];else E=null};function $n(R,Y,tt,Q){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD){if(R.autoUpdate===!0)R.update(Y)}else if(R.isLight){if(g.pushLight(R),R.castShadow)g.pushShadow(R)}else if(R.isSprite){if(!R.frustumCulled||at.intersectsSprite(R)){if(Q)xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);let St=ut.update(R),Bt=R.material;if(Bt.visible)E.push(R,St,Bt,tt,xe.z,null)}}else if(R.isMesh||R.isLine||R.isPoints){if(!R.frustumCulled||at.intersectsObject(R)){let St=ut.update(R),Bt=R.material;if(Q){if(R.boundingSphere!==void 0){if(R.boundingSphere===null)R.computeBoundingSphere();xe.copy(R.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();xe.copy(St.boundingSphere.center)}xe.applyMatrix4(R.matrixWorld).applyMatrix4(Et)}if(Array.isArray(Bt)){let kt=St.groups;for(let oe=0,fe=kt.length;oe<fe;oe++){let Gt=kt[oe],Se=Bt[Gt.materialIndex];if(Se&&Se.visible)E.push(R,St,Se,tt,xe.z,Gt)}}else if(Bt.visible)E.push(R,St,Bt,tt,xe.z,null)}}}let yt=R.children;for(let St=0,Bt=yt.length;St<Bt;St++)$n(yt[St],Y,tt,Q)}function xs(R,Y,tt,Q){let{opaque:q,transmissive:yt,transparent:St}=R;if(g.setupLightsView(tt),xt===!0)ae.setGlobalState(A.clippingPlanes,tt);if(Q)ft.viewport(P.copy(Q));if(q.length>0)kn(q,Y,tt);if(yt.length>0)kn(yt,Y,tt);if(St.length>0)kn(St,Y,tt);ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vi(R,Y,tt,Q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[Q.id]===void 0)g.state.transmissionRenderTarget[Q.id]=new _i(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace});let yt=g.state.transmissionRenderTarget[Q.id],St=Q.viewport||P;yt.setSize(St.z,St.w);let Bt=A.getRenderTarget();if(A.setRenderTarget(yt),A.getClearColor(et),nt=A.getClearAlpha(),nt<1)A.setClearColor(16777215,0.5);if(A.clear(),ht)Pt.render(tt);let kt=A.toneMapping;A.toneMapping=0;let oe=Q.viewport;if(Q.viewport!==void 0)Q.viewport=void 0;if(g.setupLightsView(Q),xt===!0)ae.setGlobalState(A.clippingPlanes,Q);if(kn(R,tt,Q),Ot.updateMultisampleRenderTarget(yt),Ot.updateRenderTargetMipmap(yt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Gt=0,Se=Y.length;Gt<Se;Gt++){let de=Y[Gt],{object:Ee,geometry:Qe,material:Te,group:Vt}=de;if(Te.side===2&&Ee.layers.test(Q.layers)){let cn=Te.side;Te.side=1,Te.needsUpdate=!0,Qs(Ee,tt,Q,Qe,Te,Vt),Te.side=cn,Te.needsUpdate=!0,fe=!0}}if(fe===!0)Ot.updateMultisampleRenderTarget(yt),Ot.updateRenderTargetMipmap(yt)}if(A.setRenderTarget(Bt),A.setClearColor(et,nt),oe!==void 0)Q.viewport=oe;A.toneMapping=kt}function kn(R,Y,tt){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,yt=R.length;q<yt;q++){let St=R[q],{object:Bt,geometry:kt}=St,oe=Q===null?St.material:Q,fe=St.group;if(Bt.layers.test(tt.layers))Qs(Bt,Y,tt,kt,oe,fe)}}function Qs(R,Y,tt,Q,q,yt){if(R.onBeforeRender(A,Y,tt,Q,q,yt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(A,Y,tt,Q,R,yt),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1)q.side=1,q.needsUpdate=!0,A.renderBufferDirect(tt,Y,Q,q,R,yt),q.side=0,q.needsUpdate=!0,A.renderBufferDirect(tt,Y,Q,q,R,yt),q.side=2;else A.renderBufferDirect(tt,Y,Q,q,R,yt);R.onAfterRender(A,Y,tt,Q,q,yt)}function Hi(R,Y,tt){if(Y.isScene!==!0)Y=ne;let Q=It.get(R),q=g.state.lights,yt=g.state.shadowsArray,St=q.state.version,Bt=rt.getParameters(R,q.state,yt,Y,tt),kt=rt.getProgramCacheKey(Bt),oe=Q.programs;if(Q.environment=R.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(R.isMeshStandardMaterial?T:U).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,oe===void 0)R.addEventListener("dispose",Tt),oe=new Map,Q.programs=oe;let fe=oe.get(kt);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===St)return ys(R,Bt),fe}else Bt.uniforms=rt.getUniforms(R),R.onBeforeCompile(Bt,A),fe=rt.acquireProgram(Bt,kt),oe.set(kt,fe),Q.uniforms=Bt.uniforms;let Gt=Q.uniforms;if(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)Gt.clippingPlanes=ae.uniform;if(ys(R,Bt),Q.needsLights=Ms(R),Q.lightsStateVersion=St,Q.needsLights)Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix;return Q.currentProgram=fe,Q.uniformsList=null,fe}function tr(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Fs.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function ys(R,Y){let tt=It.get(R);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.batchingColor=Y.batchingColor,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.instancingMorph=Y.instancingMorph,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function er(R,Y,tt,Q,q){if(Y.isScene!==!0)Y=ne;Ot.resetTextureUnits();let yt=Y.fog,St=Q.isMeshStandardMaterial?Y.environment:null,Bt=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:"srgb-linear",kt=(Q.isMeshStandardMaterial?T:U).get(Q.envMap||St),oe=Q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,fe=!!tt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!tt.morphAttributes.position,Se=!!tt.morphAttributes.normal,de=!!tt.morphAttributes.color,Ee=0;if(Q.toneMapped){if(B===null||B.isXRRenderTarget===!0)Ee=A.toneMapping}let Qe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Te=Qe!==void 0?Qe.length:0,Vt=It.get(Q),cn=g.state.lights;if(xt===!0){if(Wt===!0||R!==C){let Ie=R===C&&Q.id===it;ae.setState(Q,R,Ie)}}let ie=!1;if(Q.version===Vt.__version){if(Vt.needsLights&&Vt.lightsStateVersion!==cn.state.version)ie=!0;else if(Vt.outputColorSpace!==Bt)ie=!0;else if(q.isBatchedMesh&&Vt.batching===!1)ie=!0;else if(!q.isBatchedMesh&&Vt.batching===!0)ie=!0;else if(q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null)ie=!0;else if(q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null)ie=!0;else if(q.isInstancedMesh&&Vt.instancing===!1)ie=!0;else if(!q.isInstancedMesh&&Vt.instancing===!0)ie=!0;else if(q.isSkinnedMesh&&Vt.skinning===!1)ie=!0;else if(!q.isSkinnedMesh&&Vt.skinning===!0)ie=!0;else if(q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null)ie=!0;else if(q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null)ie=!0;else if(q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null)ie=!0;else if(q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null)ie=!0;else if(Vt.envMap!==kt)ie=!0;else if(Q.fog===!0&&Vt.fog!==yt)ie=!0;else if(Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ae.numPlanes||Vt.numIntersection!==ae.numIntersection))ie=!0;else if(Vt.vertexAlphas!==oe)ie=!0;else if(Vt.vertexTangents!==fe)ie=!0;else if(Vt.morphTargets!==Gt)ie=!0;else if(Vt.morphNormals!==Se)ie=!0;else if(Vt.morphColors!==de)ie=!0;else if(Vt.toneMapping!==Ee)ie=!0;else if(Vt.morphTargetsCount!==Te)ie=!0}else ie=!0,Vt.__version=Q.version;let dn=Vt.currentProgram;if(ie===!0)dn=Hi(Q,Y,q);let gn=!1,sn=!1,fn=!1,Ae=dn.getUniforms(),_n=Vt.uniforms;if(ft.useProgram(dn.program))gn=!0,sn=!0,fn=!0;if(Q.id!==it)it=Q.id,sn=!0;if(gn||C!==R){if(ft.buffers.depth.getReversed())Ft.copy(R.projectionMatrix),_h(Ft),xh(Ft),Ae.setValue(N,"projectionMatrix",Ft);else Ae.setValue(N,"projectionMatrix",R.projectionMatrix);Ae.setValue(N,"viewMatrix",R.matrixWorldInverse);let bn=Ae.map.cameraPosition;if(bn!==void 0)bn.setValue(N,ee.setFromMatrixPosition(R.matrixWorld));if(Ht.logarithmicDepthBuffer)Ae.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2));if(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)Ae.setValue(N,"isOrthographic",R.isOrthographicCamera===!0);if(C!==R)C=R,sn=!0,fn=!0}if(q.isSkinnedMesh){Ae.setOptional(N,q,"bindMatrix"),Ae.setOptional(N,q,"bindMatrixInverse");let Ie=q.skeleton;if(Ie){if(Ie.boneTexture===null)Ie.computeBoneTexture();Ae.setValue(N,"boneTexture",Ie.boneTexture,Ot)}}if(q.isBatchedMesh){if(Ae.setOptional(N,q,"batchingTexture"),Ae.setValue(N,"batchingTexture",q._matricesTexture,Ot),Ae.setOptional(N,q,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",q._indirectTexture,Ot),Ae.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null)Ae.setValue(N,"batchingColorTexture",q._colorsTexture,Ot)}let Kn=tt.morphAttributes;if(Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)Me.update(q,tt,dn);if(sn||Vt.receiveShadow!==q.receiveShadow)Vt.receiveShadow=q.receiveShadow,Ae.setValue(N,"receiveShadow",q.receiveShadow);if(Q.isMeshGouraudMaterial&&Q.envMap!==null)_n.envMap.value=kt,_n.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1;if(Q.isMeshStandardMaterial&&Q.envMap===null&&Y.environment!==null)_n.envMapIntensity.value=Y.environmentIntensity;if(sn){if(Ae.setValue(N,"toneMappingExposure",A.toneMappingExposure),Vt.needsLights)vs(_n,fn);if(yt&&Q.fog===!0)qt.refreshFogUniforms(_n,yt);qt.refreshMaterialUniforms(_n,Q,Z,H,g.state.transmissionRenderTarget[R.id]),Fs.upload(N,tr(Vt),_n,Ot)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0)Fs.upload(N,tr(Vt),_n,Ot),Q.uniformsNeedUpdate=!1;if(Q.isSpriteMaterial)Ae.setValue(N,"center",q.center);if(Ae.setValue(N,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(N,"normalMatrix",q.normalMatrix),Ae.setValue(N,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Ie=Q.uniformsGroups;for(let bn=0,xn=Ie.length;bn<xn;bn++){let $e=Ie[bn];Pe.update($e,dn),Pe.bind($e,dn)}}return dn}function vs(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Ms(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}if(this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,Y,tt){It.get(R.texture).__webglTexture=Y,It.get(R.depthTexture).__webglTexture=tt;let Q=It.get(R);if(Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=tt===void 0,!Q.__autoAllocateDepthBuffer){if(gt.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(R,Y){let tt=It.get(R);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,tt=0){B=R,K=Y,O=tt;let Q=!0,q=null,yt=!1,St=!1;if(R){let kt=It.get(R);if(kt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(kt.__webglFramebuffer===void 0)Ot.setupRenderTarget(R);else if(kt.__hasExternalTextures)Ot.rebindTextures(R,It.get(R.texture).__webglTexture,It.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Gt=R.depthTexture;if(kt.__boundDepthTexture!==Gt){if(Gt!==null&&It.has(Gt)&&(R.width!==Gt.image.width||R.height!==Gt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(R)}}let oe=R.texture;if(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)St=!0;let fe=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget){if(Array.isArray(fe[Y]))q=fe[Y][tt];else q=fe[Y];yt=!0}else if(R.samples>0&&Ot.useMultisampledRTT(R)===!1)q=It.get(R).__webglMultisampledFramebuffer;else if(Array.isArray(fe))q=fe[tt];else q=fe;P.copy(R.viewport),W.copy(R.scissor),j=R.scissorTest}else P.copy(b).multiplyScalar(Z).floor(),W.copy(zt).multiplyScalar(Z).floor(),j=$t;if(ft.bindFramebuffer(N.FRAMEBUFFER,q)&&Q)ft.drawBuffers(R,q);if(ft.viewport(P),ft.scissor(W),ft.setScissorTest(j),yt){let kt=It.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,tt)}else if(St){let kt=It.get(R.texture),oe=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,tt||0,oe)}it=-1},this.readRenderTargetPixels=function(R,Y,tt,Q,q,yt,St){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0)Bt=Bt[St];if(Bt){ft.bindFramebuffer(N.FRAMEBUFFER,Bt);try{let kt=R.texture,{format:oe,type:fe}=kt;if(!Ht.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Y>=0&&Y<=R.width-Q&&(tt>=0&&tt<=R.height-q))N.readPixels(Y,tt,Q,q,he.convert(oe),he.convert(fe),yt)}finally{let kt=B!==null?It.get(B).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,tt,Q,q,yt,St){if(!(R&&R.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0)Bt=Bt[St];if(Bt){let kt=R.texture,{format:oe,type:fe}=kt;if(!Ht.textureFormatReadable(oe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(fe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-Q&&(tt>=0&&tt<=R.height-q)){ft.bindFramebuffer(N.FRAMEBUFFER,Bt);let Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(Y,tt,Q,q,he.convert(oe),he.convert(fe),0);let Se=B!==null?It.get(B).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Se);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gh(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.deleteBuffer(Gt),N.deleteSync(de),yt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,tt=0){if(R.isTexture!==!0)Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1];let Q=Math.pow(2,-tt),q=Math.floor(R.image.width*Q),yt=Math.floor(R.image.height*Q),St=Y!==null?Y.x:0,Bt=Y!==null?Y.y:0;Ot.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,tt,0,0,St,Bt,q,yt),ft.unbindTexture()},this.copyTextureToTexture=function(R,Y,tt=null,Q=null,q=0){if(R.isTexture!==!0)Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],Y=arguments[2],q=arguments[3]||0,tt=null;let yt,St,Bt,kt,oe,fe,Gt,Se,de,Ee=R.isCompressedTexture?R.mipmaps[q]:R.image;if(tt!==null)yt=tt.max.x-tt.min.x,St=tt.max.y-tt.min.y,Bt=tt.isBox3?tt.max.z-tt.min.z:1,kt=tt.min.x,oe=tt.min.y,fe=tt.isBox3?tt.min.z:0;else yt=Ee.width,St=Ee.height,Bt=Ee.depth||1,kt=0,oe=0,fe=0;if(Q!==null)Gt=Q.x,Se=Q.y,de=Q.z;else Gt=0,Se=0,de=0;let Qe=he.convert(Y.format),Te=he.convert(Y.type),Vt;if(Y.isData3DTexture)Ot.setTexture3D(Y,0),Vt=N.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)Ot.setTexture2DArray(Y,0),Vt=N.TEXTURE_2D_ARRAY;else Ot.setTexture2D(Y,0),Vt=N.TEXTURE_2D;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let cn=N.getParameter(N.UNPACK_ROW_LENGTH),ie=N.getParameter(N.UNPACK_IMAGE_HEIGHT),dn=N.getParameter(N.UNPACK_SKIP_PIXELS),gn=N.getParameter(N.UNPACK_SKIP_ROWS),sn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,fe);let fn=R.isDataArrayTexture||R.isData3DTexture,Ae=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let _n=It.get(R),Kn=It.get(Y),Ie=It.get(_n.__renderTarget),bn=It.get(Kn.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Ie.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let xn=0;xn<Bt;xn++){if(fn)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(R).__webglTexture,q,fe+xn);if(R.isDepthTexture){if(Ae)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(Y).__webglTexture,q,de+xn);N.blitFramebuffer(kt,oe,yt,St,Gt,Se,yt,St,N.DEPTH_BUFFER_BIT,N.NEAREST)}else if(Ae)N.copyTexSubImage3D(Vt,q,Gt,Se,de+xn,kt,oe,yt,St);else N.copyTexSubImage2D(Vt,q,Gt,Se,de+xn,kt,oe,yt,St)}ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Ae)if(R.isDataTexture||R.isData3DTexture)N.texSubImage3D(Vt,q,Gt,Se,de,yt,St,Bt,Qe,Te,Ee.data);else if(Y.isCompressedArrayTexture)N.compressedTexSubImage3D(Vt,q,Gt,Se,de,yt,St,Bt,Qe,Ee.data);else N.texSubImage3D(Vt,q,Gt,Se,de,yt,St,Bt,Qe,Te,Ee);else if(R.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,q,Gt,Se,yt,St,Qe,Te,Ee.data);else if(R.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,q,Gt,Se,Ee.width,Ee.height,Qe,Ee.data);else N.texSubImage2D(N.TEXTURE_2D,q,Gt,Se,yt,St,Qe,Te,Ee);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie),N.pixelStorei(N.UNPACK_SKIP_PIXELS,dn),N.pixelStorei(N.UNPACK_SKIP_ROWS,gn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,sn),q===0&&Y.generateMipmaps)N.generateMipmap(Vt);ft.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,tt=null,Q=null,q=0){if(R.isTexture!==!0)Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],Y=arguments[3],q=arguments[4]||0;return Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,tt,Q,q)},this.initRenderTarget=function(R){if(It.get(R).__webglFramebuffer===void 0)Ot.setupRenderTarget(R)},this.initTexture=function(R){if(R.isCubeTexture)Ot.setTextureCube(R,0);else if(R.isData3DTexture)Ot.setTexture3D(R,0);else if(R.isDataArrayTexture||R.isCompressedArrayTexture)Ot.setTexture2DArray(R,0);else Ot.setTexture2D(R,0);ft.unbindTexture()},this.resetState=function(){K=0,O=0,B=null,ft.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}class Wr{constructor(t,e=1,n=1000){this.isFog=!0,this.name="",this.color=new _e(t),this.near=e,this.far=n}clone(){return new Wr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xs extends Xe{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){if(super.copy(t,e),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)e.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)e.object.backgroundIntensity=this.backgroundIntensity;if(e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)e.object.environmentIntensity=this.environmentIntensity;return e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vc extends ln{constructor(t=null,e=1,n=1,i,s,r,o,a,c=1003,h=1003,d,l){super(null,r,o,a,c,h,i,s,d,l);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wa extends Rn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ns=new Re,Dl=new Re,wr=[],Ll=new In,fm=new Re,Cs=new jt,Ps=new Fi;class qs extends jt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Wa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fm)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new In;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ll.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Ll)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Fi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ps.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ps)}copy(t,e){if(super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ns),Dl.multiplyMatrices(n,ns),Cs.matrixWorld=Dl,Cs.raycast(t,wr);for(let r=0,o=wr.length;r<o;r++){let a=wr[r];a.instanceId=s,a.object=this,e.push(a)}wr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new vc(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;s[a]=o,s.set(n,a+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class ds extends yi{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Br=new F,zr=new F,Ul=new Re,Is=new hs,Ar=new Fi,Na=new F,Nl=new F;class Vr extends Xe{constructor(t=new je,e=new ds){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Br.fromBufferAttribute(e,i-1),zr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Br.distanceTo(zr);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=s,t.ray.intersectsSphere(Ar)===!1)return;Ul.copy(i).invert(),Is.copy(t.ray).applyMatrix4(Ul);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,h=n.index,l=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let S=f,E=v-1;S<E;S+=c){let g=h.getX(S),x=h.getX(S+1),L=Rr(this,t,Is,a,g,x);if(L)e.push(L)}if(this.isLineLoop){let S=h.getX(v-1),E=h.getX(f),g=Rr(this,t,Is,a,S,E);if(g)e.push(g)}}else{let f=Math.max(0,r.start),v=Math.min(l.count,r.start+r.count);for(let S=f,E=v-1;S<E;S+=c){let g=Rr(this,t,Is,a,S,S+1);if(g)e.push(g)}if(this.isLineLoop){let S=Rr(this,t,Is,a,v-1,f);if(S)e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rr(t,e,n,i,s,r){let o=t.geometry.attributes.position;if(Br.fromBufferAttribute(o,s),zr.fromBufferAttribute(o,r),n.distanceSqToSegment(Br,zr,Na,Nl)>i)return;Na.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(Na);if(c<e.near||c>e.far)return;return{distance:c,point:Nl.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var Fl=new F,Ol=new F;class oo extends Vr{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Fl.fromBufferAttribute(e,i),Ol.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fl.distanceTo(Ol);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lo extends ln{constructor(t,e,n,i,s,r,o,a,c){super(t,e,n,i,s,r,o,a,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,c;while(o<=a)if(i=Math.floor(o+(a-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let h=n[i],l=n[i+1]-h,f=(r-h)/l;return(i+f)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new mt:new F);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,i=[],s=[],r=[],o=new F,a=new Re;for(let f=0;f<=t;f++){let v=f/t;i[f]=this.getTangentAt(v,new F)}s[0]=new F,r[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),l=Math.abs(i[0].z);if(h<=c)c=h,n.set(1,0,0);if(d<=c)c=d,n.set(0,1,0);if(l<=c)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(qe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(a.makeRotationAxis(o,v))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(qe(s[0].dot(s[t]),-1,1));if(f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)f=-f;for(let v=1;v<=t;v++)s[v].applyMatrix4(a.makeRotationAxis(i[v],f*v)),r[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xr extends Hn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new mt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),l=a-this.aX,f=c-this.aY;a=l*h-f*d+this.aX,c=l*d+f*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mc extends Xr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function co(){let t=0,e=0,n=0,i=0;function s(r,o,a,c){t=r,e=a,n=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,l){let f=(o-r)/h-(a-r)/(h+d)+(a-o)/d,v=(a-o)/d-(c-o)/(d+l)+(c-a)/l;f*=d,v*=d,s(o,a,f,v)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Cr=new F,Fa=new co,Oa=new co,Ba=new co;class Sc extends Hn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let c,h;if(this.closed||o>0)c=i[(o-1)%s];else Cr.subVectors(i[0],i[1]).add(i[0]),c=Cr;let d=i[o%s],l=i[(o+1)%s];if(this.closed||o+2<s)h=i[(o+2)%s];else Cr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Cr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,v=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(l),f),E=Math.pow(l.distanceToSquared(h),f);if(S<0.0001)S=1;if(v<0.0001)v=S;if(E<0.0001)E=S;Fa.initNonuniformCatmullRom(c.x,d.x,l.x,h.x,v,S,E),Oa.initNonuniformCatmullRom(c.y,d.y,l.y,h.y,v,S,E),Ba.initNonuniformCatmullRom(c.z,d.z,l.z,h.z,v,S,E)}else if(this.curveType==="catmullrom")Fa.initCatmullRom(c.x,d.x,l.x,h.x,this.tension),Oa.initCatmullRom(c.y,d.y,l.y,h.y,this.tension),Ba.initCatmullRom(c.z,d.z,l.z,h.z,this.tension);return n.set(Fa.calc(a),Oa.calc(a),Ba.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bl(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,c=t*a;return(2*n-2*i+r+o)*c+(-3*n+3*i-2*r-o)*a+r*t+n}function pm(t,e){let n=1-t;return n*n*e}function mm(t,e){return 2*(1-t)*t*e}function gm(t,e){return t*t*e}function Os(t,e,n,i){return pm(t,e)+mm(t,n)+gm(t,i)}function _m(t,e){let n=1-t;return n*n*n*e}function xm(t,e){let n=1-t;return 3*n*n*t*e}function ym(t,e){return 3*(1-t)*t*t*e}function vm(t,e){return t*t*t*e}function Bs(t,e,n,i,s){return _m(t,e)+xm(t,n)+ym(t,i)+vm(t,s)}class ho extends Hn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Bs(t,i.x,s.x,r.x,o.x),Bs(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ec extends Hn{constructor(t=new F,e=new F,n=new F,i=new F){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Bs(t,i.x,s.x,r.x,o.x),Bs(t,i.y,s.y,r.y,o.y),Bs(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uo extends Hn{constructor(t=new mt,e=new mt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bc extends Hn{constructor(t=new F,e=new F){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fo extends Hn{constructor(t=new mt,e=new mt,n=new mt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Os(t,i.x,s.x,r.x),Os(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tc extends Hn{constructor(t=new F,e=new F,n=new F){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Os(t,i.x,s.x,r.x),Os(t,i.y,s.y,r.y),Os(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class po extends Hn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Bl(o,a.x,c.x,h.x,d.x),Bl(o,a.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var Va=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Sc,CubicBezierCurve:ho,CubicBezierCurve3:Ec,EllipseCurve:Xr,LineCurve:uo,LineCurve3:bc,QuadraticBezierCurve:fo,QuadraticBezierCurve3:Tc,SplineCurve:po});class wc extends Hn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),c=a===0?0:1-r/a;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let c=0;c<a.length;c++){let h=a[c];if(n&&n.equals(h))continue;e.push(h),n=h}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Va[i.type]().fromJSON(i))}return this}}class Xa extends wc{constructor(t){super();if(this.type="Path",this.currentPoint=new mt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new fo(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new ho(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let c=new Xr(t,e,n,i,s,r,o,a);if(this.curves.length>0){let d=c.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ys extends je{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],o=[],a=[],c=new F,h=new mt;r.push(0,0,0),o.push(0,0,1),a.push(0.5,0.5);for(let d=0,l=3;d<=e;d++,l+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[l]/t+1)/2,h.y=(r[l+1]/t+1)/2,a.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bi extends je{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],l=[],f=[],v=0,S=[],E=n/2,g=0;if(x(),r===!1){if(t>0)L(!0);if(e>0)L(!1)}this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(f,2));function x(){let A=new F,I=new F,K=0,O=(e-t)/n;for(let B=0;B<=s;B++){let it=[],C=B/s,P=C*(e-t)+t;for(let W=0;W<=i;W++){let j=W/i,et=j*a+o,nt=Math.sin(et),ct=Math.cos(et);I.x=P*nt,I.y=-C*n+E,I.z=P*ct,d.push(I.x,I.y,I.z),A.set(nt,O,ct).normalize(),l.push(A.x,A.y,A.z),f.push(j,1-C),it.push(v++)}S.push(it)}for(let B=0;B<i;B++)for(let it=0;it<s;it++){let C=S[it][B],P=S[it+1][B],W=S[it+1][B+1],j=S[it][B+1];if(t>0||it!==0)h.push(C,P,j),K+=3;if(e>0||it!==s-1)h.push(P,W,j),K+=3}c.addGroup(g,K,0),g+=K}function L(A){let I=v,K=new mt,O=new F,B=0,it=A===!0?t:e,C=A===!0?1:-1;for(let W=1;W<=i;W++)d.push(0,E*C,0),l.push(0,C,0),f.push(0.5,0.5),v++;let P=v;for(let W=0;W<=i;W++){let et=W/i*a+o,nt=Math.cos(et),ct=Math.sin(et);O.x=it*ct,O.y=E*C,O.z=it*nt,d.push(O.x,O.y,O.z),l.push(0,C,0),K.x=nt*0.5+0.5,K.y=ct*0.5*C+0.5,f.push(K.x,K.y),v++}for(let W=0;W<i;W++){let j=I+W,et=P+W;if(A===!0)h.push(et,et+1,j);else h.push(et+1,et,j);B+=3}c.addGroup(g,B,A===!0?1:2),g+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends Bi{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new qr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}var Pr=new F,Ir=new F,za=new F,Dr=new An;class mo extends je{constructor(t=null,e=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(as*e),r=t.getIndex(),o=t.getAttribute("position"),a=r?r.count:o.count,c=[0,0,0],h=["a","b","c"],d=[,,,],l={},f=[];for(let v=0;v<a;v+=3){if(r)c[0]=r.getX(v),c[1]=r.getX(v+1),c[2]=r.getX(v+2);else c[0]=v,c[1]=v+1,c[2]=v+2;let{a:S,b:E,c:g}=Dr;if(S.fromBufferAttribute(o,c[0]),E.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Dr.getNormal(za),d[0]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,d[1]=`${Math.round(E.x*i)},${Math.round(E.y*i)},${Math.round(E.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[0]===d[1]||d[1]===d[2]||d[2]===d[0])continue;for(let x=0;x<3;x++){let L=(x+1)%3,A=d[x],I=d[L],K=Dr[h[x]],O=Dr[h[L]],B=`${A}_${I}`,it=`${I}_${A}`;if(it in l&&l[it]){if(za.dot(l[it].normal)<=s)f.push(K.x,K.y,K.z),f.push(O.x,O.y,O.z);l[it]=null}else if(!(B in l))l[B]={index0:c[x],index1:c[L],normal:za.clone()}}}for(let v in l)if(l[v]){let{index0:S,index1:E}=l[v];Pr.fromBufferAttribute(o,S),Ir.fromBufferAttribute(o,E),f.push(Pr.x,Pr.y,Pr.z),f.push(Ir.x,Ir.y,Ir.z)}this.setAttribute("position",new Ce(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Zs extends Xa{constructor(t){super(t);this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Xa().fromJSON(i))}return this}}var Mm={triangulate:function(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Ac(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,d,l,f,v;if(i)r=wm(t,e,r,n);if(t.length>80*n){a=h=t[0],c=d=t[1];for(let S=n;S<s;S+=n){if(l=t[S],f=t[S+1],l<a)a=l;if(f<c)c=f;if(l>h)h=l;if(f>d)d=f}v=Math.max(h-a,d-c),v=v!==0?32767/v:0}return Hs(r,o,n,a,c,v,0),o}};function Ac(t,e,n,i,s){let r,o;if(s===Om(t,e,n,i)>0)for(r=e;r<n;r+=i)o=zl(r,t[r],t[r+1],o);else for(r=n-i;r>=e;r-=i)o=zl(r,t[r],t[r+1],o);if(o&&Yr(o,o.next))Gs(o),o=o.next;return o}function Ui(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Yr(n,n.next)||We(n.prev,n,n.next)===0)){if(Gs(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Hs(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Im(t,i,s,r);let a=t,c,h;while(t.prev!==t.next){if(c=t.prev,h=t.next,r?Em(t,i,s,r):Sm(t)){e.push(c.i/n|0),e.push(t.i/n|0),e.push(h.i/n|0),Gs(t),t=h.next,a=h.next;continue}if(t=h,t===a){if(!o)Hs(Ui(t),e,n,i,s,r,1);else if(o===1)t=bm(Ui(t),e,n),Hs(t,e,n,i,s,r,2);else if(o===2)Tm(t,e,n,i,s,r);break}}}function Sm(t){let e=t.prev,n=t,i=t.next;if(We(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,c=n.y,h=i.y,d=s<r?s<o?s:o:r<o?r:o,l=a<c?a<h?a:h:c<h?c:h,f=s>r?s>o?s:o:r>o?r:o,v=a>c?a>h?a:h:c>h?c:h,S=i.next;while(S!==e){if(S.x>=d&&S.x<=f&&S.y>=l&&S.y<=v&&rs(s,a,r,c,o,h,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Em(t,e,n,i){let s=t.prev,r=t,o=t.next;if(We(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,d=s.y,l=r.y,f=o.y,v=a<c?a<h?a:h:c<h?c:h,S=d<l?d<f?d:f:l<f?l:f,E=a>c?a>h?a:h:c>h?c:h,g=d>l?d>f?d:f:l>f?l:f,x=qa(v,S,e,n,i),L=qa(E,g,e,n,i),{prevZ:A,nextZ:I}=t;while(A&&A.z>=x&&I&&I.z<=L){if(A.x>=v&&A.x<=E&&A.y>=S&&A.y<=g&&A!==s&&A!==o&&rs(a,d,c,l,h,f,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;if(A=A.prevZ,I.x>=v&&I.x<=E&&I.y>=S&&I.y<=g&&I!==s&&I!==o&&rs(a,d,c,l,h,f,I.x,I.y)&&We(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(A&&A.z>=x){if(A.x>=v&&A.x<=E&&A.y>=S&&A.y<=g&&A!==s&&A!==o&&rs(a,d,c,l,h,f,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;A=A.prevZ}while(I&&I.z<=L){if(I.x>=v&&I.x<=E&&I.y>=S&&I.y<=g&&I!==s&&I!==o&&rs(a,d,c,l,h,f,I.x,I.y)&&We(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function bm(t,e,n){let i=t;do{let s=i.prev,r=i.next.next;if(!Yr(s,r)&&Rc(s,i,i.next,r)&&ks(s,r)&&ks(r,s))e.push(s.i/n|0),e.push(i.i/n|0),e.push(r.i/n|0),Gs(i),Gs(i.next),i=t=r;i=i.next}while(i!==t);return Ui(i)}function Tm(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Um(o,a)){let c=Cc(o,a);o=Ui(o,o.next),c=Ui(c,c.next),Hs(o,e,n,i,s,r,0),Hs(c,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function wm(t,e,n,i){let s=[],r,o,a,c,h;for(r=0,o=e.length;r<o;r++){if(a=e[r]*i,c=r<o-1?e[r+1]*i:t.length,h=Ac(t,a,c,i,!1),h===h.next)h.steiner=!0;s.push(Lm(h))}s.sort(Am);for(r=0;r<s.length;r++)n=Rm(s[r],n);return n}function Am(t,e){return t.x-e.x}function Rm(t,e){let n=Cm(t,e);if(!n)return e;let i=Cc(n,t);return Ui(i,i.next),Ui(n,n.next)}function Cm(t,e){let n=e,i=-1/0,s,{x:r,y:o}=t;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let f=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=r&&f>i){if(i=f,s=n.x<n.next.x?n:n.next,f===r)return s}}n=n.next}while(n!==e);if(!s)return null;let a=s,c=s.x,h=s.y,d=1/0,l;n=s;do{if(r>=n.x&&n.x>=c&&r!==n.x&&rs(o<h?r:i,o,c,h,o<h?i:r,o,n.x,n.y)){if(l=Math.abs(o-n.y)/(r-n.x),ks(n,t)&&(l<d||l===d&&(n.x>s.x||n.x===s.x&&Pm(s,n))))s=n,d=l}n=n.next}while(n!==a);return s}function Pm(t,e){return We(t.prev,t,e.prev)<0&&We(e.next,t,t.next)<0}function Im(t,e,n,i){let s=t;do{if(s.z===0)s.z=qa(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Dm(s)}function Dm(t){let e,n,i,s,r,o,a,c,h=1;do{n=t,t=null,r=null,o=0;while(n){o++,i=n,a=0;for(e=0;e<h;e++)if(a++,i=i.nextZ,!i)break;c=h;while(a>0||c>0&&i){if(a!==0&&(c===0||!i||n.z<=i.z))s=n,n=n.nextZ,a--;else s=i,i=i.nextZ,c--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}n=i}r.nextZ=null,h*=2}while(o>1);return t}function qa(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Lm(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function rs(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Um(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Nm(t,e)&&(ks(t,e)&&ks(e,t)&&Fm(t,e)&&(We(t.prev,t,e.prev)||We(t,e.prev,e))||Yr(t,e)&&We(t.prev,t,t.next)>0&&We(e.prev,e,e.next)>0)}function We(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Yr(t,e){return t.x===e.x&&t.y===e.y}function Rc(t,e,n,i){let s=Ur(We(t,e,n)),r=Ur(We(t,e,i)),o=Ur(We(n,i,t)),a=Ur(We(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&Lr(t,n,e))return!0;if(r===0&&Lr(t,i,e))return!0;if(o===0&&Lr(n,t,i))return!0;if(a===0&&Lr(n,e,i))return!0;return!1}function Lr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ur(t){return t>0?1:t<0?-1:0}function Nm(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Rc(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ks(t,e){return We(t.prev,t,t.next)<0?We(t,e,t.next)>=0&&We(t,t.prev,e)>=0:We(t,e,t.prev)<0||We(t,t.next,e)<0}function Fm(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Cc(t,e){let n=new Ya(t.i,t.x,t.y),i=new Ya(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function zl(t,e,n,i){let s=new Ya(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Gs(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ya(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Om(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class gi{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return gi.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Hl(t),kl(n,t);let r=t.length;e.forEach(Hl);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,kl(n,e[a]);let o=Mm.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Hl(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function kl(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Zr extends je{constructor(t=new Zs([new mt(0.5,0.5),new mt(-0.5,0.5),new mt(-0.5,-0.5),new mt(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o];r(c)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals();function r(o){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:0.2,v=e.bevelSize!==void 0?e.bevelSize:f-0.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,E=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Bm,L,A=!1,I,K,O,B;if(g)L=g.getSpacedPoints(h),A=!0,l=!1,I=g.computeFrenetFrames(h,!1),K=new F,O=new F,B=new F;if(!l)E=0,f=0,v=0,S=0;let it=o.extractPoints(c),{shape:C,holes:P}=it;if(!gi.isClockWise(C)){C=C.reverse();for(let ht=0,Mt=P.length;ht<Mt;ht++){let N=P[ht];if(gi.isClockWise(N))P[ht]=N.reverse()}}let j=gi.triangulateShape(C,P),et=C;for(let ht=0,Mt=P.length;ht<Mt;ht++){let N=P[ht];C=C.concat(N)}function nt(ht,Mt,N){if(!Mt)console.error("THREE.ExtrudeGeometry: vec does not exist");return ht.clone().addScaledVector(Mt,N)}let ct=C.length,H=j.length;function Z(ht,Mt,N){let Nt,gt,Ht,ft=ht.x-Mt.x,se=ht.y-Mt.y,It=N.x-ht.x,Ot=N.y-ht.y,U=ft*ft+se*se,T=ft*Ot-se*It;if(Math.abs(T)>Number.EPSILON){let J=Math.sqrt(U),ot=Math.sqrt(It*It+Ot*Ot),ut=Mt.x-se/J,rt=Mt.y+ft/J,qt=N.x-Ot/ot,bt=N.y+It/ot,Rt=((qt-ut)*Ot-(bt-rt)*It)/(ft*Ot-se*It);Nt=ut+ft*Rt-ht.x,gt=rt+se*Rt-ht.y;let ae=Nt*Nt+gt*gt;if(ae<=2)return new mt(Nt,gt);else Ht=Math.sqrt(ae/2)}else{let J=!1;if(ft>Number.EPSILON){if(It>Number.EPSILON)J=!0}else if(ft<-Number.EPSILON){if(It<-Number.EPSILON)J=!0}else if(Math.sign(se)===Math.sign(Ot))J=!0;if(J)Nt=-se,gt=ft,Ht=Math.sqrt(U);else Nt=ft,gt=se,Ht=Math.sqrt(U/2)}return new mt(Nt/Ht,gt/Ht)}let z=[];for(let ht=0,Mt=et.length,N=Mt-1,Nt=ht+1;ht<Mt;ht++,N++,Nt++){if(N===Mt)N=0;if(Nt===Mt)Nt=0;z[ht]=Z(et[ht],et[N],et[Nt])}let vt=[],b,zt=z.concat();for(let ht=0,Mt=P.length;ht<Mt;ht++){let N=P[ht];b=[];for(let Nt=0,gt=N.length,Ht=gt-1,ft=Nt+1;Nt<gt;Nt++,Ht++,ft++){if(Ht===gt)Ht=0;if(ft===gt)ft=0;b[Nt]=Z(N[Nt],N[Ht],N[ft])}vt.push(b),zt=zt.concat(b)}for(let ht=0;ht<E;ht++){let Mt=ht/E,N=f*Math.cos(Mt*Math.PI/2),Nt=v*Math.sin(Mt*Math.PI/2)+S;for(let gt=0,Ht=et.length;gt<Ht;gt++){let ft=nt(et[gt],z[gt],Nt);Ft(ft.x,ft.y,-N)}for(let gt=0,Ht=P.length;gt<Ht;gt++){let ft=P[gt];b=vt[gt];for(let se=0,It=ft.length;se<It;se++){let Ot=nt(ft[se],b[se],Nt);Ft(Ot.x,Ot.y,-N)}}}let $t=v+S;for(let ht=0;ht<ct;ht++){let Mt=l?nt(C[ht],zt[ht],$t):C[ht];if(!A)Ft(Mt.x,Mt.y,0);else O.copy(I.normals[0]).multiplyScalar(Mt.x),K.copy(I.binormals[0]).multiplyScalar(Mt.y),B.copy(L[0]).add(O).add(K),Ft(B.x,B.y,B.z)}for(let ht=1;ht<=h;ht++)for(let Mt=0;Mt<ct;Mt++){let N=l?nt(C[Mt],zt[Mt],$t):C[Mt];if(!A)Ft(N.x,N.y,d/h*ht);else O.copy(I.normals[ht]).multiplyScalar(N.x),K.copy(I.binormals[ht]).multiplyScalar(N.y),B.copy(L[ht]).add(O).add(K),Ft(B.x,B.y,B.z)}for(let ht=E-1;ht>=0;ht--){let Mt=ht/E,N=f*Math.cos(Mt*Math.PI/2),Nt=v*Math.sin(Mt*Math.PI/2)+S;for(let gt=0,Ht=et.length;gt<Ht;gt++){let ft=nt(et[gt],z[gt],Nt);Ft(ft.x,ft.y,d+N)}for(let gt=0,Ht=P.length;gt<Ht;gt++){let ft=P[gt];b=vt[gt];for(let se=0,It=ft.length;se<It;se++){let Ot=nt(ft[se],b[se],Nt);if(!A)Ft(Ot.x,Ot.y,d+N);else Ft(Ot.x,Ot.y+L[h-1].y,L[h-1].x+N)}}}at(),xt();function at(){let ht=i.length/3;if(l){let Mt=0,N=ct*Mt;for(let Nt=0;Nt<H;Nt++){let gt=j[Nt];Et(gt[2]+N,gt[1]+N,gt[0]+N)}Mt=h+E*2,N=ct*Mt;for(let Nt=0;Nt<H;Nt++){let gt=j[Nt];Et(gt[0]+N,gt[1]+N,gt[2]+N)}}else{for(let Mt=0;Mt<H;Mt++){let N=j[Mt];Et(N[2],N[1],N[0])}for(let Mt=0;Mt<H;Mt++){let N=j[Mt];Et(N[0]+ct*h,N[1]+ct*h,N[2]+ct*h)}}n.addGroup(ht,i.length/3-ht,0)}function xt(){let ht=i.length/3,Mt=0;Wt(et,Mt),Mt+=et.length;for(let N=0,Nt=P.length;N<Nt;N++){let gt=P[N];Wt(gt,Mt),Mt+=gt.length}n.addGroup(ht,i.length/3-ht,1)}function Wt(ht,Mt){let N=ht.length;while(--N>=0){let Nt=N,gt=N-1;if(gt<0)gt=ht.length-1;for(let Ht=0,ft=h+E*2;Ht<ft;Ht++){let se=ct*Ht,It=ct*(Ht+1),Ot=Mt+Nt+se,U=Mt+gt+se,T=Mt+gt+It,J=Mt+Nt+It;ee(Ot,U,T,J)}}}function Ft(ht,Mt,N){a.push(ht),a.push(Mt),a.push(N)}function Et(ht,Mt,N){xe(ht),xe(Mt),xe(N);let Nt=i.length/3,gt=x.generateTopUV(n,i,Nt-3,Nt-2,Nt-1);ne(gt[0]),ne(gt[1]),ne(gt[2])}function ee(ht,Mt,N,Nt){xe(ht),xe(Mt),xe(Nt),xe(Mt),xe(N),xe(Nt);let gt=i.length/3,Ht=x.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);ne(Ht[0]),ne(Ht[1]),ne(Ht[3]),ne(Ht[1]),ne(Ht[2]),ne(Ht[3])}function xe(ht){i.push(a[ht*3+0]),i.push(a[ht*3+1]),i.push(a[ht*3+2])}function ne(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Va[i.type]().fromJSON(i);return new Zr(n,t.options)}}var Bm={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],c=e[i*3+1],h=e[s*3],d=e[s*3+1];return[new mt(r,o),new mt(a,c),new mt(h,d)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],c=e[n*3+2],h=e[i*3],d=e[i*3+1],l=e[i*3+2],f=e[s*3],v=e[s*3+1],S=e[s*3+2],E=e[r*3],g=e[r*3+1],x=e[r*3+2];if(Math.abs(a-d)<Math.abs(o-h))return[new mt(o,1-c),new mt(h,1-l),new mt(f,1-S),new mt(E,1-x)];else return[new mt(a,1-c),new mt(d,1-l),new mt(v,1-S),new mt(g,1-x)]}};function zm(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Jr extends je{constructor(t=new Zs([new mt(0,0.5),new mt(-0.5,-0.5),new mt(0.5,-0.5)]),e=12){super();this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],r=[],o=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,a,h),o+=a,a=0;this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2));function c(h){let d=i.length/3,l=h.extractPoints(e),{shape:f,holes:v}=l;if(gi.isClockWise(f)===!1)f=f.reverse();for(let E=0,g=v.length;E<g;E++){let x=v[E];if(gi.isClockWise(x)===!0)v[E]=x.reverse()}let S=gi.triangulateShape(f,v);for(let E=0,g=v.length;E<g;E++){let x=v[E];f=f.concat(x)}for(let E=0,g=f.length;E<g;E++){let x=f[E];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let E=0,g=S.length;E<g;E++){let x=S[E],L=x[0]+d,A=x[1]+d,I=x[2]+d;n.push(L,A,I),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];n.push(r)}return new Jr(n,t.curveSegments)}}function Hm(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}class fs extends je{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),c=0,h=[],d=new F,l=new F,f=[],v=[],S=[],E=[];for(let g=0;g<=n;g++){let x=[],L=g/n,A=0;if(g===0&&r===0)A=0.5/e;else if(g===n&&a===Math.PI)A=-0.5/e;for(let I=0;I<=e;I++){let K=I/e;d.x=-t*Math.cos(i+K*s)*Math.sin(r+L*o),d.y=t*Math.cos(r+L*o),d.z=t*Math.sin(i+K*s)*Math.sin(r+L*o),v.push(d.x,d.y,d.z),l.copy(d).normalize(),S.push(l.x,l.y,l.z),E.push(K+A,1-L),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let L=h[g][x+1],A=h[g][x],I=h[g+1][x],K=h[g+1][x+1];if(g!==0||r>0)f.push(L,A,K);if(g!==n-1||a<Math.PI)f.push(A,I,K)}this.setIndex(f),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(S,3)),this.setAttribute("uv",new Ce(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends je{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],a=[],c=[],h=new F,d=new F,l=new F;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){let S=v/i*s,E=f/n*Math.PI*2;d.x=(t+e*Math.cos(E))*Math.cos(S),d.y=(t+e*Math.cos(E))*Math.sin(S),d.z=e*Math.sin(E),o.push(d.x,d.y,d.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),l.subVectors(d,h).normalize(),a.push(l.x,l.y,l.z),c.push(v/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){let S=(i+1)*f+v-1,E=(i+1)*(f-1)+v-1,g=(i+1)*(f-1)+v,x=(i+1)*f+v;r.push(S,E,x),r.push(E,g,x)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class go extends yi{static get type(){return"ShadowMaterial"}constructor(t){super();this.isShadowMaterial=!0,this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Yn extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _o extends Yn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+0.4*e)/(1-0.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Nr(t,e,n){if(!t||!n&&t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function km(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class Js{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Pc extends Js{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let c=(n-e)*0.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(a-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,h=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,f=this._weightNext,v=(n-e)/(i-e),S=v*v,E=S*v,g=-l*E+2*l*S-l*v,x=(1+l)*E+(-1.5-2*l)*S+(-0.5+l)*v+1,L=(-1-f)*E+(1.5+f)*S+0.5*v,A=f*E-f*S;for(let I=0;I!==o;++I)s[I]=g*r[h+I]+x*r[c+I]+L*r[a+I]+A*r[d+I];return s}}class Ic extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,h=(n-e)/(i-e),d=1-h;for(let l=0;l!==o;++l)s[l]=r[c+l]*d+r[a+l]*h;return s}}class Dc extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Zn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(km(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(!i){let d=o*n,l=d-n,f=d+n;for(let v=0;v!==n;++v){let S=e[d+v];if(S!==e[l+v]||S!==e[f+v]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let d=o*n,l=r*n;for(let f=0;f!==n;++f)e[l+f]=e[d+f]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,c=0;c!==n;++c)e[a+c]=e[o+c];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=2301;class ps extends Zn{constructor(t,e,n){super(t,e,n)}}ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=2300;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Lc extends Zn{}Lc.prototype.ValueTypeName="color";class Uc extends Zn{}Uc.prototype.ValueTypeName="number";class Nc extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(s,0,r,c-o,r,c,a);return s}}class xo extends Zn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}}xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;class ms extends Zn{constructor(t,e,n){super(t,e,n)}}ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=2300;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Fc extends Zn{}Fc.prototype.ValueTypeName="vector";class Oc{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,o)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(a)return a(h);return h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);if(d!==-1)c.splice(d,2);return this},this.getHandler=function(h){for(let d=0,l=c.length;d<l;d+=2){let f=c[d],v=c[d+1];if(f.global)f.lastIndex=0;if(f.test(h))return v}return null}}}var Gm=new Oc;class Bc{constructor(t){this.manager=t!==void 0?t:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";class $s extends Xe{constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);if(e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0)e.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)e.object.distance=this.distance;if(this.angle!==void 0)e.object.angle=this.angle;if(this.decay!==void 0)e.object.decay=this.decay;if(this.penumbra!==void 0)e.object.penumbra=this.penumbra;if(this.shadow!==void 0)e.object.shadow=this.shadow.toJSON();if(this.target!==void 0)e.object.target=this.target.uuid;return e}}class yo extends $s{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}var Ha=new Re,Gl=new F,Wl=new F;class $r{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wl),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zc extends $r{constructor(){super(new on(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;if(n!==e.fov||i!==e.aspect||s!==e.far)e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vo extends $s{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new zc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Vl=new Re,Ds=new F,ka=new F;class Hc extends $r{constructor(){super(new on(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();Ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ds),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),i.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class Ks extends $s{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kc extends $r{constructor(){super(new Vs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Mo extends $s{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var So="\\[\\]\\.:\\/",Wm=new RegExp("["+So+"]","g"),Eo="[^"+So+"]",Vm="[^"+So.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Eo),qm=/(WCOD+)?/.source.replace("WCOD",Vm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eo),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eo),Jm=new RegExp("^"+Xm+qm+Ym+Zm+"$"),$m=["material","materials","bones","map"];class Gc{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Le{constructor(t,e,n){this.path=e,this.parsedPath=n||Le.parseTrackName(e),this.node=Le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Le(t,e,n);else return new Le.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(t){let e=Jm.exec(t);if(e===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if($m.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Le.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)o=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Le.Composite=Gc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _0=new Float32Array(1);var Xl=new Re;class bo{constructor(t,e,n=0,i=1/0){this.ray=new hs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xl),this}intersectObject(t,e=!0,n=[]){return Za(t,this,n,e),n.sort(ql),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Za(t[i],this,n,e);return n.sort(ql),n}}function ql(t,e){return t.distance-e.distance}function Za(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let o=0,a=r.length;o<a;o++)Za(r[o],e,n,!0)}}class Kr{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(qe(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class To extends xi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var Wc={type:"change"},Ao={type:"start"},Xc={type:"end"},jr=new hs,Vc=new Sn,jm=Math.cos(70*$l.DEG2RAD),Je=new F,pn=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wo=0.000001;class Qr extends To{constructor(t,e=null){super(t,e);if(this.state=Ne.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Pn,this._lastTargetPosition=new F,this._quat=new Pn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kr,this._sphericalDelta=new Kr,this._scale=1,this._panOffset=new F,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new F,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t0.bind(this),this._onPointerDown=Qm.bind(this),this._onPointerUp=e0.bind(this),this._onContextMenu=l0.bind(this),this._onMouseWheel=s0.bind(this),this._onKeyDown=r0.bind(this),this._onTouchStart=a0.bind(this),this._onTouchMove=o0.bind(this),this._onMouseDown=n0.bind(this),this._onMouseMove=i0.bind(this),this._interceptControlDown=c0.bind(this),this._interceptControlUp=h0.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wc),this.update(),this.state=Ne.NONE}update(t=null){let e=this.object.position;if(Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Ne.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=pn;else if(n>Math.PI)n-=pn;if(i<-Math.PI)i+=pn;else if(i>Math.PI)i-=pn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Je.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(jr.origin.copy(this.object.position),jr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jr.direction))<jm)this.object.lookAt(this.target);else Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),jr.intersectPlane(Vc,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>wo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wo||this._lastTargetPosition.distanceToSquared(this.target)>wo)return this.dispatchEvent(Wc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return pn/60*this.autoRotateSpeed*t;else return pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){if(this.screenSpacePanning===!0)Je.setFromMatrixColumn(e,1);else Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je);Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Je.copy(i).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey)this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey)this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey)this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey)this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new mt,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Qm(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t)}function t0(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function e0(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xc),this.state=Ne.NONE;break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function n0(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Ne.DOLLY;break;case zn.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Ne.ROTATE}break;case zn.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Ne.PAN}break;default:this.state=Ne.NONE}if(this.state!==Ne.NONE)this.dispatchEvent(Ao)}function i0(t){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function s0(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE)return;t.preventDefault(),this.dispatchEvent(Ao),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Xc)}function r0(t){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown(t)}function a0(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Xn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=Ne.TOUCH_ROTATE;break;case Xn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case Xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Ne.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}if(this.state!==Ne.NONE)this.dispatchEvent(Ao)}function o0(t){switch(this._trackPointer(t),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Ne.NONE}}function l0(t){if(this.enabled===!1)return;t.preventDefault()}function c0(t){if(t.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function h0(t){if(t.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var js=new F;function Dn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;js.copy(e),js[i]=0,js.normalize();let h=0.5*o/(o+a),d=1-js.angleTo(t)/c;if(Math.sign(js[n])===1)return d*h;else return a/(o+a)+h+h*(1-d)}class Ro extends nn{constructor(t=1,e=1,n=1,i=2,s=0.1){i=i*2+1,s=Math.min(t/2,e/2,n/2,s);super(1,1,1,i,i,i);if(i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new F,a=new F,c=new F(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,f=h.length/6,v=new F,S=0.5/i;for(let E=0,g=0;E<h.length;E+=3,g+=2)switch(o.fromArray(h,E),a.copy(o),a.x-=Math.sign(a.x)*S,a.y-=Math.sign(a.y)*S,a.z-=Math.sign(a.z)*S,a.normalize(),h[E+0]=c.x*Math.sign(o.x)+a.x*s,h[E+1]=c.y*Math.sign(o.y)+a.y*s,h[E+2]=c.z*Math.sign(o.z)+a.z*s,d[E+0]=a.x,d[E+1]=a.y,d[E+2]=a.z,Math.floor(E/f)){case 0:v.set(1,0,0),l[g+0]=Dn(v,a,"z","y",s,n),l[g+1]=1-Dn(v,a,"y","z",s,e);break;case 1:v.set(-1,0,0),l[g+0]=1-Dn(v,a,"z","y",s,n),l[g+1]=1-Dn(v,a,"y","z",s,e);break;case 2:v.set(0,1,0),l[g+0]=1-Dn(v,a,"x","z",s,t),l[g+1]=Dn(v,a,"z","x",s,n);break;case 3:v.set(0,-1,0),l[g+0]=1-Dn(v,a,"x","z",s,t),l[g+1]=1-Dn(v,a,"z","x",s,n);break;case 4:v.set(0,0,1),l[g+0]=1-Dn(v,a,"x","y",s,t),l[g+1]=1-Dn(v,a,"y","x",s,e);break;case 5:v.set(0,0,-1),l[g+0]=Dn(v,a,"x","y",s,t),l[g+1]=1-Dn(v,a,"y","x",s,e);break}}}class Co extends Xs{constructor(){super();let t=new nn;t.deleteAttribute("uv");let e=new Yn({side:Zl}),n=new Yn,i=new Ks(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new jt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new jt(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let o=new jt(t,n);o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let a=new jt(t,n);a.position.set(6.167,0.857,7.803),a.rotation.set(0,0.561,0),a.scale.set(3.927,6.285,3.687),this.add(a);let c=new jt(t,n);c.position.set(-2.017,0.018,6.124),c.rotation.set(0,0.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new jt(t,n);h.position.set(2.291,-0.756,-2.621),h.rotation.set(0,-0.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new jt(t,n);d.position.set(-2.193,-0.369,-5.547),d.rotation.set(0,0.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let l=new jt(t,gs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(0.1,2.428,2.739),this.add(l);let f=new jt(t,gs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(0.1,2.425,2.751),this.add(f);let v=new jt(t,gs(17));v.position.set(14.904,12.198,-1.832),v.scale.set(0.15,4.265,6.331),this.add(v);let S=new jt(t,gs(43));S.position.set(-0.462,8.89,14.52),S.scale.set(4.38,5.441,0.088),this.add(S);let E=new jt(t,gs(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let g=new jt(t,gs(100));g.position.set(0,20,0),g.scale.set(1,0.1,1),this.add(g)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function gs(t){let e=new Oi;return e.color.setScalar(t),e}var Jn=2.5,qc=1,Yc=0.9,_s=0.13,ce=new F(p(189),0,m(183));function En(t,e,n,i=1){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"));let r=new lo(s);if(r.colorSpace=$a,r.anisotropy=4,i!==1)r.wrapS=r.wrapT=Ws,r.repeat.set(i,i);return r}var Io=(t,e,n,i,s,r=9000)=>{t.fillStyle=i,t.fillRect(0,0,e,n);for(let o=0;o<r;o++){let a=(Math.random()-0.5)*s;t.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,t.fillRect(Math.random()*e,Math.random()*n,2,2)}},Zc=()=>En(512,512,(t)=>{for(let e=0;e<2;e++)for(let n=0;n<2;n++){let i=228+Math.floor(Math.random()*8);t.fillStyle=`rgb(${i+8},${i+3},${i-8})`,t.fillRect(e*256,n*256,256,256);for(let s=0;s<2500;s++)t.fillStyle=`rgba(${Math.random()>0.5?"255,255,255":"150,130,100"},.06)`,t.fillRect(e*256+Math.random()*256,n*256+Math.random()*256,3,3)}t.fillStyle="#cfc6b6";for(let e=0;e<=2;e++)t.fillRect(e*256-2,0,4,512),t.fillRect(0,e*256-2,512,4)}),zi=(t,e=0.14)=>En(256,256,(n)=>Io(n,256,256,t,e,6000),3),Jc=(t,e)=>En(256,256,(n)=>{Io(n,256,256,t,0.2,14000),n.strokeStyle=e,n.lineWidth=10,n.strokeRect(12,12,232,232)}),u0=()=>En(256,512,(t)=>{Io(t,256,512,"#2b3550",0.25,12000),t.strokeStyle="#c9a86a",t.lineWidth=6,t.strokeRect(14,14,228,484),t.fillStyle="#c9a86a88";for(let e=60;e<480;e+=70)t.beginPath(),t.ellipse(128,e,50,22,0,0,7),t.fill()}),$c=()=>En(256,256,(t)=>{t.fillStyle="#f7f7f5",t.fillRect(0,0,256,256),t.fillStyle="#d9d9d6";for(let e=0;e<=4;e++)t.fillRect(e*64-1,0,2,256),t.fillRect(0,e*128-1,256,2)}),d0=()=>En(256,256,(t)=>{t.fillStyle="#e6e2df",t.fillRect(0,0,256,256);let e=22;for(let n=0;n<300;n+=e*1.5)for(let i=0;i<300;i+=e*1.732){let s=Math.round(n/(e*1.5))%2*e*0.866;t.beginPath();for(let o=0;o<6;o++){let a=Math.PI/3*o+Math.PI/6;t.lineTo(i+s+e*Math.cos(a),n+e*Math.sin(a))}t.closePath();let r=205+Math.floor(Math.random()*40);t.fillStyle=`rgb(${r},${r-3},${r-2})`,t.fill(),t.strokeStyle="#f5f3f0",t.lineWidth=2,t.stroke()}}),f0=()=>En(256,360,(t)=>{t.fillStyle="#121216",t.fillRect(0,0,256,360),t.fillStyle="#9b2b33",t.beginPath(),t.arc(128,105,78,0,7),t.fill(),t.fillStyle="#121216",t.beginPath(),t.arc(128,105,58,0,7),t.fill(),t.fillStyle="#d8d4cf",t.beginPath(),t.ellipse(128,110,28,36,0,0,7),t.fill(),t.fillStyle="#2d4f6d",t.fillRect(70,150,116,200),t.fillStyle="#e8e4dc";for(let e=170;e<330;e+=18)t.fillRect(98,e,60,6);t.fillStyle="#3c8b3a",t.fillRect(122,250,12,12)}),p0=()=>En(256,340,(t)=>{let e=["#d94b3d","#f2b632","#3a7bd5","#43a047","#8e44ad","#f06292"];t.fillStyle="#e8d8b8",t.fillRect(0,0,256,340);for(let n=0;n<60;n++)t.fillStyle=e[n%6],t.beginPath(),t.arc(Math.random()*256,Math.random()*340,6+Math.random()*20,0,7),t.fill();t.fillStyle="#c69c6d",t.beginPath(),t.ellipse(128,200,50,100,0,0,7),t.fill(),t.fillStyle="#8a5a3a",t.beginPath(),t.arc(128,95,55,0,7),t.fill()}),m0=()=>En(200,260,(t)=>{t.fillStyle="#f5d33b",t.fillRect(0,0,200,260);let e=["#e84a5f","#2a9d8f","#f4a261","#6c63ff","#ffffff"];for(let n=0;n<5;n++)t.fillStyle=e[n],t.beginPath(),t.moveTo(100,90),t.arc(100,90,70,Math.PI+n*0.63,Math.PI+(n+1)*0.63),t.fill();t.fillStyle="#f472b6",t.beginPath(),t.arc(140,140,28,0,7),t.fill(),t.fillStyle="#1f2937",t.fillRect(20,200,160,40)}),g0=()=>En(256,160,(t)=>{t.fillStyle="#fbfbfb",t.fillRect(0,0,256,160),t.font="bold 26px sans-serif",t.fillStyle="#222",t.fillText("Bim",120,34),t.fillStyle="#d23",t.fillText("Flow",168,34),t.strokeStyle="#333",t.lineWidth=2;for(let e=50;e<150;e+=14)t.beginPath(),t.moveTo(16,e),t.lineTo(66+Math.random()*50,e),t.stroke();t.strokeStyle="#d23",t.beginPath(),t.arc(180,80,18,0,7),t.stroke()}),Po=(t)=>En(64,32,(e)=>{let n=e.createLinearGradient(0,0,64,32);n.addColorStop(0,t),n.addColorStop(1,"#05060a"),e.fillStyle=n,e.fillRect(0,0,64,32)});function R0(t){let e=new ao({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,1.75)),e.shadowMap.enabled=!0,e.shadowMap.type=Ja,e.shadowMap.autoUpdate=!1,e.outputColorSpace=$a,e.localClippingEnabled=!0,e.toneMapping=Jl,e.toneMappingExposure=1.05,t.appendChild(e.domElement);let n=new Xs,i=new zs(e);n.environment=i.fromScene(new Co,0.04).texture,n.environmentIntensity=0.55;let s=new on(32,1,0.1,2500),r=new Vs(-5,5,5,-5,0.1,100),o=s,a=new Qr(s,e.domElement);a.enableDamping=!0,a.maxPolarAngle=1.35,a.minDistance=2.5,a.maxDistance=30,a.screenSpacePanning=!0;let c=new Qr(r,e.domElement);c.enableRotate=!1,c.enableDamping=!0,c.screenSpacePanning=!0,c.minZoom=0.6,c.maxZoom=6,c.enabled=!1,c.mouseButtons={LEFT:zn.PAN,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},c.touches={ONE:Xn.PAN,TWO:Xn.DOLLY_PAN};let h=a;n.add(new yo(16777215,14274752,1.25));let d=new Mo(16773856,2.3);d.position.set(ce.x-5,12,ce.z+7),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:35}),d.shadow.bias=-0.0004,d.shadow.normalBias=0.02,d.shadow.radius=3,d.target.position.copy(ce),n.add(d,d.target);let l=(u,y={})=>new Yn({color:u,roughness:0.7,...y}),f=l("#f6f5f1",{roughness:0.45}),v=l("#f3f1ec",{roughness:0.85}),S=l("#232428",{roughness:0.4}),E=l("#2a2b2f",{roughness:0.8}),g=l("#c7cace",{metalness:0.8,roughness:0.28}),x=l("#d9dcdf",{metalness:1,roughness:0.12}),L=l("#18191c",{roughness:0.18,metalness:0.1}),A=new _o({color:"#cfe6ee",transparent:!0,opacity:0.28,roughness:0.03,metalness:0,clearcoat:1,depthWrite:!1}),I=l("#0f1114",{roughness:0.08,metalness:0.3}),K=l("#e7eef2",{metalness:1,roughness:0.04}),O=l("#a9774f",{roughness:0.95,map:zi("#a9774f")}),B=l("#956643",{roughness:0.95,map:zi("#956643")}),it=l("#2f4a69",{roughness:0.6}),C=l("#9b6c45",{roughness:0.6}),P=l("#3f7d34",{roughness:0.7}),W=l("#5f9c40",{roughness:0.7}),j=l("#2c2c2c",{roughness:0.6}),et=l("#fbfbf9",{roughness:0.15}),nt=l("#b8bcc0",{metalness:0.7,roughness:0.35}),ct=(u)=>u.traverse((y)=>{if(y.isMesh)y.castShadow=!0,y.receiveShadow=!0}),H=(u,y,M,w,D=0.015)=>new jt(new Ro(u,y,M,2,Math.min(D,u/2.1,y/2.1,M/2.1)),w),Z=(u,y,M,w)=>new jt(new nn(u,y,M),w),z=(u,y,M,w,D=24)=>new jt(new Bi(u,y,M,D),w),vt=(u,y,M=14)=>new jt(new fs(u,M,Math.round(M*0.75)),y),b=(u,y,M=0,w=0,D=0)=>(y.position.set(M,w,D),u.add(y),y),zt=(u,y,M)=>new jt(new qn(u,y),M),$t=(u,y)=>{if(y==="x")u.rotation.z=Math.PI/2;else u.rotation.x=Math.PI/2;return u},at=(u,y,M,w,D=!0,G=0.12)=>b(u,D?z(0.006,0.006,G,nt,8):$t(z(0.006,0.006,G,nt,8),"x"),y,M,w),xt=(u,y,M,w,D,G=0,X=!0)=>{for(let lt=1;lt<D;lt++)b(u,Z(0.004,M-0.04,0.004,E),-y/2+lt*y/D,G+M/2,w/2+0.001);for(let lt=0;lt<D;lt++)at(u,-y/2+(lt+(lt%2?0.12:0.88))*y/D,G+(X?M-0.12:M/2),w/2+0.015,!0,0.1)};function Wt(u,y,M,w=!1){let D=new wt;if(!w)b(D,z(u*0.32,u*0.25,0.26,j,18),0,0.13,0);let G=w?0:0.26;for(let X=0;X<M;X++){let lt=X/M*Math.PI*2+Math.random()*0.4,Ut=(y-G)*(0.6+Math.random()*0.4);b(D,z(0.006,0.006,Ut,P,5),Math.cos(lt)*0.05,G+Ut/2,Math.sin(lt)*0.05).rotation.set(Math.sin(lt)*0.35,0,-Math.cos(lt)*0.35);for(let pe=1;pe<=3;pe++){let te=b(D,vt(0.05,pe%2?P:W,8),Math.cos(lt)*(0.05+pe*Ut*0.1),G+Ut*(0.35+pe*0.2),Math.sin(lt)*(0.05+pe*Ut*0.1));te.scale.set(1.4,0.35,0.8),te.rotation.y=-lt}}return D}function Ft(u,y,M){let w=new wt,D=l(M,{roughness:1,side:Cn,map:zi(M,0.1)}),G=new qn(u,y-0.1,64,10),X=G.attributes.position,lt=Math.max(4,Math.round(u/0.11));for(let Ut=0;Ut<X.count;Ut++){let re=X.getX(Ut),pe=X.getY(Ut),te=(y/2-pe)/y;X.setZ(Ut,Math.sin((re/u+0.5)*Math.PI*2*lt)*(0.028+te*0.02)+te*te*0.03)}G.computeVertexNormals(),b(w,new jt(G,D),0,(y-0.1)/2+0.05,0.03),b(w,$t(z(0.012,0.012,u+0.3,nt,8),"x"),0,y,0);for(let Ut=0;Ut<=lt;Ut++)b(w,new jt(new ri(0.022,0.005,6,12),nt),-u/2+Ut*u/lt,y,0);return w}function Et(u,y,M,w=0.14,D=0.02){let G=new qn(u+w*2,y+w,48,40);G.rotateX(-Math.PI/2);let X=G.attributes.position;for(let Ut=0;Ut<X.count;Ut++){let re=X.getX(Ut),pe=X.getZ(Ut),te=D*Math.sin(re*11+pe*4)*Math.cos(pe*7)+D*0.6*Math.sin(pe*17),De=Math.abs(re)-u/2;if(De>0)te=-De*2.4+Math.sin(pe*20)*0.01,re=Math.sign(re)*(u/2+De*0.18);let Fe=pe-(y/2-w/2);if(Fe>0)te=Math.min(te,-Fe*2.4),pe=y/2-w/2+Fe*0.18;X.setXYZ(Ut,re,te,pe)}G.computeVertexNormals();let lt=new jt(G,M);return lt.castShadow=!0,lt.receiveShadow=!0,lt}function ee(u,y,M,w){let D=new wt;b(D,H(u,M,y,v,0.01),0,M/2,0),b(D,Z(u-0.02,0.006,0.006,l("#d0cdc6")),0,M-0.45,y/2+0.003),b(D,Z(u-0.02,0.005,0.02,nt),0,M-0.43,y/2+0.01);for(let G=0;G<2;G++){let X=-u/2+(G+0.5)*u/2,lt=w&&G===1?K:f;b(D,Z(u/2-0.03,M-0.55,0.015,lt),X,(M-0.5)/2+0.02,y/2+0.008+G*0.02),b(D,Z(0.02,M-0.55,0.02,nt),X-u/4+0.02,(M-0.5)/2+0.02,y/2+0.012+G*0.02),b(D,Z(0.02,M-0.55,0.02,nt),X+u/4-0.02,(M-0.5)/2+0.02,y/2+0.012+G*0.02)}return[-1,1].forEach((G)=>at(D,G*u*0.3,M-0.3,y/2+0.02,!1,0.14)),D}let xe={geladeira(u,y,M){let w=new wt;b(w,H(u,M,y,g,0.03),0,M/2,0),b(w,Z(u-0.02,0.006,0.006,E),0,1.22,y/2+0.002),b(w,H(0.025,0.5,0.03,nt,0.01),-u/2+0.07,1.5,y/2+0.02),b(w,H(0.025,0.5,0.03,nt,0.01),-u/2+0.07,0.95,y/2+0.02),b(w,H(0.16,0.12,0.02,l("#9aa3ab",{roughness:0.3}),0.01),u/2-0.16,1.45,y/2+0.006),["#3b82f6","#f59e0b","#7c3aed","#ef4444","#111827","#16a34a","#e5e7eb"].forEach((X,lt)=>b(w,Z(0.07+lt%3*0.02,0.05+lt%2*0.03,0.004,l(X)),u*0.05+lt%3*0.1-0.08,1.32+Math.floor(lt/3)*0.1,y/2+0.004));let G=new wt;return b(G,z(0.13,0.15,0.3,S,28),0,0.15,0),b(G,H(0.05,0.04,0.12,S,0.01),0,0.2,0.17),b(w,G,0,M,0),w},"armario-cozinha"(u,y,M){let w=new wt;if(b(w,H(u,M-0.04,y-0.03,f,0.01),0,(M-0.04)/2,-0.015),b(w,Z(u+0.005,0.04,y+0.01,l("#f4f2ee",{roughness:0.3})),0,M-0.02,0),xt(w,u,M-0.1,y-0.03,Math.max(1,Math.round(u/0.42)),0.06),b(w,Z(u,0.06,0.02,E),0,0.03,y/2-0.04),u>1){let D=new wt;b(D,H(0.3,0.02,0.22,l("#a4744a"),0.01),0,0.01,0),b(D,H(0.12,0.08,0.12,l("#e9e3d6"),0.02),-0.05,0.06,0),b(D,z(0.04,0.04,0.1,l("#ddd"),14),0.08,0.07,0),b(w,D,-u*0.25,M,0)}return w},fogao(u,y,M){let w=new wt;b(w,H(u,M-0.03,y,g,0.015),0,(M-0.03)/2,0),b(w,Z(u-0.01,0.02,y-0.01,I),0,M-0.02,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([G,X])=>{b(w,z(0.055,0.06,0.025,E),G*u/4.2,M,X*y/5),b(w,z(0.03,0.03,0.03,l("#555")),G*u/4.2,M+0.01,X*y/5)}),b(w,Z(u-0.1,0.4,0.01,I),0,0.42,y/2+0.005),at(w,0,0.7,y/2+0.03,!1,u-0.12);for(let G=0;G<5;G++)b(w,$t(z(0.015,0.015,0.02,S,12),"z"),-u/2+0.08+G*(u-0.16)/4,M-0.09,y/2+0.012);b(w,Z(u,0.08,y,E),0,0.04,0);let D=new wt;return b(D,H(u+0.1,0.1,0.45,g,0.02),0,0,0),b(D,Z(0.2,0.025,0.01,S),u*0.25,-0.02,0.23),b(w,D,0,1.6,-y/2+0.2),w},microondas(u,y,M){let w=new wt,D=l("#f6f5f1",{roughness:0.45});return b(w,Z(u+0.08,0.025,y+0.06,D),0,-0.0125,-0.01),b(w,Z(u+0.08,0.025,y+0.06,D),0,M+0.1,-0.01),[-1,1].forEach((G)=>b(w,Z(0.025,M+0.12,y+0.06,D),G*(u/2+0.03),M/2+0.045,-0.01)),b(w,H(u,M,y,S,0.015),0,M/2,0),b(w,Z(u*0.68,M*0.75,0.005,I),-u*0.12,M/2,y/2+0.003),b(w,Z(u*0.18,M*0.7,0.004,l("#333")),u*0.36,M/2,y/2+0.003),w},maquina(u,y,M){let w=new wt;return b(w,H(u,M,y,f,0.05),0,M/2,0),b(w,z(u*0.38,u*0.38,0.02,l("#9aa3ab",{roughness:0.2,transparent:!0,opacity:0.85}),32),0,M+0.005,0.02),b(w,H(u-0.04,0.12,0.08,l("#e9e9e6"),0.02),0,M+0.06,-y/2+0.05),b(w,Z(u*0.3,0.04,0.005,l("#4aa3c7")),0,M+0.07,-y/2+0.092),b(w,z(0.03,0.03,0.55,l("#8bc34a"),10),u/2+0.05,0.27,y*0.3),w},tanque(u,y,M){let w=new wt;b(w,H(u*0.5,M-0.2,y*0.5,f,0.02),0,(M-0.2)/2,-y*0.2),b(w,H(u,0.2,y,et,0.04),0,M-0.1,0),b(w,Z(u-0.08,0.02,y-0.1,l("#d8dadb",{roughness:0.3})),0,M-0.01,0.02);let D=new wt;b(D,z(0.012,0.012,0.22,x,10),0,0.11,0),b(D,$t(z(0.01,0.01,0.12,x,10),"z"),0,0.22,0.06),b(w,D,0,M,-y/2+0.04);let G=new wt;return[0,0.05,0.1].forEach((X,lt)=>b(G,z(0.008,0.008,0.16,l(["#c58b4c","#7c5a3a","#d8b98b"][lt]),6),X,0.08,0)),b(w,G,-u*0.3,M,-y/2+0.05),w},"varal-teto"(u,y){let M=new wt;for(let D=0;D<6;D++)b(M,$t(z(0.008,0.008,u,f,8),"x"),0,0,-y/2+D*y/5);return[-1,1].forEach((D)=>b(M,Z(0.02,0.02,y,f),D*u/2,0,0)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([D,G])=>b(M,z(0.002,0.002,0.3,l("#ddd"),4),D*u/2,0.15,G*y/2)),[["#e24b75",0.4,0.55,-0.8],["#1f5f45",0.3,0.6,-0.4],["#1d2c54",0.25,0.3,0],["#6b6b6b",0.3,0.35,0.4],["#151515",0.3,0.45,0.8]].forEach(([D,G,X,lt])=>{let Ut=b(M,zt(G,X,l(D,{side:Cn,roughness:1})),0,-X/2,lt*y/2.2);Ut.rotation.y=Math.PI/2}),M},balcao(u,y){let M=new wt,w=y-0.12,D=-y/2+w/2;b(M,H(u-0.02,0.86,w,f,0.01),0,0.43,D);let G=new wt;xt(G,u-0.02,0.78,w,4,0.06),G.rotation.y=Math.PI,G.position.z=D,M.add(G),b(M,Z(u-0.02,0.06,0.02,E),0,0.03,-y/2+0.03),b(M,Z(u,0.035,w+0.04,L),0,0.9,D),b(M,Z(u,0.52,0.1,l("#ece9e3",{roughness:0.8})),0,1.16,y/2-0.11),b(M,Z(u,0.035,0.34,L),0,1.44,y/2-0.02);let X=new wt;b(X,z(0.07,0.08,0.12,S,16),0,0.06,0),b(X,$t(z(0.008,0.008,0.32,S,6),"z"),0,0.25,0.04),b(X,z(0.04,0.07,0.1,S,14),0,0.36,0.18),b(M,X,-u*0.1,1.44,y/2+0.05);let lt=new wt;b(lt,H(0.16,0.14,0.16,S,0.03),0,0.07,0),b(lt,z(0.07,0.06,0.22,l("#cfd6db",{transparent:!0,opacity:0.5}),16),0,0.25,0),b(M,lt,-u*0.3,1.44,y/2+0.05);let Ut=new wt;return b(Ut,z(0.04,0.04,0.22,l("#3b6b2f",{roughness:0.1}),14),0,0.11,0),b(Ut,z(0.012,0.025,0.1,l("#3b6b2f",{roughness:0.1}),10),0,0.27,0),b(M,Ut,u*0.35,1.44,y/2+0.05),b(M,H(0.4,0.01,0.25,l("#a7774b",{roughness:0.9}),0.004),u*0.38,1.44,y/2+0.1),M},"pia-cozinha"(u,y){let M=new wt;b(M,Z(u*0.8,0.015,y*0.9,g),0,0.002,0),b(M,Z(u*0.7,0.01,y*0.75,l("#8f9499",{metalness:0.8,roughness:0.3})),0,0.009,0),b(M,z(0.015,0.018,0.28,x,12),u*0.3,0.14,-y*0.3);let w=b(M,new jt(new ri(0.07,0.011,8,16,Math.PI),x),u*0.3,0.28,-y*0.3+0.07);return w.rotation.y=Math.PI/2,M},escorredor(u,y){let M=new wt;b(M,H(u,0.02,y,x,0.005),0,0.01,0),[-1,1].forEach((w)=>[-1,1].forEach((D)=>b(M,z(0.004,0.004,0.14,x,6),w*(u/2-0.01),0.08,D*(y/2-0.01))));for(let w=0;w<6;w++)b(M,$t(z(0.003,0.003,y,x,4),"z"),-u/2+0.03+w*(u-0.06)/5,0.15,0);return[0,1,2,3].forEach((w)=>{let D=b(M,z(0.1,0.1,0.012,w%2?l("#f6f6f4",{roughness:0.2}):l("#1f3b73",{roughness:0.3}),22),-u/2+0.1+w*0.07,0.12,0);D.rotation.z=Math.PI/2-0.15}),[0,1,2].forEach((w)=>b(M,z(0.03,0.025,0.1,l("#cfd8dc",{transparent:!0,opacity:0.6,roughness:0.1}),12),u*0.3,0.07,-y/3+w*y/3)),b(M,z(0.05,0.045,0.08,l("#c13b3b"),16),u*0.18,0.06,y*0.25),b(M,H(0.14,0.07,0.1,l("#d26aa6"),0.02),0,0.2,0),M},filtro(u,y,M){let w=new wt;return b(w,z(u/2.4,u/2,M*0.55,l("#8a5236",{roughness:0.9}),20),0,M*0.275,0),b(w,z(u/2.4,u/2.4,M*0.45,l("#6b6f73",{transparent:!0,opacity:0.7,roughness:0.2}),20),0,M*0.775,0),b(w,$t(z(0.01,0.01,0.05,l("#c98"),6),"z"),0,M*0.15,u/2),w},"mesa-jantar"(u,y,M){let w=new wt;return b(w,H(u,0.02,y,A,0.01),0,M,0),b(w,Z(u*0.3,0.005,y*0.5,l("#e6a243")),0,M+0.013,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([D,G])=>b(w,z(0.015,0.015,M,x,10),D*(u/2-0.06),M/2,G*(y/2-0.06))),b(w,z(0.04,0.03,0.12,l("#3a2a20"),12),-u*0.2,M+0.07,y*0.2),[0,1,2].forEach((D)=>b(w,z(0.002,0.002,0.25,l("#d9b48a"),4),-u*0.2+(D-1)*0.015,M+0.2,y*0.2)),b(w,z(0.035,0.035,0.2,l("#f472b6"),14),u*0.2,M+0.1,-y*0.25),b(w,H(0.22,0.1,0.16,l("#f8c74a"),0.01),u*0.1,M+0.06,y*0.3),w},cadeiras(u,y){let M=new wt;return b(M,H(u,0.05,y,S,0.02),0,0.46,0),b(M,H(u,0.4,0.03,S,0.015),0,0.7,-y/2+0.02),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([w,D])=>b(M,z(0.009,0.009,0.44,x,8),w*(u/2-0.03),0.22,D*(y/2-0.03))),[-1,1].forEach((w)=>b(M,z(0.009,0.009,0.44,x,8),w*(u/2-0.03),0.7,-y/2+0.02)),M},espada(u,y,M){let w=new wt;b(w,z(u*0.35,u*0.28,0.28,j,18),0,0.14,0),b(w,z(u*0.33,u*0.33,0.01,l("#3d2a1d")),0,0.27,0);for(let D=0;D<11;D++){let G=D/11*Math.PI*2;b(w,Z(0.045,M-0.3-Math.random()*0.3,0.008,D%2?P:l("#5a8a3a")),Math.cos(G)*0.04,0.28+(M-0.3)/2,Math.sin(G)*0.04).rotation.set((Math.random()-0.5)*0.25,G,(Math.random()-0.5)*0.25)}return w},zamioculca(u,y,M){return Wt(u,M,7)},sofa(u,y,M,w){let D=new wt,G=(te)=>k(te-w.x)-u/2,X=(te)=>k(te-w.y)-y/2,lt=(te,De,Fe,en,Gn,sr,Es,bs=0.05)=>b(D,H(k(Fe-te),Es,k(en-De),Gn,bs),(G(te)+G(Fe))/2,sr+Es/2,(X(De)+X(en))/2);lt(52,178,90,294,B,0,0.2,0.03),lt(90,178,126,214,B,0,0.2,0.03);for(let te=186;te<288;te+=25.5)lt(60.3,te+0.3,89.7,Math.min(te+25.5,288)-0.3,O,0.2,0.2,0.07);[[90,186,105,214],[105,186,120,214]].forEach(([te,De,Fe,en])=>lt(te+0.3,De+0.3,Fe-0.3,en-0.3,O,0.2,0.2,0.07));for(let te=180;te<294;te+=28.5)lt(52,te+0.2,60,Math.min(te+28.5,294)-0.2,B,0.2,0.42,0.05);[[60,178,82,186],[82,178,104,186],[104,178,126,186]].forEach(([te,De,Fe,en])=>lt(te+0.2,De,Fe-0.2,en,B,0.2,0.42,0.05)),lt(60,288,90,294,B,0.2,0.22,0.04),lt(120,186,126,214,B,0.2,0.22,0.04);let Ut=(te,De,Fe,en)=>{b(D,H(0.36,0.34,0.1,l(Fe,{roughness:0.95}),0.05),G(te),0.55,X(De)).rotation.set(-0.25,en,0)};Ut(63,196,"#ece6d6",Math.PI/2),Ut(63,280,"#7d9a6a",Math.PI/2),Ut(112,190,"#ece6d6",0);let re=b(D,H(0.55,0.04,0.45,l("#8d96a3",{roughness:1,map:zi("#8d96a3",0.2)}),0.02),G(74),0.44,X(250));re.rotation.y=0.5;let pe=new wt;return b(pe,H(0.32,0.38,0.16,l("#ece4d6",{roughness:1}),0.06),0,0.19,0),b(pe,H(0.24,0.03,0.17,l("#222"),0.01),0,0.38,0),b(D,pe,G(98),0.4,X(196)),b(D,H(0.16,0.02,0.05,l("#111"),0.01),G(72),0.41,X(266)).rotation.y=0.3,D},"tapete-sala"(u,y){let M=new wt;return b(M,H(u,0.015,y,l("#1c1c1e",{map:Jc("#1c1c1e","#2c2c30"),roughness:1}),0.005),0,0.008,0),M},"mesa-centro"(u,y,M){let w=new wt;return b(w,z(0.5,0.5,0.035,S,40),0,M-0.02,0).scale.set(u,1,y),[0,2.1,4.2].forEach((G)=>{b(w,z(0.014,0.01,M,S,8),Math.cos(G)*u*0.32,M/2,Math.sin(G)*y*0.32).rotation.set(Math.sin(G)*0.15,0,-Math.cos(G)*0.15)}),b(w,z(0.06,0.05,0.08,l("#c26b3a")),u*0.15,M+0.04,0),b(w,H(0.18,0.02,0.24,l("#2c4a6e"),0.005),-u*0.15,M+0.01,0.02),w},estante(u,y,M){let w=new wt;b(w,Z(u,M,0.03,it),0,M/2,-y/2+0.015),b(w,H(u,0.5,y,it,0.01),0,0.25,0),[-1,1].forEach((re)=>{b(w,Z(u/2-0.02,0.003,0.003,l("#1d3047")),re*u/4,0.25,y/2+0.002),at(w,re*u/4,0.36,y/2+0.015,!1,0.24)}),b(w,Z(u*0.3,0.16,y-0.05,l("#22384f")),-u*0.32,0.4,0.02),b(w,H(0.2,0.1,0.14,l("#ece9e3"),0.01),-u*0.36,0.37,0.04),b(w,Z(0.18,0.12,0.2,l("#c9a37a")),-u*0.22,0.37,0.03),b(w,H(u,0.3,y-0.04,it,0.01),0,M-0.15,-0.02),[-0.33,0.33].forEach((re)=>b(w,Z(0.02,0.26,y-0.06,l("#294260")),re*u,M-0.15,-0.02));let D=["#e8e1d0","#b33","#222","#d9b26a","#e9e9e9","#2b2b2b","#c2185b","#f0eadb","#333","#7a5230"];for(let re=0;re<18;re++)b(w,Z(0.022+Math.random()*0.02,0.2+Math.random()*0.05,0.16,l(D[re%D.length],{roughness:0.8})),-u/2+0.05+re*0.028,M-0.27+0.11,-0.03);b(w,Wt(0.18,0.55,5,!0),0,M-0.28,-0.02),b(w,H(0.16,0.14,0.16,l("#3b87c9"),0.07),u*0.38,M-0.22,-0.02),b(w,H(u*0.58,u*0.58*0.58,0.03,S,0.006),-u*0.08,1.33,-y/2+0.05),b(w,zt(u*0.56,u*0.56*0.56,l("#000",{map:Po("#1d2a3a"),roughness:0.2})),-u*0.08,1.33,-y/2+0.066),b(w,z(0.003,0.003,0.5,S,4),-u*0.12,0.85,-y/2+0.05);let G=b(w,Z(0.45,0.6,0.02,l("#5a3a22")),u*0.3,0.82,-y/2+0.06);G.rotation.x=-0.06,b(w,zt(0.41,0.56,l("#fff",{map:m0()})),u*0.3,0.82,-y/2+0.072).rotation.x=-0.06;let X=new wt;b(X,H(0.34,0.15,0.22,l("#5b3a20",{roughness:0.5}),0.02),0,0.075,0),b(X,Z(0.35,0.015,0.225,l("#2a1a10")),0,0.1,0),[-1,1].forEach((re)=>b(X,Z(0.02,0.03,0.01,l("#c9a34e",{metalness:0.8})),re*0.1,0.12,0.115)),b(w,X,u*0.28,0.5,0.02),b(w,Z(0.11,0.14,0.015,l("#1a1a1a")),-u*0.02,0.57,-0.06),b(w,zt(0.09,0.12,l("#c9b9a0")),-u*0.02,0.57,-0.052);let lt=new wt;b(lt,z(0.04,0.06,0.14,l("#b22")),0,0.07,0),b(lt,vt(0.035,l("#f1d0b5")),0,0.17,0),b(lt,vt(0.03,l("#fff")),0,0.15,0.02),b(lt,new jt(new qr(0.04,0.07,12),l("#b22")),0,0.22,0),b(w,lt,u*0.1,0.5,0.03),b(w,H(0.08,0.06,0.08,l("#c9a77a"),0.01),-u*0.12,0.53,0.06);let Ut=b(w,vt(0.1,l("#3b9ad9",{roughness:0.3}),16),u*0.38,M-0.25,-0.02);return Ut.scale.y=0.7,w},"cortina-sala"(u,y,M){let w=Ft(u,M,"#4a3428"),D=b(w,new jt(new ri(0.12,0.03,8,16),l("#4a3428",{roughness:1})),0,1,0.02);return D.rotation.x=Math.PI/2,w},"quadro-sala"(u,y,M){let w=new wt;return b(w,Z(u,M,0.03,l("#111")),0,M/2,0),b(w,zt(u-0.02,M-0.02,l("#fff",{map:f0()})),0,M/2,0.016),w},box(u,y,M){let w=new wt;b(w,Z(u,M,0.01,A),0,M/2,y/2),b(w,Z(0.01,M,y,A),-u/2+0.01,M/2,0),b(w,Z(u,0.03,0.04,nt),0,M,y/2),b(w,Z(u,0.02,0.03,nt),0,0.01,y/2),b(w,Z(0.03,M,0.03,nt),u/2-0.02,M/2,y/2);{let X=b(w,z(0.08,0.08,0.03,l("#f2f2f0",{roughness:0.3}),24),-u/2+0.14,2,0);X.rotation.z=-0.5,b(w,$t(z(0.012,0.012,0.12,x,8),"x"),-u/2+0.06,2.05,0),b(w,H(0.06,0.12,0.04,x,0.01),-u/2+0.03,1.2,0.15)}let D=new wt;b(D,H(0.28,0.03,0.22,l("#3fa7b5"),0.01),0,0.3,0),[-1,1].forEach((X)=>b(D,Z(0.02,0.3,0.2,l("#2a2a2a")),X*0.12,0.15,0)),b(w,D,u*0.3,0,-y*0.05);let G=new wt;return b(G,H(0.25,0.02,0.1,l("#fff"),0.005),0,0,0),b(G,z(0.025,0.025,0.18,l("#f1e3c4"),10),-0.06,0.09,0),b(G,z(0.02,0.02,0.15,l("#7a5aa8"),10),0.05,0.08,0),b(w,G,u/2-0.14,1.2,-y/2+0.06),b(w,H(u*0.8,0.01,0.3,l("#6f7378",{roughness:1}),0.004),0,0.005,y/2+0.2),b(w,Z(u+0.1,M+0.5,0.01,l("#fff",{map:$c(),roughness:0.25})),0,(M+0.5)/2,-y/2+0.005),w},vaso(u,y){let M=new wt,w=b(M,z(0.17,0.13,0.38,et,24),0,0.19,0.04);w.scale.z=1.3;let D=b(M,z(0.19,0.19,0.03,et,24),0,0.4,0.04);D.scale.z=1.25,b(M,H(u*0.9,0.36,0.17,et,0.03),0,0.58,-y/2+0.1),b(M,z(0.03,0.03,0.01,x,12),0,0.765,-y/2+0.1),[-1,1].forEach((X)=>b(M,z(0.03,0.035,0.05,l("#e9dcc6"),12),X*u*0.25,0.79,-y/2+0.1));let G=b(M,$t(z(0.055,0.055,0.1,l("#fff",{roughness:1}),16),"x"),u/2+0.03,0.6,-y/2+0.1);return G.castShadow=!0,b(M,z(0.1,0.09,0.3,l("#f4f4f2"),16),u/2+0.1,0.15,0.05),M},"pia-banheiro"(u,y,M){let w=new wt;return b(w,H(u,M-0.12,y-0.06,f,0.01),0,(M-0.12)/2,-0.03),[0.22,0.5].forEach((D)=>{b(w,Z(u-0.02,0.003,0.003,l("#ccc")),0,D+0.14,y/2-0.055),b(w,H(0.14,0.02,0.02,C,0.008),0,D,y/2-0.045)}),b(w,H(u*0.95,0.14,y-0.02,et,0.06),0,M-0.07,0),b(w,Z(u*0.6,0.01,y*0.55,l("#e5e8ea",{roughness:0.1})),0,M-0.005,0.03),b(w,z(0.012,0.012,0.14,x,10),0,M+0.07,-y/2+0.05),b(w,$t(z(0.009,0.009,0.08,x,8),"z"),0,M+0.14,-y/2+0.09),b(w,H(u*0.9,0.55,0.1,K,0.01),0,1.6,-y/2+0.02),b(w,H(0.18,0.07,0.06,l("#fff"),0.02),0,1.2,-y/2+0.02),b(w,z(0.03,0.035,0.16,S,12),u*0.3,M+0.08,-y*0.2),b(w,H(0.1,0.02,0.07,l("#2a2a2a"),0.01),-u*0.3,M+0.01,y*0.1),b(w,Z(u+0.2,1.3,0.01,l("#fff",{map:$c(),roughness:0.25})),0,0.65,-y/2-0.01),w},"mesa-pc"(u,y,M){let w=new wt;b(w,H(u,0.03,y,S,0.008),0,M,0),[-1,1].forEach((pe)=>{b(w,Z(0.05,M,0.05,S),pe*(u/2-0.08),M/2,-y/2+0.1),b(w,Z(0.06,0.03,y-0.1,S),pe*(u/2-0.08),0.015,0)}),b(w,H(u*0.78,0.006,0.32,l("#5a1f1f",{roughness:0.9}),0.003),0,M+0.018,0.05);{let De=-y/2+0.12,Fe=new jt(new Bi(1.5,1.5,0.345,32,1,!0,Math.PI-0.27,0.54),l("#000",{map:Po("#2b4a77"),side:Cn,roughness:0.25})),en=new jt(new Bi(1.52,1.52,0.37,32,1,!0,Math.PI-0.2775,0.555),l("#151517",{side:Cn,roughness:0.5}));[Fe,en].forEach((Gn)=>b(w,Gn,0,M+0.43,De+1.5)),b(w,H(0.16,0.03,0.02,l("#c8102e"),0.01),0,M+0.245,De-0.025)}b(w,Z(0.06,0.2,0.04,S),0,M+0.12,-y/2+0.08),b(w,Z(0.25,0.01,0.18,S),0,M+0.02,-y/2+0.1),b(w,H(0.12,0.03,0.04,S,0.01),0,M+0.65,-y/2+0.1);let D=new wt;b(D,H(0.38,0.02,0.26,l("#3a3d42"),0.01),0,0.01,0);let G=b(D,H(0.38,0.25,0.012,l("#3a3d42"),0.006),0,0.13,-0.13);G.rotation.x=-0.25,b(D,zt(0.34,0.21,l("#000",{map:Po("#1f2937")})),0,0.13,-0.123).rotation.x=-0.25,b(D,Z(0.3,0.01,0.2,l("#e65a2f")),0,-0.02,0.02),b(w,D,-u*0.32,M+0.1,-y/2+0.25),b(w,H(0.44,0.02,0.14,l("#151515"),0.006),0,M+0.03,0.14),b(w,H(0.06,0.03,0.1,l("#151515"),0.02),0.32,M+0.03,0.14);let X=b(w,new jt(new ri(0.09,0.015,8,16,Math.PI),S),u*0.38,M+0.25,-y/2+0.1);X.rotation.y=Math.PI/2;let lt=new wt;b(lt,z(0.008,0.008,0.5,S,6),0,0.25,0).rotation.z=0.5,b(lt,z(0.03,0.03,0.12,S,12),-0.14,0.45,0).rotation.z=1.2,b(lt,z(0.07,0.07,0.01,l("#111",{transparent:!0,opacity:0.7}),20),-0.05,0.45,0.08).rotation.x=Math.PI/2,b(w,lt,u*0.44,M,-y/2+0.06);let Ut=new wt;b(Ut,z(0.008,0.008,1.3,S,6),0,0.65,0),b(Ut,new jt(new ri(0.12,0.015,8,24),l("#fff",{emissive:"#fff",emissiveIntensity:0.4})),0,1.35,0),b(w,Ut,-u*0.45,0,-y/2-0.1);let re=l("#111",{roughness:0.9});return[-0.2,0,0.15].forEach((pe)=>b(w,z(0.004,0.004,M,re,4),pe,M/2,-y/2+0.02)),w},"cadeira-pc"(){let u=new wt,y=l("#cfd0cd",{roughness:0.8}),M=l("#f2f2f0",{roughness:0.4});for(let D=0;D<5;D++){let G=D/5*Math.PI*2,X=b(u,Z(0.32,0.03,0.04,M),Math.cos(G)*0.16,0.07,Math.sin(G)*0.16);X.rotation.y=-G,b(u,vt(0.03,M,10),Math.cos(G)*0.3,0.03,Math.sin(G)*0.3)}b(u,z(0.025,0.025,0.35,x,10),0,0.25,0),b(u,H(0.5,0.08,0.48,y,0.04),0,0.48,0);let w=b(u,H(0.46,0.6,0.06,y,0.05),0,0.85,-0.24);return w.rotation.x=-0.12,b(u,H(0.48,0.62,0.02,M,0.02),0,0.85,-0.28).rotation.x=-0.12,b(u,H(0.3,0.12,0.06,M,0.04),0,1.22,-0.29),b(u,H(0.36,0.14,0.05,l("#e3e3df"),0.04),0,0.72,-0.2),[-1,1].forEach((D)=>{b(u,H(0.05,0.03,0.26,l("#9a9a96"),0.015),D*0.27,0.68,-0.02),b(u,Z(0.03,0.18,0.03,M),D*0.27,0.58,-0.1)}),u},puff(u){let y=new wt;return b(y,vt(u/2,l("#1d1e22",{roughness:0.5}),24),0,0.2,0).scale.set(1,0.5,1),y},"quadro-branco"(u,y,M){let w=new wt;b(w,Z(u,M,0.02,nt),0,M/2,0),b(w,zt(u-0.03,M-0.03,l("#fff",{map:g0(),roughness:0.2})),0,M/2,0.011);let D=new wt;b(D,z(0.17,0.17,0.03,S,20),0,0.45,0),[0,2.1,4.2].forEach((X)=>b(D,z(0.01,0.01,0.45,x,6),Math.cos(X)*0.13,0.22,Math.sin(X)*0.13)),b(D,H(0.14,0.03,0.05,l("#2a6fd1"),0.01),0,0.48,0),b(w,D,0,-0.6,0.35);let G=new wt;return b(G,H(0.35,0.45,0.2,l("#f3f3f3",{roughness:1}),0.03),0,0.22,0),b(G,H(0.3,0.4,0.18,l("#2e2e8a",{roughness:1}),0.03),0.3,0.2,0.05),b(w,G,-u*0.3,-0.6,0.25),w},"guarda-roupa-escritorio"(u,y,M){return ee(u,y,M,!1)},"guarda-roupa-casal"(u,y,M){return ee(u,y,M,!0)},cama(u,y){let M=new wt,w=l("#26262b",{roughness:0.55,map:zi("#26262b",0.08)});b(M,H(u,0.3,y,l("#1f1f22",{roughness:0.9}),0.02),0,0.15,0),b(M,H(u-0.04,0.2,y-0.04,l("#e8e6e1"),0.05),0,0.4,0),b(M,Et(u+0.04,y*0.78,l("#26262b",{roughness:0.45,side:Cn,map:zi("#26262b",0.08)}),0.22,0.018),0,0.52,y*0.11-0.06),b(M,Z(u+0.08,0.006,0.006,l("#bbb")),0,0.18,y/2+0.025),[-1,1].forEach((Ut)=>{let re=b(M,vt(0.5,l("#33333a",{roughness:0.45}),20),Ut*u*0.24,0.6,-y/2+0.2);re.scale.set(u*0.44,0.13,0.3),re.rotation.x=-0.35});let D=(Ut,re,pe,te)=>{b(M,vt(te,l(pe,{roughness:1})),Ut,0.58+te*0.8,re),b(M,vt(te*0.65,l(pe,{roughness:1})),Ut,0.58+te*2.2,re-0.02)};D(-0.35,-y/2+0.5,"#f2efe8",0.09),D(-0.12,-y/2+0.5,"#f2efe8",0.09),D(0.2,-y/2+0.5,"#5b3a26",0.11),D(0.1,0.1,"#d6a65a",0.07);let G=b(M,H(0.5,0.06,0.4,l("#c2185b",{roughness:1}),0.03),0.3,0.56,0.05);G.rotation.y=0.4;let X=b(M,H(0.45,0.06,0.35,l("#9aa0aa",{roughness:1}),0.03),0.25,0.56,0.4);X.rotation.y=-0.3;let lt=b(M,H(0.4,0.05,0.28,l("#22396b",{roughness:1}),0.02),-0.35,0.55,0.45);return lt.rotation.y=0.1,M},"tapete-quarto"(u,y){let M=new wt;b(M,H(u,0.012,y,l("#2b3550",{map:u0(),roughness:1}),0.004),0,0.006,0);let w=new wt;return[-1,1].forEach((D)=>b(w,H(0.1,0.08,0.28,l("#f5f5f2"),0.03),D*0.07,0.04,0)),b(M,w,0,0.012,0),M},criado(u,y,M){let w=new wt;return b(w,H(u,0.3,y,f,0.01),0,M-0.15,0),b(w,Z(u-0.04,0.22,0.01,l("#e2ddd0")),0,M-0.15,y/2-0.03),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([D,G])=>{b(w,z(0.012,0.008,M-0.3,C,8),D*(u/2-0.03),(M-0.3)/2,G*(y/2-0.03)).rotation.set(G*0.1,0,-D*0.1)}),b(w,z(0.06,0.09,0.22,l("#4a2f22",{roughness:0.4}),16),0,M+0.11,0),b(w,z(0.09,0.12,0.16,l("#f2ead8",{emissive:"#ffdca0",emissiveIntensity:0.35}),20),0,M+0.3,0),w},"quadro-quarto"(u,y,M){let w=new wt;return b(w,Z(u,M,0.03,l("#1a1a1a")),0,M/2,0),b(w,zt(u-0.02,M-0.02,l("#fff",{map:p0()})),0,M/2,0.016),w},"varal-chao"(u,y,M){let w=new wt,D=l("#f4f4f2",{roughness:0.4});[-1,1].forEach((G)=>{let X=b(w,z(0.01,0.01,1.15,D,8),G*(u/2-0.02),0.5,-y*0.2);X.rotation.x=0.45;let lt=b(w,z(0.01,0.01,1.15,D,8),G*(u/2-0.02),0.5,y*0.2);lt.rotation.x=-0.45});for(let G=0;G<7;G++)b(w,$t(z(0.006,0.006,u,D,6),"x"),0,M,-y/2+G*y/6);return["#151515","#1f2c4f","#6b1f2a","#151515","#e9e2d5"].forEach((G,X)=>b(w,zt(0.34,0.5,l(G,{side:Cn,roughness:1})),-u/2+0.2+X*(u-0.3)/5,M-0.25,-y/2+X%3*y/3+0.05)),w},bike(u){let y=new wt;y.scale.setScalar(u/1.72);let M=l("#22313f",{roughness:0.4}),w=l("#151515",{roughness:0.9});[-1,1].forEach((G)=>{b(y,new jt(new ri(0.34,0.03,8,28),w),G*0.5,0.36,0);for(let X=0;X<8;X++){let lt=b(y,z(0.002,0.002,0.66,l("#aaa"),3),G*0.5,0.36,0);lt.rotation.z=X*Math.PI/8}});let D=(G,X,lt,Ut)=>{let re=Math.hypot(lt-G,Ut-X),pe=b(y,z(0.018,0.018,re,M,8),(G+lt)/2,(X+Ut)/2,0);pe.rotation.z=Math.atan2(G-lt,Ut-X)};return D(-0.5,0.36,-0.05,0.4),D(-0.05,0.4,0.35,0.75),D(-0.05,0.4,-0.12,0.82),D(-0.12,0.82,0.35,0.75),D(0.35,0.75,0.5,0.36),D(-0.5,0.36,-0.12,0.82),b(y,H(0.2,0.04,0.08,S,0.02),-0.14,0.86,0),b(y,$t(z(0.012,0.012,0.55,S,8),"z"),0.38,0.86,0),y}},ne=[],ht=new Map,Mt=(u)=>{let y=new Zs;return u.forEach(([M,w],D)=>D?y.lineTo(p(M),m(w)):y.moveTo(p(M),m(w))),y},N=Zc();N.wrapS=N.wrapT=Ws,N.repeat.set(0.8333333333333334,0.8333333333333334);let Nt=(u,y)=>{let M=new Jr(Mt(u));M.rotateX(Math.PI/2);let w=new jt(M,y);w.receiveShadow=!0,w.userData.piso=!0,w.position.y=0.001,n.add(w),ne.push(w)};Nt(Zt,l("#fff",{map:N,roughness:0.35,side:Cn}));let gt=Zc();gt.wrapS=gt.wrapT=Ws,gt.repeat.set(1.1111111111111112,1.1111111111111112),Nt(Qt,l("#e9e2d6",{map:gt,roughness:0.6,side:Cn}));let ft=new jt(new Zr(Mt([[46,16],[202,16],[202,106],[332,106],[332,350],[46,350]]),{depth:0.18,bevelEnabled:!1}).rotateX(Math.PI/2),l("#f1efe9",{roughness:0.9}));ft.receiveShadow=!0,n.add(ft);let se=new jt(new Ys(14,48).rotateX(-Math.PI/2),new go({opacity:0.12}));se.position.set(ce.x,-0.18,ce.z),se.receiveShadow=!0,n.add(se);let It=l("#fbfaf7",{roughness:0.92}),Ot=l("#6e6c68",{roughness:0.9}),U=l("#ffffff",{roughness:0.4}),T=(u,y,M,w=0,D=It,G=!0)=>{let X=p(u[0]),lt=m(u[1]),Ut=p(y[0]),re=m(y[1]),pe=Math.hypot(Ut-X,re-lt)+_s,te=-Math.atan2(re-lt,Ut-X),De=new jt(new nn(pe,1,_s),D);De.rotation.y=te,De.position.set((X+Ut)/2,0,(lt+re)/2),De.castShadow=De.receiveShadow=!0,n.add(De);let Fe=new jt(new nn(pe+0.002,0.012,_s+0.002),Ot);Fe.rotation.y=te,Fe.position.copy(De.position),Fe.visible=G,n.add(Fe);let en=Math.hypot(Ut-X,re-lt)||1,Gn={corpo:De,topo:Fe,base:w,frente:u[1]>=340&&y[1]>=340,comTopo:G,h:M,seg:{x:(X+Ut)/2,z:(lt+re)/2,nx:-(re-lt)/en,nz:(Ut-X)/en}};return J(Gn,M),Gn},J=(u,y)=>{u.h=y,u.corpo.scale.y=y,u.corpo.position.y=u.base+y/2,u.topo.position.y=u.base+y+0.006},ot=[];Jt.forEach((u)=>{for(let y=1;y<u.length;y++){ot.push(T(u[y-1],u[y],Jn));let M=T(u[y-1],u[y],0.07,0,U,!1);M.corpo.scale.z=1.18}});{let[u,y,M,w]=Kt,D=T([u+M/2,y],[u+M/2,y+w],Jn);D.corpo.geometry=new nn(k(w)+_s,1,k(M)),D.topo.geometry=new nn(k(w)+_s,0.012,k(M)),ot.push(D)}let ut=[],rt=[],qt=[],bt=[],Rt=l("#e9eaea",{metalness:0.4,roughness:0.35}),ae=A.clone(),_t=[ae,Rt];Dt.forEach(([u,y])=>{let M=T(u,y,1);M.frente=!1,qt.push(M),ut.push(T(u,y,Jn-2.1,2.1));let w=T(u,y,1.1,1,ae,!1);w.corpo.scale.z=0.25,bt.push(w),[1,2.07].forEach((X)=>{let lt=T(u,y,0.03,X,Rt,!1);if(lt.corpo.scale.z=0.5,X>2)bt.push(lt)});let D=[(u[0]+y[0])/2,(u[1]+y[1])/2],G=u[0]===y[0];T(G?[D[0],D[1]-0.4]:[D[0]-0.4,D[1]],G?[D[0],D[1]+0.4]:[D[0]+0.4,D[1]],1.07,1,Rt,!1)});{let u=T(ue[0],ue[1],2.1,0,ae,!1);u.corpo.scale.z=0.25,ut.push(T(ue[0],ue[1],Jn-2.1,2.1)),T(ue[0],ue[1],0.04,2.07,Rt,!1);let y=(ue[0][0]+ue[1][0])/2;T([y,302.5],[y,305.5],2.1,0,Rt,!1)}{let[u,y]=ea,M=Math.round((y[0]-u[0])/3.2),w=l("#f2f0ea",{roughness:0.5});for(let G=0;G<=M;G++){let X=z(0.01,0.01,1.05,w,6);X.position.set(p(u[0]+G*(y[0]-u[0])/M),0.525,m(u[1])-0.02),X.castShadow=!0,n.add(X)}T(u,y,0.05,1.05,w,!1);let D=T(u,y,1.3,1.1,l("#ffffff",{transparent:!0,opacity:0.1,side:Cn}),!1);D.corpo.scale.z=0.1,ut.push(D),[[50,304],[50,346]].forEach(()=>{})}{let u=d0();u.wrapS=u.wrapT=Ws,u.repeat.set(3,1);let y=zt(1.9,0.62,l("#fff",{map:u,roughness:0.4}));y.position.set(p(110),1.22,m(20)+_s/2+0.005),n.add(y)}let Pt=(u,y,M,w,D="#f7f6f2")=>{let G=new wt,X=l(D,{roughness:0.5});return _t.push(X),b(G,H(M,2.1,0.035,X,0.005),M/2,1.05,0),b(G,$t(z(0.012,0.012,0.12,x,8),"x"),M-0.08,1,0.03),b(G,$t(z(0.012,0.012,0.12,x,8),"x"),M-0.08,1,-0.03),G.position.set(u,0,y),G.rotation.y=w,ct(G),n.add(G),G},Me=[Pt(p(50),m(160),0.85,1.2,"#efe9df"),Pt(p(216),m(199),0.55,2),Pt(p(221),m(230),0.7,1),Pt(p(200),m(232),0.7,-1.1)],Yt=[],Lt=Ft(1.8,2.3,"#a8a9ab");Lt.traverse((u)=>{let y=u;if(y.isMesh)_t.push(y.material)}),Lt.position.set(p(270),0,m(342)),Yt.push(Lt);let he=Ft(1.4,2.3,"#f3f1ec");he.traverse((u)=>{let y=u;if(y.isMesh)_t.push(y.material)}),he.position.set(p(278),0,m(114)),Yt.push(he);{let u=new wt,y=H(0.8,0.02,0.22,l("#2e2a26"),0.01);y.position.y=0.42,y.rotation.z=1.2,u.add(y),[-1,1].forEach((M)=>{let w=vt(0.03,l("#d6a23a"),8);w.position.set(-0.05+M*0.02,0.06+(M+1)*0.32,0.08),u.add(w)}),u.position.set(p(322),0,m(160)),Yt.push(u)}{let u=new wt,y=z(0.17,0.14,0.25,l("#ef8a9c"),18);y.position.y=0.125,y.scale.x=1.6,u.add(y);let M=z(0.1,0.1,0.1,l("#7a1f3d"),16);M.position.set(0.12,0.2,0),u.add(M),u.position.set(p(150),0,m(208)),Yt.push(u)}for(let u=0;u<6;u++){let y=Wt(0.14,0.32+u%3*0.08,4);y.position.set(p(56+u*8),0,m(342.5)),Yt.push(y)}{let u=new wt,y=z(0.012,0.012,1.2,l("#d64a6a"),6);y.position.y=0.6,y.rotation.z=0.15,u.add(y);let M=z(0.12,0.14,0.05,l("#c9c9c9",{roughness:1}),14);M.position.y=0.03,u.add(M),u.position.set(p(178),0,m(310)),Yt.push(u)}{let u=new wt,y=z(0.06,0.08,0.22,l("#78c850",{transparent:!0,opacity:0.8}),14);y.position.y=0.11,u.add(y),u.position.set(p(178),0,m(322)),Yt.push(u)}{let u=new wt,y=Z(0.25,0.02,0.1,l("#fff"));y.position.set(0,1.35,0),u.add(y);let M=z(0.03,0.03,0.16,l("#8d6ad1"),10);M.position.set(0.05,1.44,0),u.add(M);let w=z(0.003,0.003,0.2,l("#2a7a3a"),4);w.position.set(-0.05,1.2,0),u.add(w),u.position.set(p(51)+0.07,0,m(120)),u.rotation.y=Math.PI/2,Yt.push(u)}{let u=new wt,y=zt(1.2,0.9,l("#fff",{transparent:!0,opacity:0}));u.add(y),Yt.push(u)}Yt.forEach((u)=>{ct(u),n.add(u)});let ye={"+z":0,"-z":Math.PI,"+x":Math.PI/2,"-x":-Math.PI/2},Pe=new Map,V=new Map,pt=new Map;ge.forEach((u)=>pt.set(u.id,[...pt.get(u.id)||[],u])),pt.forEach((u,y)=>{let M=u.reduce((G,X)=>G+p(X.x)+k(X.w)/2,0)/u.length,w=u.reduce((G,X)=>G+m(X.y)+k(X.d)/2,0)/u.length,D=new wt;D.position.set(M,0,w),D.userData.grupo=y,n.add(D),Pe.set(y,D),V.set(y,D.position.clone()),u.forEach((G)=>{let X=G.face==="+x"||G.face==="-x",lt=k(X?G.d:G.w),Ut=k(X?G.w:G.d),re=(xe[G.id]||((pe,te,De)=>{let Fe=new wt;return b(Fe,H(pe,De,te,f),0,De/2,0),Fe}))(lt,Ut,G.h,G);if(re.rotation.y=ye[G.face||"+z"],re.position.set(p(G.x)+k(G.w)/2-M,G.base||0,m(G.y)+k(G.d)/2-w),ct(re),G.id.startsWith("tapete"))re.traverse((pe)=>{pe.castShadow=!1});re.traverse((pe)=>{let te=pe;if(!te.isMesh)return;te.userData.movel=G.id,te.material=te.material.clone(),ht.set(G.id,[...ht.get(G.id)||[],te])}),D.add(re)}),ne.push(D)}),ht.get("cortina-sala")?.forEach((u)=>_t.push(u.material));let st=new wt;st.visible=!1,n.add(st);let dt=!1,Ct=En(4,256,(u)=>{let y=u.createLinearGradient(0,0,0,256);y.addColorStop(0,"#5f97d6"),y.addColorStop(0.55,"#a9c9ec"),y.addColorStop(1,"#e9eef0"),u.fillStyle=y,u.fillRect(0,0,4,256)}),Tt=2.8,Xt=-Tt*4-0.18;function Be(){if(dt)return;dt=!0;let u=(()=>{let le=7;return()=>(le=le*16807%2147483647)/2147483647})(),y=new jt(new Ys(1400,64).rotateX(-Math.PI/2),l("#8a9a6a",{roughness:1}));y.position.y=Xt-0.05,st.add(y);let M=new jt(new qn(26,34).rotateX(-Math.PI/2),l("#c9b9a3",{roughness:1}));M.position.set(ce.x+3,Xt,ce.z+24),M.receiveShadow=!0,st.add(M);for(let le=0;le<9;le++){let ze=new jt(new qn(0.08,4.6).rotateX(-Math.PI/2),l("#e7c84b"));ze.position.set(ce.x-6+le*2.6,Xt+0.01,ce.z+15),st.add(ze)}let w=["#d8d8d8","#f2f2f2","#9aa1a8","#b3262b","#2b2f36","#c9ccd0"];for(let le=0;le<14;le++){let ze=H(1.8,1.3,4.2,l(w[le%6],{metalness:0.4,roughness:0.35}),0.35);ze.position.set(ce.x-6+le%7*2.6+(le>6?0:0),Xt+0.65,ce.z+15+(le>6?9:0)),ze.castShadow=!0,st.add(ze)}let D=l("#eeeeea",{roughness:0.9}),G=l("#c4c6c4",{roughness:0.9}),X=(le,ze,Oe,He,oi,li=0,Tn=!0)=>{let Ge=new wt,ci=oi*Tt;b(Ge,Z(Oe,ci,He,D),0,ci/2,0),b(Ge,Z(Oe+0.1,Tt*1.3,He+0.1,G),0,Tt*0.65,0),b(Ge,Z(Oe*0.3,2.2,He*0.5,G),0,ci+1.1,0);for(let yn=0;yn<oi;yn++)for(let Nn=0;Nn<Math.floor(Oe/3.2);Nn++){let bi=-Oe/2+1.6+Nn*3.2,Ti=yn*Tt+1.5;if(b(Ge,Z(1.2,1.1,0.05,l("#55606b",{roughness:0.2,metalness:0.3})),bi,Ti,He/2+0.02),b(Ge,Z(1.2,1.1,0.05,l("#55606b",{roughness:0.2,metalness:0.3})),bi,Ti,-He/2-0.02),Tn&&Nn%2===0&&yn>0)b(Ge,Z(2.4,0.08,1,D),bi,yn*Tt,He/2+0.5),b(Ge,Z(2.4,1,0.04,l("#f4f4f2",{transparent:!0,opacity:0.55})),bi,yn*Tt+0.5,He/2+1)}return Ge.position.set(le,Xt,ze),Ge.rotation.y=li,Ge.traverse((yn)=>{if(yn.isMesh)yn.castShadow=!0,yn.receiveShadow=!0}),st.add(Ge),Ge},lt=Z(p(332)-p(46)+0.2,-Xt,m(350)-m(16)+0.2,D);lt.position.set((p(46)+p(332))/2,Xt/2-0.09,(m(16)+m(350))/2),lt.receiveShadow=!0,st.add(lt);for(let le=0;le<4;le++){let ze=Z(p(332)-p(46)+0.25,0.12,0.05,G);ze.position.set((p(46)+p(332))/2,Xt+(le+1)*Tt,m(350)+0.12),st.add(ze)}X(ce.x-21,ce.z+32,24,11,5,Math.PI/2),X(ce.x-22,ce.z+8,20,11,5,Math.PI/2),X(ce.x+26,ce.z-6,20,11,5,-Math.PI/2),X(ce.x-4,ce.z-26,22,11,5,Math.PI);let Ut=Z(70,2.2,0.2,l("#d9d6cf"));Ut.position.set(ce.x,Xt+1.1,ce.z+44),st.add(Ut);let re=l("#4f7d36",{roughness:1}),pe=l("#6b9a43",{roughness:1}),te=l("#6d4c35"),De=(le,ze,Oe=1)=>{let He=new wt;b(He,z(0.15*Oe,0.2*Oe,2.5*Oe,te,6),0,1.25*Oe,0),b(He,vt(1.6*Oe,u()>0.5?re:pe,8),0,3.2*Oe,0),He.position.set(le,Xt,ze),st.add(He)};for(let le=0;le<26;le++)De(ce.x-34+le*2.8,ce.z+47+u()*3,0.8+u()*0.6);for(let le=0;le<10;le++)De(ce.x-30+u()*10,ce.z-30+u()*60,0.9+u()*0.5);let Fe=new nn(1,1,1),en=700,Gn=300,sr=new qs(Fe,l("#f1ece2",{roughness:1}),en),Es=new qs(Fe,l("#b4593a",{roughness:1}),en),bs=new qs(Fe,l("#e3e2de",{roughness:0.9}),Gn),ki=new Re,rr=new Pn,oa=new F,la=new F,Kc=new _e;for(let le=0;le<en;le++){let ze=(u()-0.5)*Math.PI*1.7+(u()>0.25?0:Math.PI),Oe=60+u()*340,He=ce.x+Math.sin(ze)*Oe,oi=ce.z+Math.cos(ze)*Oe,li=5+u()*5,Tn=5+u()*6,Ge=3+Math.floor(u()*3)*2.8,ci=u()*Math.PI;rr.setFromAxisAngle(new F(0,1,0),ci),ki.compose(oa.set(He,Xt-6+Oe*0.02+Ge/2,oi),rr,la.set(li,Ge,Tn)),sr.setMatrixAt(le,ki),ki.compose(oa.set(He,Xt-6+Oe*0.02+Ge+0.25,oi),rr,la.set(li+0.6,0.5,Tn+0.6)),Es.setMatrixAt(le,ki)}for(let le=0;le<Gn;le++){let ze=(u()-0.5)*Math.PI*0.9,Oe=300+u()*900,He=ce.x+Math.sin(ze)*Oe,oi=ce.z+Math.cos(ze)*Oe,li=12+u()*14,Tn=12+u()*(Oe>700?55:30);ki.compose(oa.set(He,Xt-8+Tn/2+Oe*0.01,oi),rr.identity(),la.set(li,Tn,li*(0.7+u()*0.6))),bs.setMatrixAt(le,ki);let Ge=0.82+u()*0.15;bs.setColorAt(le,Kc.setRGB(Ge,Ge*(0.97+u()*0.04),Ge*0.96))}[sr,Es,bs].forEach((le)=>{if(le.instanceMatrix.needsUpdate=!0,le.instanceColor)le.instanceColor.needsUpdate=!0;st.add(le)});for(let le=0;le<16;le++){let ze=(u()-0.5)*Math.PI*1.6,Oe=140+u()*250,He=new jt(new fs(30+u()*40,12,8),l(u()>0.5?"#5f7f45":"#6f8c4f",{roughness:1}));He.scale.y=0.25,He.position.set(ce.x+Math.sin(ze)*Oe,Xt-6,ce.z+Math.cos(ze)*Oe),st.add(He)}let Ho=(le,ze,Oe,He)=>{let Tn=new je,Ge=[],ci=[];for(let Nn=0;Nn<=160;Nn++){let bi=-1300+Nn*2600/160,Ti=Nn/160,jc=ze*(0.55+0.25*Math.sin(Ti*9+He)+0.12*Math.sin(Ti*23+He*2)+0.08*Math.sin(Ti*57))*(1-Math.pow(Math.abs(Ti-0.5)*1.6,3));if(Ge.push(bi,Xt-20,0,bi,Xt+Math.max(10,jc),-12),Nn<160){let Gi=Nn*2;ci.push(Gi,Gi+2,Gi+1,Gi+1,Gi+2,Gi+3)}}Tn.setAttribute("position",new Ce(Ge,3)),Tn.setIndex(ci),Tn.computeVertexNormals();let yn=new jt(Tn,new Yn({color:Oe,roughness:1,side:Cn}));yn.position.set(ce.x,0,ce.z+le),st.add(yn)};Ho(1700,330,"#7189a6",0.3),Ho(1350,170,"#82977a",1.7)}let ke=!1,be=()=>{let u=ke&&!de;st.visible=u,se.visible=!u,n.background=u?Ct:null,n.fog=u?new Wr("#dfe7ee",260,2300):null,a.maxPolarAngle=u?1.56:1.35,a.maxDistance=u?60:30,e.shadowMap.needsUpdate=!0},Ln=new wt;n.add(Ln);let Un=new Yn({color:"#e0962e",transparent:!0,opacity:0.38}),ta=new ds({color:"#c47a12"}),mn=new wt;n.add(mn);let $n=new Map,xs=l("#a9784d",{roughness:0.55}),vi=l("#f2f1ec",{roughness:0.5}),kn=l("#8b8f98",{roughness:1,map:zi("#8b8f98")});function Qs(u){let y=new wt,M=u.l/100,w=u.p/100,D=u.a/100,G=(X,lt,Ut,re=S)=>b(y,z(0.018,0.018,Ut,re,8),X,Ut/2,lt);if(u.tipo==="mesa")b(y,H(M,0.035,w,xs,0.01),0,D-0.018,0),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([X,lt])=>G(X*(M/2-0.05),lt*(w/2-0.05),D-0.03));else if(u.tipo==="cadeira")b(y,H(M,0.05,w,kn,0.02),0,Math.min(0.47,D*0.5),0),b(y,H(M,D*0.45,0.04,kn,0.02),0,D*0.75,-w/2+0.03),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([X,lt])=>G(X*(M/2-0.04),lt*(w/2-0.04),Math.min(0.45,D*0.48)));else if(u.tipo==="estante"){[-1,1].forEach((X)=>b(y,Z(0.02,D,w,vi),X*(M/2-0.01),D/2,0));for(let X=0;X<=4;X++)b(y,Z(M,0.02,w,vi),0,0.02+X*(D-0.04)/4,0);b(y,Z(M,D,0.01,vi),0,D/2,-w/2)}else if(u.tipo==="tapete")b(y,H(M,0.012,w,l("#c9b89a",{roughness:1,map:Jc("#c9b89a","#a99673")}),0.004),0,0.006,0);else if(u.tipo==="cama")b(y,H(M,0.3,w,l("#3a3a3f"),0.02),0,0.15,0),b(y,H(M-0.04,0.18,w-0.04,l("#eeeae2"),0.05),0,0.39,0),b(y,Et(M,w*0.75,l("#7d8aa0",{side:Cn,roughness:0.8}),0.15),0,0.5,w*0.1);else if(u.tipo==="sofa")b(y,H(M,D*0.5,w,kn,0.04),0,D*0.25,0),b(y,H(M,D*0.5,0.18,kn,0.05),0,D*0.7,-w/2+0.09),[-1,1].forEach((X)=>b(y,H(0.14,D*0.7,w,kn,0.05),X*(M/2-0.07),D*0.35,0));else if(u.tipo==="armario")b(y,H(M,D,w,vi,0.01),0,D/2,0),b(y,Z(0.004,D-0.06,0.004,l("#ccc")),0,D/2,w/2+0.002),[-1,1].forEach((X)=>at(y,X*0.05,D*0.55,w/2+0.015,!0,0.14));else if(u.tipo==="fantasma"){let X=b(y,Z(M,D,w,new Yn({color:"#e0962e",transparent:!0,opacity:0.4})),0,D/2+0.005,0);X.castShadow=!1,b(y,new oo(new mo(new nn(M,D,w)),new ds({color:"#c47a12"})),0,D/2+0.005,0)}else b(y,H(M,D,w,xs,0.01),0,D/2,0);return y.position.set(u.x,0,u.z),y.rotation.y=u.rot||0,y.userData.extra=u.id,y.traverse((X)=>{if(X.userData.extra=u.id,X.isMesh&&u.tipo!=="fantasma")X.castShadow=!0,X.receiveShadow=!0}),y}let Hi=new Set(["balcao","pia-cozinha","box","vaso","pia-banheiro","tanque","varal-teto","armario-cozinha","guarda-roupa-escritorio","guarda-roupa-casal","quadro-branco","quadro-sala","quadro-quarto","cortina-sala","microondas","filtro","escorredor","fogao"]),tr=[["a porta de entrada",50,126,74,160],["a porta do banheiro",194,186,216,212],["a porta do escritório",208,202,236,232],["a porta do quarto",200,224,228,246],["a porta da varanda",60,294,150,314]],ys=(u)=>new In().setFromObject(u);function er(u,y){let M=ys(u);if(M.expandByVector(new F(-0.03,0,-0.03)),M.min.y>1.2)return"";for(let[D,G,X,lt,Ut]of tr)if(!(y.startsWith&&y.startsWith("tapete"))&&M.max.x>p(G)&&M.min.x<p(lt)&&M.max.z>m(X)&&M.min.z<m(Ut))return"Atrapalha "+D;for(let D of ot){let G=new In().setFromObject(D.corpo);if(G.min.y=0,G.intersectsBox(M))return"Bate na parede"}let w=[...[...Pe.entries()].map(([D,G])=>[D,G]),...[...$n.entries()].map(([D,G])=>[D,G])];for(let[D,G]of w){if(G===u||D.startsWith("tapete")||G.userData.extra&&vs.get(D)==="tapete")continue;let X=ys(G);if(X.min.y>1.2||X.max.y<0.05)continue;if(X.intersectsBox(M))return"Bate em "+(R(D)||"outro móvel")}return""}let vs=new Map,Ms=new Map,R=(u)=>Ms.get(u)||ge.find((y)=>y.id===u)?.nome,Y=[];[...Dt,ue].forEach(([u,y])=>{let M=p((u[0]+y[0])/2),w=m((u[1]+y[1])/2),D=u[0]===y[0],G=new F(M+(D?-1.4:0),0,w+(D?0:w>ce.z?-1.4:1.4)),X=new vo(16773596,0,6,0.75,0.8,1.2);X.position.set(M+(D?0.6:0),2.2,w+(D?0:w>ce.z?0.6:-0.6)),X.target.position.copy(G),n.add(X,X.target),Y.push(X)});let tt=_.map((u)=>{let y=new Ks(16766883,0,Math.max(4,k(Math.max(u.w,u.h))*1.8),1.6);return y.position.set(p(u.x+u.w/2),2.35,m(u.y+u.h/2)),n.add(y),y}),Q=n.children.find((u)=>u.isHemisphereLight),q=[];ht.get("criado")?.forEach((u)=>{let y=u.material;if(y.emissive&&Math.abs(y.emissiveIntensity-0.35)<0.01)q.push(y)});let yt=14,St=!1;function Bt(){let u=yt,y=Math.max(0,Math.sin(Math.PI*(u-6)/13)),M=u<6.3||u>18.7,w=Math.PI*(u-6)/13;if(d.position.set(ce.x-Math.cos(w)*10,1+y*12,ce.z+6-Math.sin(w)*2),d.intensity=M?0:(St?2.6:2.3)*Math.pow(y,0.45),d.color.set(y<0.35?"#ffb27a":"#fff2e0"),Q)Q.intensity=M?0.22:0.45+y*(St?0.7:0.85),Q.color.set(M?"#7f8fb5":"#ffffff");if(n.environmentIntensity=M?0.08:(St?0.85:0.55)*(0.35+0.65*y),tt.forEach((D)=>D.intensity=M?2.2:0),Y.forEach((D)=>D.intensity=M?0:(St?3.2:1.2)*y),q.forEach((D)=>{D.emissiveIntensity=M?1.6:0.35}),e.toneMappingExposure=M?0.95:St?1.12:1.05,n.background&&ke)n.background=M?kt:Ct;if(n.fog)n.fog.color.set(M?"#2b3448":"#dfe7ee");e.shadowMap.needsUpdate=!0,tn?.()}let kt=En(4,256,(u)=>{let y=u.createLinearGradient(0,0,0,256);y.addColorStop(0,"#0d1630"),y.addColorStop(0.6,"#2b3a5c"),y.addColorStop(1,"#4a4a5e"),u.fillStyle=y,u.fillRect(0,0,4,256)}),oe=ne.find((u)=>u.userData.piso)?.material;function fe(){e.setPixelRatio(Math.min(devicePixelRatio,St?2.5:1.75)),ra(),e.shadowMap.type=St?Yl:Ja,d.shadow.radius=St?7:3,d.shadow.blurSamples=16;let u=St?4096:2048;if(d.shadow.mapSize.x!==u)d.shadow.mapSize.set(u,u),d.shadow.map?.dispose(),d.shadow.map=null;if(oe)oe.roughness=St?0.14:0.35,oe.envMapIntensity=St?1.4:1;n.traverse((y)=>{let M=y;if(M.isMesh)[].concat(M.material).forEach((w)=>w.needsUpdate=!0)}),Bt()}let Gt=new Sn(new F(0,-1,0),qc+0.02),Se=!0,de=!1,Ee=!1,Qe=()=>{},Te="";function Vt(u=!1){let y=a.target,M=s.position,w=[y.x,y.z,M.x,M.z].map((X)=>X.toFixed(1)).join();if(!u&&w===Te)return!1;Te=w;let D=(X)=>{let lt=(y.x-X.seg.x)*X.seg.nx+(y.z-X.seg.z)*X.seg.nz,Ut=(M.x-X.seg.x)*X.seg.nx+(M.z-X.seg.z)*X.seg.nz;return lt*Ut<0&&Math.abs(Ut)>0.15},G=!1;if(ot.forEach((X)=>{let lt=D(X);if(lt!==!!X.cortada)X.cortada=lt,J(X,lt?Yc:Jn),G=!0}),qt.forEach((X)=>{let lt=D(X);if(lt!==!!X.cortada)X.cortada=lt,J(X,lt?Yc:1),G=!0}),ut.forEach((X)=>{let lt=D(X);if(lt!==!!X.cortada)X.cortada=lt,X.corpo.visible=!lt,X.topo.visible=X.comTopo&&!lt,G=!0}),bt.forEach((X)=>{let lt=!D(X);if(X.corpo.visible!==lt)X.corpo.visible=lt,G=!0}),G)e.shadowMap.needsUpdate=!0;return G}let cn=()=>{let u=de?Jn:Se?Jn:qc;if(ot.forEach((M)=>J(M,u)),qt.forEach((M)=>{M.cortada=!1,J(M,Math.min(1,u))}),ut.forEach((M)=>{M.cortada=!1,M.corpo.visible=u===Jn&&!de,M.topo.visible=M.comTopo&&M.corpo.visible}),bt.forEach((M)=>M.corpo.visible=u===Jn||de),ot.forEach((M)=>M.cortada=!1),!de&&Se&&!Ee)Vt(!0);let y=!de&&!Se?[Gt]:[];_t.forEach((M)=>{M.clippingPlanes=y,M.needsUpdate=!0}),Me.forEach((M)=>M.visible=!de),[Lt,he].forEach((M)=>M.visible=!de)},ie=null,dn=()=>{},gn=new bo,sn=new mt,fn=null,Ae=e.domElement,_n=!1,Kn=()=>{},Ie=null,bn=!1,xn=()=>{},$e=[],Ss=new wt;n.add(Ss);let na=new Sn(new F(0,1,0),0),ia=(u)=>{let y=Ae.getBoundingClientRect();sn.set((u.clientX-y.left)/y.width*2-1,-((u.clientY-y.top)/y.height)*2+1),gn.setFromCamera(sn,o)},Do=(u)=>{while(u){if(!u.visible)return!1;u=u.parent}return!0},Lo=()=>gn.intersectObjects([...ne,mn,...ot.map((u)=>u.corpo)],!0).find((u)=>Do(u.object)&&!(u.object.material?.transparent&&!u.object.userData.extra)),nr=(u,y,M,w)=>{let D=M==="movel"?V.get(y):new F;Kn({id:y,tipo:M,dx:+(u.position.x-D.x).toFixed(3),dz:+(u.position.z-D.z).toFixed(3),x:+u.position.x.toFixed(3),z:+u.position.z.toFixed(3),rot:+u.rotation.y.toFixed(4),colisao:er(u,y),fim:w})},Uo=(u,y)=>u.traverse((M)=>{let w=M.material;if(w&&w.emissive&&!Array.isArray(w))w.emissive.setHex(y)}),Mi=null,Si=0,ir=-0.1,Ei=null;Ae.addEventListener("pointerdown",(u)=>{if(fn={x:u.clientX,y:u.clientY,t:Date.now()},Ee){Mi={x:u.clientX,y:u.clientY,yaw:Si,pitch:ir};return}if(!_n||bn)return;ia(u);let y=Lo();if(!y)return;let M=y.object.userData.movel,w=y.object.userData.extra,D=w?"extra":"movel",G=w||M;if(!G)return;if(D==="movel"&&Hi.has(G)){Kn({id:G,tipo:D,dx:0,dz:0,x:0,z:0,rot:0,colisao:"",fixo:!0,fim:!0});return}let X=D==="movel"?Pe.get(G):$n.get(G);if(!X)return;let lt=new F;gn.ray.intersectPlane(na,lt),Ie={obj:X,id:G,tipo:D,off:X.position.clone().sub(lt)},h.enabled=!1,Ae.setPointerCapture(u.pointerId),nr(X,G,D,!1)}),Ae.addEventListener("pointermove",(u)=>{if(Ee&&Mi){Si=Mi.yaw-(u.clientX-Mi.x)*0.005,ir=Math.max(-1.2,Math.min(1.2,Mi.pitch-(u.clientY-Mi.y)*0.004)),tn();return}if(!Ie)return;ia(u);let y=new F;if(!gn.ray.intersectPlane(na,y))return;let M=(D)=>Math.round(D/0.02)*0.02;Ie.obj.position.x=M(y.x+Ie.off.x),Ie.obj.position.z=M(y.z+Ie.off.z);let w=er(Ie.obj,Ie.id);Uo(Ie.obj,w?9048080:6961664),e.shadowMap.needsUpdate=!0,tn(),nr(Ie.obj,Ie.id,Ie.tipo,!1)}),Ae.addEventListener("pointerup",(u)=>{if(Mi=null,Ie){let M=Ie;Ie=null,h.enabled=!Ee,Uo(M.obj,6961664),nr(M.obj,M.id,M.tipo,!0),fn=null;return}if(!fn||Math.hypot(u.clientX-fn.x,u.clientY-fn.y)>8||Date.now()-fn.t>600){fn=null;return}if(fn=null,ia(u),Ee){let M=new F;if(gn.ray.intersectPlane(na,M))Ei=new F(M.x,1.6,M.z);return}if(bn){let M=gn.intersectObjects([...ne,mn,...ot.map((D)=>D.corpo)],!0).find((D)=>Do(D.object));if(!M)return;if($e.length>=2)$e.length=0,Ss.clear();$e.push(M.point.clone());let w=new jt(new fs(0.035,12,10),new Oi({color:"#e0662e"}));if(w.position.copy(M.point),Ss.add(w),$e.length===2){let D=new Vr(new je().setFromPoints($e),new ds({color:"#e0662e",depthTest:!1}));D.renderOrder=9,Ss.add(D),xn(Math.round($e[0].distanceTo($e[1])*100))}else xn(null);tn();return}let y=Lo();if(!y||!(y.object.userData.movel||y.object.userData.piso))return;dn({movel:y.object.userData.movel,x:y.point.x*40+50,y:y.point.z*40+20})});let sa=null,ra=()=>{let{clientWidth:u,clientHeight:y}=t;e.setSize(u,y,!1),s.aspect=u/Math.max(1,y),s.updateProjectionMatrix();let M=u/Math.max(1,y),w=Math.max(8.9,7.6/M)/2;Object.assign(r,{left:-w*M,right:w*M,top:w,bottom:-w}),r.updateProjectionMatrix()},No=new ResizeObserver(ra);No.observe(t),ra();let aa=()=>{let u=Math.max(1,1.12/s.aspect);return{t:ce.clone().add(new F(0,0,0.2)),p:new F(ce.x-0.3*u,11.5*u,ce.z+7.2*u)}},Fo=aa();s.position.copy(Fo.p),a.target.copy(Fo.t),r.position.set(ce.x,20,ce.z),r.up.set(0,0,-1),r.lookAt(ce),c.target.copy(ce),cn(),e.shadowMap.needsUpdate=!0;let Oo=0,Bo=!0,ai=2,tn=()=>{ai=2};a.addEventListener("change",tn),c.addEventListener("change",tn),new ResizeObserver(tn).observe(t);let zo=()=>{if(!Bo)return;if(ie)ai=2;if(Ee)ie=null;if(ie&&!de){if(a.target.lerp(ie.t,0.12),s.position.lerp(ie.p,0.12),s.position.distanceTo(ie.p)<0.02)ie=null}if(ie&&de){if(c.target.lerp(ie.t,0.15),r.position.lerp(new F(ie.t.x,20,ie.t.z),0.15),r.zoom+=(ie.p.y-r.zoom)*0.15,r.updateProjectionMatrix(),Math.abs(r.zoom-ie.p.y)<0.01)ie=null}if(Ee){if(Ei){if(s.position.lerp(Ei,0.12),s.position.distanceTo(Ei)<0.02)Ei=null;ai=2}s.rotation.set(ir,Si,0,"YXZ")}else if(h.update())ai=2;if(ai>0&&!de&&Se&&!Ee&&Vt())ai=2;if(ai>0)ai--,e.render(n,o),Qe();Oo=requestAnimationFrame(zo)};return zo(),Bt(),{focar(u){let y=_.find((G)=>G.id===u);if(de){ie={t:y?new F(p(y.x+y.w/2),0,m(y.y+y.h/2)):ce.clone(),p:new F(0,y?Math.min(3.2,7/Math.max(k(y.w),k(y.h),1.6)):1,0)};return}if(!y){ie=aa();return}let M=new F(p(y.x+y.w/2),0,m(y.y+y.h/2)),w=Math.max(k(y.w),k(y.h),1.8),D=Math.max(1,0.9/s.aspect);ie={t:M,p:M.clone().add(new F(w*0.3*D,(3.2+w*1.7)*D,(2.2+w*1.4)*D))}},selecionar(u){if(sa)ht.get(sa)?.forEach((y)=>y.material.emissive?.setHex(0));if(sa=u,u)ht.get(u)?.forEach((y)=>y.material.emissive?.setHex(6961664));tn()},topo(u){let y=ht.get(u);if(!y?.length)return null;let M=new In;y.forEach((D)=>M.expandByObject(D));let w=M.getCenter(new F);return{x:w.x,y:Math.min(M.max.y,2.3),z:w.z}},onToque(u){dn=u},modo(u){de=u,ie=null,o=u?r:s,h=u?c:a,c.enabled=u,a.enabled=!u,d.castShadow=!u,cn(),be(),e.shadowMap.needsUpdate=!0,tn()},paredes(u){Se=u,cn(),e.shadowMap.needsUpdate=!0,tn()},paisagem(u){if(ke=u,u)Be();be(),tn()},vistaVaranda(){if(de)return;if(!ke)ke=!0,Be(),be();let u=new F(p(110),1.6,m(316));ie={t:u.clone().add(new F(0.3,0.45,4)),p:u}},aplicarLayout(u){Pe.forEach((y,M)=>{let w=V.get(M),D=u.moveis[M];y.position.set(w.x+(D?.dx||0),0,w.z+(D?.dz||0)),y.rotation.y=D?.rot||0}),mn.clear(),$n.clear(),vs.clear(),Ms.clear(),u.extras.forEach((y)=>{let M=Qs(y);mn.add(M),$n.set(y.id,M),vs.set(y.id,y.tipo),Ms.set(y.id,y.nome)}),e.shadowMap.needsUpdate=!0,tn()},editar(u){if(_n=u,!u)Ie=null},onEditar(u){Kn=u},girar(u,y){let M=y==="movel"?Pe.get(u):$n.get(u);if(!M)return;M.rotation.y=(M.rotation.y+Math.PI/2)%(Math.PI*2),e.shadowMap.needsUpdate=!0,tn(),nr(M,u,y,!0)},trena(u){bn=u,$e.length=0,Ss.clear(),xn(null),tn()},onTrena(u){xn=u},trenaMeio(){return $e.length===2?{x:($e[0].x+$e[1].x)/2,y:($e[0].y+$e[1].y)/2+0.08,z:($e[0].z+$e[1].z)/2}:null},passeio(u,y){if(u===Ee)return;if(Ee=u,ie=null,u){if(de)de=!1,o=s,h=a,c.enabled=!1;if(!y||y==="sala"||y==="jantar")s.position.set(2.5,1.6,3),Si=Math.PI;else{let M=_.find((w)=>w.id===y)||_[3];s.position.set(p(M.x+M.w/2),1.6,m(M.y+M.h/2)),Si=Math.atan2(s.position.x-ce.x,s.position.z-ce.z)}ir=-0.12,a.enabled=!1,s.fov=62,s.near=0.05,s.updateProjectionMatrix(),cn(),ot.forEach((M)=>J(M,Jn)),ut.forEach((M)=>{M.corpo.visible=!0}),bt.forEach((M)=>M.corpo.visible=!0)}else{s.fov=32,s.near=0.1,s.updateProjectionMatrix(),s.rotation.set(0,0,0),a.enabled=!0;let M=aa();s.position.copy(M.p),a.target.copy(M.t),s.lookAt(M.t),cn()}e.shadowMap.needsUpdate=!0,tn()},andar(u){if(!Ee)return;let y=new F(-Math.sin(Si),0,-Math.cos(Si));Ei=s.position.clone().addScaledVector(y,u),Ei.y=1.6,tn()},foto(u){St=u,fe()},hora(u){yt=u,Bt()},longe(){return de?r.zoom<1.5:Ee?!1:s.position.distanceTo(a.target)>9},projetar(u,y,M){let w=new F(u,y,M).project(o);return{x:(w.x+1)/2*t.clientWidth,y:(1-w.y)/2*t.clientHeight,ok:w.z<1}},onMudou(u){Qe=u,tn()},destruir(){Bo=!1,cancelAnimationFrame(Oo),No.disconnect(),a.dispose(),c.dispose(),i.dispose(),e.dispose(),n.traverse((u)=>{u.geometry?.dispose()}),e.domElement.remove()}}}export{R0 as criarCena};
