import{M as Ha,A as pd}from"./AudioController-UQGLG1oi.js";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vc="160",Vr={ROTATE:0,DOLLY:1,PAN:2},md=0,fl=1,gd=2,wf=1,Ef=2,jn=3,mi=0,Zt=1,Bt=2,hi=0,Ps=1,ho=2,hl=3,dl=4,vd=5,Di=100,_d=101,yd=102,pl=103,ml=104,xd=200,Md=201,bd=202,Sd=203,Wa=204,Xa=205,wd=206,Ed=207,Td=208,Ad=209,Cd=210,Rd=211,Pd=212,Ld=213,Id=214,Dd=0,Ud=1,Nd=2,fr=3,Od=4,Fd=5,Bd=6,kd=7,Tf=0,zd=1,Vd=2,di=0,Gd=1,Hd=2,Wd=3,Xd=4,qd=5,jd=6,Af=300,Us=301,Ns=302,qa=303,ja=304,Tr=306,Ya=1e3,Pn=1001,$a=1002,$t=1003,gl=1004,Gr=1005,xn=1006,Yd=1007,po=1008,pi=1009,$d=1010,Kd=1011,_c=1012,Cf=1013,ai=1014,ci=1015,mo=1016,Rf=1017,Pf=1018,ki=1020,Zd=1021,Ln=1023,Jd=1024,Qd=1025,zi=1026,Os=1027,ep=1028,Lf=1029,tp=1030,If=1031,Df=1033,Hr=33776,Wr=33777,Xr=33778,qr=33779,vl=35840,_l=35841,yl=35842,xl=35843,Uf=36196,Ml=37492,bl=37496,Sl=37808,wl=37809,El=37810,Tl=37811,Al=37812,Cl=37813,Rl=37814,Pl=37815,Ll=37816,Il=37817,Dl=37818,Ul=37819,Nl=37820,Ol=37821,jr=36492,Fl=36494,Bl=36495,np=36283,kl=36284,zl=36285,Vl=36286,Nf=3e3,Vi=3001,ip=3200,sp=3201,Of=0,op=1,Sn="",Ft="srgb",Zn="srgb-linear",yc="display-p3",Ar="display-p3-linear",hr="linear",pt="srgb",dr="rec709",pr="p3",rs=7680,Gl=519,rp=512,ap=513,cp=514,Ff=515,lp=516,up=517,fp=518,hp=519,Hl=35044,Wl="300 es",Ka=1035,$n=2e3,mr=2001;class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const no=Math.PI/180,go=180/Math.PI;function zs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function io(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return io(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function bp(i){i!==void 0&&(Xl=i);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(i){return i*no}function wp(i){return i*go}function Za(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),u=r((e+n)/2),h=o((e-n)/2),f=r((e-n)/2),d=o((n-e)/2),v=r((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jn={DEG2RAD:no,RAD2DEG:go,generateUUID:zs,clamp:Rt,euclideanModulo:xc,mapLinear:dp,inverseLerp:pp,lerp:io,damp:mp,pingpong:gp,smoothstep:vp,smootherstep:_p,randInt:yp,randFloat:xp,randFloatSpread:Mp,seededRandom:bp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Za,ceilPowerOfTwo:Ep,floorPowerOfTwo:gr,setQuaternionFromProperEuler:Tp,normalize:Xt,denormalize:ws};class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,n,s,o,r,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],g=s[0],m=s[3],p=s[6],y=s[1],_=s[4],x=s[7],S=s[2],b=s[5],T=s[8];return o[0]=r*g+a*y+c*S,o[3]=r*m+a*_+c*b,o[6]=r*p+a*x+c*T,o[1]=l*g+u*y+h*S,o[4]=l*m+u*_+h*b,o[7]=l*p+u*x+h*T,o[2]=f*g+d*y+v*S,o[5]=f*m+d*_+v*b,o[8]=f*p+d*x+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*r*u-t*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*r-a*l,f=a*c-u*o,d=l*o-r*c,v=t*h+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=h*g,e[1]=(s*l-u*n)*g,e[2]=(a*n-s*r)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*o-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*o)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yr.makeScale(e,t)),this}rotate(e){return this.premultiply(Yr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new Ke;function Bf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){const i=vr("canvas");return i.style.display="block",i}const ql={};function so(i){i in ql||(ql[i]=!0,console.warn(i))}const jl=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yl=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lo={[Zn]:{transfer:hr,primaries:dr,toReference:i=>i,fromReference:i=>i},[Ft]:{transfer:pt,primaries:dr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ar]:{transfer:hr,primaries:pr,toReference:i=>i.applyMatrix3(Yl),fromReference:i=>i.applyMatrix3(jl)},[yc]:{transfer:pt,primaries:pr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Yl),fromReference:i=>i.applyMatrix3(jl).convertLinearToSRGB()}},Cp=new Set([Zn,Ar]),at={enabled:!0,_workingColorSpace:Zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Cp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Lo[e].toReference,s=Lo[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Lo[i].primaries},getTransfer:function(i){return i===Sn?hr:Lo[i].transfer}};function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let as;class kf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=vr("canvas")),as.width=e.width,as.height=e.height;const n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ls(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rp=0;class zf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=zs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Kr(s[r].image)):o.push(Kr(s[r]))}else o=Kr(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function Kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pp=0;class nn extends Qi{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=Pn,s=Pn,o=xn,r=po,a=Ln,c=pi,l=nn.DEFAULT_ANISOTROPY,u=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=zs(),this.name="",this.source=new zf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Vi?Ft:Sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ft?Vi:Nf}set encoding(e){so("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Vi?Ft:Sn}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Af;nn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,n=0,s=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],v=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,S=(p+1)/2,b=(u+f)/4,T=(h+g)/4,E=(v+m)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=b/n,o=T/n):x>S?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=b/s,o=E/s):S<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),n=T/o,s=E/o),this.set(n,s,o,t),this}let y=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lp extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const s={width:e,height:t,depth:1};n.encoding!==void 0&&(so("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Vi?Ft:Sn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new zf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Lp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vf extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ip extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=o[r+0],d=o[r+1],v=o[r+2],g=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==v){let m=1-a;const p=c*f+l*d+u*v+h*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const S=Math.sqrt(_),b=Math.atan2(S,p*y);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const x=a*y;if(c=c*m+f*x,l=l*m+d*x,u=u*m+v*x,h=h*m+g*x,m===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=o[r],f=o[r+1],d=o[r+2],v=o[r+3];return e[t]=a*v+u*h+c*d-l*f,e[t+1]=c*v+u*f+l*h-a*d,e[t+2]=l*v+u*d+a*f-c*h,e[t+3]=u*v-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(o/2),f=c(n/2),d=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"YZX":this._x=f*u*h+l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h-f*d*v;break;case"XZY":this._x=f*u*h-l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),o=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(o),n*Math.cos(o),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,n=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),u=2*(a*t-o*s),h=2*(o*n-r*t);return this.x=t+c*l+r*h-a*u,this.y=n+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zr.copy(this).projectOnVector(e),this.sub(Zr)}reflect(e){return this.sub(Zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new B,$l=new Wt;class es{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,En):En.fromBufferAttribute(o,r),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Do.subVectors(this.max,qs),cs.subVectors(e.a,qs),ls.subVectors(e.b,qs),us.subVectors(e.c,qs),ei.subVectors(ls,cs),ti.subVectors(us,ls),Ai.subVectors(cs,us);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Ai.z,Ai.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Ai.z,0,-Ai.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Ai.y,Ai.x,0];return!Jr(t,cs,ls,us,Do)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,cs,ls,us,Do))?!1:(Uo.crossVectors(ei,ti),t=[Uo.x,Uo.y,Uo.z],Jr(t,cs,ls,us,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new B,new B,new B,new B,new B,new B,new B,new B],En=new B,Io=new es,cs=new B,ls=new B,us=new B,ei=new B,ti=new B,Ai=new B,qs=new B,Do=new B,Uo=new B,Ci=new B;function Jr(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ci.fromArray(i,o);const a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Dp=new es,js=new B,Qr=new B;class ts{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Qr)),this.expandByPoint(js.copy(e.center).sub(Qr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new B,ea=new B,No=new B,ni=new B,ta=new B,Oo=new B,na=new B;class Cr{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ea.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ea);const o=e.distanceTo(t)*.5,r=-this.direction.dot(No),a=ni.dot(this.direction),c=-ni.dot(No),l=ni.lengthSq(),u=Math.abs(1-r*r);let h,f,d,v;if(u>0)if(h=r*c-a,f=r*a-c,v=o*u,h>=0)if(f>=-v)if(f<=v){const g=1/u;h*=g,f*=g,d=h*(h+r*f+2*a)+f*(r*h+f+2*c)+l}else f=o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f=-o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-v?(h=Math.max(0,-(-r*o+a)),f=h>0?-o:Math.min(Math.max(-o,-c),o),d=-h*h+f*(f+2*c)+l):f<=v?(h=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(h=Math.max(0,-(r*o+a)),f=h>0?o:Math.min(Math.max(-o,-c),o),d=-h*h+f*(f+2*c)+l);else f=r>0?-o:o,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ea).addScaledVector(No,f),d}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,o){ta.subVectors(t,e),Oo.subVectors(n,e),na.crossVectors(ta,Oo);let r=this.direction.dot(na),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ni.subVectors(this.origin,e);const c=a*this.direction.dot(Oo.crossVectors(ni,Oo));if(c<0)return null;const l=a*this.direction.dot(ta.cross(ni));if(l<0||c+l>r)return null;const u=-a*ni.dot(na);return u<0?null:this.at(u/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,o,r,a,c,l,u,h,f,d,v,g,m){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,u,h,f,d,v,g,m)}set(e,t,n,s,o,r,a,c,l,u,h,f,d,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),o=1/fs.setFromMatrixColumn(e,1).length(),r=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const f=r*u,d=r*h,v=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+v*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=v+d*l,t[10]=r*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f+g*a,t[4]=v*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*u,t[9]=-a,t[2]=d*a-v,t[6]=g+f*a,t[10]=r*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f-g*a,t[4]=-r*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=r*u,t[9]=g-f*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){const f=r*u,d=r*h,v=a*u,g=a*h;t[0]=c*u,t[4]=v*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-v,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){const f=r*c,d=r*l,v=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=v*h+d,t[1]=h,t[5]=r*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+v,t[10]=f-g*h}else if(e.order==="XZY"){const f=r*c,d=r*l,v=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=r*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Np)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),Fo.crossVectors(rn,ii),s[0]=ii.x,s[4]=Fo.x,s[8]=rn.x,s[1]=ii.y,s[5]=Fo.y,s[9]=rn.y,s[2]=ii.z,s[6]=Fo.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],g=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],S=n[15],b=s[0],T=s[4],E=s[8],M=s[12],w=s[1],A=s[5],C=s[9],L=s[13],R=s[2],D=s[6],U=s[10],k=s[14],V=s[3],F=s[7],z=s[11],X=s[15];return o[0]=r*b+a*w+c*R+l*V,o[4]=r*T+a*A+c*D+l*F,o[8]=r*E+a*C+c*U+l*z,o[12]=r*M+a*L+c*k+l*X,o[1]=u*b+h*w+f*R+d*V,o[5]=u*T+h*A+f*D+d*F,o[9]=u*E+h*C+f*U+d*z,o[13]=u*M+h*L+f*k+d*X,o[2]=v*b+g*w+m*R+p*V,o[6]=v*T+g*A+m*D+p*F,o[10]=v*E+g*C+m*U+p*z,o[14]=v*M+g*L+m*k+p*X,o[3]=y*b+_*w+x*R+S*V,o[7]=y*T+_*A+x*D+S*F,o[11]=y*E+_*C+x*U+S*z,o[15]=y*M+_*L+x*k+S*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+o*c*h-s*l*h-o*a*f+n*l*f+s*a*d-n*c*d)+g*(+t*c*d-t*l*f+o*r*f-s*r*d+s*l*u-o*c*u)+m*(+t*l*h-t*a*d-o*r*h+n*r*d+o*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*r*h-n*r*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],g=e[13],m=e[14],p=e[15],y=h*m*l-g*f*l+g*c*d-a*m*d-h*c*p+a*f*p,_=v*f*l-u*m*l-v*c*d+r*m*d+u*c*p-r*f*p,x=u*g*l-v*h*l+v*a*d-r*g*d-u*a*p+r*h*p,S=v*h*c-u*g*c-v*a*f+r*g*f+u*a*m-r*h*m,b=t*y+n*_+s*x+o*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=y*T,e[1]=(g*f*o-h*m*o-g*s*d+n*m*d+h*s*p-n*f*p)*T,e[2]=(a*m*o-g*c*o+g*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(h*c*o-a*f*o-h*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=_*T,e[5]=(u*m*o-v*f*o+v*s*d-t*m*d-u*s*p+t*f*p)*T,e[6]=(v*c*o-r*m*o-v*s*l+t*m*l+r*s*p-t*c*p)*T,e[7]=(r*f*o-u*c*o+u*s*l-t*f*l-r*s*d+t*c*d)*T,e[8]=x*T,e[9]=(v*h*o-u*g*o-v*n*d+t*g*d+u*n*p-t*h*p)*T,e[10]=(r*g*o-v*a*o+v*n*l-t*g*l-r*n*p+t*a*p)*T,e[11]=(u*a*o-r*h*o-u*n*l+t*h*l+r*n*d-t*a*d)*T,e[12]=S*T,e[13]=(u*g*s-v*h*s+v*n*f-t*g*f-u*n*m+t*h*m)*T,e[14]=(v*a*s-r*g*s-v*n*c+t*g*c+r*n*m-t*a*m)*T,e[15]=(r*h*s-u*a*s+u*n*c-t*h*c-r*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,u=r+r,h=a+a,f=o*l,d=o*u,v=o*h,g=r*u,m=r*h,p=a*h,y=c*l,_=c*u,x=c*h,S=n.x,b=n.y,T=n.z;return s[0]=(1-(g+p))*S,s[1]=(d+x)*S,s[2]=(v-_)*S,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(v+_)*T,s[9]=(m-y)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=fs.set(s[0],s[1],s[2]).length();const r=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);const l=1/o,u=1/r,h=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=$n){const c=this.elements,l=2*o/(t-e),u=2*o/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let d,v;if(a===$n)d=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===mr)d=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=$n){const c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(r-o),f=(t+e)*l,d=(n+s)*u;let v,g;if(a===$n)v=(r+o)*h,g=-2*h;else if(a===mr)v=o*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const fs=new B,Tn=new dt,Up=new B(0,0,0),Np=new B(1,1,1),ii=new B,Fo=new B,rn=new B,Kl=new dt,Zl=new Wt;class Rr{constructor(e=0,t=0,n=0,s=Rr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rr.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Op=0;const Jl=new B,hs=new Wt,Wn=new dt,Bo=new B,Ys=new B,Fp=new B,Bp=new Wt,Ql=new B(1,0,0),eu=new B(0,1,0),tu=new B(0,0,1),kp={type:"added"},zp={type:"removed"};class ut extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new B,t=new Rr,n=new Wt,s=new B(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ke}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ys,Bo,this.up):Wn.lookAt(Bo,Ys,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Wn),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(kp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++){const o=t[n];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++){const a=s[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(e.shapes,h)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){const a=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),h=r(e.shapes),f=r(e.skeletons),d=r(e.animations),v=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ut.DEFAULT_UP=new B(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new B,Xn=new B,ia=new B,qn=new B,ds=new B,ps=new B,nu=new B,sa=new B,oa=new B,ra=new B;let ko=!1;class Rn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){An.subVectors(s,t),Xn.subVectors(n,t),ia.subVectors(e,t);const r=An.dot(An),a=An.dot(Xn),c=An.dot(ia),l=Xn.dot(Xn),u=Xn.dot(ia),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,v=(r*u-a*c)*f;return o.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(e,t,n,s,o,r,a,c){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),this.getInterpolation(e,t,n,s,o,r,a,c)}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,qn.x),c.addScaledVector(r,qn.y),c.addScaledVector(a,qn.z),c)}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Xn.subVectors(e,t),An.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),An.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,o){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}getInterpolation(e,t,n,s,o){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;ds.subVectors(s,n),ps.subVectors(o,n),sa.subVectors(e,n);const c=ds.dot(sa),l=ps.dot(sa);if(c<=0&&l<=0)return t.copy(n);oa.subVectors(e,s);const u=ds.dot(oa),h=ps.dot(oa);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),t.copy(n).addScaledVector(ds,r);ra.subVectors(e,o);const d=ds.dot(ra),v=ps.dot(ra);if(v>=0&&d<=v)return t.copy(o);const g=d*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(ps,a);const m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return nu.subVectors(o,s),a=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(nu,a);const p=1/(m+g+f);return r=g*p,a=f*p,t.copy(n).addScaledVector(ds,r).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},zo={h:0,s:0,l:0};function aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=xc(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=aa(r,o,e+1/3),this.g=aa(r,o,e),this.b=aa(r,o,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return at.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Rt(Vt.r*255,0,255))*65536+Math.round(Rt(Vt.g*255,0,255))*256+Math.round(Rt(Vt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,o=Vt.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ft){at.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(zo);const n=io(si.h,zo.h,t),s=io(si.s,zo.s,t),o=io(si.l,zo.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Fe;Fe.NAMES=Gf;let Vp=0;class ns extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ps,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Jt extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new B,Vo=new De;class Gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),o=Xt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}}class Hf extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wf extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Gp=0;const mn=new dt,ca=new ut,ms=new B,an=new es,$s=new es,Dt=new B;class _t extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?Wf:Hf)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ke().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ze(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];an.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(an.min,$s.min),an.expandByPoint(Dt),Dt.addVectors(an.max,$s.max),an.expandByPoint(Dt)):(an.expandByPoint($s.min),an.expandByPoint($s.max))}an.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)Dt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dt.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(e,l),Dt.add(ms)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,s=t.position.array,o=t.normal.array,r=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let w=0;w<a;w++)l[w]=new B,u[w]=new B;const h=new B,f=new B,d=new B,v=new De,g=new De,m=new De,p=new B,y=new B;function _(w,A,C){h.fromArray(s,w*3),f.fromArray(s,A*3),d.fromArray(s,C*3),v.fromArray(r,w*2),g.fromArray(r,A*2),m.fromArray(r,C*2),f.sub(h),d.sub(h),g.sub(v),m.sub(v);const L=1/(g.x*m.y-m.x*g.y);isFinite(L)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(L),y.copy(d).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(L),l[w].add(p),l[A].add(p),l[C].add(p),u[w].add(y),u[A].add(y),u[C].add(y))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let w=0,A=x.length;w<A;++w){const C=x[w],L=C.start,R=C.count;for(let D=L,U=L+R;D<U;D+=3)_(n[D+0],n[D+1],n[D+2])}const S=new B,b=new B,T=new B,E=new B;function M(w){T.fromArray(o,w*3),E.copy(T);const A=l[w];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(E,A);const L=b.dot(u[w])<0?-1:1;c[w*4]=S.x,c[w*4+1]=S.y,c[w*4+2]=S.z,c[w*4+3]=L}for(let w=0,A=x.length;w<A;++w){const C=x[w],L=C.start,R=C.count;for(let D=L,U=L+R;D<U;D+=3)M(n[D+0]),M(n[D+1]),M(n[D+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,o=new B,r=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){const v=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[v++]=l[d++]}return new Gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const o=e.morphAttributes;for(const l in o){const u=[],h=o[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const iu=new dt,Ri=new Cr,Go=new ts,su=new B,gs=new B,vs=new B,_s=new B,la=new B,Ho=new B,Wo=new De,Xo=new De,qo=new De,ou=new B,ru=new B,au=new B,jo=new B,Yo=new B;class lt extends ut{constructor(e=new _t,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Ho.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(la.fromBufferAttribute(h,e),r?Ho.addScaledVector(la,u):Ho.addScaledVector(la.sub(t),u))}t.add(Ho)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(o),Ri.copy(e.ray).recast(e.near),!(Go.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Go,su)===null||Ri.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(o).invert(),Ri.copy(e.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=r[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,S=_;x<S;x+=3){const b=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);s=$o(this,p,e,n,l,u,h,b,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=$o(this,r,e,n,l,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=r[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,S=_;x<S;x+=3){const b=x,T=x+1,E=x+2;s=$o(this,p,e,n,l,u,h,b,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const y=m,_=m+1,x=m+2;s=$o(this,r,e,n,l,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Hp(i,e,t,n,s,o,r,a){let c;if(e.side===Zt?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===mi,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:i}}function $o(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,gs),i.getVertexPosition(c,vs),i.getVertexPosition(l,_s);const u=Hp(i,e,t,n,gs,vs,_s,jo);if(u){s&&(Wo.fromBufferAttribute(s,a),Xo.fromBufferAttribute(s,c),qo.fromBufferAttribute(s,l),u.uv=Rn.getInterpolation(jo,gs,vs,_s,Wo,Xo,qo,new De)),o&&(Wo.fromBufferAttribute(o,a),Xo.fromBufferAttribute(o,c),qo.fromBufferAttribute(o,l),u.uv1=Rn.getInterpolation(jo,gs,vs,_s,Wo,Xo,qo,new De),u.uv2=u.uv1),r&&(ou.fromBufferAttribute(r,a),ru.fromBufferAttribute(r,c),au.fromBufferAttribute(r,l),u.normal=Rn.getInterpolation(jo,gs,vs,_s,ou,ru,au,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new B,materialIndex:0};Rn.getNormal(gs,vs,_s,h.normal),u.face=h}return u}class Nn extends _t{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let f=0,d=0;v("z","y","x",-1,-1,n,t,e,r,o,0),v("z","y","x",1,-1,n,t,-e,r,o,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,o,4),v("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function v(g,m,p,y,_,x,S,b,T,E,M){const w=x/T,A=S/E,C=x/2,L=S/2,R=b/2,D=T+1,U=E+1;let k=0,V=0;const F=new B;for(let z=0;z<U;z++){const X=z*A-L;for(let W=0;W<D;W++){const O=W*w-C;F[g]=O*y,F[m]=X*_,F[p]=R,l.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[p]=b>0?1:-1,u.push(F.x,F.y,F.z),h.push(W/T),h.push(1-z/E),k+=1}}for(let z=0;z<E;z++)for(let X=0;X<T;X++){const W=f+X+D*z,O=f+X+D*(z+1),K=f+(X+1)+D*(z+1),ie=f+(X+1)+D*z;c.push(W,O,ie),c.push(O,K,ie),V+=6}a.addGroup(d,V,M),d+=V,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=Fs(i[t]);for(const s in n)e[s]=n[s]}return e}function Wp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xf(i){return i.getRenderTarget()===null?i.outputColorSpace:at.workingColorSpace}const Xp={clone:Fs,merge:qt};var qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class qf extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class cn extends qf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,xs=1;class Yp extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(ys,xs,e,t);s.layers=this.layers,this.add(s);const o=new cn(ys,xs,e,t);o.layers=this.layers,this.add(o);const r=new cn(ys,xs,e,t);r.layers=this.layers,this.add(r);const a=new cn(ys,xs,e,t);a.layers=this.layers,this.add(a);const c=new cn(ys,xs,e,t);c.layers=this.layers,this.add(c);const l=new cn(ys,xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(const l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class jf extends nn{constructor(e,t,n,s,o,r,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Us,super(e,t,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $p extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(so("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Vi?Ft:Sn),this.texture=new jf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),o=new Fn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:hi});o.uniforms.tEquirect.value=t;const r=new lt(s,o),a=t.minFilter;return t.minFilter===po&&(t.minFilter=xn),new Yp(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const ua=new B,Kp=new B,Zp=new Ke;class Li{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ua.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zp.getNormalMatrix(e),s=this.coplanarPoint(ua).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new ts,Ko=new B;class bc{constructor(e=new Li,t=new Li,n=new Li,s=new Li,o=new Li,r=new Li){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],v=s[9],g=s[10],m=s[11],p=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-o,f-l,m-d,x-p).normalize(),n[1].setComponents(c+o,f+l,m+d,x+p).normalize(),n[2].setComponents(c+r,f+u,m+v,x+y).normalize(),n[3].setComponents(c-r,f-u,m-v,x-y).normalize(),n[4].setComponents(c-a,f-h,m-g,x-_).normalize(),t===$n)n[5].setComponents(c+a,f+h,m+g,x+_).normalize();else if(t===mr)n[5].setComponents(a,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Jp(i,e){const t=e.isWebGL2,n=new WeakMap;function s(l,u){const h=l.array,f=l.usage,d=h.byteLength,v=i.createBuffer();i.bindBuffer(u,v),i.bufferData(u,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function o(l,u,h){const f=u.array,d=u._updateRange,v=u.updateRanges;if(i.bindBuffer(h,l),d.count===-1&&v.length===0&&i.bufferSubData(h,0,f),v.length!==0){for(let g=0,m=v.length;g<m;g++){const p=v[g];t?i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);if(h===void 0)n.set(l,s(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:c}}class So extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const y=p*f-r;for(let _=0;_<l;_++){const x=_*h-o;v.push(x,-y,0),g.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),S=y+1+l*(p+1),b=y+1+l*p;d.push(_,x,b),d.push(x,S,b)}this.setIndex(d),this.setAttribute("position",new Ze(v,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.widthSegments,e.heightSegments)}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,bm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Lm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Qm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,p0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_g=`#define NORMAL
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
}`,yg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xg=`#define PHONG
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
}`,Mg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Rg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Lg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qe={alphahash_fragment:Qp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:om,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:cm,begin_vertex:lm,beginnormal_vertex:um,bsdfs:fm,iridescence_fragment:hm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:vm,color_fragment:_m,color_pars_fragment:ym,color_pars_vertex:xm,color_vertex:Mm,common:bm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Pm,envmap_fragment:Lm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Dm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Nm,fog_vertex:Om,fog_pars_vertex:Fm,fog_fragment:Bm,fog_pars_fragment:km,gradientmap_pars_fragment:zm,lightmap_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:jm,lights_toon_pars_fragment:Ym,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Qm,lights_fragment_maps:e0,lights_fragment_end:t0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:o0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:c0,map_particle_pars_fragment:l0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphcolor_vertex:h0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:v0,normal_pars_fragment:_0,normal_pars_vertex:y0,normal_vertex:x0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:C0,project_vertex:R0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:N0,shadowmap_vertex:O0,shadowmask_pars_fragment:F0,skinbase_vertex:B0,skinning_pars_vertex:k0,skinning_vertex:z0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:j0,uv_pars_fragment:Y0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:Z0,background_vert:J0,background_frag:Q0,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:og,distanceRGBA_vert:rg,distanceRGBA_frag:ag,equirect_vert:cg,equirect_frag:lg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:hg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:vg,meshnormal_vert:_g,meshnormal_frag:yg,meshphong_vert:xg,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Pg,sprite_frag:Lg},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Un={basic:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:qt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:qt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:qt([Ae.points,Ae.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:qt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:qt([Ae.common,Ae.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:qt([Ae.sprite,Ae.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:qt([Ae.common,Ae.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:qt([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Un.physical={uniforms:qt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Zo={r:0,b:0,g:0};function Ig(i,e,t,n,s,o,r){const a=new Fe(0);let c=o===!0?0:1,l,u,h=null,f=0,d=null;function v(m,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?g(a,c):_&&_.isColor&&(g(_,1),y=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Tr)?(u===void 0&&(u=new lt(new Nn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Fs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new lt(new So(2,2),new Fn({name:"BackgroundMaterial",uniforms:Fs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,p){m.getRGB(Zo,Xf(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,p,r)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:v}}function Dg(i,e,t,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),o=n.isWebGL2?null:e.get("OES_vertex_array_object"),r=n.isWebGL2||o!==null,a={},c=m(null);let l=c,u=!1;function h(R,D,U,k,V){let F=!1;if(r){const z=g(k,U,D);l!==z&&(l=z,d(l.object)),F=p(R,k,U,V),F&&y(R,k,U,V)}else{const z=D.wireframe===!0;(l.geometry!==k.id||l.program!==U.id||l.wireframe!==z)&&(l.geometry=k.id,l.program=U.id,l.wireframe=z,F=!0)}V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(F||u)&&(u=!1,E(R,D,U,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function f(){return n.isWebGL2?i.createVertexArray():o.createVertexArrayOES()}function d(R){return n.isWebGL2?i.bindVertexArray(R):o.bindVertexArrayOES(R)}function v(R){return n.isWebGL2?i.deleteVertexArray(R):o.deleteVertexArrayOES(R)}function g(R,D,U){const k=U.wireframe===!0;let V=a[R.id];V===void 0&&(V={},a[R.id]=V);let F=V[D.id];F===void 0&&(F={},V[D.id]=F);let z=F[k];return z===void 0&&(z=m(f()),F[k]=z),z}function m(R){const D=[],U=[],k=[];for(let V=0;V<s;V++)D[V]=0,U[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:k,object:R,attributes:{},index:null}}function p(R,D,U,k){const V=l.attributes,F=D.attributes;let z=0;const X=U.getAttributes();for(const W in X)if(X[W].location>=0){const K=V[W];let ie=F[W];if(ie===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;z++}return l.attributesNum!==z||l.index!==k}function y(R,D,U,k){const V={},F=D.attributes;let z=0;const X=U.getAttributes();for(const W in X)if(X[W].location>=0){let K=F[W];K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));const ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),V[W]=ie,z++}l.attributes=V,l.attributesNum=z,l.index=k}function _(){const R=l.newAttributes;for(let D=0,U=R.length;D<U;D++)R[D]=0}function x(R){S(R,0)}function S(R,D){const U=l.newAttributes,k=l.enabledAttributes,V=l.attributeDivisors;U[R]=1,k[R]===0&&(i.enableVertexAttribArray(R),k[R]=1),V[R]!==D&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,D),V[R]=D)}function b(){const R=l.newAttributes,D=l.enabledAttributes;for(let U=0,k=D.length;U<k;U++)D[U]!==R[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function T(R,D,U,k,V,F,z){z===!0?i.vertexAttribIPointer(R,D,U,V,F):i.vertexAttribPointer(R,D,U,k,V,F)}function E(R,D,U,k){if(n.isWebGL2===!1&&(R.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();const V=k.attributes,F=U.getAttributes(),z=D.defaultAttributeValues;for(const X in F){const W=F[X];if(W.location>=0){let O=V[X];if(O===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){const K=O.normalized,ie=O.itemSize,fe=t.get(O);if(fe===void 0)continue;const H=fe.buffer,Z=fe.type,se=fe.bytesPerElement,ue=n.isWebGL2===!0&&(Z===i.INT||Z===i.UNSIGNED_INT||O.gpuType===Cf);if(O.isInterleavedBufferAttribute){const be=O.data,Y=be.stride,Re=O.offset;if(be.isInstancedInterleavedBuffer){for(let de=0;de<W.locationSize;de++)S(W.location+de,be.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let de=0;de<W.locationSize;de++)x(W.location+de);i.bindBuffer(i.ARRAY_BUFFER,H);for(let de=0;de<W.locationSize;de++)T(W.location+de,ie/W.locationSize,Z,K,Y*se,(Re+ie/W.locationSize*de)*se,ue)}else{if(O.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)S(W.location+be,O.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let be=0;be<W.locationSize;be++)x(W.location+be);i.bindBuffer(i.ARRAY_BUFFER,H);for(let be=0;be<W.locationSize;be++)T(W.location+be,ie/W.locationSize,Z,K,ie*se,ie/W.locationSize*be*se,ue)}}else if(z!==void 0){const K=z[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}b()}function M(){C();for(const R in a){const D=a[R];for(const U in D){const k=D[U];for(const V in k)v(k[V].object),delete k[V];delete D[U]}delete a[R]}}function w(R){if(a[R.id]===void 0)return;const D=a[R.id];for(const U in D){const k=D[U];for(const V in k)v(k[V].object),delete k[V];delete D[U]}delete a[R.id]}function A(R){for(const D in a){const U=a[D];if(U[R.id]===void 0)continue;const k=U[R.id];for(const V in k)v(k[V].object),delete k[V];delete U[R.id]}}function C(){L(),u=!0,l!==c&&(l=c,d(l.object))}function L(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:C,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function Ug(i,e,t,n){const s=n.isWebGL2;let o;function r(u){o=u}function a(u,h){i.drawArrays(o,u,h),t.update(h,o,1)}function c(u,h,f){if(f===0)return;let d,v;if(s)d=i,v="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[v](o,u,h,f),t.update(h,o,f)}function l(u,h,f){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<f;v++)this.render(u[v],h[v]);else{d.multiDrawArraysWEBGL(o,u,0,h,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,o,1)}}this.setMode=r,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Ng(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const r=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=r||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,x=r||e.has("OES_texture_float"),S=_&&x,b=r?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:o,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:x,floatVertexTextures:S,maxSamples:b}}function Og(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new Li,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||v===null||v.length===0||o&&!m)o?u(null):l();else{const y=o?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=u(v,f,_,d);for(let S=0;S!==_;++S)x[S]=t[S];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,v!==!0||m===null){const p=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==g;++_,x+=4)r.copy(h[_]).applyMatrix4(y,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Fg(i){let e=new WeakMap;function t(r,a){return a===qa?r.mapping=Us:a===ja&&(r.mapping=Ns),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===qa||a===ja)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new $p(c.height/2);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class $f extends qf{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Es=4,cu=[.125,.215,.35,.446,.526,.582],Ui=20,fa=new $f,lu=new Fe;let ha=null,da=0,pa=0;const Ii=(1+Math.sqrt(5))/2,Ms=1/Ii,uu=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Ii,Ms),new B(0,Ii,-Ms),new B(Ms,0,Ii),new B(-Ms,0,Ii),new B(Ii,Ms,0),new B(-Ii,Ms,0)];class fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ha,da,pa),e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:mo,format:Ln,colorSpace:Zn,depthBuffer:!1},s=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(o)),this._blurMaterial=kg(o,e,t)}return s}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,n,s){const a=new cn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(lu),u.toneMapping=di,u.autoClear=!1;const d=new Jt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),v=new lt(new Nn,d);let g=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(lu),g=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;Jo(s,y*_,p>2?_:0,_,_),u.setRenderTarget(s),g&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new lt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;Jo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,fa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=uu[(s-1)%uu.length];this._blur(e,s-1,s,o,r)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new lt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),g=o/v,m=isFinite(o)?1+Math.floor(u*g):Ui;m>Ui&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let y=0;for(let T=0;T<Ui;++T){const E=T/g,M=Math.exp(-E*E/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-n;const x=this._sizeLods[s],S=3*x*(s>_-Es?s-_+Es:0),b=4*(this._cubeSize-x);Jo(t,S,b,3*x,2*x),c.setRenderTarget(t),c.render(h,fa)}}function Bg(i){const e=[],t=[],n=[];let s=i;const o=i-Es+1+cu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let c=1/a;r>i-Es?c=cu[r-i+Es-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,m=2,p=1,y=new Float32Array(g*v*d),_=new Float32Array(m*v*d),x=new Float32Array(p*v*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,E=b>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(M,g*v*b),_.set(f,m*v*b);const w=[b,b,b,b,b,b];x.set(w,p*v*b)}const S=new _t;S.setAttribute("position",new Gt(y,g)),S.setAttribute("uv",new Gt(_,m)),S.setAttribute("faceIndex",new Gt(x,p)),e.push(S),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){const n=new qi(i,e,t);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function kg(i,e,t){const n=new Float32Array(Ui),s=new B(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function du(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function pu(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function zg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===qa||c===ja,u=c===Us||c===Ns;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new fu(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new fu(i));const f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",o),f.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Vg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){const s={},o=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const g=f.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}f.removeEventListener("dispose",r),delete s[f.id];const d=o.get(f);d&&(e.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const v in f)e.update(f[v],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const v in d){const g=d[v];for(let m=0,p=g.length;m<p;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,v=h.attributes.position;let g=0;if(d!==null){const y=d.array;g=d.version;for(let _=0,x=y.length;_<x;_+=3){const S=y[_+0],b=y[_+1],T=y[_+2];f.push(S,b,b,T,T,S)}}else if(v!==void 0){const y=v.array;g=v.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const S=_+0,b=_+1,T=_+2;f.push(S,b,b,T,T,S)}}else return;const m=new(Bf(f)?Wf:Hf)(f,1);m.version=g;const p=o.get(h);p&&e.remove(p),o.set(h,m)}function u(h){const f=o.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Hg(i,e,t,n){const s=n.isWebGL2;let o;function r(d){o=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function u(d,v){i.drawElements(o,v,a,d*c),t.update(v,o,1)}function h(d,v,g){if(g===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](o,v,a,d*c,g),t.update(v,o,g)}function f(d,v,g){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(d[p]/c,v[p]);else{m.multiDrawElementsWEBGL(o,v,0,a,d,0,g);let p=0;for(let y=0;y<g;y++)p+=v[y];t.update(p,o,1)}}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function Wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,e){return i[0]-e[0]}function qg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function jg(i,e,t){const n={},s=new Float32Array(8),o=new WeakMap,r=new Nt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){const f=l.morphTargetInfluences;if(e.isWebGL2===!0){const d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=d!==void 0?d.length:0;let g=o.get(u);if(g===void 0||g.count!==v){let R=function(){C.dispose(),o.delete(u),u.removeEventListener("dispose",R)};g!==void 0&&g.texture.dispose();const y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],T=u.morphAttributes.color||[];let E=0;y===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let M=u.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*w*4*v),C=new Vf(A,M,w,v);C.type=ci,C.needsUpdate=!0;const L=E*4;for(let D=0;D<v;D++){const U=S[D],k=b[D],V=T[D],F=M*w*4*D;for(let z=0;z<U.count;z++){const X=z*L;y===!0&&(r.fromBufferAttribute(U,z),A[F+X+0]=r.x,A[F+X+1]=r.y,A[F+X+2]=r.z,A[F+X+3]=0),_===!0&&(r.fromBufferAttribute(k,z),A[F+X+4]=r.x,A[F+X+5]=r.y,A[F+X+6]=r.z,A[F+X+7]=0),x===!0&&(r.fromBufferAttribute(V,z),A[F+X+8]=r.x,A[F+X+9]=r.y,A[F+X+10]=r.z,A[F+X+11]=V.itemSize===4?r.w:1)}}g={count:v,texture:C,size:new De(M,w)},o.set(u,g),u.addEventListener("dispose",R)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];const p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",f),h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{const d=f===void 0?0:f.length;let v=n[u.id];if(v===void 0||v.length!==d){v=[];for(let _=0;_<d;_++)v[_]=[_,0];n[u.id]=v}for(let _=0;_<d;_++){const x=v[_];x[0]=_,x[1]=f[_]}v.sort(qg);for(let _=0;_<8;_++)_<d&&v[_][1]?(a[_][0]=v[_][0],a[_][1]=v[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Xg);const g=u.morphAttributes.position,m=u.morphAttributes.normal;let p=0;for(let _=0;_<8;_++){const x=a[_],S=x[0],b=x[1];S!==Number.MAX_SAFE_INTEGER&&b?(g&&u.getAttribute("morphTarget"+_)!==g[S]&&u.setAttribute("morphTarget"+_,g[S]),m&&u.getAttribute("morphNormal"+_)!==m[S]&&u.setAttribute("morphNormal"+_,m[S]),s[_]=b,p+=b):(g&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),m&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}const y=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Yg(i,e,t,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}class Kf extends nn{constructor(e,t,n,s,o,r,a,c,l,u){if(u=u!==void 0?u:zi,u!==zi&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zi&&(n=ai),n===void 0&&u===Os&&(n=ki),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zf=new nn,Jf=new Kf(1,1);Jf.compareFunction=Ff;const Qf=new Vf,eh=new Ip,th=new jf,mu=[],gu=[],vu=new Float32Array(16),_u=new Float32Array(9),yu=new Float32Array(4);function Vs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=mu[s];if(o===void 0&&(o=new Float32Array(s),mu[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pr(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Qg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),Lt(t,n)}}function ev(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Lt(t,n)}}function tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Lt(t,n)}}function nv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function rv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function lv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function uv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const o=this.type===i.SAMPLER_2D_SHADOW?Jf:Zf;t.setTexture2D(e||o,s)}function fv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||eh,s)}function hv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||th,s)}function dv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function pv(i){switch(i){case 5126:return $g;case 35664:return Kg;case 35665:return Zg;case 35666:return Jg;case 35674:return Qg;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return ov;case 5125:return rv;case 36294:return av;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return dv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){const t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){const t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function _v(i,e){const t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){const t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){const t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mv(i,e){const t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function Sv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function Av(i,e){i.uniform2uiv(this.addr,e)}function Cv(i,e){i.uniform3uiv(this.addr,e)}function Rv(i,e){i.uniform4uiv(this.addr,e)}function Pv(i,e,t){const n=this.cache,s=e.length,o=Pr(t,s);Pt(n,o)||(i.uniform1iv(this.addr,o),Lt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Zf,o[r])}function Lv(i,e,t){const n=this.cache,s=e.length,o=Pr(t,s);Pt(n,o)||(i.uniform1iv(this.addr,o),Lt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||eh,o[r])}function Iv(i,e,t){const n=this.cache,s=e.length,o=Pr(t,s);Pt(n,o)||(i.uniform1iv(this.addr,o),Lt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||th,o[r])}function Dv(i,e,t){const n=this.cache,s=e.length,o=Pr(t,s);Pt(n,o)||(i.uniform1iv(this.addr,o),Lt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Qf,o[r])}function Uv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return xv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Dv}}class Nv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}}class Ov{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}}class Fv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function xu(i,e){i.seq.push(e),i.map[e.id]=e}function Bv(i,e,t){const n=i.name,s=n.length;for(ma.lastIndex=0;;){const o=ma.exec(n),r=ma.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){xu(t,l===void 0?new Nv(a,i,e):new Ov(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Fv(a),xu(t,h)),t=h}}}class ar{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Bv(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Mu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const kv=37297;let zv=0;function Vv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function Gv(i){const e=at.getPrimaries(at.workingColorSpace),t=at.getPrimaries(i);let n;switch(e===t?n="":e===pr&&t===dr?n="LinearDisplayP3ToLinearSRGB":e===dr&&t===pr&&(n="LinearSRGBToLinearDisplayP3"),i){case Zn:case Ar:return[n,"LinearTransferOETF"];case Ft:case yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Vv(i.getShaderSource(e),r)}else return s}function Hv(i,e){const t=Gv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Wv(i,e){let t;switch(e){case Gd:t="Linear";break;case Hd:t="Reinhard";break;case Wd:t="OptimizedCineon";break;case Xd:t="ACESFilmic";break;case jd:t="AgX";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Xv(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ts).join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ts).join(`
`)}function jv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Ts(i){return i!==""}function Su(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(i){return i.replace($v,Zv)}const Kv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Zv(i,e){let t=qe[e];if(t===void 0){const n=Kv.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ja(t)}const Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(Jv,Qv)}function Qv(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Tu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function e_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function t_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case Tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function i_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tf:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case Vd:e="ENVMAP_BLENDING_ADD";break}return e}function s_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function o_(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const c=e_(t),l=t_(t),u=n_(t),h=i_(t),f=s_(t),d=t.isWebGL2?"":Xv(t),v=qv(t),g=jv(o),m=s.createProgram();let p,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),y.length>0&&(y+=`
`)):(p=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),y=[d,Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?qe.tonemapping_pars_fragment:"",t.toneMapping!==di?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),r=Ja(r),r=Su(r,t),r=wu(r,t),a=Ja(a),a=Su(a,t),a=wu(a,t),r=Eu(r),a=Eu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=_+p+r,S=_+y+a,b=Mu(s,s.VERTEX_SHADER,x),T=Mu(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(m).trim(),R=s.getShaderInfoLog(b).trim(),D=s.getShaderInfoLog(T).trim();let U=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{const V=bu(s,b,"vertex"),F=bu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+L+`
`+V+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(R===""||D==="")&&(k=!1);k&&(C.diagnostics={runnable:U,programLog:L,vertexShader:{log:R,prefix:p},fragmentShader:{log:D,prefix:y}})}s.deleteShader(b),s.deleteShader(T),M=new ar(s,m),w=Yv(s,m)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,kv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new c_(e),t.set(e,n)),n}}class c_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function l_(i,e,t,n,s,o,r){const a=new Mc,c=new a_,l=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return M===0?"uv":`uv${M}`}function m(M,w,A,C,L){const R=C.fog,D=L.geometry,U=M.isMeshStandardMaterial?C.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),V=k&&k.mapping===Tr?k.image.height:null,F=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=z!==void 0?z.length:0;let W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let O,K,ie,fe;if(F){const gt=Un[F];O=gt.vertexShader,K=gt.fragmentShader}else O=M.vertexShader,K=M.fragmentShader,c.update(M),ie=c.getVertexShaderID(M),fe=c.getFragmentShaderID(M);const H=i.getRenderTarget(),Z=L.isInstancedMesh===!0,se=L.isBatchedMesh===!0,ue=!!M.map,be=!!M.matcap,Y=!!k,Re=!!M.aoMap,de=!!M.lightMap,J=!!M.bumpMap,re=!!M.normalMap,xe=!!M.displacementMap,pe=!!M.emissiveMap,I=!!M.metalnessMap,P=!!M.roughnessMap,q=M.anisotropy>0,ee=M.clearcoat>0,Q=M.iridescence>0,oe=M.sheen>0,ye=M.transmission>0,me=q&&!!M.anisotropyMap,j=ee&&!!M.clearcoatMap,he=ee&&!!M.clearcoatNormalMap,ge=ee&&!!M.clearcoatRoughnessMap,te=Q&&!!M.iridescenceMap,Te=Q&&!!M.iridescenceThicknessMap,Pe=oe&&!!M.sheenColorMap,Me=oe&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,we=!!M.specularColorMap,Ee=!!M.specularIntensityMap,Ie=ye&&!!M.transmissionMap,ke=ye&&!!M.thicknessMap,Le=!!M.gradientMap,ve=!!M.alphaMap,G=M.alphaTest>0,_e=!!M.alphaHash,Se=!!M.extensions,Be=!!D.attributes.uv1,Ue=!!D.attributes.uv2,Ye=!!D.attributes.uv3;let Je=di;return M.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Je=i.toneMapping),{isWebGL2:u,shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:O,fragmentShader:K,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:se,instancing:Z,instancingColor:Z&&L.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Zn,map:ue,matcap:be,envMap:Y,envMapMode:Y&&k.mapping,envMapCubeUVHeight:V,aoMap:Re,lightMap:de,bumpMap:J,normalMap:re,displacementMap:f&&xe,emissiveMap:pe,normalMapObjectSpace:re&&M.normalMapType===op,normalMapTangentSpace:re&&M.normalMapType===Of,metalnessMap:I,roughnessMap:P,anisotropy:q,anisotropyMap:me,clearcoat:ee,clearcoatMap:j,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,iridescence:Q,iridescenceMap:te,iridescenceThicknessMap:Te,sheen:oe,sheenColorMap:Pe,sheenRoughnessMap:Me,specularMap:Ce,specularColorMap:we,specularIntensityMap:Ee,transmission:ye,transmissionMap:Ie,thicknessMap:ke,gradientMap:Le,opaque:M.transparent===!1&&M.blending===Ps,alphaMap:ve,alphaTest:G,alphaHash:_e,combine:M.combine,mapUv:ue&&g(M.map.channel),aoMapUv:Re&&g(M.aoMap.channel),lightMapUv:de&&g(M.lightMap.channel),bumpMapUv:J&&g(M.bumpMap.channel),normalMapUv:re&&g(M.normalMap.channel),displacementMapUv:xe&&g(M.displacementMap.channel),emissiveMapUv:pe&&g(M.emissiveMap.channel),metalnessMapUv:I&&g(M.metalnessMap.channel),roughnessMapUv:P&&g(M.roughnessMap.channel),anisotropyMapUv:me&&g(M.anisotropyMap.channel),clearcoatMapUv:j&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(M.sheenRoughnessMap.channel),specularMapUv:Ce&&g(M.specularMap.channel),specularColorMapUv:we&&g(M.specularColorMap.channel),specularIntensityMapUv:Ee&&g(M.specularIntensityMap.channel),transmissionMapUv:Ie&&g(M.transmissionMap.channel),thicknessMapUv:ke&&g(M.thicknessMap.channel),alphaMapUv:ve&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(re||q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:Ue,vertexUv3s:Ye,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ue||ve),fog:!!R,useFog:M.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===Zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Se&&M.extensions.derivatives===!0,extensionFragDepth:Se&&M.extensions.fragDepth===!0,extensionDrawBuffers:Se&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){const w=v[M.type];let A;if(w){const C=Un[w];A=Xp.clone(C.uniforms)}else A=M.uniforms;return A}function S(M,w){let A;for(let C=0,L=l.length;C<L;C++){const R=l[C];if(R.cacheKey===w){A=R,++A.usedTimes;break}}return A===void 0&&(A=new o_(i,w,M,o),l.push(A)),A}function b(M){if(--M.usedTimes===0){const w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),M.destroy()}}function T(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:E}}function u_(){let i=new WeakMap;function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function t(o){i.delete(o)}function n(o,r,a){i.get(o)[r]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cu(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(h,f,d,v,g,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,v,g,m){const p=r(h,f,d,v,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,v,g,m){const p=r(h,f,d,v,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||f_),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function h_(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Cu,i.set(n,[r])):s>=o.length?(r=new Cu,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function d_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Fe};break;case"SpotLight":t={position:new B,direction:new B,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function p_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let m_=0;function g_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v_(i,e){const t=new d_,n=p_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new B);const o=new B,r=new dt,a=new dt;function c(u,h){let f=0,d=0,v=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let g=0,m=0,p=0,y=0,_=0,x=0,S=0,b=0,T=0,E=0,M=0;u.sort(g_);const w=h===!0?Math.PI:1;for(let C=0,L=u.length;C<L;C++){const R=u[C],D=R.color,U=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=D.r*U*w,d+=D.g*U*w,v+=D.b*U*w;else if(R.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(R.sh.coefficients[F],U);M++}else if(R.isDirectionalLight){const F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*w),R.castShadow){const z=R.shadow,X=n.get(R);X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,s.directionalShadow[g]=X,s.directionalShadowMap[g]=V,s.directionalShadowMatrix[g]=R.shadow.matrix,x++}s.directional[g]=F,g++}else if(R.isSpotLight){const F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(U*w),F.distance=k,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,s.spot[p]=F;const z=R.shadow;if(R.map&&(s.spotLightMap[T]=R.map,T++,z.updateMatrices(R),R.castShadow&&E++),s.spotLightMatrix[p]=z.matrix,R.castShadow){const X=n.get(R);X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,s.spotShadow[p]=X,s.spotShadowMap[p]=V,b++}p++}else if(R.isRectAreaLight){const F=t.get(R);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),s.rectArea[y]=F,y++}else if(R.isPointLight){const F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*w),F.distance=R.distance,F.decay=R.decay,R.castShadow){const z=R.shadow,X=n.get(R);X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,s.pointShadow[m]=X,s.pointShadowMap[m]=V,s.pointShadowMatrix[m]=R.shadow.matrix,S++}s.point[m]=F,m++}else if(R.isHemisphereLight){const F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(U*w),F.groundColor.copy(R.groundColor).multiplyScalar(U*w),s.hemi[_]=F,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=v;const A=s.hash;(A.directionalLength!==g||A.pointLength!==m||A.spotLength!==p||A.rectAreaLength!==y||A.hemiLength!==_||A.numDirectionalShadows!==x||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==M)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=b+T-E,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=E,s.numLightProbes=M,A.directionalLength=g,A.pointLength=m,A.spotLength=p,A.rectAreaLength=y,A.hemiLength=_,A.numDirectionalShadows=x,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=M,s.version=m_++)}function l(u,h){let f=0,d=0,v=0,g=0,m=0;const p=h.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){const x=u[y];if(x.isDirectionalLight){const S=s.directional[f];S.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(p),f++}else if(x.isSpotLight){const S=s.spot[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(p),v++}else if(x.isRectAreaLight){const S=s.rectArea[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const S=s.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const S=s.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Ru(i,e){const t=new v_(i,e),n=[],s=[];function o(){n.length=0,s.length=0}function r(h){n.push(h)}function a(h){s.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:o,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function __(i,e){let t=new WeakMap;function n(o,r=0){const a=t.get(o);let c;return a===void 0?(c=new Ru(i,e),t.set(o,[c])):r>=a.length?(c=new Ru(i,e),a.push(c)):c=a[r],c}function s(){t=new WeakMap}return{get:n,dispose:s}}class y_ extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class x_ extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function S_(i,e,t){let n=new bc;const s=new De,o=new De,r=new Nt,a=new y_({depthPacking:sp}),c=new x_,l={},u=t.maxTextureSize,h={[mi]:Zt,[Zt]:mi,[Bt]:Bt},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:M_,fragmentShader:b_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new _t;v.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new lt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let p=this.type;this.render=function(b,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(hi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=p!==jn&&this.type===jn,R=p===jn&&this.type!==jn;for(let D=0,U=b.length;D<U;D++){const k=b[D],V=k.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const F=V.getFrameExtents();if(s.multiply(F),o.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/F.x),s.x=o.x*F.x,V.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/F.y),s.y=o.y*F.y,V.mapSize.y=o.y)),V.map===null||L===!0||R===!0){const X=this.type!==jn?{minFilter:$t,magFilter:$t}:{};V.map!==null&&V.map.dispose(),V.map=new qi(s.x,s.y,X),V.map.texture.name=k.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const z=V.getViewportCount();for(let X=0;X<z;X++){const W=V.getViewport(X);r.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),C.viewport(r),V.updateMatrices(k,X),n=V.getFrustum(),x(T,E,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&y(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,A)};function y(b,T){const E=e.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,E,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,E,d,g,null)}function _(b,T,E,M){let w=null;const A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const C=w.uuid,L=T.uuid;let R=l[C];R===void 0&&(R={},l[C]=R);let D=R[L];D===void 0&&(D=w.clone(),R[L]=D,T.addEventListener("dispose",S)),w=D}if(w.visible=T.visible,w.wireframe=T.wireframe,M===jn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=i.properties.get(w);C.light=E}return w}function x(b,T,E,M,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const L=e.update(b),R=b.material;if(Array.isArray(R)){const D=L.groups;for(let U=0,k=D.length;U<k;U++){const V=D[U],F=R[V.materialIndex];if(F&&F.visible){const z=_(b,F,M,w);b.onBeforeShadow(i,b,T,E,L,z,V),i.renderBufferDirect(E,null,L,z,b,V),b.onAfterShadow(i,b,T,E,L,z,V)}}}else if(R.visible){const D=_(b,R,M,w);b.onBeforeShadow(i,b,T,E,L,D,null),i.renderBufferDirect(E,null,L,D,b,null),b.onAfterShadow(i,b,T,E,L,D,null)}}const C=b.children;for(let L=0,R=C.length;L<R;L++)x(C[L],T,E,M,w)}function S(b){b.target.removeEventListener("dispose",S);for(const E in l){const M=l[E],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function w_(i,e,t){const n=t.isWebGL2;function s(){let G=!1;const _e=new Nt;let Se=null;const Be=new Nt(0,0,0,0);return{setMask:function(Ue){Se!==Ue&&!G&&(i.colorMask(Ue,Ue,Ue,Ue),Se=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,Ye,Je,ft,gt){gt===!0&&(Ue*=ft,Ye*=ft,Je*=ft),_e.set(Ue,Ye,Je,ft),Be.equals(_e)===!1&&(i.clearColor(Ue,Ye,Je,ft),Be.copy(_e))},reset:function(){G=!1,Se=null,Be.set(-1,0,0,0)}}}function o(){let G=!1,_e=null,Se=null,Be=null;return{setTest:function(Ue){Ue?se(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Ue){_e!==Ue&&!G&&(i.depthMask(Ue),_e=Ue)},setFunc:function(Ue){if(Se!==Ue){switch(Ue){case Dd:i.depthFunc(i.NEVER);break;case Ud:i.depthFunc(i.ALWAYS);break;case Nd:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Od:i.depthFunc(i.EQUAL);break;case Fd:i.depthFunc(i.GEQUAL);break;case Bd:i.depthFunc(i.GREATER);break;case kd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){Be!==Ue&&(i.clearDepth(Ue),Be=Ue)},reset:function(){G=!1,_e=null,Se=null,Be=null}}}function r(){let G=!1,_e=null,Se=null,Be=null,Ue=null,Ye=null,Je=null,ft=null,gt=null;return{setTest:function(Qe){G||(Qe?se(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Qe){_e!==Qe&&!G&&(i.stencilMask(Qe),_e=Qe)},setFunc:function(Qe,At,sn){(Se!==Qe||Be!==At||Ue!==sn)&&(i.stencilFunc(Qe,At,sn),Se=Qe,Be=At,Ue=sn)},setOp:function(Qe,At,sn){(Ye!==Qe||Je!==At||ft!==sn)&&(i.stencilOp(Qe,At,sn),Ye=Qe,Je=At,ft=sn)},setLocked:function(Qe){G=Qe},setClear:function(Qe){gt!==Qe&&(i.clearStencil(Qe),gt=Qe)},reset:function(){G=!1,_e=null,Se=null,Be=null,Ue=null,Ye=null,Je=null,ft=null,gt=null}}}const a=new s,c=new o,l=new r,u=new WeakMap,h=new WeakMap;let f={},d={},v=new WeakMap,g=[],m=null,p=!1,y=null,_=null,x=null,S=null,b=null,T=null,E=null,M=new Fe(0,0,0),w=0,A=!1,C=null,L=null,R=null,D=null,U=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,F=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=F>=2);let X=null,W={};const O=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ie=new Nt().fromArray(O),fe=new Nt().fromArray(K);function H(G,_e,Se,Be){const Ue=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(G,Ye),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Se;Je++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(_e,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(_e+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Ye}const Z={};Z[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Z[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),se(i.DEPTH_TEST),c.setFunc(fr),pe(!1),I(fl),se(i.CULL_FACE),re(hi);function se(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function ue(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function be(G,_e){return d[G]!==_e?(i.bindFramebuffer(G,_e),d[G]=_e,n&&(G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e)),!0):!1}function Y(G,_e){let Se=g,Be=!1;if(G)if(Se=v.get(_e),Se===void 0&&(Se=[],v.set(_e,Se)),G.isWebGLMultipleRenderTargets){const Ue=G.texture;if(Se.length!==Ue.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,Je=Ue.length;Ye<Je;Ye++)Se[Ye]=i.COLOR_ATTACHMENT0+Ye;Se.length=Ue.length,Be=!0}}else Se[0]!==i.COLOR_ATTACHMENT0&&(Se[0]=i.COLOR_ATTACHMENT0,Be=!0);else Se[0]!==i.BACK&&(Se[0]=i.BACK,Be=!0);Be&&(t.isWebGL2?i.drawBuffers(Se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Se))}function Re(G){return m!==G?(i.useProgram(G),m=G,!0):!1}const de={[Di]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};if(n)de[pl]=i.MIN,de[ml]=i.MAX;else{const G=e.get("EXT_blend_minmax");G!==null&&(de[pl]=G.MIN_EXT,de[ml]=G.MAX_EXT)}const J={[xd]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function re(G,_e,Se,Be,Ue,Ye,Je,ft,gt,Qe){if(G===hi){p===!0&&(ue(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),G!==vd){if(G!==y||Qe!==A){if((_!==Di||b!==Di)&&(i.blendEquation(i.FUNC_ADD),_=Di,b=Di),Qe)switch(G){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,S=null,T=null,E=null,M.set(0,0,0),w=0,y=G,A=Qe}return}Ue=Ue||_e,Ye=Ye||Se,Je=Je||Be,(_e!==_||Ue!==b)&&(i.blendEquationSeparate(de[_e],de[Ue]),_=_e,b=Ue),(Se!==x||Be!==S||Ye!==T||Je!==E)&&(i.blendFuncSeparate(J[Se],J[Be],J[Ye],J[Je]),x=Se,S=Be,T=Ye,E=Je),(ft.equals(M)===!1||gt!==w)&&(i.blendColor(ft.r,ft.g,ft.b,gt),M.copy(ft),w=gt),y=G,A=!1}function xe(G,_e){G.side===Bt?ue(i.CULL_FACE):se(i.CULL_FACE);let Se=G.side===Zt;_e&&(Se=!Se),pe(Se),G.blending===Ps&&G.transparent===!1?re(hi):re(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),a.setMask(G.colorWrite);const Be=G.stencilWrite;l.setTest(Be),Be&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(G){C!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),C=G)}function I(G){G!==md?(se(i.CULL_FACE),G!==L&&(G===fl?i.cullFace(i.BACK):G===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),L=G}function P(G){G!==R&&(V&&i.lineWidth(G),R=G)}function q(G,_e,Se){G?(se(i.POLYGON_OFFSET_FILL),(D!==_e||U!==Se)&&(i.polygonOffset(_e,Se),D=_e,U=Se)):ue(i.POLYGON_OFFSET_FILL)}function ee(G){G?se(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Q(G){G===void 0&&(G=i.TEXTURE0+k-1),X!==G&&(i.activeTexture(G),X=G)}function oe(G,_e,Se){Se===void 0&&(X===null?Se=i.TEXTURE0+k-1:Se=X);let Be=W[Se];Be===void 0&&(Be={type:void 0,texture:void 0},W[Se]=Be),(Be.type!==G||Be.texture!==_e)&&(X!==Se&&(i.activeTexture(Se),X=Se),i.bindTexture(G,_e||Z[G]),Be.type=G,Be.texture=_e)}function ye(){const G=W[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(G){ie.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ie.copy(G))}function Ie(G){fe.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),fe.copy(G))}function ke(G,_e){let Se=h.get(_e);Se===void 0&&(Se=new WeakMap,h.set(_e,Se));let Be=Se.get(G);Be===void 0&&(Be=i.getUniformBlockIndex(_e,G.name),Se.set(G,Be))}function Le(G,_e){const Be=h.get(_e).get(G);u.get(_e)!==Be&&(i.uniformBlockBinding(_e,Be,G.__bindingPointIndex),u.set(_e,Be))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},X=null,W={},d={},v=new WeakMap,g=[],m=null,p=!1,y=null,_=null,x=null,S=null,b=null,T=null,E=null,M=new Fe(0,0,0),w=0,A=!1,C=null,L=null,R=null,D=null,U=null,ie.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:se,disable:ue,bindFramebuffer:be,drawBuffers:Y,useProgram:Re,setBlending:re,setMaterial:xe,setFlipSided:pe,setCullFace:I,setLineWidth:P,setPolygonOffset:q,setScissorTest:ee,activeTexture:Q,bindTexture:oe,unbindTexture:ye,compressedTexImage2D:me,compressedTexImage3D:j,texImage2D:Ce,texImage3D:we,updateUBOMapping:ke,uniformBlockBinding:Le,texStorage2D:Pe,texStorage3D:Me,texSubImage2D:he,texSubImage3D:ge,compressedTexSubImage2D:te,compressedTexSubImage3D:Te,scissor:Ee,viewport:Ie,reset:ve}}function E_(i,e,t,n,s,o,r){const a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,P){return d?new OffscreenCanvas(I,P):vr("canvas")}function g(I,P,q,ee){let Q=1;if((I.width>ee||I.height>ee)&&(Q=ee/Math.max(I.width,I.height)),Q<1||P===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){const oe=P?gr:Math.floor,ye=oe(Q*I.width),me=oe(Q*I.height);h===void 0&&(h=v(ye,me));const j=q?v(ye,me):h;return j.width=ye,j.height=me,j.getContext("2d").drawImage(I,0,0,ye,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+ye+"x"+me+")."),j}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function m(I){return Za(I.width)&&Za(I.height)}function p(I){return a?!1:I.wrapS!==Pn||I.wrapT!==Pn||I.minFilter!==$t&&I.minFilter!==xn}function y(I,P){return I.generateMipmaps&&P&&I.minFilter!==$t&&I.minFilter!==xn}function _(I){i.generateMipmap(I)}function x(I,P,q,ee,Q=!1){if(a===!1)return P;if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=P;if(P===i.RED&&(q===i.FLOAT&&(oe=i.R32F),q===i.HALF_FLOAT&&(oe=i.R16F),q===i.UNSIGNED_BYTE&&(oe=i.R8)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.R8UI),q===i.UNSIGNED_SHORT&&(oe=i.R16UI),q===i.UNSIGNED_INT&&(oe=i.R32UI),q===i.BYTE&&(oe=i.R8I),q===i.SHORT&&(oe=i.R16I),q===i.INT&&(oe=i.R32I)),P===i.RG&&(q===i.FLOAT&&(oe=i.RG32F),q===i.HALF_FLOAT&&(oe=i.RG16F),q===i.UNSIGNED_BYTE&&(oe=i.RG8)),P===i.RGBA){const ye=Q?hr:at.getTransfer(ee);q===i.FLOAT&&(oe=i.RGBA32F),q===i.HALF_FLOAT&&(oe=i.RGBA16F),q===i.UNSIGNED_BYTE&&(oe=ye===pt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function S(I,P,q){return y(I,q)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==xn?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function b(I){return I===$t||I===gl||I===Gr?i.NEAREST:i.LINEAR}function T(I){const P=I.target;P.removeEventListener("dispose",T),M(P),P.isVideoTexture&&u.delete(P)}function E(I){const P=I.target;P.removeEventListener("dispose",E),A(P)}function M(I){const P=n.get(I);if(P.__webglInit===void 0)return;const q=I.source,ee=f.get(q);if(ee){const Q=ee[P.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(I),Object.keys(ee).length===0&&f.delete(q)}n.remove(I)}function w(I){const P=n.get(I);i.deleteTexture(P.__webglTexture);const q=I.source,ee=f.get(q);delete ee[P.__cacheKey],r.memory.textures--}function A(I){const P=I.texture,q=n.get(I),ee=n.get(P);if(ee.__webglTexture!==void 0&&(i.deleteTexture(ee.__webglTexture),r.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(q.__webglFramebuffer[Q]))for(let oe=0;oe<q.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(q.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(q.__webglFramebuffer[Q]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[Q])}else{if(Array.isArray(q.__webglFramebuffer))for(let Q=0;Q<q.__webglFramebuffer.length;Q++)i.deleteFramebuffer(q.__webglFramebuffer[Q]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let Q=0;Q<q.__webglColorRenderbuffer.length;Q++)q.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[Q]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let Q=0,oe=P.length;Q<oe;Q++){const ye=n.get(P[Q]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),r.memory.textures--),n.remove(P[Q])}n.remove(P),n.remove(I)}let C=0;function L(){C=0}function R(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function D(I){const P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function U(I,P){const q=n.get(I);if(I.isVideoTexture&&xe(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){const ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(q,I,P);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function k(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){ie(q,I,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function V(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){ie(q,I,P);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function F(I,P){const q=n.get(I);if(I.version>0&&q.__version!==I.version){fe(q,I,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}const z={[Ya]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},X={[$t]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Yd]:i.LINEAR_MIPMAP_NEAREST,[po]:i.LINEAR_MIPMAP_LINEAR},W={[rp]:i.NEVER,[hp]:i.ALWAYS,[ap]:i.LESS,[Ff]:i.LEQUAL,[cp]:i.EQUAL,[fp]:i.GEQUAL,[lp]:i.GREATER,[up]:i.NOTEQUAL};function O(I,P,q){if(q?(i.texParameteri(I,i.TEXTURE_WRAP_S,z[P.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,z[P.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,z[P.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,X[P.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,X[P.minFilter])):(i.texParameteri(I,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(I,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(P.wrapS!==Pn||P.wrapT!==Pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(I,i.TEXTURE_MAG_FILTER,b(P.magFilter)),i.texParameteri(I,i.TEXTURE_MIN_FILTER,b(P.minFilter)),P.minFilter!==$t&&P.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,W[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ee=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===$t||P.minFilter!==Gr&&P.minFilter!==po||P.type===ci&&e.has("OES_texture_float_linear")===!1||a===!1&&P.type===mo&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function K(I,P){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",T));const ee=P.source;let Q=f.get(ee);Q===void 0&&(Q={},f.set(ee,Q));const oe=D(P);if(oe!==I.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),Q[oe].usedTimes++;const ye=Q[I.__cacheKey];ye!==void 0&&(Q[I.__cacheKey].usedTimes--,ye.usedTimes===0&&w(P)),I.__cacheKey=oe,I.__webglTexture=Q[oe].texture}return q}function ie(I,P,q){let ee=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ee=i.TEXTURE_3D);const Q=K(I,P),oe=P.source;t.bindTexture(ee,I.__webglTexture,i.TEXTURE0+q);const ye=n.get(oe);if(oe.version!==ye.__version||Q===!0){t.activeTexture(i.TEXTURE0+q);const me=at.getPrimaries(at.workingColorSpace),j=P.colorSpace===Sn?null:at.getPrimaries(P.colorSpace),he=P.colorSpace===Sn||me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const ge=p(P)&&m(P.image)===!1;let te=g(P.image,ge,!1,s.maxTextureSize);te=pe(P,te);const Te=m(te)||a,Pe=o.convert(P.format,P.colorSpace);let Me=o.convert(P.type),Ce=x(P.internalFormat,Pe,Me,P.colorSpace,P.isVideoTexture);O(ee,P,Te);let we;const Ee=P.mipmaps,Ie=a&&P.isVideoTexture!==!0&&Ce!==Uf,ke=ye.__version===void 0||Q===!0,Le=S(P,te,Te);if(P.isDepthTexture)Ce=i.DEPTH_COMPONENT,a?P.type===ci?Ce=i.DEPTH_COMPONENT32F:P.type===ai?Ce=i.DEPTH_COMPONENT24:P.type===ki?Ce=i.DEPTH24_STENCIL8:Ce=i.DEPTH_COMPONENT16:P.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===zi&&Ce===i.DEPTH_COMPONENT&&P.type!==_c&&P.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=ai,Me=o.convert(P.type)),P.format===Os&&Ce===i.DEPTH_COMPONENT&&(Ce=i.DEPTH_STENCIL,P.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=ki,Me=o.convert(P.type))),ke&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Ce,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,Pe,Me,null));else if(P.isDataTexture)if(Ee.length>0&&Te){Ie&&ke&&t.texStorage2D(i.TEXTURE_2D,Le,Ce,Ee[0].width,Ee[0].height);for(let ve=0,G=Ee.length;ve<G;ve++)we=Ee[ve],Ie?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we.width,we.height,Pe,Me,we.data):t.texImage2D(i.TEXTURE_2D,ve,Ce,we.width,we.height,0,Pe,Me,we.data);P.generateMipmaps=!1}else Ie?(ke&&t.texStorage2D(i.TEXTURE_2D,Le,Ce,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,Pe,Me,te.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,Pe,Me,te.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ie&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ce,Ee[0].width,Ee[0].height,te.depth);for(let ve=0,G=Ee.length;ve<G;ve++)we=Ee[ve],P.format!==Ln?Pe!==null?Ie?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,te.depth,Pe,we.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,Ce,we.width,we.height,te.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,te.depth,Pe,Me,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,Ce,we.width,we.height,te.depth,0,Pe,Me,we.data)}else{Ie&&ke&&t.texStorage2D(i.TEXTURE_2D,Le,Ce,Ee[0].width,Ee[0].height);for(let ve=0,G=Ee.length;ve<G;ve++)we=Ee[ve],P.format!==Ln?Pe!==null?Ie?t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,we.width,we.height,Pe,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,Ce,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we.width,we.height,Pe,Me,we.data):t.texImage2D(i.TEXTURE_2D,ve,Ce,we.width,we.height,0,Pe,Me,we.data)}else if(P.isDataArrayTexture)Ie?(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ce,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Pe,Me,te.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,Pe,Me,te.data);else if(P.isData3DTexture)Ie?(ke&&t.texStorage3D(i.TEXTURE_3D,Le,Ce,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Pe,Me,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,Pe,Me,te.data);else if(P.isFramebufferTexture){if(ke)if(Ie)t.texStorage2D(i.TEXTURE_2D,Le,Ce,te.width,te.height);else{let ve=te.width,G=te.height;for(let _e=0;_e<Le;_e++)t.texImage2D(i.TEXTURE_2D,_e,Ce,ve,G,0,Pe,Me,null),ve>>=1,G>>=1}}else if(Ee.length>0&&Te){Ie&&ke&&t.texStorage2D(i.TEXTURE_2D,Le,Ce,Ee[0].width,Ee[0].height);for(let ve=0,G=Ee.length;ve<G;ve++)we=Ee[ve],Ie?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Pe,Me,we):t.texImage2D(i.TEXTURE_2D,ve,Ce,Pe,Me,we);P.generateMipmaps=!1}else Ie?(ke&&t.texStorage2D(i.TEXTURE_2D,Le,Ce,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Me,te)):t.texImage2D(i.TEXTURE_2D,0,Ce,Pe,Me,te);y(P,Te)&&_(ee),ye.__version=oe.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function fe(I,P,q){if(P.image.length!==6)return;const ee=K(I,P),Q=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const oe=n.get(Q);if(Q.version!==oe.__version||ee===!0){t.activeTexture(i.TEXTURE0+q);const ye=at.getPrimaries(at.workingColorSpace),me=P.colorSpace===Sn?null:at.getPrimaries(P.colorSpace),j=P.colorSpace===Sn||ye===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const he=P.isCompressedTexture||P.image[0].isCompressedTexture,ge=P.image[0]&&P.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!he&&!ge?te[ve]=g(P.image[ve],!1,!0,s.maxCubemapSize):te[ve]=ge?P.image[ve].image:P.image[ve],te[ve]=pe(P,te[ve]);const Te=te[0],Pe=m(Te)||a,Me=o.convert(P.format,P.colorSpace),Ce=o.convert(P.type),we=x(P.internalFormat,Me,Ce,P.colorSpace),Ee=a&&P.isVideoTexture!==!0,Ie=oe.__version===void 0||ee===!0;let ke=S(P,Te,Pe);O(i.TEXTURE_CUBE_MAP,P,Pe);let Le;if(he){Ee&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,we,Te.width,Te.height);for(let ve=0;ve<6;ve++){Le=te[ve].mipmaps;for(let G=0;G<Le.length;G++){const _e=Le[G];P.format!==Ln?Me!==null?Ee?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G,0,0,_e.width,_e.height,Me,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G,we,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G,0,0,_e.width,_e.height,Me,Ce,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G,we,_e.width,_e.height,0,Me,Ce,_e.data)}}}else{Le=P.mipmaps,Ee&&Ie&&(Le.length>0&&ke++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,we,te[0].width,te[0].height));for(let ve=0;ve<6;ve++)if(ge){Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,Me,Ce,te[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,we,te[ve].width,te[ve].height,0,Me,Ce,te[ve].data);for(let G=0;G<Le.length;G++){const Se=Le[G].image[ve].image;Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G+1,0,0,Se.width,Se.height,Me,Ce,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G+1,we,Se.width,Se.height,0,Me,Ce,Se.data)}}else{Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Me,Ce,te[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,we,Me,Ce,te[ve]);for(let G=0;G<Le.length;G++){const _e=Le[G];Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G+1,0,0,Me,Ce,_e.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,G+1,we,Me,Ce,_e.image[ve])}}}y(P,Pe)&&_(i.TEXTURE_CUBE_MAP),oe.__version=Q.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function H(I,P,q,ee,Q,oe){const ye=o.convert(q.format,q.colorSpace),me=o.convert(q.type),j=x(q.internalFormat,ye,me,q.colorSpace);if(!n.get(P).__hasExternalTextures){const ge=Math.max(1,P.width>>oe),te=Math.max(1,P.height>>oe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,j,ge,te,P.depth,0,ye,me,null):t.texImage2D(Q,oe,j,ge,te,0,ye,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),re(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Q,n.get(q).__webglTexture,0,J(P)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Q,n.get(q).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(I,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),P.depthBuffer&&!P.stencilBuffer){let ee=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(q||re(P)){const Q=P.depthTexture;Q&&Q.isDepthTexture&&(Q.type===ci?ee=i.DEPTH_COMPONENT32F:Q.type===ai&&(ee=i.DEPTH_COMPONENT24));const oe=J(P);re(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ee,P.width,P.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ee,P.width,P.height)}else i.renderbufferStorage(i.RENDERBUFFER,ee,P.width,P.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,I)}else if(P.depthBuffer&&P.stencilBuffer){const ee=J(P);q&&re(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,i.DEPTH24_STENCIL8,P.width,P.height):re(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,i.DEPTH24_STENCIL8,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,I)}else{const ee=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Q=0;Q<ee.length;Q++){const oe=ee[Q],ye=o.convert(oe.format,oe.colorSpace),me=o.convert(oe.type),j=x(oe.internalFormat,ye,me,oe.colorSpace),he=J(P);q&&re(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,j,P.width,P.height):re(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,j,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,j,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);const ee=n.get(P.depthTexture).__webglTexture,Q=J(P);if(P.depthTexture.format===zi)re(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(P.depthTexture.format===Os)re(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ue(I){const P=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");se(P.__webglFramebuffer,I)}else if(q){P.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ee]),P.__webglDepthbuffer[ee]=i.createRenderbuffer(),Z(P.__webglDepthbuffer[ee],I,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=i.createRenderbuffer(),Z(P.__webglDepthbuffer,I,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(I,P,q){const ee=n.get(I);P!==void 0&&H(ee.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ue(I)}function Y(I){const P=I.texture,q=n.get(I),ee=n.get(P);I.addEventListener("dispose",E),I.isWebGLMultipleRenderTargets!==!0&&(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=P.version,r.memory.textures++);const Q=I.isWebGLCubeRenderTarget===!0,oe=I.isWebGLMultipleRenderTargets===!0,ye=m(I)||a;if(Q){q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(a&&P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[me]=[];for(let j=0;j<P.mipmaps.length;j++)q.__webglFramebuffer[me][j]=i.createFramebuffer()}else q.__webglFramebuffer[me]=i.createFramebuffer()}else{if(a&&P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let me=0;me<P.mipmaps.length;me++)q.__webglFramebuffer[me]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(oe)if(s.drawBuffers){const me=I.texture;for(let j=0,he=me.length;j<he;j++){const ge=n.get(me[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),r.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&re(I)===!1){const me=oe?P:[P];q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<me.length;j++){const he=me[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);const ge=o.convert(he.format,he.colorSpace),te=o.convert(he.type),Te=x(he.internalFormat,ge,te,he.colorSpace,I.isXRRenderTarget===!0),Pe=J(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Te,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),O(i.TEXTURE_CUBE_MAP,P,ye);for(let me=0;me<6;me++)if(a&&P.mipmaps&&P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)H(q.__webglFramebuffer[me][j],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,j);else H(q.__webglFramebuffer[me],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);y(P,ye)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){const me=I.texture;for(let j=0,he=me.length;j<he;j++){const ge=me[j],te=n.get(ge);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),O(i.TEXTURE_2D,ge,ye),H(q.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,0),y(ge,ye)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(me,ee.__webglTexture),O(me,P,ye),a&&P.mipmaps&&P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)H(q.__webglFramebuffer[j],I,P,i.COLOR_ATTACHMENT0,me,j);else H(q.__webglFramebuffer,I,P,i.COLOR_ATTACHMENT0,me,0);y(P,ye)&&_(me),t.unbindTexture()}I.depthBuffer&&ue(I)}function Re(I){const P=m(I)||a,q=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let ee=0,Q=q.length;ee<Q;ee++){const oe=q[ee];if(y(oe,P)){const ye=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,me=n.get(oe).__webglTexture;t.bindTexture(ye,me),_(ye),t.unbindTexture()}}}function de(I){if(a&&I.samples>0&&re(I)===!1){const P=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],q=I.width,ee=I.height;let Q=i.COLOR_BUFFER_BIT;const oe=[],ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(I),j=I.isWebGLMultipleRenderTargets===!0;if(j)for(let he=0;he<P.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let he=0;he<P.length;he++){oe.push(i.COLOR_ATTACHMENT0+he),I.depthBuffer&&oe.push(ye);const ge=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(ge===!1&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),j&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[he]),ge===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ye])),j){const te=n.get(P[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,q,ee,0,0,q,ee,Q,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<P.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,me.__webglColorRenderbuffer[he]);const ge=n.get(P[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function J(I){return Math.min(s.maxSamples,I.samples)}function re(I){const P=n.get(I);return a&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function xe(I){const P=r.render.frame;u.get(I)!==P&&(u.set(I,P),I.update())}function pe(I,P){const q=I.colorSpace,ee=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Ka||q!==Zn&&q!==Sn&&(at.getTransfer(q)===pt?a===!1?e.has("EXT_sRGB")===!0&&ee===Ln?(I.format=Ka,I.minFilter=xn,I.generateMipmaps=!1):P=kf.sRGBToLinear(P):(ee!==Ln||Q!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=be,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=H,this.useMultisampledRTT=re}function T_(i,e,t){const n=t.isWebGL2;function s(o,r=Sn){let a;const c=at.getTransfer(r);if(o===pi)return i.UNSIGNED_BYTE;if(o===Rf)return i.UNSIGNED_SHORT_4_4_4_4;if(o===Pf)return i.UNSIGNED_SHORT_5_5_5_1;if(o===$d)return i.BYTE;if(o===Kd)return i.SHORT;if(o===_c)return i.UNSIGNED_SHORT;if(o===Cf)return i.INT;if(o===ai)return i.UNSIGNED_INT;if(o===ci)return i.FLOAT;if(o===mo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(o===Zd)return i.ALPHA;if(o===Ln)return i.RGBA;if(o===Jd)return i.LUMINANCE;if(o===Qd)return i.LUMINANCE_ALPHA;if(o===zi)return i.DEPTH_COMPONENT;if(o===Os)return i.DEPTH_STENCIL;if(o===Ka)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(o===ep)return i.RED;if(o===Lf)return i.RED_INTEGER;if(o===tp)return i.RG;if(o===If)return i.RG_INTEGER;if(o===Df)return i.RGBA_INTEGER;if(o===Hr||o===Wr||o===Xr||o===qr)if(c===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(o===Hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(o===Hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Wr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===qr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===vl||o===_l||o===yl||o===xl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(o===vl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===_l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===yl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===xl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Uf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===Ml||o===bl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(o===Ml)return c===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(o===bl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===Sl||o===wl||o===El||o===Tl||o===Al||o===Cl||o===Rl||o===Pl||o===Ll||o===Il||o===Dl||o===Ul||o===Nl||o===Ol)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(o===Sl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===wl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===El)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Tl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===Al)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Cl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Rl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Pl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Ll)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===Il)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Dl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===Ul)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Nl)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Ol)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===jr||o===Fl||o===Bl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(o===jr)return c===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Bl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===np||o===kl||o===zl||o===Vl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(o===jr)return a.COMPRESSED_RED_RGTC1_EXT;if(o===kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===ki?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[o]!==void 0?i[o]:null}return{convert:s}}class A_ extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tn extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class R_ extends Qi{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,v=null;const g=t.getContextAttributes();let m=null,p=null;const y=[],_=[],x=new De;let S=null;const b=new cn;b.layers.enable(1),b.viewport=new Nt;const T=new cn;T.layers.enable(2),T.viewport=new Nt;const E=[b,T],M=new A_;M.layers.enable(1),M.layers.enable(2);let w=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=y[O];return K===void 0&&(K=new ga,y[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=y[O];return K===void 0&&(K=new ga,y[O]=K),K.getGripSpace()},this.getHand=function(O){let K=y[O];return K===void 0&&(K=new ga,y[O]=K),K.getHandSpace()};function C(O){const K=_.indexOf(O.inputSource);if(K===-1)return;const ie=y[K];ie!==void 0&&(ie.update(O.inputSource,O.frame,l||r),ie.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let O=0;O<y.length;O++){const K=_[O];K!==null&&(_[O]=null,y[O].disconnect(K))}w=null,A=null,e.setRenderTarget(m),d=null,f=null,h=null,s=null,p=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const K={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new qi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,ie=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?Os:zi,ie=g.stencil?ki:ai);const H={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:o};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(H),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new qi(f.textureWidth,f.textureHeight,{format:Ln,type:pi,depthTexture:new Kf(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});const Z=e.properties.get(p);Z.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(O){for(let K=0;K<O.removed.length;K++){const ie=O.removed[K],fe=_.indexOf(ie);fe>=0&&(_[fe]=null,y[fe].disconnect(ie))}for(let K=0;K<O.added.length;K++){const ie=O.added[K];let fe=_.indexOf(ie);if(fe===-1){for(let Z=0;Z<y.length;Z++)if(Z>=_.length){_.push(ie),fe=Z;break}else if(_[Z]===null){_[Z]=ie,fe=Z;break}if(fe===-1)break}const H=y[fe];H&&H.connect(ie)}}const D=new B,U=new B;function k(O,K,ie){D.setFromMatrixPosition(K.matrixWorld),U.setFromMatrixPosition(ie.matrixWorld);const fe=D.distanceTo(U),H=K.projectionMatrix.elements,Z=ie.projectionMatrix.elements,se=H[14]/(H[10]-1),ue=H[14]/(H[10]+1),be=(H[9]+1)/H[5],Y=(H[9]-1)/H[5],Re=(H[8]-1)/H[0],de=(Z[8]+1)/Z[0],J=se*Re,re=se*de,xe=fe/(-Re+de),pe=xe*-Re;K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(pe),O.translateZ(xe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const I=se+xe,P=ue+xe,q=J-pe,ee=re+(fe-pe),Q=be*ue/P*I,oe=Y*ue/P*I;O.projectionMatrix.makePerspective(q,ee,Q,oe,I,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function V(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;M.near=T.near=b.near=O.near,M.far=T.far=b.far=O.far,(w!==M.near||A!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,A=M.far);const K=O.parent,ie=M.cameras;V(M,K);for(let fe=0;fe<ie.length;fe++)V(ie[fe],K);ie.length===2?k(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),F(O,M,K)};function F(O,K,ie){ie===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(ie.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=go*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)};let z=null;function X(O,K){if(u=K.getViewerPose(l||r),v=K,u!==null){const ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let fe=!1;ie.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let H=0;H<ie.length;H++){const Z=ie[H];let se=null;if(d!==null)se=d.getViewport(Z);else{const be=h.getViewSubImage(f,Z);se=be.viewport,H===0&&(e.setRenderTargetTextures(p,be.colorTexture,f.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(p))}let ue=E[H];ue===void 0&&(ue=new cn,ue.layers.enable(H),ue.viewport=new Nt,E[H]=ue),ue.matrix.fromArray(Z.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Z.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(se.x,se.y,se.width,se.height),H===0&&(M.matrix.copy(ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(ue)}}for(let ie=0;ie<y.length;ie++){const fe=_[ie],H=y[ie];fe!==null&&H!==void 0&&H.update(fe,K,l||r)}z&&z(O,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}const W=new Yf;W.setAnimationLoop(X),this.setAnimationLoop=function(O){z=O},this.dispose=function(){}}}function P_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),h(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),v(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),g(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},o={},r=[];const a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(v(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const S=_.program;n.updateUBOMapping(y,S);const b=e.render.frame;o[y.id]!==b&&(f(y),o[y.id]=b)}function u(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=s[y.id],x=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,T=x.length;b<T;b++){const E=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,w=E.length;M<w;M++){const A=E[M];if(d(A,b,M,S)===!0){const C=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let R=0;for(let D=0;D<L.length;D++){const U=L[D],k=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+R,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,S){const b=y.value,T=_+"_"+x;if(S[T]===void 0)return typeof b=="number"||typeof b=="boolean"?S[T]=b:S[T]=b.clone(),!0;{const E=S[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return S[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(y){const _=y.uniforms;let x=0;const S=16;for(let T=0,E=_.length;T<E;T++){const M=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,A=M.length;w<A;w++){const C=M[w],L=Array.isArray(C.value)?C.value:[C.value];for(let R=0,D=L.length;R<D;R++){const U=L[R],k=g(U),V=x%S;V!==0&&S-V<k.boundary&&(x+=S-V),C.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=k.storage}}}const b=x%S;return b>0&&(x+=S-b),y.__size=x,y.__cache={},this}function g(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class nh{constructor(e={}){const{canvas:t=Ap(),context:n=null,depth:s=!0,stencil:o=!0,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=r;const d=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;const _=this;let x=!1,S=0,b=0,T=null,E=-1,M=null;const w=new Nt,A=new Nt;let C=null;const L=new Fe(0);let R=0,D=t.width,U=t.height,k=1,V=null,F=null;const z=new Nt(0,0,D,U),X=new Nt(0,0,D,U);let W=!1;const O=new bc;let K=!1,ie=!1,fe=null;const H=new dt,Z=new De,se=new B,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function be(){return T===null?k:1}let Y=n;function Re(N,ne){for(let ce=0;ce<N.length;ce++){const le=N[ce],ae=t.getContext(le,ne);if(ae!==null)return ae}return null}try{const N={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Y===null){const ne=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ne.shift(),Y=Re(ne,N),Y===null)throw Re(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let de,J,re,xe,pe,I,P,q,ee,Q,oe,ye,me,j,he,ge,te,Te,Pe,Me,Ce,we,Ee,Ie;function ke(){de=new Vg(Y),J=new Ng(Y,de,e),de.init(J),we=new T_(Y,de,J),re=new w_(Y,de,J),xe=new Wg(Y),pe=new u_,I=new E_(Y,de,re,pe,J,we,xe),P=new Fg(_),q=new zg(_),ee=new Jp(Y,J),Ee=new Dg(Y,de,ee,J),Q=new Gg(Y,ee,xe,Ee),oe=new Yg(Y,Q,ee,xe),Pe=new jg(Y,J,I),ge=new Og(pe),ye=new l_(_,P,q,de,J,Ee,ge),me=new P_(_,pe),j=new h_,he=new __(de,J),Te=new Ig(_,P,q,re,oe,f,c),te=new S_(_,oe,J),Ie=new L_(Y,xe,J,re),Me=new Ug(Y,de,xe,J),Ce=new Hg(Y,de,xe,J),xe.programs=ye.programs,_.capabilities=J,_.extensions=de,_.properties=pe,_.renderLists=j,_.shadowMap=te,_.state=re,_.info=xe}ke();const Le=new R_(_,Y);this.xr=Le,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const N=de.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=de.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(N){N!==void 0&&(k=N,this.setSize(D,U,!1))},this.getSize=function(N){return N.set(D,U)},this.setSize=function(N,ne,ce=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,U=ne,t.width=Math.floor(N*k),t.height=Math.floor(ne*k),ce===!0&&(t.style.width=N+"px",t.style.height=ne+"px"),this.setViewport(0,0,N,ne)},this.getDrawingBufferSize=function(N){return N.set(D*k,U*k).floor()},this.setDrawingBufferSize=function(N,ne,ce){D=N,U=ne,k=ce,t.width=Math.floor(N*ce),t.height=Math.floor(ne*ce),this.setViewport(0,0,N,ne)},this.getCurrentViewport=function(N){return N.copy(w)},this.getViewport=function(N){return N.copy(z)},this.setViewport=function(N,ne,ce,le){N.isVector4?z.set(N.x,N.y,N.z,N.w):z.set(N,ne,ce,le),re.viewport(w.copy(z).multiplyScalar(k).floor())},this.getScissor=function(N){return N.copy(X)},this.setScissor=function(N,ne,ce,le){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,ne,ce,le),re.scissor(A.copy(X).multiplyScalar(k).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(N){re.setScissorTest(W=N)},this.setOpaqueSort=function(N){V=N},this.setTransparentSort=function(N){F=N},this.getClearColor=function(N){return N.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(N=!0,ne=!0,ce=!0){let le=0;if(N){let ae=!1;if(T!==null){const Ne=T.texture.format;ae=Ne===Df||Ne===If||Ne===Lf}if(ae){const Ne=T.texture.type,ze=Ne===pi||Ne===ai||Ne===_c||Ne===ki||Ne===Rf||Ne===Pf,Ve=Te.getClearColor(),Ge=Te.getClearAlpha(),je=Ve.r,He=Ve.g,Xe=Ve.b;ze?(d[0]=je,d[1]=He,d[2]=Xe,d[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,d)):(v[0]=je,v[1]=He,v[2]=Xe,v[3]=Ge,Y.clearBufferiv(Y.COLOR,0,v))}else le|=Y.COLOR_BUFFER_BIT}ne&&(le|=Y.DEPTH_BUFFER_BIT),ce&&(le|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),j.dispose(),he.dispose(),pe.dispose(),P.dispose(),q.dispose(),oe.dispose(),Ee.dispose(),Ie.dispose(),ye.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",gt),Le.removeEventListener("sessionend",Qe),fe&&(fe.dispose(),fe=null),At.stop()};function ve(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const N=xe.autoReset,ne=te.enabled,ce=te.autoUpdate,le=te.needsUpdate,ae=te.type;ke(),xe.autoReset=N,te.enabled=ne,te.autoUpdate=ce,te.needsUpdate=le,te.type=ae}function _e(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Se(N){const ne=N.target;ne.removeEventListener("dispose",Se),Be(ne)}function Be(N){Ue(N),pe.remove(N)}function Ue(N){const ne=pe.get(N).programs;ne!==void 0&&(ne.forEach(function(ce){ye.releaseProgram(ce)}),N.isShaderMaterial&&ye.releaseShaderCache(N))}this.renderBufferDirect=function(N,ne,ce,le,ae,Ne){ne===null&&(ne=ue);const ze=ae.isMesh&&ae.matrixWorld.determinant()<0,Ve=ud(N,ne,ce,le,ae);re.setMaterial(le,ze);let Ge=ce.index,je=1;if(le.wireframe===!0){if(Ge=Q.getWireframeAttribute(ce),Ge===void 0)return;je=2}const He=ce.drawRange,Xe=ce.attributes.position;let St=He.start*je,on=(He.start+He.count)*je;Ne!==null&&(St=Math.max(St,Ne.start*je),on=Math.min(on,(Ne.start+Ne.count)*je)),Ge!==null?(St=Math.max(St,0),on=Math.min(on,Ge.count)):Xe!=null&&(St=Math.max(St,0),on=Math.min(on,Xe.count));const It=on-St;if(It<0||It===1/0)return;Ee.setup(ae,le,Ve,ce,Ge);let Vn,yt=Me;if(Ge!==null&&(Vn=ee.get(Ge),yt=Ce,yt.setIndex(Vn)),ae.isMesh)le.wireframe===!0?(re.setLineWidth(le.wireframeLinewidth*be()),yt.setMode(Y.LINES)):yt.setMode(Y.TRIANGLES);else if(ae.isLine){let $e=le.linewidth;$e===void 0&&($e=1),re.setLineWidth($e*be()),ae.isLineSegments?yt.setMode(Y.LINES):ae.isLineLoop?yt.setMode(Y.LINE_LOOP):yt.setMode(Y.LINE_STRIP)}else ae.isPoints?yt.setMode(Y.POINTS):ae.isSprite&&yt.setMode(Y.TRIANGLES);if(ae.isBatchedMesh)yt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)yt.renderInstances(St,It,ae.count);else if(ce.isInstancedBufferGeometry){const $e=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Fr=Math.min(ce.instanceCount,$e);yt.renderInstances(St,It,Fr)}else yt.render(St,It)};function Ye(N,ne,ce){N.transparent===!0&&N.side===Bt&&N.forceSinglePass===!1?(N.side=Zt,N.needsUpdate=!0,Po(N,ne,ce),N.side=mi,N.needsUpdate=!0,Po(N,ne,ce),N.side=Bt):Po(N,ne,ce)}this.compile=function(N,ne,ce=null){ce===null&&(ce=N),m=he.get(ce),m.init(),y.push(m),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ne.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),N!==ce&&N.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ne.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),m.setupLights(_._useLegacyLights);const le=new Set;return N.traverse(function(ae){const Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){const Ve=Ne[ze];Ye(Ve,ce,ae),le.add(Ve)}else Ye(Ne,ce,ae),le.add(Ne)}),y.pop(),m=null,le},this.compileAsync=function(N,ne,ce=null){const le=this.compile(N,ne,ce);return new Promise(ae=>{function Ne(){if(le.forEach(function(ze){pe.get(ze).currentProgram.isReady()&&le.delete(ze)}),le.size===0){ae(N);return}setTimeout(Ne,10)}de.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Je=null;function ft(N){Je&&Je(N)}function gt(){At.stop()}function Qe(){At.start()}const At=new Yf;At.setAnimationLoop(ft),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(N){Je=N,Le.setAnimationLoop(N),N===null?At.stop():At.start()},Le.addEventListener("sessionstart",gt),Le.addEventListener("sessionend",Qe),this.render=function(N,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(ne),ne=Le.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,ne,T),m=he.get(N,y.length),m.init(),y.push(m),H.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),O.setFromProjectionMatrix(H),ie=this.localClippingEnabled,K=ge.init(this.clippingPlanes,ie),g=j.get(N,p.length),g.init(),p.push(g),sn(N,ne,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(V,F),this.info.render.frame++,K===!0&&ge.beginShadows();const ce=m.state.shadowsArray;if(te.render(ce,N,ne),K===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(g,N),m.setupLights(_._useLegacyLights),ne.isArrayCamera){const le=ne.cameras;for(let ae=0,Ne=le.length;ae<Ne;ae++){const ze=le[ae];os(g,N,ze,ze.viewport)}}else os(g,N,ne);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(_,N,ne),Ee.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function sn(N,ne,ce,le){if(N.visible===!1)return;if(N.layers.test(ne.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ne);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){le&&se.setFromMatrixPosition(N.matrixWorld).applyMatrix4(H);const ze=oe.update(N),Ve=N.material;Ve.visible&&g.push(N,ze,Ve,ce,se.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){const ze=oe.update(N),Ve=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),se.copy(N.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),se.copy(ze.boundingSphere.center)),se.applyMatrix4(N.matrixWorld).applyMatrix4(H)),Array.isArray(Ve)){const Ge=ze.groups;for(let je=0,He=Ge.length;je<He;je++){const Xe=Ge[je],St=Ve[Xe.materialIndex];St&&St.visible&&g.push(N,ze,St,ce,se.z,Xe)}}else Ve.visible&&g.push(N,ze,Ve,ce,se.z,null)}}const Ne=N.children;for(let ze=0,Ve=Ne.length;ze<Ve;ze++)sn(Ne[ze],ne,ce,le)}function os(N,ne,ce,le){const ae=N.opaque,Ne=N.transmissive,ze=N.transparent;m.setupLightsView(ce),K===!0&&ge.setGlobalState(_.clippingPlanes,ce),Ne.length>0&&Ws(ae,Ne,ne,ce),le&&re.viewport(w.copy(le)),ae.length>0&&wi(ae,ne,ce),Ne.length>0&&wi(Ne,ne,ce),ze.length>0&&wi(ze,ne,ce),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Ws(N,ne,ce,le){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;const Ne=J.isWebGL2;fe===null&&(fe=new qi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?mo:pi,minFilter:po,samples:Ne?4:0})),_.getDrawingBufferSize(Z),Ne?fe.setSize(Z.x,Z.y):fe.setSize(gr(Z.x),gr(Z.y));const ze=_.getRenderTarget();_.setRenderTarget(fe),_.getClearColor(L),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();const Ve=_.toneMapping;_.toneMapping=di,wi(N,ce,le),I.updateMultisampleRenderTarget(fe),I.updateRenderTargetMipmap(fe);let Ge=!1;for(let je=0,He=ne.length;je<He;je++){const Xe=ne[je],St=Xe.object,on=Xe.geometry,It=Xe.material,Vn=Xe.group;if(It.side===Bt&&St.layers.test(le.layers)){const yt=It.side;It.side=Zt,It.needsUpdate=!0,rl(St,ce,le,on,It,Vn),It.side=yt,It.needsUpdate=!0,Ge=!0}}Ge===!0&&(I.updateMultisampleRenderTarget(fe),I.updateRenderTargetMipmap(fe)),_.setRenderTarget(ze),_.setClearColor(L,R),_.toneMapping=Ve}function wi(N,ne,ce){const le=ne.isScene===!0?ne.overrideMaterial:null;for(let ae=0,Ne=N.length;ae<Ne;ae++){const ze=N[ae],Ve=ze.object,Ge=ze.geometry,je=le===null?ze.material:le,He=ze.group;Ve.layers.test(ce.layers)&&rl(Ve,ne,ce,Ge,je,He)}}function rl(N,ne,ce,le,ae,Ne){N.onBeforeRender(_,ne,ce,le,ae,Ne),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ae.onBeforeRender(_,ne,ce,le,N,Ne),ae.transparent===!0&&ae.side===Bt&&ae.forceSinglePass===!1?(ae.side=Zt,ae.needsUpdate=!0,_.renderBufferDirect(ce,ne,le,ae,N,Ne),ae.side=mi,ae.needsUpdate=!0,_.renderBufferDirect(ce,ne,le,ae,N,Ne),ae.side=Bt):_.renderBufferDirect(ce,ne,le,ae,N,Ne),N.onAfterRender(_,ne,ce,le,ae,Ne)}function Po(N,ne,ce){ne.isScene!==!0&&(ne=ue);const le=pe.get(N),ae=m.state.lights,Ne=m.state.shadowsArray,ze=ae.state.version,Ve=ye.getParameters(N,ae.state,Ne,ne,ce),Ge=ye.getProgramCacheKey(Ve);let je=le.programs;le.environment=N.isMeshStandardMaterial?ne.environment:null,le.fog=ne.fog,le.envMap=(N.isMeshStandardMaterial?q:P).get(N.envMap||le.environment),je===void 0&&(N.addEventListener("dispose",Se),je=new Map,le.programs=je);let He=je.get(Ge);if(He!==void 0){if(le.currentProgram===He&&le.lightsStateVersion===ze)return cl(N,Ve),He}else Ve.uniforms=ye.getUniforms(N),N.onBuild(ce,Ve,_),N.onBeforeCompile(Ve,_),He=ye.acquireProgram(Ve,Ge),je.set(Ge,He),le.uniforms=Ve.uniforms;const Xe=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),cl(N,Ve),le.needsLights=hd(N),le.lightsStateVersion=ze,le.needsLights&&(Xe.ambientLightColor.value=ae.state.ambient,Xe.lightProbe.value=ae.state.probe,Xe.directionalLights.value=ae.state.directional,Xe.directionalLightShadows.value=ae.state.directionalShadow,Xe.spotLights.value=ae.state.spot,Xe.spotLightShadows.value=ae.state.spotShadow,Xe.rectAreaLights.value=ae.state.rectArea,Xe.ltc_1.value=ae.state.rectAreaLTC1,Xe.ltc_2.value=ae.state.rectAreaLTC2,Xe.pointLights.value=ae.state.point,Xe.pointLightShadows.value=ae.state.pointShadow,Xe.hemisphereLights.value=ae.state.hemi,Xe.directionalShadowMap.value=ae.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Xe.spotShadowMap.value=ae.state.spotShadowMap,Xe.spotLightMatrix.value=ae.state.spotLightMatrix,Xe.spotLightMap.value=ae.state.spotLightMap,Xe.pointShadowMap.value=ae.state.pointShadowMap,Xe.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.currentProgram=He,le.uniformsList=null,He}function al(N){if(N.uniformsList===null){const ne=N.currentProgram.getUniforms();N.uniformsList=ar.seqWithValue(ne.seq,N.uniforms)}return N.uniformsList}function cl(N,ne){const ce=pe.get(N);ce.outputColorSpace=ne.outputColorSpace,ce.batching=ne.batching,ce.instancing=ne.instancing,ce.instancingColor=ne.instancingColor,ce.skinning=ne.skinning,ce.morphTargets=ne.morphTargets,ce.morphNormals=ne.morphNormals,ce.morphColors=ne.morphColors,ce.morphTargetsCount=ne.morphTargetsCount,ce.numClippingPlanes=ne.numClippingPlanes,ce.numIntersection=ne.numClipIntersection,ce.vertexAlphas=ne.vertexAlphas,ce.vertexTangents=ne.vertexTangents,ce.toneMapping=ne.toneMapping}function ud(N,ne,ce,le,ae){ne.isScene!==!0&&(ne=ue),I.resetTextureUnits();const Ne=ne.fog,ze=le.isMeshStandardMaterial?ne.environment:null,Ve=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Zn,Ge=(le.isMeshStandardMaterial?q:P).get(le.envMap||ze),je=le.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,He=!!ce.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Xe=!!ce.morphAttributes.position,St=!!ce.morphAttributes.normal,on=!!ce.morphAttributes.color;let It=di;le.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(It=_.toneMapping);const Vn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,yt=Vn!==void 0?Vn.length:0,$e=pe.get(le),Fr=m.state.lights;if(K===!0&&(ie===!0||N!==M)){const pn=N===M&&le.id===E;ge.setState(le,N,pn)}let Mt=!1;le.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Fr.state.version||$e.outputColorSpace!==Ve||ae.isBatchedMesh&&$e.batching===!1||!ae.isBatchedMesh&&$e.batching===!0||ae.isInstancedMesh&&$e.instancing===!1||!ae.isInstancedMesh&&$e.instancing===!0||ae.isSkinnedMesh&&$e.skinning===!1||!ae.isSkinnedMesh&&$e.skinning===!0||ae.isInstancedMesh&&$e.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&$e.instancingColor===!1&&ae.instanceColor!==null||$e.envMap!==Ge||le.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ge.numPlanes||$e.numIntersection!==ge.numIntersection)||$e.vertexAlphas!==je||$e.vertexTangents!==He||$e.morphTargets!==Xe||$e.morphNormals!==St||$e.morphColors!==on||$e.toneMapping!==It||J.isWebGL2===!0&&$e.morphTargetsCount!==yt)&&(Mt=!0):(Mt=!0,$e.__version=le.version);let Ei=$e.currentProgram;Mt===!0&&(Ei=Po(le,ne,ae));let ll=!1,Xs=!1,Br=!1;const kt=Ei.getUniforms(),Ti=$e.uniforms;if(re.useProgram(Ei.program)&&(ll=!0,Xs=!0,Br=!0),le.id!==E&&(E=le.id,Xs=!0),ll||M!==N){kt.setValue(Y,"projectionMatrix",N.projectionMatrix),kt.setValue(Y,"viewMatrix",N.matrixWorldInverse);const pn=kt.map.cameraPosition;pn!==void 0&&pn.setValue(Y,se.setFromMatrixPosition(N.matrixWorld)),J.logarithmicDepthBuffer&&kt.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&kt.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,Xs=!0,Br=!0)}if(ae.isSkinnedMesh){kt.setOptional(Y,ae,"bindMatrix"),kt.setOptional(Y,ae,"bindMatrixInverse");const pn=ae.skeleton;pn&&(J.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),kt.setValue(Y,"boneTexture",pn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ae.isBatchedMesh&&(kt.setOptional(Y,ae,"batchingTexture"),kt.setValue(Y,"batchingTexture",ae._matricesTexture,I));const kr=ce.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0&&J.isWebGL2===!0)&&Pe.update(ae,ce,Ei),(Xs||$e.receiveShadow!==ae.receiveShadow)&&($e.receiveShadow=ae.receiveShadow,kt.setValue(Y,"receiveShadow",ae.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Ti.envMap.value=Ge,Ti.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Xs&&(kt.setValue(Y,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&fd(Ti,Br),Ne&&le.fog===!0&&me.refreshFogUniforms(Ti,Ne),me.refreshMaterialUniforms(Ti,le,k,U,fe),ar.upload(Y,al($e),Ti,I)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(ar.upload(Y,al($e),Ti,I),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&kt.setValue(Y,"center",ae.center),kt.setValue(Y,"modelViewMatrix",ae.modelViewMatrix),kt.setValue(Y,"normalMatrix",ae.normalMatrix),kt.setValue(Y,"modelMatrix",ae.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const pn=le.uniformsGroups;for(let zr=0,dd=pn.length;zr<dd;zr++)if(J.isWebGL2){const ul=pn[zr];Ie.update(ul,Ei),Ie.bind(ul,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function fd(N,ne){N.ambientLightColor.needsUpdate=ne,N.lightProbe.needsUpdate=ne,N.directionalLights.needsUpdate=ne,N.directionalLightShadows.needsUpdate=ne,N.pointLights.needsUpdate=ne,N.pointLightShadows.needsUpdate=ne,N.spotLights.needsUpdate=ne,N.spotLightShadows.needsUpdate=ne,N.rectAreaLights.needsUpdate=ne,N.hemisphereLights.needsUpdate=ne}function hd(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,ne,ce){pe.get(N.texture).__webglTexture=ne,pe.get(N.depthTexture).__webglTexture=ce;const le=pe.get(N);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ce===void 0,le.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,ne){const ce=pe.get(N);ce.__webglFramebuffer=ne,ce.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(N,ne=0,ce=0){T=N,S=ne,b=ce;let le=!0,ae=null,Ne=!1,ze=!1;if(N){const Ge=pe.get(N);Ge.__useDefaultFramebuffer!==void 0?(re.bindFramebuffer(Y.FRAMEBUFFER,null),le=!1):Ge.__webglFramebuffer===void 0?I.setupRenderTarget(N):Ge.__hasExternalTextures&&I.rebindTextures(N,pe.get(N.texture).__webglTexture,pe.get(N.depthTexture).__webglTexture);const je=N.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ze=!0);const He=pe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(He[ne])?ae=He[ne][ce]:ae=He[ne],Ne=!0):J.isWebGL2&&N.samples>0&&I.useMultisampledRTT(N)===!1?ae=pe.get(N).__webglMultisampledFramebuffer:Array.isArray(He)?ae=He[ce]:ae=He,w.copy(N.viewport),A.copy(N.scissor),C=N.scissorTest}else w.copy(z).multiplyScalar(k).floor(),A.copy(X).multiplyScalar(k).floor(),C=W;if(re.bindFramebuffer(Y.FRAMEBUFFER,ae)&&J.drawBuffers&&le&&re.drawBuffers(N,ae),re.viewport(w),re.scissor(A),re.setScissorTest(C),Ne){const Ge=pe.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge.__webglTexture,ce)}else if(ze){const Ge=pe.get(N.texture),je=ne||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.__webglTexture,ce||0,je)}E=-1},this.readRenderTargetPixels=function(N,ne,ce,le,ae,Ne,ze){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=pe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve){re.bindFramebuffer(Y.FRAMEBUFFER,Ve);try{const Ge=N.texture,je=Ge.format,He=Ge.type;if(je!==Ln&&we.convert(je)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Xe=He===mo&&(de.has("EXT_color_buffer_half_float")||J.isWebGL2&&de.has("EXT_color_buffer_float"));if(He!==pi&&we.convert(He)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===ci&&(J.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=N.width-le&&ce>=0&&ce<=N.height-ae&&Y.readPixels(ne,ce,le,ae,we.convert(je),we.convert(He),Ne)}finally{const Ge=T!==null?pe.get(T).__webglFramebuffer:null;re.bindFramebuffer(Y.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(N,ne,ce=0){const le=Math.pow(2,-ce),ae=Math.floor(ne.image.width*le),Ne=Math.floor(ne.image.height*le);I.setTexture2D(ne,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ce,0,0,N.x,N.y,ae,Ne),re.unbindTexture()},this.copyTextureToTexture=function(N,ne,ce,le=0){const ae=ne.image.width,Ne=ne.image.height,ze=we.convert(ce.format),Ve=we.convert(ce.type);I.setTexture2D(ce,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ce.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,ce.unpackAlignment),ne.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,le,N.x,N.y,ae,Ne,ze,Ve,ne.image.data):ne.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,le,N.x,N.y,ne.mipmaps[0].width,ne.mipmaps[0].height,ze,ne.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,le,N.x,N.y,ze,Ve,ne.image),le===0&&ce.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),re.unbindTexture()},this.copyTextureToTexture3D=function(N,ne,ce,le,ae=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ne=N.max.x-N.min.x+1,ze=N.max.y-N.min.y+1,Ve=N.max.z-N.min.z+1,Ge=we.convert(le.format),je=we.convert(le.type);let He;if(le.isData3DTexture)I.setTexture3D(le,0),He=Y.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)I.setTexture2DArray(le,0),He=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,le.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,le.unpackAlignment);const Xe=Y.getParameter(Y.UNPACK_ROW_LENGTH),St=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),on=Y.getParameter(Y.UNPACK_SKIP_PIXELS),It=Y.getParameter(Y.UNPACK_SKIP_ROWS),Vn=Y.getParameter(Y.UNPACK_SKIP_IMAGES),yt=ce.isCompressedTexture?ce.mipmaps[ae]:ce.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,yt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,N.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,N.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,N.min.z),ce.isDataTexture||ce.isData3DTexture?Y.texSubImage3D(He,ae,ne.x,ne.y,ne.z,Ne,ze,Ve,Ge,je,yt.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(He,ae,ne.x,ne.y,ne.z,Ne,ze,Ve,Ge,yt.data)):Y.texSubImage3D(He,ae,ne.x,ne.y,ne.z,Ne,ze,Ve,Ge,je,yt),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Xe),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,St),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,on),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,It),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Vn),ae===0&&le.generateMipmaps&&Y.generateMipmap(He),re.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?I.setTextureCube(N,0):N.isData3DTexture?I.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?I.setTexture2DArray(N,0):I.setTexture2D(N,0),re.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,re.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===yc?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===Ar?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ft?Vi:Nf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Vi?Ft:Zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class I_ extends nh{}I_.prototype.isWebGL1Renderer=!0;class D_ extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Pu extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new dt,Lu=new dt,Qo=[],Iu=new es,U_=new dt,Ks=new lt,Zs=new ts;class wo extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pu(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Iu.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Zs.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,bs),Lu.multiplyMatrices(n,bs),Ks.matrixWorld=Lu,Ks.raycast(e,Qo);for(let r=0,a=Qo.length;r<a;r++){const c=Qo[r];c.instanceId=o,c.object=this,t.push(c)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pu(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class ih extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Du=new B,Uu=new B,Nu=new dt,va=new Cr,er=new ts;class N_ extends ut{constructor(e=new _t,t=new ih){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Du.fromBufferAttribute(t,s-1),Uu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Du.distanceTo(Uu);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),er.radius+=o,e.ray.intersectsSphere(er)===!1)return;Nu.copy(s).invert(),va.copy(e.ray).applyMatrix4(Nu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new B,u=new B,h=new B,f=new B,d=this.isLineSegments?2:1,v=n.index,m=n.attributes.position;if(v!==null){const p=Math.max(0,r.start),y=Math.min(v.count,r.start+r.count);for(let _=p,x=y-1;_<x;_+=d){const S=v.getX(_),b=v.getX(_+1);if(l.fromBufferAttribute(m,S),u.fromBufferAttribute(m,b),va.distanceSqToSegment(l,u,f,h)>c)continue;f.applyMatrix4(this.matrixWorld);const E=e.ray.origin.distanceTo(f);E<e.near||E>e.far||t.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,r.start),y=Math.min(m.count,r.start+r.count);for(let _=p,x=y-1;_<x;_+=d){if(l.fromBufferAttribute(m,_),u.fromBufferAttribute(m,_+1),va.distanceSqToSegment(l,u,f,h)>c)continue;f.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(f);b<e.near||b>e.far||t.push({distance:b,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}const Ou=new B,Fu=new B;class O_ extends N_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Ou.fromBufferAttribute(t,s),Fu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Fu);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class F_ extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bu=new dt,Qa=new Cr,tr=new ts,nr=new B;class B_ extends ut{constructor(e=new _t,t=new F_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=o,e.ray.intersectsSphere(tr)===!1)return;Bu.copy(s).invert(),Qa.copy(e.ray).applyMatrix4(Bu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let v=f,g=d;v<g;v++){const m=l.getX(v);nr.fromBufferAttribute(h,m),ku(nr,m,c,s,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let v=f,g=d;v<g;v++)nr.fromBufferAttribute(h,v),ku(nr,v,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ku(i,e,t,n,s,o,r){const a=Qa.distanceSqToPoint(i);if(a<t){const c=new B;Qa.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:r})}}class k_ extends nn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const u=n[s],f=n[s+1]-u,d=(r-u)/f;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new De:new B);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new B,s=[],o=[],r=[],a=new B,c=new dt;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new B)}o[0]=new B,r[0]=new B;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,v))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(Rt(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let v=1;v<=e;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sh extends kn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new De,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class z_ extends sh{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let f=(r-o)/l-(a-o)/(l+u)+(a-r)/u,d=(a-r)/u-(c-r)/(u+h)+(c-a)/h;f*=u,d*=u,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const ir=new B,_a=new wc,ya=new wc,xa=new wc;class Ec extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(ir.subVectors(s[0],s[1]).add(s[0]),l=ir);const h=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(ir.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),_a.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,v,g,m),ya.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,v,g,m),xa.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,v,g,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ya.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),xa.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(_a.calc(c),ya.calc(c),xa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zu(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function V_(i,e){const t=1-i;return t*t*e}function G_(i,e){return 2*(1-i)*i*e}function H_(i,e){return i*i*e}function oo(i,e,t,n){return V_(i,e)+G_(i,t)+H_(i,n)}function W_(i,e){const t=1-i;return t*t*t*e}function X_(i,e){const t=1-i;return 3*t*t*i*e}function q_(i,e){return 3*(1-i)*i*i*e}function j_(i,e){return i*i*i*e}function ro(i,e,t,n,s){return W_(i,e)+X_(i,t)+q_(i,n)+j_(i,s)}class Y_ extends kn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ro(e,s.x,o.x,r.x,a.x),ro(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $_ extends kn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ro(e,s.x,o.x,r.x,a.x),ro(e,s.y,o.y,r.y,a.y),ro(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K_ extends kn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z_ extends kn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J_ extends kn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(oo(e,s.x,o.x,r.x),oo(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tc extends kn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(oo(e,s.x,o.x,r.x),oo(e,s.y,o.y,r.y),oo(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Q_ extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(zu(a,c.x,l.x,u.x,h.x),zu(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new De().fromArray(s))}return this}}var ec=Object.freeze({__proto__:null,ArcCurve:z_,CatmullRomCurve3:Ec,CubicBezierCurve:Y_,CubicBezierCurve3:$_,EllipseCurve:sh,LineCurve:K_,LineCurve3:Z_,QuadraticBezierCurve:J_,QuadraticBezierCurve3:Tc,SplineCurve:Q_});class ey extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this}}class Ac extends _t{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/t,h=new B,f=new De,d=new B,v=new B,g=new B;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(v)}for(let y=0;y<=t;y++){const _=n+y*u*s,x=Math.sin(_),S=Math.cos(_);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*S,r.push(h.x,h.y,h.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);const T=c[3*b+0]*x,E=c[3*b+1],M=c[3*b+0]*S;l.push(T,E,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,S=x,b=x+e.length,T=x+e.length+1,E=x+1;o.push(S,b,E),o.push(T,E,b)}this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.points,e.segments,e.phiStart,e.phiLength)}}class Qt extends _t{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],f=[],d=[];let v=0;const g=[],m=n/2;let p=0;y(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function y(){const x=new B,S=new B;let b=0;const T=(t-e)/n;for(let E=0;E<=o;E++){const M=[],w=E/o,A=w*(t-e)+e;for(let C=0;C<=s;C++){const L=C/s,R=L*c+a,D=Math.sin(R),U=Math.cos(R);S.x=A*D,S.y=-w*n+m,S.z=A*U,h.push(S.x,S.y,S.z),x.set(D,T,U).normalize(),f.push(x.x,x.y,x.z),d.push(L,1-w),M.push(v++)}g.push(M)}for(let E=0;E<s;E++)for(let M=0;M<o;M++){const w=g[M][E],A=g[M+1][E],C=g[M+1][E+1],L=g[M][E+1];u.push(w,A,L),u.push(A,C,L),b+=6}l.addGroup(p,b,0),p+=b}function _(x){const S=v,b=new De,T=new B;let E=0;const M=x===!0?e:t,w=x===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),v++;const A=v;for(let C=0;C<=s;C++){const R=C/s*c+a,D=Math.cos(R),U=Math.sin(R);T.x=M*U,T.y=m*w,T.z=M*D,h.push(T.x,T.y,T.z),f.push(0,w,0),b.x=D*.5+.5,b.y=U*.5*w+.5,d.push(b.x,b.y),v++}for(let C=0;C<s;C++){const L=S+C,R=A+C;x===!0?u.push(R,R+1,L):u.push(R+1,R,L),E+=3}l.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji extends Qt{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ji(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lr extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new B,x=new B,S=new B;for(let b=0;b<t.length;b+=3)d(t[b+0],_),d(t[b+1],x),d(t[b+2],S),c(_,x,S,y)}function c(y,_,x,S){const b=S+1,T=[];for(let E=0;E<=b;E++){T[E]=[];const M=y.clone().lerp(x,E/b),w=_.clone().lerp(x,E/b),A=b-E;for(let C=0;C<=A;C++)C===0&&E===b?T[E][C]=M:T[E][C]=M.clone().lerp(w,C/A)}for(let E=0;E<b;E++)for(let M=0;M<2*(b-E)-1;M++){const w=Math.floor(M/2);M%2===0?(f(T[E][w+1]),f(T[E+1][w]),f(T[E][w])):(f(T[E][w+1]),f(T[E+1][w+1]),f(T[E+1][w]))}}function l(y){const _=new B;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function u(){const y=new B;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=m(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;r.push(x,1-S)}v(),h()}function h(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],S=r[y+4],b=Math.max(_,x,S),T=Math.min(_,x,S);b>.9&&T<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),S<.2&&(r[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function v(){const y=new B,_=new B,x=new B,S=new B,b=new De,T=new De,E=new De;for(let M=0,w=0;M<o.length;M+=9,w+=6){y.set(o[M+0],o[M+1],o[M+2]),_.set(o[M+3],o[M+4],o[M+5]),x.set(o[M+6],o[M+7],o[M+8]),b.set(r[w+0],r[w+1]),T.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),S.copy(y).add(_).add(x).divideScalar(3);const A=m(S);g(b,w+0,y,A),g(T,w+2,_,A),g(E,w+4,x,A)}}function g(y,_,x,S){S<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.vertices,e.indices,e.radius,e.details)}}class Cc extends Lr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cc(e.radius,e.detail)}}class Eo extends Lr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Eo(e.radius,e.detail)}}class gi extends _t{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const f=(t-e)/s,d=new B,v=new De;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const p=o+m/n*r;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}h+=f}for(let g=0;g<s;g++){const m=g*(n+1);for(let p=0;p<n;p++){const y=p+m,_=y,x=y+n+1,S=y+n+2,b=y+1;a.push(_,x,b),a.push(x,S,b)}}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class is extends _t{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new B,f=new B,d=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&r===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const b=S/t;h.x=-e*Math.cos(s+b*o)*Math.sin(r+_*a),h.y=e*Math.cos(r+_*a),h.z=e*Math.sin(s+b*o)*Math.sin(r+_*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(b+x,1-_),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=u[p][y+1],x=u[p][y],S=u[p+1][y],b=u[p+1][y+1];(p!==0||r>0)&&d.push(_,x,b),(p!==n-1||c<Math.PI)&&d.push(x,S,b)}this.setIndex(d),this.setAttribute("position",new Ze(v,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rc extends _t{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){const g=v/s*o,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(v/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){const g=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,p=(s+1)*(d-1)+v,y=(s+1)*d+v;r.push(g,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pc extends _t{constructor(e=new Tc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new B,c=new B,l=new De;let u=new B;const h=[],f=[],d=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function g(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),y(),p()}function m(_){u=e.getPointAt(_/t,u);const x=r.normals[_],S=r.binormals[_];for(let b=0;b<=s;b++){const T=b/s*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);c.x=M*x.x+E*S.x,c.y=M*x.y+E*S.y,c.z=M*x.z+E*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){const S=(s+1)*(_-1)+(x-1),b=(s+1)*_+(x-1),T=(s+1)*_+x,E=(s+1)*(_-1)+x;v.push(S,b,E),v.push(b,T,E)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Pc(new ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class xi extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lc extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class ty extends Lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ma=new dt,Vu=new B,Gu=new B;class ny{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class iy extends ny{constructor(){super(new $f(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sy extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new iy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oy extends Lc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class oh{constructor(e,t,n=0,s=1/0){this.ray=new Cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return tc(e,this,n,t),n.sort(Hu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)tc(e[s],this,n,t);return n.sort(Hu),n}}function Hu(i,e){return i.distance-e.distance}function tc(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){const s=i.children;for(let o=0,r=s.length;o<r;o++)tc(s[o],e,t,!0)}}const Wu=new B,sr=new B;class ry{constructor(e=new B,t=new B){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Wu.subVectors(e,this.start),sr.subVectors(this.end,this.start);const n=sr.dot(sr);let o=sr.dot(Wu)/n;return t&&(o=Rt(o,0,1)),o}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);const ba={type:"change"},Sa={type:"start"},wa={type:"end"};class ay extends Qi{constructor(e,t){super();const n=this,s={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4};this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.target=new B;const o=1e-6,r=new B;let a=1,c=s.NONE,l=s.NONE,u=0,h=0,f=0;const d=new B,v=new De,g=new De,m=new B,p=new De,y=new De,_=new De,x=new De,S=[],b={};this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.up0=this.object.up.clone(),this.zoom0=this.object.zoom,this.handleResize=function(){const H=n.domElement.getBoundingClientRect(),Z=n.domElement.ownerDocument.documentElement;n.screen.left=H.left+window.pageXOffset-Z.clientLeft,n.screen.top=H.top+window.pageYOffset-Z.clientTop,n.screen.width=H.width,n.screen.height=H.height};const T=function(){const H=new De;return function(se,ue){return H.set((se-n.screen.left)/n.screen.width,(ue-n.screen.top)/n.screen.height),H}}(),E=function(){const H=new De;return function(se,ue){return H.set((se-n.screen.width*.5-n.screen.left)/(n.screen.width*.5),(n.screen.height+2*(n.screen.top-ue))/n.screen.width),H}}();this.rotateCamera=function(){const H=new B,Z=new Wt,se=new B,ue=new B,be=new B,Y=new B;return function(){Y.set(g.x-v.x,g.y-v.y,0);let de=Y.length();de?(d.copy(n.object.position).sub(n.target),se.copy(d).normalize(),ue.copy(n.object.up).normalize(),be.crossVectors(ue,se).normalize(),ue.setLength(g.y-v.y),be.setLength(g.x-v.x),Y.copy(ue.add(be)),H.crossVectors(Y,d).normalize(),de*=n.rotateSpeed,Z.setFromAxisAngle(H,de),d.applyQuaternion(Z),n.object.up.applyQuaternion(Z),m.copy(H),f=de):!n.staticMoving&&f&&(f*=Math.sqrt(1-n.dynamicDampingFactor),d.copy(n.object.position).sub(n.target),Z.setFromAxisAngle(m,f),d.applyQuaternion(Z),n.object.up.applyQuaternion(Z)),v.copy(g)}}(),this.zoomCamera=function(){let H;c===s.TOUCH_ZOOM_PAN?(H=u/h,u=h,n.object.isPerspectiveCamera?d.multiplyScalar(H):n.object.isOrthographicCamera?(n.object.zoom=Jn.clamp(n.object.zoom/H,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(H=1+(y.y-p.y)*n.zoomSpeed,H!==1&&H>0&&(n.object.isPerspectiveCamera?d.multiplyScalar(H):n.object.isOrthographicCamera?(n.object.zoom=Jn.clamp(n.object.zoom/H,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),n.staticMoving?p.copy(y):p.y+=(y.y-p.y)*this.dynamicDampingFactor)},this.panCamera=function(){const H=new De,Z=new B,se=new B;return function(){if(H.copy(x).sub(_),H.lengthSq()){if(n.object.isOrthographicCamera){const be=(n.object.right-n.object.left)/n.object.zoom/n.domElement.clientWidth,Y=(n.object.top-n.object.bottom)/n.object.zoom/n.domElement.clientWidth;H.x*=be,H.y*=Y}H.multiplyScalar(d.length()*n.panSpeed),se.copy(d).cross(n.object.up).setLength(H.x),se.add(Z.copy(n.object.up).setLength(H.y)),n.object.position.add(se),n.target.add(se),n.staticMoving?_.copy(x):_.add(H.subVectors(x,_).multiplyScalar(n.dynamicDampingFactor))}}}(),this.checkDistances=function(){(!n.noZoom||!n.noPan)&&(d.lengthSq()>n.maxDistance*n.maxDistance&&(n.object.position.addVectors(n.target,d.setLength(n.maxDistance)),p.copy(y)),d.lengthSq()<n.minDistance*n.minDistance&&(n.object.position.addVectors(n.target,d.setLength(n.minDistance)),p.copy(y)))},this.update=function(){d.subVectors(n.object.position,n.target),n.noRotate||n.rotateCamera(),n.noZoom||n.zoomCamera(),n.noPan||n.panCamera(),n.object.position.addVectors(n.target,d),n.object.isPerspectiveCamera?(n.checkDistances(),n.object.lookAt(n.target),r.distanceToSquared(n.object.position)>o&&(n.dispatchEvent(ba),r.copy(n.object.position))):n.object.isOrthographicCamera?(n.object.lookAt(n.target),(r.distanceToSquared(n.object.position)>o||a!==n.object.zoom)&&(n.dispatchEvent(ba),r.copy(n.object.position),a=n.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type")},this.reset=function(){c=s.NONE,l=s.NONE,n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.up.copy(n.up0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),d.subVectors(n.object.position,n.target),n.object.lookAt(n.target),n.dispatchEvent(ba),r.copy(n.object.position),a=n.object.zoom};function M(H){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(H.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",A)),O(H),H.pointerType==="touch"?F(H):D(H))}function w(H){n.enabled!==!1&&(H.pointerType==="touch"?z(H):U(H))}function A(H){n.enabled!==!1&&(H.pointerType==="touch"?X(H):k(),K(H),S.length===0&&(n.domElement.releasePointerCapture(H.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",A)))}function C(H){K(H)}function L(H){n.enabled!==!1&&(window.removeEventListener("keydown",L),l===s.NONE&&(H.code===n.keys[s.ROTATE]&&!n.noRotate?l=s.ROTATE:H.code===n.keys[s.ZOOM]&&!n.noZoom?l=s.ZOOM:H.code===n.keys[s.PAN]&&!n.noPan&&(l=s.PAN)))}function R(){n.enabled!==!1&&(l=s.NONE,window.addEventListener("keydown",L))}function D(H){if(c===s.NONE)switch(H.button){case n.mouseButtons.LEFT:c=s.ROTATE;break;case n.mouseButtons.MIDDLE:c=s.ZOOM;break;case n.mouseButtons.RIGHT:c=s.PAN;break}const Z=l!==s.NONE?l:c;Z===s.ROTATE&&!n.noRotate?(g.copy(E(H.pageX,H.pageY)),v.copy(g)):Z===s.ZOOM&&!n.noZoom?(p.copy(T(H.pageX,H.pageY)),y.copy(p)):Z===s.PAN&&!n.noPan&&(_.copy(T(H.pageX,H.pageY)),x.copy(_)),n.dispatchEvent(Sa)}function U(H){const Z=l!==s.NONE?l:c;Z===s.ROTATE&&!n.noRotate?(v.copy(g),g.copy(E(H.pageX,H.pageY))):Z===s.ZOOM&&!n.noZoom?y.copy(T(H.pageX,H.pageY)):Z===s.PAN&&!n.noPan&&x.copy(T(H.pageX,H.pageY))}function k(){c=s.NONE,n.dispatchEvent(wa)}function V(H){if(n.enabled!==!1&&n.noZoom!==!0){switch(H.preventDefault(),H.deltaMode){case 2:p.y-=H.deltaY*.025;break;case 1:p.y-=H.deltaY*.01;break;default:p.y-=H.deltaY*25e-5;break}n.dispatchEvent(Sa),n.dispatchEvent(wa)}}function F(H){switch(ie(H),S.length){case 1:c=s.TOUCH_ROTATE,g.copy(E(S[0].pageX,S[0].pageY)),v.copy(g);break;default:c=s.TOUCH_ZOOM_PAN;const Z=S[0].pageX-S[1].pageX,se=S[0].pageY-S[1].pageY;h=u=Math.sqrt(Z*Z+se*se);const ue=(S[0].pageX+S[1].pageX)/2,be=(S[0].pageY+S[1].pageY)/2;_.copy(T(ue,be)),x.copy(_);break}n.dispatchEvent(Sa)}function z(H){switch(ie(H),S.length){case 1:v.copy(g),g.copy(E(H.pageX,H.pageY));break;default:const Z=fe(H),se=H.pageX-Z.x,ue=H.pageY-Z.y;h=Math.sqrt(se*se+ue*ue);const be=(H.pageX+Z.x)/2,Y=(H.pageY+Z.y)/2;x.copy(T(be,Y));break}}function X(H){switch(S.length){case 0:c=s.NONE;break;case 1:c=s.TOUCH_ROTATE,g.copy(E(H.pageX,H.pageY)),v.copy(g);break;case 2:c=s.TOUCH_ZOOM_PAN;for(let Z=0;Z<S.length;Z++)if(S[Z].pointerId!==H.pointerId){const se=b[S[Z].pointerId];g.copy(E(se.x,se.y)),v.copy(g);break}break}n.dispatchEvent(wa)}function W(H){n.enabled!==!1&&H.preventDefault()}function O(H){S.push(H)}function K(H){delete b[H.pointerId];for(let Z=0;Z<S.length;Z++)if(S[Z].pointerId==H.pointerId){S.splice(Z,1);return}}function ie(H){let Z=b[H.pointerId];Z===void 0&&(Z=new De,b[H.pointerId]=Z),Z.set(H.pageX,H.pageY)}function fe(H){const Z=H.pointerId===S[0].pointerId?S[1]:S[0];return b[Z.pointerId]}this.dispose=function(){n.domElement.removeEventListener("contextmenu",W),n.domElement.removeEventListener("pointerdown",M),n.domElement.removeEventListener("pointercancel",C),n.domElement.removeEventListener("wheel",V),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",A),window.removeEventListener("keydown",L),window.removeEventListener("keyup",R)},this.domElement.addEventListener("contextmenu",W),this.domElement.addEventListener("pointerdown",M),this.domElement.addEventListener("pointercancel",C),this.domElement.addEventListener("wheel",V,{passive:!1}),window.addEventListener("keydown",L),window.addEventListener("keyup",R),this.handleResize(),this.update()}}class rh extends _t{constructor(e=1,t=0){super(),this.type="GoldbergGeometry",this.parameters={radius:e,detail:t};const n=this.generate(e,t);this.copy(n),this.userData=n.userData}generate(e,t){const n=new Eo(e,t);let s=null;const o=this.mergeVertices(n),r=o.attributes.position,a=o.index,c=[];for(let p=0;p<r.count;p++)c[p]=[];const l=[],u=a.count/3;for(let p=0;p<u;p++){const y=a.getX(p*3+0),_=a.getX(p*3+1),x=a.getX(p*3+2);c[y].push(p),c[_].push(p),c[x].push(p);const S=new B().fromBufferAttribute(r,y),b=new B().fromBufferAttribute(r,_),T=new B().fromBufferAttribute(r,x),E=new B().addVectors(S,b).add(T).divideScalar(3);l.push(E)}const h=[],f=[],d=[],v=new Fe(27028),g=new Fe(12759680);for(let p=0;p<r.count;p++){const y=c[p];if(y.length<3)continue;const _=new B().fromBufferAttribute(r,p);y.sort((w,A)=>{const C=l[w],L=l[A],R=_.clone().normalize();new B().subVectors(C,_).normalize(),new B().subVectors(L,_).normalize();let D=new B;Math.abs(R.y)<.9?D.set(0,1,0).cross(R).normalize():D.set(1,0,0).cross(R).normalize();const U=new B().crossVectors(R,D),k=V=>{const F=new B().subVectors(V,_),z=F.dot(D),X=F.dot(U);return Math.atan2(X,z)};return k(C)-k(L)});const x=y.length===5,S=x?g:v,b=y.map(w=>l[w]);s||(s={vertices:l,faces:[],edges:new Set,edgeList:[],edgeToFaces:{}});const E=(b.length-2)*3;s.faces[p]={type:x?"pentagon":"hexagon",indices:y,bufferRange:{start:h.length/3,count:E}};for(let w=0;w<y.length;w++){const A=y[w],C=y[(w+1)%y.length],L=A<C?`${A}_${C}`:`${C}_${A}`;s.edges.has(L)||(s.edges.add(L),s.edgeList.push([A,C])),s.edgeToFaces[L]||(s.edgeToFaces[L]=[]),s.edgeToFaces[L].push(p)}const M=_.clone().normalize();for(let w=1;w<b.length-1;w++){const A=b[0],C=b[w],L=b[w+1];h.push(A.x,A.y,A.z),h.push(C.x,C.y,C.z),h.push(L.x,L.y,L.z),d.push(M.x,M.y,M.z),d.push(M.x,M.y,M.z),d.push(M.x,M.y,M.z),f.push(S.r,S.g,S.b),f.push(S.r,S.g,S.b),f.push(S.r,S.g,S.b)}}const m=new _t;return m.setAttribute("position",new Ze(h,3)),m.setAttribute("normal",new Ze(d,3)),m.setAttribute("color",new Ze(f,3)),m.userData.connectivity=s,m}mergeVertices(e,t=1e-4){const n=e.attributes.position,s=n.count,o=new Map,r=[],c=Math.pow(10,4),l=(g,m,p)=>`${Math.round(g*c)}_${Math.round(m*c)}_${Math.round(p*c)}`;let u=0;for(let g=0;g<s;g++){const m=n.getX(g),p=n.getY(g),y=n.getZ(g),_=l(m,p,y);o.has(_)||(o.set(_,u),r.push(m,p,y),u++)}const h=e.index,f=[],d=new Int32Array(s);for(let g=0;g<s;g++){const m=n.getX(g),p=n.getY(g),y=n.getZ(g),_=l(m,p,y);d[g]=o.get(_)}if(h)for(let g=0;g<h.count;g++){const m=h.getX(g);f.push(d[m])}else for(let g=0;g<s;g++)f.push(d[g]);const v=new _t;return v.setAttribute("position",new Ze(r,3)),v.setIndex(f),v}}const Js=new B;function gn(i,e,t,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Js.copy(e),Js[n]=0,Js.normalize();const l=.5*r/(r+a),u=1-Js.angleTo(i)/c;return Math.sign(Js[t])===1?u*l:a/(r+a)+l+l*(1-u)}class cy extends Nn{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,v=new B,g=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*o,u[m+1]=l.y*Math.sign(a.y)+c.y*o,u[m+2]=l.z*Math.sign(a.z)+c.z*o,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:v.set(1,0,0),f[p+0]=gn(v,c,"z","y",o,n),f[p+1]=1-gn(v,c,"y","z",o,t);break;case 1:v.set(-1,0,0),f[p+0]=1-gn(v,c,"z","y",o,n),f[p+1]=1-gn(v,c,"y","z",o,t);break;case 2:v.set(0,1,0),f[p+0]=1-gn(v,c,"x","z",o,e),f[p+1]=gn(v,c,"z","x",o,n);break;case 3:v.set(0,-1,0),f[p+0]=1-gn(v,c,"x","z",o,e),f[p+1]=1-gn(v,c,"z","x",o,n);break;case 4:v.set(0,0,1),f[p+0]=1-gn(v,c,"x","y",o,e),f[p+1]=1-gn(v,c,"y","x",o,t);break;case 5:v.set(0,0,-1),f[p+0]=gn(v,c,"x","y",o,e),f[p+1]=1-gn(v,c,"y","x",o,t);break}}}function ly(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new _t;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in o){const h=Xu(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let g=0;g<r[u].length;++g)d.push(r[u][g][f]);const v=Xu(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function Xu(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.array.length}const r=new e(o);let a=0;for(let l=0;l<i.length;++l)r.set(i[l].array,a),a+=i[l].array.length;const c=new Gt(r,t,n);return s!==void 0&&(c.gpuType=s),c}function uy(i,e){const t=[];function n(c,l){const u=c.index?c.toNonIndexed():c;u.deleteAttribute("uv");const h=new Fe(l),f=new Float32Array(u.attributes.position.count*3);for(let d=0;d<f.length;d+=3)h.toArray(f,d);u.setAttribute("color",new Gt(f,3)),t.push(u)}function s(c,l,u,h,f,d=.024){n(new cy(c,l,u,1,d).translate(0,h,0),f)}s(.95,.71,.95,.355,12719148,.05),s(.97,.06,.97,.685,7736359),s(1.035,.2,1.035,.802,15541046,.04);for(const[c,l]of[[.165,.965],[.965,.165]])s(c,.68,l,.34,16758546,.009),s(c===.165?c:1.05,l===.165?.22:.23,l===.165?l:1.05,.811,16761630,.01);for(const c of[-1,1]){const l=new Ec([[0,.994,0],[.19,1.19,0],[.408,1.237,0],[.45,1.105,0],[.325,.988,0],[0,.979,0]].map(([d,v,g])=>new B(d*c,v,g))),u=[],h=[];l.getPoints(24).forEach((d,v)=>{for(const m of[-.086,.086])u.push(d.x,d.y,d.z+m);const g=v*2;v&&h.push(g-2,g-1,g,g,g-1,g+1)});const f=new _t;f.setAttribute("position",new Ze(u,3)),f.setIndex(h),f.computeVertexNormals(),n(f.rotateY(.55),16766268),n(new Pc(l,24,.016,5).translate(0,0,.084).rotateY(.55),16772497)}n(new is(.126,10,7).scale(1,.77,1).translate(0,1.02,0),16757019);const o=ly(t).scale(i,i,i),r=new xi({vertexColors:!0,roughness:.38,metalness:.11,side:Bt}),a=new wo(o,r,e);return a.castShadow=a.receiveShadow=!0,a}function un(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function fy(i){const e=String(i??0);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function vi(i){let e=typeof i=="number"&&Number.isFinite(i)?i>>>0:fy(i);return e===0&&(e=2654435769),function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const xt=Object.freeze({BONUS:.25,PENALTY:.15,BOMB:.1,TORPEDO:.15,NUKE:.35}),hy=Object.entries(xt);function Ic({rng:i=Math.random}={}){const e=i();let t=0;for(const[n,s]of hy)if(t+=s,!(e>=t)){if(n==="BONUS"){const o=Math.floor(i()*3)+1;return{type:n,moveDelta:o,message:"+"+o+(o===1?" MOVE!":" MOVES!"),color:"#00FF66"}}if(n==="PENALTY"){const o=i()<.6?1:2;return{type:n,moveDelta:-o,message:"-"+o+(o===1?" MOVE!":" MOVES!"),color:"#FF8800"}}return n==="BOMB"?{type:n,moveDelta:0,message:"BOMB!",color:"#FF2222"}:n==="TORPEDO"?{type:n,moveDelta:0,message:"+1 TORPEDO",color:"#64edff"}:{type:n,moveDelta:0,message:"SILO READY!",color:"#ff88ce"}}}function In(i,e,t){return(2*xt.BONUS-1.4*xt.PENALTY)*i+xt.NUKE*e+xt.TORPEDO*t}const Ea=new WeakMap;function st(i){if(!i||!i.faces||!i.vertices)return null;if(Ea.has(i))return Ea.get(i);const e=i.vertices.length,t=i.faces,n=t.length,s=i.edgeToFaces||{},o=Array.from({length:e},()=>[]),r=Array.from({length:e},()=>new Set),a=Array.from({length:n},()=>[]),c=new Array(n),l=new Uint8Array(n);for(let f=0;f<n;f++){const d=t[f],v=d.indices;c[f]=v,l[f]=d.type==="pentagon"||v.length===5?1:0;for(let g=0;g<v.length;g++){const m=v[g],p=v[(g+1)%v.length];o[m].push(f),r[m].add(p),r[p].add(m);const y=m<p?`${m}_${p}`:`${p}_${m}`,_=s[y];if(_)for(let x=0;x<_.length;x++){const S=_[x];S!==f&&a[f].push({neighbor:S,v1:m,v2:p})}}}const u=r.map(f=>Array.from(f)),h={vertexCount:e,faceCount:n,fallout:new Set(i.fallout),vertexToFaces:o,vertexNeighbors:u,faceNeighbors:a,faceVertices:c,faceIsPentagon:l};return Ea.set(i,h),h}function en(i,e,t,n){const s=i.vertexToFaces[e];for(let o=0;o<s.length;o++)if(n.get(s[o])===t)return!0;return!1}function vn(i,e,t,n){const s=i.vertexNeighbors[e];let o=0;for(let r=0;r<s.length;r++)n.get(s[r])===t&&o++;return o}function ot(i,e,t,n,s=[],o=i.fallout){const{faceCount:r,faceNeighbors:a,faceVertices:c,faceIsPentagon:l}=i,u=s.length>0?new Set(s):null,h=S=>u&&u.has(S)||e.get(S)===n,f=new Uint8Array(r),d=new Int32Array(r),v=r/2,g=[],m=[],p=[],y=[];let _=0;const x=[];for(let S=0;S<r;S++){if(f[S])continue;let b=0,T=0;for(d[T++]=S,f[S]=1;b<T;){const E=d[b++],M=a[E];for(let w=0;w<M.length;w++){const{neighbor:A,v1:C,v2:L}=M[w];f[A]||h(C)&&h(L)||(f[A]=1,d[T++]=A)}}if(T<v){const E=[];for(let M=0;M<T;M++){const w=d[M];if(o!=null&&o.has(w))continue;const A=t.get(w);if(A!==n){E.push(w),A!==void 0&&y.push(w),l[w]&&x.push(w);const C=c[w];for(let L=0;L<C.length;L++){const R=e.get(C[L]);R!==void 0&&R!==n&&_++}}}E.length>0&&p.push({size:T,faces:E})}}p.sort((S,b)=>S.size-b.size);for(let S=0;S<p.length;S++){const b=p[S].faces;m.push(b);for(let T=0;T<b.length;T++)g.push(b[T])}return{capturedFaces:g,capturedComponents:m,stolenFaces:y,stolenPucks:_,pentagonsCaptured:x}}function _r(i,e){return e?e.has(i)&&e.get(i)!==!1:!0}function Dc(i,e,t,n){const s=new Set([e]),o=i.faceVertices[e];for(let c=0;c<o.length;c++){const l=i.vertexToFaces[o[c]];for(let u=0;u<l.length;u++)s.add(l[u])}let r=0,a=0;for(const c of s){if(c===e)continue;const l=n.get(c);l===t?r++:l!==void 0&&a++}return{ownAdjacent:r,oppAdjacent:a}}function yr(i,e,t,n=t.playerId){const{faceOwners:s,mysteryBoxData:o,scores:r,playerCount:a}=t,c=Math.floor((i.faceCount-i.fallout.size)/a)+1,l=r[n]||0;if(e.capturedFaces.length===0)return 0;if(l+e.capturedFaces.length>=c)return 1e5+e.capturedFaces.length*100;let u=e.capturedFaces.length*170;e.capturedFaces.length>=2&&(u+=(e.capturedFaces.length-1)*90),u+=e.stolenFaces.length*230,u+=e.stolenPucks*20;for(const h of e.pentagonsCaptured){if(!_r(h,o))continue;const{ownAdjacent:f,oppAdjacent:d}=Dc(i,h,n,s),v=170+f*530-d*345;u+=In(75,120,75)-xt.BOMB*v}return u}function ao(i,e,t){const n=[];for(let s=0;s<i.vertexCount;s++)e.has(s)||vn(i,s,t,e)>=2&&n.push(s);return n}function qu(i,e,t,n,s,o=null,r=140){const a=[],c=[];for(let g=0;g<i.vertexCount;g++){if(e.has(g)||o&&o.has(g))continue;const m=vn(i,g,n,e);m>=2?a.push(g):m===1&&c.push(g)}let l=null,u=0;const h=(g,m)=>{if(u>=r)return;u++;const p=ot(i,e,t,n,[g,m]);if(p.capturedFaces.length<2)return;const y=yr(i,p,s,n);(!l||y>l.score)&&(l={v1:g,v2:m,sim:p,score:y})},f=Math.min(a.length,14);for(let g=0;g<f&&u<r;g++)for(let m=g+1;m<f&&u<r;m++)h(a[g],a[m]);const d=[...a,...c],v=new Set(d);for(let g=0;g<d.length&&u<r;g++){const m=d[g],p=i.vertexNeighbors[m];for(let y=0;y<p.length&&u<r;y++){const _=p[y];_>m&&v.has(_)&&h(m,_)}}return l}function dy(i,e,t,n,s,o,r){const a=new Set;for(let h=0;h<r.length;h++){const f=i.faceVertices[r[h]];for(let d=0;d<f.length;d++){const v=f[d];e.get(v)===n&&!en(i,v,n,t)&&a.add(v)}}if(a.size===0)return-1;const c=new Map(e);let l=-1,u=0;for(const h of a){c.delete(h);const f=ot(i,c,t,n,s);c.set(h,n);const d=o-f.capturedFaces.length;d>u&&(u=d,l=h)}return u>=2?l:-1}function Uc(i,e,t,n){const{faceCount:s,faceVertices:o,faceIsPentagon:r}=i,a=[];for(let c=0;c<s;c++){if(i.fallout.has(c)||t.get(c)===n)continue;const l=o[c],u=l.length;let h=0,f=0;const d=[],v=[],g=[],m=new Map;for(let _=0;_<u;_++){const x=l[_],S=e.get(x);S===void 0?d.push(x):S===n?(h++,en(i,x,n,t)&&f++):(m.set(S,(m.get(S)||0)+1),en(i,x,S,t)?g.push({v:x,owner:S}):v.push({v:x,owner:S}))}const p=g.length===0,y=p?d.length+v.length*2:1/0;a.push({fIdx:c,size:u,isPentagon:r[c]===1,currentOwner:t.get(c),myCount:h,myProtectedCount:f,freeVerts:d,vulnOppVerts:v,protOppVerts:g,oppCounts:m,canDirectCapture:p,directMovesNeeded:y})}return a}function Nc(i,e,t,n,s=2,o=!1){if(s<2)return-1;const r=Uc(i,e,t,n);let a=-1,c=-1/0;for(const l of r)if(l.myCount===l.size-1&&l.vulnOppVerts.length===1){const u=l.vulnOppVerts[0].v,h=ot(i,e,t,n,[u]),f=h.capturedFaces.length*120+h.stolenFaces.length*180+(l.isPentagon?45:0);f>c&&(c=f,a=u)}if(a!==-1)return a;if(o){let l=-1,u=-1/0;for(const h of r)if(h.currentOwner===void 0)for(const[f,d]of h.oppCounts){if(d!==h.size-1)continue;const v=i.faceVertices[h.fIdx].find(m=>e.get(m)!==f);if(v===void 0)continue;const g=e.get(v);if(!(g!==void 0&&en(i,v,g,t)))for(const{v:m,owner:p}of h.vulnOppVerts){if(p!==f)continue;const y=100+(h.isPentagon?50:0);y>u&&(u=y,l=m)}}if(l!==-1)return l}return-1}function Ta(i,e,t,n,s,o,r,a,c,l,u=Math.random){e[r]=o;const h=i.vertexNeighbors[r];let f=0;for(let m=0;m<h.length;m++)e[h[m]]===o&&f++;if(f<2)return{bonus:0,won:!1};const d=i.faceCount;c.fill(0);const v=d/2;let g=0;for(let m=0;m<d;m++){if(c[m])continue;let p=0,y=0;for(l[y++]=m,c[m]=1;p<y;){const _=l[p++],x=i.faceNeighbors[_];for(let S=0;S<x.length;S++){const b=x[S];c[b.neighbor]||e[b.v1]===o&&e[b.v2]===o||(c[b.neighbor]=1,l[y++]=b.neighbor)}}if(y<v){for(let _=0;_<y;_++){const x=l[_];if(i.fallout.has(x))continue;const S=t[x];if(S!==o){S!==-1&&s[S]--,s[o]++,t[x]=o;const b=i.faceVertices[x];for(let T=0;T<b.length;T++)e[b[T]]=o;if(i.faceIsPentagon[x]&&n[x]){n[x]=0;const T=Ic({rng:u});if(g+=T.moveDelta,T.type==="BOMB"){const E=new Set([x]);for(let M=0;M<b.length;M++){const w=b[M];if(e[w]!==-1){e[w]=-1;const A=i.vertexToFaces[w];for(let C=0;C<A.length;C++)E.add(A[C])}}for(const M of E)t[M]!==-1&&(s[t[M]]--,t[M]=-1)}}}}if(s[o]>=a)return{bonus:g,won:!0}}}return{bonus:g,won:!1}}function py(i,e){const{vertexOwners:t,faceOwners:n,playerId:s,movesRemaining:o,rng:r=Math.random}=e,a=Uc(i,t,n,s),c=[];for(const u of a)u.directMovesNeeded===1&&u.freeVerts.length===1&&c.push(u.freeVerts[0]);if(c.length>0&&r()<.45)return c[Math.floor(r()*c.length)];if(r()<.35){const u=[];for(const h of a)h.myCount>0&&h.freeVerts.length>0&&u.push(...h.freeVerts);if(u.length>0)return u[Math.floor(r()*u.length)]}const l=[];for(let u=0;u<i.vertexCount;u++)t.has(u)||l.push(u);return l.length>0?l[Math.floor(r()*l.length)]:r()<.4?Nc(i,t,n,s,o,!1):-1}function my(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:o,movesRemaining:r,players:a,scores:c,playerCount:l}=e,u=Math.floor((i.faceCount-i.fallout.size)/l)+1,h=ao(i,t,o);let f=-1,d=0;const v=new Set;for(let p=0;p<h.length;p++){const y=h[p],_=ot(i,t,n,o,[y]);if(_.capturedFaces.length>0){const x=yr(i,_,e);x<30&&v.add(y),x>d&&(d=x,f=y)}}if(f!==-1&&d>=1e5)return f;for(let p=0;p<a.length;p++){const y=a[p].id;if(y===o)continue;const _=c[y]||0,x=ao(i,t,y);for(let S=0;S<x.length;S++){const b=x[S],T=ot(i,t,n,y,[b]);if(T.capturedFaces.length!==0&&(_+T.capturedFaces.length>=u||T.capturedFaces.length>=2||T.stolenFaces.length>=1))return b}}if(f!==-1&&d>=60)return f;let g=-1,m=-1/0;for(let p=0;p<i.vertexCount;p++){if(t.has(p)||v.has(p))continue;let y=0,_=0;const x=i.vertexNeighbors[p];for(let T=0;T<x.length;T++){const E=t.get(x[T]);E===o?y++:E!==void 0&&_++}let S=0;const b=i.vertexToFaces[p];for(let T=0;T<b.length;T++){const E=b[T];if(i.fallout.has(E)||n.has(E))continue;const M=i.faceVertices[E];let w=0,A=0;for(let C=0;C<M.length;C++){const L=t.get(M[C]);L===o?w++:L!==void 0&&A++}if(w>=M.length-2&&A===0?S+=46:w>0&&A===0?S+=24+w*7:A>=M.length-1&&w===0?S+=28:w===0&&A===0&&(S+=14),i.faceIsPentagon[E]&&_r(E,s)){const{ownAdjacent:C}=Dc(i,E,o,n);C===0&&A===0?S+=12:C>=2&&(S-=45)}}S+=y*20+_*18,y>=2&&(S+=26),_>=2&&(S+=24),S+=(e.rng||Math.random)()*2,S>m&&(m=S,g=p)}if(g!==-1)return g;if(f!==-1)return f;for(let p=0;p<i.vertexCount;p++)if(!t.has(p))return p;return Nc(i,t,n,o,r,!0)}function gy(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:o,movesRemaining:r,players:a,scores:c,playerCount:l}=e,u=Math.floor((i.faceCount-i.fallout.size)/l)+1,h=c[o]||0,f=ao(i,t,o);let d=-1,v=-1/0,g=null;const m=new Set;for(let J=0;J<f.length;J++){const re=f[J],xe=ot(i,t,n,o,[re]);if(xe.capturedFaces.length>0){const pe=yr(i,xe,e);pe<40&&m.add(re),pe>v&&(v=pe,d=re,g=xe)}}if(d!==-1&&g&&h+g.capturedFaces.length>=u)return d;let p=-1,y=-1,_=0,x=-1,S=0;const b=new Set;for(let J=0;J<a.length;J++){const re=a[J].id;if(re===o)continue;const xe=c[re]||0,pe=ao(i,t,re);for(let q=0;q<pe.length;q++){const ee=pe[q],Q=ot(i,t,n,re,[ee]);if(Q.capturedFaces.length!==0&&(b.add(ee),xe+Q.capturedFaces.length>=u&&(p=ee),Q.capturedFaces.length>=2||Q.stolenFaces.length>=1)){const oe=Q.capturedFaces.length*180+Q.stolenFaces.length*260;oe>_&&(_=oe,y=ee)}}const I=ao(i,t,re);for(const[q,ee]of t){if(ee!==o||en(i,q,o,n))continue;const Q=vn(i,q,re,t);if(Q<1)continue;let oe=!1;if(Q>=2){const ye=ot(i,t,n,re,[q]),me=xe+ye.capturedFaces.length>=u;if(me||ye.capturedFaces.length>=3||ye.stolenFaces.length>=1){oe=!0;const j=dy(i,t,n,re,[q],ye.capturedFaces.length,ye.capturedFaces);if(j!==-1){const he=(me?6e4:0)+ye.capturedFaces.length*200+ye.stolenFaces.length*280;he>S&&(S=he,x=j)}}}if(!oe){const ye=new Set(I);for(const me of i.vertexNeighbors[q])!t.has(me)&&vn(i,me,re,t)>=1&&ye.add(me);for(const me of ye){const j=ot(i,t,n,re,[q,me]),he=xe+j.capturedFaces.length>=u;if(he||j.capturedFaces.length>=4){const ge=ot(i,t,n,re,[me]).capturedFaces.length;if(!he&&j.capturedFaces.length<ge+3)continue;const te=(he?5e4:0)+j.capturedFaces.length*180+j.stolenFaces.length*240;b.add(me),te>_&&(_=te,y=me)}}}}const P=qu(i,t,n,re,e,null,110);if(P&&(P.sim.capturedFaces.length>=3||P.sim.stolenFaces.length>=1||xe+P.sim.capturedFaces.length>=u)){const ee=(xe+P.sim.capturedFaces.length>=u?4e4:0)+P.sim.capturedFaces.length*170+P.sim.stolenFaces.length*250;b.add(P.v1),b.add(P.v2);const Q=vn(i,P.v1,o,t)*2+vn(i,P.v1,re,t),oe=vn(i,P.v2,o,t)*2+vn(i,P.v2,re,t),ye=Q>=oe?P.v1:P.v2;ee>_&&(_=ee,y=ye)}}if(p!==-1)return p;if(x!==-1&&(S>=6e4||!g||v<S*.95))return x;if(d!==-1&&g&&(g.capturedFaces.length>=2||g.stolenFaces.length>=1)&&v>=120)return y!==-1&&r===1&&_>v*1.4&&!m.has(y)?y:d;if(r>=2){const J=qu(i,t,n,o,e,m,120);if(J&&(J.sim.capturedFaces.length>=3||J.sim.stolenFaces.length>=1||h+J.sim.capturedFaces.length>=u)&&J.score>=380&&(!g||J.score>v*1.8)){const re=vn(i,J.v1,o,t),xe=vn(i,J.v2,o,t);return re>=xe?J.v1:J.v2}}const T=Uc(i,t,n,o),E=t.size/i.vertexCount;let M=0,w=0;for(const J of n.values())J===o&&M++;for(const J of t.values())J===o&&w++;const A=l<=2?E>=.85||M===0:E>=.85;if(r>=2){let J=-1,re=0;for(const[xe,pe]of t){if(pe===o||en(i,xe,pe,n)||vn(i,xe,o,t)<2)continue;const I=ot(i,t,n,o,[xe]);if(I.capturedFaces.length===0)continue;const P=h+I.capturedFaces.length>=u,q=I.capturedFaces.length>=2||I.stolenFaces.length>=1;if(!P&&!q&&!A)continue;const ee=yr(i,I,e)-20;ee>=100&&ee>re&&(re=ee,J=xe)}if(J!==-1&&(!g||re>v*1.15))return J}if(y!==-1&&_>=340&&!m.has(y)&&(!g||v<_*.85))return y;if(d!==-1&&v>=95)return d;if(M===0&&w<5&&t.size<i.vertexCount*.4){let J=-1,re=-1/0;for(const xe of T){if(!xe.canDirectCapture||xe.vulnOppVerts.length>0||xe.freeVerts.length===0)continue;const pe=xe.freeVerts.filter(P=>!m.has(P));if(pe.length===0)continue;let I=(xe.isPentagon?55:20)+xe.myCount*45-xe.freeVerts.length*10;for(const P of pe){const q=vn(i,P,o,t);let ee=0;for(const oe of i.vertexNeighbors[P]){const ye=t.get(oe);ye!==void 0&&ye!==o&&ee++}const Q=I+q*25-ee*14+(e.rng||Math.random)()*1;Q>re&&(re=Q,J=P)}}if(J!==-1)return J}const C=[];for(let J=0;J<i.vertexCount;J++)!t.has(J)&&!m.has(J)&&C.push(J);if(C.length===0){if(d!==-1)return d;for(let J=0;J<i.vertexCount;J++)if(!t.has(J))return J;return Nc(i,t,n,o,r,!0)}if(C.length===1)return C[0];const L=i.vertexCount<=100?12:i.vertexCount<=220?10:8,R=C.map(J=>{let re=0,xe=0;const pe=i.vertexNeighbors[J];for(let q=0;q<pe.length;q++){const ee=t.get(pe[q]);ee===o?re++:ee!==void 0&&xe++}let I=re*20+xe*18+(re>=2?28:0)+(xe>=2?26:0);b.has(J)&&(I+=32);const P=i.vertexToFaces[J];for(let q=0;q<P.length;q++){const ee=P[q];if(i.fallout.has(ee)||n.has(ee))continue;const Q=i.faceVertices[ee];let oe=0,ye=0;for(let me=0;me<Q.length;me++){const j=t.get(Q[me]);j===o?oe++:j!==void 0&&ye++}if(oe>=Q.length-2&&ye===0?I+=44:oe>0&&ye===0?I+=22+oe*7:ye>=Q.length-1&&oe===0?I+=28:oe===0&&ye===0&&(I+=12),i.faceIsPentagon[ee]&&_r(ee,s)){const{ownAdjacent:me}=Dc(i,ee,o,n);me===0&&ye===0?I+=14:me>=2&&(I-=40)}}return I+=(e.rng||Math.random)()*2,{v:J,prior:I}}).sort((J,re)=>re.prior-J.prior),D=R.slice(0,Math.min(L,R.length)),U=D.map(J=>J.v),k=new Int8Array(i.vertexCount).fill(-1);for(const[J,re]of t)k[J]=re;const V=new Int8Array(i.faceCount).fill(-1);for(const[J,re]of n)V[J]=re;const F=new Uint8Array(i.faceCount);for(let J=0;J<i.faceCount;J++)i.faceIsPentagon[J]&&(F[J]=_r(J,s)?1:0);const z=Int16Array.from(c.length?c:new Array(l).fill(0)),X=new Uint8Array(i.faceCount),W=new Int32Array(i.faceCount),O=e.rng||Math.random,K=i.vertexCount<=100?36:i.vertexCount<=220?18:8,ie=Math.min(i.vertexCount,120),fe=Math.max(3,r),H=Date.now(),Z=Math.max(20,Math.min(100,e.budgetMs||75)),se=!e.deterministic,ue=new Float64Array(U.length),be=new Int32Array(U.length);for(let J=0;J<K&&!(se&&J>=6&&Date.now()-H>Z);J++)for(let re=0;re<U.length;re++){const xe=U[re],pe=k.slice(),I=V.slice(),P=F.slice(),q=z.slice(),ee=Ta(i,pe,I,P,q,o,xe,u,X,W,O);if(ee.won){ue[re]+=140,be[re]++;continue}const Q=[];for(let ge=0;ge<i.vertexCount;ge++)pe[ge]===-1&&Q.push(ge);for(let ge=Q.length-1;ge>0;ge--){const te=Math.floor(O()*(ge+1)),Te=Q[ge];Q[ge]=Q[te],Q[te]=Te}let oe=o,ye=Math.max(0,r-1+ee.bonus),me=0,j=-1;for(let ge=0;ge<ie&&me<Q.length;ge++){for(ye<=0&&(oe=(oe+1)%l,ye=fe);me<Q.length&&pe[Q[me]]!==-1;)me++;if(me>=Q.length)break;const te=Q[me++],Te=Ta(i,pe,I,P,q,oe,te,u,X,W,O);if(ye=Math.max(0,ye-1+Te.bonus),Te.won){j=oe;break}}if(j===-1)for(let ge=0;ge<16;ge++){let te=!1;for(let Te=0;Te<l&&!te;Te++){const Pe=(oe+Te)%l;for(let Me=0;Me<i.faceCount;Me++){if(I[Me]!==-1)continue;const Ce=i.faceVertices[Me];let we=0,Ee=-1;for(let Ie=0;Ie<Ce.length;Ie++)pe[Ce[Ie]]===Pe?we++:Ee=Ce[Ie];if(we===Ce.length-1&&Ee!==-1){const Ie=pe[Ee];if(Ie!==-1){let Le=!1;const ve=i.vertexToFaces[Ee];for(let G=0;G<ve.length;G++)if(I[ve[G]]===Ie){Le=!0;break}if(Le)continue}Ta(i,pe,I,P,q,Pe,Ee,u,X,W,O).won&&(j=Pe),oe=(Pe+1)%l,te=!0;break}}}if(!te||j!==-1)break}let he=0;if(j===o)he=100;else if(j!==-1)he=-100;else{const ge=q[o];let te=0;for(let Pe=0;Pe<l;Pe++)Pe!==o&&q[Pe]>te&&(te=q[Pe]);const Te=ge-te;he=Te*5+(Te>0?45:Te<0?-45:0)}ue[re]+=he,be[re]++}const Y=.08;let Re=0,de=-1/0;for(let J=0;J<U.length;J++){const xe=(be[J]>0?ue[J]/be[J]:-1/0)+D[J].prior*Y;xe>de&&(de=xe,Re=J)}return U[Re]}function vy({connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n=null,playerId:s,difficulty:o="medium",movesRemaining:r=1,players:a=[],scores:c=[],rng:l=null,budgetMs:u=75}){const h=st(i);if(!h)return-1;const f={vertexOwners:e,faceOwners:t,mysteryBoxData:n,playerId:s,movesRemaining:Math.max(1,r),players:a,scores:c,playerCount:a.length||c.length||2,rng:typeof l=="function"?l:Math.random,deterministic:typeof l=="function",budgetMs:u};return o==="easy"?py(h,f):o==="medium"?my(h,f):gy(h,f)}const Aa=new WeakMap;function ah(i){if(!i||!i.faces||!i.vertices)return{faceLabels:[],vertexLabels:[]};if(Aa.has(i))return Aa.get(i);let e=0,t=0;const n=i.faces.map(a=>a.type==="pentagon"||a.indices.length===5?(e++,`P${String(e).padStart(2,"0")}`):(t++,`H${String(t).padStart(2,"0")}`)),s=String(i.vertices.length).length,o=i.vertices.map((a,c)=>`V${String(c).padStart(s,"0")}`),r={faceLabels:n,vertexLabels:o};return Aa.set(i,r),r}function Yi(i,e){if(e==null||e<0)return"";const{faceLabels:t}=ah(i);return t[e]||`T${e}`}function ch(i,e){if(e==null||e<0)return"";const{vertexLabels:t}=ah(i);return t[e]||`V${e}`}function xr(i,e,t,n){const s=st(i);return s?en(s,e,t,n):!1}function lh(i,e,t,n,s){const o=st(i);return o?ot(o,e,t,n,[],s):{capturedFaces:[],capturedComponents:[],stolenFaces:[],stolenPucks:0,pentagonsCaptured:[]}}function uh(i,e,t=1){const n=Math.max(0,e-i),s=Math.min(n,t),o=Math.max(0,t-s);return{newMaxMoves:e-s,appliedNow:s,carryover:o}}function fh(i,e=0){const t=Math.min(Math.max(0,e),Math.max(0,i-1));return{maxMoves:Math.max(1,i-t),appliedPenalty:t,remainingPenalty:Math.max(0,e-t)}}function Mi(i,e,t,n=st(i).fallout){return i.faces.every((s,o)=>t.has(o)||n.has(o)||s.indices.every(r=>e.has(r)))}function Ir(i,e,t,n,s){const o=st(i),{emptyVertices:r,stealableVertices:a}=Dr(i,e,t,n),c=l=>ot(o,e,t,n,l,s).capturedFaces.length>0;for(const l of[...r,...a])if(c([l]))return l;if(r.length>1&&c(r)){let l=r;for(const u of r){const h=l.filter(f=>f!==u);h.length&&c(h)&&(l=h)}return l[0]}return-1}function Dr(i,e,t,n){const s=st(i);if(!s)return{emptyVertices:[],stealableVertices:[],hasAnyMove:!1};const o=[],r=[];for(let a=0;a<s.vertexCount;a++)if(!e.has(a))o.push(a);else{const c=e.get(a);c!==n&&!en(s,a,c,t)&&r.push(a)}return{emptyVertices:o,stealableVertices:r,hasAnyMove:o.length>0||r.length>0}}function hh(i,e,t,n,s,o=0,r=!1,a=(c=>(c=st(i))==null?void 0:c.fallout)()){const l=st(i);if(!l)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};const u=l.faceCount-((a==null?void 0:a.size)??0),h=Math.floor(u/s)+1,f=t.size===u,d=o>=s;let v=!1,g=null;if(n.some(y=>y>=h)?(v=!0,g="majority"):f?(v=!0,g="all_faces"):d?(v=!0,g="no_moves"):!r&&Mi(i,e,t,a)&&n.every((y,_)=>Ir(i,e,t,_,a)===-1)&&(v=!0,g="board_full"),!v)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};let m=-1,p=[];return n.forEach((y,_)=>{y>m?(m=y,p=[_]):y===m&&p.push(_)}),p.length===1?{isGameOver:!0,winnerId:p[0],tiePlayers:[],reason:g}:{isGameOver:!0,winnerId:-1,tiePlayers:p,reason:g}}function _y(i,e,t,n){const s=st(i);if(!s||e<0||e>=s.faceCount)return{removedVertices:[],unclaimedFaces:[],scoreDeltas:new Map};const o=s.faceVertices[e],r=[],a=new Set([e]);for(let u=0;u<o.length;u++){const h=o[u];t.has(h)&&r.push(h);const f=s.vertexToFaces[h];for(let d=0;d<f.length;d++)a.add(f[d])}const c=[],l=new Map;for(const u of a)if(n.has(u)){const h=n.get(u);c.push({faceIdx:u,prevOwner:h}),l.set(h,(l.get(h)||0)-1)}return{removedVertices:r,unclaimedFaces:c,scoreDeltas:l}}function Oc({connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n,players:s,scores:o,rng:r=Math.random,log:a=()=>{}}){const c={connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n,players:s,scores:o,rng:r,log:a,silos:new Set,fallout:new Set,sightings:[],turn:1,lastCaptureTurn:1,submarines:[]};for(const l of s)l.torpedoes=0;return yy(c),c}function To(i,e){var t;return i.connectivity.faces[e].type==="hexagon"&&!i.faceOwners.has(e)&&!i.fallout.has(e)&&!((t=i.mysteryBoxData)!=null&&t.has(e)&&i.mysteryBoxData.get(e)!==!1)}function dh(i){return 3+Math.floor(i.rng()*3)}function yy(i){const e=new Set(i.submarines.map(n=>n.face)),t=i.connectivity.faces.map((n,s)=>s).filter(n=>To(i,n)&&!e.has(n));for(;t.length&&i.submarines.length<i.players.length;){const[n]=t.splice(Math.floor(i.rng()*t.length),1);i.submarines.push({face:n,next:i.turn+dh(i)})}}function ph(i){i.turn++;const e=st(i.connectivity),t=new Set(i.submarines.map(n=>n.face));for(const n of i.submarines){const s=e.faceNeighbors[n.face].map(o=>o.neighbor).filter(o=>To(i,o)&&!t.has(o));s.length&&(t.delete(n.face),n.face=s[Math.floor(i.rng()*s.length)],t.add(n.face)),n.next===i.turn&&(n.next+=dh(i),i.sightings.push({face:n.face,turn:i.turn}),i.log(null,"PERISCOPE",n.face,{coord:Yi(i.connectivity,n.face)}))}}function Mr(i){return new Set(i.sightings.filter(e=>e.turn===i.turn&&To(i,e.face)).map(e=>e.face))}function mh(i,e){const t=i.submarines.findIndex(n=>n.face===e);return t<0?!1:(i.submarines.splice(t,1),!0)}function nc(i,e,t,n,s,o,r){const a=i.players.map(()=>0);for(const c of s)a[i.vertexOwners.get(c)]++,i.vertexOwners.delete(c);for(const{faceIdx:c,prevOwner:l}of o)i.faceOwners.delete(c),i.silos.delete(c),i.scores[l]--;return i.log(e,t,n,{...r,removedVertices:s,losses:a,unclaimedFaces:o,scores:[...i.scores],destroyedPucks:s.length,destroyedTiles:o.length}),{removedVertices:s,unclaimedFaces:o,losses:a}}function gh(i,e,t){const n=i.players[e],s=i.faceOwners.get(t);if(s===e||i.fallout.has(t))return null;s!==void 0&&i.scores[s]--,i.scores[e]++,i.faceOwners.set(t,e),i.lastCaptureTurn=i.turn;const o=i.connectivity.faces[t];for(const h of o.indices)i.vertexOwners.set(h,e);const r=Yi(i.connectivity,t);i.log(n,"CAPTURE_LAND",null,{tileId:t,coord:r,vertexCount:o.indices.length,type:o.type}),i.silos.has(t)&&i.log(n,"SILO_CAPTURED",t,{coord:r,previous:s});const a=mh(i,t);a&&(n.torpedoes++,i.log(n,"SUBMARINE_CAPTURED",t,{coord:r,message:"+1 TORPEDO"}));const c=i.mysteryBoxData.get(t);if(c===void 0||c===!1)return{caught:a};i.mysteryBoxData.set(t,!1);const l=Ic({rng:i.rng});let u;if(l.type==="TORPEDO"&&n.torpedoes++,l.type==="NUKE"&&i.silos.add(t),l.type==="BOMB"){const h=_y(i.connectivity,t,i.vertexOwners,i.faceOwners);u=nc(i,n,"BOMB_TRIGGERED",t,h.removedVertices,h.unclaimedFaces,{coord:r})}return{caught:a,instanceId:c,reward:l,damage:u}}function $i(i){return Math.floor((i.connectivity.faces.length-i.fallout.size)/i.players.length)+1}function Gi(i,e=0){return hh(i.connectivity,i.vertexOwners,i.faceOwners,i.scores,i.players.length,e,i.players.some(t=>vh(i,t.id)),i.fallout)}function xy(i,e,t){const{vertices:n}=i.connectivity;let s=null,o=1/0;for(const r of i.faceOwners.keys())for(const a of e.faceNeighbors[r]){if(!To(i,a.neighbor))continue;const c=n[a.v1],l=n[a.v2],u=((c.x+l.x)/2-t.x)**2+((c.y+l.y)/2-t.y)**2+((c.z+l.z)/2-t.z)**2;u<o&&(s=a,o=u)}return s}function bi(i,e){const t=new Map,n=i.players[e],s=i.connectivity.vertices[n==null?void 0:n.lastPuckIndex];if(!(n!=null&&n.torpedoes)||!s||!i.vertexOwners.size)return t;const o=st(i.connectivity),r=xy(i,o,s);if(!r)return t;const a=new Set,c=[];function l({neighbor:u,v1:h,v2:f},d){a.has(u)||!To(i,u)||(a.add(u),c.push({face:u,v1:h,v2:f,previous:d}))}l(r,null);for(const u of c)for(const h of o.faceNeighbors[u.face])if(i.faceOwners.has(h.neighbor))for(const f of[h.v1,h.v2])i.vertexOwners.has(f)&&!t.has(f)&&t.set(f,u);else l(h,u);return t}function Fc(i,e,t){if(!e.has(t))return[];const n=st(i.connectivity).vertexNeighbors[t];return[t,...n.filter(s=>e.has(s))]}function vh(i,e){return bi(i,e).size>0||[...i.silos].some(t=>i.faceOwners.get(t)===e)}function Bc(i,e,t){var n;return Number.isInteger(t==null?void 0:t.target)?t.type==="torpedo"?bi(i,e).has(t.target):t.type==="nuke"&&((n=i.silos)==null?void 0:n.has(t.source))&&i.faceOwners.get(t.source)===e&&t.target>=0&&t.target<i.connectivity.faces.length:!1}function _h(i,e,t){if(!t)return null;const{source:n,target:s}=t,o=i.players[e];if(t.type==="torpedo"){const d=bi(i,e),v=Fc(i,d,s);if(!v.length)return null;const g=[];for(let m=d.get(s);m;m=m.previous)g.push(m.face);return o.torpedoes--,nc(i,o,"TORPEDO_STRIKE",s,v,[],{coord:ch(i.connectivity,s),victimId:i.vertexOwners.get(s),water:g.reverse()})}if(!Bc(i,e,t))return null;const r=st(i.connectivity);i.silos.delete(n);const a=i.faceOwners.get(s),c=r.faceVertices[s].filter(d=>i.vertexOwners.has(d)),l=a===void 0?[]:[{faceIdx:s,prevOwner:a}];i.fallout.add(s);const u=i.mysteryBoxData.get(s);u!==void 0&&i.mysteryBoxData.set(s,!1);const h=mh(i,s);return{...nc(i,o,"NUKE_STRIKE",s,c,l,{source:n,sunk:h,winThreshold:$i(i),coord:Yi(i.connectivity,s)}),instanceId:u}}function zn(i){const{connectivity:e,silos:t,playerId:n,faceOwners:s,vertexOwners:o,players:r,scores:a,sightings:c,turn:l}=i;if(!t)return null;const u=st(e),h=[...t].find(x=>s.get(x)===n),f=Mi(e,o,s,i.fallout),d=x=>o.has(x)?o.get(x)===n?-1.6:1:0;let v=null,g=f?0:2.5;if(h!==void 0){const x=Math.floor((u.faceCount-i.fallout.size-1)/r.length)+1;for(let S=0;S<u.faceCount;S++){const b=s.get(S);if(b===n||i.fallout.has(S)||a.some((M,w)=>w!==n&&M-+(w===b)>=x))continue;const T=b===void 0?0:3+a[b]/u.faceCount+(t.has(S)?5:0),E=u.faceVertices[S].reduce((M,w)=>M+d(w),T);if(a[n]>=x)return{type:"nuke",source:h,target:S};E>g&&(g=E,v={type:"nuke",source:h,target:S})}}const m=bi(i,n);for(const x of m.keys()){if(o.get(x)===n)continue;const S=Fc(i,m,x).reduce((b,T)=>b+d(T),0);S>g&&(g=S,v={type:"torpedo",target:x})}if(v)return v;if(f){const x=Ir(e,o,s,n,i.fallout);return o.has(x)&&i.movesRemaining<2?-1:x}const p=new Set;for(const{face:x,turn:S}of c)if(l===S&&p.add(x),l===S+1)for(const{neighbor:b}of u.faceNeighbors[x])!u.faceIsPentagon[b]&&!i.fallout.has(b)&&p.add(b);for(const x of p){if(s.has(x)||i.fallout.has(x))continue;const S=u.faceVertices[x].filter(b=>o.get(b)!==n);if(S.length&&S.length<=i.movesRemaining&&S.every(b=>!o.has(b)))return S[0]}if([...t].some(x=>s.get(x)!==n))for(let x=0;x<u.vertexCount;x++){if(o.has(x)||u.vertexNeighbors[x].filter(b=>o.get(b)===n).length<2)continue;if(ot(u,o,s,n,[x]).stolenFaces.some(b=>t.has(b)))return x}const y=o.size>u.vertexCount*.6,_=Math.max(8,r.length*2)*(y?1:2);if(u.vertexCount-o.size<=4||i.turnsSinceCapture>=_){let x=-1,S=-1,b=-1;for(let T=0;T<u.vertexCount;T++){const E=o.get(T);if(E!==void 0&&(E===n||i.movesRemaining<2||en(u,T,E,s)))continue;const M=u.vertexNeighbors[T].filter(w=>o.get(w)===n).length;if(E===void 0&&M>=S&&(S=M,x=T),!(M<2)&&ot(u,o,s,n,[T]).capturedFaces.length){if(E===void 0)return T;b=T}}return b>=0?b:x}return null}const Ao=100,Gs="astra-6-3-high",yh=Object.freeze([{id:"easy",name:"AI - Easy",shortName:"EASY",kind:"builtin",defaultInTournament:!1},{id:"medium",name:"AI - Medium",shortName:"MED",kind:"builtin",defaultInTournament:!1},{id:"hard",name:"Hard (Baseline)",shortName:"HARD",kind:"builtin",defaultInTournament:!0}]),Ur=Object.freeze([{id:Gs,name:"Astra 6.3",shortName:"A6.3",modulePath:"./bots/astra-6-3-high.js",kind:"model"},{id:"sol-6-2-high",name:"Sol 6.2",shortName:"SOL",modulePath:"./bots/sol-6-2-high.js",kind:"model"},{id:"astra-6-2-high",name:"Astra 6.2",shortName:"AST",modulePath:"./bots/astra-6-2-high.js",kind:"model"},{id:"neon-4-high",name:"Neon 4",shortName:"NEO",modulePath:"./bots/neon-4-high.js",kind:"model"},{id:"fable-5-2-high",name:"Fable 5.2",shortName:"FAB",modulePath:"./bots/fable-5-2-high.js",kind:"model"},{id:"terra-6-1-high",name:"Terra 6.1",shortName:"TER",modulePath:"./bots/terra-6-1-high.js",kind:"model"},{id:"luna-6-high",name:"Luna 6",shortName:"LUNA",modulePath:"./bots/luna-6-high.js",kind:"model"},{id:"mythos-5-2-high",name:"Mythos 5.2",shortName:"MYTH",modulePath:"./bots/mythos-5-2-high.js",kind:"model"},{id:"sonnet-5-5-high",name:"Sonnet 5.5",shortName:"SONN",modulePath:"./bots/sonnet-5-5-high.js",kind:"model"}]),My=new Map(Ur.map(i=>[i.id,i])),_i=new Map;let cr=!1;function by(){for(const i of yh)_i.set(i.id,Object.freeze({...i,chooseMove:e=>zn(e)??vy(e)}))}by();function Sy(i,e,t={}){var o;if(cr||!i||((o=_i.get(i))==null?void 0:o.kind)==="builtin"||!e||typeof e.chooseMove!="function")return!1;const n=My.get(i),s={id:i,name:t.name||(n==null?void 0:n.name)||i,shortName:t.shortName||(n==null?void 0:n.shortName)||i.slice(0,4).toUpperCase(),kind:"model",modulePath:t.modulePath||(n==null?void 0:n.modulePath)||null,defaultInTournament:t.defaultInTournament??!0,chooseMove:e.chooseMove};return _i.set(i,Object.freeze(s)),!0}function wy(i={}){let e=0;for(const t of Ur){const n=i[t.modulePath];n&&typeof n.chooseMove=="function"&&Sy(t.id,n)&&e++}return e}function ss(i){return i&&(_i.get(String(i).toLowerCase())||_i.get(i))||null}function Ey(i){return!!ss(i)}function kc(){const i=[],e=new Set;for(const t of Ur){const n=_i.get(t.id);n&&(i.push(n),e.add(t.id))}for(const[t,n]of _i)n.kind!=="builtin"&&!e.has(t)&&i.push(n);return i}function co(){return[...yh.map(e=>_i.get(e.id)).filter(Boolean),...kc()]}function li(i){const e=ss(i);return e?e.name:String(i||"AI")}function Ty(i,e,t,n,s,o){if(!i||!i.vertices)return!1;if(s===-1)return Mi(i,e,t,o);if(!Number.isInteger(s)||s<0||s>=i.vertices.length)return!1;if(!e.has(s))return!0;const r=e.get(s);return r===n?!1:!xr(i,s,r,t)}const Ca=new WeakMap;function Ay(i,e,t=new Set){var o;Ca.has(i)||Ca.set(i,new Map);const n=Ca.get(i),s=[...t].join(",");if(((o=n.get(e))==null?void 0:o.key)!==s){const r=f=>{if(f&&typeof f=="object"){for(const d of Object.values(f))r(d);Object.freeze(f)}return f},{faces:a,vertices:c,edgeToFaces:l,edgeList:u}=i,h=structuredClone({faces:a,vertices:c,edgeToFaces:l,edgeList:u,fallout:[...t]});n.set(e,{key:s,data:r(h)})}return n.get(e).data}function Cy(i,e){const{world:t,connectivity:n,playerId:s,movesRemaining:o=1,budgetMs:r=Ao}=e;return{connectivity:Ay(n,i,t==null?void 0:t.fallout),vertexOwners:new Map(e.vertexOwners),faceOwners:new Map(e.faceOwners),mysteryBoxData:e.mysteryBoxData?new Map(e.mysteryBoxData):null,silos:new Set(t==null?void 0:t.silos),fallout:new Set(t==null?void 0:t.fallout),turn:(t==null?void 0:t.turn)??1,turnsSinceCapture:t?t.turn-t.lastCaptureTurn:0,sightings:structuredClone((t==null?void 0:t.sightings)??[]),playerId:s,movesRemaining:o,budgetMs:r,difficulty:i,players:(e.players??[]).map(({id:a,name:c,type:l,difficulty:u,lastPuckIndex:h=null,torpedoes:f=0,nextTurnPenalty:d=0})=>({id:a,name:c,type:l,difficulty:u,lastPuckIndex:h,torpedoes:f,nextTurnPenalty:d})),scores:[...e.scores??[]],rng:e.rng??Math.random}}function xh(i,e){var l;if(cr)throw new Error("Nested strategy decisions are not allowed");const t=ss(i);if(!t)return{move:-1,rawMove:-1,isLegal:!1,error:`Strategy "${i}" is not installed`,durationMs:0};const n=Cy(t.id,e),s=typeof performance<"u"?performance.now():Date.now();let o=-1,r=null;try{cr=!0;const u=t.chooseMove(n);o=u&&typeof u=="object"?{type:u.type,source:u.source,target:u.target}:u}catch(u){r=u instanceof Error?u.message:String(u),o=-1}finally{cr=!1}const a=(typeof performance<"u"?performance.now():Date.now())-s;return!r&&(typeof o=="object"?!!e.world&&Bc(e.world,e.playerId,o):Ty(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId,o,(l=e.world)==null?void 0:l.fallout))?{move:o,rawMove:o,isLegal:!0,error:null,durationMs:a}:{move:-1,rawMove:o,isLegal:!1,error:r||`Illegal move returned: ${String(o)}`,durationMs:a}}function Ry(i,e){const t=Ey(i)?i:"medium",n=xh(t,e);if(n.isLegal)return n.move;const s=Dr(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId);return s.emptyVertices.length>0?s.emptyVertices[0]:s.stealableVertices.length>0?s.stealableVertices[0]:-1}const ic="land_players=",Mh=12;function Py(){var i;try{const e=document.cookie.split(/;\s*/).find(s=>s.startsWith(ic));if(!e)return null;const t=JSON.parse(decodeURIComponent(e.slice(ic.length)));if(!Array.isArray(t)||t.length<2||t.length>8)return null;const n=[];for(const s of t){if(!s||typeof s.color!="string"||!/^#[0-9a-f]{6}$/i.test(s.color))return null;const{type:o,color:r,name:a,difficulty:c}=s;if(o==="human")n.push({type:o,color:r,name:typeof a=="string"?a.slice(0,Mh):"",difficulty:null});else if(o==="ai")n.push({type:o,color:r,difficulty:((i=ss(c))==null?void 0:i.id)??Gs});else return null}return n}catch{return null}}function Ly(i){const e=i.map(({type:t,color:n,name:s,difficulty:o})=>t==="human"?{type:t,color:n,name:s??""}:{type:t,color:n,difficulty:o});try{const t=encodeURIComponent(JSON.stringify(e)),n=location.protocol==="https:"?"; Secure":"";document.cookie=ic+t+"; Path=/land/; Max-Age=31536000; SameSite=Lax"+n}catch{}}const Iy={human:["    ####    ","   #hhhh#   ","  #hhhhhh#  ","  #hhssss#  ","  #ss#s#s#  ","  #ssssss#  ","   #swws#   ","    #ss#    ","  ##w##w##  "," #wwwbbwww# "," #wwbbbbww# "," ########## "],ai:["     yy     ","     ##     ","  ########  "," #wwwwwwww# "," #w######w# ","b#w#cc#ccw#b","b#w######w#b"," #wwwbbwww# ","  ########  ","   #wwww#   ","  #wwyyww#  ","  ########  "],cyclops:["  y      y  ","  #      #  ","  ########  "," #yyyyyyyy# "," #yy####yy# ","##y#cwwc#y##","##y#cccc#y##"," #yy####yy# ","  ########  ","    #bb#    ","  ##yyyy##  ","  ########  "],cat:[" #        # "," ##      ## "," #c######c# "," #cccccccc# "," #c######c# "," #c#y##y#c# "," #c#y##y#c# "," #cc####cc# ","  ##cwwc##  ","    ####    ","   #cbbc#   ","   ######   "],visor:["     ##     ","    #cc#    ","   ######   ","  #wwwwww#  "," #w######w# ","b##cccccc##b","b##bbbbbb##b"," #w######w# ","  #ww##ww#  ","   ######   ","  #bbwwbb#  ","  ########  "],rover:["        yy  ","        ##  ","  ########  "," #pppppppp# ","##p##pp##p##","cp#ww##ww#pc","cp#cc##cc#pc","##p##pp##p##"," #ppp##ppp# ","  ########  ","   #pyyp#   ","   ######   "]};function Dy(i){const e={"#":"#101936",h:"#633828",s:"#ffc992",w:"#fff",b:"#5785dc",c:"#69efff",y:"#ffd437",p:"#e19bff"},t={};return Iy[i].forEach((n,s)=>[...n].forEach((o,r)=>{e[o]&&(t[o]=(t[o]??"")+"M"+r+" "+s+"h1v1h-1z")})),'<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">'+Object.entries(t).map(([n,s])=>'<path fill="'+e[n]+'" d="'+s+'"/>').join("")+"</svg>"}const ju=["ai","cyclops","cat","visor","rover"];function Uy(i,e=Math.random){var o;const t=kc(),n=t.filter(r=>!i.some(a=>a.type==="ai"&&a.difficulty===r.id)),s=n.length?n:t;return((o=s[Math.floor(e()*s.length)])==null?void 0:o.id)??"hard"}function Ny(i,e,t,n,s){const o=document.createElement("div");o.className="player-tile",o.style.setProperty("--player-color",i.color);const r=i.type==="ai",a="P"+(e+1),c=document.createElement("button");if(c.className="player-edit",c.setAttribute("aria-label","Edit "+a+(r?" AI":" Human")),c.innerHTML=Dy(r?ju[s%ju.length]:"human")+'<span class="seat">'+a+'<span class="type">'+(r?"AI":"Human")+"</span></span>",c.onclick=()=>t(e),o.appendChild(c),r){const l=document.createElement("span");l.className="level",c.title=li(i.difficulty),l.textContent=c.title.replace(/^AI - /,"").replace(" (Baseline)",""),c.setAttribute("aria-label","Edit "+a+" AI, "+c.title),c.appendChild(l)}else{const l=document.createElement("input");l.className="player-name",l.placeholder="Your name",l.setAttribute("aria-label",a+" name"),l.maxLength=Mh,l.autocomplete="off",l.spellcheck=!1,l.value=i.name??"",l.oninput=()=>{i.name=l.value},l.onkeydown=u=>{u.key==="Enter"&&!u.isComposing&&l.blur()},o.appendChild(l)}if(n){const l=document.createElement("button");l.className="player-remove",l.setAttribute("aria-label","Remove "+a),l.textContent="×",l.onclick=()=>n(e),o.appendChild(l)}return o}function Oy(i){var s,o;const e=i.querySelector(".setup-container"),t=()=>{const r=i.getBoundingClientRect(),a=e.getBoundingClientRect();if(!a.width)return;const c=(a.left+a.right-r.left-r.right)/2;i.style.setProperty("--panel-shift",c+"px"),i.style.setProperty("--panel-width",a.width+"px")},n=new ResizeObserver(t);n.observe(i.parentElement),n.observe(e),(s=window.visualViewport)==null||s.addEventListener("resize",t),(o=screen.orientation)==null||o.addEventListener("change",()=>requestAnimationFrame(t)),t()}function Fy(){const i=document.createElement("canvas");i.width=i.height=640;const e=i.getContext("2d"),t=vi("starry-night");for(let n=0;n<255;n++){const s=Math.floor(t()*i.width),o=Math.floor(t()*i.height);e.fillStyle=["#9bcaff","#fff","#a2aafa","#ffe2af"][n%4],e.globalAlpha=.28+t()*.72;const r=t()<.84?1:2;e.fillRect(s,o,r,r),n%43===0&&(e.fillRect(s-2,o,6,2),e.fillRect(s,o-3,2,8))}return"url("+i.toDataURL()+")"}function By(i,e,t,n){let s=t,o=-.23,r=0,a=-10,c=null,l=0;return i.addEventListener("pointerdown",u=>{if(u.button!==0||!u.isPrimary)return;const h=e.getBoundingClientRect(),f=h.width/2;Math.hypot(u.clientX-h.left-f,u.clientY-h.top-f)>f||(i.setPointerCapture(u.pointerId),c={id:u.pointerId,radius:f,x:u.clientX,y:u.clientY,time:u.timeStamp},l=0)}),i.addEventListener("pointermove",u=>{if(u.pointerId!==(c==null?void 0:c.id))return;const h=(u.clientX-c.x)/c.radius*1.45;s+=h,o+=(u.clientY-c.y)/c.radius*1.45,l=Math.min(4,Math.max(-4,h*1e3/Math.max(12,u.timeStamp-c.time))),c.x=u.clientX,c.y=u.clientY,c.time=u.timeStamp}),i.addEventListener("lostpointercapture",u=>{u.pointerId===(c==null?void 0:c.id)&&((n||u.timeStamp-c.time>90)&&(l=0),a=performance.now()/1e3,c=null)}),(u,h)=>{const f=Math.max(0,Math.min(.08,h-r));if(r=h,!c&&!n){const d=h-a>2.5?.058:0;l+=(d-l)*(1-Math.exp(-4*f)),s+=l*f}u.set(o,s,-.06,"XYZ")}}const ky="Large",Yu=[{color:16725318,faces:[3,4,5,6,7,8,9,10,11,13,63,64,48,50,67,76,78,79]},{color:4386663,faces:[21,23,51,52,53,54,55,56,57,58,59,60,148,108,111,106,137,136,134]},{color:16761370,faces:[19,15,16,20,26,27,17,30,29,28,31,33,34,92,93,95,96,66]},{color:12476927,faces:[35,36,37,38,39,40,41,42,43,44,81,82,85,83,86,155,112,109,116,117,120,115,119]}];function zy(i,e){const t=Yu.map(({color:s},o)=>({id:o,color:new Fe(s)})),n=Oc({connectivity:i,mysteryBoxData:e,players:t,scores:t.map(()=>0),faceOwners:new Map,vertexOwners:new Map,rng:vi("land-demo")});for(const[s,{faces:o}]of Yu.entries())for(const r of o){n.faceOwners.set(r,s),n.scores[s]++;for(const a of i.faces[r].indices)n.vertexOwners.set(a,s);e.has(r)&&(e.set(r,!1),n.silos.add(r))}for(const s of[149,97]){n.fallout.add(s);for(const o of i.faces[s].indices)n.vertexOwners.delete(o)}return n.submarines=[61,45,84].map(s=>({face:s,next:5})),n.sightings=n.submarines.map(({face:s})=>({face:s,turn:n.turn})),t[0].torpedoes=1,n}const to=1e5,Qs=[86,64,46,32,20,10,4,1.8,.8,.3,.1,0,0,0,0],Oi=Float64Array.from({length:80},(i,e)=>.86**e);function ui(i,e){return{size:e,get:t=>i[t]<0?void 0:i[t],has:t=>i[t]>=0}}function Vy(i,e,t){var a;const n=new Int8Array(e.vertexCount).fill(-1),s=new Int8Array(e.faceCount).fill(-1),o=new Uint8Array(e.vertexCount),r=new Int16Array(t);for(const[c,l]of i.vertexOwners)n[c]=l;for(const[c,l]of i.faceOwners){s[c]=l,r[l]++;for(const u of e.faceVertices[c])n[u]===l&&(o[u]=1)}return((a=i.scores)==null?void 0:a.length)===t&&r.set(i.scores),{vertices:n,faces:s,locked:o,scores:r,filled:i.vertexOwners.size,claimed:i.faceOwners.size,reward:0,hash:0,first:-1,value:0,terminal:!1}}function Gy(i,e,t){const n=i.graph,s=Int32Array.from(n.faceVertices,(y,_)=>_);function o(y){for(;s[y]!==y;)s[y]=s[s[y]],y=s[y];return y}for(let y=0;y<n.vertexCount;y++){if(!e.locked[y]||e.vertices[y]===t)continue;const _=n.vertexToFaces[y];for(let x=1;x<_.length;x++)s[o(_[x])]=o(_[0])}const r=new Map;for(let y=0;y<n.faceCount;y++){const _=o(y);r.has(_)||r.set(_,[]),r.get(_).push(y)}const a=[],c=new Set,l=new Uint8Array(n.faceCount);function u(y){if(y.length<2||y.length>=n.faceCount/2)return;let _=0;for(const x of y)l[x]=1,e.faces[x]!==t&&!n.fallout.has(x)&&_++;if(_>=2||_&&y.some(x=>e.faces[x]>=0&&e.faces[x]!==t)){const x=new Set;let S=0;for(const b of y){for(const T of n.faceNeighbors[b])if(!l[T.neighbor])for(const E of[T.v1,T.v2])x.has(E)||(x.add(E),e.vertices[E]!==t&&(S+=e.vertices[E]<0?1:2));if(S>8)break}if(S>0&&S<=8){const b=[...y].sort((T,E)=>T-E).join(",");c.has(b)||(c.add(b),a.push({player:t,region:y,rim:[...x],rank:_*Oi[S]}))}}for(const x of y)l[x]=0}for(const[y,_]of r){if(u(_),_.length>=n.faceCount/2)continue;const x=new Set;for(const S of _)for(const b of n.faceNeighbors[S]){const T=o(b.neighbor);T!==y&&x.add(T)}for(const S of x)S>y&&u(_.concat(r.get(S)));if(_.length===1){const S=n.faceNeighbors[_[0]];for(let b=0;b<S.length;b++){const T=o(S[b].neighbor),E=o(S[(b+1)%S.length].neighbor);T!==E&&y<T&&y<E&&u(_.concat(r.get(T),r.get(E)))}x.size===S.length&&u(_.concat(...[...x].map(b=>r.get(b))))}}const h=new Uint8Array(n.vertexCount);for(let y=0;y<h.length;y++)for(const _ of n.vertexNeighbors[y])e.vertices[_]===t&&h[y]++;const f=[],d=new Uint8Array(n.vertexCount),v=ui(e.vertices,e.filled),g=ui(e.faces,e.claimed);let m=Math.min(160,Math.floor(14e3/n.faceCount)+12);function p(y,_){if(m<=0||e.vertices[y]===t||e.locked[y]||d[y]||(_+=e.vertices[y]<0?1:2,_>5))return;if(f.push(y),d[y]=1,f.length===1?h[y]>=2:h[y]&&y>f[0]){m--;const S=ot(n,v,g,t,f);for(const b of S.capturedComponents)u(b)}if(_<5&&(f.length===1||!h[y]))for(const S of n.vertexNeighbors[y])p(S,_);f.pop(),d[y]=0}for(let y=0;y<h.length&&m>0;y++)h[y]&&p(y,0);return a.sort((y,_)=>_.rank-y.rank),a.slice(0,14)}function Hy(i,e,t){const n=i.faceCount,s=n+1,o=s+1,r=new Int32Array(o).fill(-1),a=[],c=[],l=[],u=[],h=[];function f(x,S,b,T){const E=a.length;return a.push(S,x),c.push(r[x],r[S]),l.push(b,T),r[x]=E,r[S]=E+1,E}const d=e.vertices.map((x,S)=>x===t?e.locked[S]?0:1:x<0?10:32);for(let x=0;x<i.faceCount;x++){for(const{neighbor:b,v1:T,v2:E}of i.faceNeighbors[x]){if(b<=x)continue;const w=[T,E].some(A=>e.locked[A]&&e.vertices[A]!==t)?8192:d[T]+d[E]+1;f(x,b,w,w)}const S=i.fallout.has(x)||e.faces[x]===t?0:e.faces[x]<0?5:14;h.push(f(n,x,S,0)),u.push(f(x,s,0,0))}const v=Int32Array.from(l),g=new Int32Array(l.length),m=new Int32Array(o),p=new Int32Array(o),y=new Int32Array(o);function _(x,S){if(x===s)return S;for(;p[x]!==-1;){const b=p[x],T=a[b];if(g[b]&&m[T]===m[x]+1){const E=_(T,Math.min(S,g[b]));if(E)return g[b]-=E,g[b^1]+=E,E}p[x]=c[b]}return 0}return function(S,b,T){g.set(v);for(let M=0;M<b;M++)g[h[S[M]]]=8192;for(let M=T;M<S.length;M++)g[u[S[M]]]=8192;let E=0;for(;E<8192;){m.fill(-1),m[n]=0;let M=0,w=0;for(y[w++]=n;M<w;){const C=y[M++];for(let L=r[C];L!==-1;L=c[L]){const R=a[L];g[L]&&m[R]<0&&(m[R]=m[C]+1,y[w++]=R)}}if(m[s]<0)return S.filter(C=>m[C]>=0);p.set(r);let A;do A=_(n,8192),E+=A;while(A&&E<8192)}return[]}}function Wy(i,e){var g;const{graph:t,connectivity:n}=i,s=n.vertices;if(!Number.isFinite((g=s[0])==null?void 0:g.x))return;const o=t.faceVertices.map(m=>{let p=0,y=0,_=0;for(const S of m)p+=s[S].x,y+=s[S].y,_+=s[S].z;const x=Math.hypot(p,y,_)||1;return[p/x,y/x,_/x]}),r=Array.from({length:t.faceCount},(m,p)=>p),a=new Float64Array(t.faceCount),c=Math.ceil(t.faceCount/2)-1,l=Math.max(1,Math.ceil(t.faceCount/(t.faceCount>100?14:42))),u=[i.me,i.next],h=u.map(m=>Hy(t,e,m)),f=[[],[]],d=[new Set,new Set],v=new Uint8Array(t.vertexCount);for(let m=0;m<o.length;m+=l){const[p,y,_]=o[m];for(let x=0;x<o.length;x++){const S=o[x];a[x]=S[0]*p+S[1]*y+S[2]*_}r.sort((x,S)=>a[S]-a[x]||x-S);for(let x=0;x<u.length;x++){const S=u[x];for(const b of[.13,.55]){const T=h[x](r,Math.max(1,Math.floor(c*b)),c);if(T.length<2)continue;const E=T.sort((L,R)=>L-R).join(",");if(d[x].has(E))continue;d[x].add(E),v.fill(0);let M=0,w=0;for(const L of T){for(const R of t.faceVertices[L])v[R]++;e.faces[L]!==S&&!t.fallout.has(L)&&(M++,e.faces[L]>=0&&w++)}const A=[];let C=0;for(let L=0;L<v.length;L++)!v[L]||v[L]===t.vertexToFaces[L].length||(A.push(L),e.vertices[L]!==S&&(C+=e.vertices[L]<0?1:2));C>0&&C<Oi.length&&M>1&&f[x].push({player:S,region:T,rim:A,rank:(M+1.4*w)*Oi[C]})}}}for(const m of f)m.sort((p,y)=>y.rank-p.rank),i.targets.push(...m.slice(0,20))}function Xy(i,e,t,n){const s=i.playerId,o=new Float64Array(n),r=(s+1)%n,a=Math.max(...Array.from(t.scores,(f,d)=>d===s?0:f));for(let f=0;f<n;f++)o[f]=f===s?1:-(n===2?1:.38+(t.scores[f]===a?.2:0)+(f===r?.12:0));const c=e.faceIsPentagon.map((f,d)=>f&&(!i.mysteryBoxData||i.mysteryBoxData.has(d)&&i.mysteryBoxData.get(d)!==!1)),l=new Int32Array(e.vertexCount*n*2);let u=2435257005;for(let f=0;f<l.length;f++)u^=u<<13,u^=u>>>17,u^=u<<5,l[f]=u;const h=Float64Array.from(e.vertexNeighbors,()=>{var f;return(((f=i.rng)==null?void 0:f.call(i))??.5)*.12});return{graph:e,connectivity:i.connectivity,me:s,next:r,count:n,weights:o,box:c,noise:h,salt:l,majority:Math.floor((e.faceCount-e.fallout.size)/n)+1,targets:[],pending:[]}}function $u(i,e,t,n){const{graph:s,weights:o,count:r}=i,{vertices:a,faces:c,locked:l}=e;let u=e.reward;n&&n.fill(0);for(let g=0;g<r;g++)u+=o[g]*(e.scores[g]*155+(e.scores[g]?55:0));for(let g=0;g<a.length;g++){const m=a[g];m>=0&&(u+=o[m]*(l[g]?15:7)),n&&(n[g]=m<0?o[t]*7:-o[m]*7)}const h=new Uint8Array(r),f=new Uint8Array(r);for(let g=0;g<c.length;g++){if(c[g]>=0||s.fallout.has(g))continue;h.fill(0),f.fill(0);const m=s.faceVertices[g];let p=0,y=0;for(const _ of m)a[_]<0||(p++,h[a[_]]++,l[_]&&(f[a[_]]++,y++));for(let _=0;_<r;_++){if(f[_]<y)continue;const x=m.length+p-2*h[_],S=o[_]*(i.box[g]?1.37:1);if(u+=S*(Qs[x]+(f[_]?62:0)),!n)continue;const b=S*(Qs[Math.max(0,x-1)]-Qs[x]),T=S*(Qs[x+1]-Qs[x]);for(const E of m){const M=a[E];n[E]+=(M<0?t===_:M!==_)?b:T}}}const d=new Float64Array(r),v=n?[]:null;for(const{player:g,rim:m,region:p}of i.targets){let y=0;for(const E of m)if(a[E]!==g&&(y+=l[E]?Oi.length:a[E]<0?1:2,y>=Oi.length))break;if(!y||y>=Oi.length)continue;let _=0,x=0;for(const E of p)c[E]!==g&&!s.fallout.has(E)&&(_++,c[E]>=0&&x++);if(!_)continue;const b=(g===i.me?i.region.attack:i.region.defense)*(_-1+1.4*x)+(_+e.scores[g]>=i.majority?i.region.majority:0),T=Oi[y]*b;d[g]=Math.max(d[g],T),v&&v.push({player:g,rim:m,potential:T})}for(let g=0;g<r;g++)u+=o[g]*d[g];if(v){const g=new Uint8Array(s.vertexCount),m=new Float64Array(s.vertexCount);for(const p of[i.me,i.next])if(!(d[p]<=0)){m.fill(0);for(const{player:y,rim:_,potential:x}of v)if(!(p!==y||x<.86**2*d[p])){for(const S of _)g[S]=1;for(let S=0;S<a.length;S++){const b=a[S],T=b<0?t===p:b!==p,E=g[S]?T?x/.86:x*.86:x;E>m[S]&&(m[S]=E)}for(const S of _)g[S]=0}for(let y=0;y<a.length;y++)n[y]+=o[p]*(m[y]-d[p])}}return u}function qy(i,e,t,n){const s=i.graph;e.faces=e.faces.slice(),e.locked=e.locked.slice(),e.scores=e.scores.slice();for(const o of t.capturedComponents){for(const r of o){const a=e.faces[r];a>=0?e.scores[a]--:e.claimed++,e.scores[n]++,e.faces[r]=n;for(const c of s.faceVertices[r])e.vertices[c]<0&&e.filled++,e.vertices[c]=n,e.locked[c]=1;if(i.box[r]&&a<0){let c=1;for(const{neighbor:l}of s.faceNeighbors[r]){const u=e.faces[l];u>=0&&(c+=u===n?1:-1)}e.reward+=i.weights[n]*(In(115,240,120)-xt.BOMB*180*c)}}if(e.scores[n]>=i.majority)break}}function Ra(i,e,t,n,s,o=!1){const r=i.graph,a=t===i.me?1:-1,c=new Float64Array(r.vertexCount);let l=[e],u=[];for(let h=0;h<n;h++){const f=u;u=[];const d=new Set;for(const v of l){if(v.terminal){f.push(v);continue}const g=$u(i,v,t,c),m=[],p=v.filled>.9*r.vertexCount?25:125,y=ui(v.vertices,v.filled),_=ui(v.faces,v.claimed);for(let S=0;S<r.vertexCount;S++){const b=v.vertices[S];if(b===t||v.locked[S])continue;const T=(t*2+ +(b>=0))*r.vertexCount+S,E=v.hash^i.salt[T];if(d.has(E))continue;let M=null;if(b<0){let C=0;for(const L of r.vertexNeighbors[S])v.vertices[L]===t&&C++;if(C>=2||v===e&&i.pending[t]){const L=ot(r,y,_,t,[S]);L.capturedFaces.length&&(M=L)}}const w=b<0?0:-p,A=a*(g+c[S])+w+i.noise[S];m.push({v:S,old:b,hash:E,capture:M,estimated:A})}if(m.sort((S,b)=>b.estimated-S.estimated),i.replacementProbes&&n-h>=2){const S=[];let b=0;for(const T of m){const{v:E,old:M,hash:w}=T;if(M<0)continue;let A=0;for(const L of r.vertexNeighbors[E])v.vertices[L]===t&&A++;if(A<2)continue;const C=ot(r,y,_,t,[E]);if(C.capturedFaces.length){const L=t*2*r.vertexCount+E;S.push({...T,hash:w^i.salt[L],capture:C,replace:!0})}if(++b>=i.replacementProbes)break}m.push(...S)}const x=Math.max(8,s+3);for(let S=0;S<m.length;S++){const{v:b,old:T,hash:E,capture:M,estimated:w,replace:A=!1}=m[S];if(S>=x&&!M&&!(T>=0&&n-h>=2&&r.vertexNeighbors[b].filter(R=>v.vertices[R]===t).length>=2))continue;A||d.add(E);const C={...v,vertices:v.vertices.slice(),hash:E,first:o&&h===0?b:v.first};C.vertices[b]=A||T<0?t:-1,A||(C.filled+=T<0?1:-1),T>=0&&(C.reward-=a*p),M&&qy(i,C,M,t);const L=C.vertices[b]===t&&!C.locked[b]&&en(r,b,t,_);if(L&&(M||(C.locked=C.locked.slice()),C.locked[b]=1),C.value=M||L?$u(i,C,t,null):a*w,C.scores[t]>=i.majority){const R=h+Number(A);C.value=a*(to-R*20)+.001*C.value,C.terminal=!0}else if(C.filled===r.vertexCount||C.claimed===r.faceCount-r.fallout.size){const R=hh(i.connectivity,ui(C.vertices,C.filled),ui(C.faces,C.claimed),C.scores,i.count);R.isGameOver&&(C.value=R.winnerId<0?0:R.winnerId===i.me?to:-to,C.terminal=!0)}C.value+=a*i.noise[b]*.01,A?u.push(C):f.push(C)}}if(!f.length)break;if(f.sort((v,g)=>a*(g.value-v.value)),i.replacementProbes){l=[];const v=new Set;for(const g of f)if(!v.has(g.hash)&&(v.add(g.hash),l.push(g),l.length===s))break}else l=f.slice(0,s);if(l[0].value*a>to/2)break}return l}function jy(i,e,t){const n=i.graph,s=i.me,o=ui(e.vertices,e.filled),r=ui(e.faces,e.claimed),a=new Set,c=e.filled>=.8*n.vertexCount;let l=-1,u=-1/0;function h(f){let d=0;const v=[];for(const b of f)if(e.vertices[b]!==s){if(e.locked[b]||(d+=e.vertices[b]<0?1:2,d>t))return;v.push(b)}if(!v.length)return;const g=v.sort((b,T)=>b-T).join(",");if(a.has(g))return;a.add(g);const m=ot(n,o,r,s,v);let p=e.scores[s],y=0;for(const b of m.capturedComponents){p+=b.length;for(const T of b)y+=i.box[T];if(p>=i.majority)break}const _=p-e.scores[s],x=p>=i.majority;if(!x&&(!c||_<2))return;const S=x?to-10*y-d:10*(_+m.stolenFaces.length)-y-d;S>u&&(u=S,l=v.find(b=>e.vertices[b]>=0)??v[0])}for(let f=0;f<n.faceCount;f++)e.faces[f]!==s&&h(n.faceVertices[f]);for(const f of i.targets)f.player===s&&h(f.rim);return l}function bh(i,e,t){var x,S,b,T;const n=st(i.connectivity);if(!n)return-1;const s=((x=i.players)==null?void 0:x.length)||((S=i.scores)==null?void 0:S.length)||2,o=Vy(i,n,s),r=Xy(i,n,o,s);r.replacementProbes=e.replacementProbes,r.region=e.region;let a=-1;for(let E=0;E<n.vertexCount;E++)if(!o.locked[E]&&o.vertices[E]!==r.me){a=E;break}if(a<0)return-1;for(const E of[r.me,r.next])r.targets.push(...Gy(r,o,E)),r.pending[E]=ot(n,i.vertexOwners,i.faceOwners,E).capturedFaces.length>0;Wy(r,o);const c=Math.max(1,i.movesRemaining||1),l=jy(r,o,c);if(l>=0)return l;const u=Math.min(1,Math.max(.14,(i.budgetMs??100)/100)*Math.min(1,135/n.vertexCount)*Math.min(1,3/s)),h=Math.max(4,Math.round(e.width*u)),f=Math.min(c,n.vertexCount<=200?4:3),d=Ra(r,o,r.me,f,h,!0);if(d[0].first<0)return t??a;if(d[0].terminal||c>f)return d[0].first;const v=Math.max(2,Math.round(e.replies*u)),g=Math.max(2,Math.round(4*u)),m=Math.min(4,i.movesPerTurn||Math.max(3,c)),p=Math.max(1,m-(((T=(b=i.players)==null?void 0:b[r.next])==null?void 0:T.nextTurnPenalty)||0));let y=-1/0,_=d[0].first;for(const E of d.slice(0,v)){let M=E.value;if(!E.terminal){const w=Ra(r,E,r.next,p,g)[0];if(w.terminal||s>2)M=w.value;else{const A=Ra(r,w,r.me,m,g)[0];M=e.score(r,E,w,A)}}M>y&&(y=M,_=E.first)}return _}const Yy={width:16,replies:7,replacementProbes:4,region:{attack:200,defense:150,majority:900},score(i,e,t,n){return .1*e.value+.42*t.value+.48*n.value}};function $y(i){return zn(i)??bh(i,Yy)}const Ky=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:$y},Symbol.toStringTag,{value:"Module"}));function Zy(i){const{vertexOwners:e,faceOwners:t,playerId:n,movesRemaining:s,silos:o,fallout:r}=i,a=st(i.connectivity),c=Math.floor((a.faceCount-r.size)/i.players.length)+1,l=new Set(i.sightings.filter(d=>d.turn===i.turn).map(d=>d.face)),u=new Set;let h=null;function f(d){const v=[];let g=0;for(const M of d){const w=e.get(M);if(w!==n){if(w!==void 0&&en(a,M,w,t)||(g+=w===void 0?1:2,g>s))return;v.push(M)}}if(!v.length)return;const m=v.sort((M,w)=>M-w).join(",");if(u.has(m))return;u.add(m);const{capturedFaces:p,stolenFaces:y}=ot(a,e,t,n,v);if(!p.length)return;const _=i.scores[n]+p.length>=c,x=y.some(M=>o.has(M)),S=p.some(M=>l.has(M)),T=p.filter(M=>{var w;return((w=i.mysteryBoxData)==null?void 0:w.has(M))&&i.mysteryBoxData.get(M)!==!1}).reduce((M,w)=>{if(_)return M-1e4*xt.BOMB;let A=1;for(const{neighbor:C}of a.faceNeighbors[w])p.includes(C)||t.get(C)===n?A++:t.has(C)&&A--;return M+In(16,90,65)-100*xt.BOMB*A},0),E=(_?1e4:0)+p.length*100+y.length*80+(x?130:0)+(S?65:0)+T-g*16;(!h||E>h.score)&&(h={move:v.find(w=>e.has(w))??v[0],score:E,wins:_,takesSilo:x,catchesSub:S,gain:p.length+y.length})}for(let d=0;d<a.faceCount;d++){if(r.has(d)||t.get(d)===n)continue;const v=a.faceVertices[d];f(v);for(const{neighbor:g}of a.faceNeighbors[d])g<=d||r.has(g)||t.get(g)===n||f(new Set([...v,...a.faceVertices[g]]))}return Sh(i,n,s,f),h}function Sh(i,e,t,n){const{vertexOwners:s,faceOwners:o}=i,r=st(i.connectivity),a=Math.min(3,t),c=[],l=[],u=new Set,h=Math.min(200,Math.ceil(36e3/r.faceCount));function f(g,m,p){const y=s.get(m);if(y===e){if(m<=g||!l.length)return;const _=l.slice().sort((x,S)=>x-S).join(",");if(u.has(_))return;u.add(_),n(l),p>0&&c.push({gaps:l.slice(),cost:a-p});return}if(!(!p||l.includes(m))&&!(y!==void 0&&(p<2||en(r,m,y,o)))){l.push(m);for(const _ of r.vertexNeighbors[m])f(g,_,p-(y===void 0?1:2));l.pop()}}for(const[g,m]of s)if(m===e){if(u.size>=h)break;for(const p of r.vertexNeighbors[g])f(g,p,a)}let d=Math.min(160,Math.ceil(16e3/r.faceCount));function v(g,m,p){for(let y=g;d>0&&y<c.length;y++){const _=c[y];if(_.cost>p||_.gaps.some(S=>m.includes(S)))continue;const x=m.concat(_.gaps);d--,n(x),p>_.cost&&v(y+1,x,p-_.cost)}}c.forEach(({gaps:g,cost:m},p)=>v(p+1,g,a-m))}function Jy(i,e){const{vertexOwners:t,faceOwners:n,playerId:s,players:o,fallout:r}=i,a=(s+1)%o.length,c=st(i.connectivity),l=Math.max(1,3-(o[a].nextTurnPenalty??0));let u,h=Math.max(2,(e==null?void 0:e.gain)??0);if(Sh(i,a,l,p=>{const y=ot(c,t,n,a,p,r),_=y.capturedFaces.length+y.stolenFaces.length;_<=h||!y.capturedComponents.some(x=>x.length>=2)||(h=_,u={gaps:p.slice(),faces:y.capturedFaces})}),!u)return;const f=new Map(t),d=new Set(u.faces.flatMap(p=>c.faceVertices[p]));let v,g=h,m=0;for(const p of d){if(f.get(p)!==a||en(c,p,a,n))continue;if(++m>32)break;f.delete(p);const y=ot(c,f,n,a,u.gaps,r);f.set(p,a);const _=y.capturedFaces.length+y.stolenFaces.length;if(_<=1)return p;_<g&&(g=_,v=p)}for(const p of u.gaps){if(t.has(p))continue;const y=u.gaps.filter(S=>S!==p),_=ot(c,f,n,a,y,r),x=_.capturedFaces.length+_.stolenFaces.length;x<g&&(g=x,v=p)}return v}const Qy={width:15,replies:6,replacementProbes:4,region:{attack:250,defense:225,majority:1050},score(i,e,t,n){return n.terminal?.12*t.value+.88*n.value:.1*e.value+.46*t.value+.44*n.value}};function ex(i){const e=Zy(i);if(e!=null&&e.wins||e!=null&&e.takesSilo)return e.move;const t=zn(i);if(typeof t=="object"&&t!==null)return t;if(e!=null&&e.catchesSub)return e.move;if(t!=null)return t;const n=Jy(i,{gain:Math.max(5,(e==null?void 0:e.gain)??0)});return n!==void 0?n:(e==null?void 0:e.gain)>=4?e.move:bh(i,Qy,e==null?void 0:e.move)}const tx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:ex},Symbol.toStringTag,{value:"Module"})),br=40,nx=In(.5,1.5,.8),ix=.6,Ku=.6,sx=2,Zu=6,ox=10,rx=16,ax=6,cx=5,lx=12,ux=.15,fx=400,Pa=3,Ju=12,hx=80,Qu=new WeakMap;function dx(i){let e=Qu.get(i);if(e)return e;const t=st(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,o=new Int32Array(s+1);let r=0;for(let p=0;p<s;p++)o[p]=r,r+=t.faceVertices[p].length;o[s]=r;const a=new Int16Array(r),c=new Uint8Array(s),l=new Uint8Array(s);for(let p=0;p<s;p++){const y=t.faceVertices[p];c[p]=y.length,l[p]=t.faceIsPentagon[p];for(let _=0;_<y.length;_++)a[o[p]+_]=y[_]}const u=new Int16Array(n*3).fill(-1),h=new Int16Array(n*3).fill(-1);for(let p=0;p<n;p++){const y=t.vertexToFaces[p],_=t.vertexNeighbors[p];for(let x=0;x<3&&x<y.length;x++)u[p*3+x]=y[x];for(let x=0;x<3&&x<_.length;x++)h[p*3+x]=_[x]}const f=new Int32Array(s+1);let d=0;for(let p=0;p<s;p++)f[p]=d,d+=t.faceNeighbors[p].length;f[s]=d;const v=new Int16Array(d),g=new Int16Array(d),m=new Int16Array(d);for(let p=0;p<s;p++){const y=t.faceNeighbors[p];for(let _=0;_<y.length;_++)v[f[p]+_]=y[_].neighbor,g[f[p]+_]=y[_].v1,m[f[p]+_]=y[_].v2}return e={fallout:new Set(i.fallout),V:n,F:s,fOff:o,fV:a,fSize:c,isPent:l,vF:u,vN:h,eOff:f,eN:v,eA:g,eB:m,vis:new Uint8Array(s),queue:new Int16Array(s),pn:0,filled:new Uint8Array(s),totProt:new Uint8Array(s),cnt:null,prot:null,val:null,comp:new Int16Array(n),cc:new Uint8Array(n),stk:new Int16Array(n)},Qu.set(i,e),e}function px(i,e){i.pn!==e&&(i.pn=e,i.cnt=new Uint8Array(e*i.F),i.prot=new Uint8Array(e*i.F),i.val=new Float64Array(e))}function wh(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),tiles:i.tiles.slice(),bon:i.bon.slice(),dirty:i.dirty.slice(),won:i.won}}function zc(i,e,t,n){const s=i.vF,o=e.fo,r=t*3;return s[r]>=0&&o[s[r]]===n||s[r+1]>=0&&o[s[r+1]]===n||s[r+2]>=0&&o[s[r+2]]===n}function mx(i,e,t,n,s){let o=0;for(let r=i.eOff[s];r<i.eOff[s+1];r++){const a=e[i.eN[r]];a===n?o++:a>=0&&(t[a]-=xt.BOMB)}t[n]+=nx-xt.BOMB*(1+o)}function Eh(i,e,t,n,s){const o=e.vo;o[n]=t;const r=i.vN;let a=0;for(let T=0;T<3;T++){const E=r[n*3+T];E>=0&&o[E]===t&&a++}if(a<2&&!e.dirty[t])return 0;e.dirty[t]=0;const c=i.F,{eOff:l,eN:u,eA:h,eB:f,vis:d,queue:v}=i,g=e.fo;d.fill(0);const m=c/2;let p=0,y=null;for(let T=0;T<c;T++){if(d[T])continue;const E=p;let M=p;for(v[p++]=T,d[T]=1;M<p;){const A=v[M++];for(let C=l[A];C<l[A+1];C++){const L=u[C];d[L]||o[h[C]]===t&&o[f[C]]===t||(d[L]=1,v[p++]=L)}}const w=p-E;if(w<m){for(let A=E;A<p;A++)if(g[v[A]]!==t){y||(y=[]),y.push(w*4096+E);break}}}if(!y)return 0;y.length>1&&y.sort((T,E)=>(T>>12)-(E>>12)||T-E);const{fOff:_,fV:x,isPent:S}=i;let b=0;for(let T=0;T<y.length;T++){const E=y[T]>>12,M=y[T]&4095;for(let w=M;w<M+E;w++){const A=v[w],C=g[A];if(!(C===t||i.fallout.has(A))){C>=0&&e.tiles[C]--,e.tiles[t]++,g[A]=t,b++;for(let L=_[A];L<_[A+1];L++)o[x[L]]=t;S[A]&&e.box[A]&&(e.box[A]=0,mx(i,g,e.bon,t,A))}}if(e.tiles[t]>=s){e.won=t;break}}return b&&(e.dirty[t]=1),b}const Th=new Float64Array(24),Ah=new Float64Array(24);(()=>{const i=[.95,.56,.32,.17,.08,.03,.012,.006,.003],e=[.97,.85,.74,.62,.5,.4,.32,.26,.21,.17,.14];for(let t=0;t<24;t++)Th[t]=t<i.length?i[t]:.002,Ah[t]=t<e.length?e[t]:.1})();const eo=new Float64Array(24),La=new Int32Array(24);function gx(i,e,t,n){const{V:s,F:o,vF:r,fSize:a}=i,c=e.vo,l=e.fo,u=e.box,h=i.filled,f=i.totProt,d=i.cnt,v=i.prot,g=i.val;h.fill(0),f.fill(0),d.fill(0),v.fill(0);let m=0;for(let _=0;_<s;_++){const x=c[_];if(x<0){m++;continue}const S=_*3,b=r[S],T=r[S+1],E=r[S+2],M=x*o;h[b]++,h[T]++,h[E]++,d[M+b]++,d[M+T]++,d[M+E]++,(l[b]===x||l[T]===x||l[E]===x)&&(v[M+b]++,v[M+T]++,v[M+E]++,f[b]++,f[T]++,f[E]++)}const p=m/t+sx;for(let _=0;_<t;_++){const x=_*o;eo.fill(0),La.fill(0);let S=0;for(let E=0;E<o;E++){if(l[E]>=0)continue;const M=v[x+E];if(f[E]!==M)continue;const w=d[x+E],A=a[E]+h[E]-2*w,C=(M>0?Ah[A]:Th[A])*(u[E]?1+ix:1);if(w===0){S+=C;continue}La[A]++,eo[A]+=C}let b=e.tiles[_]+e.bon[_]+eo[0]+S,T=0;for(let E=1;E<24;E++){const M=La[E];if(M===0)continue;const w=E*Ku<1?1:E*Ku,A=T+M*w;if(A<=p)b+=eo[E];else{let C=0;for(let L=1;L<=M;L++){const R=T+L*w-p;C+=R<=0?1:R>=Zu?0:1-R/Zu}b+=eo[E]*C/M}T=A}g[_]=b}let y=-1e9;for(let _=0;_<t;_++)_!==n&&g[_]>y&&(y=g[_]);return g[n]-y}function vx(i,e,t){const n=i.F,{eOff:s,eN:o,eA:r,eB:a,vis:c,queue:l}=i,u=e.vo,h=e.fo;c.fill(0);const f=n/2;let d=0,v=0;for(let g=0;g<n;g++){if(c[g])continue;const m=d;let p=d;for(l[d++]=g,c[g]=1;p<d;){const y=l[p++];for(let _=s[y];_<s[y+1];_++){const x=o[_];c[x]||u[r[_]]===t&&u[a[_]]===t||(c[x]=1,l[d++]=x)}}if(d-m<f)for(let y=m;y<d;y++){const _=h[l[y]];_!==t&&!i.fallout.has(l[y])&&(v+=_>=0?2:1)}}return v}function or(i,e,t,n,s){const{V:o,vN:r}=i,a=e.vo,{comp:c,cc:l,stk:u}=i;c.fill(-1);let h=0;for(let b=0;b<o;b++){if(a[b]!==t||c[b]>=0)continue;let T=0;for(u[T++]=b,c[b]=h;T>0;){const E=u[--T];for(let M=0;M<3;M++){const w=r[E*3+M];w>=0&&a[w]===t&&c[w]<0&&(c[w]=h,u[T++]=w)}}h++}if(h===0)return[];for(let b=0;b<o;b++){const T=a[b];l[b]=T===t?0:T<0?1:zc(i,e,b,T)?0:2}const f=(b,T)=>{const E=r[b*3+T];return E>=0?c[E]:-1},d=(b,T)=>f(b,0)===T||f(b,1)===T||f(b,2)===T,v=(b,T)=>{for(let E=0;E<3;E++){const M=f(b,E);if(M>=0&&d(T,M))return!0}return!1},g=[],m=new Set;let p=0;const y=(b,T,E)=>{if(p>=fx)return;let M=b,w=T,A=E;if(w>=0&&M>w){const k=M;M=w,w=k}if(A>=0&&w>A){const k=w;w=A,A=k}if(w>=0&&M>w){const k=M;M=w,w=k}const C=(M*1024+(w+1))*1024+(A+1);if(m.has(C))return;m.add(C),p++;const L=a[b],R=T>=0?a[T]:0,D=E>=0?a[E]:0;a[b]=t,T>=0&&(a[T]=t),E>=0&&(a[E]=t);const U=vx(i,e,t);if(a[b]=L,T>=0&&(a[T]=R),E>=0&&(a[E]=D),U>0){const k=E>=0?[b,T,E]:T>=0?[b,T]:[b];g.push({gain:U,cost:l[b]+(T>=0?l[T]:0)+(E>=0?l[E]:0),verts:k})}},_=new Map,x=(b,T,E,M,w)=>{const A=b<T?b*4096+T:T*4096+b;let C=_.get(A);C||_.set(A,C=[]),C.push({a:E,b:M,cost:w})};for(let b=0;b<o;b++){const T=l[b];if(T===0||T>n)continue;const E=f(b,0),M=f(b,1),w=f(b,2);(E>=0&&(E===M||E===w)||M>=0&&M===w)&&y(b,-1,-1),T<n&&(E>=0&&M>=0&&E!==M&&x(E,M,b,-1,T),E>=0&&w>=0&&E!==w&&x(E,w,b,-1,T),M>=0&&w>=0&&M!==w&&x(M,w,b,-1,T));for(let A=0;A<3;A++){const C=r[b*3+A];if(!(C<0||l[C]===0)){if(C>b&&T+l[C]<=n&&(v(b,C)&&y(b,C,-1),T+l[C]<n))for(let L=0;L<3;L++){const R=f(b,L);if(!(R<0))for(let D=0;D<3;D++){const U=f(C,D);U>=0&&U!==R&&x(R,U,b,C,T+l[C])}}if(n>=3&&T===1&&l[C]===1)for(let L=A+1;L<3;L++){const R=r[b*3+L];R>=0&&l[R]===1&&v(C,R)&&y(C,b,R)}}}}const S=new Map;for(const[b,T]of _){const E=Math.floor(b/4096),M=b%4096;for(let w=0;w<T.length;w++){const A=T[w];A.b<0&&A.cost===1&&(S.has(E)||S.set(E,[]),S.has(M)||S.set(M,[]),S.get(E).push({other:M,v:A.a}),S.get(M).push({other:E,v:A.a}));for(let C=w+1;C<T.length;C++){const L=T[C];A.cost+L.cost>n||A.a===L.a||A.a===L.b||A.b>=0&&(A.b===L.a||A.b===L.b)||A.b>=0&&L.b>=0||(A.b>=0?y(A.a,A.b,L.a):L.b>=0?y(A.a,L.a,L.b):y(A.a,L.a,-1))}}}if(n>=3)for(const[b,T]of S)for(const E of T){const M=E.other;if(M<=b)continue;const w=S.get(M);for(const A of w){const C=A.other;if(C<=M||A.v===E.v)continue;const L=_.get(b*4096+C);if(L)for(const R of L)R.b<0&&R.cost===1&&R.a!==E.v&&R.a!==A.v&&y(E.v,A.v,R.a)}}return g.sort((b,T)=>T.gain-b.gain||b.cost-T.cost||b.verts[0]-T.verts[0]),g.length>s?g.slice(0,s):g}function ef(i,e,t,n,s){const o=wh(e);for(let r=0;r<n.length&&o.won<0;r++){const a=n[r];o.vo[a]>=0&&(o.vo[a]=-1),Eh(i,o,t,a,s)}return o}function Ch(i,e,t,n){const s=e.vo[n];return s<0?!0:s!==t&&!zc(i,e,n,s)}function sc(i,e,t,n,s){const o=wh(e);return o.vo[n]<0?Eh(i,o,t,n,s):o.vo[n]=-1,o}function As(i,e,t,n){return e.won>=0?e.won===n?br:-br:gx(i,e,t,n)}function Ia(i,e,t,n,s,o,r,a,c){const{V:l,vF:u,fOff:h,fV:f}=i,d=[],v=e.vo;for(let p=0;p<l;p++){const y=v[p];if(y>=0&&(y===n||zc(i,e,p,y)))continue;const _=sc(i,e,n,p,o);d.push({v:p,st:_,val:As(i,_,t,n)+(c?c()*1e-6:0),rootV:p,a:p,b:-1})}d.sort((p,y)=>y.val-p.val);const g=Math.min(s,3);let m=d;for(let p=2;p<=g&&m.length>0&&m[0].st.won!==n;p++){const y=[],_=new Set,x=Math.min(r,m.length);for(let S=0;S<x;S++){const b=m[S];if(b.st.won>=0){y.push(b);continue}const T=new Set,E=[],M=A=>{A<0||T.has(A)||(T.add(A),Ch(i,b.st,n,A)&&E.push(A))};for(let A=0;A<d.length&&E.length<a;A++)M(d[A].v);const w=b.v;M(w);for(let A=0;A<3;A++){const C=u[w*3+A];if(!(C<0))for(let L=h[C];L<h[C+1];L++)M(f[L])}for(const A of E){let C=b.a,L=b.b,R=A;if(L<0){if(L=R,R=-1,C>L){const k=C;C=L,L=k}}else{if(C>L){const k=C;C=L,L=k}if(L>R){const k=L;L=R,R=k}if(C>L){const k=C;C=L,L=k}}const D=(C*1024+L)*1024+R;if(_.has(D))continue;_.add(D);const U=sc(i,b.st,n,A,o);y.push({v:A,st:U,val:As(i,U,t,n)+(c?c()*1e-6:0),rootV:b.rootV,a:C,b:L})}}if(y.length===0)break;y.sort((S,b)=>b.val-S.val),m=y}return m}function _x(i){const e=zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o=null,playerId:r,movesRemaining:a=1,players:c=[],scores:l=[],rng:u=Math.random,budgetMs:h=100}=i,f=dx(t);if(!f)return-1;const{V:d,F:v}=f,g=c.length?c.map(z=>z.id):Array.from({length:Math.max(2,l.length)},(z,X)=>X);g.includes(r)||g.push(r);for(const z of n.values())g.includes(z)||g.push(z);for(const z of s.values())g.includes(z)||g.push(z);const m=g.length,p=new Map;g.forEach((z,X)=>p.set(z,X));const y=p.get(r),_=Math.floor((v-f.fallout.size)/Math.max(1,c.length||m))+1;px(f,m);const x={vo:new Int8Array(d).fill(-1),fo:new Int8Array(v).fill(-1),box:new Uint8Array(v),tiles:new Int16Array(m),bon:new Float64Array(m),dirty:new Uint8Array(m),won:-1};for(const[z,X]of n){const W=p.get(X);W!==void 0&&z>=0&&z<d&&(x.vo[z]=W)}for(const[z,X]of s){const W=p.get(X);W!==void 0&&z>=0&&z<v&&(x.fo[z]=W,x.tiles[W]++)}for(let z=0;z<v;z++)f.isPent[z]&&(x.box[z]=!o||o.has(z)&&o.get(z)!==!1?1:0);x.dirty[y]=1;const S=Math.max(1,a|0),b=S>6?S:3,T=y+1===m?0:y+1,E=Math.max(.25,Math.min(2,h/100))*Math.min(1,200/d),M=Math.max(2,Math.round(ox*E)),w=Math.max(4,Math.round(rx*E)),A=Ia(f,x,m,y,S,_,M,w,u);if(A.length===0)return-1;if(A.length===1||A[0].st.won===y)return A[0].rootV;const C=Math.min(A.length,Math.max(1,Math.round(ax*E))),L=Math.max(2,Math.round(cx*E)),R=Math.max(4,Math.round(lx*E)),D=A.slice(0,C),U=(z,X,W)=>{if(X.won<0&&W>0){const O=Ia(f,X,m,y,W,_,M,w,null);O.length>0&&(X=O[0].st)}D.push({rootV:z,st:X,val:As(f,X,m,y)})},k=or(f,x,y,Math.min(3,S),Pa);for(const z of k)z.gain<2&&z.cost<2||U(z.verts[0],ef(f,x,y,z.verts,_),S-z.cost);if(m>1){const z=Math.min(3,b);let X=x,W=-1,O=S,K=or(f,X,T,z,Pa);for(;O>0&&K.length>0&&K[0].gain>=2;){const ie=[],fe=ue=>{ie.length<Ju&&!ie.includes(ue)&&Ch(f,X,y,ue)&&ie.push(ue)},H=[],Z=new Set;for(const ue of K)if(!(ue.gain<2))for(const be of ue.verts)fe(be),Z.has(be)||(Z.add(be),H.push(be));for(let ue=0;ue<H.length&&ue<hx&&ie.length<Ju;ue++)for(let be=0;be<3;be++){const Y=f.vN[H[ue]*3+be];Y<0||Z.has(Y)||X.vo[Y]!==T||(Z.add(Y),H.push(Y),fe(Y))}let se=null;for(const ue of ie){const be=sc(f,X,y,ue,_),Y=be.won>=0?[]:or(f,be,T,z,Pa);let Re=0;for(let J=0;J<Y.length;J++)Re+=Y[J].gain*(J===0?100:1)*(4-Y[J].cost);const de=As(f,be,m,y);(!se||Re<se.danger||Re===se.danger&&de>se.val)&&(se={d:ue,st:be,enc:Y,danger:Re,val:de})}if(!se||(W<0&&(W=se.d),X=se.st,K=se.enc,O--,X.won>=0))break}W>=0&&U(W,X,O)}let V=D[0].rootV,F=-1/0;for(let z=0;z<D.length;z++){const X=D[z];let W;if(X.st.won>=0)W=X.st.won===y?br:-br;else{const O=Ia(f,X.st,m,T,b,_,L,R,null);W=O.length===0?X.val:As(f,O[0].st,m,y);const K=or(f,X.st,T,Math.min(3,b),2);for(const ie of K){const fe=As(f,ef(f,X.st,T,ie.verts,_),m,y);fe<W&&(W=fe)}}W+=X.val*ux,W>F&&(F=W,V=X.rootV)}return V}const yx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:_x},Symbol.toStringTag,{value:"Module"}));function xx(i){const e=zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,playerId:o,scores:r=[],players:a=[],movesRemaining:c=1,rng:l=Math.random}=i,u=st(t);if(!u)return-1;const h=a.map(E=>E.id).filter(E=>E!==o),f=[];for(let E=0;E<u.vertexCount;E++)if(!n.has(E))f.push(E);else{const M=n.get(E);M!==o&&!en(u,E,M,s)&&f.push(E)}if(!f.length)return-1;const d=r[o]||0,v=Math.floor((u.faceCount-u.fallout.size)/Math.max(2,a.length||r.length||2))+1,g=f.filter(E=>!n.has(E)),m=f.filter(E=>n.has(E)),p=s;let y=f[0],_=-1/0;const x=(E,M=n)=>{var R;const w=ot(u,M,p,o,[E]);let A=w.capturedFaces.length*115+w.stolenFaces.length*45+w.stolenPucks*2;w.stolenFaces.some(D=>{var U;return(U=i.silos)==null?void 0:U.has(D)})&&(A+=130),d+w.capturedFaces.length>=v&&(A+=1e5);for(const D of w.pentagonsCaptured)(R=i.mysteryBoxData)!=null&&R.has(D)&&i.mysteryBoxData.get(D)!==!1&&(A+=In(10,30,18)-xt.BOMB*115);let C=0,L=0;for(const D of u.vertexNeighbors[E]){const U=M.get(D);U===o?C++:U!==void 0&&L++}A+=C*4-L*2;for(const D of u.vertexToFaces[E]){if(s.has(D))continue;const U=u.faceVertices[D];U.reduce((V,F)=>V+(M.get(F)===o||F===E?1:0),0)===U.length&&(A+=10)}return A};for(const E of g){const M=x(E);M>_&&(_=M,y=E)}if(_>=115)return y;if(c>=2&&g.length){const E=g.map(M=>{let w=0;for(const A of u.vertexNeighbors[M])n.has(A)&&w++;return{v:M,contact:w}}).sort((M,w)=>w.contact-M.contact).slice(0,20).map(M=>M.v);for(const M of E){const w=new Map(n);w.set(M,o);const A=new Set;for(const C of u.vertexNeighbors[M])w.has(C)||A.add(C);for(const C of u.vertexToFaces[M])for(const L of u.faceVertices[C])w.has(L)||A.add(L);for(const C of A){const L=ot(u,w,s,o,[C]),R=L.capturedFaces.length;if(!R)continue;const D=L.stolenFaces.some(k=>{var V;return(V=i.silos)==null?void 0:V.has(k)}),U=200+R*115+L.stolenFaces.length*45+(D?130:0)+(d+R>=v?1e5:0);U>_&&(_=U,y=M)}}if(_>=200)return y}const S=m.map(E=>{let M=0;for(const w of u.vertexNeighbors[E])n.get(w)===o&&M++;return{v:E,contact:M}}).sort((E,M)=>M.contact-E.contact).slice(0,12).map(E=>E.v),b=rr(u,n,s,h),T=h.filter(E=>(r[E]||0)+rr(u,n,s,[E])>=v);for(const E of S){n.get(E);const M=new Map(n);M.delete(E);let w=0;for(const D of u.vertexNeighbors[E])M.get(D)===o?w++:M.has(D);const A=rr(u,M,s,h),C=Math.max(0,b-A),L=T.some(D=>(r[D]||0)+rr(u,M,s,[D])<v),R=C>=2||L?-20+w*2+C*30:-100;R>_&&(_=R,y=E)}if(_<0)for(const E of g){let M=0;for(const A of u.vertexToFaces[E]){if(s.has(A))continue;const C=u.faceVertices[A],L=C.reduce((D,U)=>D+(n.get(U)===o?1:0),0),R=C.reduce((D,U)=>D+(n.has(U)&&n.get(U)!==o?1:0),0);M+=(L*2-R)/C.length}const w=M+l()*.01;w>_&&(_=w,y=E)}return y}function rr(i,e,t,n){let s=0;for(const o of n)for(let r=0;r<i.vertexCount;r++){if(e.has(r))continue;const a=ot(i,e,t,o,[r]).capturedFaces.length;a>s&&(s=a)}return s}const Mx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:xx},Symbol.toStringTag,{value:"Module"})),Mn=99,oc=[90,62,46,32,20,9,0,0],rc=[45,31,23,16,10,4.5,0,0],tf=22,Rh=1.3,bx=1,Sx=.06,wx=12,Ex=500,Tx=6e3,Da=[0,.06,.1,.13,.15],Ax=In(40,130,65)-100*xt.BOMB,Cx=100*xt.BOMB,Rx=88*xt.BOMB,nf=3,sf=new WeakMap;function Px(i){let e=sf.get(i);if(e)return e;const t=st(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,o=new Int32Array(s+1);let r=0;for(let h=0;h<s;h++)o[h]=r,r+=t.faceNeighbors[h].length;o[s]=r;const a=new Int32Array(r),c=new Int32Array(r),l=new Int32Array(r),u=new Array(s);for(let h=0;h<s;h++){const f=t.faceNeighbors[h],d=[];for(let v=0;v<f.length;v++){const g=o[h]+v;a[g]=f[v].neighbor,c[g]=f[v].v1,l[g]=f[v].v2,d.includes(f[v].neighbor)||d.push(f[v].neighbor)}u[h]=d}return e={V:n,F:s,fallout:t.fallout,half:s/2,nbr:t.vertexNeighbors,vf:t.vertexToFaces,fv:t.faceVertices,pent:t.faceIsPentagon,eStart:o,eN:a,eA:c,eB:l,fadj:u,stamp:new Int32Array(s),queue:new Int32Array(s),cap:new Int32Array(s),tick:0,fmark:new Int32Array(s),ftick:0,prot:new Uint8Array(n),tmpV:new Int32Array(n),tmpO:new Int8Array(n),lastN:0},sf.set(i,e),e}function Ph(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice()}}function Vc(i,e,t,n){const{F:s,eStart:o,eN:r,eA:a,eB:c,stamp:l,queue:u,cap:h,half:f}=i,d=++i.tick;let v=0;for(let g=0;g<s;g++){if(l[g]===d)continue;let m=0,p=0;for(u[p++]=g,l[g]=d;m<p;){const y=u[m++];for(let _=o[y],x=o[y+1];_<x;_++){const S=r[_];l[S]!==d&&(e[a[_]]===n&&e[c[_]]===n||(l[S]=d,u[p++]=S))}}if(p<f)for(let y=0;y<p;y++)!i.fallout.has(u[y])&&t[u[y]]!==n&&(h[v++]=u[y])}return v}function Gc(i,e,t,n){const s=i.fadj[n];let o=0,r=0;for(let a=0;a<s.length;a++){const c=e.fo[s[a]];c===t?o++:c!==-1&&r++}return Ax-Cx*o+Rx*r}function Lh(i,e,t,n){e.vo[n]=t;const s=Vc(i,e.vo,e.fo,t);if(i.lastN=s,s===0)return 0;const o=i.cap;for(let a=0;a<s;a++){const c=o[a],l=e.fo[c];l>=0&&e.sc[l]--,e.sc[t]++,e.fo[c]=t;const u=i.fv[c];for(let h=0;h<u.length;h++)e.vo[u[h]]=t}let r=0;for(let a=0;a<s;a++){const c=o[a];i.pent[c]&&e.box[c]&&(e.box[c]=0,r+=Gc(i,e,t,c))}return r}function Hc(i,e,t,n){const s=i.vf[t];for(let o=0;o<s.length;o++)if(e.fo[s[o]]===n)return!0;return!1}function Wc(i,e,t,n){const s=e.vo[n];return s===t?0:s===-1?1:Hc(i,e,n,s)?Mn:2}function Ih(i,e,t,n,s){const{V:o,F:r,nbr:a,fv:c,pent:l}=i,{vo:u,fo:h,box:f,sc:d}=e,v=new Int8Array(o),g=new Int8Array(o);for(let E=0;E<o;E++)v[E]=Wc(i,e,t,E);const m=[];for(let E=0;E<o;E++){if(v[E]===0||v[E]>=Mn)continue;const M=a[E];let w=0;for(let A=0;A<M.length;A++)u[M[A]]===t&&w++;g[E]=w,w>0&&m.push(E)}const p=new Map,y=[],_=(E,M)=>{for(let D=0;D<E.length;D++)y[D]=u[E[D]],u[E[D]]=t;const w=Vc(i,u,h,t);for(let D=0;D<E.length;D++)u[E[D]]=y[D];if(w===0)return!1;const A=Array.from(i.cap.subarray(0,w)).sort((D,U)=>D-U),C=A.join(","),L=p.get(C);if(L&&L.cost<=M)return!0;let R=0;for(let D=0;D<w;D++){const U=A[D];R+=h[U]!==-1?200:100,l[U]&&f[U]&&(R+=Gc(i,e,t,U))}return d[t]+w>=s&&(R+=1e5),p.set(C,{verts:E.slice(),cost:M,faces:A,value:R}),!0};for(let E=0;E<r;E++){if(h[E]!==-1)continue;const M=c[E],w=[];let A=0;for(let C=0;C<M.length;C++){const L=v[M[C]];L&&(A+=L,w.push(M[C]))}w.length>0&&A<=n&&_(w,A)}const x=[],S=[];for(let E=0;E<m.length;E++){const M=m[E],w=v[M];if(w>n)continue;g[M]>=2&&!_([M],w)&&x.push(M);const A=a[M];for(let C=0;C<A.length;C++){const L=A[C],R=v[L];if(R===0||w+R>n||(g[L]>0&&M<L&&!_([M,L],w+R)&&S.push([M,L,w+R]),w+R>=n))continue;const D=a[L];for(let U=0;U<D.length;U++){const k=D[U];if(k<=M)continue;const V=v[k];V===0||g[k]===0||w+R+V>n||_([M,L,k],w+R+V)}}}const b=x.length>12?x.slice(0,12):x;for(let E=0;E<b.length;E++)for(let M=E+1;M<b.length;M++){const w=v[b[E]]+v[b[M]];if(!(w>n)&&!(_([b[E],b[M]],w)||w>=n))for(let A=M+1;A<b.length;A++){const C=w+v[b[A]];C<=n&&_([b[E],b[M],b[A]],C)}}const T=Math.min(S.length,16);for(let E=0;E<T;E++){const[M,w,A]=S[E];for(let C=0;C<b.length;C++){const L=b[C];L===M||L===w||A+v[L]>n||_([M,w,L],A+v[L])}}return Array.from(p.values())}function Lx(i,e,t){const n=[];for(const s of t.opps){const o=Ih(i,e,s,t.budget[s],t.winT);for(const r of o){const a=new Uint8Array(i.V),c=r.verts.slice();for(const l of c)a[l]=1;for(const l of r.faces){const u=i.fv[l];for(let h=0;h<u.length;h++){const f=u[h];!a[f]&&e.vo[f]===s&&(a[f]=1,c.push(f))}}if(n.push({opp:s,need:c,nv:r.verts.length,mask:a,cost:r.cost,value:r.value,faces:r.faces}),!(r.value<Ex))for(const l of r.verts){if(e.vo[l]!==t.me)continue;const u=Math.min(r.value,Tx);u>(t.guard.get(l)||0)&&t.guard.set(l,u)}}}return n.sort((s,o)=>o.value-s.value||s.cost-o.cost),n.length>t.NT&&(n.length=t.NT),n}function Dh(i,e,t,n){const{vo:s,fo:o,box:r,sc:a}=e,c=n.opp,l=t.budget[c],u=i.tmpV,h=i.tmpO;for(let f=0;f<2;f++){const d=f===0?n.nv:n.need.length;let v=0,g=0;for(let _=0;_<d;_++){const x=n.need[_],S=Wc(i,e,c,x);S&&(v+=S,u[g++]=x)}if(v>l)return null;for(let _=0;_<g;_++)h[_]=s[u[_]],s[u[_]]=c;const m=Vc(i,s,o,c);for(let _=0;_<g;_++)s[u[_]]=h[_];if(m===0)continue;let p=0;const y=new Array(m);for(let _=0;_<m;_++){const x=i.cap[_];y[_]=x,p+=o[x]!==-1?200:100,i.pent[x]&&r[x]&&(p+=Gc(i,e,c,x))}return a[c]+m>=t.winT&&(p+=1e5),{opp:c,need:n.need,nv:n.nv,mask:n.mask,cost:v,value:p,faces:y}}return null}function Uh(i){return i.value*(1-Sx*Math.max(0,i.cost-1))}function of(i,e,t){const n=e.budget.slice(),s=++i.ftick,o=i.fmark;let r=0;for(let a=0;a<t.length;a++){const c=t[a];if(c.cost>n[c.opp])continue;let l=!1;for(let u=0;u<c.faces.length;u++)if(o[c.faces[u]]===s){l=!0;break}if(!l){for(let u=0;u<c.faces.length;u++)o[c.faces[u]]=s;n[c.opp]-=c.cost,r+=Uh(c)}}return r}function Ix(i,e,t,n,s){const o=[];for(let a=0;a<n.length;a++){const c=n[a];let l=s===null;if(!l){for(let h=0;h<s.length;h++)if(c.mask[s[h]]){l=!0;break}}const u=l?Dh(i,e,t,c):c;u&&o.push(u)}if(o.length===0)return 0;if(o.length===1)return Uh(o[0]);o.sort((a,c)=>c.value-a.value);const r=of(i,t,o);return o.sort((a,c)=>c.value/(c.cost+.5)-a.value/(a.cost+.5)),Math.max(r,of(i,t,o))}function Nh(i,e){const{V:t,vf:n,prot:s}=i,{vo:o,fo:r}=e;for(let a=0;a<t;a++){const c=o[a];if(c===-1){s[a]=0;continue}const l=n[a];let u=0;for(let h=0;h<l.length;h++)if(r[l[h]]===c){u=1;break}s[a]=u}return s}function Dx(i,e,t){const{F:n,fv:s,pent:o}=i,{vo:r,fo:a,box:c}=e,l=Nh(i,e);let u=0,h=0;for(let f=0;f<n;f++){if(a[f]!==-1)continue;const d=s[f];let v=0,g=0;for(let p=0;p<d.length;p++){const y=d[p],_=r[y];_===-1?(v++,g++):_===t?g+=l[y]?Mn:2:v+=l[y]?Mn:2}const m=o[f]&&c[f]?Rh:1;v<Mn&&(u+=m*oc[v<7?v:7],g>=Mn&&(u+=tf),v<=3&&(h+=4-v)),g<Mn&&(u-=m*rc[g<7?g:7],v>=Mn&&(u-=tf))}return h>3&&(u+=wx*Math.min(4,h-3)),u}function Ux(i,e,t){const n=t.me;let s=0;for(const[o,r]of t.guard){if(e.vo[o]!==n)continue;const a=i.vf[o];let c=Da.length-1;for(let l=0;l<a.length&&c>0;l++){const u=a[l];if(e.fo[u]===n){c=0;break}if(e.fo[u]!==-1||i.fallout.has(u))continue;const h=i.fv[u];let f=0;for(let d=0;d<h.length&&f<c;d++)f+=Wc(i,e,n,h[d]);f<c&&(c=f)}r*Da[c]>s&&(s=r*Da[c])}return s}function ac(i,e,t,n,s){const o=t.me;if(t.nodes++,e.sc[o]>=t.winT)return 1e6;let r=0;for(const a of t.opps)e.sc[a]>r&&(r=e.sc[a]);return 100*(e.sc[o]-r)+Dx(i,e,o)-bx*Ix(i,e,t,n,s)-(t.guard.size?Ux(i,e,t):0)}function Nx(i,e,t,n){const{V:s,F:o,fv:r,pent:a}=i,{vo:c,fo:l,box:u}=e,h=t.me,f=Nh(i,e),d=new Float64Array(s);for(let x=0;x<o;x++){if(l[x]!==-1)continue;const S=r[x];let b=0,T=0;for(let w=0;w<S.length;w++){const A=S[w],C=c[A];C===-1?(b++,T++):C===h?T+=f[A]?Mn:2:b+=f[A]?Mn:2}const E=a[x]&&u[x]?Rh:1;let M=0;if(b<Mn&&b>=1&&(M+=E*(oc[b-1<7?b-1:7]-oc[b<7?b:7])),T<Mn&&(M+=E*(rc[T<7?T:7]-rc[T+1<7?T+1:7])),M!==0)for(let w=0;w<S.length;w++)d[S[w]]+=M}const v=[],g=[];for(let x=0;x<s;x++){const S=c[x];S===-1?v.push({v:x,g:d[x]+t.rng()*.5}):S!==h&&!f[x]&&g.push({v:x,g:d[x]+t.rng()*.5})}v.sort((x,S)=>S.g-x.g),g.sort((x,S)=>S.g-x.g);const m=[],p=new Uint8Array(s),y=x=>{p[x]||(p[x]=1,m.push(x))};let _=0;for(let x=0;x<n.length&&x<6&&_<10;x++){const S=n[x];for(let b=0;b<S.need.length;b++){const T=S.need[b],E=c[T];(E===-1||E===S.opp&&!f[T])&&(p[T]||_++,y(T))}}for(let x=0;x<v.length&&x<t.KD;x++)y(v[x].v);for(let x=0;x<g.length&&x<t.KS;x++)y(g[x].v);return m}function Oh(i,e,t,n,s,o,r){const a=Nx(i,e,r,o);if(a.length===0)return{val:ac(i,e,r,o,s),first:-1};const c=r.me,l=[];for(let f=0;f<a.length;f++){const d=a[f],v=Ph(e);let g=0,m=s;v.vo[d]===-1?(g=Lh(i,v,c,d),i.lastN>0?m=null:m!==null&&(m=[...m,d])):(v.vo[d]=-1,m!==null&&(m=[...m,d])),l.push({v:d,S2:v,ch:m,ev:g,val:g+ac(i,v,r,o,m)})}if(l.sort((f,d)=>d.val-f.val),t<=1||l[0].val>=1e6)return{val:l[0].val,first:l[0].v};const u=r.widths[n<r.widths.length?n:r.widths.length-1];let h={val:-1/0,first:-1};for(let f=0;f<l.length&&f<u&&!(f>0&&r.nodes>r.nodeCap);f++){const d=l[f],v=Oh(i,d.S2,t-1,n+1,d.ch,o,r);d.ev+v.val>h.val&&(h={val:d.ev+v.val,first:d.v})}return h}function Fh(i,e,t,n,s,o){let r=Oh(i,e,t,0,[],s,o);if(n>=o.plansPerDepth.length)return r;const a=o.me,c=Ih(i,e,a,t,o.winT);c.sort((u,h)=>h.value/h.cost-u.value/u.cost||u.cost-h.cost);const l=Math.min(c.length,o.plansPerDepth[n]);for(let u=0;u<l&&!(u>0&&o.nodes>o.nodeCap);u++){const h=c[u],f=Ph(e);let d=0;for(let p=0;p<h.verts.length;p++){const y=h.verts[p];f.vo[y]!==a&&(f.vo[y]=-1,d+=Lh(i,f,a,y))}if(f.sc[a]>=o.winT)return{val:1e6-h.cost,first:h.verts[0]};const v=[];for(let p=0;p<s.length;p++){const y=Dh(i,f,o,s[p]);y&&v.push(y)}const g=t-h.cost,m=d+(g>0?Fh(i,f,g,n+1,v,o).val:ac(i,f,o,v,[]));m>r.val&&(r={val:m,first:h.verts[0]})}return r}function Ox(i,e,t){for(let n=0;n<i.V;n++)if(e.vo[n]===-1)return n;for(let n=0;n<i.V;n++){const s=e.vo[n];if(s!==t&&!Hc(i,e,n,s))return n}return-1}function Fx(i){const e=zn(i),t=Number.isInteger(e)&&e>=0;if(e&&!t)return e;const n=Px(i.connectivity);if(!n)return t?e:-1;const s=i.playerId,o=Array.isArray(i.players)?i.players:[],r=Array.isArray(i.scores)?i.scores:[];let a=Math.max(o.length,r.length,s+1,2);for(const S of i.vertexOwners.values())S+1>a&&(a=S+1);for(const S of i.faceOwners.values())S+1>a&&(a=S+1);const c={vo:new Int8Array(n.V).fill(-1),fo:new Int8Array(n.F).fill(-1),box:new Uint8Array(n.F),sc:new Int16Array(a)};for(const[S,b]of i.vertexOwners)c.vo[S]=b;for(const[S,b]of i.faceOwners)c.fo[S]=b;for(let S=0;S<r.length;S++)c.sc[S]=r[S]||0;const l=i.mysteryBoxData;for(let S=0;S<n.F;S++)n.pent[S]&&(c.box[S]=l?l.has(S)&&l.get(S)!==!1?1:0:1);const u=Ox(n,c,s);if(u===-1)return t?e:-1;const h=[],f=new Array(a).fill(nf),d=Math.max(o.length,r.length,2);for(let S=0;S<a;S++){if(S===s||S>=d)continue;h.push(S);const b=o.find(E=>E&&E.id===S),T=b&&b.nextTurnPenalty?b.nextTurnPenalty:0;f[S]=Math.max(1,nf-T)}const v=n.V<=100,g=n.V<=200,m={me:s,opps:h,budget:f,winT:Math.floor((n.F-n.fallout.size)/d)+1,rng:typeof i.rng=="function"?i.rng:Math.random,widths:v?[10,5,3,1]:g?[8,4,2,1]:[5,2,1],plansPerDepth:v?[6,3,2]:g?[5,3,2]:[4,2],NT:v?20:g?16:10,KD:v?8:g?7:5,KS:v?4:3,guard:new Map,nodes:0,nodeCap:v?5e3:g?4e3:2500},p=Math.max(1,i.movesRemaining|0),y=Lx(n,c,m);if(t&&m.guard.size===0)return e;const x=Fh(n,c,p,0,y,m).first;if(Number.isInteger(x)&&x>=0&&x<n.V){const S=c.vo[x];if(S===-1||S!==s&&!Hc(n,c,x,S))return x}return u}const Bx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Fx},Symbol.toStringTag,{value:"Module"})),Ua=new WeakMap,rf=new WeakMap;function kx(i){if(!i||!i.faces||!i.vertices)return null;if(Ua.has(i))return Ua.get(i);const e=i.faces,t=e.length,n=i.vertices.length,s=new Array(t),o=new Uint8Array(t),r=Array.from({length:n},()=>[]),a=Array.from({length:n},()=>new Set),c=new Map;for(let d=0;d<t;d++){const v=e[d].indices,g=v.length;s[d]=Int32Array.from(v),o[d]=e[d].type==="pentagon"||g===5?1:0;for(let m=0;m<g;m++){const p=v[m],y=v[(m+1)%g];r[p].push(d),a[p].add(y),a[y].add(p);const _=p<y?p:y,x=p<y?y:p,S=_*1e4+x;let b=c.get(S);b?b[1]=d:(b=[d,-1,_,x],c.set(S,b))}}const l=r.map(d=>Int32Array.from(d)),u=a.map(d=>Int32Array.from(d)),h=Array.from({length:t},()=>[]);for(const[d,v,g,m]of c.values())v!==-1&&(h[d].push({neighbor:v,v1:g,v2:m}),h[v].push({neighbor:d,v1:g,v2:m}));const f={faceCount:t,fallout:new Set(i.fallout),vertexCount:n,faceVertices:s,faceIsPentagon:o,vertexToFaces:l,vertexNeighbors:u,faceNeighbors:h};return Ua.set(i,f),f}function zx(i){let e=rf.get(i);return e||(e={visited:new Uint8Array(i.faceCount),queue:new Int32Array(i.faceCount),compStarts:new Int32Array(i.faceCount),compSizes:new Int32Array(i.faceCount),compOrder:new Int32Array(i.faceCount),compFacesBuf:new Int32Array(i.faceCount),remBuf:new Int32Array(i.vertexCount),affBuf:new Uint8Array(i.faceCount)},rf.set(i,e)),e}function Cs(i,e,t,n){const s=i.vertexToFaces[e];for(let o=0;o<s.length;o++)if(n[s[o]]===t)return!0;return!1}function mt(i,e,t,n){const s=i.vertexNeighbors[e];let o=0;for(let r=0;r<s.length;r++)n[s[r]]===t&&o++;return o}function cc(i,e,t,n){let s=0,o=0;const r=i.faceNeighbors[e];for(let a=0;a<r.length;a++){const c=n[r[a].neighbor];c===t?s++:c!==-1&&o++}return{ownAdj:s,oppAdj:o}}function Bs(i,e,t,n,s,o){if(!e||e.captured===0)return-9999;if(e.won)return 1e5;let r=e.captured*115+e.stolen*135;for(let a=0;a<e.openedPentagons.length;a++){const c=e.openedPentagons[a],{ownAdj:l,oppAdj:u}=cc(i,c,t,n),h=In(50,110,65),f=(1+l*1.15-u*.7)*110,d=xt.BOMB*Math.max(0,f);r+=h-d,l>=2&&u===0&&(r-=l*85,(s[t]||0)>=o-5&&(r-=80))}return r}function _n(i,e,t,n,s,o,r,a,c){const l=e.slice(),u=t.slice(),h=n.slice(),f=s.slice();let d=0,v=0;const g=[],m=[];let p=!1;const{faceCount:y,faceNeighbors:_,faceVertices:x,faceIsPentagon:S}=i,{visited:b,queue:T,compStarts:E,compSizes:M,compOrder:w,compFacesBuf:A}=c,C=y/2;for(let L=0;L<r.length;L++){const R=r[L];if(l[R]=o,mt(i,R,o,l)<2)continue;b.fill(0);let D=0,U=0;for(let k=0;k<y;k++){if(b[k])continue;let V=0,F=0;for(T[F++]=k,b[k]=1;V<F;){const z=T[V++],X=_[z];for(let W=0;W<X.length;W++){const O=X[W];b[O.neighbor]||l[O.v1]===o&&l[O.v2]===o||(b[O.neighbor]=1,T[F++]=O.neighbor)}}if(F<C){const z=U;let X=0;for(let W=0;W<F;W++){const O=T[W];u[O]!==o&&(A[U++]=O,X++)}X>0&&(E[D]=z,M[D]=X,w[D]=D,D++)}}for(let k=1;k<D;k++){const V=w[k],F=M[V];let z=k-1;for(;z>=0&&M[w[z]]>F;)w[z+1]=w[z],z--;w[z+1]=V}for(let k=0;k<D;k++){const V=w[k],F=E[V],z=M[V];for(let X=0;X<z;X++){const W=A[F+X],O=u[W];if(O===o||i.fallout.has(W))continue;O!==-1&&(f[O]--,v++),f[o]++,d++,u[W]=o,m.push(W);const K=x[W];for(let ie=0;ie<K.length;ie++)l[K[ie]]=o;S[W]&&h[W]&&(h[W]=0,g.push(W))}if(f[o]>=a){p=!0;break}}if(p)break}return{captured:d,stolen:v,openedPentagons:g,capturedList:m,won:p,vo:l,fo:u}}function af(i,e,t,n,s,o,r,a,c,l=140){const u=i.vertexCount,h=[],f=[];for(let g=0;g<u;g++){if(e[g]!==-1||a&&a.has(g))continue;const m=mt(i,g,o,e);m>=2?h.push(g):m===1&&f.push(g)}let d=null,v=0;for(let g=0;g<h.length&&v<l;g++)for(let m=g+1;m<h.length&&v<l;m++){v++;const p=h[g],y=h[m],_=_n(i,e,t,n,s,o,[p,y],r,c);if(_.captured>=2||_.stolen>=1||_.won){const x=Bs(i,_,o,t,s,r);(!d||x>d.ev)&&(d={v1:p,v2:y,res:_,ev:x})}}for(let g=0;g<f.length&&v<l;g++){const m=f[g],p=i.vertexNeighbors[m];for(let y=0;y<p.length&&v<l;y++){const _=p[y];if(_<=m||e[_]!==-1||a&&a.has(_)||mt(i,_,o,e)<1)continue;v++;const x=_n(i,e,t,n,s,o,[m,_],r,c);if(x.captured>=2||x.stolen>=1||x.won){const S=Bs(i,x,o,t,s,r);(!d||S>d.ev)&&(d={v1:m,v2:_,res:x,ev:S})}}}return d}function Vx(i,e,t,n,s,o,r,a,c,l=90){const u=i.vertexCount,h=[];for(let g=0;g<u;g++)e[g]===-1&&(a&&a.has(g)||mt(i,g,o,e)>=1&&h.push(g));let f=null,d=0;const v=new Set;for(let g=0;g<h.length&&d<l;g++){const m=h[g],p=i.vertexNeighbors[m];for(let y=0;y<p.length&&d<l;y++){const _=p[y];if(e[_]!==-1||a&&a.has(_))continue;const x=i.vertexNeighbors[_];for(let S=0;S<x.length&&d<l;S++){const b=x[S];if(b===m||e[b]!==-1||a&&a.has(b)||mt(i,b,o,e)<1)continue;let T=m,E=_,M=b;if(T>E){const C=T;T=E,E=C}if(E>M){const C=E;E=M,M=C}if(T>E){const C=T;T=E,E=C}const w=(T*1e3+E)*1e3+M;if(v.has(w))continue;v.add(w),d++;const A=_n(i,e,t,n,s,o,[m,_,b],r,c);if(A.won||A.captured>=4||A.captured>=3&&A.stolen>=1){const C=Bs(i,A,o,t,s,r);(!f||C>f.ev)&&(f={v1:m,v2:_,v3:b,res:A,ev:C})}}}}return f}function Gx(i,e,t,n,s,o,r,a,c,l,u){const h=new Set;for(let v=0;v<c.length;v++){const g=i.faceVertices[c[v]];for(let m=0;m<g.length;m++){const p=g[m];e[p]===o&&!Cs(i,p,o,t)&&h.add(p)}}for(let v=0;v<r.length;v++){const g=i.vertexNeighbors[r[v]];for(let m=0;m<g.length;m++){const p=g[m];e[p]===o&&!Cs(i,p,o,t)&&h.add(p)}}let f=-1,d=0;for(const v of h){const g=e.slice();g[v]=-1;const m=_n(i,g,t,n,s,o,r,l,u),p=a-m.captured;p>d&&(d=p,f=v)}return f}function Na(i,e,t,n,s,o,r,a,c,l){if(e[r]=o,mt(i,r,o,e)<2)return{bonus:0,won:!1};const{faceCount:u,faceNeighbors:h,faceVertices:f,faceIsPentagon:d,vertexToFaces:v}=i,{visited:g,queue:m,compStarts:p,compSizes:y,compOrder:_,compFacesBuf:x,affBuf:S}=c;g.fill(0);const b=u/2;let T=0,E=0;for(let w=0;w<u;w++){if(g[w])continue;let A=0,C=0;for(m[C++]=w,g[w]=1;A<C;){const L=m[A++],R=h[L];for(let D=0;D<R.length;D++){const U=R[D];g[U.neighbor]||e[U.v1]===o&&e[U.v2]===o||(g[U.neighbor]=1,m[C++]=U.neighbor)}}if(C<b){const L=E;let R=0;for(let D=0;D<C;D++){const U=m[D];t[U]!==o&&(x[E++]=U,R++)}R>0&&(p[T]=L,y[T]=R,_[T]=T,T++)}}for(let w=1;w<T;w++){const A=_[w],C=y[A];let L=w-1;for(;L>=0&&y[_[L]]>C;)_[L+1]=_[L],L--;_[L+1]=A}let M=0;for(let w=0;w<T;w++){const A=_[w],C=p[A],L=y[A];for(let R=0;R<L;R++){const D=x[C+R],U=t[D];if(U===o||i.fallout.has(D))continue;U!==-1&&s[U]--,s[o]++,t[D]=o;const k=f[D];for(let V=0;V<k.length;V++)e[k[V]]=o;if(d[D]&&n[D]){n[D]=0;const V=Ic({rng:l});if(M+=V.moveDelta,V.type==="BOMB"){S.fill(0),S[D]=1;for(let F=0;F<k.length;F++){const z=k[F];if(e[z]!==-1){e[z]=-1;const X=v[z];for(let W=0;W<X.length;W++)S[X[W]]=1}}for(let F=0;F<u;F++)S[F]&&t[F]!==-1&&(s[t[F]]--,t[F]=-1)}}}if(s[o]>=a)return{bonus:M,won:!0}}return{bonus:M,won:!1}}function Hx(i,e,t,n,s,o,r,a,c,l,u){if(r>=2){let d=-1,v=-1/0;for(let g=0;g<c.length;g++){const m=c[g];if(mt(i,m,o,e)<2)continue;const p=_n(i,e,t,n,s,o,[m],a,l);if(p.captured>0){const y=Bs(i,p,o,t,s,a);y>v&&(v=y,d=m)}}if(d!==-1)return d}let h=c[0],f=-1/0;for(let d=0;d<c.length;d++){const v=c[d],g=e[v],m=mt(i,v,o,e),p=mt(i,v,g,e);let y=m*10+u()*14;r===1?y-=p>=2?45:p*8:y+=p*5;const _=i.vertexToFaces[v];for(let x=0;x<_.length;x++){const S=_[x];if(t[S]!==-1)continue;const b=i.faceVertices[S];let T=0,E=0;for(let M=0;M<b.length;M++)e[b[M]]===o?T++:e[b[M]]===g&&E++;T===b.length-1&&(y+=r>=2?85:-25),E===b.length-1&&(y+=35)}y>f&&(f=y,h=v)}return h}function Wx(i){const e=zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o=null,playerId:r,movesRemaining:a=1,players:c=[],scores:l=[],rng:u=null}=i||{},h=kx(t);if(!h)return-1;const f=typeof u=="function"?u:Math.random,d=zx(h),v=h.vertexCount,g=h.faceCount,m=Math.max(2,c.length||l.length||2),p=Math.floor((g-h.fallout.size)/m)+1,y=Math.max(1,a|0),_=new Int8Array(v).fill(-1);if(n)for(const[j,he]of n)j>=0&&j<v&&(_[j]=he);const x=new Int8Array(g).fill(-1);if(s)for(const[j,he]of s)j>=0&&j<g&&(x[j]=he);const S=new Uint8Array(g);for(let j=0;j<g;j++)h.faceIsPentagon[j]&&(o?S[j]=o.has(j)&&o.get(j)!==!1?1:0:S[j]=1);const b=new Int16Array(m);for(let j=0;j<m;j++)b[j]=l[j]||0;const T=[],E=[];let M=0,w=b[r];for(let j=0;j<v;j++){const he=_[j];he===-1?T.push(j):he===r?M++:Cs(h,j,he,x)||E.push(j)}if(T.length===0&&E.length===0)return-1;if(T.length===0)return Hx(h,_,x,S,b,r,y,p,E,d,f);if(T.length===1&&E.length===0)return T[0];const A=(v-T.length)/v;let C=-1,L=-1/0,R=null;const D=new Set;for(let j=0;j<T.length;j++){const he=T[j];if(mt(h,he,r,_)<2)continue;const ge=_n(h,_,x,S,b,r,[he],p,d);if(ge.captured===0)continue;if(ge.won)return he;const te=Bs(h,ge,r,x,b,p);te<25&&ge.openedPentagons.length>0&&ge.stolen===0&&D.add(he),te>L&&(L=te,C=he,R=ge)}let U=-1,k=-1,V=0,F=-1,z=0;const X=new Set;for(let j=0;j<m;j++){if(j===r)continue;const he=[];for(let te=0;te<T.length;te++){const Te=T[te];if(mt(h,Te,j,_)>=2){he.push(Te);const Pe=_n(h,_,x,S,b,j,[Te],p,d);if(Pe.captured===0)continue;X.add(Te),Pe.won&&(U=Te);let Me=0;for(let Ce=0;Ce<Pe.openedPentagons.length;Ce++)cc(h,Pe.openedPentagons[Ce],j,x).ownAdj<=1&&Me++;if(Pe.captured>=2||Pe.stolen>=1||Me>=1){const Ce=Pe.captured*185+Pe.stolen*270+Me*165;Ce>z&&(z=Ce,F=Te)}}}for(let te=0;te<v;te++){if(_[te]!==r||Cs(h,te,r,x))continue;const Te=mt(h,te,j,_);if(Te<1)continue;let Pe=!1;if(Te>=2){const Me=_n(h,_,x,S,b,j,[te],p,d);if(Me.won||Me.captured>=3||Me.stolen>=1){Pe=!0;const Ce=Gx(h,_,x,S,b,j,[te],Me.captured,Me.capturedList,p,d);if(Ce!==-1){const we=(Me.won?6e4:0)+Me.captured*200+Me.stolen*280;we>V&&(V=we,k=Ce)}}}if(!Pe){const Me=new Set(he),Ce=h.vertexNeighbors[te];for(let we=0;we<Ce.length;we++){const Ee=Ce[we];_[Ee]===-1&&mt(h,Ee,j,_)>=1&&Me.add(Ee)}for(const we of Me){const Ee=_n(h,_,x,S,b,j,[te,we],p,d);if(Ee.won||Ee.captured>=4){const Ie=_n(h,_,x,S,b,j,[we],p,d).captured;if(!Ee.won&&Ee.captured<Ie+3)continue;const ke=(Ee.won?5e4:0)+Ee.captured*180+Ee.stolen*240;X.add(we),ke>z&&(z=ke,F=we)}}}}const ge=af(h,_,x,S,b,j,p,null,d,110);if(ge&&(ge.res.won||ge.res.captured>=3||ge.res.stolen>=1)){const te=(ge.res.won?42e3:0)+ge.res.captured*175+ge.res.stolen*255;X.add(ge.v1),X.add(ge.v2);const Te=mt(h,ge.v1,r,_)*2+mt(h,ge.v1,j,_),Pe=mt(h,ge.v2,r,_)*2+mt(h,ge.v2,j,_),Me=Te>=Pe?ge.v1:ge.v2;te>z&&(z=te,F=Me)}}if(U!==-1)return U;if(y>=2)for(let j=0;j<E.length;j++){const he=E[j];if(mt(h,he,r,_)<2)continue;if(_n(h,_,x,S,b,r,[he],p,d).won)return he}const W=y>=2?af(h,_,x,S,b,r,p,D,d,130):null;if(W&&W.res.won){const j=mt(h,W.v1,r,_),he=mt(h,W.v2,r,_);return j>=he?W.v1:W.v2}const O=y>=3?Vx(h,_,x,S,b,r,p,D,d,90):null;if(O&&O.res.won)return O.v1;if(k!==-1&&(V>=6e4||!R||L<V*.92))return k;if(C!==-1&&R&&(R.captured>=2||R.stolen>=1)&&L>=120)return F!==-1&&y===1&&z>L*1.35&&!D.has(F)?F:C;if(W&&(W.res.captured>=3||W.res.stolen>=1)&&W.ev>=360&&(!R||W.ev>L*1.75)){const j=mt(h,W.v1,r,_),he=mt(h,W.v2,r,_);return j>=he?W.v1:W.v2}if(O&&O.ev>=480&&(!R||O.ev>L*2.3))return O.v1;const K=m<=2?A>=.84||w===0:A>=.84;if(y>=2){let j=-1,he=0;for(let ge=0;ge<E.length;ge++){const te=E[ge];if(mt(h,te,r,_)<2)continue;const Te=_n(h,_,x,S,b,r,[te],p,d);if(Te.captured===0||!(Te.captured>=2||Te.stolen>=1)&&!K)continue;const Me=Bs(h,Te,r,x,b,p);Me>=105&&Me>he&&(he=Me,j=te)}if(j!==-1&&(!R||he>L*1.15))return j}if(F!==-1&&z>=330&&!D.has(F)&&(!R||L<z*.85))return F;if(C!==-1&&L>=95)return C;if(w===0&&M<5&&A<.38){let j=-1,he=-1/0;for(let ge=0;ge<g;ge++){if(x[ge]!==-1)continue;const te=h.faceVertices[ge];let Te=0,Pe=0;const Me=[];for(let Ee=0;Ee<te.length;Ee++){const Ie=_[te[Ee]];Ie===-1?D.has(te[Ee])||Me.push(te[Ee]):Ie===r?Te++:Pe++}if(Pe>0||Me.length===0)continue;const we=(h.faceIsPentagon[ge]&&S[ge]?62:20)+Te*48-Me.length*10;for(let Ee=0;Ee<Me.length;Ee++){const Ie=Me[Ee],ke=mt(h,Ie,r,_);let Le=0;const ve=h.vertexNeighbors[Ie];for(let _e=0;_e<ve.length;_e++)_[ve[_e]]!==-1&&_[ve[_e]]!==r&&Le++;const G=we+ke*26-Le*15+f()*.5;G>he&&(he=G,j=Ie)}}if(j!==-1)return j}const ie=[];for(let j=0;j<T.length;j++)D.has(T[j])||ie.push(T[j]);if(ie.length===0)return C!==-1?C:T[0];if(ie.length===1)return ie[0];const fe=v<=100?14:v<=220?12:v<=360?10:8,H=[];for(let j=0;j<ie.length;j++){const he=ie[j];let ge=0,te=0,Te=0;const Pe=h.vertexNeighbors[he];for(let Ee=0;Ee<Pe.length;Ee++){const Ie=Pe[Ee],ke=_[Ie];ke===r?(ge++,Cs(h,Ie,r,x)&&te++):ke!==-1&&Te++}let Me=ge*20+te*10+Te*18+(ge>=2?30:0)+(Te>=2?26:0);X.has(he)&&(Me+=38);const Ce=h.vertexToFaces[he];let we=0;for(let Ee=0;Ee<Ce.length;Ee++){const Ie=Ce[Ee];if(x[Ie]!==-1)continue;const ke=h.faceVertices[Ie];let Le=0,ve=0;for(let G=0;G<ke.length;G++){const _e=_[ke[G]];_e===r?Le++:_e!==-1&&ve++}if(Le>0&&ve===0&&we++,Le>=ke.length-2&&ve===0?Me+=48:Le>0&&ve===0?Me+=24+Le*8:ve>=ke.length-1&&Le===0?Me+=34:ve>=ke.length-2&&Le===0?Me+=16:Le===0&&ve===0&&(Me+=12),h.faceIsPentagon[Ie]&&S[Ie]){const{ownAdj:G,oppAdj:_e}=cc(h,Ie,r,x);G===0&&ve===0?Me+=20:G>=2&&_e===0&&(Me-=48)}}we>=2&&(Me+=18),Me+=f()*1.2,H.push({v:he,prior:Me})}H.sort((j,he)=>he.prior-j.prior);const Z=Math.min(fe,H.length),se=new Int32Array(Z),ue=new Float64Array(Z);let be=1/0,Y=-1/0;for(let j=0;j<Z;j++)se[j]=H[j].v,ue[j]=H[j].prior,ue[j]<be&&(be=ue[j]),ue[j]>Y&&(Y=ue[j]);const Re=new Float64Array(Z),de=Math.max(25,Y-be);let J=0;for(let j=0;j<Z;j++){const he=Math.exp((ue[j]-Y)/de*2.2);Re[j]=he,J+=he}for(let j=0;j<Z;j++)Re[j]/=J;const re=v<=100?1800:v<=220?960:v<=360?420:180,xe=Math.min(14,Math.max(6,Math.floor(re/(Z*4)))),pe=Math.min(v,115),I=Math.max(3,y),P=new Float64Array(Z),q=new Int32Array(Z),ee=d.remBuf,Q=1.65;let oe=0;for(let j=0;j<re;j++){let he=0;if(j<Z*xe)he=j%Z;else{const Ee=Math.sqrt(oe);let Ie=-1/0;for(let ke=0;ke<Z;ke++){const Le=q[ke],ve=Le>0?P[ke]/Le:0,G=Q*Re[ke]*Ee/(1+Le),_e=ve+G;_e>Ie&&(Ie=_e,he=ke)}}const ge=se[he],te=_.slice(),Te=x.slice(),Pe=S.slice(),Me=b.slice(),Ce=Na(h,te,Te,Pe,Me,r,ge,p,d,f);let we=0;if(Ce.won)we=1.15;else{let Ee=0;for(let _e=0;_e<v;_e++)te[_e]===-1&&(ee[Ee++]=_e);for(let _e=Ee-1;_e>0;_e--){const Se=Math.floor(f()*(_e+1)),Be=ee[_e];ee[_e]=ee[Se],ee[Se]=Be}let Ie=r,ke=Math.max(0,y-1+Ce.bonus),Le=0,ve=-1,G=ge;for(let _e=0;_e<pe&&Le<Ee;_e++){for(ke<=0&&(Ie=(Ie+1)%m,ke=I);Le<Ee&&te[ee[Le]]!==-1;)Le++;if(Le>=Ee)break;let Se=-1;if(G!==-1&&f()<.78){const Ue=h.vertexNeighbors[G];for(let Ye=0;Ye<Ue.length;Ye++){const Je=Ue[Ye];if(te[Je]===-1&&mt(h,Je,Ie,te)>=2){Se=Je;break}}}if(Se===-1){let Ue=Le,Ye=-1;const Je=Math.min(Ee,Le+5);for(let ft=Le;ft<Je;ft++){const gt=ee[ft];if(te[gt]!==-1)continue;const Qe=h.vertexNeighbors[gt];let At=0,sn=0;for(let Ws=0;Ws<Qe.length;Ws++){const wi=te[Qe[Ws]];wi===Ie?At++:wi!==-1&&sn++}const os=At>=2?3:sn>=2?2:At===1?1:0;if(os>Ye&&(Ye=os,Ue=ft,os===3))break}Se=ee[Ue],ee[Ue]=ee[Le],ee[Le]=Se,Le++}const Be=Na(h,te,Te,Pe,Me,Ie,Se,p,d,f);if(G=Se,ke=Math.max(0,ke-1+Be.bonus),Be.won){ve=Ie;break}}if(ve===-1)for(let _e=0;_e<14;_e++){let Se=!1;for(let Be=0;Be<m&&!Se;Be++){const Ue=(Ie+Be)%m;for(let Ye=0;Ye<g;Ye++){if(Te[Ye]!==-1)continue;const Je=h.faceVertices[Ye];let ft=0,gt=-1;for(let Qe=0;Qe<Je.length;Qe++)te[Je[Qe]]===Ue?ft++:gt=Je[Qe];if(ft===Je.length-1&&gt!==-1){const Qe=te[gt];if(Qe!==-1&&Cs(h,gt,Qe,Te))continue;Na(h,te,Te,Pe,Me,Ue,gt,p,d,f).won&&(ve=Ue),Ie=(Ue+1)%m,Se=!0;break}}}if(!Se||ve!==-1)break}if(ve===r)we=1;else if(ve!==-1)we=-1;else{let _e=0;for(let Ue=0;Ue<m;Ue++)Ue!==r&&Me[Ue]>_e&&(_e=Me[Ue]);const Se=Me[r]-_e;we=Math.max(-1,Math.min(1,Se/Math.max(6,p*.45)))*.7+(Se>0?.3:Se<0?-.3:0)}}P[he]+=we,q[he]++,oe++}let ye=0,me=-1/0;for(let j=0;j<Z;j++){const he=q[j]>0?P[j]/q[j]:-2,ge=q[j]/oe*.08,te=Re[j]*.04,Te=he+ge+te;Te>me&&(me=Te,ye=j)}return se[ye]}const Xx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Wx},Symbol.toStringTag,{value:"Module"})),nt=-1,Ss=1e5,qx=[54,46,31,19,10,4.6,1.8,.6,.2];function oi(i,e,t){return i>0&&e===0&&qx[t]||0}function jx(i,e){return e.value-i.value||i.vertex-e.vertex}function Yx(i,e){const{connectivity:t,faceOwners:n,vertexOwners:s,fallout:o,silos:r,scores:a,players:c,mysteryBoxData:l,movesRemaining:u,playerId:h}=i,f=st(t),d=e.type==="nuke",v=Math.floor((f.faceCount-o.size-1)/c.length)+1;if(d&&a[h]>=v)return e;const g=d?null:bi(i,h),m=d?f.faceVertices.keys():g.keys();let p=e,y=-1/0;for(const _ of new Set([e.target,...m])){const x=d?n.get(_):s.get(_);if(x===h||d&&(o.has(_)||a.some((C,L)=>L!==h&&C-+(L===x)>=v)))continue;const S=d?f.faceVertices[_].filter(C=>s.has(C)):Fc(i,g,_),b=new Set(S),T=d&&x!==void 0?3+a[x]/f.faceCount+(r.has(_)?5:0):0,E=S.reduce((C,L)=>C+(s.get(L)===h?-1.6:1),T);let M=0;const w=new Set(S.filter(C=>s.get(C)!==h).flatMap(C=>f.vertexToFaces[C]));for(const C of w){const L=n.get(C);if(o.has(C)||L===h||d&&C===_)continue;let R=0,D=!1;for(const V of f.faceVertices[C])b.has(V)||!s.has(V)?R++:s.get(V)!==h&&(D=!0);if(D||R>u)continue;const U=(l==null?void 0:l.has(C))&&l.get(C)!==!1,k=4-.75*(R-1)+(L!==void 0?2:0)+(r.has(C)?3:0);M=Math.max(M,k*(U?1-xt.BOMB:1))}const A=E+M;A>y&&(y=A,p={...e,target:_})}return p}class $x{constructor(e,t){var a,c,l;this.graph=e,this.me=t.playerId;const n=e.faceCount<=42;this.landValue=n?190:100,this.lockValue=n?9:7,this.rivalWeight=n?.78:.73,this.boxReward=n?In(25,65,35):In(15,35,20),this.firstLandValue=n?20:0,this.threatWeight=n?.8:1,this.captureTempo=n?8:0,this.players=((a=t.players)==null?void 0:a.length)||((c=t.scores)==null?void 0:c.length)||2,this.threshold=Math.floor((e.faceCount-e.fallout.size)/this.players)+1;const s=3;if(this.replyMoves=Array.from({length:this.players},(u,h)=>{var f,d;return Math.min(3,Math.max(1,s-(((d=(f=t.players)==null?void 0:f[h])==null?void 0:d.nextTurnPenalty)||0)))}),this.boxes=Uint8Array.from(e.faceIsPentagon,(u,h)=>u&&(!t.mysteryBoxData||t.mysteryBoxData.has(h)&&t.mysteryBoxData.get(h)!==!1)),(l=t.scores)!=null&&l.length&&t.scores.every(u=>u===0)&&t.turnsSinceCapture>=6){const u=h=>t.vertexOwners.has(h)&&t.vertexOwners.get(h)!==this.me;this.openingWeights=e.faceVertices.map((h,f)=>e.fallout.has(f)?0:h.some(u)?.25:h.some(d=>e.vertexNeighbors[d].some(u))?.75:2.5)}this.visited=new Uint16Array(e.faceCount),this.queue=new Int32Array(e.faceCount),this.visit=0,this.blastFaces=e.faceVertices.map((u,h)=>this.boxes[h]?[...new Set(u.flatMap(f=>e.vertexToFaces[f]))]:[]);const o=Math.min(1,Math.max(.08,(t.budgetMs??100)/100)),r=Math.min(1,180/e.vertexCount)*Math.sqrt(o);this.width=Math.max(3,Math.round(19*r)),this.branch=Math.max(3,Math.round(14*r)),this.replies=Math.max(3,Math.round(13*r)),this.tacticalChecks=Math.max(12,Math.round(110*r)),this.noise=Float64Array.from({length:e.vertexCount},()=>{var u;return(((u=t.rng)==null?void 0:u.call(t))??0)*.06}),this.hints=new Float64Array(e.vertexCount)}captures(e,t){const{faceCount:n,faceNeighbors:s}=this.graph,{vertices:o,faces:r}=e,{queue:a,visited:c}=this;this.visit===65535&&(c.fill(0),this.visit=0);const l=++this.visit,u=[];for(let h=0;h<n;h++){if(c[h]===l)continue;a[0]=h,c[h]=l;let f=1;for(let v=0;v<f;v++)for(const g of s[a[v]])c[g.neighbor]===l||o[g.v1]===t&&o[g.v2]===t||(c[g.neighbor]=l,a[f++]=g.neighbor);if(2*f>=n)continue;const d=[];for(let v=0;v<f;v++)!this.graph.fallout.has(a[v])&&r[a[v]]!==t&&d.push(a[v]);d.length&&u.push({size:f,tiles:d})}return u.sort((h,f)=>h.size-f.size)}captureOutcome(e,t,n){let s=0,o=0,r=0,a=0,c=0,l=!1;const u=[];for(const d of n){for(const v of d.tiles){const g=e.faces[v];if(s++,u.push(v),g!==nt&&o++,g!==nt||!this.boxes[v])continue;c++;let m=1,p=0;for(const y of this.blastFaces[v])e.faces[y]===t||y!==v&&u.includes(y)?m++:e.faces[y]!==nt&&p++;r+=this.boxReward+xt.BOMB*(75*p-125*m),a+=m}if(e.scores[t]+s>=this.threshold){l=!0;break}}const h=l&&e.scores[t]+s-a>=this.threshold,f=this.landValue*s+82*o+r;return{tiles:u,value:f,reward:r,winning:l,certain:h,risk:a,boxesOpened:c}}protection(e){const t=new Uint8Array(this.graph.vertexCount);for(let n=0;n<e.faces.length;n++){const s=e.faces[n];if(s!==nt)for(const o of this.graph.faceVertices[n])e.vertices[o]===s&&(t[o]=1)}return t}profile(e,t,n){var T;const{vertexCount:s,faceCount:o,faceVertices:r,vertexNeighbors:a}=this.graph,{vertices:c,faces:l,scores:u}=e,h=this.protection(e),f=new Float64Array(s),d=Float64Array.from(u,E=>E*this.landValue+(E>0?this.firstLandValue:0)),v=new Int8Array(this.players),g=new Int8Array(this.players),m=this.players===2?this.rivalWeight+.12:this.rivalWeight,p=n>1;let y=0,_=0;for(let E=0;E<s;E++){const M=c[E];if(M===nt)y++;else{d[M]+=13+(h[E]?this.lockValue:0);for(const A of a[E])A<E&&c[A]===M&&(d[M]+=3);_=Math.imul(_^E*17+M+1,73244475)}let w=0;for(const A of a[E])c[A]===t&&(w+=h[A]?1.3:1);f[E]=M===nt?13+3*w:9.36*m+(p?1.8*w-2:-6)}for(let E=0;E<o;E++){const M=l[E];if(M!==nt){_=Math.imul(_^E*17+M+1,295559667);continue}const w=r[E];v.fill(0),g.fill(0);let A=0,C=0;for(const W of w){const O=c[W];O!==nt&&(v[O]++,g[O]+=h[W],A++,C+=h[W])}const L=w.length+A,R=this.boxes[E]?1.2-.045*C:1,D=((T=this.openingWeights)==null?void 0:T[E])??1,U=v[t],k=oi(U,C-g[t],L-2*U);d[t]+=R*D*k;let V=D*(oi(U+1,C-g[t],L-2*U-1)-k),F=0;for(let W=0;W<this.players;W++){if(W===t||v[W]===0)continue;const O=v[W],K=C-g[W],ie=L-2*O,fe=oi(O,K,ie);if(d[W]+=R*fe,V+=m*(fe-oi(O,K,ie+1)),O>g[W]){const H=fe-oi(O-1,K,ie+1);for(const Z of w)c[Z]===W&&(f[Z]+=R*m*H)}F-=m*(oi(O,K,ie-1)-fe)}const z=oi(U,C-g[t],L-2*U-1),X=oi(U+1,C-g[t],L-2*U-2);for(const W of w)c[W]===nt?f[W]+=R*V:c[W]!==t&&(f[W]+=R*(D*(z-k)+(p?.55*D*(X-z):.12*F)))}let x=0,S=0;for(let E=0;E<this.players;E++)E!==t&&(x=Math.max(x,d[E]),S+=d[E]);const b=d[t]-(this.rivalWeight-.11)*x-.11*S/(this.players-1);return{protectedPucks:h,priority:f,value:b,empty:y,signature:_}}degree(e,t,n){let s=0;for(const o of this.graph.vertexNeighbors[n])e[o]===t&&s++;return s}advance(e,t,n){const s=e.vertices.slice(),o=e.faces.slice(),r=e.scores.slice(),a=s[t];s[t]=a===nt?this.me:nt;const c=a===nt?e.steals:[...e.steals,{vertex:t,victim:a}];if(n)for(const f of n.tiles){const d=o[f];d!==nt&&r[d]--,r[this.me]++,o[f]=this.me;for(const v of this.graph.faceVertices[f])s[v]=this.me}const l=e.risk+((n==null?void 0:n.risk)||0),u=e.boxesOpened===0&&r[this.me]-l>=this.threshold,h=n!=null&&n.winning?u?1:(1-xt.BOMB)**Math.max(1,e.boxesOpened+n.boxesOpened):0;return{vertices:s,faces:o,scores:r,won:h,risk:l,steals:c,boxesOpened:e.boxesOpened+((n==null?void 0:n.boxesOpened)||0),boxValue:e.boxValue+((n==null?void 0:n.reward)||0),first:e.first===nt?t:e.first,tempo:e.tempo+(n?.015*n.value+this.captureTempo:0)}}refillDiscount(e){if(e.steals.length===0||e.scores[this.me]===0)return 0;let t;const n=new Uint8Array(this.players);for(const{vertex:o,victim:r}of e.steals)e.vertices[o]!==nt||e.scores[r]===0||n[r]>=this.replyMoves[r]||(t??(t=e.vertices.slice()),t[o]=r,n[r]++);if(!t)return 0;const s=this.profile({...e,vertices:t},this.me,0).value;return .72*Math.max(0,e.profile.value-s)}tactics(e,t,n,s,o,r){const{vertexNeighbors:a,vertexCount:c}=this.graph,{vertices:l}=e,u=new Int32Array(c).fill(nt),h=new Uint8Array(c),f=new Array(c),d=[],v=[],g=new Set;let m=0;for(let _=0;_<c;_++){if(l[_]!==t||u[_]!==nt)continue;const x=[_];u[_]=_;for(let S=0;S<x.length;S++)for(const b of a[x[S]])l[b]===t&&u[b]===nt&&(u[b]=_,x.push(b))}for(let _=0;_<c;_++)l[_]===t||s[_]||(h[_]=l[_]===nt?1:2,!(h[_]>n)&&(f[_]=a[_].map(x=>u[x]).filter(x=>x!==nt),f[_].length&&d.push(_)));const p=(_,x)=>{if(m>=o)return;const S=_.slice().sort((w,A)=>w-A).join(",");if(g.has(S))return;g.add(S),m++;const b=_.map(w=>l[w]);for(const w of _)l[w]=t;const T=this.captures(e,t);for(let w=0;w<_.length;w++)l[_[w]]=b[w];if(!T.length)return;const E=this.captureOutcome(e,t,T),M=E.value-15*(x-1)+(E.winning?E.certain?Ss:Ss*(1-xt.BOMB):0);v.push({holes:_,cost:x,value:M,outcome:E})},y=[];for(const _ of d){const x=f[_];x.length<2||(new Set(x).size<x.length?p([_],h[_]):y.push(_))}if(n>=2){for(const _ of d){if(m>=o)break;for(const x of a[_]){const S=h[_]+h[x];if(!(!f[x]||S>n)&&(x>_&&f[_].some(b=>f[x].includes(b))&&p([_,x],S),!(S>=n)))for(const b of a[x]){const T=S+h[b];b<=_||!f[b]||T>n||f[_].some(E=>f[b].includes(E))&&p([_,x,b],T)}}}for(let _=0;_<y.length&&m<o;_++){const x=y[_];for(let S=_+1;S<y.length&&m<o;S++){const b=y[S],T=h[x]+h[b];T<=n&&f[x].filter(E=>f[b].includes(E)).length>=2&&p([x,b],T)}}}return v.sort((_,x)=>x.value-_.value).slice(0,r)}actions(e,t,n){const{vertices:s}=e,o=[],r=this.captures(e,this.me).length>0;for(let a=0;a<s.length;a++){const c=s[a];if(c===this.me||t.protectedPucks[a])continue;let l=t.priority[a];n&&(l+=this.hints[a]+this.noise[a]);let u;if(c===nt&&(r||this.degree(s,this.me,a)>=2)){s[a]=this.me;const h=this.captures(e,this.me);s[a]=nt,h.length&&(u=this.captureOutcome(e,this.me,h),l+=u.value*.85,u.winning&&(l+=u.certain?Ss:Ss*(1-xt.BOMB)))}o.push({vertex:a,outcome:u,value:l})}return o.sort(jx).slice(0,this.branch)}prepareHints(e,t,n){const s=this.tactics(e,this.me,n,t,this.tacticalChecks,8);for(const r of s)for(const a of r.holes)this.hints[a]=Math.max(this.hints[a],Math.min(500,r.value*.47/r.cost));const o=new Float64Array(this.graph.vertexCount);for(let r=0;r<this.players;r++){if(r===this.me)continue;const a=this.tactics(e,r,this.replyMoves[r],t,this.tacticalChecks,8);for(const c of a){const l=Math.min(450,Math.max(0,c.value-57)*.55*this.threatWeight);for(const u of c.holes)e.vertices[u]===nt&&(o[u]=Math.max(o[u],l*.75));for(const u of c.outcome.tiles)for(const h of this.graph.faceVertices[u])e.vertices[h]===r&&!t[h]&&(o[h]=Math.max(o[h],l))}}for(let r=0;r<this.hints.length;r++)this.hints[r]+=o[r]}replyValue(e){let t=0;for(let n=0;n<this.players;n++){if(n===this.me)continue;const[s]=this.tactics(e,n,this.replyMoves[n],e.profile.protectedPucks,this.tacticalChecks,1);s&&(t=Math.max(t,s.outcome.winning?s.value*.95:Math.max(0,s.value-52)*.5*this.threatWeight+(e.scores[n]===0?this.firstLandValue*this.threatWeight:0)))}return t}endValue(e){if(e.won)return e.won*Ss;if(e.profile.empty>0)return null;const{vertices:t,faces:n}=e,{faceVertices:s}=this.graph,{protectedPucks:o}=e.profile;for(let c=0;c<n.length;c++){if(n[c]!==nt)continue;const l=s[c];let u=nt,h=nt,f=0,d=0,v=!1,g=!1;for(const m of l){const p=t[m];u===nt||u===p?(u=p,f++,v||(v=!o[m])):(h===nt||h===p)&&(h=p,d++,g||(g=!o[m]))}if(f===l.length-1&&d===1&&g||d===l.length-1&&f===1&&v)return null}let r=0;for(let c=0;c<this.players;c++)c!==this.me&&(r=Math.max(r,e.scores[c]));const a=e.scores[this.me]-r;return Math.sign(a)*Ss+a}choose(e,t){e.profile=this.profile(e,this.me,t);const n=e.vertices.findIndex((u,h)=>u!==this.me&&!e.profile.protectedPucks[h]);if(n===nt)return nt;this.prepareHints(e,e.profile.protectedPucks,t);let s=[e],o=[];for(let u=0;u<t;u++){const h=[];for(const v of s){const g=this.actions(v,v.profile,u===0);!g.length&&u>0&&o.push(v);for(const m of g){const p=this.advance(v,m.vertex,m.outcome);if(p.won===1)return p.first;p.profile=this.profile(p,this.me,t-u-1),p.end=p.profile.empty===0||p.won?this.endValue(p):null;const y=p.profile.value+p.boxValue+p.tempo+this.noise[p.first];p.value=p.end??y,u===t-1&&p.end===null&&(p.value-=this.refillDiscount(p)),p.rank=p.value+(t-u>1?.28*this.hints[p.first]:0),p.end!==null?o.push(p):h.push(p)}}if(!h.length)break;h.sort((v,g)=>g.rank-v.rank);const f=new Set,d=new Map;s=[];for(const v of h){const g=v.profile.signature,m=d.get(v.first)||0;if(!(f.has(g)||m>=Math.ceil(this.width/3))&&(f.add(g),d.set(v.first,m+1),s.push(v),s.length>=this.width))break}u===t-1&&(o=o.concat(s))}o.sort((u,h)=>h.value-u.value);let r=n,a=-1/0;const c=new Map;let l=0;for(const u of o){if(u.value<=a||l>=this.replies)break;const h=c.get(u.first)||0;if(h>=3)continue;c.set(u.first,h+1),l++;const f=u.end??u.value-this.replyValue(u);f>a&&(a=f,r=u.first)}return r}}function Kx(i){var c;const e=zn(i);if(e!==null)return typeof e=="object"?Yx(i,e):e;const t=st(i.connectivity);if(!t||t.vertexCount===0||t.faceCount===0)return nt;const n=new $x(t,i),s=new Int16Array(t.vertexCount).fill(nt),o=new Int16Array(t.faceCount).fill(nt),r=new Int16Array(n.players);for(const[l,u]of i.vertexOwners)s[l]=u;for(const[l,u]of i.faceOwners)o[l]=u,r[u]++;for(let l=0;l<r.length;l++)Number.isFinite((c=i.scores)==null?void 0:c[l])&&(r[l]=i.scores[l]);const a={vertices:s,faces:o,scores:r,steals:[],first:nt,risk:0,boxesOpened:0,boxValue:0,tempo:0};return n.choose(a,Math.min(4,Math.max(1,i.movesRemaining||1)))}const Zx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Kx},Symbol.toStringTag,{value:"Module"})),Sr=200,cf=160,Jx=.45,lc=99,lf=(()=>{const i=new Float64Array(lc+1);for(let e=1;e<lc;e++)i[e]=e<=6?cf*Math.pow(Jx,e):0;return i[0]=cf,i})(),uf=1e6,Dn={myBeam:12,myLeaves:40,oppBeam:8,followBeam:6,ringCost:4,ringScale:.5,loopCap:140,stealPenalty:30},Qx={myBeam:8,myLeaves:24,oppBeam:6,followBeam:4};function e1(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,scores:o,players:r}=e,a=(r==null?void 0:r.length)||(o==null?void 0:o.length)||2,c=new Int8Array(i.vertexCount).fill(-1);for(const[f,d]of t)c[f]=d;const l=new Int8Array(i.faceCount).fill(-1);for(const[f,d]of n)l[f]=d;const u=new Uint8Array(i.faceCount);for(let f=0;f<i.faceCount;f++)i.faceIsPentagon[f]&&(u[f]=!s||s.has(f)&&s.get(f)!==!1?1:0);const h=new Int16Array(a);for(let f=0;f<a;f++)h[f]=(o==null?void 0:o[f])||0;return{vo:c,fo:l,box:u,sc:h,ev:new Float64Array(a),winner:-1,np:a}}function uc(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice(),ev:i.ev.slice(),winner:i.winner,np:i.np}}function Co(i,e,t,n){const s=i.vertexToFaces[t];for(let o=0;o<s.length;o++)if(e[s[o]]===n)return!0;return!1}function ff(i,e,t,n,s){const o=i.faceVertices[n];let r=0;for(let a=0;a<o.length;a++){const c=e[o[a]];if(c!==s)if(c===-1)r+=1;else{if(Co(i,t,o[a],c))return lc;r+=2}}return r}function Bh(i,e,t,n){if(e.fo[t]!==-1)return 0;let o=lf[ff(i,e.vo,e.fo,t,n)];const r=e.np;let a=0;for(let c=0;c<r;c++)c!==n&&(a+=lf[ff(i,e.vo,e.fo,t,c)]);return o-a/Math.max(1,r-1)}function Oa(i,e,t){if(e.winner>=0)return e.winner===t?uf:-uf;const n=e.np;let s=0,o=0;for(let r=0;r<n;r++)r===t?s+=Sr*e.sc[r]+e.ev[r]:o+=Sr*e.sc[r]+e.ev[r];s-=o/Math.max(1,n-1);for(let r=0;r<i.faceCount;r++)s+=Bh(i,e,r,t);return s}function vo(i,e,t,n){const s=i.vertexNeighbors[t];let o=0;for(let r=0;r<s.length;r++)e[s[r]]===n&&o++;return o}function Xc(i,e,t,n,s,o){const{vo:r,fo:a,sc:c}=e;if(r[n]=t,vo(i,r,n,t)<2)return 0;const l=i.faceCount,{visited:u,queue:h}=o;u.fill(0);const f=l/2,d=[];for(let g=0;g<l;g++){if(u[g])continue;let m=0,p=0;for(h[p++]=g,u[g]=1;m<p;){const y=h[m++],_=i.faceNeighbors[y];for(let x=0;x<_.length;x++){const S=_[x];u[S.neighbor]||r[S.v1]===t&&r[S.v2]===t||(u[S.neighbor]=1,h[p++]=S.neighbor)}}if(p<f){const y=[];for(let _=0;_<p;_++)a[h[_]]!==t&&y.push(h[_]);y.length&&d.push({size:p,faces:y})}}if(!d.length)return 0;d.sort((g,m)=>g.size-m.size);let v=0;for(const g of d){for(const m of g.faces){if(e.winner>=0)return v;const p=a[m];if(p===t||i.fallout.has(m))continue;p!==-1&&c[p]--,c[t]++,v++,a[m]=t;const y=i.faceVertices[m];for(let _=0;_<y.length;_++)r[y[_]]=t;if(i.faceIsPentagon[m]&&e.box[m]){e.box[m]=0;let _=0,x=0;const S=new Set;for(let b=0;b<y.length;b++)for(const T of i.vertexToFaces[y[b]]){if(T===m||S.has(T))continue;S.add(T);const E=a[T];E===t?_++:E!==-1&&x++}e.ev[t]+=In(30,55,30)-xt.BOMB*Sr*(1+_-x)}}if(c[t]>=s)return e.winner=t,v}return v}function t1(i,e,t,n,s,o){return e.vo[n]===-1?Xc(i,e,t,n,s,o):(e.vo[n]=-1,0)}function hf(i,e,t,n){const s=i.vertexToFaces[t];let o=0;for(let r=0;r<s.length;r++)o+=Bh(i,e,s[r],n);return o}function df(i,e,t,n,s,o){const r=new Map;let a=0;const{vo:c}=e;for(let l=0;l<i.vertexCount&&a<o;l++){if(c[l]!==-1||vo(i,c,l,t)<1)continue;const u=i.vertexNeighbors[l];for(let h=0;h<u.length&&a<o;h++){const f=u[h];if(f<l||c[f]!==-1||vo(i,c,f,t)<1)continue;a++;const d=uc(e);d.vo[l]=t;const v=Xc(i,d,t,f,n,s);if(v>=2||d.winner===t){const g=(d.winner===t?400:0)+v*55;r.set(l,Math.max(r.get(l)||0,g)),r.set(f,Math.max(r.get(f)||0,g))}}}return r}function Fa(i,e,t,n,s){const{visited:o,queue:r}=s;o.fill(0);let a=0,c=0;r[c++]=n,o[n]=1;const l=i.faceCount/2;for(;a<c;){const u=r[a++],h=i.faceNeighbors[u];for(let f=0;f<h.length;f++){const d=h[f];if(!o[d.neighbor]&&!(e[d.v1]===t&&e[d.v2]===t)&&(o[d.neighbor]=1,r[c++]=d.neighbor,c>=l))return null}}return c<l?Array.from(r.subarray(0,c)):null}function pf(i,e,t,n,s){const{vo:o,fo:r}=e,a=v=>o[v]===-1||o[v]!==t&&!Co(i,r,v,o[v]),c=new Uint8Array(i.vertexCount),l=[];for(let v=0;v<i.vertexCount;v++)a(v)&&vo(i,o,v,t)>=1&&(c[v]=1,l.push(v));const u=l.slice();for(const v of l)for(const g of i.vertexNeighbors[v])a(g)&&!c[g]&&(c[g]=1,u.push(g));if(u.length===0)return[];const h=o.slice();for(const v of u)h[v]=t;const f=new Uint8Array(i.faceCount),d=[];for(let v=0;v<i.faceCount;v++){if(f[v]||r[v]===t)continue;if(!Fa(i,h,t,v,s)){f[v]=1;continue}const m=new Int16Array(i.vertexCount).fill(-1),p=[];for(const E of i.faceVertices[v])m[E]=0,p.push(E);for(let E=0;E<p.length;E++)for(const M of i.vertexNeighbors[p[E]])m[M]===-1&&(m[M]=m[p[E]]+1,p.push(M));const y=u.slice().sort((E,M)=>m[M]-m[E]||E-M),_=h.slice();for(const E of y){const M=_[E];_[E]=o[E],Fa(i,_,t,v,s)||(_[E]=M)}const x=Fa(i,_,t,v,s);if(!x){f[v]=1;continue}let S=0;for(const E of x)f[E]=1,r[E]!==t&&S++;const b=[];let T=0;for(const E of y)_[E]===t&&o[E]!==t&&(b.push(E),T+=o[E]===-1?1:2);S>=2&&b.length>0&&T<=n&&d.push({gain:S,cost:T,verts:b})}return d}function mf(i,e,t,n){for(const s of i){if(s.gain<3)continue;const o=s.cost<=e,r=Sr*s.gain*(o?t:t*.4)/s.cost;for(const a of s.verts)r>(n.get(a)||0)&&n.set(a,r)}return n}function Ba(i,e,t,n,s,o,r,a,c,l=!1){const u=t===s?1:-1;let h=[{st:e,seq:[],val:Oa(i,e,s),score:0,bsum:0,pen:0}];for(let f=0;f<n;f++){const d=[],v=new Set;for(const g of h){if(g.st.winner>=0){d.push(g);continue}const{st:m}=g,{vo:p,fo:y}=m,_=[];for(let S=0;S<i.vertexCount;S++){const b=p[S];let T=!1;if(b===t)continue;if(b!==-1){if(Co(i,y,S,b))continue;T=!0}const E=hf(i,m,S,s);let M,w=null;if(!T&&vo(i,p,S,t)>=2){const C=uc(m);(Xc(i,C,t,S,r,a)>0||C.winner>=0)&&(w={st:C,val:Oa(i,C,s)})}if(w)M=u*w.val;else{p[S]=T?-1:t;const C=hf(i,m,S,s);p[S]=b,M=u*(g.val+C-E)}c&&c.has(S)&&(f===0||l)&&(M+=c.get(S));const A=T&&!(c&&c.has(S));A&&(M-=Dn.stealPenalty),_.push({v:S,key:M,exact:w,steal:A})}_.sort((S,b)=>b.key-S.key);const x=Math.min(o,_.length);for(let S=0;S<x;S++){const b=_[S];let T,E;b.exact?(T=b.exact.st,E=b.exact.val):(T=uc(m),t1(i,T,t,b.v,r,a),E=Oa(i,T,s));const M=g.seq.concat(b.v).sort((C,L)=>C-L).join(",");if(v.has(M))continue;v.add(M);const w=g.pen+(b.steal?Dn.stealPenalty:0),A=g.bsum-(b.steal?Dn.stealPenalty:0)+(c&&c.has(b.v)&&(f===0||l)?c.get(b.v):0);d.push({st:T,seq:g.seq.concat(b.v),val:E,bsum:A,pen:w,score:u*E+A})}}if(!d.length)break;d.sort((g,m)=>m.score-g.score),h=d.slice(0,o*2)}return h.sort((f,d)=>d.score-f.score),h}function n1(i,e,t,n){let s=-1;for(let o=0;o<i.vertexCount;o++){if(e[o]===-1)return o;s===-1&&e[o]!==n&&!Co(i,t,o,e[o])&&(s=o)}return s}function i1(i){var C;const e=zn(i);if(e)return e;const t=st(i.connectivity);if(!t)return-1;const n=i.playerId,s=e1(t,i),o=n1(t,s.vo,s.fo,n);if(o===-1)return-1;const r=s.np,a=Math.floor((t.faceCount-t.fallout.size)/r)+1,c={visited:new Uint8Array(t.faceCount),queue:new Int32Array(t.faceCount)},l=Math.min(3,Math.max(1,i.movesRemaining||1)),u=3,f=t.vertexCount>100?Qx:Dn,d=typeof i.rng=="function"?i.rng:Math.random,v=(C=i.players)!=null&&C.length?i.players.map(L=>L.id):Array.from({length:r},(L,R)=>R),g=v[(v.indexOf(n)+1)%v.length],m=3,p=df(t,s,n,a,c,Dn.loopCap),y=g!==n?df(t,s,g,a,c,Dn.loopCap):null,_=new Map(p);if(y)for(const[L,R]of y)_.set(L,(_.get(L)||0)+R*.6);const x=new Map;g!==n&&mf(pf(t,s,g,Dn.ringCost,c),m,Dn.ringScale,x);const S=mf(pf(t,s,n,Dn.ringCost+2,c),l,Dn.ringScale*.6,new Map);for(const[L,R]of x)_.set(L,(_.get(L)||0)+R*.5);for(const[L,R]of S)_.set(L,(_.get(L)||0)+R);const b=new Map(y||[]);for(const[L,R]of x)b.set(L,Math.max(b.get(L)||0,R));const T=Ba(t,s,n,l,n,f.myBeam,a,c,_);if(!T.length||!T[0].seq.length)return o;let E=null;const M=T.slice(0,f.myLeaves);for(const L of M){if(L.st.winner===n)return L.seq[0];let R=L.val;if(g!==n&&L.st.winner<0){const D=Ba(t,L.st,g,m,n,f.oppBeam,a,c,b,!0);if(D.length){let U=D[0];for(const k of D)k.val<U.val&&(U=k);if(R=U.val,f.followBeam>0&&U.st.winner<0){const k=Ba(t,U.st,n,u,n,f.followBeam,a,c,null);k.length&&(R=k[0].val)}}}R-=L.pen,R+=d()*.01,(!E||R>E.val)&&(E={val:R,mv:L.seq[0]})}const w=E.mv;return s.vo[w]===-1||s.vo[w]!==n&&!Co(t,s.fo,w,s.vo[w])?w:o}const s1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:i1},Symbol.toStringTag,{value:"Module"}));function o1(i){const e=zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,playerId:o,mysteryBoxData:r,players:a=[],scores:c=[]}=i,l=st(t);if(!l)return-1;const u=i.rng||(()=>.5),h=a.length||c.length||2,f=i.fallout||l.fallout,d=Math.floor((l.faceCount-f.size)/h)+1,v=Math.max(1,Math.min(3,i.movesRemaining||1)),g=Array.from({length:h},(R,D)=>c[D]||0),m=Array.from({length:l.vertexCount},()=>u()*.001),p=(R,D,U)=>{const k=R.get(U);return k!==void 0&&en(l,U,k,D)},y=(R,D,U,k)=>!R.has(U)||R.get(U)!==k&&!p(R,D,U),_=(R,D,U)=>{if(!l.faceIsPentagon[R]||!r||!r.has(R)||r.get(R)===!1)return 0;const k=new Set;for(const z of l.faceVertices[R])for(const X of l.vertexToFaces[z])k.add(X);let V=0,F=0;for(const z of k)D.get(z)===U?V++:D.has(z)&&F++;return xt.BOMB*(V*1.1-F*.7)-In(.15,.25,.15)};function x(R,D,U){let k=0;for(let V=0;V<l.faceCount;V++){if(f.has(V)||D.get(V)===U)continue;let F=0,z=0,X=0,W=0;for(const H of l.faceVertices[V]){const Z=R.get(H);Z===U?(F++,p(R,D,H)&&z++):Z!==void 0&&(X++,p(R,D,H)&&W++)}if(W)continue;const K=l.faceVertices[V].length-F+X;if(!F||K>5)continue;const ie=[0,.78,.45,.25,.12,.055][K]||0,fe=.58+.42*z/F;k+=ie*fe*(D.has(V)?1.4:1)*(l.faceIsPentagon[V]?1.06:1)}return k}function S(R,D,U,k){const V=[];for(let F=0;F<l.vertexCount;F++){if(!y(R,D,F,U))continue;const z=R.get(F);let X=m[F];if(z!==void 0){for(const W of l.vertexToFaces[F]){let O=0,K=0;for(const ie of l.faceVertices[W])R.get(ie)===U?O++:R.get(ie)===z&&K++;X+=O*O*.1+K*K*.08}X-=.35}else{let W=0;for(const O of l.vertexNeighbors[F])R.get(O)===U&&W++;X+=W*.18+(W>=2?.25:0);for(const O of l.vertexToFaces[F]){if(f.has(O)||D.get(O)===U)continue;let K=0,ie=0,fe=!1,H=0;for(const Z of l.faceVertices[O]){const se=R.get(Z);se===U?(K++,p(R,D,Z)&&H++):se!==void 0&&(ie++,p(R,D,Z)&&(fe=!0))}if(!fe){const Z=l.faceVertices[O].length-K+ie,se=[0,2.2,1.15,.59,.29,.15,.07][Z]||0;X+=se*(.7+H*.12)*(D.has(O)?1.35:1),l.faceIsPentagon[O]&&Z>=3&&(X+=.08)}}}V.push({v:F,s:X})}return V.sort((F,z)=>z.s-F.s),V.slice(0,k).map(F=>F.v)}function b(R,D,U){const k=new Map(R.vo),V=new Map(R.fo),F=R.sc.slice();let z=R.bonus;if(k.has(U))k.delete(U);else{k.set(U,D);let X=0;for(const W of l.vertexNeighbors[U])k.get(W)===D&&X++;if(X>=2){const W=ot(l,k,V,D,[],f);for(const O of W.capturedFaces){const K=V.get(O);if(K!==D){z-=_(O,V,D),K!==void 0&&F[K]--,F[D]++,V.set(O,D);for(const ie of l.faceVertices[O])k.set(ie,D);if(F[D]>=d)break}}}}return{vo:k,fo:V,sc:F,bonus:z,first:R.first===void 0?U:R.first}}function T(R,D){let U=0;for(let k=0;k<h;k++)k!==D&&(U=Math.max(U,R.sc[k]));return R.sc[D]>=d?1e4+R.sc[D]:(R.sc[D]-g[D])*3.4+(Math.max(...g.filter((k,V)=>V!==D),0)-U)*2.5+x(R.vo,R.fo,D)+R.bonus}const E={vo:n,fo:s,sc:g,bonus:0},M=S(n,s,o,l.vertexCount);if(!M.length)return-1;const w=[];for(let R=0;R<h;R++)if(R!==o)for(let D=0;D<l.vertexCount;D++){if(!y(n,s,D,R))continue;let U=0;for(const z of l.vertexNeighbors[D])n.get(z)===R&&U++;if(U<2)continue;const k=ot(l,n,s,R,[D],f);if(!k.capturedFaces.length)continue;const F=(g[R]+k.capturedFaces.length>=d?1e3:0)+k.capturedFaces.length*2+k.stolenFaces.length*2;w.push({p:R,v:D,severity:F,faces:k.capturedFaces})}let A=[E],C=null;const L=l.vertexCount>400?8:14;for(let R=0;R<v;R++){const D=[];for(const U of A){const k=S(U.vo,U.fo,o,R?9:22);if(R===0){for(const V of w)y(U.vo,U.fo,V.v,o)&&!k.includes(V.v)&&k.push(V.v);for(let V=0;V<l.vertexCount;V++){if(!y(U.vo,U.fo,V,o))continue;let F=0;for(const z of l.vertexNeighbors[V])U.vo.get(z)===o&&F++;F>=2&&!k.includes(V)&&k.push(V)}}for(const V of k){const F=b(U,o,V);let z=T(F,o);if(R===v-1&&U.vo.has(V)&&(z-=.8),R===v-1&&z<1e4)for(const X of w){const W=F.vo.get(X.v);if(W===X.p||W!==void 0&&p(F.vo,F.fo,X.v))continue;const O=ot(l,F.vo,F.fo,X.p,[X.v],f),K=O.capturedFaces.length;K&&(z-=F.sc[X.p]+K>=d?900:Math.min(7,K*1.5+O.stolenFaces.length))}F.value=z+m[F.first],D.push(F),z>=1e4&&(!C||z>C.value)&&(C=F)}}if(!D.length)break;if(D.sort((U,k)=>k.value-U.value),A=D.slice(0,L),C)return C.first}return A.length&&A[0].first!==void 0?A[0].first:M[0]}const r1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:o1},Symbol.toStringTag,{value:"Module"})),a1=Object.assign({"./bots/astra-6-2-high.js":Ky,"./bots/astra-6-3-high.js":tx,"./bots/fable-5-2-high.js":yx,"./bots/luna-6-high.js":Mx,"./bots/mythos-5-2-high.js":Bx,"./bots/neon-4-high.js":Xx,"./bots/sol-6-2-high.js":Zx,"./bots/sonnet-5-5-high.js":s1,"./bots/terra-6-1-high.js":r1});wy(a1);const c1="2.0.2",l1={version:c1},qc=l1.version,jc="coastal-torpedoes-v1";class kh{constructor(){this.events=[],this.turnNumber=1,this.gameId=null,this.startedAt=null,this.config={},this.players=[],this.status="idle",this.summary=null,this._persistChain=Promise.resolve()}reset(e={},t=[]){const n=new Date().toISOString().replace(/[:.]/g,"-"),s=Math.random().toString(36).slice(2,8);this.gameId=`game_${n}_${s}`,this.startedAt=new Date().toISOString(),this.events=[],this.turnNumber=1,this.config={...e,version:qc,ruleset:jc},this.players=t.map(o=>({id:o.id,name:o.name,type:o.type,difficulty:o.difficulty||null,color:o.color&&typeof o.color.getHexString=="function"?`#${o.color.getHexString()}`:String(o.color||"")})),this.status="active",this.summary=null,this._persist({gameId:this.gameId,startedAt:this.startedAt,status:this.status,config:this.config,players:this.players,events:[]})}log(e,t,n=null,s={}){this.gameId||this.reset();const o={id:this.events.length+1,turn:this.turnNumber,timestamp:new Date,playerIndex:e?e.id:null,playerName:e?e.name:"System",action:t,targetIndex:n,details:s};this.events.unshift(o),console.log(`[LOG] Turn ${this.turnNumber}: ${o.playerName} - ${t}`,s);const r={gameId:this.gameId,status:t==="GAME_OVER"?"completed":this.status,event:{...o,timestamp:o.timestamp.toISOString()}};t==="GAME_OVER"&&(this.status="completed",this.summary=this._buildSummary(s),r.summary=this.summary),this._persist(r)}incrementTurn(){this.turnNumber++}getHistory(){return this.events}flush(){return this._persistChain}_buildSummary(e={}){const t=[...this.events].reverse(),n={};this.players.forEach(s=>{n[s.id]={name:s.name,type:s.type,difficulty:s.difficulty,places:0,takeovers:0,undos:0,captures:0,bombs:0,nukes:0,torpedoes:0,submarinesCaught:0,bonusMoves:0,penaltyMoves:0,passes:0,noMoves:0,turns:0}});for(const s of t){const o=s.playerIndex!==null?n[s.playerIndex]:null;if(o){if(s.action==="PLACE")o.places++;else if(s.action==="TAKEOVER")o.takeovers++;else if(s.action==="UNDO")o.undos++;else if(s.action==="CAPTURE_LAND")o.captures++;else if(s.action==="BOMB_TRIGGERED")o.bombs++;else if(s.action==="NUKE_STRIKE")o.nukes++;else if(s.action==="SUBMARINE_CAPTURED")o.submarinesCaught++;else if(s.action==="TORPEDO_STRIKE")o.torpedoes++;else if(s.action==="PASS")o.passes++;else if(s.action==="NO_MOVES")o.noMoves++;else if(s.action==="TURN_START")o.turns++;else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="BONUS"){const r=String(s.details.message||"").match(/\+(\d+)/);r&&(o.bonusMoves+=parseInt(r[1],10))}else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="PENALTY"){const r=String(s.details.message||"").match(/-(\d+)/);r&&(o.penaltyMoves+=parseInt(r[1],10))}}}return{winner:e.winner??-1,reason:e.reason,ties:e.ties||[],scores:e.scores||[],winThreshold:e.winThreshold,fallout:e.fallout??[],totalTurns:this.turnNumber,totalEvents:this.events.length,statsByPlayer:n}}_persist(e){}}function u1(){const i=new xi({vertexColors:!0,roughness:.64}),e={value:0};return i.userData.clock=e,i.onBeforeCompile=t=>{t.uniforms.oceanTime=e,t.vertexShader=`varying mat3 seaBasis; varying vec3 coastPosition;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coastPosition = position; seaBasis = normalMatrix;`),t.fragmentShader=`
            varying mat3 seaBasis;
            varying vec3 coastPosition;
            uniform float oceanTime;
            // Sum travelling waves and their gradients in object space. Warping
            // the shorter wavelengths breaks the regularity of long crests.
            vec4 oceanWaves(vec3 p) {
                vec3 warp = .026 * sin(p.yzx*12. + p.zxy*5. + oceanTime*.47);
                vec3 q = p + warp;
                vec3 a = vec3(30., 11., -13.);
                vec3 b = vec3(-19., 46., 27.);
                vec3 c = vec3(94., 41., -52.);
                vec3 d = vec3(-123., 52., 111.);
                vec4 phase = vec4(dot(a,q),dot(b,q),dot(c,q),dot(d,q))
                    - oceanTime * vec4(1.75,2.1,3.2,4.1);
                vec4 waves = sin(phase);
                vec4 slope = cos(phase) * vec4(.0031,.0017,.00068,.00032);
                return vec4(a*slope.x+b*slope.y+c*slope.z+d*slope.w,
                    dot(waves, vec4(.46,.28,.17,.09)));
            }
        `+t.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            vec3 sea = normalize(coastPosition);
            vec4 swell = oceanWaves(sea);
            bool water = diffuseColor.b > diffuseColor.r * 2. && diffuseColor.g > .01;
            if (water) {
                float shoal = .5 + .25*sin(11.*sea.y+3.*sin(sea.x*6.)) + .21*cos(13.*sea.z + sea.x*6.);
                diffuseColor.rgb = mix(vec3(.003,.043,.159),vec3(.008,.239,.35), shoal);
                diffuseColor.rgb *= 1. + .18*swell.w;
            }
        `).replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            if (water) {
                vec3 slope = swell.xyz - sea * dot(sea, swell.xyz);
                normal = normalize(seaBasis * (sea - .7*slope));
                float rim = pow(1. - clamp(dot(normal,normalize(vViewPosition)),0.,1.), 3.);
                diffuseColor.rgb += vec3(.04,.14,.21)*rim;
            }
        `)},i}function f1(i){const e=new Fn({transparent:!0,depthWrite:!1,side:Zt,blending:ho,vertexShader:`
            varying float limb;
            void main() {
                vec4 p = modelViewMatrix * vec4(position, 1.);
                limb = abs(dot(normalize(normalMatrix * normal), normalize(p.xyz)));
                gl_Position = projectionMatrix * p;
            }`,fragmentShader:`
            varying float limb;
            void main() {
                float glow = smoothstep(.02, .49, limb);
                gl_FragColor = vec4(.12, .53, 1., .48 * glow * glow);
            }`});return new lt(new is(i,96,64),e)}function zh(i){const e={value:0},t=new Fn({transparent:!0,depthWrite:!1,uniforms:{age:e},vertexShader:`
            varying vec2 at;
            void main() {
                at = uv * 2. - 1.;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
            }`,fragmentShader:`
            varying vec2 at;
            uniform float age;
            void main() {
                float angle = atan(at.y, at.x);
                float r = length(at) + .026 * sin(5.*angle + age*5.) + .017 * sin(11.*angle);
                float d = r - age*.87;
                float arc = smoothstep(-.6,.55, sin(3.*angle + 9.*r) + .47*cos(7.*angle));
                float foam = exp(-550.*d*d) + .56 * exp(-760.*(d+.17)*(d+.17));
                gl_FragColor = vec4(.72,.95,1.,foam * arc * (1.-age) * .88);
            }`}),n=new lt(new So(1.55,1.55),t);return n.rotation.x=-Math.PI/2,n.position.y=.028,n.visible=!1,i.add(n),s=>{n.visible=s>=0&&s<1,e.value=s}}class h1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(c+l)*u,f=c-h,d=l-h,v=e-f,g=t-d;let m,p;v>g?(m=1,p=0):(m=0,p=1);const y=v-m+u,_=g-p+u,x=v-1+2*u,S=g-1+2*u,b=c&255,T=l&255,E=this.perm[b+this.perm[T]]%12,M=this.perm[b+m+this.perm[T+p]]%12,w=this.perm[b+1+this.perm[T+1]]%12;let A=.5-v*v-g*g;A<0?n=0:(A*=A,n=A*A*this.dot(this.grad3[E],v,g));let C=.5-y*y-_*_;C<0?s=0:(C*=C,s=C*C*this.dot(this.grad3[M],y,_));let L=.5-x*x-S*S;return L<0?o=0:(L*=L,o=L*L*this.dot(this.grad3[w],x,S)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a;const l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),f=Math.floor(n+l),d=1/6,v=(u+h+f)*d,g=u-v,m=h-v,p=f-v,y=e-g,_=t-m,x=n-p;let S,b,T,E,M,w;y>=_?_>=x?(S=1,b=0,T=0,E=1,M=1,w=0):y>=x?(S=1,b=0,T=0,E=1,M=0,w=1):(S=0,b=0,T=1,E=1,M=0,w=1):_<x?(S=0,b=0,T=1,E=0,M=1,w=1):y<x?(S=0,b=1,T=0,E=0,M=1,w=1):(S=0,b=1,T=0,E=1,M=1,w=0);const A=y-S+d,C=_-b+d,L=x-T+d,R=y-E+2*d,D=_-M+2*d,U=x-w+2*d,k=y-1+3*d,V=_-1+3*d,F=x-1+3*d,z=u&255,X=h&255,W=f&255,O=this.perm[z+this.perm[X+this.perm[W]]]%12,K=this.perm[z+S+this.perm[X+b+this.perm[W+T]]]%12,ie=this.perm[z+E+this.perm[X+M+this.perm[W+w]]]%12,fe=this.perm[z+1+this.perm[X+1+this.perm[W+1]]]%12;let H=.6-y*y-_*_-x*x;H<0?s=0:(H*=H,s=H*H*this.dot3(this.grad3[O],y,_,x));let Z=.6-A*A-C*C-L*L;Z<0?o=0:(Z*=Z,o=Z*Z*this.dot3(this.grad3[K],A,C,L));let se=.6-R*R-D*D-U*U;se<0?r=0:(se*=se,r=se*se*this.dot3(this.grad3[ie],R,D,U));let ue=.6-k*k-V*V-F*F;return ue<0?a=0:(ue*=ue,a=ue*ue*this.dot3(this.grad3[fe],k,V,F)),32*(s+o+r+a)}noise4d(e,t,n,s){const o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let u,h,f,d,v;const g=(e+t+n+s)*c,m=Math.floor(e+g),p=Math.floor(t+g),y=Math.floor(n+g),_=Math.floor(s+g),x=(m+p+y+_)*l,S=m-x,b=p-x,T=y-x,E=_-x,M=e-S,w=t-b,A=n-T,C=s-E,L=M>w?32:0,R=M>A?16:0,D=w>A?8:0,U=M>C?4:0,k=w>C?2:0,V=A>C?1:0,F=L+R+D+U+k+V,z=r[F][0]>=3?1:0,X=r[F][1]>=3?1:0,W=r[F][2]>=3?1:0,O=r[F][3]>=3?1:0,K=r[F][0]>=2?1:0,ie=r[F][1]>=2?1:0,fe=r[F][2]>=2?1:0,H=r[F][3]>=2?1:0,Z=r[F][0]>=1?1:0,se=r[F][1]>=1?1:0,ue=r[F][2]>=1?1:0,be=r[F][3]>=1?1:0,Y=M-z+l,Re=w-X+l,de=A-W+l,J=C-O+l,re=M-K+2*l,xe=w-ie+2*l,pe=A-fe+2*l,I=C-H+2*l,P=M-Z+3*l,q=w-se+3*l,ee=A-ue+3*l,Q=C-be+3*l,oe=M-1+4*l,ye=w-1+4*l,me=A-1+4*l,j=C-1+4*l,he=m&255,ge=p&255,te=y&255,Te=_&255,Pe=a[he+a[ge+a[te+a[Te]]]]%32,Me=a[he+z+a[ge+X+a[te+W+a[Te+O]]]]%32,Ce=a[he+K+a[ge+ie+a[te+fe+a[Te+H]]]]%32,we=a[he+Z+a[ge+se+a[te+ue+a[Te+be]]]]%32,Ee=a[he+1+a[ge+1+a[te+1+a[Te+1]]]]%32;let Ie=.6-M*M-w*w-A*A-C*C;Ie<0?u=0:(Ie*=Ie,u=Ie*Ie*this.dot4(o[Pe],M,w,A,C));let ke=.6-Y*Y-Re*Re-de*de-J*J;ke<0?h=0:(ke*=ke,h=ke*ke*this.dot4(o[Me],Y,Re,de,J));let Le=.6-re*re-xe*xe-pe*pe-I*I;Le<0?f=0:(Le*=Le,f=Le*Le*this.dot4(o[Ce],re,xe,pe,I));let ve=.6-P*P-q*q-ee*ee-Q*Q;ve<0?d=0:(ve*=ve,d=ve*ve*this.dot4(o[we],P,q,ee,Q));let G=.6-oe*oe-ye*ye-me*me-j*j;return G<0?v=0:(G*=G,v=G*G*this.dot4(o[Ee],oe,ye,me,j)),27*(u+h+f+d+v)}}const gf=["bear","rabbit","deer"],d1=new B(0,1,0);function vf(i){let e=0;for(let t=3;t<=i;t+=3+5*e)e++;return e}function p1(i,e){const t=new Map,n=st(i.connectivity),s=new Set(e.values());let o=null;for(const r of s)vf(r.faces.length)<2||!r.summit||r.summit.height<1.1||(!o||r.summit.height>o.summit.height)&&(o=r);for(const r of s){const a=vf(r.faces.length);if(!a)continue;const c=r.faces.filter(v=>!i.silos.has(v)).sort((v,g)=>v-g),l=c.filter(v=>!r.peaks.has(v)&&!r.hills.has(v)),u=new Set;for(const v of c)for(const{neighbor:g}of n.faceNeighbors[v])!n.faceIsPentagon[g]&&!i.faceOwners.has(g)&&!i.fallout.has(g)&&!t.has(g)&&u.add(g);const h=Math.min(...r.faces),f=h+r.owner,d=[...u].sort((v,g)=>v-g);for(let v=0;v<a;v++){if(r===o&&v===1){t.set(r.summit.face,"eagle");continue}const g=a===1?h%4===0:v%2===1&&(f+Math.floor(v/2))%2===1,m=d.length&&(g||!l.length),p=m?d:l;if(!p.length)break;const y=m||r.owner%2?.55:.35,[_]=p.splice(Math.floor(p.length*y),1);t.set(_,m?"dolphin":gf[(f+v)%gf.length])}}return t}function m1(i,e,t,n,s){if(!e.size)return()=>{};const o=new wo(new Eo(1,1),new xi({roughness:.82,flatShading:!0}),e.size*24);o.castShadow=!0,o.frustumCulled=!1,i.add(o);const r=[];for(const[T,E]of e){const M=n[T],w=M.distanceTo(s.vertices[s.faces[T].indices[0]]),A=new Wt().setFromUnitVectors(d1,M.clone().normalize()),C={kind:E,face:T,center:M,radius:w,orientation:A,curve:t.get(T)};if(E==="dolphin"){const L=new tn;i.add(L),L.position.copy(M),L.quaternion.copy(A),L.scale.setScalar(w*.58),C.splash=zh(L),C.anchor=L}r.push(C)}const a=new ut,c=new ut,l=new dt,u=new B,h=new Fe,f=16774877,d=1381402,v=6566175;let g;const m=(T,E,M,w,A,C,L,R=0,D=0,U=0)=>{c.position.set(T,E,M),c.rotation.set(R,U,D),c.scale.set(w,A,C),c.updateMatrix(),l.multiplyMatrices(a.matrix,c.matrix),o.setMatrixAt(g,l),o.setColorAt(g++,h.setHex(L))};function p(T){const E=T*5.4,M=.134+.009*Math.cos(E*2);m(0,M,0,.111,.112,.185,v),m(0,M+.025,.1,.107,.121,.115,7617312),m(0,M+.04,.194,.09,.083,.094,7617312),m(0,M+.019,.268,.055,.043,.047,13208150),m(0,M+.03,.31,.026,.021,.015,d);for(const w of[-1,1]){m(w*.062,M+.104,.181,.031,.035,.025,v),m(w*.062,M+.104,.2,.017,.018,.01,12814429),m(w*.043,M+.056,.27,.011,.012,.01,d);for(const A of[-1,1]){const C=w*A*Math.sin(E)*.46;m(w*.068,.088,A*.11+C*.062,.042,.086,.052,5384222,-C),m(w*.068,.03,A*.11+C*.12+.02,.04,.03,.055,3744797)}}}function y(T,E){m(0,.08,-.017,.073,.078,.113,f),m(0,.08+.052,.084,.061,.062,.057,16776696),m(0,.08+.041,.141,.012,.01,.01,13730944),m(0,.08+.02,-.126,.033,.033,.033,16777215);for(const w of[-1,1]){const A=-.27-.75*T+.09*Math.sin(E*4+w),C=.075+Math.sin(A)*.078,L=.08+.092+Math.cos(A)*.078;m(w*.034,L,C,.024,.095,.02,f,A,-w*.16),m(w*.034,L,C+.014,.013,.073,.01,16032416,A,-w*.16),m(w*.042,.08+.061,.124,.011,.012,.011,d),m(w*.052,.061,-.06,.037,.053,.061,14801094),m(w*.046,.023,-.03-T*.094,.023,.022,.058,f),m(w*.027,.032,.071+T*.027,.016,.023,.043,f)}}function _(T){const M=.16+Math.sin(7*T)*.53*Jn.smoothstep(Math.cos(1.85*T),-.15,.69);m(0,0,0,.065,.056,.186,4795167),m(0,.02,.153,.062,.059,.079,f),m(0,.018,.236,.03,.024,.045,16758553,.14),m(0,.002,-.183,.105,.021,.099,f);for(const w of[-1,1]){m(w*.047,.036,.192,.01,.01,.011,d);const A=w*M;m(w*.169*Math.cos(M),.17*Math.sin(M),0,.2,.033,.106,v,0,A);const C=.316*Math.cos(M),L=.316*Math.sin(M),R=M*.6-.14;for(let D=0;D<6;D++){const U=.108-.011*D;m(w*(C+U*Math.cos(R)),L+U*Math.sin(R),.077-D*.038,.157-.009*D,.016,.032,3153435,0,w*R,w*(D*.13-.17))}}}function x(T){const w=.46*Math.sin(T*7);m(0,0,.024,.078,.094,.231,5405587),m(0,-.052,.043,.067,.051,.184,14348014),m(0,.017,.179,.066,.068,.089,6721443),m(0,-.018,.26,.034,.026,.082,5405587),m(0,.103,-.024,.015,.077,.041,3497332,-.44),m(0,0,-.158,.049,.055,.134,5405587),m(0,-.066*Math.sin(w),-.265,.032,.036,.105,5405587,w);for(const A of[-1,1])m(A*.058,.018,.201,.01,.011,.013,d),m(A*.091,-.053,.023,.029,.022,.097,3497332,0,-A*.5,A*.81),m(A*.063,-.14*Math.sin(w),-.343,.084,.014,.041,3497332,w,0,A*.33)}function S(T,E,M){for(let w=0;w<2;w++){const A=(T*.12+w*.18)%1,C=T*12+w*2.3;E.getPointAt(A,a.position),a.up.copy(a.position).normalize(),a.lookAt(E.getPointAt((A+.012)%1,u)),a.scale.setScalar(M*(w?.89:1)),a.updateMatrix();const L=.107+Math.abs(Math.sin(C))*.014;m(0,L,0,.04,.047,.101,9849631),m(0,L+.042,.08,.028,.07,.028,9849631,.53),m(0,L+.096,.124,.028,.029,.047,9849631),m(0,L+.089,.168,.014,.014,.014,3677974),m(0,L+.025,-.096,.019,.026,.026,16770222),m(0,L-.021,.004,.032,.022,.075,16770222);for(const R of[-1,1]){m(R*.021,L+.13,.104,.01,.026,.013,9849631,-.35);for(const D of[-1,1]){const U=.63*Math.sin(C+R*.65)*D;m(R*.02,L-.055,D*.065-Math.sin(U)*.048,.009,.061,.012,3677974,U)}}}}function b(T,E){g=0;for(const{kind:M,face:w,center:A,radius:C,orientation:L,curve:R,anchor:D,splash:U}of r){const k=T+w*.73;if(a.scale.setScalar(C),M==="eagle"){const V=k*.77,F=Math.cos(V),z=Math.sin(V);a.position.set(1.14*F,1.15+.09*Math.sin(V*2),1.14*z).multiplyScalar(C).applyQuaternion(L).add(A),a.quaternion.copy(L),a.rotateY(-V),a.rotateZ(.3),a.updateMatrix(),_(k)}else if(M==="dolphin"){if(E!=null&&E.has(w)){U(1);continue}const V=(T+.72+w%2*3+w%31*.12)%(8+w%5),F=V/1.48,z=1.21*(F-.5),X=.53-3.54*(F-.5)**2,W=V<1.1?.17:1.31;if(D.position.set(W<1?-.47:.47,0,0).multiplyScalar(C).applyQuaternion(L).add(A),U((V-W)/.87),F>1)continue;a.position.set(z,X,0).multiplyScalar(C).applyQuaternion(L).add(A),a.quaternion.copy(L),a.rotateY(Math.PI/2),a.rotateX(Math.atan2(7.08*(F-.5),1.21)),a.updateMatrix(),x(k)}else if(M==="deer")S(T,R,C);else{const V=M==="bear",F=k*1.27,z=Math.min(1,F%1/.62),X=V?0:4*z*(1-z),W=V?k*.056%1:(Math.floor(F)+z)*.119%1;R.getPointAt(W,a.position),a.up.copy(a.position).normalize(),a.lookAt(R.getPointAt((W+.009)%1,u)),a.position.addScaledVector(a.up,X*C*.155),a.updateMatrix(),V?p(k):y(X,k)}}o.count=g,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}return b(0),b}const g1=new h1({random:vi("land-relief")}),jt=Jn.smoothstep,v1=new B(0,1,0),_1=Math.PI*2,Yn=(i,e)=>g1.noise3d(i.x*e,i.y*e,i.z*e);function Vh(i){const{faceNeighbors:e}=st(i.connectivity),{faceOwners:t,silos:n}=i,s=new Map;for(const o of t.keys()){if(s.has(o))continue;const r=t.get(o),a={owner:r,faces:[o],peaks:new Set,hills:new Set};s.set(o,a);const c=new Map;for(const d of a.faces){const v=e[d].map(g=>g.neighbor).filter(g=>t.get(g)===r);c.set(d,v);for(const g of v)s.has(g)||(s.set(g,a),a.faces.push(g))}const l=a.faces.length;if(l<3)continue;const u=d=>c.get(d).length,h=a.faces.filter(d=>!n.has(d)).sort((d,v)=>u(v)-u(d)||d-v),f=l<5?0:Math.max(1,Math.round(l*.24));for(let d=0;d<f&&h.length;d++){const v=m=>{const p=c.get(m).filter(y=>a.peaks.has(y)).length;return u(m)+(p===1&&d%5?2.6:-p*1.5)+.45*Math.sin(m*45)},g=h.reduce((m,p)=>v(m)>=v(p)?m:p);a.peaks.add(g),h.splice(h.indexOf(g),1)}for(const d of h.slice(0,Math.ceil(l*.31)))a.hills.add(d)}return s}const Yt={sand:16111765,wet:13151093,grass:10402388,meadow:6793282,pine:3304253,tundra:10064732,granite:7498854,stone:11248537,ice:12178402,snow:16776698,ash:5394778,dust:9868697};for(const i in Yt)Yt[i]=new Fe(Yt[i]);function y1(i,e){const t=i.faces[e].indices;return t.reduce((n,s)=>n.add(i.vertices[s]),new B).divideScalar(t.length)}function _f(i,e,t,n,s,o){const r=.78+.25*o+.125*n+.05*s;return .008+.056*jt(i,0,.21)+jt(i,0,.37)*(.036+t*.046+n*.012+e*r)}function x1(i,e,t){var w;const n=i.connectivity,{faceNeighbors:s}=st(n),{vertices:o}=n,r=o[n.edgeList[0][0]].distanceTo(o[n.edgeList[0][1]]),a=n.faces.map((A,C)=>y1(n,C)),c=[],l=[],u=[],h=[],f=[],d=n.faces.length<=100?16:n.faces.length<=180?12:9,v=new Map,g=new Float32Array(o.length),m=[],p=new Map,y=new Map,_=new Map;for(const[A,C]of e){const L=a[A].distanceTo(o[n.faces[A].indices[0]]),R=C.peaks.has(A),D=Math.min(1,C.faces.length/32),U=R?.79+D*.38:C.hills.has(A)?.26+D*.13:.04;if(R){const F=a[A],z=_f(1,U,Yn(F,1.35/r),Yn(F,5.2/r),Yn(F,12/r),1-Math.abs(Yn(F,3.1/r)));(!C.summit||z>C.summit.height)&&(C.summit={face:A,height:z})}const k=[{center:a[A],height:U,width:L*(R?1.22:.94)}],V=[];for(const{neighbor:F,v1:z,v2:X}of s[A])e.get(F)!==C?V.push({line:new ry(o[z],o[X]),beach:!e.has(F)&&!i.fallout.has(F)}):R&&C.peaks.has(F)&&k.push({center:o[z].clone().lerp(o[X],.5),height:U*.69,width:L});y.set(A,k),_.set(A,V)}const x=p1(i,e),S=new B;for(const A of[...e.keys(),...i.fallout]){const C=e.get(A),L=!C,R=a[A],D=n.faces[A].indices,U=R.distanceTo(o[D[0]]),k=L?[]:[A,...s[A].map(Re=>Re.neighbor).filter(Re=>e.get(Re)===C)],V=k.flatMap(Re=>_.get(Re)),F=k.flatMap(Re=>y.get(Re)),z=(C==null?void 0:C.faces.length)??0,X=vi(4001+A),W=new Fe,O=[],K=["bear","rabbit","deer"].includes(x.get(A)),ie=[],fe=Math.round(d*.45),H=(w=i.players[C==null?void 0:C.owner])==null?void 0:w.color,Z=i.silos.has(A),se=(Re,de)=>{if(de&&v.has(de))return v.get(de);const J=R.distanceTo(Re)/U,re=Yn(Re,1.35/r),xe=Yn(Re,5.2/r),pe=Yn(Re,12/r);let I;if(L)I=.026+.135*Math.exp(-42*(J-.56)**2)+.019*xe,W.copy(Yt.ash).lerp(Yt.dust,jt(J,.25,.66)).multiplyScalar(1+pe*.23);else{let q=r,ee=!1;for(const me of V){me.line.closestPointToPoint(Re,!0,S);const j=S.distanceTo(Re);j<q&&(q=j,ee=me.beach)}q/=r;let Q=0;for(const me of F){const j=Re.distanceTo(me.center)/me.width,he=Math.max(0,1-j+.13*re*Math.min(1,j*3));Q=Math.max(Q,me.height*he*he*(1.45-.45*he))}const oe=1-Math.abs(Yn(Re,3.1/r));I=_f(q,Q,re,xe,pe,oe),Z&&(I=Jn.lerp(.093,I,jt(J,.49,.77)));const ye=I+.054*re+.043*xe+.032*pe;W.copy(Yt.meadow).lerp(Yt.grass,jt(re+xe*.28,-.5,.8)),W.lerp(Yt.pine,jt(-re,.06,.9)*.82),W.lerp(Yt.tundra,jt(ye,.24,.47)),W.lerp(Yt.granite,jt(ye,.34,.54)),W.lerp(Yt.stone,jt(xe,-.6,.75)*jt(I,.38,.6)),W.lerp(Yt.ice,jt(ye,.62,.75)),W.lerp(Yt.snow,jt(ye,.735,.86)),ee&&(W.lerp(Yt.sand,1-jt(q+.041*re+.019*xe,.135,.23)),W.lerp(Yt.wet,1-jt(q,0,.1))),W.multiplyScalar(1+.09*pe+.13*xe-jt(I,.6,.84)*.21),q<.045&&W.copy(H).multiplyScalar(1.25),q>.24&&!Z&&I<.47&&J<.8&&O.push({index:c.length/3,h:I,broad:re,d:J})}const P=c.length/3;return Re.setLength(Re.length()+r*I),c.push(Re.x,Re.y,Re.z),l.push(W.r,W.g,W.b),de&&v.set(de,P),P},ue=(Re,de,J)=>{u.push(Re,de,J),f.push(A)};for(let Re=0;Re<D.length;Re++){const de=D[Re],J=D[(Re+1)%D.length];let re;for(let xe=0;xe<=d;xe++){const pe=[];for(let I=0;I<=xe;I++){let P;if(xe===d){const Q=I===0?de:I===d?J:null;P=(L?"ash"+A:C.owner)+":"+(Q!==null?"v"+Q:de<J?[de,J,I]:[J,de,d-I])}else(!xe||I===0||I===xe)&&(P=A+"/"+xe+"/"+(xe?I?J:de:""));const q=R.clone().multiplyScalar((d-xe)/d).addScaledVector(o[de],(xe-I)/d).addScaledVector(o[J],I/d),ee=se(q,P);if(pe.push(ee),K&&xe===fe&&I<xe&&ie.push(new B().fromArray(c,ee*3)),xe>=d-2){const Q=I<3?de:I>xe-3?J:-1;if(Q>=0){const oe=S.fromArray(c,ee*3),ye=oe.length();oe.setLength(o[Q].length()).distanceTo(o[Q])<.12*r&&(g[Q]=Math.max(g[Q],ye))}}if(xe===d&&!I){const Q=new B().fromArray(c,ee*3);(!h[de]||Q.lengthSq()>h[de].lengthSq())&&(h[de]=Q)}I&&ue(re[I-1],pe[I-1],ee),I&&I<xe&&ue(re[I-1],ee,re[I])}re=pe}}if(ie.length&&p.set(A,new Ec(ie,!0)),!O.length)continue;const be=[],Y=5+Math.min(n.faces.length>180?10:17,Math.ceil(z*.82));for(let Re=0;Re<Y*4&&be.length<Y;Re++){const de=O[Math.floor(X()*O.length)];if(K&&de.d>.21&&de.d<.65||de.broad>.22&&be.length>=3&&X()<.86)continue;const J=new B().fromArray(c,de.index*3);if(!be.some(re=>re.distanceToSquared(J)<(.138*U)**2)){be.push(J),m.push({p:J,radius:U,rng:X,rock:de.h>.33||X()<.12,pine:de.h>.19||de.broad<-.14});for(let re=0;re<3;re++)l[de.index*3+re]*=.47}}}const b=h.map((A,C)=>A.clone().setLength(Math.max(A.length(),g[C]))),T=new _t;T.setAttribute("position",new Ze(c,3)),T.setAttribute("color",new Ze(l,3)),T.setIndex(u),T.computeVertexNormals();const E=new lt(T,b1(r));E.receiveShadow=E.castShadow=!0,t.add(E),M1(t,m,n.faces.length>180);const M=m1(t,x,p,a,n);return{mesh:E,tileLookup:f,corners:h,supports:b,centers:a,animate:M,sites:x,herds:p.size,treeCount:m.filter(A=>!A.rock).length}}function M1(i,e,t){const n=new Map,s=new ut,o=(r,a,c,l,u,h,f,d,v,g,m)=>{s.position.set(u,h,f).applyQuaternion(l).add(c),s.quaternion.copy(l),s.rotateY(m),s.scale.set(d,v,g),s.updateMatrix(),n.has(r)||n.set(r,[]),n.get(r).push([s.matrix.clone(),a])};for(const{p:r,rng:a,radius:c,rock:l,pine:u}of e){const h=new Wt().setFromUnitVectors(v1,r.clone().normalize()),f=c*(.68+.62*a()),d=_1*a();if(l){o("stone",new Fe(9604473).multiplyScalar(.6+a()),r,h,0,.027*f,0,.101*f,.084*f,.075*f,d);continue}o("trunk",new Fe(5651237),r,h,0,.063*f,0,.018*f,.17*f,.018*f,d);const v=new Fe(u?1200699:a()<.5?4685101:6524978).multiplyScalar(.72+.6*a());for(let g=0;g<3;g++){const m=f*(u?.105-.019*g:.087),p=u?0:(g-1)*f*.047,y=u?.16+.075*g:.154+.06*(g===1);o(u?"fir":"leaf",v.clone().multiplyScalar(.78+.28*g),r,h,p,y*f,0,m,f*(u?.204:.098),m,d+g)}}for(const[r,a]of n){const c=r==="fir"?new ji(1,1,t?8:14):r==="trunk"?new Qt(.7,1,1,6):new Eo(1,r==="leaf"&&!t?1:0);if(r==="leaf"||r==="fir"){const u=c.attributes.position,h=new B;for(let f=0;f<u.count;f++){h.fromBufferAttribute(u,f);const d=Yn(h,2.9);h.multiplyScalar(1+.19*d),r==="fir"&&h.y<0&&(h.y+=.11*Math.sin(5*Math.atan2(h.z,h.x))),u.setXYZ(f,h.x,h.y,h.z)}c.computeVertexNormals()}const l=new wo(c,new xi({roughness:.95}),a.length);a.forEach(([u,h],f)=>{l.setMatrixAt(f,u),l.setColorAt(f,h)}),l.castShadow=l.receiveShadow=!0,i.add(l)}}function b1(i){const e=new xi({vertexColors:!0,roughness:.94});return e.onBeforeCompile=t=>{t.uniforms.tileScale={value:1/i},t.vertexShader=`varying vec3 groundPoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPoint = position;`),t.fragmentShader=`
            varying vec3 groundPoint;
            uniform float tileScale;
            float hashGround(vec3 p) {
                p = fract(p * vec3(.1031,.1030,.0973));
                p += dot(p, p.yzx + 33.33);
                return fract((p.x + p.y) * p.z);
            }
            float grainAt(vec3 p) {
                vec3 i = floor(p), f = fract(p);
                f = f * f * (3. - 2. * f);
                vec3 d = vec3(1.,0.,0.);
                return mix(
                    mix(mix(hashGround(i),hashGround(i+d.xyy),f.x),
                        mix(hashGround(i+d.yxy),hashGround(i+d.xxy),f.x), f.y),
                    mix(mix(hashGround(i+d.yyx),hashGround(i+d.xyx),f.x),
                        mix(hashGround(i+d.yxx),hashGround(i+d.xxx),f.x), f.y), f.z) - .5;
            }
        `+t.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            vec3 g = groundPoint * tileScale;
            float footprint = length(fwidth(g));
            float speckle = grainAt(g*23.)*.38 + grainAt(g*71.)*.51 * (1.-smoothstep(.013,.046,footprint))
                + grainAt(g*164.)*.44 * (1.-smoothstep(.004,.019,footprint));
            diffuseColor.rgb *= 1.+speckle;
        `).replace("#include <normal_fragment_maps>",`
            #include <normal_fragment_maps>
            normal = normalize(normal + vec3(dFdx(speckle),dFdy(speckle),0.) * .48);
        `)},e}const wr=new B(0,1,0);function S1(i,e,t=Vh(i)){if(i.fallout.has(e))return"crater";if(i.silos.has(e))return"silo";const n=t.get(e);return n?n.peaks.has(e)?"peak":n.hills.has(e)?"hill":"grove":"water"}function Ut(i,e,t,n,s,o,r=!0){const a=r?xi:Jt,c=new lt(e,new a(r?{color:t,flatShading:!0}:{color:t}));return c.position.set(n,s,o),i.add(c),c}function Yc(i){i.removeFromParent(),i.traverse(e=>{var t,n;e.isInstancedMesh&&e.dispose(),(t=e.geometry)==null||t.dispose(),(n=e.material)==null||n.dispose()})}function Hs(i,e){const t=i.vertexOwners.get(e);return t===void 0?!1:st(i.connectivity).vertexToFaces[e].every(s=>i.faceOwners.get(s)===t)}function w1(i,e){const s=(r,a,c,l,u)=>Ut(i,new Qt(r,a,c,12),u,0,l,0);s(.52,.61,.2,.17,2108201),s(.5,.54,.12,.268,4742194),s(.46,.48,.045,.334,e),s(.435,.46,.048,.365,2108201),s(.383,.383,.018,.393,527885);for(const r of[-1,1]){Ut(i,new Nn(.12,.18,.52),4742194,r*.49,.29,0),Ut(i,new Nn(.084,.04,.36),2108201,r*.49,.391,0);for(const a of[-1,1])Ut(i,new Qt(.036,.055,.06,8),9016180,r*.48,.402,a*.222);Ut(i,new is(.044,8,5),16726048,r*.49,.415,0,!1)}const o=[];for(const r of[-1,1]){const a=new tn;i.add(a);const c=Ut(a,new Qt(.36,.37,.06,20,1,!1,r<0?Math.PI:0,Math.PI),6715204,0,.421,0);c.position.x=r*.014;for(const l of[-1,1])Ut(a,new Nn(.24,.022,.038),4742194,r*.155,.457,l*.165);for(let l=-2;l<=2;l++){const u=Ut(a,new Nn(.076,.016,.091),l%2?16300328:2108201,r*.078,.471,l*.092);u.rotation.y=r*.46}o.push(a)}return o}function E1(i){const e=new tn;i.add(e);const t=4346208;Ut(e,new Qt(.066,.08,.69,14),t,0,.018,0),Ut(e,new Qt(.073,.073,.047,14),14790210,0,.267,0);const n=new Rc(.107,.066,10,12,Math.PI/2);Ut(e,n,t,.107,.355,0).rotation.z=Math.PI/2;for(const[s,o,r,a]of[[.16,.084,.18,11581881],[.237,.092,.046,2108210],[.263,.072,.01,1004140]])Ut(e,new Qt(o,o,r,16),a,s,.462,0).rotation.z=Math.PI/2;return Ut(e,new is(.018,7,5),13238271,.27,.489,.023,!1),{tube:e,wake:zh(i),root:i,level:1,ripple:1}}function T1(i,e){const t=new Map;function n(o=performance.now()/1e3){const r=Mr(i);for(const[a,c]of t)r.has(a)!==c.rising&&(c.start=o,c.from=c.level,c.rising=r.has(a));for(const a of r){if(t.has(a))continue;const c=E1(e(a));t.set(a,Object.assign(c,{rising:!0,start:o,from:0,level:0}))}}function s(o,r=!1){let a=!1;for(const[c,l]of t){let u=Math.max(0,o-l.start);if(r){const h=(o+1.5+c%4)%10;l.rising=h<6,l.from=l.rising?0:1,u=l.rising?h:h-6}l.level=Jn.lerp(l.from,Number(l.rising),Jn.smoothstep(u,0,.65)),l.tube.visible=l.level>0,l.tube.position.y=-.565*(1-l.level)+.012*Math.sin(o*3+c),l.tube.rotation.y=-.66+.58*Math.sin(o*.83+c),l.ripple=Math.min(1,u/1.18),l.wake(l.ripple),u<1.25?a=!0:!r&&!l.rising&&(Yc(l.root),t.delete(c))}return a}return n(-2),s(0),{scopes:t,updateScopes:n,animateScopes:s}}function A1(i){const e=new tn,t=Vh(i),n=x1(i,t,e),s=new Map,{connectivity:o,players:r,faceOwners:a}=i;function c(l){const u=n.centers[l],h=new tn;return h.position.copy(u),h.quaternion.setFromUnitVectors(wr,u.clone().normalize()),h.scale.setScalar(u.distanceTo(o.vertices[o.faces[l].indices[0]])),e.add(h),h}for(const l of i.silos)s.set(l,w1(c(l),r[a.get(l)].color));return{root:e,doors:s,terrain:n,regions:t,...T1(i,c),dispose:()=>Yc(e)}}function Gh(i,e,t=i.length()){const n=i.clone().normalize(),s=e.clone().normalize(),o=n.angleTo(s),r=new B().crossVectors(n,s);r.lengthSq()<1e-12&&r.crossVectors(n,Math.abs(n.y)<.9?wr:new B(1,0,0)),r.normalize();const a=t/2;return c=>n.clone().applyAxisAngle(r,o*c).multiplyScalar(Jn.lerp(i.length(),e.length(),c)+4*c*(1-c)*a)}function C1(i,e,t,n,s,o,r,a){if(!r)return Promise.resolve();const c=Gh(t,n,s),l=new tn;i.add(l);const u=new tn;l.add(u),u.scale.setScalar(o),Ut(u,new Qt(.09,.105,.47,12),16775660,0,0,0),Ut(u,new ji(.093,.2,12),16728385,0,.33,0),Ut(u,new Qt(.108,.14,.11,12),14562373,0,-.21,0),Ut(u,new ji(.075,.29,10),16759859,0,-.4,0,!1).rotation.x=Math.PI;const h=Array.from({length:24},(v,g)=>{const m=Ut(l,new Cc(o),g%2?13227484:16774623,0,0,0);return m.material.transparent=!0,m.material.depthWrite=!1,m}),f=new Wt().setFromUnitVectors(wr,t.clone().normalize()),d=performance.now();return new Promise(v=>{function g(m){const p=Math.min(1,(m-d)/r),y=Math.max(0,(p-.24)/.76);e==null||e.forEach((S,b)=>{S.position.x=(b?1:-1)*.36*Math.min(1,p/.23)}),u.visible=p>=.24;const _=c(y);u.position.copy(_);const x=c(Math.min(1,y+.002)).sub(c(Math.max(0,y-.002)));u.quaternion.setFromUnitVectors(wr,x.normalize()),a(_,p),h.forEach((S,b)=>{const T=(p-.12-b*.008)/.37;if(S.visible=T>0&&T<1,!S.visible)return;const E=(.12+T*.91)*o;S.position.set(Math.cos(b*2.4)*E,o*(.21+T*(b%3)*.48),Math.sin(b*2.4)*E).applyQuaternion(f).add(t),S.scale.setScalar(.055+T*.25),S.material.opacity=1-T}),p<1?requestAnimationFrame(g):(Yc(l),v())}requestAnimationFrame(g)})}const R1=6;function P1(i,{onHover:e,onSelect:t,canSelect:n=()=>!0}){let s=null;function o(a){return s&&s.id===a.pointerId&&Math.hypot(a.clientX-s.x,a.clientY-s.y)<=R1}function r(){s=null}i.addEventListener("pointerdown",a=>{if(!a.isPrimary||a.button!==0||s||!n()){r();return}s={id:a.pointerId,x:a.clientX,y:a.clientY},a.pointerType==="touch"&&e(a)}),i.addEventListener("pointermove",a=>{s&&!o(a)&&r(),a.pointerType!=="touch"&&e(a)}),i.addEventListener("pointerup",a=>{const c=o(a);r(),c&&n()&&t(a)}),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}function L1({vertices:i,faces:e},t,n){const s=[];let o=i[n];for(let a=t;a;a=a.previous){const c=i[a.v1].clone().lerp(i[a.v2],.5),l=e[a.face].indices,u=new B;for(const h of l)u.add(i[h]);u.divideScalar(l.length),s.push(new Tc(c,u,o)),o=c}const r=new ey;for(const a of s.reverse())r.add(a);return a=>r.getPoint(a<.5?2*a*a:1-2*(1-a)**2)}const ln=Math.PI/2,wt=Math.PI,ht=Math.PI*2;function fc(i){let e=((i+wt)%ht+ht)%ht-wt;return e<-wt&&(e+=ht),e}function ka(i,e=0,t=0){const n=Math.cos(-e),s=Math.sin(-e),o=i.x*n+i.z*s,r=i.y,a=-i.x*s+i.z*n,c=Math.cos(t),l=Math.sin(t),u=o,h=r*c-a*l,f=r*l+a*c;return{x:u,y:h,z:f}}function Is(i){const e=Math.hypot(i.x,i.y,i.z)||1,t=Math.asin(Math.max(-1,Math.min(1,i.y/e)));return{lon:Math.atan2(i.x,i.z),lat:t}}function yn(i,e){const t=Math.max(-ln,Math.min(ln,e)),n=Math.abs(i),s=i<0?-1:1;let o;if(n<1e-9)o=0;else if(n<=ln){const r=.5*(wt*wt/(4*n)+n),a=Math.max(0,r*r-t*t);o=s*(Math.sqrt(a)-(r-n))}else{const r=Math.max(0,ln*ln-t*t);o=s*(Math.sqrt(r)+(n-ln))}return{x:o,y:t}}function I1(i,e=8){const t=i.length;if(t<3)return{fillPolys:[],strokePolys:[],iconAnchors:[],enclosesPole:0};let n=0,s=0,o=0;for(let O=0;O<t;O++)n+=i[O].x,s+=i[O].y,o+=i[O].z;const r=Math.hypot(n,s,o)||1,a={x:n/r,y:s/r,z:o/r},c=i.slice(),l=c[0],u=c[1],h=u.x-l.x,f=u.y-l.y,d=u.z-l.z,v=c[2],g=v.x-l.x,m=v.y-l.y,p=v.z-l.z,y=f*p-d*m,_=d*g-h*p,x=h*m-f*g,S=y*a.x+_*a.y+x*a.z<0,b=O=>{const K=Math.floor(O/e)%t;return S?(2*t-2-K)%t:K};S&&c.reverse();const T=(O,K,ie)=>{for(let fe=0;fe<t;fe++){const H=c[fe],Z=c[(fe+1)%t],se=H.y*Z.z-H.z*Z.y,ue=H.z*Z.x-H.x*Z.z,be=H.x*Z.y-H.y*Z.x;if(se*O+ue*K+be*ie<=1e-7)return!1}return!0},E=T(0,1,0)?1:T(0,-1,0)?-1:0,M=[];for(let O=0;O<t;O++){const K=c[O],ie=c[(O+1)%t];for(let fe=0;fe<e;fe++){const H=fe/e;let Z=K.x+(ie.x-K.x)*H,se=K.y+(ie.y-K.y)*H,ue=K.z+(ie.z-K.z)*H;const be=Math.hypot(Z,se,ue)||1;if(Z/=be,se/=be,ue/=be,Math.hypot(Z,ue)<1e-4){Z+=a.x*.001,se+=a.y*.001,ue+=a.z*.001;const Y=Math.hypot(Z,se,ue)||1;Z/=Y,se/=Y,ue/=Y}M.push(Is({x:Z,y:se,z:ue}))}}const w=M.length;if(E!==0){const O=E>0?ln:-ln;let K=0,ie=-1;for(let Q=0;Q<w;Q++){const oe=M[Q],ye=M[(Q+1)%w],me=Math.abs(ye.lon-oe.lon);me>ie&&(ie=me,K=Q)}const fe=M[K],H=M[(K+1)%w],Z=fe.lon>=0?wt:-wt,se=-Z,ue=fc(H.lon-fe.lon),be=Math.abs(ue)>1e-9?Math.max(0,Math.min(1,(Z-fe.lon)/ue)):.5,Y=fe.lat+be*(H.lat-fe.lat),Re=[{lon:se,lat:Y}];let de=0;for(let Q=0;Q<w;Q++){const oe=M[(K+1+Q)%w];Re.push(oe),de+=oe.lat}Re.push({lon:Z,lat:Y});const J=Re.slice(),re=6;for(let Q=1;Q<=re;Q++){const oe=Q/re;J.push({lon:Z,lat:Y+(O-Y)*oe})}J.push({lon:se,lat:O});for(let Q=1;Q<re;Q++){const oe=Q/re;J.push({lon:se,lat:O+(Y-O)*oe})}const xe=J.map(Q=>yn(Q.lon,Q.lat)),pe=Re.map(Q=>yn(Q.lon,Q.lat)),I=de/w,P=Is(a),q=Math.abs(P.lat)>ln-.16?I*.45+O*.55:P.lat,ee=yn(P.lon,q);return{fillPolys:[xe],strokePolys:[pe],edgeIndices:Array.from({length:w+1},(Q,oe)=>b(K+oe)),iconAnchors:[ee],enclosesPole:E}}const A=[{lon:M[0].lon,lat:M[0].lat}];let C=M[0].lon;for(let O=1;O<w;O++){const K=A[O-1].lon,ie=fc(M[O].lon-M[O-1].lon),fe=K+ie;A.push({lon:fe,lat:M[O].lat}),C+=fe}const L=C/w;let R=0;L>wt?R=-ht:L<-wt&&(R=ht);let D=1/0,U=-1/0;for(let O=0;O<w;O++)A[O].lon+=R,A[O].lon<D&&(D=A[O].lon),A[O].lon>U&&(U=A[O].lon);const k=[0];D<-wt&&k.push(ht),U>wt&&k.push(-ht);const V=Is(a);let F=V.lon;for(;F-(L+R)>wt;)F-=ht;for(;F-(L+R)<-wt;)F+=ht;const z=[],X=[],W=[];for(const O of k){const K=A.map(ie=>yn(ie.lon+O,ie.lat));z.push(K),X.push(K),W.push(yn(F+O,V.lat))}return{fillPolys:z,strokePolys:X,iconAnchors:W,edgeIndices:Array.from({length:w},(O,K)=>b(K)),enclosesPole:0}}function D1(i,e,t,n,s,o,r){i.save(),i.translate(t,n),i.scale(s,s);const a=(l,u,h=0)=>{i.fillStyle=l,i.beginPath(),i.arc(0,h,u,0,ht),i.fill()},c=(l,u,h,f)=>{i.fillStyle=l,i.beginPath(),i.moveTo(u,h-f),i.lineTo(u-f,h+f*.7),i.lineTo(u+f,h+f*.7),i.fill()};if(e==="scope"){const{level:l,ripple:u}=r;u<1&&(i.strokeStyle="rgba(185,243,255,"+(1-u)*.8+")",i.lineWidth=.09,i.beginPath(),i.ellipse(0,.24,.2+u,.09+u*.48,0,.18,4.9),i.stroke()),i.beginPath(),i.rect(-1,-1.5,2,1.8),i.clip(),i.translate(0,1.5*(1-l)),i.lineCap="round",i.lineWidth=.3,i.strokeStyle="#394e5d",i.beginPath(),i.moveTo(-.1,.38),i.lineTo(-.1,-.51),i.quadraticCurveTo(-.1,-.83,.22,-.83),i.lineTo(.58,-.83),i.stroke(),i.fillStyle="#b3c5ce",i.fillRect(.24,-1,.34,.34),i.fillStyle="#0b253e",i.beginPath(),i.ellipse(.58,-.83,.1,.18,0,0,ht),i.fill()}else if(e==="silo"){a("#293632",1),a("#829263",.87),a("#161b16",.74);for(const l of[-1,1]){const u=l*(.32+o*.55);i.fillStyle="#5e713c",i.fillRect(u-.27,-.51,.54,1.02),i.fillStyle="#ffb725";for(const h of[-.32,0,.32])i.fillRect(u-.13,h-.06,.26,.12);i.fillStyle="#ff3b22",i.fillRect(l*.91-.095,-.1,.19,.2)}}else if(e==="crater")a("#aaadb4",1),a("#505665",.81,.08);else if(e==="peak")for(const[l,u,h]of[[-.52,.16,.77],[.51,.09,.86],[0,-.13,1.05]])c("#615f58",l,u,h),c("#e3eff8",l,u-h*.56,h*.44);else if(e==="hill")for(const[l,u,h,f]of[[.28,.15,.86,"#589b39"],[-.28,-.16,.7,"#a7d554"]])i.fillStyle=f,i.beginPath(),i.ellipse(l,u,h,.66*h,-.35,0,ht),i.fill();else e==="grove"&&(c("#164e37",-.33,.04,.68),c("#248448",.35,-.18,.68));i.restore()}class U1{constructor({onVertexClick:e,onTileClick:t,getState:n}){this.onVertexClick=e,this.onTileClick=t,this.getState=n,this.visible=!1,this.centralMeridian=0,this.centerLat=0,this.hoveredVertex=null,this.hoveredFace=null,this.ripples=[],this.flights=[],this._isDragging=!1,this._dragMoved=!1,this._dragStartX=0,this._dragStartY=0,this._dragStartMeridian=0,this._dragStartLat=0,this._projectedVertices=[],this._projectedFaces=[],this._layout={cx:0,cy:0,scale:1},this._createDOM(),this._bindEvents()}_createDOM(){this.container=document.createElement("div"),this.container.id="ortelius-map-container",this.container.style.position="fixed",this.container.style.top="0",this.container.style.left="0",this.container.style.width="100%",this.container.style.height="100%",this.container.style.background="radial-gradient(ellipse at center, #081224 0%, #02040a 100%)",this.container.style.zIndex="500",this.container.style.display="none",this.container.style.userSelect="none",this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.touchAction="none",this.container.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.caption=document.createElement("div"),this.caption.style.position="absolute",this.caption.style.bottom="14px",this.caption.style.left="50%",this.caption.style.transform="translateX(-50%)",this.caption.style.fontFamily="'Press Start 2P', cursive",this.caption.style.fontSize="9px",this.caption.style.color="rgba(255,255,255,0.55)",this.caption.style.pointerEvents="none",this.caption.style.textShadow="1px 1px 0 #000",this.caption.innerText="Ortelius Oval Map  •  Drag to pan globe (←→↑↓)",this.container.appendChild(this.caption),document.body.appendChild(this.container)}_bindEvents(){this.canvas.addEventListener("pointerdown",e=>{var t,n;this.visible&&(this._isDragging=!0,this._dragMoved=!1,this._dragStartX=e.clientX,this._dragStartY=e.clientY,this._dragStartMeridian=this.centralMeridian,this._dragStartLat=this.centerLat,(n=(t=this.canvas).setPointerCapture)==null||n.call(t,e.pointerId))}),this.canvas.addEventListener("pointermove",e=>{if(this.visible){if(this._isDragging){const t=e.clientX-this._dragStartX,n=e.clientY-this._dragStartY;if(Math.hypot(t,n)>6){this._dragMoved=!0;const s=this._layout.scale||100,o=-(t/s)*.9,r=n/s*.9;this.centralMeridian=fc(this._dragStartMeridian+o),this.centerLat=Math.max(-ln,Math.min(ln,this._dragStartLat+r)),this.render();return}}this._updateHover(e.clientX,e.clientY)}}),this.canvas.addEventListener("pointerup",e=>{var s,o;if(!this.visible)return;const t=this._dragMoved;if(this._isDragging=!1,this._dragMoved=!1,(o=(s=this.canvas).releasePointerCapture)==null||o.call(s,e.pointerId),t)return;this._updateHover(e.clientX,e.clientY);const n=this.getState();n!=null&&n.canInteract&&(n.isNukeTargeting||this.hoveredFace!==null?this.hoveredFace!==null&&this.onTileClick&&this.onTileClick(this.hoveredFace):this.hoveredVertex!==null&&this.onVertexClick&&this.onVertexClick(this.hoveredVertex))}),this.canvas.addEventListener("pointerleave",()=>{this.hoveredVertex=null,this.hoveredFace=null,this.visible&&this.render()}),window.addEventListener("resize",()=>{this.visible&&this.render()})}show(){this.visible=!0,this.container.style.display="block",this.render(),this._animateRipples()}hide(){this.visible=!1,this.container.style.display="none",this.hoveredVertex=null,this.hoveredFace=null}toggle(){return this.visible?this.hide():this.show(),this.visible}addRipple(e,t="#ff4444",n=1200){e&&(this.ripples.push({vec3:{x:e.x,y:e.y,z:e.z},color:t,startTime:Date.now(),duration:n}),this.visible&&this._animateRipples())}addFlight(e,t,n=!1){this.flights.push({nuke:n,path:e,startTime:Date.now(),duration:Math.max(100,t)}),this.visible&&this._animateRipples()}_animateRipples(){this._frame||!this.visible||!this.ripples.length&&!this.flights.length||(this._frame=requestAnimationFrame(()=>{this._frame=null,this.render(),this._animateRipples()}))}_toCanvas(e,t){return{cx:this._layout.cx+e*this._layout.scale,cy:this._layout.cy-t*this._layout.scale}}_traceOvalPath(e){e.beginPath();for(let n=0;n<=96;n++){const s=-ln+n/96*wt,o=yn(wt,s),r=this._toCanvas(o.x,o.y);n===0?e.moveTo(r.cx,r.cy):e.lineTo(r.cx,r.cy)}for(let n=0;n<=96;n++){const s=ln-n/96*wt,o=yn(-wt,s),r=this._toCanvas(o.x,o.y);e.lineTo(r.cx,r.cy)}e.closePath()}_pointInPoly(e,t,n){let s=!1;for(let o=0,r=n.length-1;o<n.length;r=o++){const a=n[o].cx,c=n[o].cy,l=n[r].cx,u=n[r].cy;c>t!=u>t&&e<(l-a)*(t-c)/(u-c+1e-9)+a&&(s=!s)}return s}_updateHover(e,t){const n=this.canvas.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=this.getState();if(!r||!r.connectivity)return;let a=!1;if(r.isNukeTargeting){this.canvas.style.cursor="crosshair";let c=null;for(let l=0;l<this._projectedFaces.length;l++){const u=this._projectedFaces[l];for(const h of u.polys)if(this._pointInPoly(s,o,h)){c=u.faceIdx;break}if(c!==null)break}c!==this.hoveredFace&&(this.hoveredFace=c,a=!0),this.hoveredVertex!==null&&(this.hoveredVertex=null,a=!0)}else{const c=Math.max(12,Math.min(24,this._layout.scale*.16)),l=c*c;let u=null,h=l;for(let v=0;v<this._projectedVertices.length;v++){const g=this._projectedVertices[v];if(r.torpedoTargets&&!r.torpedoTargets.has(g.vIdx))continue;const m=s-g.cx,p=o-g.cy,y=m*m+p*p;y<h&&(h=y,u=g.vIdx)}const f=!r.torpedoTargets&&r.canInteract&&this._projectedFaces.find(v=>r.world.silos.has(v.faceIdx)&&r.faceOwners.get(v.faceIdx)===r.playerId&&v.polys.some(g=>this._pointInPoly(s,o,g))),d=f&&h>(c*.52)**2?f.faceIdx:null;d!==null&&(u=null),this.canvas.style.cursor=d!==null||u!==null?"pointer":"grab",u!==this.hoveredVertex&&(this.hoveredVertex=u,a=!0),this.hoveredFace!==d&&(this.hoveredFace=d,a=!0)}a&&this.render()}render(){var D;if(!this.visible)return;const e=this.getState();if(!e||!e.connectivity)return;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o,players:r,aiMoveTrail:a,isNukeTargeting:c}=e,l=window.devicePixelRatio||1,u=this.container.clientWidth||window.innerWidth,h=this.container.clientHeight||window.innerHeight;(this.canvas.width!==Math.floor(u*l)||this.canvas.height!==Math.floor(h*l))&&(this.canvas.width=Math.floor(u*l),this.canvas.height=Math.floor(h*l));const f=this.ctx;f.save(),f.scale(l,l),f.clearRect(0,0,u,h);const d=Math.max(24,u*.04),v=Math.max(88,h*.12),g=Math.max(46,h*.07),m=Math.max(200,u-d*2),p=Math.max(120,h-v-g),y=Math.min(m/ht,p/wt);this._layout={cx:u/2,cy:v+p/2,scale:y},f.save(),this._traceOvalPath(f),f.fillStyle="#031326",f.fill(),f.clip(),f.strokeStyle="rgba(255,255,255,0.08)",f.lineWidth=1;for(const U of[-60,-30,0,30,60]){const k=U*wt/180,V=yn(-wt,k),F=yn(wt,k),z=this._toCanvas(V.x,V.y),X=this._toCanvas(F.x,F.y);f.beginPath(),f.moveTo(z.cx,z.cy),f.lineTo(X.cx,X.cy),f.stroke()}const _=t.vertices,x=t.faces,S=_.map(U=>ka(U,this.centralMeridian,this.centerLat)),b=S.map(U=>Is(U)),T=e.scopes,E=Date.now();this.flights=this.flights.filter(U=>E-U.startTime<U.duration);const M=this.flights.find(U=>U.nuke),w=st(t),A=Math.min(19,Math.max(6,y*.78/Math.sqrt(x.length)));this._projectedFaces=[];for(let U=0;U<x.length;U++){const k=x[U],V=k.indices.map(H=>S[H]),{fillPolys:F,strokePolys:z,iconAnchors:X,edgeIndices:W}=I1(V,8),O=s.get(U);let K;O!==void 0&&r[O]?K=`#${r[O].color.getHexString()}`:e.world.fallout.has(U)?K="#777d88":k.type==="pentagon"?K="#c2b280":K="#006994";const ie=c&&this.hoveredFace===U,fe=[];for(let H=0;H<F.length;H++){const Z=F[H].map(pe=>this._toCanvas(pe.x,pe.y)),se=z[H].map(pe=>this._toCanvas(pe.x,pe.y)),ue=this._toCanvas(X[H].x,X[H].y);fe.push(Z),f.beginPath(),Z.forEach((pe,I)=>{I===0?f.moveTo(pe.cx,pe.cy):f.lineTo(pe.cx,pe.cy)}),f.closePath();const be=O!==void 0,Y=be?"#72a35a":K;f.fillStyle=Y,f.globalAlpha=be?1:.85,f.fill(),f.globalAlpha=1,ie&&(f.fillStyle="rgba(255, 0, 0, 0.35)",f.fill());const Re=w.faceNeighbors[U],de=(pe,I,P)=>{f.beginPath();let q=!1;for(let ee=0;ee<W.length;ee++){const Q=Re[W[ee]].neighbor;if(!pe(Q)){q=!1;continue}const oe=se[ee],ye=se[(ee+1)%se.length];q||f.moveTo(oe.cx,oe.cy),f.lineTo(ye.cx,ye.cy),q=!0}f.lineWidth=P,f.strokeStyle=I,f.stroke()};be&&!ie?(f.save(),f.clip(),de(pe=>!s.has(pe)&&!e.world.fallout.has(pe),"#ffda8a",A*1.1),de(pe=>s.get(pe)!==O,K,6),f.restore(),de(pe=>s.get(pe)===O,Y,1.6)):de(()=>!0,ie?"#ff2222":"rgba(255,255,255,0.45)",ie?3.5:1.1);const J=ue.cx,re=ue.cy,xe=T!=null&&T.has(U)?"scope":S1(e.world,U,e.regions);if(xe!=="water"){const pe=M&&e.launchSource===U?Math.min(1,(E-M.startTime)/(.24*M.duration)):0;D1(f,xe,J,re,A,pe,T==null?void 0:T.get(U))}if(k.type==="pentagon"&&o&&o.has(U)&&o.get(U)!==!1){const pe=Math.max(8,Math.min(14,y*.085)),I=pe*1.65,P=pe*1.5,q=J-I/2,ee=re-P/2,Q=f.createLinearGradient(q,ee,q+I,ee+P);Q.addColorStop(0,"#ff5353"),Q.addColorStop(1,"#911022"),f.fillStyle=Q,f.fillRect(q,ee,I,P),f.strokeStyle="#ffffff",f.lineWidth=1.2,f.strokeRect(q,ee,I,P),f.fillStyle="#850b23",f.fillRect(q,ee+P*.26,I,P*.09),f.fillStyle="#f42c39",f.fillRect(q-1,ee,I+2,P*.26);const oe=Math.max(2.5,pe*.34);f.fillStyle="#ffd700",f.fillRect(J-oe/2,ee,oe,P),f.fillRect(q,re-oe/2,I,oe),f.strokeStyle="#ffd700",f.lineWidth=1.6,f.beginPath(),f.ellipse(J-oe*.9,ee-1.5,oe*.9,oe*.55,-.35,0,ht),f.ellipse(J+oe*.9,ee-1.5,oe*.9,oe*.55,.35,0,ht),f.stroke()}if(ie){const pe=Math.max(10,Math.min(18,y*.1));f.strokeStyle="#ff3333",f.lineWidth=2,f.beginPath(),f.arc(J,re,pe,0,ht),f.moveTo(J-pe*1.4,re),f.lineTo(J+pe*1.4,re),f.moveTo(J,re-pe*1.4),f.lineTo(J,re+pe*1.4),f.stroke(),f.fillStyle="#fff",f.font="bold 10px monospace",f.textAlign="center",f.textBaseline="bottom",f.fillText(Yi(t,U),J,re-pe-3)}}this._projectedFaces.push({faceIdx:U,polys:fe})}this._projectedVertices=[];const C=Math.max(4.5,Math.min(10,y*.055*(_.length<=100?1.15:_.length<=200?.9:.7))),L=new Map;Array.isArray(a)&&a.forEach(U=>{L.set(U.vertexIdx,U)});const R=e.canInteract!==!1;for(let U=0;U<_.length;U++){if(Hs(e.world,U))continue;const{lon:k,lat:V}=b[U],F=yn(k,V),z=this._toCanvas(F.x,F.y);this._projectedVertices.push({vIdx:U,cx:z.cx,cy:z.cy});const X=n.get(U),W=(D=e.torpedoTargets)==null?void 0:D.has(U),O=R&&!c&&this.hoveredVertex===U&&(!e.torpedoTargets||W);X!==void 0&&r[X]?(f.beginPath(),f.arc(z.cx,z.cy,C*(O?1.4:W?1.2:1),0,ht),f.fillStyle=`#${r[X].color.getHexString()}`,f.fill(),f.strokeStyle=O?"#ffffff":W?"#62f3ff":"#111111",f.lineWidth=O||W?2.5:1.5,f.stroke()):!O&&w.vertexToFaces[U].some(ie=>s.has(ie)||e.world.fallout.has(ie))?(f.beginPath(),f.arc(z.cx,z.cy,C*.83,0,ht),f.lineWidth=1.7,f.strokeStyle="#fff4bf",f.stroke()):O?(f.beginPath(),f.arc(z.cx,z.cy,C*1.15,0,ht),f.fillStyle="rgba(200, 200, 200, 0.85)",f.fill(),f.strokeStyle="#ffffff",f.lineWidth=2,f.stroke()):(f.beginPath(),f.arc(z.cx,z.cy,Math.max(2,C*.3),0,ht),f.fillStyle="rgba(255, 255, 255, 0.25)",f.fill()),U===e.suggestedVertex&&(f.beginPath(),f.arc(z.cx,z.cy,C*1.7,0,ht),f.lineWidth=3,f.strokeStyle="#ffed38",f.stroke());const K=L.get(U);if(K){const ie=C*2.25,fe=f.createRadialGradient(z.cx,z.cy,C*.65,z.cx,z.cy,ie);fe.addColorStop(0,"rgba(255, 255, 255, 0.6)"),fe.addColorStop(.55,`${K.color||"#ffffff"}55`),fe.addColorStop(1,"rgba(255, 255, 255, 0)"),f.beginPath(),f.arc(z.cx,z.cy,ie,0,ht),f.fillStyle=fe,f.fill()}}for(const U of this.flights){const k=(E-U.startTime)/U.duration,V=U.nuke?Math.max(0,(k-.24)/.76):k,F=K=>{const ie=ka(U.path(K),this.centralMeridian,this.centerLat),fe=Is(ie),H=yn(fe.lon,fe.lat),Z=this._toCanvas(H.x,H.y);return U.nuke&&(Z.cy-=4*K*(1-K)*y*.5),Z};if(U.nuke&&k<.56){const K=F(0),ie=k/.56;f.fillStyle="rgba(235,240,250,"+(1-ie)*.84+")";for(let fe=0;fe<12;fe++){const H=A*ie*1.35;f.beginPath(),f.arc(K.cx+H*Math.sin(fe*2.4),K.cy+H*Math.cos(fe*2.4),A*ie*.65,0,ht),f.fill()}if(!V)continue}const z=Math.max(0,V-.35),X=16;f.beginPath();let W=null;for(let K=0;K<=X;K++){const ie=z+(V-z)*(K/X),fe=F(ie);!W||Math.hypot(fe.cx-W.cx,fe.cy-W.cy)>y*1.8?f.moveTo(fe.cx,fe.cy):f.lineTo(fe.cx,fe.cy),W=fe}f.strokeStyle=U.nuke?"#ffd06a":"rgba(0, 238, 255, 0.85)",f.lineWidth=3,f.stroke();const O=F(V);if(U.nuke){const K=F(Math.max(0,V-.01));f.save(),f.translate(O.cx,O.cy),f.rotate(Math.atan2(O.cy-K.cy,O.cx-K.cx)),f.fillStyle="#fffaf2",f.fillRect(-9,-4,16,8),f.fillStyle="#e53832",f.fillRect(-11,-5,4,10),f.beginPath(),f.moveTo(7,-4),f.lineTo(15,0),f.lineTo(7,4),f.fill(),f.restore();continue}f.beginPath(),f.arc(O.cx,O.cy,6,0,ht),f.fillStyle="#ffffff",f.fill(),f.strokeStyle="#00eeff",f.lineWidth=3,f.stroke()}this.ripples=this.ripples.filter(U=>E-U.startTime<U.duration);for(const U of this.ripples){const k=(E-U.startTime)/U.duration,V=ka(U.vec3,this.centralMeridian,this.centerLat),F=Is(V),z=yn(F.lon,F.lat),X=this._toCanvas(z.x,z.y);f.beginPath(),f.arc(X.cx,X.cy,8+k*y*.45,0,ht),f.strokeStyle=U.color,f.globalAlpha=1-k,f.lineWidth=4*(1-k)+1,f.stroke(),f.globalAlpha=1}f.restore(),this._traceOvalPath(f),f.strokeStyle=c?"#ff3333":"rgba(255,255,255,0.65)",f.lineWidth=c?3:2,f.stroke(),f.restore()}}class N1{constructor({gameLogger:e,getContext:t}){this.gameLogger=e,this.getContext=t,this.isOpen=new URLSearchParams(window.location.search).get("debug")==="1",this._createDOM()}_createDOM(){this.panel=document.createElement("div"),this.panel.id="game-log-panel",this.panel.style.position="fixed",this.panel.style.bottom="calc(var(--control-height, 52px) + 16px + env(safe-area-inset-bottom))",this.panel.style.left="12px",this.panel.style.width="min(460px, calc(100vw - 24px))",this.panel.style.height="min(220px, 54dvh)",this.panel.style.background="rgba(10, 12, 22, 0.88)",this.panel.style.border="2px solid rgba(255,255,255,0.6)",this.panel.style.borderRadius="6px",this.panel.style.boxShadow="4px 4px 0px #000",this.panel.style.color="#fff",this.panel.style.fontFamily="monospace",this.panel.style.fontSize="12px",this.panel.style.zIndex="3200",this.panel.style.display="none",this.panel.style.flexDirection="column",this.panel.style.pointerEvents="auto";const e=document.createElement("div");e.style.display="flex",e.style.justifyContent="space-between",e.style.alignItems="center",e.style.padding="6px 10px",e.style.background="rgba(255,255,255,0.08)",e.style.borderBottom="1px solid rgba(255,255,255,0.2)";const t=document.createElement("span");t.innerText="GAME LOG",t.style.fontFamily="'Press Start 2P', cursive",t.style.fontSize="10px",t.style.color="#ffcc00",e.appendChild(t);const n=document.createElement("div");n.style.display="flex",n.style.gap="6px";const s=document.createElement("button");s.innerText="JSON",s.title="Download full game log as JSON",s.style.background="#205080",s.style.color="#fff",s.style.border="1px solid #fff",s.style.padding="3px 8px",s.style.fontSize="10px",s.style.fontFamily="monospace",s.style.cursor="pointer",s.onclick=()=>this.downloadJson(),n.appendChild(s);const o=document.createElement("button");o.innerText="×",o.title="Close log",o.style.background="#444",o.style.color="#fff",o.style.border="1px solid #fff",o.style.padding="2px 7px",o.style.fontSize="12px",o.style.cursor="pointer",o.onclick=()=>this.setOpen(!1),n.appendChild(o),e.appendChild(n),this.panel.appendChild(e),this.list=document.createElement("div"),this.list.style.flex="1",this.list.style.overflowY="auto",this.list.style.padding="6px 10px",this.list.style.lineHeight="1.45",this.panel.appendChild(this.list),document.body.appendChild(this.panel)}setOpen(e){this.isOpen=e,this.panel.style.display=this.isOpen?"flex":"none",this.isOpen&&this.render()}toggle(){return this.setOpen(!this.isOpen),this.isOpen}downloadJson(){const e={gameId:this.gameLogger.gameId,startedAt:this.gameLogger.startedAt,exportedAt:new Date().toISOString(),status:this.gameLogger.status,config:this.gameLogger.config,players:this.gameLogger.players,summary:this.gameLogger.summary,events:[...this.gameLogger.getHistory()].reverse().map(o=>({...o,timestamp:o.timestamp instanceof Date?o.timestamp.toISOString():o.timestamp}))},t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=`${this.gameLogger.gameId||"land-game-log"}.json`,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}render(){var o;if(!this.isOpen){this.panel.style.display="none";return}this.panel.style.display="flex";const e=this.getContext(),t=e&&e.players||[],n=e?e.connectivity:null,s=this.gameLogger.getHistory();this.list.innerHTML="";for(let r=0;r<Math.min(s.length,80);r++){const a=s[r],c=document.createElement("div");c.style.marginBottom="2px";const l=a.timestamp instanceof Date?a.timestamp.toLocaleTimeString([],{hour12:!1}):"";let u="System",h="aaaaaa",f="";if(a.playerIndex!==null&&t.length>0){const m=t.find(p=>p.id===a.playerIndex);m&&(h=m.color.getHexString(),u=`P${m.id+1}`,m.type==="human"&&m.name&&(u+=" "+m.name),m.type==="ai"&&(f=` (AI-${m.difficulty||"?"})`))}let d="";a.action==="CAPTURE_LAND"&&a.details&&a.details.tileId!==void 0?d=`[${Yi(n,a.details.tileId)}]`:["BOMB_TRIGGERED","NUKE_STRIKE","MYSTERY_BOX","SUBMARINE_CAPTURED","PERISCOPE","SILO_CAPTURED"].includes(a.action)&&a.targetIndex!==null?d=`[${Yi(n,a.targetIndex)}]`:a.targetIndex!==null&&(d=`[${ch(n,a.targetIndex)}]`);let v="";const g=a.details||{};if(g.message?v+=g.message:g.result&&(v+=g.result),a.action==="GAME_START"&&g.mapSize&&(v+=`Map:${g.mapSize}`),g.destroyedPucks!==void 0){const m=(o=g.losses)==null?void 0:o.map((p,y)=>p?"P"+(y+1)+" −"+p:"").filter(Boolean);v=g.destroyedPucks+(g.destroyedPucks===1?" puck":" pucks"),m!=null&&m.length&&(v+=" ("+m.join(", ")+")"),v+=a.action==="TORPEDO_STRIKE"?" • Land intact":" • "+g.destroyedTiles+(g.destroyedTiles===1?" tile lost":" tiles lost"),a.action==="NUKE_STRIKE"&&(v+=" • Fallout")}a.action==="GAME_OVER"&&(g.winner!==-1&&g.winner!==void 0?v+=`Winner:P${g.winner+1} (${g.scores?g.scores.join("-"):""})`:g.ties&&g.ties.length>0&&(v+=`Tie (${g.scores?g.scores.join("-"):""})`)),c.innerHTML=`<span style="color:#777">T${a.turn} ${l}</span> <span style="color:#${h};font-weight:bold">${un(u+f)}</span>: <span style="color:#eee">${a.action}</span> <span style="color:#ffcc00">${d}</span> <span style="color:#9ad">${un(v)}</span>`,this.list.appendChild(c)}this.list.scrollTop=0}}function O1(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=64/2,s=t.createRadialGradient(n,n,n*.15,n,n,n);return s.addColorStop(0,"rgba(255, 255, 255, 0.75)"),s.addColorStop(.45,"rgba(255, 255, 255, 0.32)"),s.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=s,t.fillRect(0,0,64,64),new k_(e)}class F1{constructor(e){this.parentGroup=e,this.meshesByVertex=new Map,this.entries=[],this._glowTexture=null}_getTexture(){return this._glowTexture||(this._glowTexture=O1()),this._glowTexture}clear(){for(const e of this.meshesByVertex.values())this.parentGroup.remove(e),e.geometry.dispose(),e.material.dispose();this.meshesByVertex.clear(),this.entries=[]}removeMove(e){const t=this.meshesByVertex.get(e);t&&(this.parentGroup.remove(t),t.geometry.dispose(),t.material.dispose(),this.meshesByVertex.delete(e)),this.entries=this.entries.filter(n=>n.vertexIdx!==e)}clearPlayer(e){const t=[];for(const n of this.entries)if(n.playerId===e){const s=this.meshesByVertex.get(n.vertexIdx);s&&(this.parentGroup.remove(s),s.geometry.dispose(),s.material.dispose(),this.meshesByVertex.delete(n.vertexIdx))}else t.push(n);this.entries=t}addMove(e,t,n,s="#ffffff",o=.04,r=null){if(this.removeMove(e),this.entries.push({vertexIdx:e,step:n,color:s,playerId:r}),!t)return;const a=Math.max(.06,o*4.8),c=new So(a,a),l=new Jt({map:this._getTexture(),color:new Fe(s),transparent:!0,opacity:.65,blending:ho,depthWrite:!1,side:Bt}),u=new lt(c,l),h=t.clone().normalize();u.quaternion.setFromUnitVectors(new B(0,0,1),h),u.position.copy(t).add(h.clone().multiplyScalar(o*.25)),this.parentGroup.add(u),this.meshesByVertex.set(e,u)}getEntries(){return this.entries}}const B1=Object.freeze({Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5}),yf=["#ff3333","#33ff33","#3333ff","#ffff33","#33ffff","#ff33ff","#ff8800","#8833ff"],za=new Map;function k1(i,e){const t=String(i??2026).trim();return/^-?\d+$/.test(t)?String(Number(t)+e):`${t||"seed"}-${e+1}`}function z1(i="Small"){const t=new rh(2,B1[i]??1).userData.connectivity;return{connectivity:t,graph:st(t)}}function V1({mapSize:i="Small",movesPerTurn:e=3,strategies:t=["hard","medium"],difficulties:n=null,seed:s=null,budgetMs:o=Ao,label:r="",collectLog:a=!0}={}){const c=Array.isArray(n)&&n.length>0?n:t;za.has(i)||za.set(i,z1(i));const{connectivity:l,graph:u}=za.get(i),h=new Map,f=new Map,d=new Map;l.faces.forEach((Z,se)=>{Z.type==="pentagon"&&d.set(se,se)});const v=s!=null&&String(s)!=="",g=v?s:Math.random(),m=vi(`${g}|engine`),p=c.map((Z,se)=>vi(`${g}|seat:${se}|strategy:${Z}`)),y=c.map((Z,se)=>({id:se,name:`P${se+1} (${li(Z)})`,type:"ai",difficulty:Z,strategyId:Z,color:yf[se%yf.length],lastPuckIndex:null,torpedoes:0,nextTurnPenalty:0})),_=new Array(y.length).fill(0);let x=0;const S=console.log;console.log=()=>{};let b=null;const T={version:qc,ruleset:jc,mapSize:i,totalFaces:u.faceCount,totalVertices:u.vertexCount,maxMoves:e,source:"ai-tournament",seed:v?String(s):null,budgetMs:o,label:r};a&&(b=new kh,b.reset(T,y),b.log(null,"GAME_START",null,T));const E=(Z,se,ue=null,be={})=>{b&&b.log(Z,se,ue,be)};let M=0,w=1,A=null,C=0,L="turn_cap",R=-1,D=[];const U={},k=y.map(()=>({totalMs:0,count:0})),V=new Array(y.length).fill(0),F=new Array(y.length).fill(0),z=new Array(y.length).fill(0),X=new Array(y.length).fill(0),W=(Z,se,ue)=>{k[Z].totalMs+=ue,k[Z].count++,U[se]||(U[se]={totalMs:0,count:0}),U[se].totalMs+=ue,U[se].count++},O=Oc({connectivity:l,vertexOwners:h,faceOwners:f,mysteryBoxData:d,players:y,scores:_,rng:m,log:E}),K=Math.max(120,u.vertexCount*2);let ie=!1;try{for(let Z=1;Z<=K&&!ie;Z++){w=Z;const se=y[M];Z>1&&(b&&b.incrementTurn(),E(se,"TURN_START"),ph(O));let ue=0;const be=fh(e,se.nextTurnPenalty||0);let Y=be.maxMoves;for(se.nextTurnPenalty=be.remainingPenalty;ue<Y&&!ie;){const Re=xh(se.strategyId,{connectivity:l,world:O,vertexOwners:h,faceOwners:f,mysteryBoxData:d,playerId:se.id,difficulty:se.strategyId,movesRemaining:Y-ue,players:y,scores:_,rng:p[se.id],budgetMs:o});W(se.id,se.strategyId,Re.durationMs);let de=Re.move;if(!Re.isLegal){V[se.id]++;const J=Dr(l,h,f,se.id);J.emptyVertices.length>0?de=J.emptyVertices[0]:J.stealableVertices.length>0?de=J.stealableVertices[0]:de=-1}if(typeof de=="object"){_h(O,se.id,de),de.type==="nuke"&&z[se.id]++;const J=Gi(O);J.isGameOver&&(ie=!0,R=J.winnerId,D=J.tiePlayers,L=J.reason),x=0;continue}if(de===-1){x++;const J=Mi(l,h,f,O.fallout);E(se,J?"PASS":"NO_MOVES",null,{message:J?"Passed":"No valid moves available"});const re=Gi(O,x);re.isGameOver&&(ie=!0,R=re.winnerId,D=re.tiePlayers,L=re.reason);break}if(h.has(de)){const J=h.get(de);if(J!==se.id&&!xr(l,de,J,f))h.delete(de),x=0,ue++,E(se,"TAKEOVER",de,{victimId:J});else break}else{h.set(de,se.id),se.lastPuckIndex=de,x=0,ue++,E(se,"PLACE",de);const J=lh(l,h,f,se.id,O.fallout),re=J.capturedComponents&&J.capturedComponents.length>0?J.capturedComponents:J.capturedFaces.length>0?[J.capturedFaces]:[];let xe=0;for(const I of re){if(ie)break;for(const P of I){if(ie)break;const q=gh(O,se.id,P);if(!q)continue;xe++;const{reward:ee}=q;if(!ee||ee.type==="BOMB")continue;const Q={result:ee.type,message:ee.message};if(ee.type==="PENALTY"){const oe=uh(ue,Y,-ee.moveDelta);Y=oe.newMaxMoves,se.nextTurnPenalty+=oe.carryover,Object.assign(Q,{appliedNow:oe.appliedNow,carryover:oe.carryover})}else ee.type==="BONUS"?Y+=ee.moveDelta:ee.type==="NUKE"&&F[se.id]++;E(se,"MYSTERY_BOX",P,Q)}if(_[se.id]>=$i(O))break}xe>0&&(A===null&&(A=Z),xe>C&&(C=xe),xe>=2&&X[se.id]++);const pe=Gi(O,x);pe.isGameOver&&(ie=!0,R=pe.winnerId,D=pe.tiePlayers,L=pe.reason)}}M=(M+1)%y.length}if(!ie){let Z=-1,se=[];_.forEach((ue,be)=>{ue>Z?(Z=ue,se=[be]):ue===Z&&se.push(be)}),se.length===1?R=se[0]:D=se}E(null,"GAME_OVER",null,{winner:R,ties:D,scores:[..._],reason:L,winThreshold:$i(O),fallout:[...O.fallout]})}finally{console.log=S}const fe=L==="turn_cap";return{record:b?{gameId:b.gameId,startedAt:b.startedAt,updatedAt:new Date().toISOString(),status:"completed",config:b.config,players:b.players,summary:{...b.summary,reason:L,isTurnCapped:fe,firstCaptureTurn:A,maxMultiCapture:C,silosBuiltByPlayer:F,nukesFiredByPlayer:z,multiCapByPlayer:X,illegalMovesByPlayer:V},events:[...b.getHistory()].reverse().map(Z=>({...Z,timestamp:Z.timestamp instanceof Date?Z.timestamp.toISOString():Z.timestamp}))}:null,metrics:{winner:R,ties:D,scores:[..._],turns:b?b.turnNumber:w,firstCaptureTurn:A,maxMultiCapture:C,endReason:L,isTurnCapped:fe,seed:v?String(s):null,strategies:[...c],moveTimesByDiff:U,moveTimesByStrategy:U,moveTimesByPlayer:k,illegalMovesByPlayer:V,silosBuiltByPlayer:F,nukesFiredByPlayer:z,multiCapByPlayer:X}}}function Hh({entrants:i=[],baseSeed:e=2026,seedPairsPerMatchup:t=2,mapSize:n="Small",movesPerTurn:s=3,budgetMs:o=Ao}={}){const r=[],a=new Set;for(const f of i)!f||a.has(f)||(a.add(f),r.push(f));const c=Math.max(1,Math.floor(Number(t)||1)),l=[];let u=0,h=0;for(let f=0;f<r.length;f++)for(let d=f+1;d<r.length;d++){const v=r[f],g=r[d];for(let m=0;m<c;m++){const p=k1(e,m);l.push({gameIndex:u++,matchupIndex:h,pairIndex:m,seed:p,seatOrder:"normal",strategies:[v,g],mapSize:n,movesPerTurn:s,budgetMs:o,label:`rr_${h+1}_p${m+1}_ab`}),l.push({gameIndex:u++,matchupIndex:h,pairIndex:m,seed:p,seatOrder:"swapped",strategies:[g,v],mapSize:n,movesPerTurn:s,budgetMs:o,label:`rr_${h+1}_p${m+1}_ba`})}h++}return l}function Va(i,e=[]){var l,u;const t=new Map,n={},s=h=>{if(!t.has(h)){const f=ss(h);t.set(h,{id:h,name:f?f.name:li(h),kind:f?f.kind:"model",games:0,wins:0,draws:0,losses:0,points:0,winRate:0,totalTerritory:0,meanTerritory:0,totalMoveMs:0,totalMoves:0,meanMoveMs:0,turnCappedGames:0,illegalMoves:0})}return n[h]||(n[h]={}),t.get(h)};for(const h of i)s(h);const o=[];let r=0,a=0;for(const h of e){const f=h.spec,d=h.metrics,[v,g]=f.strategies,m=s(v),p=s(g),y=d.winner===-1,_=!!(d.isTurnCapped||d.endReason==="turn_cap");_&&r++,y&&a++;const x=(M,w,A)=>{var U,k;const C=d.winner===A,L=!y&&!C;M.games++,C?(M.wins++,M.points+=1):y?(M.draws++,M.points+=.5):L&&M.losses++,M.totalTerritory+=d.scores[A]||0;const R=(U=d.moveTimesByPlayer)==null?void 0:U[A];R&&(M.totalMoveMs+=R.totalMs,M.totalMoves+=R.count),_&&M.turnCappedGames++,M.illegalMoves+=((k=d.illegalMovesByPlayer)==null?void 0:k[A])||0,n[M.id][w]||(n[M.id][w]={games:0,wins:0,draws:0,losses:0,territoryFor:0,territoryAgainst:0,turnCapped:0});const D=n[M.id][w];D.games++,C?D.wins++:y?D.draws++:D.losses++,D.territoryFor+=d.scores[A]||0,D.territoryAgainst+=d.scores[1-A]||0,_&&D.turnCapped++};x(m,g,0),x(p,v,1);const S=((l=d.moveTimesByPlayer)==null?void 0:l[0])||{totalMs:0,count:0},b=((u=d.moveTimesByPlayer)==null?void 0:u[1])||{totalMs:0,count:0},T=S.count>0?S.totalMs/S.count:0,E=b.count>0?b.totalMs/b.count:0;o.push({gameIndex:f.gameIndex,pairIndex:f.pairIndex,seed:f.seed,seatOrder:f.seatOrder,seat0Id:v,seat0Name:m.name,seat1Id:g,seat1Name:p.name,scores:[...d.scores],winnerSeat:d.winner,winnerId:d.winner===0?v:d.winner===1?g:null,winnerName:d.winner===0?m.name:d.winner===1?p.name:"Draw",isDraw:y,turns:d.turns,endReason:d.endReason,isTurnCapped:_,meanMoveMsBySeat:[T,E],illegalMovesBySeat:[...d.illegalMovesByPlayer||[0,0]]})}return{standings:Array.from(t.values()).map(h=>({...h,winRate:h.games>0?h.wins/h.games:0,meanTerritory:h.games>0?h.totalTerritory/h.games:0,meanMoveMs:h.totalMoves>0?h.totalMoveMs/h.totalMoves:0})).sort((h,f)=>f.points!==h.points?f.points-h.points:f.meanTerritory!==h.meanTerritory?f.meanTerritory-h.meanTerritory:f.wins!==h.wins?f.wins-h.wins:h.losses!==f.losses?h.losses-f.losses:h.id.localeCompare(f.id)),matches:o,headToHead:n,totals:{completedGames:o.length,turnCappedGames:r,draws:a}}}async function G1({entrants:i=[],mapSize:e="Small",movesPerTurn:t=3,baseSeed:n=2026,seedPairsPerMatchup:s=2,budgetMs:o=Ao,collectLogs:r=!1,onProgress:a=null,signal:c=null}={}){const l=Hh({entrants:i,baseSeed:n,seedPairsPerMatchup:s,mapSize:e,movesPerTurn:t,budgetMs:o}),u=[],h=l.length,f=()=>new Promise(g=>setTimeout(g,0));for(let g=0;g<l.length&&!(c&&c.aborted);g++){const m=l[g];if(a&&a({phase:"running",completed:g,total:h,currentSpec:m,summary:Va(i,u)}),await f(),c&&c.aborted)break;const{record:p,metrics:y}=V1({mapSize:m.mapSize,movesPerTurn:m.movesPerTurn,strategies:m.strategies,seed:m.seed,budgetMs:m.budgetMs,label:m.label,collectLog:r});u.push({spec:m,metrics:y,record:p}),a&&a({phase:"match_complete",completed:u.length,total:h,currentSpec:m,lastMatch:u[u.length-1],summary:Va(i,u)})}const d=Va(i,u),v={aborted:!!(c&&c.aborted),config:{version:qc,ruleset:jc,entrants:[...i],mapSize:e,movesPerTurn:t,baseSeed:String(n),seedPairsPerMatchup:s,budgetMs:o,scheduledGames:h},...d,records:r?u.map(g=>g.record).filter(Boolean):[]};return a&&a({phase:v.aborted?"aborted":"done",completed:u.length,total:h,currentSpec:null,summary:d}),v}function H1(i,e){return e||i==="turn_cap"?'<span class="tourn-badge-cap">TURN CAP</span>':un({majority:"Majority",board_full:"Board Full",no_moves:"No Moves",all_faces:"All Tiles"}[i]||i||"Done")}class W1{constructor(){this.overlay=null,this.worker=null,this.abortController=null,this.isRunning=!1,this.lastResult=null,this.selectedIds=new Set,this._ensureStyles()}_ensureStyles(){if(document.getElementById("tournament-modal-styles"))return;const e=document.createElement("style");e.id="tournament-modal-styles",e.textContent=`
            #tournament-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.88);
                z-index: 4500;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                box-sizing: border-box;
                pointer-events: auto;
            }
            .tourn-panel {
                background: #141821;
                border: 2px solid #ffffff;
                box-shadow: 6px 6px 0px #000000;
                color: #ffffff;
                width: min(960px, 96vw);
                max-height: 92vh;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: monospace;
            }
            .tourn-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 14px 18px;
                border-bottom: 2px solid #333c4d;
                background: #0d1017;
            }
            .tourn-title {
                font-family: 'Press Start 2P', cursive;
                font-size: 14px;
                color: #ffcc00;
                text-shadow: 2px 2px 0 #000;
                margin: 0;
            }
            .tourn-body {
                padding: 16px 18px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 16px;
            }
            .tourn-section {
                background: #1c2230;
                border: 1px solid #3c465c;
                padding: 12px 14px;
            }
            .tourn-section-title {
                font-family: 'Press Start 2P', cursive;
                font-size: 10px;
                color: #ffcc00;
                margin: 0 0 10px 0;
                text-transform: uppercase;
            }
            .tourn-entrants-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
                gap: 8px;
            }
            .tourn-entrant-item {
                display: flex;
                align-items: center;
                gap: 8px;
                background: #10141d;
                border: 1px solid #48546e;
                padding: 8px 10px;
                cursor: pointer;
                font-size: 12px;
                user-select: none;
            }
            .tourn-entrant-item:hover {
                border-color: #ffffff;
            }
            .tourn-entrant-item input {
                accent-color: #ffcc00;
                width: 15px;
                height: 15px;
                margin: 0;
            }
            .tourn-kind-tag {
                margin-left: auto;
                font-size: 10px;
                padding: 2px 5px;
                border-radius: 3px;
                background: #28334a;
                color: #9bb4e0;
            }
            .tourn-kind-tag.model {
                background: #2a3d24;
                color: #88ff88;
            }
            .tourn-controls-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 10px;
                margin-top: 12px;
            }
            .tourn-field label {
                display: block;
                font-family: 'Press Start 2P', cursive;
                font-size: 8px;
                color: #b7c4dc;
                margin-bottom: 6px;
                text-align: left;
            }
            .tourn-field select,
            .tourn-field input {
                width: 100%;
                height: 36px;
                background: #0d1017;
                color: #ffffff;
                border: 2px solid #ffffff;
                padding: 4px 8px;
                font-family: monospace;
                font-size: 13px;
                box-sizing: border-box;
                border-radius: 0;
            }
            .tourn-meta-row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                margin-top: 12px;
                font-size: 12px;
                color: #b7c4dc;
            }
            .tourn-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .tourn-btn {
                font-family: 'Press Start 2P', cursive;
                font-size: 10px;
                padding: 10px 14px;
                border: 2px solid #ffffff;
                background: #333c4d;
                color: #ffffff;
                cursor: pointer;
                box-shadow: 3px 3px 0 #000;
                text-transform: uppercase;
            }
            .tourn-btn:hover:not(:disabled) {
                background: #47556e;
            }
            .tourn-btn:disabled {
                opacity: 0.45;
                cursor: not-allowed;
            }
            .tourn-btn.primary {
                background: #d6222a;
            }
            .tourn-btn.primary:hover:not(:disabled) {
                background: #ff3b44;
            }
            .tourn-btn.danger {
                background: #8a2c00;
            }
            .tourn-progress-bar-wrap {
                width: 100%;
                height: 14px;
                background: #0b0e14;
                border: 1px solid #596784;
                margin-top: 8px;
                overflow: hidden;
            }
            .tourn-progress-bar-fill {
                height: 100%;
                width: 0%;
                background: #ffcc00;
                transition: width 0.12s linear;
            }
            .tourn-table-wrap {
                overflow-x: auto;
                max-height: 290px;
                overflow-y: auto;
            }
            .tourn-table {
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
            }
            .tourn-table th,
            .tourn-table td {
                padding: 6px 8px;
                border-bottom: 1px solid #2e374a;
                text-align: left;
                white-space: nowrap;
            }
            .tourn-table th {
                position: sticky;
                top: 0;
                background: #10141d;
                color: #ffcc00;
                font-size: 11px;
            }
            .tourn-table tr.is-turn-cap {
                background: rgba(255, 136, 0, 0.12);
            }
            .tourn-badge-cap {
                display: inline-block;
                padding: 2px 5px;
                background: #ff8800;
                color: #000000;
                font-weight: bold;
                font-size: 10px;
                border-radius: 2px;
            }
            .tourn-badge-illegal {
                display: inline-block;
                padding: 1px 4px;
                background: #ff3333;
                color: #ffffff;
                font-weight: bold;
                font-size: 10px;
                margin-left: 4px;
            }
            .tourn-empty {
                color: #8f9bb3;
                font-size: 12px;
                padding: 8px 0;
            }
        `,document.head.appendChild(e)}_initDefaultSelections(){const e=co();this.selectedIds.clear();for(const t of e)(t.kind==="model"||t.id==="hard")&&this.selectedIds.add(t.id);this.selectedIds.size<2&&this.selectedIds.add("medium")}_ensureOverlay(){if(!this.overlay){this.overlay=document.createElement("div"),this.overlay.id="tournament-overlay",this.overlay.innerHTML=`
            <div class="tourn-panel" role="dialog" aria-label="AI Tournament">
                <div class="tourn-header">
                    <h2 class="tourn-title">AI Round-Robin Tournament</h2>
                    <button id="tourn-close-btn" class="tourn-btn">Close</button>
                </div>
                <div class="tourn-body">
                    <div class="tourn-section">
                        <div class="tourn-section-title">Entrants &amp; Settings</div>
                        <div id="tourn-entrants" class="tourn-entrants-grid"></div>
                        <div id="tourn-roster-note" style="margin-top:8px; font-size:11px; color:#8f9bb3;"></div>
                        <div class="tourn-controls-grid">
                            <div class="tourn-field">
                                <label for="tourn-map-size">Map Size</label>
                                <select id="tourn-map-size">
                                    <option value="Small" selected>Small (42)</option>
                                    <option value="Medium">Medium (92)</option>
                                    <option value="Large">Large (162)</option>
                                    <option value="Extra-Large">Extra-Large (252)</option>
                                    <option value="XXL">XXL (362)</option>
                                </select>
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-moves">Moves / Turn</label>
                                <input id="tourn-moves" type="number" min="1" max="9" value="3">
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-seed">Base Seed</label>
                                <input id="tourn-seed" type="text" value="2026">
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-seed-pairs">Seed Pairs / Matchup</label>
                                <input id="tourn-seed-pairs" type="number" min="1" max="20" value="2">
                            </div>
                        </div>
                        <div class="tourn-meta-row">
                            <div id="tourn-schedule-info"></div>
                            <div class="tourn-actions">
                                <button id="tourn-run-btn" class="tourn-btn primary">Run Tournament</button>
                                <button id="tourn-stop-btn" class="tourn-btn danger" disabled>Stop</button>
                                <button id="tourn-export-btn" class="tourn-btn" disabled>Export JSON</button>
                            </div>
                        </div>
                        <div id="tourn-status-text" style="margin-top:10px; font-size:12px; color:#d7e2f5;">Ready.</div>
                        <div class="tourn-progress-bar-wrap">
                            <div id="tourn-progress-fill" class="tourn-progress-bar-fill"></div>
                        </div>
                    </div>

                    <div class="tourn-section">
                        <div class="tourn-section-title">Your tournament rankings</div>
                        <p style="margin:0 0 10px; font-size:13px">
                            <a href="results/" target="_blank" rel="noopener" style="color:#8fe6ff">View published bot standings ↗</a>
                        </p>
                        <div id="tourn-rankings" class="tourn-table-wrap">
                            <div class="tourn-empty">Run a tournament to see standings.</div>
                        </div>
                    </div>

                    <div class="tourn-section">
                        <div class="tourn-section-title">Match Outcomes</div>
                        <div id="tourn-matches" class="tourn-table-wrap">
                            <div class="tourn-empty">No matches completed yet.</div>
                        </div>
                    </div>
                </div>
            </div>
        `,document.body.appendChild(this.overlay),this.overlay.querySelector("#tourn-close-btn").addEventListener("click",()=>this.close()),this.overlay.querySelector("#tourn-run-btn").addEventListener("click",()=>this.startRun()),this.overlay.querySelector("#tourn-stop-btn").addEventListener("click",()=>this.stopRun()),this.overlay.querySelector("#tourn-export-btn").addEventListener("click",()=>this.exportJson());for(const e of["tourn-map-size","tourn-moves","tourn-seed","tourn-seed-pairs"])this.overlay.querySelector(`#${e}`).addEventListener("input",()=>this._updateSchedulePreview())}}_renderEntrants(){const e=this.overlay.querySelector("#tourn-entrants"),t=this.overlay.querySelector("#tourn-roster-note"),n=co(),s=kc(),o=new Set(n.map(r=>r.id));for(const r of[...this.selectedIds])o.has(r)||this.selectedIds.delete(r);this.selectedIds.size===0&&this._initDefaultSelections(),e.innerHTML="";for(const r of n){const a=document.createElement("label");a.className="tourn-entrant-item";const c=document.createElement("input");c.type="checkbox",c.value=r.id,c.checked=this.selectedIds.has(r.id),c.disabled=this.isRunning,c.addEventListener("change",()=>{c.checked?this.selectedIds.add(r.id):this.selectedIds.delete(r.id),this._updateSchedulePreview()});const l=document.createElement("span");l.textContent=r.name;const u=document.createElement("span");u.className=`tourn-kind-tag ${r.kind==="model"?"model":""}`,u.textContent=r.kind==="model"?"MODEL":"BUILT-IN",a.appendChild(c),a.appendChild(l),a.appendChild(u),e.appendChild(a)}t.textContent=`Installed model bots: ${s.length} / ${Ur.length}. Unfinished bots stay hidden until installed.`,this._updateSchedulePreview()}_readConfig(){const e=co().filter(r=>this.selectedIds.has(r.id)).map(r=>r.id),t=this.overlay.querySelector("#tourn-map-size").value||"Small",n=Math.max(1,Math.min(9,parseInt(this.overlay.querySelector("#tourn-moves").value,10)||3)),s=this.overlay.querySelector("#tourn-seed").value.trim()||"2026",o=Math.max(1,Math.min(20,parseInt(this.overlay.querySelector("#tourn-seed-pairs").value,10)||2));return{entrants:e,mapSize:t,movesPerTurn:n,baseSeed:s,seedPairsPerMatchup:o,budgetMs:Ao}}_updateSchedulePreview(){const e=this._readConfig(),t=this.overlay.querySelector("#tourn-schedule-info"),n=this.overlay.querySelector("#tourn-run-btn"),s=e.entrants.length,o=s*(s-1)/2,r=o*2*e.seedPairsPerMatchup;s<2?(t.textContent="Select at least 2 entrants to run a round robin.",n.disabled=!0):(t.textContent=`${s} entrants | ${o} matchup${o===1?"":"s"} | ${r} games (${e.seedPairsPerMatchup} seed pair${e.seedPairsPerMatchup===1?"":"s"}, seat-swapped)`,n.disabled=this.isRunning)}_setRunningUI(e){this.isRunning=e,this.overlay.querySelector("#tourn-run-btn").disabled=e||this.selectedIds.size<2,this.overlay.querySelector("#tourn-stop-btn").disabled=!e,this.overlay.querySelector("#tourn-export-btn").disabled=e||!this.lastResult;for(const t of this.overlay.querySelectorAll("#tourn-entrants input, #tourn-map-size, #tourn-moves, #tourn-seed, #tourn-seed-pairs"))t.disabled=e}_renderSummary(e){const t=this.overlay.querySelector("#tourn-rankings"),n=this.overlay.querySelector("#tourn-matches");if(!e||!e.standings||e.standings.length===0){t.innerHTML='<div class="tourn-empty">Run a tournament to see standings.</div>',n.innerHTML='<div class="tourn-empty">No matches completed yet.</div>';return}const s=e.standings.map((r,a)=>{const c=(r.winRate*100).toFixed(1),l=r.turnCappedGames>0?`<span class="tourn-badge-cap">${r.turnCappedGames}</span>`:"0",u=r.illegalMoves>0?`<span class="tourn-badge-illegal" title="Illegal moves returned">ERR:${r.illegalMoves}</span>`:"";return`
                <tr>
                    <td>${a+1}</td>
                    <td><strong>${un(r.name)}</strong>${u}</td>
                    <td>${r.wins}-${r.draws}-${r.losses}</td>
                    <td>${r.points.toFixed(1)}</td>
                    <td>${c}%</td>
                    <td>${r.meanTerritory.toFixed(2)}</td>
                    <td>${r.meanMoveMs.toFixed(2)} ms</td>
                    <td>${l}</td>
                </tr>
            `}).join("");if(t.innerHTML=`
            <table class="tourn-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Entrant</th>
                        <th>W-D-L</th>
                        <th>Pts</th>
                        <th>Win%</th>
                        <th>Mean Territory</th>
                        <th>Mean Move</th>
                        <th>Turn Cap</th>
                    </tr>
                </thead>
                <tbody>${s}</tbody>
            </table>
        `,!e.matches||e.matches.length===0){n.innerHTML='<div class="tourn-empty">Waiting for first match...</div>';return}const o=e.matches.map((r,a)=>{const c=r.seatOrder==="swapped"?"B/A":"A/B",l=r.isDraw?"Draw":`${un(r.winnerName)} wins`,u=`${r.meanMoveMsBySeat[0].toFixed(1)} / ${r.meanMoveMsBySeat[1].toFixed(1)} ms`;return`
                <tr class="${r.isTurnCapped?"is-turn-cap":""}">
                    <td>${a+1}</td>
                    <td>${un(r.seat0Name)} vs ${un(r.seat1Name)}</td>
                    <td>${un(r.seed)} (${c})</td>
                    <td>${r.scores[0]} - ${r.scores[1]}</td>
                    <td>${l}</td>
                    <td>${r.turns}</td>
                    <td>${H1(r.endReason,r.isTurnCapped)}</td>
                    <td>${u}</td>
                </tr>
            `}).join("");n.innerHTML=`
            <table class="tourn-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Seat 1 vs Seat 2</th>
                        <th>Seed (Seats)</th>
                        <th>Score</th>
                        <th>Outcome</th>
                        <th>Turns</th>
                        <th>End</th>
                        <th>Mean Move</th>
                    </tr>
                </thead>
                <tbody>${o}</tbody>
            </table>
        `}_updateProgress(e,t,n,s){const o=this.overlay.querySelector("#tourn-progress-fill"),r=this.overlay.querySelector("#tourn-status-text"),a=t>0?Math.min(100,e/t*100):0;o.style.width=`${a.toFixed(1)}%`,r.textContent=n,s&&this._renderSummary(s)}startRun(){if(this.isRunning)return;const e=this._readConfig();if(e.entrants.length<2)return;const t=Hh(e);if(this.lastResult=null,this._setRunningUI(!0),this._updateProgress(0,t.length,`Starting ${t.length} matches...`,null),typeof Worker<"u")try{const n=new Worker(new URL("/land/assets/tournamentWorker-CRMpXjTt.js",import.meta.url),{type:"module"});this.worker=n,n.onmessage=s=>{var r;const o=s.data;if(o)if(o.type==="progress"){const a=o.currentSpec,c=a?`Game ${Math.min(o.completed+(o.phase==="running"?1:0),o.total)} / ${o.total}: ${li(a.strategies[0])} vs ${li(a.strategies[1])} (seed ${a.seed}, ${a.seatOrder})`:`Completed ${o.completed} / ${o.total}`;this._updateProgress(o.completed,o.total,c,o.summary)}else if(o.type==="done"){this.lastResult=o.result;const a=((r=o.result.totals)==null?void 0:r.turnCappedGames)||0,c=`Finished ${o.result.totals.completedGames} games (${a} turn-capped).`;this._updateProgress(o.result.config.scheduledGames,o.result.config.scheduledGames,c,o.result),this._cleanupRun()}else o.type==="error"&&(this._updateProgress(0,t.length,`Tournament error: ${o.error}`,null),this._cleanupRun())},n.onerror=()=>{this._cleanupWorkerOnly(),this._runMainThreadFallback(e)},n.postMessage({type:"start",config:e});return}catch{this._cleanupWorkerOnly()}this._runMainThreadFallback(e)}async _runMainThreadFallback(e){this.abortController=new AbortController;try{const t=await G1({...e,signal:this.abortController.signal,onProgress:n=>{var r,a;const s=n.currentSpec,o=s?`Game ${Math.min(n.completed+(n.phase==="running"?1:0),n.total)} / ${n.total}: ${li(s.strategies[0])} vs ${li(s.strategies[1])} (seed ${s.seed}, ${s.seatOrder})`:n.phase==="aborted"?`Stopped after ${n.completed} / ${n.total} games.`:`Finished ${n.completed} games (${((a=(r=n.summary)==null?void 0:r.totals)==null?void 0:a.turnCappedGames)||0} turn-capped).`;this._updateProgress(n.completed,n.total,o,n.summary)}});this.lastResult=t}catch(t){this._updateProgress(0,1,`Tournament error: ${t instanceof Error?t.message:String(t)}`,null)}finally{this._cleanupRun()}}stopRun(){if(this.isRunning){if(this.worker){this.worker.terminate(),this.worker=null,this.overlay.querySelector("#tourn-status-text").textContent="Tournament stopped by user.",this._cleanupRun();return}this.abortController&&this.abortController.abort()}}_cleanupWorkerOnly(){this.worker&&(this.worker.terminate(),this.worker=null)}_cleanupRun(){this._cleanupWorkerOnly(),this.abortController=null,this._setRunningUI(!1)}exportJson(){if(!this.lastResult)return;const e=new Blob([JSON.stringify(this.lastResult,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=`land_tournament_${this.lastResult.config.mapSize.toLowerCase()}_seed${this.lastResult.config.baseSeed}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}open(){this._ensureOverlay(),this._renderEntrants(),this.overlay.style.display="flex"}close(){this.isRunning&&this.stopRun(),this.overlay&&(this.overlay.style.display="none")}}function Wh(i,e,t,n){return n.set((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function X1(i,e){i.aspect=e.width/e.height,i.zoom=Math.min(1.12,1.42*i.aspect),i.updateProjectionMatrix()}function q1({clientX:i,clientY:e,rect:t,camera:n,globe:s,terrain:o,pinRadius:r,canTarget:a}){const{vertices:c}=s.geometry.userData.connectivity,l=new B,u=new B,h=[],f=24**2;n.updateWorldMatrix(!0,!1),s.updateWorldMatrix(!0,!1),o.mesh.updateWorldMatrix(!0,!1);for(let g=0;g<c.length;g++){if(!a(g))continue;const m=o.supports[g]??c[g];if(l.copy(m).setLength(m.length()+r*.48),l.applyMatrix4(s.matrixWorld),u.copy(l).project(n),u.z<-1||u.z>1)continue;const p=t.left+(u.x+1)*t.width/2,y=t.top+(1-u.y)*t.height/2,_=(p-i)**2+(y-e)**2;_>f||h.push({index:g,distanceSquared:_,x:u.x,y:u.y,world:l.clone()})}const d=new oh,v=new De;h.sort((g,m)=>g.distanceSquared-m.distanceSquared);for(const g of h){d.setFromCamera(v.set(g.x,g.y),n);const m=d.intersectObjects([s,o.mesh])[0],p=d.ray.origin.distanceTo(g.world);if(!m||m.distance>=p-.001)return g.index}return null}const j1=`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>Land - Rules</title>
    <link href="../fonts/retro.css" rel="stylesheet">
    <style>
        body {
            margin: 0;
            overflow: hidden;
            background-color: #000;
            font-family: 'Press Start 2P', cursive;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .rules-container {
            background-color: #202080;
            padding: 40px;
            border: 4px solid white;
            border-radius: 8px;
            box-shadow: 8px 8px 0px #000000;
            max-width: 640px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            text-align: left;
            line-height: 1.6;
        }

        h1 {
            color: #ffcc00;
            text-align: center;
            margin-top: 0;
            font-size: 24px;
            text-shadow: 2px 2px #000000;
        }

        h2 {
            color: #00ff00;
            font-size: 15px;
            margin-top: 20px;
            margin-bottom: 10px;
            text-shadow: 2px 2px #000000;
        }

        ul {
            padding-left: 20px;
            font-size: 11px;
        }

        li {
            margin-bottom: 10px;
        }

        .back-btn {
            display: block;
            width: 100%;
            background: #ff0000;
            color: white;
            border: 2px solid white;
            padding: 15px;
            font-size: 16px;
            font-family: 'Press Start 2P', cursive;
            cursor: pointer;
            text-transform: uppercase;
            box-shadow: 4px 4px 0px #000000;
            margin-top: 30px;
            text-align: center;
            text-decoration: none;
            box-sizing: border-box;
        }

        .back-btn:hover {
            background: #ff4444;
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0px #000000;
        }

        .back-btn:active {
            transform: translate(4px, 4px);
            box-shadow: 0px 0px 0px #000000;
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
            width: 10px;
        }

        ::-webkit-scrollbar-track {
            background: #000;
        }

        ::-webkit-scrollbar-thumb {
            background: #fff;
            border: 2px solid #000;
        }
    </style>
</head>

<body>
    <div class="rules-container">
        <h1>Game Rules</h1>

        <h2>Setting up</h2>
        <ul>
            <li>Choose 2 to 8 players. Use <strong>+ Human</strong> to add a person or <strong>+ AI</strong> for a random model. Type a name on a human card. Tap a portrait to change color, player type or AI level.</li>
            <li>Your browser remembers the lineup in a cookie. Choose <strong>AI Tournament</strong> to compare bots. Each pair plays the same seed twice, taking turns going first.</li>
        </ul>
        <h2>Winning territory</h2>
        <ul>
            <li>Each tile is worth one point. The goal is the number of playable tiles divided by the player count, rounded down, plus one. Gray tiles never count.</li>
            <li>Choose 1 to 6 moves per turn in match setup, normally 3. Tap an empty corner to place a puck. Tap it again this turn to undo if it touches none of your land.</li>
            <li>Spend a move to remove an opponent's puck unless it touches their land. Placing yours there costs another move.</li>
            <li>Friendly pucks joined by edges form walls. Enclose less than half the globe to claim the playable tiles and corners inside, including enemy territory and any loaded silos. One placement can close several regions. Each must be smaller than half the globe, and smaller regions resolve first.</li>
            <li>Sand marks the coast. Connected land grows hills and snowy peaks. Your color follows the outer border. Pucks surrounded by their owner's land are hidden but still count.</li>
        </ul>
        <h2>Presents and silos</h2>
        <ul>
            <li>Each of the 12 presents rolls independently the first time its pentagon is captured.</li>
            <li><strong>35% Silo.</strong> A loaded silo stays on the tile. Its current owner can tap it and then any tile to launch once. A rival who takes the tile can use the silo.</li>
            <li><strong>25% Bonus.</strong> Gain 1, 2 or 3 moves this turn.</li>
            <li><strong>15% Torpedo.</strong> Bank one torpedo. You keep it even if you lose the tile.</li>
            <li><strong>15% Penalty.</strong> Lose 1 or 2 moves. Unused penalties carry over.</li>
            <li><strong>10% Bomb.</strong> Clear the pentagon's pucks and unclaim it and its neighbors, destroying silos there.</li>
            <li><strong>After a silo launch</strong> the target loses all its corner pucks, present, silo or submarine. It becomes permanently neutral gray fallout. Neighboring land stays claimed. The goal updates immediately and can end the game.</li>
        </ul>
        <h2>Submarines</h2>
        <ul>
            <li>One hidden submarine starts per player. After each player's turn it moves one edge across blue water, staying put if trapped. Submarines avoid land, presents, fallout and one another. Pucks on water edges are fine.</li>
            <li>Every 3 to 5 turns a periscope appears for one turn. Use sightings in <strong>LOG</strong> to estimate where the submarine could have gone.</li>
            <li>Surround a submarine, even while hidden, to remove it for good and earn a torpedo. Torpedoes from presents and submarines work alike.</li>
            <li>Select <strong>TORPEDO</strong> and tap a highlighted puck touching both claimed land and blue water. The shot starts at the shore nearest your last placement, even on a rival coast. It follows blue tiles sharing edges. Land, pentagons and gray tiles block its path.</li>
            <li>The hit removes the target and any reachable shore pucks one edge away, including your own. Inland pucks, open-water pucks, land, scores and silos stay intact.</li>
        </ul>
        <h2>Controls and endgame</h2>
        <ul>
            <li>Launches are free on your turn. Fire before your last move ends the turn. Both attacks can hit friendly and protected pucks. Use <strong>CANCEL</strong> or Escape before targeting to keep your shot.</li>
            <li>Drag to rotate or pan. Switch between <strong>MAP</strong> and <strong>GLOBE</strong> at any time. Open <strong>LOG</strong> to download the game as JSON.</li>
            <li><strong>MENU</strong> pauses play. Read the rules or choose <strong>RESUME</strong> to keep playing. Starting over requires confirming <strong>END MATCH</strong>.</li>
            <li><strong>PASS</strong> appears on your turn once every corner around unclaimed playable tiles is filled. Cancel any targeting first. The yellow ring marks a suggested move. Steal a marked enemy puck, then place yours there. The highest score wins when all playable land is claimed, everyone passes or no productive move remains. Equal high scores draw.</li>
        </ul>

        <a href="../" class="back-btn">Back to Game</a>
    </div>
</body>

</html>
`;console.log("Land Game Starting...");const Ki=new D_,Tt=new kh,xf={normal:{startupDelay:2500,turnBannerDelay:1200,aiThinkDelay:100,aiRotateDelay:500,aiPostMoveDelay:200,bombDelay:5e3,torpedoTravelDelay:2e3,torpedoImpactDelay:1200},fast:{startupDelay:200,turnBannerDelay:150,aiThinkDelay:15,aiRotateDelay:90,aiPostMoveDelay:25,bombDelay:350,torpedoTravelDelay:280,torpedoImpactDelay:150},turbo:{startupDelay:20,turnBannerDelay:20,aiThinkDelay:0,aiRotateDelay:0,aiPostMoveDelay:0,bombDelay:40,torpedoTravelDelay:0,torpedoImpactDelay:0}};function Bn(){const i=window.__landGameSpeed||new URLSearchParams(window.location.search).get("speed")||"normal";return xf[i]||xf.normal}const Et=new cn(75,1,.1,1e3);Et.position.z=5;const Ot=new nh({antialias:!0,alpha:!0});Ot.shadowMap.enabled=!0;Ot.shadowMap.type=Ef;document.body.appendChild(Ot.domElement);const Ht=new ay(Et,Ot.domElement);Ht.rotateSpeed=1;Ht.zoomSpeed=1.2;Ht.panSpeed=.8;Ht.noZoom=!1;Ht.noPan=!0;Ht.staticMoving=!1;Ht.dynamicDampingFactor=.1;Ht.minDistance=2.5;Ht.maxDistance=10;function $c(){const i=Ot.domElement.getBoundingClientRect();i.width===0||i.height===0||(X1(Et,i),Ot.setDrawingBufferSize(i.width,i.height,Math.min(2,window.devicePixelRatio||1)),Ht.handleResize())}$c();new ResizeObserver($c).observe(Ot.domElement);window.addEventListener("resize",$c);const Y1=new oy(16777215,.6);Ki.add(Y1);const Xh=new ty(15398399,16769460,1.12);Xh.position.set(0,20,0);Ki.add(Xh);const Si=new sy(16773849,2.03);Si.position.set(-6,9,6);Si.castShadow=!0;const Mf=window.innerWidth<=600?1024:2048;Si.shadow.mapSize.set(Mf,Mf);Object.assign(Si.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:7,far:18});Si.shadow.camera.updateProjectionMatrix();Si.shadow.normalBias=.006;Si.shadow.bias=-24e-5;Ki.add(Si);let We,vt,hn=.04;const Hi=new oh,_o=new De,$1=new Set;let $,Oe,et;function Kc(){et==null||et.dispose(),et=A1(Oe),tt.add(et.root),ol.visible=!0;for(const o of it.keys())wn(o,1),Hs(Oe,o)&&Kt.removeMove(o);const{vertices:i,edgeList:e,edgeToFaces:t}=Oe.connectivity,n=window.gridMesh.geometry;let s=0;for(const[o,r]of e){const[a,c]=t[Math.min(o,r)+"_"+Math.max(o,r)];if(!(ct.has(a)&&ct.get(a)===ct.get(c)))for(const l of[i[o],i[r]])n.attributes.position.setXYZ(s++,l.x,l.y,l.z)}n.setDrawRange(0,s),n.attributes.position.needsUpdate=!0}let it,ct;const ri=new pd,qh={Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5},fi={mapSize:"Medium",hexCount:0,playerCount:2};function jh(i=!1){We&&(tt.remove(We),We.geometry.dispose(),We.material.dispose()),vt&&(tt.remove(vt),vt.dispose(),vt.geometry.dispose(),vt.material.dispose()),window.gridMesh&&(tt.remove(window.gridMesh),window.gridMesh.geometry.dispose(),window.gridMesh.material.dispose()),bn&&(tt.remove(bn),bn.geometry.dispose(),bn.material.dispose(),bn.dispose(),bn=null),Kt&&Kt.clear(),$1.clear(),it=new Map,ct=new Map;const e=qh[i?ky:fi.mapSize],t=e+1,n=10*(t*t)-10;fi.hexCount=n;const s=2,o=new rh(s,e),r=u1();We=new lt(o,r),We.receiveShadow=!0,tt.add(We);const a=o.userData.connectivity;if(a){const c=a.vertices,l=a.edgeList,u=[];for(let T=0;T<l.length;T++){const E=c[l[T][0]],M=c[l[T][1]];u.push(E.x,E.y,E.z),u.push(M.x,M.y,M.z)}const h=new _t;h.setAttribute("position",new Ze(u,3));const f=new ih({color:16777215,opacity:.39,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),d=new O_(h,f);tt.add(d),window.gridMesh=d;let v=0;for(let T=0;T<l.length;T++){const E=c[l[T][0]],M=c[l[T][1]];v+=E.distanceTo(M)}const m=v/l.length*.1;hn=m;const p=m*.64,y=[[0,0],[.92,0],[1,.1],[1,.39],[.89,.56],[.76,.59],[.71,.54],[0,.54]],_=new Ac(y.map(([T,E])=>new De(T*m,(E-.27)*m)),28),x=new xi({roughness:.29,metalness:.16});x.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <emissivemap_fragment>",`
                #include <emissivemap_fragment>
                #ifdef USE_INSTANCING_COLOR
                    // Add instance color as emissive glow
                    totalEmissiveRadiance += vColor.rgb * 0.34;
                #endif
                `)},vt=new wo(_,x,c.length),vt.frustumCulled=!1,vt.castShadow=!0;const S=new ut;new Fe;const b=new Fe(8947848);for(let T=0;T<c.length;T++){const E=c[T],M=E.clone().normalize(),w=new Wt().setFromUnitVectors(new B(0,1,0),M);S.position.copy(E),S.quaternion.copy(w),S.scale.set(0,0,0),S.position.add(M.multiplyScalar(p/2+.005)),S.updateMatrix(),vt.setMatrixAt(T,S.matrix),vt.setColorAt(T,b)}vt.instanceMatrix.needsUpdate=!0,vt.instanceColor.needsUpdate=!0,tt.add(vt)}if(K1(),i){const c=new Map(Kn);Oe=zy(a,Kn),{vertexOwners:it,faceOwners:ct}=Oe;for(const[l,u]of c)Kn.get(l)===!1&&nl(u);for(const[l,u]of it)vt.setColorAt(l,Oe.players[u].color);vt.instanceColor.needsUpdate=!0}else Oe=Oc({connectivity:a,vertexOwners:it,faceOwners:ct,mysteryBoxData:Kn,players:$.players,scores:$.scores,log:(...c)=>Tt.log(...c)});Kc()}let bn;const Kn=new Map;function K1(){Kn.clear();const i=We.geometry.userData.connectivity,e=i.faces,t=[];if(e.forEach((a,c)=>{a.type==="pentagon"&&(t.push(c),Kn.set(c,!1))}),t.length===0)return;const n=i.edgeList;let s=0;for(let a=0;a<n.length;a++){const c=i.vertices[n[a][0]],l=i.vertices[n[a][1]];s+=c.distanceTo(l)}const o=s/n.length;bn=uy(o*.53,t.length);const r=new ut;t.forEach((a,c)=>{const l=e[a];let u=new B;l.indices.forEach(d=>{u.add(i.vertices[d])}),u.divideScalar(l.indices.length);const h=u.clone().normalize(),f=new Wt().setFromUnitVectors(new B(0,1,0),h);r.position.copy(u),r.quaternion.copy(f),r.scale.set(1,1,1),r.updateMatrix(),bn.setMatrixAt(c,r.matrix),Kn.set(a,c)}),bn.instanceMatrix.needsUpdate=!0,tt.add(bn)}const yo=Ot.domElement;P1(yo,{canSelect:()=>fn()&&!(rt!=null&&rt.visible),onHover:i=>{i.pointerType!=="touch"&&J1(i)},onSelect:Z1});function xo(i,e){const t=i.faces[e],n=new B;for(let s=0;s<t.indices.length;s++)n.add(i.vertices[t.indices[s]]);return n.divideScalar(t.indices.length),n}function bf(){if(!We)return-1;Hi.setFromCamera(_o,Et);const i=Hi.intersectObjects([We,et.terrain.mesh],!1);if(i.length===0)return-1;if(i[0].object===et.terrain.mesh)return et.terrain.tileLookup[i[0].faceIndex];const e=i[0].faceIndex*3;return We.geometry.userData.connectivity.faces.findIndex(({bufferRange:t})=>e>=t.start&&e<t.start+t.count)}function fn(){return $&&!Zi.open&&!$.isGameOver&&!$.isInputLocked&&$.players[$.currentPlayerIndex].type==="human"}function lr(i){var e;!fn()||i<0||(((e=$.armed)==null?void 0:e.type)==="nuke"?tl({...$.armed,target:i}):!$.armed&&Oe.silos.has(i)&&ct.get(i)===$.currentPlayerIndex&&bo({type:"nuke",source:i}))}function Yh(i){var e;fn()&&(((e=$.armed)==null?void 0:e.type)==="torpedo"?tl({type:"torpedo",target:i}):$.armed||$h(i))}function Z1(i){var o,r;const e=Ot.domElement.getBoundingClientRect(),{clientX:t,clientY:n}=i;if(Wh(t,n,e,_o),Hi.setFromCamera(_o,Et),!$.armed&&et.doors.size){const a=((o=Hi.intersectObject(We)[0])==null?void 0:o.distance)??1/0;for(const[c,l]of et.doors){if(ct.get(c)!==$.currentPlayerIndex)continue;const u=Hi.intersectObject(l[0].parent,!0)[0];if(u&&u.distance<a)return lr(c)}}if(((r=$.armed)==null?void 0:r.type)==="nuke"){lr(bf());return}let s;i.pointerType==="touch"?s=q1({clientX:t,clientY:n,rect:e,camera:Et,globe:We,terrain:et.terrain,pinRadius:hn,canTarget:a=>$.armed?$.armed.routes.has(a):!Hs(Oe,a)}):(il(),s=bt),s!==null?Yh(s):$.armed||lr(bf())}function J1(i){rt&&rt.visible||(Wh(i.clientX,i.clientY,Ot.domElement.getBoundingClientRect(),_o),il(),Ot.domElement.style.cursor=$!=null&&$.armed?"crosshair":"default")}function $h(i,e=!1){if(!$||$.isGameOver)return;const t=$.players[$.currentPlayerIndex];if(!t||$.armed||!e&&($.isInputLocked||t.type==="ai")||e&&t.type!=="ai")return;const n=We.geometry.userData.connectivity;if(it.has(i)){const s=it.get(i);if(s===t.id&&$.pucksPlacedInTurn.has(i)){if(xr(n,i,t.id,ct)){console.log("Cannot remove puck that is part of claimed land!");return}it.delete(i),$.pucksPlacedInTurn.delete(i),t.lastPuckIndex===i&&(t.lastPuckIndex=[...$.pucksPlacedInTurn].at(-1)??$.previousPuck),Kt&&Kt.removeMove(i),Tt.log(t,"UNDO",i),On();const o=new Fe(8947848);lo(i,o.r,o.g,o.b),wn(i,(!rt||!rt.visible)&&bt===i?1:0),$.movesInTurn--,dn(),vt.instanceColor.needsUpdate=!0;return}if(s!==t.id)if(xr(n,i,s,ct)){console.log("Puck is protected by land!");return}else{it.delete(i),Kt&&Kt.removeMove(i),$.consecutiveNoMoveTurns=0;const r=new Fe(8947848);lo(i,r.r,r.g,r.b),wn(i,(!rt||!rt.visible)&&bt===i?1:0),$.movesInTurn++,console.log(`Player ${t.name} removed Player ${$.players[s].name}'s puck!`),vt.instanceColor.needsUpdate=!0,Tt.log(t,"TAKEOVER",i,{victimId:s}),On(),$.movesInTurn>=$.maxMovesPerTurn?ur():dn();return}return}it.set(i,t.id),$.pucksPlacedInTurn.size||($.previousPuck=t.lastPuckIndex),$.pucksPlacedInTurn.add(i),$.consecutiveNoMoveTurns=0,t.lastPuckIndex=i,lo(i,t.color.r,t.color.g,t.color.b),wn(i,1),$.movesInTurn++,Kt&&n.vertices[i]&&!Hs(Oe,i)&&Kt.addMove(i,n.vertices[i],$.movesInTurn,`#${t.color.getHexString()}`,hn,t.id),vt.instanceColor.needsUpdate=!0,Tt.log(t,"PLACE",i),On(),$.animationDelay=0,eM(),!$.isGameOver&&($.movesInTurn>=$.maxMovesPerTurn?$.animationDelay>0?($.isInputLocked=!0,ks(ur,$.animationDelay)):ur():dn())}function Zc(i,e=!1){if(!$||$.isGameOver)return;$.consecutiveNoMoveTurns=($.consecutiveNoMoveTurns||0)+1,$.noMovesNotice=i.name+(e?" passed":" has no more moves!"),Tt.log(i,e?"PASS":"NO_MOVES",null,{message:$.noMovesNotice}),On(),yi($.noMovesNotice,new Fe(16742212)),dn();const t=Gi(Oe,$.consecutiveNoMoveTurns);if(t.isGameOver){ks(()=>{Qc(t.winnerId,t.tiePlayers)},Bn().turnBannerDelay);return}ks(ur,Math.max(250,Bn().turnBannerDelay))}function ur(){if(!$||$.isGameOver)return;$.isInputLocked=!0,$.armed=null,$.noMovesNotice="",el(),$.movesInTurn=0,$.pucksPlacedInTurn.clear(),$.currentPlayerIndex=($.currentPlayerIndex+1)%$.players.length;const i=$.players[$.currentPlayerIndex],e=fh($.defaultMaxMovesPerTurn,i.nextTurnPenalty||0);$.maxMovesPerTurn=e.maxMoves,i.nextTurnPenalty=e.remainingPenalty,Tt.incrementTurn(),Tt.log(i,"TURN_START",null,e.appliedPenalty>0?{penaltyApplied:-e.appliedPenalty}:{});const t=We.geometry.userData.connectivity,n=Dr(t,it,ct,i.id),s=Mr(Oe).size>0;ph(Oe),(s||Mr(Oe).size)&&et.updateScopes(),On();const o=Mi(t,it,ct,Oe.fallout),r=o?Ir(t,it,ct,i.id,Oe.fallout):-1;if((!n.hasAnyMove||o&&r<0)&&!vh(Oe,i.id)){Zc(i);return}const a=e.appliedPenalty>0?`${i.name}'s Turn (-${e.appliedPenalty} Move Penalty)`:`${i.name}'s Turn`;yi(a,i.color),ks(()=>{Kt&&Kt.clear(),rt&&rt.visible&&rt.render(),i.type==="ai"?Kh(i):($.isInputLocked=!1,dn())},Bn().turnBannerDelay),dn(),r>=0&&i.type==="human"?Jc(r):Q1(i)}async function Kh(i){console.log(`AI ${i.name} is thinking...`),$.isInputLocked=!0;const e=We.geometry.userData.connectivity,t=$;for(;$===t&&!t.isGameOver&&t.currentPlayerIndex===i.id&&t.movesInTurn<t.maxMovesPerTurn;){const n=Bn();if(n.aiThinkDelay>0&&await fo(n.aiThinkDelay),t!==$||t.isGameOver||$.currentPlayerIndex!==i.id)return;const s=$.maxMovesPerTurn-$.movesInTurn,o=Ry(i.difficulty,{connectivity:e,world:Oe,rng:$.botRngs[i.id],vertexOwners:it,faceOwners:ct,mysteryBoxData:Kn,playerId:i.id,difficulty:i.difficulty,movesRemaining:s,players:$.players,scores:$.scores});if(typeof o=="object"){await tl(o,!0);continue}if(o!==-1){Jc(o);const r=Bn();if(r.aiRotateDelay>0&&await fo(r.aiRotateDelay),t!==$||t.isGameOver)return;$h(o,!0),rt&&rt.visible&&rt.render(),await fo(r.aiPostMoveDelay)}else{console.log(`AI ${i.name} has no valid moves!`),Zc(i,Mi(e,it,ct,Oe.fallout));break}}}let Fi=null,Mo=!1;function Jc(i){const e=We.geometry.userData.connectivity;if(!e)return;const t=e.vertices[i];if(t){Ro=!1,Ji&&clearTimeout(Ji);const n=t.clone().applyMatrix4(We.matrixWorld),s=Et.position.length();Fi=n.normalize().multiplyScalar(s),Mo=!0}}function Q1(i){const e=We.geometry.userData.connectivity;if(!e)return;const t=e.vertices,n=e.faces;let s=null;if(i.lastPuckIndex!==null&&it.get(i.lastPuckIndex)===i.id)s=t[i.lastPuckIndex].clone();else{const o=[];if(ct.forEach((r,a)=>{if(r===i.id){const c=n[a];let l=new B;c.indices.forEach(u=>{l.add(t[u])}),l.divideScalar(c.indices.length),o.push(l)}}),o.length>0)s=new B,o.forEach(r=>s.add(r)),s.divideScalar(o.length);else{const r=[];it.forEach((a,c)=>{a===i.id&&r.push(t[c])}),r.length>0&&(s=new B,r.forEach(a=>s.add(a)),s.divideScalar(r.length))}}s&&(s.applyMatrix4(tt.matrixWorld),s.normalize().multiplyScalar(Et.position.length()),Mo=!0,Fi=s)}function lo(i,e,t,n){const s=new Fe(e,t,n);vt.setColorAt(i,s)}function eM(){if(!We.geometry.userData.connectivity)return;const e=$.players[$.currentPlayerIndex].id;tM(e)}function tM(i){const e=We.geometry.userData.connectivity,t=e.faces,n=We.geometry.attributes.color,s=$.players[i].color,o=lh(e,it,ct,i,Oe.fallout);for(const a of o.capturedComponents){for(const c of a){const l=gh(Oe,i,c);if(!l)continue;const{bufferRange:u,indices:h}=t[c];for(let f=0;f<u.count;f++)n.setXYZ(u.start+f,s.r,s.g,s.b);for(const f of h)lo(f,s.r,s.g,s.b),wn(f,1);l.caught&&(Ds("+1 TORPEDO","#64edff",xo(e,c)),yi("SUBMARINE CAUGHT!",s)),l.reward&&oM(i,c,l)}if($.scores[i]>=$i(Oe))break}o.capturedFaces.length&&(Kc(),n.needsUpdate=!0,vt.instanceColor.needsUpdate=!0,On());const r=Gi(Oe);r.isGameOver&&Qc(r.winnerId,r.tiePlayers),dn()}function Qc(i,e=[]){if($.isGameOver)return;$.isGameOver=!0,document.getElementById("impact-report").hidden=!0,$.isInputLocked=!0;let t=document.getElementById("game-over-screen");t||(t=document.createElement("div"),t.id="game-over-screen",t.style.position="fixed",t.style.boxSizing="border-box",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="transparent",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="flex-end",t.style.zIndex="3000",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.pointerEvents="none",t.style.padding="0 8px calc(var(--control-height, 50px) + 12px + env(safe-area-inset-bottom))",document.body.appendChild(t));let n="";if(i!==-1){const r=$.players[i];r?n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: #${r.color.getHexString()}; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        ${un(r.name)} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${$.scores[i]}
                    </div>
                </div>
            `:n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: white; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        PLAYER ${i+1} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${$.scores[i]}
                    </div>
                </div>
            `}else{const r=e.map(a=>$.players[a]?$.players[a].name:`P${a+1}`).join(" & ");n=`
            <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                <h1 style="color: #ffffff; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                    IT'S A TIE!
                </h1>
                <div style="margin-top: 10px; font-size: 16px; color: #cccccc;">
                    ${un(r)}
                </div>
                <div style="margin-top: 5px; font-size: 16px;">
                    Score: ${$.scores[e[0]]}
                </div>
            </div>
        `}const s=Gi(Oe,$.consecutiveNoMoveTurns).reason,o={board_full:"No more captures available",no_moves:"All players passed",all_faces:"All playable tiles claimed",majority:"Goal reached"}[s];t.innerHTML=`
        ${n}
        <div class="end-reason">${o??""}</div>
        <button id="restart-btn" style="
            pointer-events: auto;
            padding: 15px 30px;
            font-size: 18px;
            font-family: 'Press Start 2P', cursive;
            background: #333;
            color: white;
            border: 2px solid white;
            cursor: pointer;
            box-shadow: 4px 4px 0px black;
            margin-bottom: 20px;
        ">MAIN MENU</button>
    `,document.getElementById("restart-btn").addEventListener("click",sl),dn(),Tt.log(null,"GAME_OVER",null,{winner:i,ties:e,reason:s,scores:$.scores,winThreshold:$i(Oe),fallout:[...Oe.fallout]}),On()}function nM(i,e){const t=We.geometry.attributes.color,n=i.faces[e],s=n.bufferRange,o=n.type==="pentagon"?new Fe(12759680):new Fe(27028);for(let r=0;r<s.count;r++)t.setXYZ(s.start+r,o.r,o.g,o.b)}let hc;function Zh(i,e,t){const{connectivity:n}=Oe,s=document.getElementById("impact-report"),o=i.losses.map((a,c)=>a?"P"+(c+1)+" lost "+a+(a===1?" puck":" pucks"):"").filter(Boolean),r=t==="torpedo"?"TORPEDO • Land intact":t==="nuke"?"FALLOUT • "+(i.unclaimedFaces.length?"1 tile lost":"Neutral tile"):"BOMB";s.textContent=r+`
`+(o.join("  ")||"No pucks hit"),s.hidden=!1,clearTimeout(hc),hc=setTimeout(()=>{s.hidden=!0},4200);for(const a of i.removedVertices)$.pucksPlacedInTurn.delete(a),Kt==null||Kt.removeMove(a),rM(a,et.terrain.corners[a]??n.vertices[a]),rt.addRipple(n.vertices[a],"#fff19d",1500),wn(a,0),lo(a,.533,.533,.533);vt.instanceColor.needsUpdate=!0;for(const{faceIdx:a}of i.unclaimedFaces)nM(n,a);if(We.geometry.attributes.color.needsUpdate=!0,t==="torpedo"){const a=n.vertices[e];sM(a),rt.addRipple(a,"#00eeff",1200),Ds("TORPEDO HIT!","#00eeff",a)}else{const a=xo(n,e),c=t==="nuke";aM(a,c),rt.addRipple(a,c?"#ff00ff":"#ff3322",2e3),Ds(c?"FALLOUT":"BOMB!","#ff8866",a)}}function bo(i){var t;const e=(i==null?void 0:i.routes)||((t=$.armed)==null?void 0:t.routes);if($.armed=i,e)for(const n of it.keys())wn(n,i!=null&&i.routes?i.routes.has(n)?1.3:.55:1);il(),el(),dn()}function el(){let i=document.getElementById("nuke-target-banner");if(!(fn()&&$.armed)){i&&(i.style.display="none"),Ot&&Ot.domElement&&(Ot.domElement.style.cursor="default");return}i||(i=document.createElement("div"),i.id="nuke-target-banner",i.style.position="fixed",i.style.top="18px",i.style.left="50%",i.style.transform="translateX(-50%)",i.style.zIndex="2200",i.style.background="rgba(140, 0, 120, 0.92)",i.style.border="3px solid #ff66ff",i.style.borderRadius="6px",i.style.padding="10px 18px",i.style.color="#ffffff",i.style.fontFamily="'Press Start 2P', cursive",i.style.fontSize="11px",i.style.textAlign="center",i.style.boxShadow="4px 4px 0px #000",i.style.pointerEvents="none",document.body.appendChild(i)),i.innerText=$.armed.type==="nuke"?"SILO "+Yi(Oe.connectivity,$.armed.source)+" • Select a tile":"TORPEDO • Select a reachable shore puck",i.style.display="block"}window.addEventListener("keydown",i=>{i.key==="Escape"&&fn()&&$.armed&&bo(null)});async function tl(i,e=!1){const t=$,n=t.currentPlayerIndex,s=t.players[n];if(!e&&!fn()||!Bc(Oe,n,i))return;t.isInputLocked=!0,bo(null),t.consecutiveNoMoveTurns=0;const o=Bn(),{connectivity:r}=Oe,{source:a,target:c,type:l}=i,u=l==="nuke",h=o.torpedoTravelDelay*(u?1.65:1);if(yi(u?"SILO OPENING":"TORPEDO!",s.color),u){const v=xo(r,a),g=xo(r,c);od(),t.launchSource=a;const m=new B().crossVectors(v,g);m.lengthSq()<1e-6&&m.crossVectors(v,new B(1,0,0)),m.normalize(),h&&rt.addFlight(Gh(v,g),h,!0),await C1(tt,et.doors.get(a),v,g,We.geometry.parameters.radius,hn*10,h,(p,y)=>{const _=.36+.85*Math.sin(Math.PI*y),x=p.clone().normalize().addScaledVector(m,_).applyQuaternion(tt.quaternion).normalize(),S=Math.max(Et.position.length(),5.4),b=Et.position.clone().normalize(),T=new Wt().setFromUnitVectors(b,x);T.slerp(new Wt,y<.2?.82:.87),Et.position.copy(b.applyQuaternion(T)).multiplyScalar(S),Et.lookAt(0,0,0)})}else if(Jc(c),h){const v=L1(r,bi(Oe,n).get(c),c);rt.addFlight(v,h),await new Promise(g=>iM(v,h,g))}if(await id(),t!==$||t.isGameOver)return;t.launchSource=null;const f=_h(Oe,n,i);Number.isInteger(f.instanceId)&&nl(f.instanceId),Zh(f,c,l),Kc(),On(),dn();const d=Gi(Oe);if(d.isGameOver){Qc(d.winnerId,d.tiePlayers);return}await fo(o.torpedoImpactDelay),!(t!==$||t.isGameOver)&&(t.isInputLocked=e,dn())}function iM(i,e,t){const n=new tn,s=new Qt(.035,.042,.22,10);s.rotateX(Math.PI/2);const o=new Jt({color:61183}),r=new lt(s,o);n.add(r);const a=new ji(.036,.09,10);a.rotateX(Math.PI/2);const c=new Jt({color:16777215}),l=new lt(a,c);l.position.z=.14,n.add(l),tt.add(n);const u=v=>{const g=v.clone().normalize(),m=new gi(.025,.055,16),p=new Jt({color:10092543,side:Bt,transparent:!0,opacity:.8}),y=new lt(m,p);y.quaternion.setFromUnitVectors(new B(0,0,1),g),y.position.copy(v).add(g.clone().multiplyScalar(.04)),tt.add(y);const _=Date.now(),x=750;function S(){const b=(Date.now()-_)/x;b<1?(y.scale.setScalar(1+b*2.2),p.opacity=.8*(1-b),requestAnimationFrame(S)):(tt.remove(y),m.dispose(),p.dispose())}S()},h=Date.now();let f=0;function d(){const v=Date.now()-h,g=Math.min(1,v/e),m=i(g),p=i(Math.min(1,g+.005));n.position.copy(m).setLength(m.length()+.045),p.distanceToSquared(m)>1e-8&&n.quaternion.setFromUnitVectors(new B(0,0,1),p.sub(m).normalize()),v-f>=85&&(f=v,u(m)),g<1?requestAnimationFrame(d):(tt.remove(n),s.dispose(),o.dispose(),a.dispose(),c.dispose(),t())}d()}function sM(i){const e=i.clone().normalize(),t=new Wt().setFromUnitVectors(new B(0,0,1),e),n=new gi(.06,.13,28),s=new Jt({color:61183,side:Bt,transparent:!0,opacity:.95}),o=new lt(n,s);o.quaternion.copy(t),o.position.copy(i).add(e.clone().multiplyScalar(.05)),tt.add(o);const r=new gi(.04,.09,28),a=new Jt({color:11206655,side:Bt,transparent:!0,opacity:.9}),c=new lt(r,a);c.quaternion.copy(t),c.position.copy(i).add(e.clone().multiplyScalar(.07)),tt.add(c);const l=new ji(.12,.55,12),u=new Jt({color:3399167,transparent:!0,opacity:.85}),h=new lt(l,u);h.quaternion.setFromUnitVectors(new B(0,1,0),e),h.position.copy(i).add(e.clone().multiplyScalar(.12)),tt.add(h);const f=Date.now(),d=2400;function v(){const g=(Date.now()-f)/d;if(g>=1){tt.remove(o),tt.remove(c),tt.remove(h),n.dispose(),s.dispose(),r.dispose(),a.dispose(),l.dispose(),u.dispose();return}const p=1+(1-Math.pow(1-g,2))*5;o.scale.set(p,p,1),s.opacity=.95*(1-g);const y=Math.max(0,(g-.15)/.85),_=1+y*4.2;c.scale.set(_,_,1),a.opacity=.85*(1-y);const x=Math.sin(Math.min(1,g*1.4)*Math.PI);h.scale.set(1+g*1.4,Math.max(.01,x*1.3),1+g*1.4),u.opacity=.85*(1-g),requestAnimationFrame(v)}v()}function nl(i){const e=new ut;e.scale.set(0,0,0),e.updateMatrix(),bn.setMatrixAt(i,e.matrix),bn.instanceMatrix.needsUpdate=!0}function oM(i,e,{instanceId:t,reward:n,damage:s}){nl(t);const o=xo(Oe.connectivity,e),r=$.players[i];if(s){Zh(s,e,"bomb"),$.animationDelay=Bn().bombDelay;return}if(n.type==="BONUS")$.maxMovesPerTurn+=n.moveDelta,Ds(n.message,n.color,o),Tt.log(r,"MYSTERY_BOX",e,{result:"BONUS",message:n.message});else if(n.type==="PENALTY"){const a=Math.abs(n.moveDelta||1),c=uh($.movesInTurn,$.maxMovesPerTurn,a);$.maxMovesPerTurn=c.newMaxMoves,c.carryover>0&&(r.nextTurnPenalty=(r.nextTurnPenalty||0)+c.carryover);const l=c.carryover>0?`-${c.carryover} MOVE NEXT TURN!`:n.message;Ds(l,n.color,o),yi(`${r.name}: ${l}`,new Fe(16746496)),Tt.log(r,"MYSTERY_BOX",e,{result:"PENALTY",message:l,appliedNow:c.appliedNow,carryover:c.carryover})}else(n.type==="NUKE"||n.type==="TORPEDO")&&(Ds(n.message,n.color,o),yi(n.message,r.color),Tt.log(r,"MYSTERY_BOX",e,{result:n.type,message:n.message}));dn(),On()}function rM(i,e){const t=new Qt(hn,hn,hn*.6,24),n=new Fe;vt.getColorAt(i,n);const s=new xi({color:n,emissive:n,emissiveIntensity:.42}),o=new lt(t,s);o.position.copy(e),o.lookAt(new B(0,0,0)),tt.add(o);const r=Date.now(),a=2400,c=e.clone().normalize(),l=new B(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.5);c.add(l).normalize();function u(){const f=(Date.now()-r)/a;if(f>=1){tt.remove(o),t.dispose(),s.dispose();return}o.position.copy(e).addScaledVector(c,f*2.3),o.rotation.x+=.08,o.rotation.z+=.08,s.opacity=1-f,s.transparent=!0,requestAnimationFrame(u)}u()}function aM(i,e=!1){const t=new Qt(.18,.1,.9,10),n=new Jt({color:e?16729309:16729088,transparent:!0,opacity:.88}),s=new lt(t,n),o=new is(e?.65:.52,16,16),r=new Jt({color:e?16711850:16720384,transparent:!0,opacity:.88}),a=new lt(o,r),c=new gi(.12,.22,28),l=new Jt({color:e?16746751:16755251,side:Bt,transparent:!0,opacity:.9}),u=new lt(c,l);u.rotation.x=-Math.PI/2,u.position.set(0,.06,0);const h=new tn;h.add(s),h.add(a),h.add(u);const f=i.clone().normalize(),d=new Wt().setFromUnitVectors(new B(0,1,0),f);h.quaternion.copy(d),h.position.copy(i),s.position.set(0,.42,0),a.position.set(0,.85,0),tt.add(h);const v=Date.now(),g=Math.max(100,Bn().torpedoImpactDelay*(e?2.3:2));function m(){const y=(Date.now()-v)/g;if(y>=1){tt.remove(h),t.dispose(),n.dispose(),o.dispose(),r.dispose(),c.dispose(),l.dispose();return}const _=1-Math.pow(1-y,2),S=.55+_*(e?2.6:1.9);h.scale.set(S,S,S);const b=1+_*(e?4:2.8);u.scale.set(b,b,1),l.opacity=.9*(1-y),h.position.add(f.clone().multiplyScalar(4e-4)),y>.55&&(n.color.setHex(5592405),r.color.setHex(e?5579332:3355443)),n.opacity=.88*(1-y),r.opacity=.88*(1-y),requestAnimationFrame(m)}m()}function Ds(i,e,t){const n=document.createElement("div");n.innerText=i,n.style.position="fixed",n.style.color=e,n.style.fontFamily="'Press Start 2P', cursive",n.style.fontSize="24px",n.style.textShadow="2px 2px 0px black",n.style.pointerEvents="none",n.style.whiteSpace="nowrap",n.style.zIndex="2000",document.body.appendChild(n);const s=Date.now(),o=Math.max(200,Bn().turnBannerDelay*1.4);function r(){const a=Date.now()-s;if(a>=o){n.remove();return}const c=t.clone().applyMatrix4(tt.matrixWorld);c.project(Et);const l=(c.x*.5+.5)*window.innerWidth,u=(-(c.y*.5)+.5)*window.innerHeight,h=a/o*50;n.style.left=`${l}px`,n.style.top=`${u-h}px`,n.style.transform="translate(-50%, -50%)",n.style.opacity=1-a/o,requestAnimationFrame(r)}r()}function wn(i,e){e&&Hs(Oe,i)&&(e=0);const t=We.geometry.userData.connectivity;if(!t)return;const n=(et==null?void 0:et.terrain.supports[i])??t.vertices[i],s=new ut,o=n.clone().normalize(),r=new Wt().setFromUnitVectors(new B(0,1,0),o);s.position.copy(n).addScaledVector(o,hn*.48),s.quaternion.copy(r),s.scale.set(e,e,e),s.updateMatrix(),vt.setMatrixAt(i,s.matrix),vt.instanceMatrix.needsUpdate=!0}let bt=null;function il(){var t;if(!$||!We)return;const i=$?$.players[$.currentPlayerIndex]:null;if($&&(((t=$.armed)==null?void 0:t.type)==="nuke"||$.isGameOver||$.isInputLocked||i&&i.type==="ai")){bt!==null&&(it.has(bt)||wn(bt,0),bt=null);return}Hi.setFromCamera(_o,Et);const e=Hi.intersectObjects([We,et.terrain.mesh],!1);if(e.length>0){const n=e[0].point.clone();We.worldToLocal(n);const o=We.geometry.userData.connectivity.vertices;let r=1/0,a=-1;for(let l=0;l<o.length;l++){if($.armed?!$.armed.routes.has(l):Hs(Oe,l))continue;const u=n.distanceToSquared(et.terrain.corners[l]??o[l]);u<r&&(r=u,a=l)}const c=hn*($!=null&&$.armed?3.4:4.5);a!==-1&&r<c**2&&(!($!=null&&$.armed)||it.has(a))?bt!==a&&(bt!==null&&!it.has(bt)&&wn(bt,0),bt=a,it.has(bt)||wn(bt,1)):bt!==null&&(it.has(bt)||wn(bt,0),bt=null)}else bt!==null&&(it.has(bt)||wn(bt,0),bt=null)}function yi(i,e){let t=document.getElementById("turn-banner");t||(t=document.createElement("div"),t.id="turn-banner",t.style.position="fixed",t.style.top="15%",t.style.left="50%",t.style.transform="translate(-50%, -50%)",t.style.fontSize="40px",t.style.fontWeight="bold",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.textShadow="4px 4px 0px black",t.style.pointerEvents="none",t.style.opacity="0",t.style.transition="opacity 0.5s",t.style.zIndex="1000",t.style.textAlign="center",document.body.appendChild(t)),t.innerText=i,e?t.style.color=`#${e.getHexString()}`:t.style.color="white",t.style.opacity="1",setTimeout(()=>{t.style.opacity="0"},1200)}function dn(){let i=document.getElementById("game-ui");if(i||(i=document.createElement("div"),i.id="game-ui",document.body.appendChild(i),new ResizeObserver(()=>{document.documentElement.style.setProperty("--hud-height",i.offsetHeight+"px")}).observe(i)),!$||!$.players||$.currentPlayerIndex<0||$.currentPlayerIndex>=$.players.length)return;const e=$.players[$.currentPlayerIndex];if(!e)return;const t=Oe.connectivity.faces.length-ct.size-Oe.fallout.size,n=Math.max(0,$.maxMovesPerTurn-$.movesInTurn);let s="";$.players.forEach((h,f)=>{if(h){const d=[...Oe.silos].filter(g=>ct.get(g)===f).length,v=[d&&"SILO ×"+d,h.torpedoes&&"TORP ×"+h.torpedoes].filter(Boolean).join(" • ");s+=`<div style="color:#${h.color.getHexString()}">
                ${un(h.name)}<span class="score">: ${$.scores[f]}</span>
                ${v?"<small>"+v+"</small>":""}
            </div>`}});const o=Mi(Oe.connectivity,it,ct,Oe.fallout),r=fn()&&!$.armed&&o?Ir(Oe.connectivity,it,ct,e.id,Oe.fallout):-1;if($.suggestedVertex=r,Ni.visible=r>=0,Ni.visible){const h=et.terrain.supports[r]??Oe.connectivity.vertices[r];Ni.position.copy(h).setLength(h.length()+hn*.95),Ni.quaternion.setFromUnitVectors(new B(0,0,1),h.clone().normalize()),Ni.scale.setScalar(hn)}const a=r>=0?it.has(r)?"Steal the marked puck or pass":"Fill the marked corner or pass":fn()&&!$.armed&&[...Oe.silos].some(h=>ct.get(h)===e.id)?"Click a silo to launch":"",c=`<div style="font-size:min(1em, 11px);color:#ffdb88">${un($.noMovesNotice||a)}</div>`;i.innerHTML=`
        <div class="turn-info">
            <div>Turn: <span style="color:#${e.color.getHexString()}">${un(e.name)}</span></div>
            <div>Moves left: ${n}</div>
            <div style="margin-top: 10px; color: #ffcc00;">Tiles left: ${t}</div>
            ${c}
            <div style="margin-top: 6px">Goal: ${$i(Oe)} tiles</div>
        </div>
        <div class="player-scores">${s}</div>
    `,vM();const l=document.getElementById("strike-btn");l&&(l.style.display=fn()&&($.armed||bi(Oe,e.id).size)?"inline-block":"none",l.innerText=$.armed?"CANCEL":"TORPEDO ("+e.torpedoes+")");const u=document.getElementById("pass-turn-btn");u&&(u.hidden=!o||!fn()||!!$.armed),rt&&rt.visible&&rt.render()}function cM(i){let e=document.getElementById("controls-ui");e||(e=document.createElement("div"),e.id="controls-ui",document.body.appendChild(e),new ResizeObserver(()=>{document.documentElement.style.setProperty("--control-height",e.offsetHeight+"px")}).observe(e));const t=document.createElement("div");t.className="main-controls";const n=document.createElement("button");n.id="map-toggle-btn",n.innerText=rt&&rt.visible?"GLOBE":"MAP",n.title="Switch between 3D Globe and Ortelius Oval 2D Map",n.addEventListener("click",()=>{if(!rt)return;const c=rt.toggle();n.innerText=c?"GLOBE":"MAP",n.style.color=c?"#ffcc00":"white"}),t.appendChild(n);const s=document.createElement("button");s.id="log-toggle-btn",s.innerText="LOG",s.title="Toggle Game Log & JSON Export",Rs&&Rs.isOpen&&(s.style.color="#ffcc00"),s.addEventListener("click",()=>{if(!Rs)return;const c=Rs.toggle();s.style.color=c?"#ffcc00":"white"}),t.appendChild(s);const o=document.createElement("button");o.id="strike-btn",o.style.color="#8ceeff",o.addEventListener("click",()=>{if(!fn())return;if($.armed)return bo(null);const c=bi(Oe,$.currentPlayerIndex);c.size&&bo({type:"torpedo",routes:c})});const r=document.createElement("button");if(r.id="pass-turn-btn",r.innerText="PASS",r.title="Pass the rest of your turn",r.hidden=!0,r.style.color="#ffaa44",r.addEventListener("click",()=>{if(!$||$.isGameOver)return;const c=$.players[$.currentPlayerIndex];fn()&&!$.armed&&Mi(Oe.connectivity,it,ct,Oe.fallout)&&($.isInputLocked=!0,Zc(c,!0))}),t.appendChild(r),i){const c=document.createElement("button"),l=()=>{c.innerText=ri.isMuted?"UNMUTE":"MUTE",c.style.color=ri.isMuted?"#ff5555":"white"},u=async()=>{const h=i==="random"?"music/"+Ha[Math.floor(Math.random()*Ha.length)].file:i;l();try{if(await ri.startTrack(h))return}catch(f){console.warn("Could not start music",f)}c.innerText="RETRY MUSIC"};c.addEventListener("click",()=>{if(!ri.isPlaying)return u();ri.toggleMute(),l()}),ri.onEnded=i==="random"?u:null,t.appendChild(c),u()}else ri.onEnded=null,ri.stop();const a=document.createElement("button");a.id="menu-btn",a.title="Game Menu",a.setAttribute("aria-label",a.title),a.setAttribute("aria-haspopup","dialog"),a.textContent="☰",a.onclick=()=>{Zi.showModal(),Nr()},t.appendChild(a),e.replaceChildren(o,t)}const uo=document.getElementById("setup-screen"),dc=document.getElementById("color-container"),lM=document.getElementById("start-btn"),Jh=document.getElementById("music-select");for(const{title:i,file:e}of Ha)Jh.add(new Option(i,"music/"+e));const Cn=Py()??[{color:"#ff0000",type:"human",difficulty:null},{color:"#00ff00",type:"ai",difficulty:Gs}],Qn=["#FF3333","#33FF33","#3333FF","#FFFF33","#33FFFF","#FF33FF","#FF8800","#8833FF","#CCFF00","#FF88CC","#00CCAA","#DDAAFF","#AA6644","#AAFFDD","#FFBB88","#FFFFFF"],Wi=()=>Ly(Cn);dc.addEventListener("input",Wi);function Er(){const i=document.createDocumentFragment(),e=s=>{Cn.splice(s,1),Wi(),Er()};let t=0;for(const[s,o]of Cn.entries())i.appendChild(Ny(o,s,uM,Cn.length>2?e:null,t)),o.type==="ai"&&t++;if(dc.replaceChildren(i),Cn.length===8)return;const n=document.createElement("div");n.className="player-count";for(const s of["Human","AI"]){const o=document.createElement("button");o.innerHTML='<span aria-hidden="true">+</span>'+s,o.setAttribute("aria-label","Add "+s),o.title=s==="AI"?"Add AI with a random model":"Add human player",o.onclick=()=>{const r=s.toLowerCase(),c=Qn.slice(2).concat(Qn.slice(0,2)).find(l=>!Cn.some(u=>u.color===l));Cn.push({type:r,color:c,difficulty:r==="ai"?Uy(Cn):null}),Wi(),Er()},n.appendChild(o)}dc.appendChild(n)}function uM(i){const e=Cn[i],t=document.createElement("div");t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="rgba(0,0,0,0.8)",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.zIndex="4000";const n=document.createElement("div");n.style.background="#222",n.style.padding="20px",n.style.borderRadius="10px",n.style.border="2px solid white",n.style.boxSizing="border-box",n.style.width="min(400px, 94vw)",n.style.maxHeight="90vh",n.style.overflowY="auto",n.style.textAlign="center",n.style.fontFamily="'Press Start 2P', cursive",n.style.color="white";const s=document.createElement("div");s.innerText="Select Color:",s.style.marginBottom="10px",s.style.fontSize="12px",n.appendChild(s);const o=document.createElement("div");o.style.display="grid",o.style.gridTemplateColumns="repeat(4, 1fr)",o.style.gap="5px",o.style.marginBottom="20px",Qn.forEach(d=>{const v=document.createElement("div");v.style.backgroundColor=d,v.style.height="30px",v.style.cursor="pointer",v.style.border=e.color===d?"2px solid white":"1px solid #555",v.onclick=()=>{e.color=d,Wi(),Array.from(o.children).forEach(g=>g.style.border="1px solid #555"),v.style.border="2px solid white"},o.appendChild(v)}),n.appendChild(o);const r=document.createElement("div");r.innerText="Player Type",r.style.fontSize="12px",n.appendChild(r);const a=document.createElement("div");a.style.cssText="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0 20px",n.appendChild(a);const c=document.createElement("label");c.htmlFor="ai-level",c.textContent="AI Model";const l=document.createElement("select");l.id=c.htmlFor,l.style.marginBottom="20px",l.style.fontSize="clamp(9px, 2.6vw, 12px)";const u={easy:"Easy",medium:"Medium",hard:"Hard"};for(const d of co())l.add(new Option(u[d.id]??d.name,d.id));l.value=e.difficulty??Gs,l.onchange=()=>{e.difficulty=l.value,Wi()},n.append(c,l);function h(d){const v=d==="ai";e.type=d,e.difficulty=v?l.value:null,c.style.display=v?"block":"none",l.hidden=!v;for(const g of a.children){const m=g.value===d;g.setAttribute("aria-pressed",String(m)),g.style.backgroundColor=m?"#fff":"#444",g.style.color=m?"#000":"#fff"}}for(const d of["human","ai"]){const v=document.createElement("button");v.value=d,v.textContent=d.toUpperCase(),v.style.cssText='font:12px "Press Start 2P",cursive; padding:12px; cursor:pointer; border:2px solid white',v.onclick=()=>{h(d),Wi()},a.appendChild(v)}h(e.type);const f=document.createElement("button");f.innerText="DONE",f.style.padding="10px 20px",f.style.fontFamily="'Press Start 2P', cursive",f.style.background="#444",f.style.color="white",f.style.border="2px solid white",f.style.cursor="pointer",f.onclick=()=>{t.remove(),Er()},n.appendChild(f),t.appendChild(n),document.body.appendChild(t)}Er();const Qh=new W1,fM=document.getElementById("rules-dialog"),Ga=document.getElementById("rules-content");function ed(){if(!Ga.childElementCount){const i=new DOMParser().parseFromString(j1,"text/html");Ga.append(...i.querySelectorAll(".rules-container > :is(h2, ul)"))}fM.showModal(),Ga.scrollTop=0}document.getElementById("rules-btn").addEventListener("click",ed);document.getElementById("pause-rules-btn").addEventListener("click",ed);const Sf=document.getElementById("tournament-btn");Sf&&Sf.addEventListener("click",()=>{Qh.open()});const Zi=document.getElementById("pause-menu"),pc=document.getElementById("resume-btn"),td=document.getElementById("keep-game-btn"),nd=document.getElementById("confirm-new-game");function Nr(i=!1){document.getElementById("pause-title").textContent=i?"END MATCH?":$.isGameOver?"GAME MENU":"PAUSED",document.getElementById("pause-options").hidden=i,nd.hidden=!i,pc.textContent=$.isGameOver?"BACK TO BOARD":"RESUME",(i?td:pc).focus()}pc.addEventListener("click",()=>Zi.close());td.addEventListener("click",()=>Nr());Zi.addEventListener("cancel",i=>{nd.hidden||(i.preventDefault(),Nr())});function sl(){window.location.assign(window.location.pathname)}document.getElementById("new-game-btn").addEventListener("click",()=>{$.isGameOver?sl():Nr(!0)});document.getElementById("leave-game-btn").addEventListener("click",sl);async function id(){for(;Zi.open;)await new Promise(i=>Zi.addEventListener("close",i,{once:!0}))}async function fo(i){await new Promise(e=>setTimeout(e,i)),await id()}async function ks(i,e){const t=$;await fo(e),t===$&&!t.isGameOver&&i()}lM.addEventListener("click",dM);function hM(i,e,t){var n;if(i.type==="human"&&((n=i.name)!=null&&n.trim()))return i.name.trim();if(i.type==="ai"){const s=ss(i.difficulty);if(s&&s.kind==="model")return t.filter(r=>r.type==="ai"&&r.difficulty===i.difficulty).length>1?`P${e+1} (${s.name})`:s.name}return`Player ${e+1}`}function dM(){Wi();const i=document.getElementById("map-size").value,e=parseInt(document.getElementById("moves-per-turn").value),t=Jh.value,n=Cn.length,s=Cn.slice(0,n),o=[];for(let r=0;r<n;r++){const a=s[r];o.push({id:r,name:hM(a,r,s),color:new Fe(a.color),lastPuckIndex:null,type:a.type,difficulty:a.difficulty})}fi.mapSize=i,fi.playerCount=n,uo.style.display="none",sd({mapSize:i,movesPerTurn:e,musicUrl:t,players:o})}function sd({mapSize:i="Medium",movesPerTurn:e=3,musicUrl:t="",players:n=null,speed:s=null}={}){s&&(window.__landGameSpeed=s);const o=document.getElementById("game-over-screen");o&&o.remove();const r=(n||[]).map((l,u)=>({id:u,name:l.name||`Player ${u+1}`,color:l.color instanceof Fe?l.color:new Fe(l.color||Qn[u%Qn.length]),lastPuckIndex:null,type:l.type||"human",difficulty:l.type==="ai"?l.difficulty||Gs:null,torpedoes:0}));fi.mapSize=i,fi.playerCount=r.length,uo.style.display="none",pM(r,e,t);const a=We.geometry.userData.connectivity,c={mapSize:fi.mapSize,hexCount:fi.hexCount,totalFaces:a?a.faces.length:0,totalVertices:a?a.vertices.length:0,maxMoves:e,music:t};return Tt.reset(c,r),Tt.log(null,"GAME_START",null,c),On(),Tt.gameId}function pM(i,e,t){var l;yo.parentElement!==document.body&&document.body.appendChild(yo),Xi.visible=!0,Ht.enabled=!0,Ot.setClearColor(0,1),tt.rotation.set(0,0,0),Ht.handleResize(),document.getElementById("impact-report").hidden=!0,clearTimeout(hc);const n=e||parseInt(document.getElementById("moves-per-turn").value)||3;$={players:i,currentPlayerIndex:0,botRngs:i.map(()=>vi(String(Math.random()))),movesInTurn:0,maxMovesPerTurn:n,defaultMaxMovesPerTurn:n,scores:new Array(i.length).fill(0),pucksPlacedInTurn:new Set,animationDelay:0,isInputLocked:((l=i[0])==null?void 0:l.type)==="ai",isGameOver:!1,armed:null,consecutiveNoMoveTurns:0,noMovesNotice:""},el(),Ro=!0,Ji&&clearTimeout(Ji),cM(t),jh(),dn(),yi("The Game of Land",new Fe(16777215));const s=We.geometry.userData.connectivity,o=s.faces,r=s.edgeToFaces;let a=0;for(let u=0;u<o.length;u++){const h=o[u],f=h.indices;let d=0;for(let g=0;g<f.length;g++){const m=f[g],p=f[(g+1)%f.length],y=m<p?`${m}_${p}`:`${p}_${m}`;r[y]&&r[y].length>0&&d++}const v=h.type==="pentagon"?5:6;d<v&&(console.warn(`Face ${u} (${h.type}) has only ${d} neighbors! Expected ${v}.`),a++)}a>0?console.error(`Found ${a} faces with missing neighbors! Graph is disconnected.`):console.log("Graph connectivity verified: All faces have correct neighbor counts.");const c=Bn();ks(()=>{if(Oe.turn!==1)return;const u=$.players[$.currentPlayerIndex];yi(`${u.name}'s Turn`,u.color),u.type==="ai"&&ks(()=>{Oe.turn===1&&Kh(u)},c.turnBannerDelay)},c.startupDelay)}window.__landGame={startMatch(i={}){const e=[{name:"AI-1",type:"ai",difficulty:"hard",color:Qn[0]},{name:"AI-2",type:"ai",difficulty:"medium",color:Qn[1]}];return sd({mapSize:i.mapSize||"Small",movesPerTurn:i.movesPerTurn||3,musicUrl:i.musicUrl||"",speed:i.speed||"fast",players:i.players||e})},setSpeed(i){window.__landGameSpeed=i},getState(){const i=We?We.geometry.userData.connectivity:null;return{gameId:Tt.gameId,status:Tt.status,isGameOver:$?$.isGameOver:!1,turn:Tt.turnNumber,currentPlayerIndex:$?$.currentPlayerIndex:-1,scores:$?[...$.scores]:[],players:$?$.players.map(e=>({id:e.id,name:e.name,type:e.type,difficulty:e.difficulty})):[],totalFaces:i?i.faces.length:0,totalVertices:i?i.vertices.length:0,claimedFaces:(ct==null?void 0:ct.size)??0,silos:[...(Oe==null?void 0:Oe.silos)??[]],fallout:[...(Oe==null?void 0:Oe.fallout)??[]],periscopes:Oe?[...Mr(Oe)]:[],winThreshold:Oe?$i(Oe):null,claimedVertices:(it==null?void 0:it.size)??0,eventCount:Tt.getHistory().length,summary:Tt.summary}},flushLogs(){return Tt.flush()},openTournament(){Qh.open()},getStrategies(){return co().map(i=>({id:i.id,name:i.name,kind:i.kind}))}};(function(){const e=new URLSearchParams(window.location.search);if(e.get("autoplay")!=="1")return;const t=(a,c)=>{const[l,u]=String(a||"ai").split(":"),h=l==="human"?"human":"ai",f=h==="ai"?u||Gs:null,d=h==="ai"?ss(f):null;return{name:h==="ai"?d&&d.kind==="model"?d.name:`P${c+1} (${li(f)})`:`Player ${c+1}`,type:h,difficulty:f,color:Qn[c%Qn.length]}},n=[];for(let a=1;a<=4;a++){const c=e.get(`p${a}`);c&&n.push(t(c,a-1))}n.length<2&&n.push(t("ai:hard",0),t("ai:medium",1));const s=e.get("map")||"Small",o=parseInt(e.get("moves")||"3",10)||3,r=e.get("speed")||"fast";setTimeout(()=>{window.__landGame.startMatch({mapSize:s,movesPerTurn:o,players:n,speed:r})},50)})();let Ro=!0,Ji;function od(){Ro=!1,Mo=!1,Fi=null,Ji&&clearTimeout(Ji)}function rd(){Ji=setTimeout(()=>{Ro=!0},5e3)}window.addEventListener("pointerdown",od);window.addEventListener("pointerup",rd);window.addEventListener("pointercancel",rd);let Xi;function mM(){const e=vi("land-stars"),t=new _t,n=new Float32Array(2e3*3),s=new Float32Array(2e3),o=new Float32Array(2e3);for(let a=0;a<2e3;a++){const c=400+e()*400,l=e()*Math.PI*2,u=Math.acos(2*e()-1);n[a*3]=c*Math.sin(u)*Math.cos(l),n[a*3+1]=c*Math.sin(u)*Math.sin(l),n[a*3+2]=c*Math.cos(u),s[a]=e()*2+.5,o[a]=e()*100}t.setAttribute("position",new Gt(n,3)),t.setAttribute("size",new Gt(s,1)),t.setAttribute("shift",new Gt(o,1));const r=new Fn({uniforms:{uTime:{value:0},uColor:{value:new Fe(16777215)}},vertexShader:`
            attribute float size;
            attribute float shift;
            varying float vShift;
            void main() {
                vShift = shift;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,fragmentShader:`
            uniform float uTime;
            uniform vec3 uColor;
            varying float vShift;
            void main() {
                // Circular particle
                vec2 coord = gl_PointCoord - vec2(0.5);
                if(length(coord) > 0.5) discard;

                // Twinkle
                float brightness = 0.5 + 0.5 * sin(uTime * 2.0 + vShift);
                gl_FragColor = vec4(uColor, brightness);
            }
        `,transparent:!0,depthWrite:!1,blending:ho});Xi=new B_(t,r),Ki.add(Xi)}mM();const tt=new tn;Ki.add(tt);const ol=f1(2.14);ol.visible=!1;tt.add(ol);const gM=20*(Math.max(...Object.values(qh))+1)**2,Bi=new wo(new gi(.73,1,20),new Jt({color:16774335,side:Bt}),gM);Bi.frustumCulled=!1;Bi.count=0;tt.add(Bi);function vM(){Bi.count=0;const i=new ut;for(const[e,t]of et.terrain.supports.entries()){if(!t||it.has(e))continue;const n=t.clone().normalize();i.position.copy(t).addScaledVector(n,hn*.44),i.quaternion.setFromUnitVectors(new B(0,0,1),n),i.scale.setScalar(hn),i.updateMatrix(),Bi.setMatrixAt(Bi.count++,i.matrix)}Bi.instanceMatrix.needsUpdate=!0}const Kt=new F1(tt),Ni=new lt(new gi(1.55,2.12,48),new Jt({color:16770614,side:Bt}));Ni.visible=!1;tt.add(Ni);const Rs=new N1({gameLogger:Tt,getContext:()=>({players:$?$.players:[],connectivity:We&&We.geometry?We.geometry.userData.connectivity:null})}),rt=new U1({onVertexClick:Yh,onTileClick:lr,getState:()=>{var i,e;return{connectivity:We&&We.geometry?We.geometry.userData.connectivity:null,vertexOwners:it,faceOwners:ct,mysteryBoxData:Kn,players:$?$.players:[],aiMoveTrail:Kt.getEntries(),world:Oe,regions:et==null?void 0:et.regions,scopes:et==null?void 0:et.scopes,playerId:$==null?void 0:$.currentPlayerIndex,launchSource:$==null?void 0:$.launchSource,suggestedVertex:$==null?void 0:$.suggestedVertex,isNukeTargeting:((i=$==null?void 0:$.armed)==null?void 0:i.type)==="nuke",torpedoTargets:(e=$==null?void 0:$.armed)==null?void 0:e.routes,canInteract:fn()}}}),Or=new URLSearchParams(location.search),mc=Or.get("demo")==="1",gc=Or.has("angle")||matchMedia("(prefers-reduced-motion: reduce)").matches,ad=Jn.degToRad(Number(Or.get("angle")??14)||0),cd=new cn(32,1,.1,1e3);cd.position.z=8.25;const _M=performance.now(),yM=By(document.getElementById("demo-planet"),yo,ad,gc);Or.get("autoplay")!=="1"&&(mc?(uo.style.display="none",Ot.setClearColor(132118,1)):(uo.style.setProperty("--stars",Fy()),document.getElementById("demo-planet").appendChild(yo),Oy(uo.querySelector(".setup-stage")),Xi.visible=!1,Ht.enabled=!1),jh(!0));function ld(){if(requestAnimationFrame(ld),Zi.open)return;if(Xi&&Xi.material.uniforms&&(Xi.material.uniforms.uTime.value=!$&&gc?0:performance.now()/1e3),!$&&et){const t=gc?0:(performance.now()-_M)/1e3;mc?(tt.rotation.set(-.23,ad+t*.058,-.06,"XYZ"),Ht.update()):yM(tt.rotation,performance.now()/1e3),et.animateScopes(t,!0),et.terrain.animate(t,et.scopes),We.material.userData.clock.value=t,Ot.render(Ki,mc?Et:cd);return}if(Mo&&Fi){const t=Et.position.length();Et.position.lerp(Fi,.1),Et.position.normalize().multiplyScalar(t),Et.lookAt(0,0,0),Et.position.distanceTo(Fi)<.1&&(Mo=!1,Fi=null),Ht.update()}else Ht.update(),Ro&&(tt.rotation.y+=.001);const i=performance.now()/1e3,e=et==null?void 0:et.animateScopes(i);if(rt.visible){e&&rt.render();return}et&&(et.terrain.animate(i,et.scopes),We.material.userData.clock.value=i),Ot.render(Ki,Et)}ld();function On(){Rs&&Rs.render()}
