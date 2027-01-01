import{M as rc,A as Rd}from"./AudioController-UQGLG1oi.js";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uc="160",ta={ROTATE:0,DOLLY:1,PAN:2},Pd=0,wl=1,Ld=2,Vu=1,Gu=2,oi=3,Ri=0,rn=1,Xt=2,Ti=0,Vs=1,wo=2,El=3,Tl=4,Id=5,Wi=100,Dd=101,Nd=102,Al=103,Cl=104,Ud=200,Od=201,Fd=202,Bd=203,ac=204,cc=205,kd=206,zd=207,Vd=208,Gd=209,Hd=210,Wd=211,Xd=212,jd=213,qd=214,$d=0,Yd=1,Kd=2,Sr=3,Zd=4,Jd=5,Qd=6,ep=7,Hu=0,tp=1,np=2,Ai=0,ip=1,sp=2,op=3,rp=4,ap=5,cp=6,Wu=300,Xs=301,js=302,lc=303,fc=304,kr=306,uc=1e3,Vn=1001,hc=1002,sn=1003,Rl=1004,na=1005,Pn=1006,lp=1007,Eo=1008,Ci=1009,fp=1010,up=1011,Oc=1012,Xu=1013,bi=1014,Si=1015,To=1016,ju=1017,qu=1018,Ki=1020,hp=1021,Gn=1023,dp=1024,pp=1025,Zi=1026,qs=1027,mp=1028,$u=1029,gp=1030,Yu=1031,Ku=1033,ia=33776,sa=33777,oa=33778,ra=33779,Pl=35840,Ll=35841,Il=35842,Dl=35843,Zu=36196,Nl=37492,Ul=37496,Ol=37808,Fl=37809,Bl=37810,kl=37811,zl=37812,Vl=37813,Gl=37814,Hl=37815,Wl=37816,Xl=37817,jl=37818,ql=37819,$l=37820,Yl=37821,aa=36492,Kl=36494,Zl=36495,vp=36283,Jl=36284,Ql=36285,ef=36286,Ju=3e3,Ji=3001,yp=3200,_p=3201,Qu=0,xp=1,Dn="",Wt="srgb",fi="srgb-linear",Fc="display-p3",zr="display-p3-linear",wr="linear",xt="srgb",Er="rec709",Tr="p3",gs=7680,tf=519,Mp=512,bp=513,Sp=514,eh=515,wp=516,Ep=517,Tp=518,Ap=519,nf=35044,sf="300 es",dc=1035,ci=2e3,Ar=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let of=1234567;const po=Math.PI/180,Ao=180/Math.PI;function Js(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Cp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rp(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function Pp(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function Lp(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Up(i,e){return i+Math.random()*(e-i)}function Op(i){return i*(.5-Math.random())}function Fp(i){i!==void 0&&(of=i);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bp(i){return i*po}function kp(i){return i*Ao}function pc(i){return(i&i-1)===0&&i!==0}function zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),f=r((e+n)/2),h=o((e-n)/2),u=r((e-n)/2),p=o((n-e)/2),v=r((n-e)/2);switch(s){case"XYX":i.set(a*f,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*v,c*p,a*l);break;case"YXY":i.set(c*p,a*f,c*v,a*l);break;case"ZYZ":i.set(c*v,c*p,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ui={DEG2RAD:po,RAD2DEG:Ao,generateUUID:Js,clamp:Ot,euclideanModulo:Bc,mapLinear:Cp,inverseLerp:Rp,lerp:mo,damp:Pp,pingpong:Lp,smoothstep:Ip,smootherstep:Dp,randInt:Np,randFloat:Up,randFloatSpread:Op,seededRandom:Fp,degToRad:Bp,radToDeg:kp,isPowerOfTwo:pc,ceilPowerOfTwo:zp,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:Vp,normalize:Qt,denormalize:Ns};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,s,o,r,a,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=o,f[5]=c,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],v=n[8],m=s[0],g=s[3],d=s[6],_=s[1],y=s[4],x=s[7],S=s[2],b=s[5],T=s[8];return o[0]=r*m+a*_+c*S,o[3]=r*g+a*y+c*b,o[6]=r*d+a*x+c*T,o[1]=l*m+f*_+h*S,o[4]=l*g+f*y+h*b,o[7]=l*d+f*x+h*T,o[2]=u*m+p*_+v*S,o[5]=u*g+p*y+v*b,o[8]=u*d+p*x+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*r*f-t*a*l-n*o*f+n*a*c+s*o*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*r-a*l,u=a*c-f*o,p=l*o-r*c,v=t*h+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/v;return e[0]=h*m,e[1]=(s*l-f*n)*m,e[2]=(a*n-s*r)*m,e[3]=u*m,e[4]=(f*t-s*c)*m,e[5]=(s*o-a*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(r*t-n*o)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new it;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){const i=Rr("canvas");return i.style.display="block",i}const rf={};function go(i){i in rf||(rf[i]=!0,console.warn(i))}const af=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cf=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Go={[fi]:{transfer:wr,primaries:Er,toReference:i=>i,fromReference:i=>i},[Wt]:{transfer:xt,primaries:Er,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[zr]:{transfer:wr,primaries:Tr,toReference:i=>i.applyMatrix3(cf),fromReference:i=>i.applyMatrix3(af)},[Fc]:{transfer:xt,primaries:Tr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(cf),fromReference:i=>i.applyMatrix3(af).convertLinearToSRGB()}},Hp=new Set([fi,zr]),pt={enabled:!0,_workingColorSpace:fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Hp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Go[e].toReference,s=Go[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Go[i].primaries},getTransfer:function(i){return i===Dn?wr:Go[i].transfer}};function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vs;class nh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vs===void 0&&(vs=Rr("canvas")),vs.width=e.width,vs.height=e.height;const n=vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Gs(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gs(t[n]/255)*255):t[n]=Gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wp=0;class ih{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Js(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(fa(s[r].image)):o.push(fa(s[r]))}else o=fa(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xp=0;class dn extends fs{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,n=Vn,s=Vn,o=Pn,r=Eo,a=Gn,c=Ci,l=dn.DEFAULT_ANISOTROPY,f=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Js(),this.name="",this.source=new ih(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Ji?Wt:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uc:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uc:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Wt?Ji:Ju}set encoding(e){go("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?Wt:Dn}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Wu;dn.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,t=0,n=0,s=1){Gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],v=c[9],m=c[2],g=c[6],d=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-m)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+m)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,S=(d+1)/2,b=(f+u)/4,T=(h+m)/4,E=(v+g)/4;return y>x&&y>S?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=b/n,o=T/n):x>S?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=b/s,o=E/s):S<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),n=T/o,s=E/o),this.set(n,s,o,t),this}let _=Math.sqrt((g-v)*(g-v)+(h-m)*(h-m)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(h-m)/_,this.z=(u-f)/_,this.w=Math.acos((l+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jp extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);const s={width:e,height:t,depth:1};n.encoding!==void 0&&(go("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ji?Wt:Dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ih(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends jp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sh extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qp extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3];const u=o[r+0],p=o[r+1],v=o[r+2],m=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=v,e[t+3]=m;return}if(h!==m||c!==u||l!==p||f!==v){let g=1-a;const d=c*u+l*p+f*v+h*m,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const S=Math.sqrt(y),b=Math.atan2(S,d*_);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}const x=a*_;if(c=c*g+u*x,l=l*g+p*x,f=f*g+v*x,h=h*g+m*x,g===1-a){const S=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=S,l*=S,f*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=o[r],u=o[r+1],p=o[r+2],v=o[r+3];return e[t]=a*v+f*h+c*p-l*u,e[t+1]=c*v+f*u+l*h-a*p,e[t+2]=l*v+f*p+a*u-c*h,e[t+3]=f*v-a*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(o/2),u=c(n/2),p=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=u*f*h+l*p*v,this._y=l*p*h-u*f*v,this._z=l*f*v+u*p*h,this._w=l*f*h-u*p*v;break;case"YXZ":this._x=u*f*h+l*p*v,this._y=l*p*h-u*f*v,this._z=l*f*v-u*p*h,this._w=l*f*h+u*p*v;break;case"ZXY":this._x=u*f*h-l*p*v,this._y=l*p*h+u*f*v,this._z=l*f*v+u*p*h,this._w=l*f*h-u*p*v;break;case"ZYX":this._x=u*f*h-l*p*v,this._y=l*p*h+u*f*v,this._z=l*f*v-u*p*h,this._w=l*f*h+u*p*v;break;case"YZX":this._x=u*f*h+l*p*v,this._y=l*p*h+u*f*v,this._z=l*f*v-u*p*h,this._w=l*f*h-u*p*v;break;case"XZY":this._x=u*f*h-l*p*v,this._y=l*p*h-u*f*v,this._z=l*f*v+u*p*h,this._w=l*f*h+u*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+r*a+s*l-o*c,this._y=s*f+r*c+o*a-n*l,this._z=o*f+r*l+n*c-s*a,this._w=r*f-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),o=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(o),n*Math.cos(o),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),f=2*(a*t-o*s),h=2*(o*n-r*t);return this.x=t+c*l+r*h-a*f,this.y=n+c*f+a*l-o*h,this.z=s+c*h+o*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new H,lf=new Zt;class us{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,On):On.fromBufferAttribute(o,r),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Wo.subVectors(this.max,io),ys.subVectors(e.a,io),_s.subVectors(e.b,io),xs.subVectors(e.c,io),mi.subVectors(_s,ys),gi.subVectors(xs,_s),Bi.subVectors(ys,xs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];return!ha(t,ys,_s,xs,Wo)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,ys,_s,xs,Wo))?!1:(Xo.crossVectors(mi,gi),t=[Xo.x,Xo.y,Xo.z],ha(t,ys,_s,xs,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,Ho=new us,ys=new H,_s=new H,xs=new H,mi=new H,gi=new H,Bi=new H,io=new H,Wo=new H,Xo=new H,ki=new H;function ha(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ki.fromArray(i,o);const a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),f=n.dot(ki);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const $p=new us,so=new H,da=new H;class hs{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);const t=so.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(da)),this.expandByPoint(so.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new H,pa=new H,jo=new H,vi=new H,ma=new H,qo=new H,ga=new H;class Vr{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pa.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(pa);const o=e.distanceTo(t)*.5,r=-this.direction.dot(jo),a=vi.dot(this.direction),c=-vi.dot(jo),l=vi.lengthSq(),f=Math.abs(1-r*r);let h,u,p,v;if(f>0)if(h=r*c-a,u=r*a-c,v=o*f,h>=0)if(u>=-v)if(u<=v){const m=1/f;h*=m,u*=m,p=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-v?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),p=-h*h+u*(u+2*c)+l):u<=v?(h=0,u=Math.min(Math.max(-o,-c),o),p=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),p=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pa).addScaledVector(jo,u),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(o=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(o=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,o){ma.subVectors(t,e),qo.subVectors(n,e),ga.crossVectors(ma,qo);let r=this.direction.dot(ga),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;vi.subVectors(this.origin,e);const c=a*this.direction.dot(qo.crossVectors(vi,qo));if(c<0)return null;const l=a*this.direction.dot(ma.cross(vi));if(l<0||c+l>r)return null;const f=-a*vi.dot(ga);return f<0?null:this.at(f/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,n,s,o,r,a,c,l,f,h,u,p,v,m,g){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,f,h,u,p,v,m,g)}set(e,t,n,s,o,r,a,c,l,f,h,u,p,v,m,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=v,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),o=1/Ms.setFromMatrixColumn(e,1).length(),r=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const u=r*f,p=r*h,v=a*f,m=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+v*l,t[5]=u-m*l,t[9]=-a*c,t[2]=m-u*l,t[6]=v+p*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*f,p=c*h,v=l*f,m=l*h;t[0]=u+m*a,t[4]=v*a-p,t[8]=r*l,t[1]=r*h,t[5]=r*f,t[9]=-a,t[2]=p*a-v,t[6]=m+u*a,t[10]=r*c}else if(e.order==="ZXY"){const u=c*f,p=c*h,v=l*f,m=l*h;t[0]=u-m*a,t[4]=-r*h,t[8]=v+p*a,t[1]=p+v*a,t[5]=r*f,t[9]=m-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){const u=r*f,p=r*h,v=a*f,m=a*h;t[0]=c*f,t[4]=v*l-p,t[8]=u*l+m,t[1]=c*h,t[5]=m*l+u,t[9]=p*l-v,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,p=r*l,v=a*c,m=a*l;t[0]=c*f,t[4]=m-u*h,t[8]=v*h+p,t[1]=h,t[5]=r*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*h+v,t[10]=u-m*h}else if(e.order==="XZY"){const u=r*c,p=r*l,v=a*c,m=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+m,t[5]=r*f,t[9]=p*h-v,t[2]=v*h-p,t[6]=a*f,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Kp)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),yi.crossVectors(n,mn),yi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),yi.crossVectors(n,mn)),yi.normalize(),$o.crossVectors(mn,yi),s[0]=yi.x,s[4]=$o.x,s[8]=mn.x,s[1]=yi.y,s[5]=$o.y,s[9]=mn.y,s[2]=yi.z,s[6]=$o.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],v=n[2],m=n[6],g=n[10],d=n[14],_=n[3],y=n[7],x=n[11],S=n[15],b=s[0],T=s[4],E=s[8],M=s[12],w=s[1],A=s[5],C=s[9],L=s[13],R=s[2],I=s[6],P=s[10],U=s[14],z=s[3],B=s[7],F=s[11],G=s[15];return o[0]=r*b+a*w+c*R+l*z,o[4]=r*T+a*A+c*I+l*B,o[8]=r*E+a*C+c*P+l*F,o[12]=r*M+a*L+c*U+l*G,o[1]=f*b+h*w+u*R+p*z,o[5]=f*T+h*A+u*I+p*B,o[9]=f*E+h*C+u*P+p*F,o[13]=f*M+h*L+u*U+p*G,o[2]=v*b+m*w+g*R+d*z,o[6]=v*T+m*A+g*I+d*B,o[10]=v*E+m*C+g*P+d*F,o[14]=v*M+m*L+g*U+d*G,o[3]=_*b+y*w+x*R+S*z,o[7]=_*T+y*A+x*I+S*B,o[11]=_*E+y*C+x*P+S*F,o[15]=_*M+y*L+x*U+S*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],p=e[14],v=e[3],m=e[7],g=e[11],d=e[15];return v*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*p-n*c*p)+m*(+t*c*p-t*l*u+o*r*u-s*r*p+s*l*f-o*c*f)+g*(+t*l*h-t*a*p-o*r*h+n*r*p+o*a*f-n*l*f)+d*(-s*a*f-t*c*h+t*a*u+s*r*h-n*r*u+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],p=e[11],v=e[12],m=e[13],g=e[14],d=e[15],_=h*g*l-m*u*l+m*c*p-a*g*p-h*c*d+a*u*d,y=v*u*l-f*g*l-v*c*p+r*g*p+f*c*d-r*u*d,x=f*m*l-v*h*l+v*a*p-r*m*p-f*a*d+r*h*d,S=v*h*c-f*m*c-v*a*u+r*m*u+f*a*g-r*h*g,b=t*_+n*y+s*x+o*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=_*T,e[1]=(m*u*o-h*g*o-m*s*p+n*g*p+h*s*d-n*u*d)*T,e[2]=(a*g*o-m*c*o+m*s*l-n*g*l-a*s*d+n*c*d)*T,e[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*p-n*c*p)*T,e[4]=y*T,e[5]=(f*g*o-v*u*o+v*s*p-t*g*p-f*s*d+t*u*d)*T,e[6]=(v*c*o-r*g*o-v*s*l+t*g*l+r*s*d-t*c*d)*T,e[7]=(r*u*o-f*c*o+f*s*l-t*u*l-r*s*p+t*c*p)*T,e[8]=x*T,e[9]=(v*h*o-f*m*o-v*n*p+t*m*p+f*n*d-t*h*d)*T,e[10]=(r*m*o-v*a*o+v*n*l-t*m*l-r*n*d+t*a*d)*T,e[11]=(f*a*o-r*h*o-f*n*l+t*h*l+r*n*p-t*a*p)*T,e[12]=S*T,e[13]=(f*m*s-v*h*s+v*n*u-t*m*u-f*n*g+t*h*g)*T,e[14]=(v*a*s-r*m*s-v*n*c+t*m*c+r*n*g-t*a*g)*T,e[15]=(r*h*s-f*a*s+f*n*c-t*h*c-r*n*u+t*a*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,f=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*r,0,l*c-s*a,f*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,f=r+r,h=a+a,u=o*l,p=o*f,v=o*h,m=r*f,g=r*h,d=a*h,_=c*l,y=c*f,x=c*h,S=n.x,b=n.y,T=n.z;return s[0]=(1-(m+d))*S,s[1]=(p+x)*S,s[2]=(v-y)*S,s[3]=0,s[4]=(p-x)*b,s[5]=(1-(u+d))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(v+y)*T,s[9]=(g-_)*T,s[10]=(1-(u+m))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=Ms.set(s[0],s[1],s[2]).length();const r=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);const l=1/o,f=1/r,h=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=ci){const c=this.elements,l=2*o/(t-e),f=2*o/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let p,v;if(a===ci)p=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===Ar)p=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=ci){const c=this.elements,l=1/(t-e),f=1/(n-s),h=1/(r-o),u=(t+e)*l,p=(n+s)*f;let v,m;if(a===ci)v=(r+o)*h,m=-2*h;else if(a===Ar)v=o*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=m,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ms=new H,Fn=new _t,Yp=new H(0,0,0),Kp=new H(1,1,1),yi=new H,$o=new H,mn=new H,ff=new _t,uf=new Zt;class Gr{constructor(e=0,t=0,n=0,s=Gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gr.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zp=0;const hf=new H,bs=new Zt,ni=new _t,Yo=new H,oo=new H,Jp=new H,Qp=new Zt,df=new H(1,0,0),pf=new H(0,1,0),mf=new H(0,0,1),em={type:"added"},tm={type:"removed"};class vt extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new H,t=new Gr,n=new Zt,s=new H(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new it}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(oo,Yo,this.up):ni.lookAt(Yo,oo,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ni),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(em)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++){const o=t[n];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++){const a=s[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];o(e.shapes,h)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){const a=r(e.geometries),c=r(e.materials),l=r(e.textures),f=r(e.images),h=r(e.shapes),u=r(e.skeletons),p=r(e.animations),v=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new H(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new H,ii=new H,va=new H,si=new H,Ss=new H,ws=new H,gf=new H,ya=new H,_a=new H,xa=new H;let Ko=!1;class zn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Bn.subVectors(s,t),ii.subVectors(n,t),va.subVectors(e,t);const r=Bn.dot(Bn),a=Bn.dot(ii),c=Bn.dot(va),l=ii.dot(ii),f=ii.dot(va),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,p=(l*c-a*f)*u,v=(r*f-a*c)*u;return o.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getUV(e,t,n,s,o,r,a,c){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),this.getInterpolation(e,t,n,s,o,r,a,c)}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,si.x),c.addScaledVector(r,si.y),c.addScaledVector(a,si.z),c)}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),ii.subVectors(e,t),Bn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,o){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),zn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}getInterpolation(e,t,n,s,o){return zn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;Ss.subVectors(s,n),ws.subVectors(o,n),ya.subVectors(e,n);const c=Ss.dot(ya),l=ws.dot(ya);if(c<=0&&l<=0)return t.copy(n);_a.subVectors(e,s);const f=Ss.dot(_a),h=ws.dot(_a);if(f>=0&&h<=f)return t.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return r=c/(c-f),t.copy(n).addScaledVector(Ss,r);xa.subVectors(e,o);const p=Ss.dot(xa),v=ws.dot(xa);if(v>=0&&p<=v)return t.copy(o);const m=p*l-c*v;if(m<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(ws,a);const g=f*v-p*h;if(g<=0&&h-f>=0&&p-v>=0)return gf.subVectors(o,s),a=(h-f)/(h-f+(p-v)),t.copy(s).addScaledVector(gf,a);const d=1/(g+m+u);return r=m*d,a=u*d,t.copy(n).addScaledVector(Ss,r).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Ma(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Bc(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Ma(r,o,e+1/3),this.g=Ma(r,o,e),this.b=Ma(r,o,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return pt.fromWorkingColorSpace($t.copy(this),e),Math.round(Ot($t.r*255,0,255))*65536+Math.round(Ot($t.g*255,0,255))*256+Math.round(Ot($t.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,o=$t.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const f=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=f<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Wt){pt.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Zo);const n=mo(_i.h,Zo.h,t),s=mo(_i.s,Zo.s,t),o=mo(_i.l,Zo.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ge;Ge.NAMES=oh;let nm=0;class ds extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Vs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class an extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new H,Jo=new Be;class Yt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),o=Qt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}}class rh extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ah extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let im=0;const En=new _t,ba=new vt,Es=new H,gn=new us,ro=new us,zt=new H;class Et extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?ah:rh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new it().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];gn.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(gn.min,ro.min),gn.expandByPoint(zt),zt.addVectors(gn.max,ro.max),gn.expandByPoint(zt)):(gn.expandByPoint(ro.min),gn.expandByPoint(ro.max))}gn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)zt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)zt.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(e,l),zt.add(Es)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,s=t.position.array,o=t.normal.array,r=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],f=[];for(let w=0;w<a;w++)l[w]=new H,f[w]=new H;const h=new H,u=new H,p=new H,v=new Be,m=new Be,g=new Be,d=new H,_=new H;function y(w,A,C){h.fromArray(s,w*3),u.fromArray(s,A*3),p.fromArray(s,C*3),v.fromArray(r,w*2),m.fromArray(r,A*2),g.fromArray(r,C*2),u.sub(h),p.sub(h),m.sub(v),g.sub(v);const L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(d.copy(u).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(L),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(L),l[w].add(d),l[A].add(d),l[C].add(d),f[w].add(_),f[A].add(_),f[C].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let w=0,A=x.length;w<A;++w){const C=x[w],L=C.start,R=C.count;for(let I=L,P=L+R;I<P;I+=3)y(n[I+0],n[I+1],n[I+2])}const S=new H,b=new H,T=new H,E=new H;function M(w){T.fromArray(o,w*3),E.copy(T);const A=l[w];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(E,A);const L=b.dot(f[w])<0?-1:1;c[w*4]=S.x,c[w*4+1]=S.y,c[w*4+2]=S.z,c[w*4+3]=L}for(let w=0,A=x.length;w<A;++w){const C=x[w],L=C.start,R=C.count;for(let I=L,P=L+R;I<P;I+=3)M(n[I+0]),M(n[I+1]),M(n[I+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new H,o=new H,r=new H,a=new H,c=new H,l=new H,f=new H,h=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){const v=e.getX(u+0),m=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),f.subVectors(r,o),h.subVectors(s,o),f.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,o),h.subVectors(s,o),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let p=0,v=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*f;for(let d=0;d<f;d++)u[v++]=l[p++]}return new Yt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const o=e.morphAttributes;for(const l in o){const f=[],h=o[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,f=r.length;l<f;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vf=new _t,zi=new Vr,Qo=new hs,yf=new H,Ts=new H,As=new H,Cs=new H,Sa=new H,er=new H,tr=new Be,nr=new Be,ir=new Be,_f=new H,xf=new H,Mf=new H,sr=new H,or=new H;class gt extends vt{constructor(e=new Et,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){er.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const f=a[c],h=o[c];f!==0&&(Sa.fromBufferAttribute(h,e),r?er.addScaledVector(Sa,f):er.addScaledVector(Sa.sub(t),f))}t.add(er)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(o),zi.copy(e.ray).recast(e.near),!(Qo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Qo,yf)===null||zi.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(o).invert(),zi.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,f=o.attributes.uv1,h=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,m=u.length;v<m;v++){const g=u[v],d=r[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,S=y;x<S;x+=3){const b=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);s=rr(this,d,e,n,l,f,h,b,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=v,d=m;g<d;g+=3){const _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=rr(this,r,e,n,l,f,h,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,m=u.length;v<m;v++){const g=u[v],d=r[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,S=y;x<S;x+=3){const b=x,T=x+1,E=x+2;s=rr(this,d,e,n,l,f,h,b,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=v,d=m;g<d;g+=3){const _=g,y=g+1,x=g+2;s=rr(this,r,e,n,l,f,h,_,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function sm(i,e,t,n,s,o,r,a){let c;if(e.side===rn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Ri,a),c===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(or);return l<t.near||l>t.far?null:{distance:l,point:or.clone(),object:i}}function rr(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,Ts),i.getVertexPosition(c,As),i.getVertexPosition(l,Cs);const f=sm(i,e,t,n,Ts,As,Cs,sr);if(f){s&&(tr.fromBufferAttribute(s,a),nr.fromBufferAttribute(s,c),ir.fromBufferAttribute(s,l),f.uv=zn.getInterpolation(sr,Ts,As,Cs,tr,nr,ir,new Be)),o&&(tr.fromBufferAttribute(o,a),nr.fromBufferAttribute(o,c),ir.fromBufferAttribute(o,l),f.uv1=zn.getInterpolation(sr,Ts,As,Cs,tr,nr,ir,new Be),f.uv2=f.uv1),r&&(_f.fromBufferAttribute(r,a),xf.fromBufferAttribute(r,c),Mf.fromBufferAttribute(r,l),f.normal=zn.getInterpolation(sr,Ts,As,Cs,_f,xf,Mf,new H),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new H,materialIndex:0};zn.getNormal(Ts,As,Cs,h.normal),f.face=h}return f}class jn extends Et{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],f=[],h=[];let u=0,p=0;v("z","y","x",-1,-1,n,t,e,r,o,0),v("z","y","x",1,-1,n,t,-e,r,o,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,o,4),v("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(h,2));function v(m,g,d,_,y,x,S,b,T,E,M){const w=x/T,A=S/E,C=x/2,L=S/2,R=b/2,I=T+1,P=E+1;let U=0,z=0;const B=new H;for(let F=0;F<P;F++){const G=F*A-L;for(let W=0;W<I;W++){const O=W*w-C;B[m]=O*_,B[g]=G*y,B[d]=R,l.push(B.x,B.y,B.z),B[m]=0,B[g]=0,B[d]=b>0?1:-1,f.push(B.x,B.y,B.z),h.push(W/T),h.push(1-F/E),U+=1}}for(let F=0;F<E;F++)for(let G=0;G<T;G++){const W=u+G+I*F,O=u+G+I*(F+1),q=u+(G+1)+I*(F+1),te=u+(G+1)+I*F;c.push(W,O,te),c.push(O,q,te),z+=6}a.addGroup(p,z,M),p+=z,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){const e={};for(let t=0;t<i.length;t++){const n=$s(i[t]);for(const s in n)e[s]=n[s]}return e}function om(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){return i.getRenderTarget()===null?i.outputColorSpace:pt.workingColorSpace}const rm={clone:$s,merge:en};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class lh extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class yn extends lh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Rs=-90,Ps=1;class lm extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Rs,Ps,e,t);s.layers=this.layers,this.add(s);const o=new yn(Rs,Ps,e,t);o.layers=this.layers,this.add(o);const r=new yn(Rs,Ps,e,t);r.layers=this.layers,this.add(r);const a=new yn(Rs,Ps,e,t);a.layers=this.layers,this.add(a);const c=new yn(Rs,Ps,e,t);c.layers=this.layers,this.add(c);const l=new yn(Rs,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(const l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class fh extends dn{constructor(e,t,n,s,o,r,a,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,s,o,r,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fm extends is{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(go("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?Wt:Dn),this.texture=new fh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),o=new $n({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ti});o.uniforms.tEquirect.value=t;const r=new gt(s,o),a=t.minFilter;return t.minFilter===Eo&&(t.minFilter=Pn),new lm(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const wa=new H,um=new H,hm=new it;class Gi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=wa.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(wa).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new hs,ar=new H;class zc{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,o=new Gi,r=new Gi){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],u=s[7],p=s[8],v=s[9],m=s[10],g=s[11],d=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-o,u-l,g-p,x-d).normalize(),n[1].setComponents(c+o,u+l,g+p,x+d).normalize(),n[2].setComponents(c+r,u+f,g+v,x+_).normalize(),n[3].setComponents(c-r,u-f,g-v,x-_).normalize(),n[4].setComponents(c-a,u-h,g-m,x-y).normalize(),t===ci)n[5].setComponents(c+a,u+h,g+m,x+y).normalize();else if(t===Ar)n[5].setComponents(a,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ar.x=s.normal.x>0?e.max.x:e.min.x,ar.y=s.normal.y>0?e.max.y:e.min.y,ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uh(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function dm(i,e){const t=e.isWebGL2,n=new WeakMap;function s(l,f){const h=l.array,u=l.usage,p=h.byteLength,v=i.createBuffer();i.bindBuffer(f,v),i.bufferData(f,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)m=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function o(l,f,h){const u=f.array,p=f._updateRange,v=f.updateRanges;if(i.bindBuffer(h,l),p.count===-1&&v.length===0&&i.bufferSubData(h,0,u),v.length!==0){for(let m=0,g=v.length;m<g;m++){const d=v[m];t?i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):i.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const f=n.get(l);f&&(i.deleteBuffer(f.buffer),n.delete(l))}function c(l,f){if(l.isGLBufferAttribute){const u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);if(h===void 0)n.set(l,s(l,f));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(h.buffer,l,f),h.version=l.version}}return{get:r,remove:a,update:c}}class No extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=e/a,u=t/c,p=[],v=[],m=[],g=[];for(let d=0;d<f;d++){const _=d*u-r;for(let y=0;y<l;y++){const x=y*h-o;v.push(x,-_,0),m.push(0,0,1),g.push(y/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const y=_+l*d,x=_+l*(d+1),S=_+1+l*(d+1),b=_+1+l*d;p.push(y,x,b),p.push(x,S,b)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.width,e.height,e.widthSegments,e.heightSegments)}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`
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
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:vm,alphatest_fragment:ym,alphatest_pars_fragment:_m,aomap_fragment:xm,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Im,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Om,common:Fm,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:jm,envmap_common_pars_fragment:qm,envmap_pars_fragment:$m,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:a0,envmap_vertex:Km,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Qm,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:o0,lights_pars_begin:r0,lights_toon_fragment:c0,lights_toon_pars_fragment:l0,lights_phong_fragment:f0,lights_phong_pars_fragment:u0,lights_physical_fragment:h0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphcolor_vertex:A0,morphnormal_vertex:C0,morphtarget_pars_vertex:R0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:I0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:H0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:j0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:K0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:Q0,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:og,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:cg,uv_pars_fragment:lg,uv_pars_vertex:fg,uv_vertex:ug,worldpos_vertex:hg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:vg,cube_frag:yg,depth_vert:_g,depth_frag:xg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Ig,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Og,meshphysical_vert:Fg,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Vg,points_frag:Gg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:jg},De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Xn={basic:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([De.points,De.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([De.common,De.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([De.sprite,De.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:en([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:en([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Xn.physical={uniforms:en([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const cr={r:0,b:0,g:0};function qg(i,e,t,n,s,o,r){const a=new Ge(0);let c=o===!0?0:1,l,f,h=null,u=0,p=null;function v(g,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===kr)?(f===void 0&&(f=new gt(new jn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:$s(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=pt.getTransfer(y.colorSpace)!==xt,(h!==y||u!==y.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new No(2,2),new $n({name:"BackgroundMaterial",uniforms:$s(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function m(g,d){g.getRGB(cr,ch(i)),n.buffers.color.setClear(cr.r,cr.g,cr.b,d,r)}return{getClearColor:function(){return a},setClearColor:function(g,d=1){a.set(g),c=d,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,m(a,c)},render:v}}function $g(i,e,t,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),o=n.isWebGL2?null:e.get("OES_vertex_array_object"),r=n.isWebGL2||o!==null,a={},c=g(null);let l=c,f=!1;function h(R,I,P,U,z){let B=!1;if(r){const F=m(U,P,I);l!==F&&(l=F,p(l.object)),B=d(R,U,P,z),B&&_(R,U,P,z)}else{const F=I.wireframe===!0;(l.geometry!==U.id||l.program!==P.id||l.wireframe!==F)&&(l.geometry=U.id,l.program=P.id,l.wireframe=F,B=!0)}z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||f)&&(f=!1,E(R,I,P,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function u(){return n.isWebGL2?i.createVertexArray():o.createVertexArrayOES()}function p(R){return n.isWebGL2?i.bindVertexArray(R):o.bindVertexArrayOES(R)}function v(R){return n.isWebGL2?i.deleteVertexArray(R):o.deleteVertexArrayOES(R)}function m(R,I,P){const U=P.wireframe===!0;let z=a[R.id];z===void 0&&(z={},a[R.id]=z);let B=z[I.id];B===void 0&&(B={},z[I.id]=B);let F=B[U];return F===void 0&&(F=g(u()),B[U]=F),F}function g(R){const I=[],P=[],U=[];for(let z=0;z<s;z++)I[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:R,attributes:{},index:null}}function d(R,I,P,U){const z=l.attributes,B=I.attributes;let F=0;const G=P.getAttributes();for(const W in G)if(G[W].location>=0){const q=z[W];let te=B[W];if(te===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(te=R.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;F++}return l.attributesNum!==F||l.index!==U}function _(R,I,P,U){const z={},B=I.attributes;let F=0;const G=P.getAttributes();for(const W in G)if(G[W].location>=0){let q=B[W];q===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const te={};te.attribute=q,q&&q.data&&(te.data=q.data),z[W]=te,F++}l.attributes=z,l.attributesNum=F,l.index=U}function y(){const R=l.newAttributes;for(let I=0,P=R.length;I<P;I++)R[I]=0}function x(R){S(R,0)}function S(R,I){const P=l.newAttributes,U=l.enabledAttributes,z=l.attributeDivisors;P[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),z[R]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,I),z[R]=I)}function b(){const R=l.newAttributes,I=l.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==R[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function T(R,I,P,U,z,B,F){F===!0?i.vertexAttribIPointer(R,I,P,z,B):i.vertexAttribPointer(R,I,P,U,z,B)}function E(R,I,P,U){if(n.isWebGL2===!1&&(R.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();const z=U.attributes,B=P.getAttributes(),F=I.defaultAttributeValues;for(const G in B){const W=B[G];if(W.location>=0){let O=z[G];if(O===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){const q=O.normalized,te=O.itemSize,ae=t.get(O);if(ae===void 0)continue;const X=ae.buffer,Y=ae.type,ie=ae.bytesPerElement,de=n.isWebGL2===!0&&(Y===i.INT||Y===i.UNSIGNED_INT||O.gpuType===Xu);if(O.isInterleavedBufferAttribute){const Ae=O.data,Z=Ae.stride,Ce=O.offset;if(Ae.isInstancedInterleavedBuffer){for(let me=0;me<W.locationSize;me++)S(W.location+me,Ae.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let me=0;me<W.locationSize;me++)x(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,X);for(let me=0;me<W.locationSize;me++)T(W.location+me,te/W.locationSize,Y,q,Z*ie,(Ce+te/W.locationSize*me)*ie,de)}else{if(O.isInstancedBufferAttribute){for(let Ae=0;Ae<W.locationSize;Ae++)S(W.location+Ae,O.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Ae=0;Ae<W.locationSize;Ae++)x(W.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ae=0;Ae<W.locationSize;Ae++)T(W.location+Ae,te/W.locationSize,Y,q,te*ie,te/W.locationSize*Ae*ie,de)}}else if(F!==void 0){const q=F[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(W.location,q);break;case 3:i.vertexAttrib3fv(W.location,q);break;case 4:i.vertexAttrib4fv(W.location,q);break;default:i.vertexAttrib1fv(W.location,q)}}}}b()}function M(){C();for(const R in a){const I=a[R];for(const P in I){const U=I[P];for(const z in U)v(U[z].object),delete U[z];delete I[P]}delete a[R]}}function w(R){if(a[R.id]===void 0)return;const I=a[R.id];for(const P in I){const U=I[P];for(const z in U)v(U[z].object),delete U[z];delete I[P]}delete a[R.id]}function A(R){for(const I in a){const P=a[I];if(P[R.id]===void 0)continue;const U=P[R.id];for(const z in U)v(U[z].object),delete U[z];delete P[R.id]}}function C(){L(),f=!0,l!==c&&(l=c,p(l.object))}function L(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:C,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:x,disableUnusedAttributes:b}}function Yg(i,e,t,n){const s=n.isWebGL2;let o;function r(f){o=f}function a(f,h){i.drawArrays(o,f,h),t.update(h,o,1)}function c(f,h,u){if(u===0)return;let p,v;if(s)p=i,v="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](o,f,h,u),t.update(h,o,u)}function l(f,h,u){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u;v++)this.render(f[v],h[v]);else{p.multiDrawArraysWEBGL(o,f,0,h,0,u);let v=0;for(let m=0;m<u;m++)v+=h[m];t.update(v,o,1)}}this.setMode=r,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Kg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const r=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=r||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,x=r||e.has("OES_texture_float"),S=y&&x,b=r?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:o,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:x,floatVertexTextures:S,maxSamples:b}}function Zg(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new Gi,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){const v=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||v===null||v.length===0||o&&!g)o?f(null):l();else{const _=o?0:n,y=_*4;let x=d.clippingState||null;c.value=x,x=f(v,u,y,p);for(let S=0;S!==y;++S)x[S]=t[S];d.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,p,v){const m=h!==null?h.length:0;let g=null;if(m!==0){if(g=c.value,v!==!0||g===null){const d=p+m*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,x=p;y!==m;++y,x+=4)r.copy(h[y]).applyMatrix4(_,a),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function Jg(i){let e=new WeakMap;function t(r,a){return a===lc?r.mapping=Xs:a===fc&&(r.mapping=js),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===lc||a===fc)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new fm(c.height/2);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class hh extends lh{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Us=4,bf=[.125,.215,.35,.446,.526,.582],Xi=20,Ea=new hh,Sf=new Ge;let Ta=null,Aa=0,Ca=0;const Hi=(1+Math.sqrt(5))/2,Ls=1/Hi,wf=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Hi,Ls),new H(0,Hi,-Ls),new H(Ls,0,Hi),new H(-Ls,0,Hi),new H(Hi,Ls,0),new H(-Hi,Ls,0)];class Ef{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,Aa,Ca),e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:To,format:Gn,colorSpace:fi,depthBuffer:!1},s=Tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(o)),this._blurMaterial=ev(o,e,t)}return s}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,n,s){const a=new yn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Sf),f.toneMapping=Ai,f.autoClear=!1;const p=new an({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),v=new gt(new jn,p);let m=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(Sf),m=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const y=this._cubeSize;lr(s,_*y,d>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(v,a),f.render(e,a)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Xs||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new gt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;lr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Ea)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=wf[(s-1)%wf.length];this._blur(e,s-1,s,o,r)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new gt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),m=o/v,g=isFinite(o)?1+Math.floor(f*m):Xi;g>Xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);const d=[];let _=0;for(let T=0;T<Xi;++T){const E=T/m,M=Math.exp(-E*E/2);d.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=v,u.mipInt.value=y-n;const x=this._sizeLods[s],S=3*x*(s>y-Us?s-y+Us:0),b=4*(this._cubeSize-x);lr(t,S,b,3*x,2*x),c.setRenderTarget(t),c.render(h,Ea)}}function Qg(i){const e=[],t=[],n=[];let s=i;const o=i-Us+1+bf.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let c=1/a;r>i-Us?c=bf[r-i+Us-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,v=6,m=3,g=2,d=1,_=new Float32Array(m*v*p),y=new Float32Array(g*v*p),x=new Float32Array(d*v*p);for(let b=0;b<p;b++){const T=b%3*2/3-1,E=b>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(M,m*v*b),y.set(u,g*v*b);const w=[b,b,b,b,b,b];x.set(w,d*v*b)}const S=new Et;S.setAttribute("position",new Yt(_,m)),S.setAttribute("uv",new Yt(y,g)),S.setAttribute("faceIndex",new Yt(x,d)),e.push(S),s>Us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tf(i,e,t){const n=new is(i,e,t);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ev(i,e,t){const n=new Float32Array(Xi),s=new H(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Af(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Cf(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function tv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===lc||c===fc,f=c===Xs||c===js;if(l||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Ef(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||f&&h&&s(h)){t===null&&(t=new Ef(i));const u=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",o),u.texture}else return null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function nv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function iv(i,e,t,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);for(const v in u.morphAttributes){const m=u.morphAttributes[v];for(let g=0,d=m.length;g<d;g++)e.remove(m[g])}u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(e.remove(p),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const v in u)e.update(u[v],i.ARRAY_BUFFER);const p=h.morphAttributes;for(const v in p){const m=p[v];for(let g=0,d=m.length;g<d;g++)e.update(m[g],i.ARRAY_BUFFER)}}function l(h){const u=[],p=h.index,v=h.attributes.position;let m=0;if(p!==null){const _=p.array;m=p.version;for(let y=0,x=_.length;y<x;y+=3){const S=_[y+0],b=_[y+1],T=_[y+2];u.push(S,b,b,T,T,S)}}else if(v!==void 0){const _=v.array;m=v.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const S=y+0,b=y+1,T=y+2;u.push(S,b,b,T,T,S)}}else return;const g=new(th(u)?ah:rh)(u,1);g.version=m;const d=o.get(h);d&&e.remove(d),o.set(h,g)}function f(h){const u=o.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function sv(i,e,t,n){const s=n.isWebGL2;let o;function r(p){o=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function f(p,v){i.drawElements(o,v,a,p*c),t.update(v,o,1)}function h(p,v,m){if(m===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](o,v,a,p*c,m),t.update(v,o,m)}function u(p,v,m){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m;d++)this.render(p[d]/c,v[d]);else{g.multiDrawElementsWEBGL(o,v,0,a,p,0,m);let d=0;for(let _=0;_<m;_++)d+=v[_];t.update(d,o,1)}}this.setMode=r,this.setIndex=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=u}function ov(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rv(i,e){return i[0]-e[0]}function av(i,e){return Math.abs(e[1])-Math.abs(i[1])}function cv(i,e,t){const n={},s=new Float32Array(8),o=new WeakMap,r=new Gt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,f,h){const u=l.morphTargetInfluences;if(e.isWebGL2===!0){const p=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=p!==void 0?p.length:0;let m=o.get(f);if(m===void 0||m.count!==v){let R=function(){C.dispose(),o.delete(f),f.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();const _=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],b=f.morphAttributes.normal||[],T=f.morphAttributes.color||[];let E=0;_===!0&&(E=1),y===!0&&(E=2),x===!0&&(E=3);let M=f.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*w*4*v),C=new sh(A,M,w,v);C.type=Si,C.needsUpdate=!0;const L=E*4;for(let I=0;I<v;I++){const P=S[I],U=b[I],z=T[I],B=M*w*4*I;for(let F=0;F<P.count;F++){const G=F*L;_===!0&&(r.fromBufferAttribute(P,F),A[B+G+0]=r.x,A[B+G+1]=r.y,A[B+G+2]=r.z,A[B+G+3]=0),y===!0&&(r.fromBufferAttribute(U,F),A[B+G+4]=r.x,A[B+G+5]=r.y,A[B+G+6]=r.z,A[B+G+7]=0),x===!0&&(r.fromBufferAttribute(z,F),A[B+G+8]=r.x,A[B+G+9]=r.y,A[B+G+10]=r.z,A[B+G+11]=z.itemSize===4?r.w:1)}}m={count:v,texture:C,size:new Be(M,w)},o.set(f,m),f.addEventListener("dispose",R)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];const d=f.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",d),h.getUniforms().setValue(i,"morphTargetInfluences",u),h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{const p=u===void 0?0:u.length;let v=n[f.id];if(v===void 0||v.length!==p){v=[];for(let y=0;y<p;y++)v[y]=[y,0];n[f.id]=v}for(let y=0;y<p;y++){const x=v[y];x[0]=y,x[1]=u[y]}v.sort(av);for(let y=0;y<8;y++)y<p&&v[y][1]?(a[y][0]=v[y][0],a[y][1]=v[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(rv);const m=f.morphAttributes.position,g=f.morphAttributes.normal;let d=0;for(let y=0;y<8;y++){const x=a[y],S=x[0],b=x[1];S!==Number.MAX_SAFE_INTEGER&&b?(m&&f.getAttribute("morphTarget"+y)!==m[S]&&f.setAttribute("morphTarget"+y,m[S]),g&&f.getAttribute("morphNormal"+y)!==g[S]&&f.setAttribute("morphNormal"+y,g[S]),s[y]=b,d+=b):(m&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),g&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),s[y]=0)}const _=f.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function lv(i,e,t,n){let s=new WeakMap;function o(c){const l=n.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}class dh extends dn{constructor(e,t,n,s,o,r,a,c,l,f){if(f=f!==void 0?f:Zi,f!==Zi&&f!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Zi&&(n=bi),n===void 0&&f===qs&&(n=Ki),super(null,s,o,r,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ph=new dn,mh=new dh(1,1);mh.compareFunction=eh;const gh=new sh,vh=new qp,yh=new fh,Rf=[],Pf=[],Lf=new Float32Array(16),If=new Float32Array(9),Df=new Float32Array(4);function Qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Rf[s];if(o===void 0&&(o=new Float32Array(s),Rf[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hr(i,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Df.set(n),i.uniformMatrix2fv(this.addr,!1,Df),Bt(t,n)}}function mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;If.set(n),i.uniformMatrix3fv(this.addr,!1,If),Bt(t,n)}}function gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),Bt(t,n)}}function vv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Ev(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const o=this.type===i.SAMPLER_2D_SHADOW?mh:ph;t.setTexture2D(e||o,s)}function Tv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function Av(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yh,s)}function Cv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gh,s)}function Rv(i){switch(i){case 5126:return fv;case 35664:return uv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){const t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){const t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){const t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Nv(i,e){const t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uv(i,e){const t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ov(i,e){const t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fv(i,e){i.uniform1iv(this.addr,e)}function Bv(i,e){i.uniform2iv(this.addr,e)}function kv(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function Vv(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){const n=this.cache,s=e.length,o=Hr(t,s);Ft(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||ph,o[r])}function jv(i,e,t){const n=this.cache,s=e.length,o=Hr(t,s);Ft(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||vh,o[r])}function qv(i,e,t){const n=this.cache,s=e.length,o=Hr(t,s);Ft(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||yh,o[r])}function $v(i,e,t){const n=this.cache,s=e.length,o=Hr(t,s);Ft(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||gh,o[r])}function Yv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Iv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}class Kv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const o=Ra.exec(n),r=Ra.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Nf(t,l===void 0?new Kv(a,i,e):new Zv(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Jv(a),Nf(t,h)),t=h}}}class _r{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Qv(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Uf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ey=37297;let ty=0;function ny(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function iy(i){const e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(i);let n;switch(e===t?n="":e===Tr&&t===Er?n="LinearDisplayP3ToLinearSRGB":e===Er&&t===Tr&&(n="LinearSRGBToLinearDisplayP3"),i){case fi:case zr:return[n,"LinearTransferOETF"];case Wt:case Fc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Of(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(e),r)}else return s}function sy(i,e){const t=iy(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function oy(i,e){let t;switch(e){case ip:t="Linear";break;case sp:t="Reinhard";break;case op:t="OptimizedCineon";break;case rp:t="ACESFilmic";break;case cp:t="AgX";break;case ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ry(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Os).join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Os).join(`
`)}function cy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ly(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Os(i){return i!==""}function Ff(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(fy,hy)}const uy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hy(i,e){let t=et[e];if(t===void 0){const n=uy.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}const dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(dy,py)}function py(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function zf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function my(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case js:e="ENVMAP_TYPE_CUBE";break;case kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function yy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hu:e="ENVMAP_BLENDING_MULTIPLY";break;case tp:e="ENVMAP_BLENDING_MIX";break;case np:e="ENVMAP_BLENDING_ADD";break}return e}function _y(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function xy(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const c=my(t),l=gy(t),f=vy(t),h=yy(t),u=_y(t),p=t.isWebGL2?"":ry(t),v=ay(t),m=cy(o),g=s.createProgram();let d,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Os).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Os).join(`
`),_.length>0&&(_+=`
`)):(d=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),_=[p,zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?et.tonemapping_pars_fragment:"",t.toneMapping!==Ai?oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),r=mc(r),r=Ff(r,t),r=Bf(r,t),a=mc(a),a=Ff(a,t),a=Bf(a,t),r=kf(r),a=kf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const x=y+d+r,S=y+_+a,b=Uf(s,s.VERTEX_SHADER,x),T=Uf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(g).trim(),R=s.getShaderInfoLog(b).trim(),I=s.getShaderInfoLog(T).trim();let P=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{const z=Of(s,b,"vertex"),B=Of(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+L+`
`+z+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(R===""||I==="")&&(U=!1);U&&(C.diagnostics={runnable:P,programLog:L,vertexShader:{log:R,prefix:d},fragmentShader:{log:I,prefix:_}})}s.deleteShader(b),s.deleteShader(T),M=new _r(s,g),w=ly(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,ey)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}let My=0;class by{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Sy(e),t.set(e,n)),n}}class Sy{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}}function wy(i,e,t,n,s,o,r){const a=new kc,c=new by,l=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return M===0?"uv":`uv${M}`}function g(M,w,A,C,L){const R=C.fog,I=L.geometry,P=M.isMeshStandardMaterial?C.environment:null,U=(M.isMeshStandardMaterial?t:e).get(M.envMap||P),z=U&&U.mapping===kr?U.image.height:null,B=v[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=F!==void 0?F.length:0;let W=0;I.morphAttributes.position!==void 0&&(W=1),I.morphAttributes.normal!==void 0&&(W=2),I.morphAttributes.color!==void 0&&(W=3);let O,q,te,ae;if(B){const Fe=Xn[B];O=Fe.vertexShader,q=Fe.fragmentShader}else O=M.vertexShader,q=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),ae=c.getFragmentShaderID(M);const X=i.getRenderTarget(),Y=L.isInstancedMesh===!0,ie=L.isBatchedMesh===!0,de=!!M.map,Ae=!!M.matcap,Z=!!U,Ce=!!M.aoMap,me=!!M.lightMap,Q=!!M.bumpMap,le=!!M.normalMap,Se=!!M.displacementMap,ge=!!M.emissiveMap,N=!!M.metalnessMap,D=!!M.roughnessMap,$=M.anisotropy>0,ne=M.clearcoat>0,ee=M.iridescence>0,ce=M.sheen>0,Me=M.transmission>0,ye=$&&!!M.anisotropyMap,K=ne&&!!M.clearcoatMap,ve=ne&&!!M.clearcoatNormalMap,_e=ne&&!!M.clearcoatRoughnessMap,re=ee&&!!M.iridescenceMap,Le=ee&&!!M.iridescenceThicknessMap,Ue=ce&&!!M.sheenColorMap,we=ce&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,be=!!M.specularColorMap,Re=!!M.specularIntensityMap,Oe=Me&&!!M.transmissionMap,He=Me&&!!M.thicknessMap,Ne=!!M.gradientMap,j=!!M.alphaMap,V=M.alphaTest>0,se=!!M.alphaHash,fe=!!M.extensions,Ee=!!I.attributes.uv1,xe=!!I.attributes.uv2,Te=!!I.attributes.uv3;let ze=Ai;return M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ze=i.toneMapping),{isWebGL2:f,shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:O,fragmentShader:q,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ie,instancing:Y,instancingColor:Y&&L.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:fi,map:de,matcap:Ae,envMap:Z,envMapMode:Z&&U.mapping,envMapCubeUVHeight:z,aoMap:Ce,lightMap:me,bumpMap:Q,normalMap:le,displacementMap:u&&Se,emissiveMap:ge,normalMapObjectSpace:le&&M.normalMapType===xp,normalMapTangentSpace:le&&M.normalMapType===Qu,metalnessMap:N,roughnessMap:D,anisotropy:$,anisotropyMap:ye,clearcoat:ne,clearcoatMap:K,clearcoatNormalMap:ve,clearcoatRoughnessMap:_e,iridescence:ee,iridescenceMap:re,iridescenceThicknessMap:Le,sheen:ce,sheenColorMap:Ue,sheenRoughnessMap:we,specularMap:Pe,specularColorMap:be,specularIntensityMap:Re,transmission:Me,transmissionMap:Oe,thicknessMap:He,gradientMap:Ne,opaque:M.transparent===!1&&M.blending===Vs,alphaMap:j,alphaTest:V,alphaHash:se,combine:M.combine,mapUv:de&&m(M.map.channel),aoMapUv:Ce&&m(M.aoMap.channel),lightMapUv:me&&m(M.lightMap.channel),bumpMapUv:Q&&m(M.bumpMap.channel),normalMapUv:le&&m(M.normalMap.channel),displacementMapUv:Se&&m(M.displacementMap.channel),emissiveMapUv:ge&&m(M.emissiveMap.channel),metalnessMapUv:N&&m(M.metalnessMap.channel),roughnessMapUv:D&&m(M.roughnessMap.channel),anisotropyMapUv:ye&&m(M.anisotropyMap.channel),clearcoatMapUv:K&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(M.sheenRoughnessMap.channel),specularMapUv:Pe&&m(M.specularMap.channel),specularColorMapUv:be&&m(M.specularColorMap.channel),specularIntensityMapUv:Re&&m(M.specularIntensityMap.channel),transmissionMapUv:Oe&&m(M.transmissionMap.channel),thicknessMapUv:He&&m(M.thicknessMap.channel),alphaMapUv:j&&m(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(le||$),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Ee,vertexUv2s:xe,vertexUv3s:Te,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(de||j),fog:!!R,useFog:M.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,useLegacyLights:i._useLegacyLights,decodeVideoTexture:de&&M.map.isVideoTexture===!0&&pt.getTransfer(M.map.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:fe&&M.extensions.derivatives===!0,extensionFragDepth:fe&&M.extensions.fragDepth===!0,extensionDrawBuffers:fe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)w.push(A),w.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){const w=v[M.type];let A;if(w){const C=Xn[w];A=rm.clone(C.uniforms)}else A=M.uniforms;return A}function S(M,w){let A;for(let C=0,L=l.length;C<L;C++){const R=l[C];if(R.cacheKey===w){A=R,++A.usedTimes;break}}return A===void 0&&(A=new xy(i,w,M,o),l.push(A)),A}function b(M){if(--M.usedTimes===0){const w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),M.destroy()}}function T(M){c.remove(M)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:E}}function Ey(){let i=new WeakMap;function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function t(o){i.delete(o)}function n(o,r,a){i.get(o)[r]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Ty(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gf(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(h,u,p,v,m,g){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=m,d.group=g),e++,d}function a(h,u,p,v,m,g){const d=r(h,u,p,v,m,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,u,p,v,m,g){const d=r(h,u,p,v,m,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,u){t.length>1&&t.sort(h||Ty),n.length>1&&n.sort(u||Vf),s.length>1&&s.sort(u||Vf)}function f(){for(let h=e,u=i.length;h<u;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:f,sort:l}}function Ay(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Gf,i.set(n,[r])):s>=o.length?(r=new Gf,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ge};break;case"SpotLight":t={position:new H,direction:new H,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Ry(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Py=0;function Ly(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iy(i,e){const t=new Cy,n=Ry(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new H);const o=new H,r=new _t,a=new _t;function c(f,h){let u=0,p=0,v=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let m=0,g=0,d=0,_=0,y=0,x=0,S=0,b=0,T=0,E=0,M=0;f.sort(Ly);const w=h===!0?Math.PI:1;for(let C=0,L=f.length;C<L;C++){const R=f[C],I=R.color,P=R.intensity,U=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*P*w,p+=I.g*P*w,v+=I.b*P*w;else if(R.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(R.sh.coefficients[B],P);M++}else if(R.isDirectionalLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity*w),R.castShadow){const F=R.shadow,G=n.get(R);G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,s.directionalShadow[m]=G,s.directionalShadowMap[m]=z,s.directionalShadowMatrix[m]=R.shadow.matrix,x++}s.directional[m]=B,m++}else if(R.isSpotLight){const B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(I).multiplyScalar(P*w),B.distance=U,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,s.spot[d]=B;const F=R.shadow;if(R.map&&(s.spotLightMap[T]=R.map,T++,F.updateMatrices(R),R.castShadow&&E++),s.spotLightMatrix[d]=F.matrix,R.castShadow){const G=n.get(R);G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,s.spotShadow[d]=G,s.spotShadowMap[d]=z,b++}d++}else if(R.isRectAreaLight){const B=t.get(R);B.color.copy(I).multiplyScalar(P),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),s.rectArea[_]=B,_++}else if(R.isPointLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity*w),B.distance=R.distance,B.decay=R.decay,R.castShadow){const F=R.shadow,G=n.get(R);G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,s.pointShadow[g]=G,s.pointShadowMap[g]=z,s.pointShadowMatrix[g]=R.shadow.matrix,S++}s.point[g]=B,g++}else if(R.isHemisphereLight){const B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(P*w),B.groundColor.copy(R.groundColor).multiplyScalar(P*w),s.hemi[y]=B,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=v;const A=s.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==d||A.rectAreaLength!==_||A.hemiLength!==y||A.numDirectionalShadows!==x||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==M)&&(s.directional.length=m,s.spot.length=d,s.rectArea.length=_,s.point.length=g,s.hemi.length=y,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=b+T-E,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=E,s.numLightProbes=M,A.directionalLength=m,A.pointLength=g,A.spotLength=d,A.rectAreaLength=_,A.hemiLength=y,A.numDirectionalShadows=x,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=M,s.version=Py++)}function l(f,h){let u=0,p=0,v=0,m=0,g=0;const d=h.matrixWorldInverse;for(let _=0,y=f.length;_<y;_++){const x=f[_];if(x.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(d),u++}else if(x.isSpotLight){const S=s.spot[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(d),v++}else if(x.isRectAreaLight){const S=s.rectArea[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(x.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const S=s.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const S=s.hemi[g];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(d),g++}}}return{setup:c,setupView:l,state:s}}function Hf(i,e){const t=new Iy(i,e),n=[],s=[];function o(){n.length=0,s.length=0}function r(h){n.push(h)}function a(h){s.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:o,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function Dy(i,e){let t=new WeakMap;function n(o,r=0){const a=t.get(o);let c;return a===void 0?(c=new Hf(i,e),t.set(o,[c])):r>=a.length?(c=new Hf(i,e),a.push(c)):c=a[r],c}function s(){t=new WeakMap}return{get:n,dispose:s}}class Ny extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uy extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`;function By(i,e,t){let n=new zc;const s=new Be,o=new Be,r=new Gt,a=new Ny({depthPacking:_p}),c=new Uy,l={},f=t.maxTextureSize,h={[Ri]:rn,[rn]:Ri,[Xt]:Xt},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Oy,fragmentShader:Fy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new Et;v.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new gt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let d=this.type;this.render=function(b,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ti),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=d!==oi&&this.type===oi,R=d===oi&&this.type!==oi;for(let I=0,P=b.length;I<P;I++){const U=b[I],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const B=z.getFrameExtents();if(s.multiply(B),o.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/B.x),s.x=o.x*B.x,z.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/B.y),s.y=o.y*B.y,z.mapSize.y=o.y)),z.map===null||L===!0||R===!0){const G=this.type!==oi?{minFilter:sn,magFilter:sn}:{};z.map!==null&&z.map.dispose(),z.map=new is(s.x,s.y,G),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const F=z.getViewportCount();for(let G=0;G<F;G++){const W=z.getViewport(G);r.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),C.viewport(r),z.updateMatrices(U,G),n=z.getFrustum(),x(T,E,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===oi&&_(z,E),z.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(M,w,A)};function _(b,T){const E=e.update(m);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new is(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,E,u,m,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,E,p,m,null)}function y(b,T,E,M){let w=null;const A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const C=w.uuid,L=T.uuid;let R=l[C];R===void 0&&(R={},l[C]=R);let I=R[L];I===void 0&&(I=w.clone(),R[L]=I,T.addEventListener("dispose",S)),w=I}if(w.visible=T.visible,w.wireframe=T.wireframe,M===oi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=i.properties.get(w);C.light=E}return w}function x(b,T,E,M,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const L=e.update(b),R=b.material;if(Array.isArray(R)){const I=L.groups;for(let P=0,U=I.length;P<U;P++){const z=I[P],B=R[z.materialIndex];if(B&&B.visible){const F=y(b,B,M,w);b.onBeforeShadow(i,b,T,E,L,F,z),i.renderBufferDirect(E,null,L,F,b,z),b.onAfterShadow(i,b,T,E,L,F,z)}}}else if(R.visible){const I=y(b,R,M,w);b.onBeforeShadow(i,b,T,E,L,I,null),i.renderBufferDirect(E,null,L,I,b,null),b.onAfterShadow(i,b,T,E,L,I,null)}}const C=b.children;for(let L=0,R=C.length;L<R;L++)x(C[L],T,E,M,w)}function S(b){b.target.removeEventListener("dispose",S);for(const E in l){const M=l[E],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function ky(i,e,t){const n=t.isWebGL2;function s(){let V=!1;const se=new Gt;let fe=null;const Ee=new Gt(0,0,0,0);return{setMask:function(xe){fe!==xe&&!V&&(i.colorMask(xe,xe,xe,xe),fe=xe)},setLocked:function(xe){V=xe},setClear:function(xe,Te,ze,We,Fe){Fe===!0&&(xe*=We,Te*=We,ze*=We),se.set(xe,Te,ze,We),Ee.equals(se)===!1&&(i.clearColor(xe,Te,ze,We),Ee.copy(se))},reset:function(){V=!1,fe=null,Ee.set(-1,0,0,0)}}}function o(){let V=!1,se=null,fe=null,Ee=null;return{setTest:function(xe){xe?ie(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(xe){se!==xe&&!V&&(i.depthMask(xe),se=xe)},setFunc:function(xe){if(fe!==xe){switch(xe){case $d:i.depthFunc(i.NEVER);break;case Yd:i.depthFunc(i.ALWAYS);break;case Kd:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Zd:i.depthFunc(i.EQUAL);break;case Jd:i.depthFunc(i.GEQUAL);break;case Qd:i.depthFunc(i.GREATER);break;case ep:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=xe}},setLocked:function(xe){V=xe},setClear:function(xe){Ee!==xe&&(i.clearDepth(xe),Ee=xe)},reset:function(){V=!1,se=null,fe=null,Ee=null}}}function r(){let V=!1,se=null,fe=null,Ee=null,xe=null,Te=null,ze=null,We=null,Fe=null;return{setTest:function(Ie){V||(Ie?ie(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Ie){se!==Ie&&!V&&(i.stencilMask(Ie),se=Ie)},setFunc:function(Ie,je,qe){(fe!==Ie||Ee!==je||xe!==qe)&&(i.stencilFunc(Ie,je,qe),fe=Ie,Ee=je,xe=qe)},setOp:function(Ie,je,qe){(Te!==Ie||ze!==je||We!==qe)&&(i.stencilOp(Ie,je,qe),Te=Ie,ze=je,We=qe)},setLocked:function(Ie){V=Ie},setClear:function(Ie){Fe!==Ie&&(i.clearStencil(Ie),Fe=Ie)},reset:function(){V=!1,se=null,fe=null,Ee=null,xe=null,Te=null,ze=null,We=null,Fe=null}}}const a=new s,c=new o,l=new r,f=new WeakMap,h=new WeakMap;let u={},p={},v=new WeakMap,m=[],g=null,d=!1,_=null,y=null,x=null,S=null,b=null,T=null,E=null,M=new Ge(0,0,0),w=0,A=!1,C=null,L=null,R=null,I=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=B>=2);let G=null,W={};const O=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),te=new Gt().fromArray(O),ae=new Gt().fromArray(q);function X(V,se,fe,Ee){const xe=new Uint8Array(4),Te=i.createTexture();i.bindTexture(V,Te),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<fe;ze++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(se,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Te}const Y={};Y[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Y[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),c.setFunc(Sr),ge(!1),N(wl),ie(i.CULL_FACE),le(Ti);function ie(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function de(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Ae(V,se){return p[V]!==se?(i.bindFramebuffer(V,se),p[V]=se,n&&(V===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=se),V===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=se)),!0):!1}function Z(V,se){let fe=m,Ee=!1;if(V)if(fe=v.get(se),fe===void 0&&(fe=[],v.set(se,fe)),V.isWebGLMultipleRenderTargets){const xe=V.texture;if(fe.length!==xe.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,ze=xe.length;Te<ze;Te++)fe[Te]=i.COLOR_ATTACHMENT0+Te;fe.length=xe.length,Ee=!0}}else fe[0]!==i.COLOR_ATTACHMENT0&&(fe[0]=i.COLOR_ATTACHMENT0,Ee=!0);else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ee=!0);Ee&&(t.isWebGL2?i.drawBuffers(fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function Ce(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const me={[Wi]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};if(n)me[Al]=i.MIN,me[Cl]=i.MAX;else{const V=e.get("EXT_blend_minmax");V!==null&&(me[Al]=V.MIN_EXT,me[Cl]=V.MAX_EXT)}const Q={[Ud]:i.ZERO,[Od]:i.ONE,[Fd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(V,se,fe,Ee,xe,Te,ze,We,Fe,Ie){if(V===Ti){d===!0&&(de(i.BLEND),d=!1);return}if(d===!1&&(ie(i.BLEND),d=!0),V!==Id){if(V!==_||Ie!==A){if((y!==Wi||b!==Wi)&&(i.blendEquation(i.FUNC_ADD),y=Wi,b=Wi),Ie)switch(V){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,S=null,T=null,E=null,M.set(0,0,0),w=0,_=V,A=Ie}return}xe=xe||se,Te=Te||fe,ze=ze||Ee,(se!==y||xe!==b)&&(i.blendEquationSeparate(me[se],me[xe]),y=se,b=xe),(fe!==x||Ee!==S||Te!==T||ze!==E)&&(i.blendFuncSeparate(Q[fe],Q[Ee],Q[Te],Q[ze]),x=fe,S=Ee,T=Te,E=ze),(We.equals(M)===!1||Fe!==w)&&(i.blendColor(We.r,We.g,We.b,Fe),M.copy(We),w=Fe),_=V,A=!1}function Se(V,se){V.side===Xt?de(i.CULL_FACE):ie(i.CULL_FACE);let fe=V.side===rn;se&&(fe=!fe),ge(fe),V.blending===Vs&&V.transparent===!1?le(Ti):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),a.setMask(V.colorWrite);const Ee=V.stencilWrite;l.setTest(Ee),Ee&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function N(V){V!==Pd?(ie(i.CULL_FACE),V!==L&&(V===wl?i.cullFace(i.BACK):V===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),L=V}function D(V){V!==R&&(z&&i.lineWidth(V),R=V)}function $(V,se,fe){V?(ie(i.POLYGON_OFFSET_FILL),(I!==se||P!==fe)&&(i.polygonOffset(se,fe),I=se,P=fe)):de(i.POLYGON_OFFSET_FILL)}function ne(V){V?ie(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function ee(V){V===void 0&&(V=i.TEXTURE0+U-1),G!==V&&(i.activeTexture(V),G=V)}function ce(V,se,fe){fe===void 0&&(G===null?fe=i.TEXTURE0+U-1:fe=G);let Ee=W[fe];Ee===void 0&&(Ee={type:void 0,texture:void 0},W[fe]=Ee),(Ee.type!==V||Ee.texture!==se)&&(G!==fe&&(i.activeTexture(fe),G=fe),i.bindTexture(V,se||Y[V]),Ee.type=V,Ee.texture=se)}function Me(){const V=W[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ye(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(V){te.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),te.copy(V))}function Oe(V){ae.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ae.copy(V))}function He(V,se){let fe=h.get(se);fe===void 0&&(fe=new WeakMap,h.set(se,fe));let Ee=fe.get(V);Ee===void 0&&(Ee=i.getUniformBlockIndex(se,V.name),fe.set(V,Ee))}function Ne(V,se){const Ee=h.get(se).get(V);f.get(se)!==Ee&&(i.uniformBlockBinding(se,Ee,V.__bindingPointIndex),f.set(se,Ee))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,W={},p={},v=new WeakMap,m=[],g=null,d=!1,_=null,y=null,x=null,S=null,b=null,T=null,E=null,M=new Ge(0,0,0),w=0,A=!1,C=null,L=null,R=null,I=null,P=null,te.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ie,disable:de,bindFramebuffer:Ae,drawBuffers:Z,useProgram:Ce,setBlending:le,setMaterial:Se,setFlipSided:ge,setCullFace:N,setLineWidth:D,setPolygonOffset:$,setScissorTest:ne,activeTexture:ee,bindTexture:ce,unbindTexture:Me,compressedTexImage2D:ye,compressedTexImage3D:K,texImage2D:Pe,texImage3D:be,updateUBOMapping:He,uniformBlockBinding:Ne,texStorage2D:Ue,texStorage3D:we,texSubImage2D:ve,texSubImage3D:_e,compressedTexSubImage2D:re,compressedTexSubImage3D:Le,scissor:Re,viewport:Oe,reset:j}}function zy(i,e,t,n,s,o,r){const a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,D){return p?new OffscreenCanvas(N,D):Rr("canvas")}function m(N,D,$,ne){let ee=1;if((N.width>ne||N.height>ne)&&(ee=ne/Math.max(N.width,N.height)),ee<1||D===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){const ce=D?Cr:Math.floor,Me=ce(ee*N.width),ye=ce(ee*N.height);h===void 0&&(h=v(Me,ye));const K=$?v(Me,ye):h;return K.width=Me,K.height=ye,K.getContext("2d").drawImage(N,0,0,Me,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+Me+"x"+ye+")."),K}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function g(N){return pc(N.width)&&pc(N.height)}function d(N){return a?!1:N.wrapS!==Vn||N.wrapT!==Vn||N.minFilter!==sn&&N.minFilter!==Pn}function _(N,D){return N.generateMipmaps&&D&&N.minFilter!==sn&&N.minFilter!==Pn}function y(N){i.generateMipmap(N)}function x(N,D,$,ne,ee=!1){if(a===!1)return D;if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ce=D;if(D===i.RED&&($===i.FLOAT&&(ce=i.R32F),$===i.HALF_FLOAT&&(ce=i.R16F),$===i.UNSIGNED_BYTE&&(ce=i.R8)),D===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ce=i.R8UI),$===i.UNSIGNED_SHORT&&(ce=i.R16UI),$===i.UNSIGNED_INT&&(ce=i.R32UI),$===i.BYTE&&(ce=i.R8I),$===i.SHORT&&(ce=i.R16I),$===i.INT&&(ce=i.R32I)),D===i.RG&&($===i.FLOAT&&(ce=i.RG32F),$===i.HALF_FLOAT&&(ce=i.RG16F),$===i.UNSIGNED_BYTE&&(ce=i.RG8)),D===i.RGBA){const Me=ee?wr:pt.getTransfer(ne);$===i.FLOAT&&(ce=i.RGBA32F),$===i.HALF_FLOAT&&(ce=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ce=Me===xt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function S(N,D,$){return _(N,$)===!0||N.isFramebufferTexture&&N.minFilter!==sn&&N.minFilter!==Pn?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function b(N){return N===sn||N===Rl||N===na?i.NEAREST:i.LINEAR}function T(N){const D=N.target;D.removeEventListener("dispose",T),M(D),D.isVideoTexture&&f.delete(D)}function E(N){const D=N.target;D.removeEventListener("dispose",E),A(D)}function M(N){const D=n.get(N);if(D.__webglInit===void 0)return;const $=N.source,ne=u.get($);if(ne){const ee=ne[D.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(N),Object.keys(ne).length===0&&u.delete($)}n.remove(N)}function w(N){const D=n.get(N);i.deleteTexture(D.__webglTexture);const $=N.source,ne=u.get($);delete ne[D.__cacheKey],r.memory.textures--}function A(N){const D=N.texture,$=n.get(N),ne=n.get(D);if(ne.__webglTexture!==void 0&&(i.deleteTexture(ne.__webglTexture),r.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray($.__webglFramebuffer[ee]))for(let ce=0;ce<$.__webglFramebuffer[ee].length;ce++)i.deleteFramebuffer($.__webglFramebuffer[ee][ce]);else i.deleteFramebuffer($.__webglFramebuffer[ee]);$.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer[ee])}else{if(Array.isArray($.__webglFramebuffer))for(let ee=0;ee<$.__webglFramebuffer.length;ee++)i.deleteFramebuffer($.__webglFramebuffer[ee]);else i.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&i.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let ee=0;ee<$.__webglColorRenderbuffer.length;ee++)$.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer($.__webglColorRenderbuffer[ee]);$.__webglDepthRenderbuffer&&i.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let ee=0,ce=D.length;ee<ce;ee++){const Me=n.get(D[ee]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),r.memory.textures--),n.remove(D[ee])}n.remove(D),n.remove(N)}let C=0;function L(){C=0}function R(){const N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function I(N){const D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}function P(N,D){const $=n.get(N);if(N.isVideoTexture&&Se(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){const ne=N.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te($,N,D);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+D)}function U(N,D){const $=n.get(N);if(N.version>0&&$.__version!==N.version){te($,N,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+D)}function z(N,D){const $=n.get(N);if(N.version>0&&$.__version!==N.version){te($,N,D);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+D)}function B(N,D){const $=n.get(N);if(N.version>0&&$.__version!==N.version){ae($,N,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+D)}const F={[uc]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},G={[sn]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[lp]:i.LINEAR_MIPMAP_NEAREST,[Eo]:i.LINEAR_MIPMAP_LINEAR},W={[Mp]:i.NEVER,[Ap]:i.ALWAYS,[bp]:i.LESS,[eh]:i.LEQUAL,[Sp]:i.EQUAL,[Tp]:i.GEQUAL,[wp]:i.GREATER,[Ep]:i.NOTEQUAL};function O(N,D,$){if($?(i.texParameteri(N,i.TEXTURE_WRAP_S,F[D.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,F[D.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,F[D.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,G[D.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,G[D.minFilter])):(i.texParameteri(N,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(N,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==Vn||D.wrapT!==Vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(N,i.TEXTURE_MAG_FILTER,b(D.magFilter)),i.texParameteri(N,i.TEXTURE_MIN_FILTER,b(D.minFilter)),D.minFilter!==sn&&D.minFilter!==Pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ne=e.get("EXT_texture_filter_anisotropic");if(D.magFilter===sn||D.minFilter!==na&&D.minFilter!==Eo||D.type===Si&&e.has("OES_texture_float_linear")===!1||a===!1&&D.type===To&&e.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(N,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function q(N,D){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",T));const ne=D.source;let ee=u.get(ne);ee===void 0&&(ee={},u.set(ne,ee));const ce=I(D);if(ce!==N.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,$=!0),ee[ce].usedTimes++;const Me=ee[N.__cacheKey];Me!==void 0&&(ee[N.__cacheKey].usedTimes--,Me.usedTimes===0&&w(D)),N.__cacheKey=ce,N.__webglTexture=ee[ce].texture}return $}function te(N,D,$){let ne=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ne=i.TEXTURE_3D);const ee=q(N,D),ce=D.source;t.bindTexture(ne,N.__webglTexture,i.TEXTURE0+$);const Me=n.get(ce);if(ce.version!==Me.__version||ee===!0){t.activeTexture(i.TEXTURE0+$);const ye=pt.getPrimaries(pt.workingColorSpace),K=D.colorSpace===Dn?null:pt.getPrimaries(D.colorSpace),ve=D.colorSpace===Dn||ye===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const _e=d(D)&&g(D.image)===!1;let re=m(D.image,_e,!1,s.maxTextureSize);re=ge(D,re);const Le=g(re)||a,Ue=o.convert(D.format,D.colorSpace);let we=o.convert(D.type),Pe=x(D.internalFormat,Ue,we,D.colorSpace,D.isVideoTexture);O(ne,D,Le);let be;const Re=D.mipmaps,Oe=a&&D.isVideoTexture!==!0&&Pe!==Zu,He=Me.__version===void 0||ee===!0,Ne=S(D,re,Le);if(D.isDepthTexture)Pe=i.DEPTH_COMPONENT,a?D.type===Si?Pe=i.DEPTH_COMPONENT32F:D.type===bi?Pe=i.DEPTH_COMPONENT24:D.type===Ki?Pe=i.DEPTH24_STENCIL8:Pe=i.DEPTH_COMPONENT16:D.type===Si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Zi&&Pe===i.DEPTH_COMPONENT&&D.type!==Oc&&D.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=bi,we=o.convert(D.type)),D.format===qs&&Pe===i.DEPTH_COMPONENT&&(Pe=i.DEPTH_STENCIL,D.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=Ki,we=o.convert(D.type))),He&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,Ue,we,null));else if(D.isDataTexture)if(Re.length>0&&Le){Oe&&He&&t.texStorage2D(i.TEXTURE_2D,Ne,Pe,Re[0].width,Re[0].height);for(let j=0,V=Re.length;j<V;j++)be=Re[j],Oe?t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,Ue,we,be.data):t.texImage2D(i.TEXTURE_2D,j,Pe,be.width,be.height,0,Ue,we,be.data);D.generateMipmaps=!1}else Oe?(He&&t.texStorage2D(i.TEXTURE_2D,Ne,Pe,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Ue,we,re.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,Ue,we,re.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Oe&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Pe,Re[0].width,Re[0].height,re.depth);for(let j=0,V=Re.length;j<V;j++)be=Re[j],D.format!==Gn?Ue!==null?Oe?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,re.depth,Ue,be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Pe,be.width,be.height,re.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,re.depth,Ue,we,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Pe,be.width,be.height,re.depth,0,Ue,we,be.data)}else{Oe&&He&&t.texStorage2D(i.TEXTURE_2D,Ne,Pe,Re[0].width,Re[0].height);for(let j=0,V=Re.length;j<V;j++)be=Re[j],D.format!==Gn?Ue!==null?Oe?t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,Ue,be.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Pe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,Ue,we,be.data):t.texImage2D(i.TEXTURE_2D,j,Pe,be.width,be.height,0,Ue,we,be.data)}else if(D.isDataArrayTexture)Oe?(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Pe,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ue,we,re.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,Ue,we,re.data);else if(D.isData3DTexture)Oe?(He&&t.texStorage3D(i.TEXTURE_3D,Ne,Pe,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ue,we,re.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,Ue,we,re.data);else if(D.isFramebufferTexture){if(He)if(Oe)t.texStorage2D(i.TEXTURE_2D,Ne,Pe,re.width,re.height);else{let j=re.width,V=re.height;for(let se=0;se<Ne;se++)t.texImage2D(i.TEXTURE_2D,se,Pe,j,V,0,Ue,we,null),j>>=1,V>>=1}}else if(Re.length>0&&Le){Oe&&He&&t.texStorage2D(i.TEXTURE_2D,Ne,Pe,Re[0].width,Re[0].height);for(let j=0,V=Re.length;j<V;j++)be=Re[j],Oe?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ue,we,be):t.texImage2D(i.TEXTURE_2D,j,Pe,Ue,we,be);D.generateMipmaps=!1}else Oe?(He&&t.texStorage2D(i.TEXTURE_2D,Ne,Pe,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,we,re)):t.texImage2D(i.TEXTURE_2D,0,Pe,Ue,we,re);_(D,Le)&&y(ne),Me.__version=ce.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function ae(N,D,$){if(D.image.length!==6)return;const ne=q(N,D),ee=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);const ce=n.get(ee);if(ee.version!==ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+$);const Me=pt.getPrimaries(pt.workingColorSpace),ye=D.colorSpace===Dn?null:pt.getPrimaries(D.colorSpace),K=D.colorSpace===Dn||Me===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ve=D.isCompressedTexture||D.image[0].isCompressedTexture,_e=D.image[0]&&D.image[0].isDataTexture,re=[];for(let j=0;j<6;j++)!ve&&!_e?re[j]=m(D.image[j],!1,!0,s.maxCubemapSize):re[j]=_e?D.image[j].image:D.image[j],re[j]=ge(D,re[j]);const Le=re[0],Ue=g(Le)||a,we=o.convert(D.format,D.colorSpace),Pe=o.convert(D.type),be=x(D.internalFormat,we,Pe,D.colorSpace),Re=a&&D.isVideoTexture!==!0,Oe=ce.__version===void 0||ne===!0;let He=S(D,Le,Ue);O(i.TEXTURE_CUBE_MAP,D,Ue);let Ne;if(ve){Re&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,Le.width,Le.height);for(let j=0;j<6;j++){Ne=re[j].mipmaps;for(let V=0;V<Ne.length;V++){const se=Ne[V];D.format!==Gn?we!==null?Re?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V,0,0,se.width,se.height,we,se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V,be,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V,0,0,se.width,se.height,we,Pe,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V,be,se.width,se.height,0,we,Pe,se.data)}}}else{Ne=D.mipmaps,Re&&Oe&&(Ne.length>0&&He++,t.texStorage2D(i.TEXTURE_CUBE_MAP,He,be,re[0].width,re[0].height));for(let j=0;j<6;j++)if(_e){Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,re[j].width,re[j].height,we,Pe,re[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,be,re[j].width,re[j].height,0,we,Pe,re[j].data);for(let V=0;V<Ne.length;V++){const fe=Ne[V].image[j].image;Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V+1,0,0,fe.width,fe.height,we,Pe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V+1,be,fe.width,fe.height,0,we,Pe,fe.data)}}else{Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,Pe,re[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,be,we,Pe,re[j]);for(let V=0;V<Ne.length;V++){const se=Ne[V];Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V+1,0,0,we,Pe,se.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,V+1,be,we,Pe,se.image[j])}}}_(D,Ue)&&y(i.TEXTURE_CUBE_MAP),ce.__version=ee.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function X(N,D,$,ne,ee,ce){const Me=o.convert($.format,$.colorSpace),ye=o.convert($.type),K=x($.internalFormat,Me,ye,$.colorSpace);if(!n.get(D).__hasExternalTextures){const _e=Math.max(1,D.width>>ce),re=Math.max(1,D.height>>ce);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,K,_e,re,D.depth,0,Me,ye,null):t.texImage2D(ee,ce,K,_e,re,0,Me,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),le(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,n.get($).__webglTexture,0,Q(D)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,n.get($).__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(N,D,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),D.depthBuffer&&!D.stencilBuffer){let ne=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||le(D)){const ee=D.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Si?ne=i.DEPTH_COMPONENT32F:ee.type===bi&&(ne=i.DEPTH_COMPONENT24));const ce=Q(D);le(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,ne,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ne,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,ne,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,N)}else if(D.depthBuffer&&D.stencilBuffer){const ne=Q(D);$&&le(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,D.width,D.height):le(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,N)}else{const ne=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ee=0;ee<ne.length;ee++){const ce=ne[ee],Me=o.convert(ce.format,ce.colorSpace),ye=o.convert(ce.type),K=x(ce.internalFormat,Me,ye,ce.colorSpace),ve=Q(D);$&&le(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,K,D.width,D.height):le(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,K,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,K,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);const ne=n.get(D.depthTexture).__webglTexture,ee=Q(D);if(D.depthTexture.format===Zi)le(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(D.depthTexture.format===qs)le(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function de(N){const D=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ie(D.__webglFramebuffer,N)}else if($){D.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ne]),D.__webglDepthbuffer[ne]=i.createRenderbuffer(),Y(D.__webglDepthbuffer[ne],N,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),Y(D.__webglDepthbuffer,N,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(N,D,$){const ne=n.get(N);D!==void 0&&X(ne.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&de(N)}function Z(N){const D=N.texture,$=n.get(N),ne=n.get(D);N.addEventListener("dispose",E),N.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=D.version,r.memory.textures++);const ee=N.isWebGLCubeRenderTarget===!0,ce=N.isWebGLMultipleRenderTargets===!0,Me=g(N)||a;if(ee){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(a&&D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let K=0;K<D.mipmaps.length;K++)$.__webglFramebuffer[ye][K]=i.createFramebuffer()}else $.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(a&&D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<D.mipmaps.length;ye++)$.__webglFramebuffer[ye]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ce)if(s.drawBuffers){const ye=N.texture;for(let K=0,ve=ye.length;K<ve;K++){const _e=n.get(ye[K]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),r.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&N.samples>0&&le(N)===!1){const ye=ce?D:[D];$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let K=0;K<ye.length;K++){const ve=ye[K];$.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[K]);const _e=o.convert(ve.format,ve.colorSpace),re=o.convert(ve.type),Le=x(ve.internalFormat,_e,re,ve.colorSpace,N.isXRRenderTarget===!0),Ue=Q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Le,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,$.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Y($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),O(i.TEXTURE_CUBE_MAP,D,Me);for(let ye=0;ye<6;ye++)if(a&&D.mipmaps&&D.mipmaps.length>0)for(let K=0;K<D.mipmaps.length;K++)X($.__webglFramebuffer[ye][K],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,K);else X($.__webglFramebuffer[ye],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);_(D,Me)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){const ye=N.texture;for(let K=0,ve=ye.length;K<ve;K++){const _e=ye[K],re=n.get(_e);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),O(i.TEXTURE_2D,_e,Me),X($.__webglFramebuffer,N,_e,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,0),_(_e,Me)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(a?ye=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ye,ne.__webglTexture),O(ye,D,Me),a&&D.mipmaps&&D.mipmaps.length>0)for(let K=0;K<D.mipmaps.length;K++)X($.__webglFramebuffer[K],N,D,i.COLOR_ATTACHMENT0,ye,K);else X($.__webglFramebuffer,N,D,i.COLOR_ATTACHMENT0,ye,0);_(D,Me)&&y(ye),t.unbindTexture()}N.depthBuffer&&de(N)}function Ce(N){const D=g(N)||a,$=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let ne=0,ee=$.length;ne<ee;ne++){const ce=$[ne];if(_(ce,D)){const Me=N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ye=n.get(ce).__webglTexture;t.bindTexture(Me,ye),y(Me),t.unbindTexture()}}}function me(N){if(a&&N.samples>0&&le(N)===!1){const D=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],$=N.width,ne=N.height;let ee=i.COLOR_BUFFER_BIT;const ce=[],Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(N),K=N.isWebGLMultipleRenderTargets===!0;if(K)for(let ve=0;ve<D.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<D.length;ve++){ce.push(i.COLOR_ATTACHMENT0+ve),N.depthBuffer&&ce.push(Me);const _e=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(_e===!1&&(N.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]),_e===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Me]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Me])),K){const re=n.get(D[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,$,ne,0,0,$,ne,ee,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ve=0;ve<D.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const _e=n.get(D[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function Q(N){return Math.min(s.maxSamples,N.samples)}function le(N){const D=n.get(N);return a&&N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Se(N){const D=r.render.frame;f.get(N)!==D&&(f.set(N,D),N.update())}function ge(N,D){const $=N.colorSpace,ne=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===dc||$!==fi&&$!==Dn&&(pt.getTransfer($)===xt?a===!1?e.has("EXT_sRGB")===!0&&ne===Gn?(N.format=dc,N.minFilter=Pn,N.generateMipmaps=!1):D=nh.sRGBToLinear(D):(ne!==Gn||ee!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),D}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=X,this.useMultisampledRTT=le}function Vy(i,e,t){const n=t.isWebGL2;function s(o,r=Dn){let a;const c=pt.getTransfer(r);if(o===Ci)return i.UNSIGNED_BYTE;if(o===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(o===qu)return i.UNSIGNED_SHORT_5_5_5_1;if(o===fp)return i.BYTE;if(o===up)return i.SHORT;if(o===Oc)return i.UNSIGNED_SHORT;if(o===Xu)return i.INT;if(o===bi)return i.UNSIGNED_INT;if(o===Si)return i.FLOAT;if(o===To)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(o===hp)return i.ALPHA;if(o===Gn)return i.RGBA;if(o===dp)return i.LUMINANCE;if(o===pp)return i.LUMINANCE_ALPHA;if(o===Zi)return i.DEPTH_COMPONENT;if(o===qs)return i.DEPTH_STENCIL;if(o===dc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(o===mp)return i.RED;if(o===$u)return i.RED_INTEGER;if(o===gp)return i.RG;if(o===Yu)return i.RG_INTEGER;if(o===Ku)return i.RGBA_INTEGER;if(o===ia||o===sa||o===oa||o===ra)if(c===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(o===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(o===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Pl||o===Ll||o===Il||o===Dl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(o===Pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Dl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Zu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===Nl||o===Ul)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(o===Nl)return c===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(o===Ul)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===Ol||o===Fl||o===Bl||o===kl||o===zl||o===Vl||o===Gl||o===Hl||o===Wl||o===Xl||o===jl||o===ql||o===$l||o===Yl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(o===Ol)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===Fl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Bl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===kl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===zl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Vl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Gl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Hl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Wl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===Xl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===jl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===ql)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===$l)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Yl)return c===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===aa||o===Kl||o===Zl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(o===aa)return c===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Kl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Zl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===vp||o===Jl||o===Ql||o===ef)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(o===aa)return a.COMPRESSED_RED_RGTC1_EXT;if(o===Jl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Ql)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===ef)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Ki?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[o]!==void 0?i[o]:null}return{convert:s}}class Gy extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hy={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const m of e.hand.values()){const g=t.getJointPose(m,n),d=this._getHandJoint(l,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wy extends fs{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,v=null;const m=t.getContextAttributes();let g=null,d=null;const _=[],y=[],x=new Be;let S=null;const b=new yn;b.layers.enable(1),b.viewport=new Gt;const T=new yn;T.layers.enable(2),T.viewport=new Gt;const E=[b,T],M=new Gy;M.layers.enable(1),M.layers.enable(2);let w=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=_[O];return q===void 0&&(q=new Pa,_[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=_[O];return q===void 0&&(q=new Pa,_[O]=q),q.getGripSpace()},this.getHand=function(O){let q=_[O];return q===void 0&&(q=new Pa,_[O]=q),q.getHandSpace()};function C(O){const q=y.indexOf(O.inputSource);if(q===-1)return;const te=_[q];te!==void 0&&(te.update(O.inputSource,O.frame,l||r),te.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let O=0;O<_.length;O++){const q=y[O];q!==null&&(y[O]=null,_[O].disconnect(q))}w=null,A=null,e.setRenderTarget(g),p=null,u=null,h=null,s=null,d=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const q={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new is(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,te=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?qs:Zi,te=m.stencil?Ki:bi);const X={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:o};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(X),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new is(u.textureWidth,u.textureHeight,{format:Gn,type:Ci,depthTexture:new dh(u.textureWidth,u.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});const Y=e.properties.get(d);Y.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(O){for(let q=0;q<O.removed.length;q++){const te=O.removed[q],ae=y.indexOf(te);ae>=0&&(y[ae]=null,_[ae].disconnect(te))}for(let q=0;q<O.added.length;q++){const te=O.added[q];let ae=y.indexOf(te);if(ae===-1){for(let Y=0;Y<_.length;Y++)if(Y>=y.length){y.push(te),ae=Y;break}else if(y[Y]===null){y[Y]=te,ae=Y;break}if(ae===-1)break}const X=_[ae];X&&X.connect(te)}}const I=new H,P=new H;function U(O,q,te){I.setFromMatrixPosition(q.matrixWorld),P.setFromMatrixPosition(te.matrixWorld);const ae=I.distanceTo(P),X=q.projectionMatrix.elements,Y=te.projectionMatrix.elements,ie=X[14]/(X[10]-1),de=X[14]/(X[10]+1),Ae=(X[9]+1)/X[5],Z=(X[9]-1)/X[5],Ce=(X[8]-1)/X[0],me=(Y[8]+1)/Y[0],Q=ie*Ce,le=ie*me,Se=ae/(-Ce+me),ge=Se*-Ce;q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ge),O.translateZ(Se),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const N=ie+Se,D=de+Se,$=Q-ge,ne=le+(ae-ge),ee=Ae*de/D*N,ce=Z*de/D*N;O.projectionMatrix.makePerspective($,ne,ee,ce,N,D),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function z(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;M.near=T.near=b.near=O.near,M.far=T.far=b.far=O.far,(w!==M.near||A!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,A=M.far);const q=O.parent,te=M.cameras;z(M,q);for(let ae=0;ae<te.length;ae++)z(te[ae],q);te.length===2?U(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),B(O,M,q)};function B(O,q,te){te===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(te.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ao*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)};let F=null;function G(O,q){if(f=q.getViewerPose(l||r),v=q,f!==null){const te=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ae=!1;te.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let X=0;X<te.length;X++){const Y=te[X];let ie=null;if(p!==null)ie=p.getViewport(Y);else{const Ae=h.getViewSubImage(u,Y);ie=Ae.viewport,X===0&&(e.setRenderTargetTextures(d,Ae.colorTexture,u.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(d))}let de=E[X];de===void 0&&(de=new yn,de.layers.enable(X),de.viewport=new Gt,E[X]=de),de.matrix.fromArray(Y.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Y.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ie.x,ie.y,ie.width,ie.height),X===0&&(M.matrix.copy(de.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(de)}}for(let te=0;te<_.length;te++){const ae=y[te],X=_[te];ae!==null&&X!==void 0&&X.update(ae,q,l||r)}F&&F(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),v=null}const W=new uh;W.setAnimationLoop(G),this.setAnimationLoop=function(O){F=O},this.dispose=function(){}}}function Xy(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,ch(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(g,d):d.isMeshToonMaterial?(o(g,d),h(g,d)):d.isMeshPhongMaterial?(o(g,d),f(g,d)):d.isMeshStandardMaterial?(o(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(o(g,d),v(g,d)):d.isMeshDepthMaterial?o(g,d):d.isMeshDistanceMaterial?(o(g,d),m(g,d)):d.isMeshNormalMaterial?o(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,_,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===rn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===rn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const _=e.get(d).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;const y=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,_,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),e.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){const _=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jy(i,e,t,n){let s={},o={},r=[];const a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(v(_),x=f(_),s[_.id]=x,_.addEventListener("dispose",g));const S=y.program;n.updateUBOMapping(_,S);const b=e.render.frame;o[_.id]!==b&&(u(_),o[_.id]=b)}function f(_){const y=h();_.__bindingPointIndex=y;const x=i.createBuffer(),S=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=s[_.id],x=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,T=x.length;b<T;b++){const E=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,w=E.length;M<w;M++){const A=E[M];if(p(A,b,M,S)===!0){const C=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let R=0;for(let I=0;I<L.length;I++){const P=L[I],U=m(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,C+R,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,R),R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,x,S){const b=_.value,T=y+"_"+x;if(S[T]===void 0)return typeof b=="number"||typeof b=="boolean"?S[T]=b:S[T]=b.clone(),!0;{const E=S[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return S[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(_){const y=_.uniforms;let x=0;const S=16;for(let T=0,E=y.length;T<E;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,A=M.length;w<A;w++){const C=M[w],L=Array.isArray(C.value)?C.value:[C.value];for(let R=0,I=L.length;R<I;R++){const P=L[R],U=m(P),z=x%S;z!==0&&S-z<U.boundary&&(x+=S-z),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=U.storage}}}const b=x%S;return b>0&&(x+=S-b),_.__size=x,_.__cache={},this}function m(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class _h{constructor(e={}){const{canvas:t=Gp(),context:n=null,depth:s=!0,stencil:o=!0,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=r;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this._useLegacyLights=!1,this.toneMapping=Ai,this.toneMappingExposure=1;const y=this;let x=!1,S=0,b=0,T=null,E=-1,M=null;const w=new Gt,A=new Gt;let C=null;const L=new Ge(0);let R=0,I=t.width,P=t.height,U=1,z=null,B=null;const F=new Gt(0,0,I,P),G=new Gt(0,0,I,P);let W=!1;const O=new zc;let q=!1,te=!1,ae=null;const X=new _t,Y=new Be,ie=new H,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ae(){return T===null?U:1}let Z=n;function Ce(k,oe){for(let he=0;he<k.length;he++){const pe=k[he],ue=t.getContext(pe,oe);if(ue!==null)return ue}return null}try{const k={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uc}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",se,!1),Z===null){const oe=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&oe.shift(),Z=Ce(oe,k),Z===null)throw Ce(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let me,Q,le,Se,ge,N,D,$,ne,ee,ce,Me,ye,K,ve,_e,re,Le,Ue,we,Pe,be,Re,Oe;function He(){me=new nv(Z),Q=new Kg(Z,me,e),me.init(Q),be=new Vy(Z,me,Q),le=new ky(Z,me,Q),Se=new ov(Z),ge=new Ey,N=new zy(Z,me,le,ge,Q,be,Se),D=new Jg(y),$=new tv(y),ne=new dm(Z,Q),Re=new $g(Z,me,ne,Q),ee=new iv(Z,ne,Se,Re),ce=new lv(Z,ee,ne,Se),Ue=new cv(Z,Q,N),_e=new Zg(ge),Me=new wy(y,D,$,me,Q,Re,_e),ye=new Xy(y,ge),K=new Ay,ve=new Dy(me,Q),Le=new qg(y,D,$,le,ce,u,c),re=new By(y,ce,Q),Oe=new jy(Z,Se,Q,le),we=new Yg(Z,me,Se,Q),Pe=new sv(Z,me,Se,Q),Se.programs=Me.programs,y.capabilities=Q,y.extensions=me,y.properties=ge,y.renderLists=K,y.shadowMap=re,y.state=le,y.info=Se}He();const Ne=new Wy(y,Z);this.xr=Ne,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const k=me.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=me.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(k){k!==void 0&&(U=k,this.setSize(I,P,!1))},this.getSize=function(k){return k.set(I,P)},this.setSize=function(k,oe,he=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=k,P=oe,t.width=Math.floor(k*U),t.height=Math.floor(oe*U),he===!0&&(t.style.width=k+"px",t.style.height=oe+"px"),this.setViewport(0,0,k,oe)},this.getDrawingBufferSize=function(k){return k.set(I*U,P*U).floor()},this.setDrawingBufferSize=function(k,oe,he){I=k,P=oe,U=he,t.width=Math.floor(k*he),t.height=Math.floor(oe*he),this.setViewport(0,0,k,oe)},this.getCurrentViewport=function(k){return k.copy(w)},this.getViewport=function(k){return k.copy(F)},this.setViewport=function(k,oe,he,pe){k.isVector4?F.set(k.x,k.y,k.z,k.w):F.set(k,oe,he,pe),le.viewport(w.copy(F).multiplyScalar(U).floor())},this.getScissor=function(k){return k.copy(G)},this.setScissor=function(k,oe,he,pe){k.isVector4?G.set(k.x,k.y,k.z,k.w):G.set(k,oe,he,pe),le.scissor(A.copy(G).multiplyScalar(U).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(k){le.setScissorTest(W=k)},this.setOpaqueSort=function(k){z=k},this.setTransparentSort=function(k){B=k},this.getClearColor=function(k){return k.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(k=!0,oe=!0,he=!0){let pe=0;if(k){let ue=!1;if(T!==null){const ke=T.texture.format;ue=ke===Ku||ke===Yu||ke===$u}if(ue){const ke=T.texture.type,Xe=ke===Ci||ke===bi||ke===Oc||ke===Ki||ke===ju||ke===qu,$e=Le.getClearColor(),Ke=Le.getClearAlpha(),tt=$e.r,Ze=$e.g,Qe=$e.b;Xe?(p[0]=tt,p[1]=Ze,p[2]=Qe,p[3]=Ke,Z.clearBufferuiv(Z.COLOR,0,p)):(v[0]=tt,v[1]=Ze,v[2]=Qe,v[3]=Ke,Z.clearBufferiv(Z.COLOR,0,v))}else pe|=Z.COLOR_BUFFER_BIT}oe&&(pe|=Z.DEPTH_BUFFER_BIT),he&&(pe|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",se,!1),K.dispose(),ve.dispose(),ge.dispose(),D.dispose(),$.dispose(),ce.dispose(),Re.dispose(),Oe.dispose(),Me.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Fe),Ne.removeEventListener("sessionend",Ie),ae&&(ae.dispose(),ae=null),je.stop()};function j(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const k=Se.autoReset,oe=re.enabled,he=re.autoUpdate,pe=re.needsUpdate,ue=re.type;He(),Se.autoReset=k,re.enabled=oe,re.autoUpdate=he,re.needsUpdate=pe,re.type=ue}function se(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function fe(k){const oe=k.target;oe.removeEventListener("dispose",fe),Ee(oe)}function Ee(k){xe(k),ge.remove(k)}function xe(k){const oe=ge.get(k).programs;oe!==void 0&&(oe.forEach(function(he){Me.releaseProgram(he)}),k.isShaderMaterial&&Me.releaseShaderCache(k))}this.renderBufferDirect=function(k,oe,he,pe,ue,ke){oe===null&&(oe=de);const Xe=ue.isMesh&&ue.matrixWorld.determinant()<0,$e=Sn(k,oe,he,pe,ue);le.setMaterial(pe,Xe);let Ke=he.index,tt=1;if(pe.wireframe===!0){if(Ke=ee.getWireframeAttribute(he),Ke===void 0)return;tt=2}const Ze=he.drawRange,Qe=he.attributes.position;let Rt=Ze.start*tt,pn=(Ze.start+Ze.count)*tt;ke!==null&&(Rt=Math.max(Rt,ke.start*tt),pn=Math.min(pn,(ke.start+ke.count)*tt)),Ke!==null?(Rt=Math.max(Rt,0),pn=Math.min(pn,Ke.count)):Qe!=null&&(Rt=Math.max(Rt,0),pn=Math.min(pn,Qe.count));const kt=pn-Rt;if(kt<0||kt===1/0)return;Re.setup(ue,pe,$e,he,Ke);let Qn,Tt=we;if(Ke!==null&&(Qn=ne.get(Ke),Tt=Pe,Tt.setIndex(Qn)),ue.isMesh)pe.wireframe===!0?(le.setLineWidth(pe.wireframeLinewidth*Ae()),Tt.setMode(Z.LINES)):Tt.setMode(Z.TRIANGLES);else if(ue.isLine){let nt=pe.linewidth;nt===void 0&&(nt=1),le.setLineWidth(nt*Ae()),ue.isLineSegments?Tt.setMode(Z.LINES):ue.isLineLoop?Tt.setMode(Z.LINE_LOOP):Tt.setMode(Z.LINE_STRIP)}else ue.isPoints?Tt.setMode(Z.POINTS):ue.isSprite&&Tt.setMode(Z.TRIANGLES);if(ue.isBatchedMesh)Tt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)Tt.renderInstances(Rt,kt,ue.count);else if(he.isInstancedBufferGeometry){const nt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Zr=Math.min(he.instanceCount,nt);Tt.renderInstances(Rt,kt,Zr)}else Tt.render(Rt,kt)};function Te(k,oe,he){k.transparent===!0&&k.side===Xt&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,fn(k,oe,he),k.side=Ri,k.needsUpdate=!0,fn(k,oe,he),k.side=Xt):fn(k,oe,he)}this.compile=function(k,oe,he=null){he===null&&(he=k),g=ve.get(he),g.init(),_.push(g),he.traverseVisible(function(ue){ue.isLight&&ue.layers.test(oe.layers)&&(g.pushLight(ue),ue.castShadow&&g.pushShadow(ue))}),k!==he&&k.traverseVisible(function(ue){ue.isLight&&ue.layers.test(oe.layers)&&(g.pushLight(ue),ue.castShadow&&g.pushShadow(ue))}),g.setupLights(y._useLegacyLights);const pe=new Set;return k.traverse(function(ue){const ke=ue.material;if(ke)if(Array.isArray(ke))for(let Xe=0;Xe<ke.length;Xe++){const $e=ke[Xe];Te($e,he,ue),pe.add($e)}else Te(ke,he,ue),pe.add(ke)}),_.pop(),g=null,pe},this.compileAsync=function(k,oe,he=null){const pe=this.compile(k,oe,he);return new Promise(ue=>{function ke(){if(pe.forEach(function(Xe){ge.get(Xe).currentProgram.isReady()&&pe.delete(Xe)}),pe.size===0){ue(k);return}setTimeout(ke,10)}me.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ze=null;function We(k){ze&&ze(k)}function Fe(){je.stop()}function Ie(){je.start()}const je=new uh;je.setAnimationLoop(We),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(k){ze=k,Ne.setAnimationLoop(k),k===null?je.stop():je.start()},Ne.addEventListener("sessionstart",Fe),Ne.addEventListener("sessionend",Ie),this.render=function(k,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(oe),oe=Ne.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,oe,T),g=ve.get(k,_.length),g.init(),_.push(g),X.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),O.setFromProjectionMatrix(X),te=this.localClippingEnabled,q=_e.init(this.clippingPlanes,te),m=K.get(k,d.length),m.init(),d.push(m),qe(k,oe,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,B),this.info.render.frame++,q===!0&&_e.beginShadows();const he=g.state.shadowsArray;if(re.render(he,k,oe),q===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),Le.render(m,k),g.setupLights(y._useLegacyLights),oe.isArrayCamera){const pe=oe.cameras;for(let ue=0,ke=pe.length;ue<ke;ue++){const Xe=pe[ue];at(m,k,Xe,Xe.viewport)}}else at(m,k,oe);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),k.isScene===!0&&k.onAfterRender(y,k,oe),Re.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,d.pop(),d.length>0?m=d[d.length-1]:m=null};function qe(k,oe,he,pe){if(k.visible===!1)return;if(k.layers.test(oe.layers)){if(k.isGroup)he=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(oe);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||O.intersectsSprite(k)){pe&&ie.setFromMatrixPosition(k.matrixWorld).applyMatrix4(X);const Xe=ce.update(k),$e=k.material;$e.visible&&m.push(k,Xe,$e,he,ie.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||O.intersectsObject(k))){const Xe=ce.update(k),$e=k.material;if(pe&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ie.copy(k.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ie.copy(Xe.boundingSphere.center)),ie.applyMatrix4(k.matrixWorld).applyMatrix4(X)),Array.isArray($e)){const Ke=Xe.groups;for(let tt=0,Ze=Ke.length;tt<Ze;tt++){const Qe=Ke[tt],Rt=$e[Qe.materialIndex];Rt&&Rt.visible&&m.push(k,Xe,Rt,he,ie.z,Qe)}}else $e.visible&&m.push(k,Xe,$e,he,ie.z,null)}}const ke=k.children;for(let Xe=0,$e=ke.length;Xe<$e;Xe++)qe(ke[Xe],oe,he,pe)}function at(k,oe,he,pe){const ue=k.opaque,ke=k.transmissive,Xe=k.transparent;g.setupLightsView(he),q===!0&&_e.setGlobalState(y.clippingPlanes,he),ke.length>0&&bt(ue,ke,oe,he),pe&&le.viewport(w.copy(pe)),ue.length>0&&Ye(ue,oe,he),ke.length>0&&Ye(ke,oe,he),Xe.length>0&&Ye(Xe,oe,he),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function bt(k,oe,he,pe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;const ke=Q.isWebGL2;ae===null&&(ae=new is(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")?To:Ci,minFilter:Eo,samples:ke?4:0})),y.getDrawingBufferSize(Y),ke?ae.setSize(Y.x,Y.y):ae.setSize(Cr(Y.x),Cr(Y.y));const Xe=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(L),R=y.getClearAlpha(),R<1&&y.setClearColor(16777215,.5),y.clear();const $e=y.toneMapping;y.toneMapping=Ai,Ye(k,he,pe),N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae);let Ke=!1;for(let tt=0,Ze=oe.length;tt<Ze;tt++){const Qe=oe[tt],Rt=Qe.object,pn=Qe.geometry,kt=Qe.material,Qn=Qe.group;if(kt.side===Xt&&Rt.layers.test(pe.layers)){const Tt=kt.side;kt.side=rn,kt.needsUpdate=!0,Dt(Rt,he,pe,pn,kt,Qn),kt.side=Tt,kt.needsUpdate=!0,Ke=!0}}Ke===!0&&(N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae)),y.setRenderTarget(Xe),y.setClearColor(L,R),y.toneMapping=$e}function Ye(k,oe,he){const pe=oe.isScene===!0?oe.overrideMaterial:null;for(let ue=0,ke=k.length;ue<ke;ue++){const Xe=k[ue],$e=Xe.object,Ke=Xe.geometry,tt=pe===null?Xe.material:pe,Ze=Xe.group;$e.layers.test(he.layers)&&Dt($e,oe,he,Ke,tt,Ze)}}function Dt(k,oe,he,pe,ue,ke){k.onBeforeRender(y,oe,he,pe,ue,ke),k.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ue.onBeforeRender(y,oe,he,pe,k,ke),ue.transparent===!0&&ue.side===Xt&&ue.forceSinglePass===!1?(ue.side=rn,ue.needsUpdate=!0,y.renderBufferDirect(he,oe,pe,ue,k,ke),ue.side=Ri,ue.needsUpdate=!0,y.renderBufferDirect(he,oe,pe,ue,k,ke),ue.side=Xt):y.renderBufferDirect(he,oe,pe,ue,k,ke),k.onAfterRender(y,oe,he,pe,ue,ke)}function fn(k,oe,he){oe.isScene!==!0&&(oe=de);const pe=ge.get(k),ue=g.state.lights,ke=g.state.shadowsArray,Xe=ue.state.version,$e=Me.getParameters(k,ue.state,ke,oe,he),Ke=Me.getProgramCacheKey($e);let tt=pe.programs;pe.environment=k.isMeshStandardMaterial?oe.environment:null,pe.fog=oe.fog,pe.envMap=(k.isMeshStandardMaterial?$:D).get(k.envMap||pe.environment),tt===void 0&&(k.addEventListener("dispose",fe),tt=new Map,pe.programs=tt);let Ze=tt.get(Ke);if(Ze!==void 0){if(pe.currentProgram===Ze&&pe.lightsStateVersion===Xe)return Jt(k,$e),Ze}else $e.uniforms=Me.getUniforms(k),k.onBuild(he,$e,y),k.onBeforeCompile($e,y),Ze=Me.acquireProgram($e,Ke),tt.set(Ke,Ze),pe.uniforms=$e.uniforms;const Qe=pe.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Qe.clippingPlanes=_e.uniform),Jt(k,$e),pe.needsLights=Hn(k),pe.lightsStateVersion=Xe,pe.needsLights&&(Qe.ambientLightColor.value=ue.state.ambient,Qe.lightProbe.value=ue.state.probe,Qe.directionalLights.value=ue.state.directional,Qe.directionalLightShadows.value=ue.state.directionalShadow,Qe.spotLights.value=ue.state.spot,Qe.spotLightShadows.value=ue.state.spotShadow,Qe.rectAreaLights.value=ue.state.rectArea,Qe.ltc_1.value=ue.state.rectAreaLTC1,Qe.ltc_2.value=ue.state.rectAreaLTC2,Qe.pointLights.value=ue.state.point,Qe.pointLightShadows.value=ue.state.pointShadow,Qe.hemisphereLights.value=ue.state.hemi,Qe.directionalShadowMap.value=ue.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Qe.spotShadowMap.value=ue.state.spotShadowMap,Qe.spotLightMatrix.value=ue.state.spotLightMatrix,Qe.spotLightMap.value=ue.state.spotLightMap,Qe.pointShadowMap.value=ue.state.pointShadowMap,Qe.pointShadowMatrix.value=ue.state.pointShadowMatrix),pe.currentProgram=Ze,pe.uniformsList=null,Ze}function Nt(k){if(k.uniformsList===null){const oe=k.currentProgram.getUniforms();k.uniformsList=_r.seqWithValue(oe.seq,k.uniforms)}return k.uniformsList}function Jt(k,oe){const he=ge.get(k);he.outputColorSpace=oe.outputColorSpace,he.batching=oe.batching,he.instancing=oe.instancing,he.instancingColor=oe.instancingColor,he.skinning=oe.skinning,he.morphTargets=oe.morphTargets,he.morphNormals=oe.morphNormals,he.morphColors=oe.morphColors,he.morphTargetsCount=oe.morphTargetsCount,he.numClippingPlanes=oe.numClippingPlanes,he.numIntersection=oe.numClipIntersection,he.vertexAlphas=oe.vertexAlphas,he.vertexTangents=oe.vertexTangents,he.toneMapping=oe.toneMapping}function Sn(k,oe,he,pe,ue){oe.isScene!==!0&&(oe=de),N.resetTextureUnits();const ke=oe.fog,Xe=pe.isMeshStandardMaterial?oe.environment:null,$e=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:fi,Ke=(pe.isMeshStandardMaterial?$:D).get(pe.envMap||Xe),tt=pe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Ze=!!he.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Qe=!!he.morphAttributes.position,Rt=!!he.morphAttributes.normal,pn=!!he.morphAttributes.color;let kt=Ai;pe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(kt=y.toneMapping);const Qn=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Tt=Qn!==void 0?Qn.length:0,nt=ge.get(pe),Zr=g.state.lights;if(q===!0&&(te===!0||k!==M)){const wn=k===M&&pe.id===E;_e.setState(pe,k,wn)}let At=!1;pe.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Zr.state.version||nt.outputColorSpace!==$e||ue.isBatchedMesh&&nt.batching===!1||!ue.isBatchedMesh&&nt.batching===!0||ue.isInstancedMesh&&nt.instancing===!1||!ue.isInstancedMesh&&nt.instancing===!0||ue.isSkinnedMesh&&nt.skinning===!1||!ue.isSkinnedMesh&&nt.skinning===!0||ue.isInstancedMesh&&nt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&nt.instancingColor===!1&&ue.instanceColor!==null||nt.envMap!==Ke||pe.fog===!0&&nt.fog!==ke||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==_e.numPlanes||nt.numIntersection!==_e.numIntersection)||nt.vertexAlphas!==tt||nt.vertexTangents!==Ze||nt.morphTargets!==Qe||nt.morphNormals!==Rt||nt.morphColors!==pn||nt.toneMapping!==kt||Q.isWebGL2===!0&&nt.morphTargetsCount!==Tt)&&(At=!0):(At=!0,nt.__version=pe.version);let Oi=nt.currentProgram;At===!0&&(Oi=fn(pe,oe,ue));let bl=!1,no=!1,Jr=!1;const jt=Oi.getUniforms(),Fi=nt.uniforms;if(le.useProgram(Oi.program)&&(bl=!0,no=!0,Jr=!0),pe.id!==E&&(E=pe.id,no=!0),bl||M!==k){jt.setValue(Z,"projectionMatrix",k.projectionMatrix),jt.setValue(Z,"viewMatrix",k.matrixWorldInverse);const wn=jt.map.cameraPosition;wn!==void 0&&wn.setValue(Z,ie.setFromMatrixPosition(k.matrixWorld)),Q.logarithmicDepthBuffer&&jt.setValue(Z,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&jt.setValue(Z,"isOrthographic",k.isOrthographicCamera===!0),M!==k&&(M=k,no=!0,Jr=!0)}if(ue.isSkinnedMesh){jt.setOptional(Z,ue,"bindMatrix"),jt.setOptional(Z,ue,"bindMatrixInverse");const wn=ue.skeleton;wn&&(Q.floatVertexTextures?(wn.boneTexture===null&&wn.computeBoneTexture(),jt.setValue(Z,"boneTexture",wn.boneTexture,N)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ue.isBatchedMesh&&(jt.setOptional(Z,ue,"batchingTexture"),jt.setValue(Z,"batchingTexture",ue._matricesTexture,N));const Qr=he.morphAttributes;if((Qr.position!==void 0||Qr.normal!==void 0||Qr.color!==void 0&&Q.isWebGL2===!0)&&Ue.update(ue,he,Oi),(no||nt.receiveShadow!==ue.receiveShadow)&&(nt.receiveShadow=ue.receiveShadow,jt.setValue(Z,"receiveShadow",ue.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(Fi.envMap.value=Ke,Fi.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),no&&(jt.setValue(Z,"toneMappingExposure",y.toneMappingExposure),nt.needsLights&&Jn(Fi,Jr),ke&&pe.fog===!0&&ye.refreshFogUniforms(Fi,ke),ye.refreshMaterialUniforms(Fi,pe,U,P,ae),_r.upload(Z,Nt(nt),Fi,N)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(_r.upload(Z,Nt(nt),Fi,N),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&jt.setValue(Z,"center",ue.center),jt.setValue(Z,"modelViewMatrix",ue.modelViewMatrix),jt.setValue(Z,"normalMatrix",ue.normalMatrix),jt.setValue(Z,"modelMatrix",ue.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){const wn=pe.uniformsGroups;for(let ea=0,Cd=wn.length;ea<Cd;ea++)if(Q.isWebGL2){const Sl=wn[ea];Oe.update(Sl,Oi),Oe.bind(Sl,Oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Oi}function Jn(k,oe){k.ambientLightColor.needsUpdate=oe,k.lightProbe.needsUpdate=oe,k.directionalLights.needsUpdate=oe,k.directionalLightShadows.needsUpdate=oe,k.pointLights.needsUpdate=oe,k.pointLightShadows.needsUpdate=oe,k.spotLights.needsUpdate=oe,k.spotLightShadows.needsUpdate=oe,k.rectAreaLights.needsUpdate=oe,k.hemisphereLights.needsUpdate=oe}function Hn(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(k,oe,he){ge.get(k.texture).__webglTexture=oe,ge.get(k.depthTexture).__webglTexture=he;const pe=ge.get(k);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=he===void 0,pe.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(k,oe){const he=ge.get(k);he.__webglFramebuffer=oe,he.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(k,oe=0,he=0){T=k,S=oe,b=he;let pe=!0,ue=null,ke=!1,Xe=!1;if(k){const Ke=ge.get(k);Ke.__useDefaultFramebuffer!==void 0?(le.bindFramebuffer(Z.FRAMEBUFFER,null),pe=!1):Ke.__webglFramebuffer===void 0?N.setupRenderTarget(k):Ke.__hasExternalTextures&&N.rebindTextures(k,ge.get(k.texture).__webglTexture,ge.get(k.depthTexture).__webglTexture);const tt=k.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Xe=!0);const Ze=ge.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ze[oe])?ue=Ze[oe][he]:ue=Ze[oe],ke=!0):Q.isWebGL2&&k.samples>0&&N.useMultisampledRTT(k)===!1?ue=ge.get(k).__webglMultisampledFramebuffer:Array.isArray(Ze)?ue=Ze[he]:ue=Ze,w.copy(k.viewport),A.copy(k.scissor),C=k.scissorTest}else w.copy(F).multiplyScalar(U).floor(),A.copy(G).multiplyScalar(U).floor(),C=W;if(le.bindFramebuffer(Z.FRAMEBUFFER,ue)&&Q.drawBuffers&&pe&&le.drawBuffers(k,ue),le.viewport(w),le.scissor(A),le.setScissorTest(C),ke){const Ke=ge.get(k.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ke.__webglTexture,he)}else if(Xe){const Ke=ge.get(k.texture),tt=oe||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.__webglTexture,he||0,tt)}E=-1},this.readRenderTargetPixels=function(k,oe,he,pe,ue,ke,Xe){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=ge.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Xe!==void 0&&($e=$e[Xe]),$e){le.bindFramebuffer(Z.FRAMEBUFFER,$e);try{const Ke=k.texture,tt=Ke.format,Ze=Ke.type;if(tt!==Gn&&be.convert(tt)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Qe=Ze===To&&(me.has("EXT_color_buffer_half_float")||Q.isWebGL2&&me.has("EXT_color_buffer_float"));if(Ze!==Ci&&be.convert(Ze)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ze===Si&&(Q.isWebGL2||me.has("OES_texture_float")||me.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=k.width-pe&&he>=0&&he<=k.height-ue&&Z.readPixels(oe,he,pe,ue,be.convert(tt),be.convert(Ze),ke)}finally{const Ke=T!==null?ge.get(T).__webglFramebuffer:null;le.bindFramebuffer(Z.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(k,oe,he=0){const pe=Math.pow(2,-he),ue=Math.floor(oe.image.width*pe),ke=Math.floor(oe.image.height*pe);N.setTexture2D(oe,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,he,0,0,k.x,k.y,ue,ke),le.unbindTexture()},this.copyTextureToTexture=function(k,oe,he,pe=0){const ue=oe.image.width,ke=oe.image.height,Xe=be.convert(he.format),$e=be.convert(he.type);N.setTexture2D(he,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,he.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,he.unpackAlignment),oe.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,pe,k.x,k.y,ue,ke,Xe,$e,oe.image.data):oe.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,pe,k.x,k.y,oe.mipmaps[0].width,oe.mipmaps[0].height,Xe,oe.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,pe,k.x,k.y,Xe,$e,oe.image),pe===0&&he.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),le.unbindTexture()},this.copyTextureToTexture3D=function(k,oe,he,pe,ue=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ke=k.max.x-k.min.x+1,Xe=k.max.y-k.min.y+1,$e=k.max.z-k.min.z+1,Ke=be.convert(pe.format),tt=be.convert(pe.type);let Ze;if(pe.isData3DTexture)N.setTexture3D(pe,0),Ze=Z.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)N.setTexture2DArray(pe,0),Ze=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,pe.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,pe.unpackAlignment);const Qe=Z.getParameter(Z.UNPACK_ROW_LENGTH),Rt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),pn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),kt=Z.getParameter(Z.UNPACK_SKIP_ROWS),Qn=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Tt=he.isCompressedTexture?he.mipmaps[ue]:he.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Tt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Tt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,k.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,k.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,k.min.z),he.isDataTexture||he.isData3DTexture?Z.texSubImage3D(Ze,ue,oe.x,oe.y,oe.z,ke,Xe,$e,Ke,tt,Tt.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(Ze,ue,oe.x,oe.y,oe.z,ke,Xe,$e,Ke,Tt.data)):Z.texSubImage3D(Ze,ue,oe.x,oe.y,oe.z,ke,Xe,$e,Ke,tt,Tt),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Qe),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,pn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,kt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qn),ue===0&&pe.generateMipmaps&&Z.generateMipmap(Ze),le.unbindTexture()},this.initTexture=function(k){k.isCubeTexture?N.setTextureCube(k,0):k.isData3DTexture?N.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?N.setTexture2DArray(k,0):N.setTexture2D(k,0),le.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,le.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Fc?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===zr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Wt?Ji:Ju}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?Wt:fi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class qy extends _h{}qy.prototype.isWebGL1Renderer=!0;class $y extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Wf extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new _t,Xf=new _t,fr=[],jf=new us,Yy=new _t,ao=new gt,co=new hs;class Uo extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wf(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),jf.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(jf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),co.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Is),Xf.multiplyMatrices(n,Is),ao.matrixWorld=Xf,ao.raycast(e,fr);for(let r=0,a=fr.length;r<a;r++){const c=fr[r];c.instanceId=o,c.object=this,t.push(c)}fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wf(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class xh extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qf=new H,$f=new H,Yf=new _t,La=new Vr,ur=new hs;class Ky extends vt{constructor(e=new Et,t=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)qf.fromBufferAttribute(t,s-1),$f.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qf.distanceTo($f);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=o,e.ray.intersectsSphere(ur)===!1)return;Yf.copy(s).invert(),La.copy(e.ray).applyMatrix4(Yf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new H,f=new H,h=new H,u=new H,p=this.isLineSegments?2:1,v=n.index,g=n.attributes.position;if(v!==null){const d=Math.max(0,r.start),_=Math.min(v.count,r.start+r.count);for(let y=d,x=_-1;y<x;y+=p){const S=v.getX(y),b=v.getX(y+1);if(l.fromBufferAttribute(g,S),f.fromBufferAttribute(g,b),La.distanceSqToSegment(l,f,u,h)>c)continue;u.applyMatrix4(this.matrixWorld);const E=e.ray.origin.distanceTo(u);E<e.near||E>e.far||t.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,r.start),_=Math.min(g.count,r.start+r.count);for(let y=d,x=_-1;y<x;y+=p){if(l.fromBufferAttribute(g,y),f.fromBufferAttribute(g,y+1),La.distanceSqToSegment(l,f,u,h)>c)continue;u.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(u);b<e.near||b>e.far||t.push({distance:b,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}const Kf=new H,Zf=new H;class Zy extends Ky{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Kf.fromBufferAttribute(t,s),Zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kf.distanceTo(Zf);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jy extends ds{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jf=new _t,gc=new Vr,hr=new hs,dr=new H;class Qy extends vt{constructor(e=new Et,t=new Jy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=o,e.ray.intersectsSphere(hr)===!1)return;Jf.copy(s).invert(),gc.copy(e.ray).applyMatrix4(Jf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let v=u,m=p;v<m;v++){const g=l.getX(v);dr.fromBufferAttribute(h,g),Qf(dr,g,c,s,e,t,this)}}else{const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=u,m=p;v<m;v++)dr.fromBufferAttribute(h,v),Qf(dr,v,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Qf(i,e,t,n,s,o,r){const a=gc.distanceSqToPoint(i);if(a<t){const c=new H;gc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:r})}}class e_ extends dn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const f=n[s],u=n[s+1]-f,p=(r-f)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new Be:new H);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new H,s=[],o=[],r=[],a=new H,c=new _t;for(let p=0;p<=e;p++){const v=p/e;s[p]=this.getTangentAt(v,new H)}o[0]=new H,r[0]=new H;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ot(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,v))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(Ot(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let v=1;v<=e;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Mh extends Kn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new Be,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*f-p*h+this.aX,l=u*h+p*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class t_ extends Mh{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Gc(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,f,h){let u=(r-o)/l-(a-o)/(l+f)+(a-r)/f,p=(a-r)/f-(c-r)/(f+h)+(c-a)/h;u*=f,p*=f,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const pr=new H,Ia=new Gc,Da=new Gc,Na=new Gc;class Hc extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%o]:(pr.subVectors(s[0],s[1]).add(s[0]),l=pr);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?f=s[(a+2)%o]:(pr.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);m<1e-4&&(m=1),v<1e-4&&(v=m),g<1e-4&&(g=m),Ia.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,v,m,g),Da.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,v,m,g),Na.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,v,m,g)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Da.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Na.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Ia.calc(c),Da.calc(c),Na.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eu(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function n_(i,e){const t=1-i;return t*t*e}function i_(i,e){return 2*(1-i)*i*e}function s_(i,e){return i*i*e}function vo(i,e,t,n){return n_(i,e)+i_(i,t)+s_(i,n)}function o_(i,e){const t=1-i;return t*t*t*e}function r_(i,e){const t=1-i;return 3*t*t*i*e}function a_(i,e){return 3*(1-i)*i*i*e}function c_(i,e){return i*i*i*e}function yo(i,e,t,n,s){return o_(i,e)+r_(i,t)+a_(i,n)+c_(i,s)}class l_ extends Kn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yo(e,s.x,o.x,r.x,a.x),yo(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class f_ extends Kn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yo(e,s.x,o.x,r.x,a.x),yo(e,s.y,o.y,r.y,a.y),yo(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class u_ extends Kn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h_ extends Kn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d_ extends Kn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(vo(e,s.x,o.x,r.x),vo(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wc extends Kn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(vo(e,s.x,o.x,r.x),vo(e,s.y,o.y,r.y),vo(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p_ extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],f=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(eu(a,c.x,l.x,f.x,h.x),eu(a,c.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Be().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:t_,CatmullRomCurve3:Hc,CubicBezierCurve:l_,CubicBezierCurve3:f_,EllipseCurve:Mh,LineCurve:u_,LineCurve3:h_,QuadraticBezierCurve:d_,QuadraticBezierCurve3:Wc,SplineCurve:p_});class m_ extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class Xc extends Et{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],f=1/t,h=new H,u=new Be,p=new H,v=new H,m=new H;let g=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(m.x,m.y,m.z);break;default:g=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-g,p.z=d*0,v.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),c.push(p.x,p.y,p.z),m.copy(v)}for(let _=0;_<=t;_++){const y=n+_*f*s,x=Math.sin(y),S=Math.cos(y);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*S,r.push(h.x,h.y,h.z),u.x=_/t,u.y=b/(e.length-1),a.push(u.x,u.y);const T=c[3*b+0]*x,E=c[3*b+1],M=c[3*b+0]*S;l.push(T,E,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,S=x,b=x+e.length,T=x+e.length+1,E=x+1;o.push(S,b,E),o.push(T,E,b)}this.setIndex(o),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.points,e.segments,e.phiStart,e.phiLength)}}class cn extends Et{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const f=[],h=[],u=[],p=[];let v=0;const m=[],g=n/2;let d=0;_(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function _(){const x=new H,S=new H;let b=0;const T=(t-e)/n;for(let E=0;E<=o;E++){const M=[],w=E/o,A=w*(t-e)+e;for(let C=0;C<=s;C++){const L=C/s,R=L*c+a,I=Math.sin(R),P=Math.cos(R);S.x=A*I,S.y=-w*n+g,S.z=A*P,h.push(S.x,S.y,S.z),x.set(I,T,P).normalize(),u.push(x.x,x.y,x.z),p.push(L,1-w),M.push(v++)}m.push(M)}for(let E=0;E<s;E++)for(let M=0;M<o;M++){const w=m[M][E],A=m[M+1][E],C=m[M+1][E+1],L=m[M][E+1];f.push(w,A,L),f.push(A,C,L),b+=6}l.addGroup(d,b,0),d+=b}function y(x){const S=v,b=new Be,T=new H;let E=0;const M=x===!0?e:t,w=x===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,g*w,0),u.push(0,w,0),p.push(.5,.5),v++;const A=v;for(let C=0;C<=s;C++){const R=C/s*c+a,I=Math.cos(R),P=Math.sin(R);T.x=M*P,T.y=g*w,T.z=M*I,h.push(T.x,T.y,T.z),u.push(0,w,0),b.x=I*.5+.5,b.y=P*.5*w+.5,p.push(b.x,b.y),v++}for(let C=0;C<s;C++){const L=S+C,R=A+C;x===!0?f.push(R,R+1,L):f.push(R+1,R,L),E+=3}l.addGroup(d,E,x===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ss extends cn{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ss(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wr extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),l(n),f(),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(o.slice(),3)),this.setAttribute("uv",new st(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new H,x=new H,S=new H;for(let b=0;b<t.length;b+=3)p(t[b+0],y),p(t[b+1],x),p(t[b+2],S),c(y,x,S,_)}function c(_,y,x,S){const b=S+1,T=[];for(let E=0;E<=b;E++){T[E]=[];const M=_.clone().lerp(x,E/b),w=y.clone().lerp(x,E/b),A=b-E;for(let C=0;C<=A;C++)C===0&&E===b?T[E][C]=M:T[E][C]=M.clone().lerp(w,C/A)}for(let E=0;E<b;E++)for(let M=0;M<2*(b-E)-1;M++){const w=Math.floor(M/2);M%2===0?(u(T[E][w+1]),u(T[E+1][w]),u(T[E][w])):(u(T[E][w+1]),u(T[E+1][w+1]),u(T[E+1][w]))}}function l(_){const y=new H;for(let x=0;x<o.length;x+=3)y.x=o[x+0],y.y=o[x+1],y.z=o[x+2],y.normalize().multiplyScalar(_),o[x+0]=y.x,o[x+1]=y.y,o[x+2]=y.z}function f(){const _=new H;for(let y=0;y<o.length;y+=3){_.x=o[y+0],_.y=o[y+1],_.z=o[y+2];const x=g(_)/2/Math.PI+.5,S=d(_)/Math.PI+.5;r.push(x,1-S)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const y=r[_+0],x=r[_+2],S=r[_+4],b=Math.max(y,x,S),T=Math.min(y,x,S);b>.9&&T<.1&&(y<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),S<.2&&(r[_+4]+=1))}}function u(_){o.push(_.x,_.y,_.z)}function p(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function v(){const _=new H,y=new H,x=new H,S=new H,b=new Be,T=new Be,E=new Be;for(let M=0,w=0;M<o.length;M+=9,w+=6){_.set(o[M+0],o[M+1],o[M+2]),y.set(o[M+3],o[M+4],o[M+5]),x.set(o[M+6],o[M+7],o[M+8]),b.set(r[w+0],r[w+1]),T.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),S.copy(_).add(y).add(x).divideScalar(3);const A=g(S);m(b,w+0,_,A),m(T,w+2,y,A),m(E,w+4,x,A)}}function m(_,y,x,S){S<0&&_.x===1&&(r[y]=_.x-1),x.x===0&&x.z===0&&(r[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.vertices,e.indices,e.radius,e.details)}}class jc extends Wr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jc(e.radius,e.detail)}}class Oo extends Wr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oo(e.radius,e.detail)}}class Pi extends Et{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let h=e;const u=(t-e)/s,p=new H,v=new Be;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){const d=o+g/n*r;p.x=h*Math.cos(d),p.y=h*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,f.push(v.x,v.y)}h+=u}for(let m=0;m<s;m++){const g=m*(n+1);for(let d=0;d<n;d++){const _=d+g,y=_,x=_+n+1,S=_+n+2,b=_+1;a.push(y,x,b),a.push(x,S,b)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ps extends Et{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const f=[],h=new H,u=new H,p=[],v=[],m=[],g=[];for(let d=0;d<=n;d++){const _=[],y=d/n;let x=0;d===0&&r===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const b=S/t;h.x=-e*Math.cos(s+b*o)*Math.sin(r+y*a),h.y=e*Math.cos(r+y*a),h.z=e*Math.sin(s+b*o)*Math.sin(r+y*a),v.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(b+x,1-y),_.push(l++)}f.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){const y=f[d][_+1],x=f[d][_],S=f[d+1][_],b=f[d+1][_+1];(d!==0||r>0)&&p.push(y,x,b),(d!==n-1||c<Math.PI)&&p.push(x,S,b)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qc extends Et{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],f=new H,h=new H,u=new H;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const m=v/s*o,g=p/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(m),h.y=(e+t*Math.cos(g))*Math.sin(m),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const m=(s+1)*p+v-1,g=(s+1)*(p-1)+v-1,d=(s+1)*(p-1)+v,_=(s+1)*p+v;r.push(m,g,_),r.push(g,d,_)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $c extends Et{constructor(e=new Wc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new H,c=new H,l=new Be;let f=new H;const h=[],u=[],p=[],v=[];m(),this.setIndex(v),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function m(){for(let y=0;y<t;y++)g(y);g(o===!1?t:0),_(),d()}function g(y){f=e.getPointAt(y/t,f);const x=r.normals[y],S=r.binormals[y];for(let b=0;b<=s;b++){const T=b/s*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);c.x=M*x.x+E*S.x,c.y=M*x.y+E*S.y,c.z=M*x.z+E*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){const S=(s+1)*(y-1)+(x-1),b=(s+1)*y+(x-1),T=(s+1)*y+x,E=(s+1)*(y-1)+x;v.push(S,b,E),v.push(b,T,E)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new $c(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ni extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yc extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class g_ extends Yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ua=new _t,tu=new H,nu=new H;class v_{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),Ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class y_ extends v_{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class __ extends Yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new y_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class x_ extends Yc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class bh{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return yc(e,this,n,t),n.sort(iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)yc(e[s],this,n,t);return n.sort(iu),n}}function iu(i,e){return i.distance-e.distance}function yc(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){const s=i.children;for(let o=0,r=s.length;o<r;o++)yc(s[o],e,t,!0)}}const su=new H,mr=new H;class M_{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){su.subVectors(e,this.start),mr.subVectors(this.end,this.start);const n=mr.dot(mr);let o=mr.dot(su)/n;return t&&(o=Ot(o,0,1)),o}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);const Oa={type:"change"},Fa={type:"start"},Ba={type:"end"};class b_ extends fs{constructor(e,t){super();const n=this,s={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4};this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:ta.ROTATE,MIDDLE:ta.DOLLY,RIGHT:ta.PAN},this.target=new H;const o=1e-6,r=new H;let a=1,c=s.NONE,l=s.NONE,f=0,h=0,u=0;const p=new H,v=new Be,m=new Be,g=new H,d=new Be,_=new Be,y=new Be,x=new Be,S=[],b={};this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.up0=this.object.up.clone(),this.zoom0=this.object.zoom,this.handleResize=function(){const X=n.domElement.getBoundingClientRect(),Y=n.domElement.ownerDocument.documentElement;n.screen.left=X.left+window.pageXOffset-Y.clientLeft,n.screen.top=X.top+window.pageYOffset-Y.clientTop,n.screen.width=X.width,n.screen.height=X.height};const T=function(){const X=new Be;return function(ie,de){return X.set((ie-n.screen.left)/n.screen.width,(de-n.screen.top)/n.screen.height),X}}(),E=function(){const X=new Be;return function(ie,de){return X.set((ie-n.screen.width*.5-n.screen.left)/(n.screen.width*.5),(n.screen.height+2*(n.screen.top-de))/n.screen.width),X}}();this.rotateCamera=function(){const X=new H,Y=new Zt,ie=new H,de=new H,Ae=new H,Z=new H;return function(){Z.set(m.x-v.x,m.y-v.y,0);let me=Z.length();me?(p.copy(n.object.position).sub(n.target),ie.copy(p).normalize(),de.copy(n.object.up).normalize(),Ae.crossVectors(de,ie).normalize(),de.setLength(m.y-v.y),Ae.setLength(m.x-v.x),Z.copy(de.add(Ae)),X.crossVectors(Z,p).normalize(),me*=n.rotateSpeed,Y.setFromAxisAngle(X,me),p.applyQuaternion(Y),n.object.up.applyQuaternion(Y),g.copy(X),u=me):!n.staticMoving&&u&&(u*=Math.sqrt(1-n.dynamicDampingFactor),p.copy(n.object.position).sub(n.target),Y.setFromAxisAngle(g,u),p.applyQuaternion(Y),n.object.up.applyQuaternion(Y)),v.copy(m)}}(),this.zoomCamera=function(){let X;c===s.TOUCH_ZOOM_PAN?(X=f/h,f=h,n.object.isPerspectiveCamera?p.multiplyScalar(X):n.object.isOrthographicCamera?(n.object.zoom=ui.clamp(n.object.zoom/X,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(X=1+(_.y-d.y)*n.zoomSpeed,X!==1&&X>0&&(n.object.isPerspectiveCamera?p.multiplyScalar(X):n.object.isOrthographicCamera?(n.object.zoom=ui.clamp(n.object.zoom/X,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),n.staticMoving?d.copy(_):d.y+=(_.y-d.y)*this.dynamicDampingFactor)},this.panCamera=function(){const X=new Be,Y=new H,ie=new H;return function(){if(X.copy(x).sub(y),X.lengthSq()){if(n.object.isOrthographicCamera){const Ae=(n.object.right-n.object.left)/n.object.zoom/n.domElement.clientWidth,Z=(n.object.top-n.object.bottom)/n.object.zoom/n.domElement.clientWidth;X.x*=Ae,X.y*=Z}X.multiplyScalar(p.length()*n.panSpeed),ie.copy(p).cross(n.object.up).setLength(X.x),ie.add(Y.copy(n.object.up).setLength(X.y)),n.object.position.add(ie),n.target.add(ie),n.staticMoving?y.copy(x):y.add(X.subVectors(x,y).multiplyScalar(n.dynamicDampingFactor))}}}(),this.checkDistances=function(){(!n.noZoom||!n.noPan)&&(p.lengthSq()>n.maxDistance*n.maxDistance&&(n.object.position.addVectors(n.target,p.setLength(n.maxDistance)),d.copy(_)),p.lengthSq()<n.minDistance*n.minDistance&&(n.object.position.addVectors(n.target,p.setLength(n.minDistance)),d.copy(_)))},this.update=function(){p.subVectors(n.object.position,n.target),n.noRotate||n.rotateCamera(),n.noZoom||n.zoomCamera(),n.noPan||n.panCamera(),n.object.position.addVectors(n.target,p),n.object.isPerspectiveCamera?(n.checkDistances(),n.object.lookAt(n.target),r.distanceToSquared(n.object.position)>o&&(n.dispatchEvent(Oa),r.copy(n.object.position))):n.object.isOrthographicCamera?(n.object.lookAt(n.target),(r.distanceToSquared(n.object.position)>o||a!==n.object.zoom)&&(n.dispatchEvent(Oa),r.copy(n.object.position),a=n.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type")},this.reset=function(){c=s.NONE,l=s.NONE,n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.up.copy(n.up0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),p.subVectors(n.object.position,n.target),n.object.lookAt(n.target),n.dispatchEvent(Oa),r.copy(n.object.position),a=n.object.zoom};function M(X){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(X.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",A)),O(X),X.pointerType==="touch"?B(X):I(X))}function w(X){n.enabled!==!1&&(X.pointerType==="touch"?F(X):P(X))}function A(X){n.enabled!==!1&&(X.pointerType==="touch"?G(X):U(),q(X),S.length===0&&(n.domElement.releasePointerCapture(X.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",A)))}function C(X){q(X)}function L(X){n.enabled!==!1&&(window.removeEventListener("keydown",L),l===s.NONE&&(X.code===n.keys[s.ROTATE]&&!n.noRotate?l=s.ROTATE:X.code===n.keys[s.ZOOM]&&!n.noZoom?l=s.ZOOM:X.code===n.keys[s.PAN]&&!n.noPan&&(l=s.PAN)))}function R(){n.enabled!==!1&&(l=s.NONE,window.addEventListener("keydown",L))}function I(X){if(c===s.NONE)switch(X.button){case n.mouseButtons.LEFT:c=s.ROTATE;break;case n.mouseButtons.MIDDLE:c=s.ZOOM;break;case n.mouseButtons.RIGHT:c=s.PAN;break}const Y=l!==s.NONE?l:c;Y===s.ROTATE&&!n.noRotate?(m.copy(E(X.pageX,X.pageY)),v.copy(m)):Y===s.ZOOM&&!n.noZoom?(d.copy(T(X.pageX,X.pageY)),_.copy(d)):Y===s.PAN&&!n.noPan&&(y.copy(T(X.pageX,X.pageY)),x.copy(y)),n.dispatchEvent(Fa)}function P(X){const Y=l!==s.NONE?l:c;Y===s.ROTATE&&!n.noRotate?(v.copy(m),m.copy(E(X.pageX,X.pageY))):Y===s.ZOOM&&!n.noZoom?_.copy(T(X.pageX,X.pageY)):Y===s.PAN&&!n.noPan&&x.copy(T(X.pageX,X.pageY))}function U(){c=s.NONE,n.dispatchEvent(Ba)}function z(X){if(n.enabled!==!1&&n.noZoom!==!0){switch(X.preventDefault(),X.deltaMode){case 2:d.y-=X.deltaY*.025;break;case 1:d.y-=X.deltaY*.01;break;default:d.y-=X.deltaY*25e-5;break}n.dispatchEvent(Fa),n.dispatchEvent(Ba)}}function B(X){switch(te(X),S.length){case 1:c=s.TOUCH_ROTATE,m.copy(E(S[0].pageX,S[0].pageY)),v.copy(m);break;default:c=s.TOUCH_ZOOM_PAN;const Y=S[0].pageX-S[1].pageX,ie=S[0].pageY-S[1].pageY;h=f=Math.sqrt(Y*Y+ie*ie);const de=(S[0].pageX+S[1].pageX)/2,Ae=(S[0].pageY+S[1].pageY)/2;y.copy(T(de,Ae)),x.copy(y);break}n.dispatchEvent(Fa)}function F(X){switch(te(X),S.length){case 1:v.copy(m),m.copy(E(X.pageX,X.pageY));break;default:const Y=ae(X),ie=X.pageX-Y.x,de=X.pageY-Y.y;h=Math.sqrt(ie*ie+de*de);const Ae=(X.pageX+Y.x)/2,Z=(X.pageY+Y.y)/2;x.copy(T(Ae,Z));break}}function G(X){switch(S.length){case 0:c=s.NONE;break;case 1:c=s.TOUCH_ROTATE,m.copy(E(X.pageX,X.pageY)),v.copy(m);break;case 2:c=s.TOUCH_ZOOM_PAN;for(let Y=0;Y<S.length;Y++)if(S[Y].pointerId!==X.pointerId){const ie=b[S[Y].pointerId];m.copy(E(ie.x,ie.y)),v.copy(m);break}break}n.dispatchEvent(Ba)}function W(X){n.enabled!==!1&&X.preventDefault()}function O(X){S.push(X)}function q(X){delete b[X.pointerId];for(let Y=0;Y<S.length;Y++)if(S[Y].pointerId==X.pointerId){S.splice(Y,1);return}}function te(X){let Y=b[X.pointerId];Y===void 0&&(Y=new Be,b[X.pointerId]=Y),Y.set(X.pageX,X.pageY)}function ae(X){const Y=X.pointerId===S[0].pointerId?S[1]:S[0];return b[Y.pointerId]}this.dispose=function(){n.domElement.removeEventListener("contextmenu",W),n.domElement.removeEventListener("pointerdown",M),n.domElement.removeEventListener("pointercancel",C),n.domElement.removeEventListener("wheel",z),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",A),window.removeEventListener("keydown",L),window.removeEventListener("keyup",R)},this.domElement.addEventListener("contextmenu",W),this.domElement.addEventListener("pointerdown",M),this.domElement.addEventListener("pointercancel",C),this.domElement.addEventListener("wheel",z,{passive:!1}),window.addEventListener("keydown",L),window.addEventListener("keyup",R),this.handleResize(),this.update()}}class Sh extends Et{constructor(e=1,t=0){super(),this.type="GoldbergGeometry",this.parameters={radius:e,detail:t};const n=this.generate(e,t);this.copy(n),this.userData=n.userData}generate(e,t){const n=new Oo(e,t);let s=null;const o=this.mergeVertices(n),r=o.attributes.position,a=o.index,c=[];for(let d=0;d<r.count;d++)c[d]=[];const l=[],f=a.count/3;for(let d=0;d<f;d++){const _=a.getX(d*3+0),y=a.getX(d*3+1),x=a.getX(d*3+2);c[_].push(d),c[y].push(d),c[x].push(d);const S=new H().fromBufferAttribute(r,_),b=new H().fromBufferAttribute(r,y),T=new H().fromBufferAttribute(r,x),E=new H().addVectors(S,b).add(T).divideScalar(3);l.push(E)}const h=[],u=[],p=[],v=new Ge(27028),m=new Ge(12759680);for(let d=0;d<r.count;d++){const _=c[d];if(_.length<3)continue;const y=new H().fromBufferAttribute(r,d);_.sort((w,A)=>{const C=l[w],L=l[A],R=y.clone().normalize();new H().subVectors(C,y).normalize(),new H().subVectors(L,y).normalize();let I=new H;Math.abs(R.y)<.9?I.set(0,1,0).cross(R).normalize():I.set(1,0,0).cross(R).normalize();const P=new H().crossVectors(R,I),U=z=>{const B=new H().subVectors(z,y),F=B.dot(I),G=B.dot(P);return Math.atan2(G,F)};return U(C)-U(L)});const x=_.length===5,S=x?m:v,b=_.map(w=>l[w]);s||(s={vertices:l,faces:[],edges:new Set,edgeList:[],edgeToFaces:{}});const E=(b.length-2)*3;s.faces[d]={type:x?"pentagon":"hexagon",indices:_,bufferRange:{start:h.length/3,count:E}};for(let w=0;w<_.length;w++){const A=_[w],C=_[(w+1)%_.length],L=A<C?`${A}_${C}`:`${C}_${A}`;s.edges.has(L)||(s.edges.add(L),s.edgeList.push([A,C])),s.edgeToFaces[L]||(s.edgeToFaces[L]=[]),s.edgeToFaces[L].push(d)}const M=y.clone().normalize();for(let w=1;w<b.length-1;w++){const A=b[0],C=b[w],L=b[w+1];h.push(A.x,A.y,A.z),h.push(C.x,C.y,C.z),h.push(L.x,L.y,L.z),p.push(M.x,M.y,M.z),p.push(M.x,M.y,M.z),p.push(M.x,M.y,M.z),u.push(S.r,S.g,S.b),u.push(S.r,S.g,S.b),u.push(S.r,S.g,S.b)}}const g=new Et;return g.setAttribute("position",new st(h,3)),g.setAttribute("normal",new st(p,3)),g.setAttribute("color",new st(u,3)),g.userData.connectivity=s,g}mergeVertices(e,t=1e-4){const n=e.attributes.position,s=n.count,o=new Map,r=[],c=Math.pow(10,4),l=(m,g,d)=>`${Math.round(m*c)}_${Math.round(g*c)}_${Math.round(d*c)}`;let f=0;for(let m=0;m<s;m++){const g=n.getX(m),d=n.getY(m),_=n.getZ(m),y=l(g,d,_);o.has(y)||(o.set(y,f),r.push(g,d,_),f++)}const h=e.index,u=[],p=new Int32Array(s);for(let m=0;m<s;m++){const g=n.getX(m),d=n.getY(m),_=n.getZ(m),y=l(g,d,_);p[m]=o.get(y)}if(h)for(let m=0;m<h.count;m++){const g=h.getX(m);u.push(p[g])}else for(let m=0;m<s;m++)u.push(p[m]);const v=new Et;return v.setAttribute("position",new st(r,3)),v.setIndex(u),v}}const lo=new H;function Tn(i,e,t,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();const l=.5*r/(r+a),f=1-lo.angleTo(i)/c;return Math.sign(lo[t])===1?f*l:a/(r+a)+l+l*(1-f)}class S_ extends jn{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(o),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,v=new H,m=.5/s;for(let g=0,d=0;g<f.length;g+=3,d+=2)switch(a.fromArray(f,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=l.x*Math.sign(a.x)+c.x*o,f[g+1]=l.y*Math.sign(a.y)+c.y*o,f[g+2]=l.z*Math.sign(a.z)+c.z*o,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),u[d+0]=Tn(v,c,"z","y",o,n),u[d+1]=1-Tn(v,c,"y","z",o,t);break;case 1:v.set(-1,0,0),u[d+0]=1-Tn(v,c,"z","y",o,n),u[d+1]=1-Tn(v,c,"y","z",o,t);break;case 2:v.set(0,1,0),u[d+0]=1-Tn(v,c,"x","z",o,e),u[d+1]=Tn(v,c,"z","x",o,n);break;case 3:v.set(0,-1,0),u[d+0]=1-Tn(v,c,"x","z",o,e),u[d+1]=1-Tn(v,c,"z","x",o,n);break;case 4:v.set(0,0,1),u[d+0]=1-Tn(v,c,"x","y",o,e),u[d+1]=1-Tn(v,c,"y","x",o,t);break;case 5:v.set(0,0,-1),u[d+0]=Tn(v,c,"x","y",o,e),u[d+1]=1-Tn(v,c,"y","x",o,t);break}}}function w_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Et;let l=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(t){let f=0;const h=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let v=0;v<p.count;++v)h.push(p.getX(v)+f);f+=i[u].attributes.position.count}c.setIndex(h)}for(const f in o){const h=ou(o[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in r){const h=r[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){const p=[];for(let m=0;m<r[f].length;++m)p.push(r[f][m][u]);const v=ou(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(v)}}return c}function ou(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.array.length}const r=new e(o);let a=0;for(let l=0;l<i.length;++l)r.set(i[l].array,a),a+=i[l].array.length;const c=new Yt(r,t,n);return s!==void 0&&(c.gpuType=s),c}function E_(i,e){const t=[];function n(c,l){const f=c.index?c.toNonIndexed():c;f.deleteAttribute("uv");const h=new Ge(l),u=new Float32Array(f.attributes.position.count*3);for(let p=0;p<u.length;p+=3)h.toArray(u,p);f.setAttribute("color",new Yt(u,3)),t.push(f)}function s(c,l,f,h,u,p=.024){n(new S_(c,l,f,1,p).translate(0,h,0),u)}s(.95,.71,.95,.355,12719148,.05),s(.97,.06,.97,.685,7736359),s(1.035,.2,1.035,.802,15541046,.04);for(const[c,l]of[[.165,.965],[.965,.165]])s(c,.68,l,.34,16758546,.009),s(c===.165?c:1.05,l===.165?.22:.23,l===.165?l:1.05,.811,16761630,.01);for(const c of[-1,1]){const l=new Hc([[0,.994,0],[.19,1.19,0],[.408,1.237,0],[.45,1.105,0],[.325,.988,0],[0,.979,0]].map(([p,v,m])=>new H(p*c,v,m))),f=[],h=[];l.getPoints(24).forEach((p,v)=>{for(const g of[-.086,.086])f.push(p.x,p.y,p.z+g);const m=v*2;v&&h.push(m-2,m-1,m,m,m-1,m+1)});const u=new Et;u.setAttribute("position",new st(f,3)),u.setIndex(h),u.computeVertexNormals(),n(u.rotateY(.55),16766268),n(new $c(l,24,.016,5).translate(0,0,.084).rotateY(.55),16772497)}n(new ps(.126,10,7).scale(1,.77,1).translate(0,1.02,0),16757019);const o=w_(t).scale(i,i,i),r=new Ni({vertexColors:!0,roughness:.38,metalness:.11,side:Xt}),a=new Uo(o,r,e);return a.castShadow=a.receiveShadow=!0,a}function un(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function T_(i){const e=String(i??0);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function Li(i){let e=typeof i=="number"&&Number.isFinite(i)?i>>>0:T_(i);return e===0&&(e=2654435769),function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const wt=Object.freeze({BONUS:.25,PENALTY:.15,BOMB:.1,TORPEDO:.15,NUKE:.35}),A_=Object.entries(wt);function Xr({rng:i=Math.random}={}){const e=i();let t=0;for(const[n,s]of A_)if(t+=s,!(e>=t)){if(n==="BONUS"){const o=Math.floor(i()*3)+1;return{type:n,moveDelta:o,message:"+"+o+(o===1?" MOVE!":" MOVES!"),color:"#00FF66"}}if(n==="PENALTY"){const o=i()<.6?1:2;return{type:n,moveDelta:-o,message:"-"+o+(o===1?" MOVE!":" MOVES!"),color:"#FF8800"}}return n==="BOMB"?{type:n,moveDelta:0,message:"BOMB!",color:"#FF2222"}:n==="TORPEDO"?{type:n,moveDelta:0,message:"+1 TORPEDO",color:"#64edff"}:{type:n,moveDelta:0,message:"SILO READY!",color:"#ff88ce"}}}function Un(i,e,t){return(2*wt.BONUS-1.4*wt.PENALTY)*i+wt.NUKE*e+wt.TORPEDO*t}const ka=new WeakMap;function ft(i){if(!i||!i.faces||!i.vertices)return null;if(ka.has(i))return ka.get(i);const e=i.vertices.length,t=i.faces,n=t.length,s=i.edgeToFaces||{},o=Array.from({length:e},()=>[]),r=Array.from({length:e},()=>new Set),a=Array.from({length:n},()=>[]),c=new Array(n),l=new Uint8Array(n);for(let u=0;u<n;u++){const p=t[u],v=p.indices;c[u]=v,l[u]=p.type==="pentagon"||v.length===5?1:0;for(let m=0;m<v.length;m++){const g=v[m],d=v[(m+1)%v.length];o[g].push(u),r[g].add(d),r[d].add(g);const _=g<d?`${g}_${d}`:`${d}_${g}`,y=s[_];if(y)for(let x=0;x<y.length;x++){const S=y[x];S!==u&&a[u].push({neighbor:S,v1:g,v2:d})}}}const f=r.map(u=>Array.from(u)),h={vertexCount:e,faceCount:n,fallout:new Set(i.fallout),vertexToFaces:o,vertexNeighbors:f,faceNeighbors:a,faceVertices:c,faceIsPentagon:l};return ka.set(i,h),h}function ln(i,e,t,n){const s=i.vertexToFaces[e];for(let o=0;o<s.length;o++)if(n.get(s[o])===t)return!0;return!1}function An(i,e,t,n){const s=i.vertexNeighbors[e];let o=0;for(let r=0;r<s.length;r++)n.get(s[r])===t&&o++;return o}function ut(i,e,t,n,s=[],o=i.fallout){const{faceCount:r,faceNeighbors:a,faceVertices:c,faceIsPentagon:l}=i,f=s.length>0?new Set(s):null,h=S=>f&&f.has(S)||e.get(S)===n,u=new Uint8Array(r),p=new Int32Array(r),v=r/2,m=[],g=[],d=[],_=[];let y=0;const x=[];for(let S=0;S<r;S++){if(u[S])continue;let b=0,T=0;for(p[T++]=S,u[S]=1;b<T;){const E=p[b++],M=a[E];for(let w=0;w<M.length;w++){const{neighbor:A,v1:C,v2:L}=M[w];u[A]||h(C)&&h(L)||(u[A]=1,p[T++]=A)}}if(T<v){const E=[];for(let M=0;M<T;M++){const w=p[M];if(o!=null&&o.has(w))continue;const A=t.get(w);if(A!==n){E.push(w),A!==void 0&&_.push(w),l[w]&&x.push(w);const C=c[w];for(let L=0;L<C.length;L++){const R=e.get(C[L]);R!==void 0&&R!==n&&y++}}}E.length>0&&d.push({size:T,faces:E})}}d.sort((S,b)=>S.size-b.size);for(let S=0;S<d.length;S++){const b=d[S].faces;g.push(b);for(let T=0;T<b.length;T++)m.push(b[T])}return{capturedFaces:m,capturedComponents:g,stolenFaces:_,stolenPucks:y,pentagonsCaptured:x}}function Pr(i,e){return e?e.has(i)&&e.get(i)!==!1:!0}function Kc(i,e,t,n){const s=new Set([e]),o=i.faceVertices[e];for(let c=0;c<o.length;c++){const l=i.vertexToFaces[o[c]];for(let f=0;f<l.length;f++)s.add(l[f])}let r=0,a=0;for(const c of s){if(c===e)continue;const l=n.get(c);l===t?r++:l!==void 0&&a++}return{ownAdjacent:r,oppAdjacent:a}}function Lr(i,e,t,n=t.playerId){const{faceOwners:s,mysteryBoxData:o,scores:r,playerCount:a}=t,c=Math.floor((i.faceCount-i.fallout.size)/a)+1,l=r[n]||0;if(e.capturedFaces.length===0)return 0;if(l+e.capturedFaces.length>=c)return 1e5+e.capturedFaces.length*100;let f=e.capturedFaces.length*170;e.capturedFaces.length>=2&&(f+=(e.capturedFaces.length-1)*90),f+=e.stolenFaces.length*230,f+=e.stolenPucks*20;for(const h of e.pentagonsCaptured){if(!Pr(h,o))continue;const{ownAdjacent:u,oppAdjacent:p}=Kc(i,h,n,s),v=170+u*530-p*345;f+=Un(75,120,75)-wt.BOMB*v}return f}function _o(i,e,t){const n=[];for(let s=0;s<i.vertexCount;s++)e.has(s)||An(i,s,t,e)>=2&&n.push(s);return n}function ru(i,e,t,n,s,o=null,r=140){const a=[],c=[];for(let m=0;m<i.vertexCount;m++){if(e.has(m)||o&&o.has(m))continue;const g=An(i,m,n,e);g>=2?a.push(m):g===1&&c.push(m)}let l=null,f=0;const h=(m,g)=>{if(f>=r)return;f++;const d=ut(i,e,t,n,[m,g]);if(d.capturedFaces.length<2)return;const _=Lr(i,d,s,n);(!l||_>l.score)&&(l={v1:m,v2:g,sim:d,score:_})},u=Math.min(a.length,14);for(let m=0;m<u&&f<r;m++)for(let g=m+1;g<u&&f<r;g++)h(a[m],a[g]);const p=[...a,...c],v=new Set(p);for(let m=0;m<p.length&&f<r;m++){const g=p[m],d=i.vertexNeighbors[g];for(let _=0;_<d.length&&f<r;_++){const y=d[_];y>g&&v.has(y)&&h(g,y)}}return l}function C_(i,e,t,n,s,o,r){const a=new Set;for(let h=0;h<r.length;h++){const u=i.faceVertices[r[h]];for(let p=0;p<u.length;p++){const v=u[p];e.get(v)===n&&!ln(i,v,n,t)&&a.add(v)}}if(a.size===0)return-1;const c=new Map(e);let l=-1,f=0;for(const h of a){c.delete(h);const u=ut(i,c,t,n,s);c.set(h,n);const p=o-u.capturedFaces.length;p>f&&(f=p,l=h)}return f>=2?l:-1}function Zc(i,e,t,n){const{faceCount:s,faceVertices:o,faceIsPentagon:r}=i,a=[];for(let c=0;c<s;c++){if(i.fallout.has(c)||t.get(c)===n)continue;const l=o[c],f=l.length;let h=0,u=0;const p=[],v=[],m=[],g=new Map;for(let y=0;y<f;y++){const x=l[y],S=e.get(x);S===void 0?p.push(x):S===n?(h++,ln(i,x,n,t)&&u++):(g.set(S,(g.get(S)||0)+1),ln(i,x,S,t)?m.push({v:x,owner:S}):v.push({v:x,owner:S}))}const d=m.length===0,_=d?p.length+v.length*2:1/0;a.push({fIdx:c,size:f,isPentagon:r[c]===1,currentOwner:t.get(c),myCount:h,myProtectedCount:u,freeVerts:p,vulnOppVerts:v,protOppVerts:m,oppCounts:g,canDirectCapture:d,directMovesNeeded:_})}return a}function Jc(i,e,t,n,s=2,o=!1){if(s<2)return-1;const r=Zc(i,e,t,n);let a=-1,c=-1/0;for(const l of r)if(l.myCount===l.size-1&&l.vulnOppVerts.length===1){const f=l.vulnOppVerts[0].v,h=ut(i,e,t,n,[f]),u=h.capturedFaces.length*120+h.stolenFaces.length*180+(l.isPentagon?45:0);u>c&&(c=u,a=f)}if(a!==-1)return a;if(o){let l=-1,f=-1/0;for(const h of r)if(h.currentOwner===void 0)for(const[u,p]of h.oppCounts){if(p!==h.size-1)continue;const v=i.faceVertices[h.fIdx].find(g=>e.get(g)!==u);if(v===void 0)continue;const m=e.get(v);if(!(m!==void 0&&ln(i,v,m,t)))for(const{v:g,owner:d}of h.vulnOppVerts){if(d!==u)continue;const _=100+(h.isPentagon?50:0);_>f&&(f=_,l=g)}}if(l!==-1)return l}return-1}function za(i,e,t,n,s,o,r,a,c,l,f=Math.random){e[r]=o;const h=i.vertexNeighbors[r];let u=0;for(let g=0;g<h.length;g++)e[h[g]]===o&&u++;if(u<2)return{bonus:0,won:!1};const p=i.faceCount;c.fill(0);const v=p/2;let m=0;for(let g=0;g<p;g++){if(c[g])continue;let d=0,_=0;for(l[_++]=g,c[g]=1;d<_;){const y=l[d++],x=i.faceNeighbors[y];for(let S=0;S<x.length;S++){const b=x[S];c[b.neighbor]||e[b.v1]===o&&e[b.v2]===o||(c[b.neighbor]=1,l[_++]=b.neighbor)}}if(_<v){for(let y=0;y<_;y++){const x=l[y];if(i.fallout.has(x))continue;const S=t[x];if(S!==o){S!==-1&&s[S]--,s[o]++,t[x]=o;const b=i.faceVertices[x];for(let T=0;T<b.length;T++)e[b[T]]=o;if(i.faceIsPentagon[x]&&n[x]){n[x]=0;const T=Xr({rng:f});if(m+=T.moveDelta,T.type==="BOMB"){const E=new Set([x]);for(let M=0;M<b.length;M++){const w=b[M];if(e[w]!==-1){e[w]=-1;const A=i.vertexToFaces[w];for(let C=0;C<A.length;C++)E.add(A[C])}}for(const M of E)t[M]!==-1&&(s[t[M]]--,t[M]=-1)}}}}if(s[o]>=a)return{bonus:m,won:!0}}}return{bonus:m,won:!1}}function R_(i,e){const{vertexOwners:t,faceOwners:n,playerId:s,movesRemaining:o,rng:r=Math.random}=e,a=Zc(i,t,n,s),c=[];for(const f of a)f.directMovesNeeded===1&&f.freeVerts.length===1&&c.push(f.freeVerts[0]);if(c.length>0&&r()<.45)return c[Math.floor(r()*c.length)];if(r()<.35){const f=[];for(const h of a)h.myCount>0&&h.freeVerts.length>0&&f.push(...h.freeVerts);if(f.length>0)return f[Math.floor(r()*f.length)]}const l=[];for(let f=0;f<i.vertexCount;f++)t.has(f)||l.push(f);return l.length>0?l[Math.floor(r()*l.length)]:r()<.4?Jc(i,t,n,s,o,!1):-1}function P_(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:o,movesRemaining:r,players:a,scores:c,playerCount:l}=e,f=Math.floor((i.faceCount-i.fallout.size)/l)+1,h=_o(i,t,o);let u=-1,p=0;const v=new Set;for(let d=0;d<h.length;d++){const _=h[d],y=ut(i,t,n,o,[_]);if(y.capturedFaces.length>0){const x=Lr(i,y,e);x<30&&v.add(_),x>p&&(p=x,u=_)}}if(u!==-1&&p>=1e5)return u;for(let d=0;d<a.length;d++){const _=a[d].id;if(_===o)continue;const y=c[_]||0,x=_o(i,t,_);for(let S=0;S<x.length;S++){const b=x[S],T=ut(i,t,n,_,[b]);if(T.capturedFaces.length!==0&&(y+T.capturedFaces.length>=f||T.capturedFaces.length>=2||T.stolenFaces.length>=1))return b}}if(u!==-1&&p>=60)return u;let m=-1,g=-1/0;for(let d=0;d<i.vertexCount;d++){if(t.has(d)||v.has(d))continue;let _=0,y=0;const x=i.vertexNeighbors[d];for(let T=0;T<x.length;T++){const E=t.get(x[T]);E===o?_++:E!==void 0&&y++}let S=0;const b=i.vertexToFaces[d];for(let T=0;T<b.length;T++){const E=b[T];if(i.fallout.has(E)||n.has(E))continue;const M=i.faceVertices[E];let w=0,A=0;for(let C=0;C<M.length;C++){const L=t.get(M[C]);L===o?w++:L!==void 0&&A++}if(w>=M.length-2&&A===0?S+=46:w>0&&A===0?S+=24+w*7:A>=M.length-1&&w===0?S+=28:w===0&&A===0&&(S+=14),i.faceIsPentagon[E]&&Pr(E,s)){const{ownAdjacent:C}=Kc(i,E,o,n);C===0&&A===0?S+=12:C>=2&&(S-=45)}}S+=_*20+y*18,_>=2&&(S+=26),y>=2&&(S+=24),S+=(e.rng||Math.random)()*2,S>g&&(g=S,m=d)}if(m!==-1)return m;if(u!==-1)return u;for(let d=0;d<i.vertexCount;d++)if(!t.has(d))return d;return Jc(i,t,n,o,r,!0)}function L_(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:o,movesRemaining:r,players:a,scores:c,playerCount:l}=e,f=Math.floor((i.faceCount-i.fallout.size)/l)+1,h=c[o]||0,u=_o(i,t,o);let p=-1,v=-1/0,m=null;const g=new Set;for(let Q=0;Q<u.length;Q++){const le=u[Q],Se=ut(i,t,n,o,[le]);if(Se.capturedFaces.length>0){const ge=Lr(i,Se,e);ge<40&&g.add(le),ge>v&&(v=ge,p=le,m=Se)}}if(p!==-1&&m&&h+m.capturedFaces.length>=f)return p;let d=-1,_=-1,y=0,x=-1,S=0;const b=new Set;for(let Q=0;Q<a.length;Q++){const le=a[Q].id;if(le===o)continue;const Se=c[le]||0,ge=_o(i,t,le);for(let $=0;$<ge.length;$++){const ne=ge[$],ee=ut(i,t,n,le,[ne]);if(ee.capturedFaces.length!==0&&(b.add(ne),Se+ee.capturedFaces.length>=f&&(d=ne),ee.capturedFaces.length>=2||ee.stolenFaces.length>=1)){const ce=ee.capturedFaces.length*180+ee.stolenFaces.length*260;ce>y&&(y=ce,_=ne)}}const N=_o(i,t,le);for(const[$,ne]of t){if(ne!==o||ln(i,$,o,n))continue;const ee=An(i,$,le,t);if(ee<1)continue;let ce=!1;if(ee>=2){const Me=ut(i,t,n,le,[$]),ye=Se+Me.capturedFaces.length>=f;if(ye||Me.capturedFaces.length>=3||Me.stolenFaces.length>=1){ce=!0;const K=C_(i,t,n,le,[$],Me.capturedFaces.length,Me.capturedFaces);if(K!==-1){const ve=(ye?6e4:0)+Me.capturedFaces.length*200+Me.stolenFaces.length*280;ve>S&&(S=ve,x=K)}}}if(!ce){const Me=new Set(N);for(const ye of i.vertexNeighbors[$])!t.has(ye)&&An(i,ye,le,t)>=1&&Me.add(ye);for(const ye of Me){const K=ut(i,t,n,le,[$,ye]),ve=Se+K.capturedFaces.length>=f;if(ve||K.capturedFaces.length>=4){const _e=ut(i,t,n,le,[ye]).capturedFaces.length;if(!ve&&K.capturedFaces.length<_e+3)continue;const re=(ve?5e4:0)+K.capturedFaces.length*180+K.stolenFaces.length*240;b.add(ye),re>y&&(y=re,_=ye)}}}}const D=ru(i,t,n,le,e,null,110);if(D&&(D.sim.capturedFaces.length>=3||D.sim.stolenFaces.length>=1||Se+D.sim.capturedFaces.length>=f)){const ne=(Se+D.sim.capturedFaces.length>=f?4e4:0)+D.sim.capturedFaces.length*170+D.sim.stolenFaces.length*250;b.add(D.v1),b.add(D.v2);const ee=An(i,D.v1,o,t)*2+An(i,D.v1,le,t),ce=An(i,D.v2,o,t)*2+An(i,D.v2,le,t),Me=ee>=ce?D.v1:D.v2;ne>y&&(y=ne,_=Me)}}if(d!==-1)return d;if(x!==-1&&(S>=6e4||!m||v<S*.95))return x;if(p!==-1&&m&&(m.capturedFaces.length>=2||m.stolenFaces.length>=1)&&v>=120)return _!==-1&&r===1&&y>v*1.4&&!g.has(_)?_:p;if(r>=2){const Q=ru(i,t,n,o,e,g,120);if(Q&&(Q.sim.capturedFaces.length>=3||Q.sim.stolenFaces.length>=1||h+Q.sim.capturedFaces.length>=f)&&Q.score>=380&&(!m||Q.score>v*1.8)){const le=An(i,Q.v1,o,t),Se=An(i,Q.v2,o,t);return le>=Se?Q.v1:Q.v2}}const T=Zc(i,t,n,o),E=t.size/i.vertexCount;let M=0,w=0;for(const Q of n.values())Q===o&&M++;for(const Q of t.values())Q===o&&w++;const A=l<=2?E>=.85||M===0:E>=.85;if(r>=2){let Q=-1,le=0;for(const[Se,ge]of t){if(ge===o||ln(i,Se,ge,n)||An(i,Se,o,t)<2)continue;const N=ut(i,t,n,o,[Se]);if(N.capturedFaces.length===0)continue;const D=h+N.capturedFaces.length>=f,$=N.capturedFaces.length>=2||N.stolenFaces.length>=1;if(!D&&!$&&!A)continue;const ne=Lr(i,N,e)-20;ne>=100&&ne>le&&(le=ne,Q=Se)}if(Q!==-1&&(!m||le>v*1.15))return Q}if(_!==-1&&y>=340&&!g.has(_)&&(!m||v<y*.85))return _;if(p!==-1&&v>=95)return p;if(M===0&&w<5&&t.size<i.vertexCount*.4){let Q=-1,le=-1/0;for(const Se of T){if(!Se.canDirectCapture||Se.vulnOppVerts.length>0||Se.freeVerts.length===0)continue;const ge=Se.freeVerts.filter(D=>!g.has(D));if(ge.length===0)continue;let N=(Se.isPentagon?55:20)+Se.myCount*45-Se.freeVerts.length*10;for(const D of ge){const $=An(i,D,o,t);let ne=0;for(const ce of i.vertexNeighbors[D]){const Me=t.get(ce);Me!==void 0&&Me!==o&&ne++}const ee=N+$*25-ne*14+(e.rng||Math.random)()*1;ee>le&&(le=ee,Q=D)}}if(Q!==-1)return Q}const C=[];for(let Q=0;Q<i.vertexCount;Q++)!t.has(Q)&&!g.has(Q)&&C.push(Q);if(C.length===0){if(p!==-1)return p;for(let Q=0;Q<i.vertexCount;Q++)if(!t.has(Q))return Q;return Jc(i,t,n,o,r,!0)}if(C.length===1)return C[0];const L=i.vertexCount<=100?12:i.vertexCount<=220?10:8,R=C.map(Q=>{let le=0,Se=0;const ge=i.vertexNeighbors[Q];for(let $=0;$<ge.length;$++){const ne=t.get(ge[$]);ne===o?le++:ne!==void 0&&Se++}let N=le*20+Se*18+(le>=2?28:0)+(Se>=2?26:0);b.has(Q)&&(N+=32);const D=i.vertexToFaces[Q];for(let $=0;$<D.length;$++){const ne=D[$];if(i.fallout.has(ne)||n.has(ne))continue;const ee=i.faceVertices[ne];let ce=0,Me=0;for(let ye=0;ye<ee.length;ye++){const K=t.get(ee[ye]);K===o?ce++:K!==void 0&&Me++}if(ce>=ee.length-2&&Me===0?N+=44:ce>0&&Me===0?N+=22+ce*7:Me>=ee.length-1&&ce===0?N+=28:ce===0&&Me===0&&(N+=12),i.faceIsPentagon[ne]&&Pr(ne,s)){const{ownAdjacent:ye}=Kc(i,ne,o,n);ye===0&&Me===0?N+=14:ye>=2&&(N-=40)}}return N+=(e.rng||Math.random)()*2,{v:Q,prior:N}}).sort((Q,le)=>le.prior-Q.prior),I=R.slice(0,Math.min(L,R.length)),P=I.map(Q=>Q.v),U=new Int8Array(i.vertexCount).fill(-1);for(const[Q,le]of t)U[Q]=le;const z=new Int8Array(i.faceCount).fill(-1);for(const[Q,le]of n)z[Q]=le;const B=new Uint8Array(i.faceCount);for(let Q=0;Q<i.faceCount;Q++)i.faceIsPentagon[Q]&&(B[Q]=Pr(Q,s)?1:0);const F=Int16Array.from(c.length?c:new Array(l).fill(0)),G=new Uint8Array(i.faceCount),W=new Int32Array(i.faceCount),O=e.rng||Math.random,q=i.vertexCount<=100?36:i.vertexCount<=220?18:8,te=Math.min(i.vertexCount,120),ae=Math.max(3,r),X=Date.now(),Y=Math.max(20,Math.min(100,e.budgetMs||75)),ie=!e.deterministic,de=new Float64Array(P.length),Ae=new Int32Array(P.length);for(let Q=0;Q<q&&!(ie&&Q>=6&&Date.now()-X>Y);Q++)for(let le=0;le<P.length;le++){const Se=P[le],ge=U.slice(),N=z.slice(),D=B.slice(),$=F.slice(),ne=za(i,ge,N,D,$,o,Se,f,G,W,O);if(ne.won){de[le]+=140,Ae[le]++;continue}const ee=[];for(let _e=0;_e<i.vertexCount;_e++)ge[_e]===-1&&ee.push(_e);for(let _e=ee.length-1;_e>0;_e--){const re=Math.floor(O()*(_e+1)),Le=ee[_e];ee[_e]=ee[re],ee[re]=Le}let ce=o,Me=Math.max(0,r-1+ne.bonus),ye=0,K=-1;for(let _e=0;_e<te&&ye<ee.length;_e++){for(Me<=0&&(ce=(ce+1)%l,Me=ae);ye<ee.length&&ge[ee[ye]]!==-1;)ye++;if(ye>=ee.length)break;const re=ee[ye++],Le=za(i,ge,N,D,$,ce,re,f,G,W,O);if(Me=Math.max(0,Me-1+Le.bonus),Le.won){K=ce;break}}if(K===-1)for(let _e=0;_e<16;_e++){let re=!1;for(let Le=0;Le<l&&!re;Le++){const Ue=(ce+Le)%l;for(let we=0;we<i.faceCount;we++){if(N[we]!==-1)continue;const Pe=i.faceVertices[we];let be=0,Re=-1;for(let Oe=0;Oe<Pe.length;Oe++)ge[Pe[Oe]]===Ue?be++:Re=Pe[Oe];if(be===Pe.length-1&&Re!==-1){const Oe=ge[Re];if(Oe!==-1){let Ne=!1;const j=i.vertexToFaces[Re];for(let V=0;V<j.length;V++)if(N[j[V]]===Oe){Ne=!0;break}if(Ne)continue}za(i,ge,N,D,$,Ue,Re,f,G,W,O).won&&(K=Ue),ce=(Ue+1)%l,re=!0;break}}}if(!re||K!==-1)break}let ve=0;if(K===o)ve=100;else if(K!==-1)ve=-100;else{const _e=$[o];let re=0;for(let Ue=0;Ue<l;Ue++)Ue!==o&&$[Ue]>re&&(re=$[Ue]);const Le=_e-re;ve=Le*5+(Le>0?45:Le<0?-45:0)}de[le]+=ve,Ae[le]++}const Z=.08;let Ce=0,me=-1/0;for(let Q=0;Q<P.length;Q++){const Se=(Ae[Q]>0?de[Q]/Ae[Q]:-1/0)+I[Q].prior*Z;Se>me&&(me=Se,Ce=Q)}return P[Ce]}function I_({connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n=null,playerId:s,difficulty:o="medium",movesRemaining:r=1,players:a=[],scores:c=[],rng:l=null,budgetMs:f=75}){const h=ft(i);if(!h)return-1;const u={vertexOwners:e,faceOwners:t,mysteryBoxData:n,playerId:s,movesRemaining:Math.max(1,r),players:a,scores:c,playerCount:a.length||c.length||2,rng:typeof l=="function"?l:Math.random,deterministic:typeof l=="function",budgetMs:f};return o==="easy"?R_(h,u):o==="medium"?P_(h,u):L_(h,u)}const Va=new WeakMap;function wh(i){if(!i||!i.faces||!i.vertices)return{faceLabels:[],vertexLabels:[]};if(Va.has(i))return Va.get(i);let e=0,t=0;const n=i.faces.map(a=>a.type==="pentagon"||a.indices.length===5?(e++,`P${String(e).padStart(2,"0")}`):(t++,`H${String(t).padStart(2,"0")}`)),s=String(i.vertices.length).length,o=i.vertices.map((a,c)=>`V${String(c).padStart(s,"0")}`),r={faceLabels:n,vertexLabels:o};return Va.set(i,r),r}function os(i,e){if(e==null||e<0)return"";const{faceLabels:t}=wh(i);return t[e]||`T${e}`}function Eh(i,e){if(e==null||e<0)return"";const{vertexLabels:t}=wh(i);return t[e]||`V${e}`}function Ir(i,e,t,n){const s=ft(i);return s?ln(s,e,t,n):!1}function Th(i,e,t,n,s){const o=ft(i);return o?ut(o,e,t,n,[],s):{capturedFaces:[],capturedComponents:[],stolenFaces:[],stolenPucks:0,pentagonsCaptured:[]}}function Ah(i,e,t=1){const n=Math.max(0,e-i),s=Math.min(n,t),o=Math.max(0,t-s);return{newMaxMoves:e-s,appliedNow:s,carryover:o}}function Ch(i,e=0){const t=Math.min(Math.max(0,e),Math.max(0,i-1));return{maxMoves:Math.max(1,i-t),appliedPenalty:t,remainingPenalty:Math.max(0,e-t)}}function di(i,e,t,n=ft(i).fallout){return i.faces.every((s,o)=>t.has(o)||n.has(o)||s.indices.every(r=>e.has(r)))}function Fo(i,e,t,n,s){const o=ft(i),{emptyVertices:r,stealableVertices:a}=jr(i,e,t,n),c=l=>ut(o,e,t,n,l,s).capturedFaces.length>0;for(const l of[...r,...a])if(c([l]))return l;if(r.length>1&&c(r)){let l=r;for(const f of r){const h=l.filter(u=>u!==f);h.length&&c(h)&&(l=h)}return l[0]}return-1}function jr(i,e,t,n){const s=ft(i);if(!s)return{emptyVertices:[],stealableVertices:[],hasAnyMove:!1};const o=[],r=[];for(let a=0;a<s.vertexCount;a++)if(!e.has(a))o.push(a);else{const c=e.get(a);c!==n&&!ln(s,a,c,t)&&r.push(a)}return{emptyVertices:o,stealableVertices:r,hasAnyMove:o.length>0||r.length>0}}function Rh(i,e,t,n,s,o=0,r=!1,a=(c=>(c=ft(i))==null?void 0:c.fallout)()){const l=ft(i);if(!l)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};const f=l.faceCount-((a==null?void 0:a.size)??0),h=Math.floor(f/s)+1,u=t.size===f,p=o>=s;let v=!1,m=null;if(n.some(_=>_>=h)?(v=!0,m="majority"):u?(v=!0,m="all_faces"):p?(v=!0,m="no_moves"):!r&&di(i,e,t,a)&&n.every((_,y)=>Fo(i,e,t,y,a)===-1)&&(v=!0,m="board_full"),!v)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};let g=-1,d=[];return n.forEach((_,y)=>{_>g?(g=_,d=[y]):_===g&&d.push(y)}),d.length===1?{isGameOver:!0,winnerId:d[0],tiePlayers:[],reason:m}:{isGameOver:!0,winnerId:-1,tiePlayers:d,reason:m}}function D_(i,e,t,n){const s=ft(i);if(!s||e<0||e>=s.faceCount)return{removedVertices:[],unclaimedFaces:[],scoreDeltas:new Map};const o=s.faceVertices[e],r=[],a=new Set([e]);for(let f=0;f<o.length;f++){const h=o[f];t.has(h)&&r.push(h);const u=s.vertexToFaces[h];for(let p=0;p<u.length;p++)a.add(u[p])}const c=[],l=new Map;for(const f of a)if(n.has(f)){const h=n.get(f);c.push({faceIdx:f,prevOwner:h}),l.set(h,(l.get(h)||0)-1)}return{removedVertices:r,unclaimedFaces:c,scoreDeltas:l}}function Qc({connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n,players:s,scores:o,rng:r=Math.random,log:a=()=>{}}){const c={connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n,players:s,scores:o,rng:r,log:a,silos:new Set,fallout:new Set,sightings:[],turn:1,lastCaptureTurn:1,submarines:[]};for(const l of s)l.torpedoes=0;return N_(c),c}function Bo(i,e){var t;return i.connectivity.faces[e].type==="hexagon"&&!i.faceOwners.has(e)&&!i.fallout.has(e)&&!((t=i.mysteryBoxData)!=null&&t.has(e)&&i.mysteryBoxData.get(e)!==!1)}function Ph(i){return 3+Math.floor(i.rng()*3)}function N_(i){const e=new Set(i.submarines.map(n=>n.face)),t=i.connectivity.faces.map((n,s)=>s).filter(n=>Bo(i,n)&&!e.has(n));for(;t.length&&i.submarines.length<i.players.length;){const[n]=t.splice(Math.floor(i.rng()*t.length),1);i.submarines.push({face:n,next:i.turn+Ph(i)})}}function Lh(i){i.turn++;const e=ft(i.connectivity),t=new Set(i.submarines.map(n=>n.face));for(const n of i.submarines){const s=e.faceNeighbors[n.face].map(o=>o.neighbor).filter(o=>Bo(i,o)&&!t.has(o));s.length&&(t.delete(n.face),n.face=s[Math.floor(i.rng()*s.length)],t.add(n.face)),n.next===i.turn&&(n.next+=Ph(i),i.sightings.push({face:n.face,turn:i.turn}),i.log(null,"PERISCOPE",n.face,{coord:os(i.connectivity,n.face)}))}}function Dr(i){return new Set(i.sightings.filter(e=>e.turn===i.turn&&Bo(i,e.face)).map(e=>e.face))}function Ih(i,e){const t=i.submarines.findIndex(n=>n.face===e);return t<0?!1:(i.submarines.splice(t,1),!0)}function _c(i,e,t,n,s,o,r){const a=i.players.map(()=>0);for(const c of s)a[i.vertexOwners.get(c)]++,i.vertexOwners.delete(c);for(const{faceIdx:c,prevOwner:l}of o)i.faceOwners.delete(c),i.silos.delete(c),i.scores[l]--;return i.log(e,t,n,{...r,removedVertices:s,losses:a,unclaimedFaces:o,scores:[...i.scores],destroyedPucks:s.length,destroyedTiles:o.length}),{removedVertices:s,unclaimedFaces:o,losses:a}}function Dh(i,e,t){const n=i.players[e],s=i.faceOwners.get(t);if(s===e||i.fallout.has(t))return null;s!==void 0&&i.scores[s]--,i.scores[e]++,i.faceOwners.set(t,e),i.lastCaptureTurn=i.turn;const o=i.connectivity.faces[t];for(const h of o.indices)i.vertexOwners.set(h,e);const r=os(i.connectivity,t);i.log(n,"CAPTURE_LAND",null,{tileId:t,coord:r,vertexCount:o.indices.length,type:o.type}),i.silos.has(t)&&i.log(n,"SILO_CAPTURED",t,{coord:r,previous:s});const a=Ih(i,t);a&&(n.torpedoes++,i.log(n,"SUBMARINE_CAPTURED",t,{coord:r,message:"+1 TORPEDO"}));const c=i.mysteryBoxData.get(t);if(c===void 0||c===!1)return{caught:a};i.mysteryBoxData.set(t,!1);const l=Xr({rng:i.rng});let f;if(l.type==="TORPEDO"&&n.torpedoes++,l.type==="NUKE"&&i.silos.add(t),l.type==="BOMB"){const h=D_(i.connectivity,t,i.vertexOwners,i.faceOwners);f=_c(i,n,"BOMB_TRIGGERED",t,h.removedVertices,h.unclaimedFaces,{coord:r})}return{caught:a,instanceId:c,reward:l,damage:f}}function rs(i){return Math.floor((i.connectivity.faces.length-i.fallout.size)/i.players.length)+1}function Qi(i,e=0){return Rh(i.connectivity,i.vertexOwners,i.faceOwners,i.scores,i.players.length,e,i.players.some(t=>Nh(i,t.id)),i.fallout)}function U_(i,e,t){const{vertices:n}=i.connectivity;let s=null,o=1/0;for(const r of i.faceOwners.keys())for(const a of e.faceNeighbors[r]){if(!Bo(i,a.neighbor))continue;const c=n[a.v1],l=n[a.v2],f=((c.x+l.x)/2-t.x)**2+((c.y+l.y)/2-t.y)**2+((c.z+l.z)/2-t.z)**2;f<o&&(s=a,o=f)}return s}function pi(i,e){const t=new Map,n=i.players[e],s=i.connectivity.vertices[n==null?void 0:n.lastPuckIndex];if(!(n!=null&&n.torpedoes)||!s||!i.vertexOwners.size)return t;const o=ft(i.connectivity),r=U_(i,o,s);if(!r)return t;const a=new Set,c=[];function l({neighbor:f,v1:h,v2:u},p){a.has(f)||!Bo(i,f)||(a.add(f),c.push({face:f,v1:h,v2:u,previous:p}))}l(r,null);for(const f of c)for(const h of o.faceNeighbors[f.face])if(i.faceOwners.has(h.neighbor))for(const u of[h.v1,h.v2])i.vertexOwners.has(u)&&!t.has(u)&&t.set(u,f);else l(h,f);return t}function qr(i,e,t){if(!e.has(t))return[];const n=ft(i.connectivity).vertexNeighbors[t];return[t,...n.filter(s=>e.has(s))]}function Nh(i,e){return pi(i,e).size>0||[...i.silos].some(t=>i.faceOwners.get(t)===e)}function el(i,e,t){var n;return Number.isInteger(t==null?void 0:t.target)?t.type==="torpedo"?pi(i,e).has(t.target):t.type==="nuke"&&((n=i.silos)==null?void 0:n.has(t.source))&&i.faceOwners.get(t.source)===e&&t.target>=0&&t.target<i.connectivity.faces.length:!1}function Uh(i,e,t){if(!t)return null;const{source:n,target:s}=t,o=i.players[e];if(t.type==="torpedo"){const p=pi(i,e),v=qr(i,p,s);if(!v.length)return null;const m=[];for(let g=p.get(s);g;g=g.previous)m.push(g.face);return o.torpedoes--,_c(i,o,"TORPEDO_STRIKE",s,v,[],{coord:Eh(i.connectivity,s),victimId:i.vertexOwners.get(s),water:m.reverse()})}if(!el(i,e,t))return null;const r=ft(i.connectivity);i.silos.delete(n);const a=i.faceOwners.get(s),c=r.faceVertices[s].filter(p=>i.vertexOwners.has(p)),l=a===void 0?[]:[{faceIdx:s,prevOwner:a}];i.fallout.add(s);const f=i.mysteryBoxData.get(s);f!==void 0&&i.mysteryBoxData.set(s,!1);const h=Ih(i,s);return{..._c(i,o,"NUKE_STRIKE",s,c,l,{source:n,sunk:h,winThreshold:rs(i),coord:os(i.connectivity,s)}),instanceId:f}}function Zn(i){const{connectivity:e,silos:t,playerId:n,faceOwners:s,vertexOwners:o,players:r,scores:a,sightings:c,turn:l}=i;if(!t)return null;const f=ft(e),h=[...t].find(x=>s.get(x)===n),u=di(e,o,s,i.fallout),p=x=>o.has(x)?o.get(x)===n?-1.6:1:0;let v=null,m=u?0:2.5;if(h!==void 0){const x=Math.floor((f.faceCount-i.fallout.size-1)/r.length)+1;for(let S=0;S<f.faceCount;S++){const b=s.get(S);if(b===n||i.fallout.has(S)||a.some((M,w)=>w!==n&&M-+(w===b)>=x))continue;const T=b===void 0?0:3+a[b]/f.faceCount+(t.has(S)?5:0),E=f.faceVertices[S].reduce((M,w)=>M+p(w),T);if(a[n]>=x)return{type:"nuke",source:h,target:S};E>m&&(m=E,v={type:"nuke",source:h,target:S})}}const g=pi(i,n);for(const x of g.keys()){if(o.get(x)===n)continue;const S=qr(i,g,x).reduce((b,T)=>b+p(T),0);S>m&&(m=S,v={type:"torpedo",target:x})}if(v)return v;if(u){const x=Fo(e,o,s,n,i.fallout);return o.has(x)&&i.movesRemaining<2?-1:x}const d=new Set;for(const{face:x,turn:S}of c)if(l===S&&d.add(x),l===S+1)for(const{neighbor:b}of f.faceNeighbors[x])!f.faceIsPentagon[b]&&!i.fallout.has(b)&&d.add(b);for(const x of d){if(s.has(x)||i.fallout.has(x))continue;const S=f.faceVertices[x].filter(b=>o.get(b)!==n);if(S.length&&S.length<=i.movesRemaining&&S.every(b=>!o.has(b)))return S[0]}if([...t].some(x=>s.get(x)!==n))for(let x=0;x<f.vertexCount;x++){if(o.has(x)||f.vertexNeighbors[x].filter(b=>o.get(b)===n).length<2)continue;if(ut(f,o,s,n,[x]).stolenFaces.some(b=>t.has(b)))return x}const _=o.size>f.vertexCount*.6,y=Math.max(8,r.length*2)*(_?1:2);if(f.vertexCount-o.size<=4||i.turnsSinceCapture>=y){let x=-1,S=-1,b=-1;for(let T=0;T<f.vertexCount;T++){const E=o.get(T);if(E!==void 0&&(E===n||i.movesRemaining<2||ln(f,T,E,s)))continue;const M=f.vertexNeighbors[T].filter(w=>o.get(w)===n).length;if(E===void 0&&M>=S&&(S=M,x=T),!(M<2)&&ut(f,o,s,n,[T]).capturedFaces.length){if(E===void 0)return T;b=T}}return b>=0?b:x}return null}const ko=100,eo="astra-6-3-high",Oh=Object.freeze([{id:"easy",name:"AI - Easy",shortName:"EASY",kind:"builtin",defaultInTournament:!1},{id:"medium",name:"AI - Medium",shortName:"MED",kind:"builtin",defaultInTournament:!1},{id:"hard",name:"Hard (Baseline)",shortName:"HARD",kind:"builtin",defaultInTournament:!0}]),$r=Object.freeze([{id:eo,name:"Astra 6.3",shortName:"A6.3",modulePath:"./bots/astra-6-3-high.js",kind:"model"},{id:"sol-6-2-high",name:"Sol 6.2",shortName:"SOL",modulePath:"./bots/sol-6-2-high.js",kind:"model"},{id:"astra-6-2-high",name:"Astra 6.2",shortName:"AST",modulePath:"./bots/astra-6-2-high.js",kind:"model"},{id:"neon-4-high",name:"Neon 4",shortName:"NEO",modulePath:"./bots/neon-4-high.js",kind:"model"},{id:"neon-old",name:"Neon Old",shortName:"NOLD",modulePath:"./bots/neon-old.js",kind:"model"},{id:"fable-5-2-high",name:"Fable 5.2",shortName:"FAB",modulePath:"./bots/fable-5-2-high.js",kind:"model"},{id:"terra-6-1-high",name:"Terra 6.1",shortName:"TER",modulePath:"./bots/terra-6-1-high.js",kind:"model"},{id:"luna-6-high",name:"Luna 6",shortName:"LUNA",modulePath:"./bots/luna-6-high.js",kind:"model"},{id:"mythos-5-2-high",name:"Mythos 5.2",shortName:"MYTH",modulePath:"./bots/mythos-5-2-high.js",kind:"model"},{id:"sonnet-5-5-high",name:"Sonnet 5.5",shortName:"SONN",modulePath:"./bots/sonnet-5-5-high.js",kind:"model"}]),O_=new Map($r.map(i=>[i.id,i])),Ii=new Map;let xr=!1;function F_(){for(const i of Oh)Ii.set(i.id,Object.freeze({...i,chooseMove:e=>Zn(e)??I_(e)}))}F_();function B_(i,e,t={}){var o;if(xr||!i||((o=Ii.get(i))==null?void 0:o.kind)==="builtin"||!e||typeof e.chooseMove!="function")return!1;const n=O_.get(i),s={id:i,name:t.name||(n==null?void 0:n.name)||i,shortName:t.shortName||(n==null?void 0:n.shortName)||i.slice(0,4).toUpperCase(),kind:"model",modulePath:t.modulePath||(n==null?void 0:n.modulePath)||null,defaultInTournament:t.defaultInTournament??!0,chooseMove:e.chooseMove};return Ii.set(i,Object.freeze(s)),!0}function k_(i={}){let e=0;for(const t of $r){const n=i[t.modulePath];n&&typeof n.chooseMove=="function"&&B_(t.id,n)&&e++}return e}function ms(i){return i&&(Ii.get(String(i).toLowerCase())||Ii.get(i))||null}function z_(i){return!!ms(i)}function tl(){const i=[],e=new Set;for(const t of $r){const n=Ii.get(t.id);n&&(i.push(n),e.add(t.id))}for(const[t,n]of Ii)n.kind!=="builtin"&&!e.has(t)&&i.push(n);return i}function xo(){return[...Oh.map(e=>Ii.get(e.id)).filter(Boolean),...tl()]}function ai(i){const e=ms(i);return e?e.name:String(i||"AI")}function V_(i,e,t,n,s,o){if(!i||!i.vertices)return!1;if(s===-1)return di(i,e,t,o);if(!Number.isInteger(s)||s<0||s>=i.vertices.length)return!1;if(!e.has(s))return!0;const r=e.get(s);return r===n?!1:!Ir(i,s,r,t)}const Ga=new WeakMap;function G_(i,e,t=new Set){var o;Ga.has(i)||Ga.set(i,new Map);const n=Ga.get(i),s=[...t].join(",");if(((o=n.get(e))==null?void 0:o.key)!==s){const r=u=>{if(u&&typeof u=="object"){for(const p of Object.values(u))r(p);Object.freeze(u)}return u},{faces:a,vertices:c,edgeToFaces:l,edgeList:f}=i,h=structuredClone({faces:a,vertices:c,edgeToFaces:l,edgeList:f,fallout:[...t]});n.set(e,{key:s,data:r(h)})}return n.get(e).data}function H_(i,e){const{world:t,connectivity:n,playerId:s,movesRemaining:o=1,budgetMs:r=ko}=e;return{connectivity:G_(n,i,t==null?void 0:t.fallout),vertexOwners:new Map(e.vertexOwners),faceOwners:new Map(e.faceOwners),mysteryBoxData:e.mysteryBoxData?new Map(e.mysteryBoxData):null,silos:new Set(t==null?void 0:t.silos),fallout:new Set(t==null?void 0:t.fallout),turn:(t==null?void 0:t.turn)??1,turnsSinceCapture:t?t.turn-t.lastCaptureTurn:0,sightings:structuredClone((t==null?void 0:t.sightings)??[]),playerId:s,movesRemaining:o,budgetMs:r,difficulty:i,players:(e.players??[]).map(({id:a,name:c,type:l,difficulty:f,lastPuckIndex:h=null,torpedoes:u=0,nextTurnPenalty:p=0})=>({id:a,name:c,type:l,difficulty:f,lastPuckIndex:h,torpedoes:u,nextTurnPenalty:p})),scores:[...e.scores??[]],rng:e.rng??Math.random}}function Fh(i,e){var l;if(xr)throw new Error("Nested strategy decisions are not allowed");const t=ms(i);if(!t)return{move:-1,rawMove:-1,isLegal:!1,error:`Strategy "${i}" is not installed`,durationMs:0};const n=H_(t.id,e),s=typeof performance<"u"?performance.now():Date.now();let o=-1,r=null;try{xr=!0;const f=t.chooseMove(n);o=f&&typeof f=="object"?{type:f.type,source:f.source,target:f.target}:f}catch(f){r=f instanceof Error?f.message:String(f),o=-1}finally{xr=!1}const a=(typeof performance<"u"?performance.now():Date.now())-s;return!r&&(typeof o=="object"?!!e.world&&el(e.world,e.playerId,o):V_(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId,o,(l=e.world)==null?void 0:l.fallout))?{move:o,rawMove:o,isLegal:!0,error:null,durationMs:a}:{move:-1,rawMove:o,isLegal:!1,error:r||`Illegal move returned: ${String(o)}`,durationMs:a}}function W_(i,e){const t=z_(i)?i:"medium",n=Fh(t,e);if(n.isLegal)return n.move;const s=jr(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId);return s.emptyVertices.length>0?s.emptyVertices[0]:s.stealableVertices.length>0?s.stealableVertices[0]:-1}const xc="land_players=",Bh=12;function X_(){var i;try{const e=document.cookie.split(/;\s*/).find(s=>s.startsWith(xc));if(!e)return null;const t=JSON.parse(decodeURIComponent(e.slice(xc.length)));if(!Array.isArray(t)||t.length<2||t.length>8)return null;const n=[];for(const s of t){if(!s||typeof s.color!="string"||!/^#[0-9a-f]{6}$/i.test(s.color))return null;const{type:o,color:r,name:a,difficulty:c}=s;if(o==="human")n.push({type:o,color:r,name:typeof a=="string"?a.slice(0,Bh):"",difficulty:null});else if(o==="ai")n.push({type:o,color:r,difficulty:((i=ms(c))==null?void 0:i.id)??eo});else return null}return n}catch{return null}}function j_(i){const e=i.map(({type:t,color:n,name:s,difficulty:o})=>t==="human"?{type:t,color:n,name:s??""}:{type:t,color:n,difficulty:o});try{const t=encodeURIComponent(JSON.stringify(e)),n=location.protocol==="https:"?"; Secure":"";document.cookie=xc+t+"; Path=/land/; Max-Age=31536000; SameSite=Lax"+n}catch{}}const q_={human:["    ####    ","   #hhhh#   ","  #hhhhhh#  ","  #hhssss#  ","  #ss#s#s#  ","  #ssssss#  ","   #swws#   ","    #ss#    ","  ##w##w##  "," #wwwbbwww# "," #wwbbbbww# "," ########## "],ai:["     yy     ","     ##     ","  ########  "," #wwwwwwww# "," #w######w# ","b#w#cc#ccw#b","b#w######w#b"," #wwwbbwww# ","  ########  ","   #wwww#   ","  #wwyyww#  ","  ########  "],cyclops:["  y      y  ","  #      #  ","  ########  "," #yyyyyyyy# "," #yy####yy# ","##y#cwwc#y##","##y#cccc#y##"," #yy####yy# ","  ########  ","    #bb#    ","  ##yyyy##  ","  ########  "],cat:[" #        # "," ##      ## "," #c######c# "," #cccccccc# "," #c######c# "," #c#y##y#c# "," #c#y##y#c# "," #cc####cc# ","  ##cwwc##  ","    ####    ","   #cbbc#   ","   ######   "],visor:["     ##     ","    #cc#    ","   ######   ","  #wwwwww#  "," #w######w# ","b##cccccc##b","b##bbbbbb##b"," #w######w# ","  #ww##ww#  ","   ######   ","  #bbwwbb#  ","  ########  "],rover:["        yy  ","        ##  ","  ########  "," #pppppppp# ","##p##pp##p##","cp#ww##ww#pc","cp#cc##cc#pc","##p##pp##p##"," #ppp##ppp# ","  ########  ","   #pyyp#   ","   ######   "]};function $_(i){const e={"#":"#101936",h:"#633828",s:"#ffc992",w:"#fff",b:"#5785dc",c:"#69efff",y:"#ffd437",p:"#e19bff"},t={};return q_[i].forEach((n,s)=>[...n].forEach((o,r)=>{e[o]&&(t[o]=(t[o]??"")+"M"+r+" "+s+"h1v1h-1z")})),'<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">'+Object.entries(t).map(([n,s])=>'<path fill="'+e[n]+'" d="'+s+'"/>').join("")+"</svg>"}const au=["ai","cyclops","cat","visor","rover"];function Y_(i,e=Math.random){var o;const t=tl(),n=t.filter(r=>!i.some(a=>a.type==="ai"&&a.difficulty===r.id)),s=n.length?n:t;return((o=s[Math.floor(e()*s.length)])==null?void 0:o.id)??"hard"}function K_(i,e,t,n,s){const o=document.createElement("div");o.className="player-tile",o.style.setProperty("--player-color",i.color);const r=i.type==="ai",a="P"+(e+1),c=document.createElement("button");if(c.className="player-edit",c.setAttribute("aria-label","Edit "+a+(r?" AI":" Human")),c.innerHTML=$_(r?au[s%au.length]:"human")+'<span class="seat">'+a+'<span class="type">'+(r?"AI":"Human")+"</span></span>",c.onclick=()=>t(e),o.appendChild(c),r){const l=document.createElement("span");l.className="level",c.title=ai(i.difficulty),l.textContent=c.title.replace(/^AI - /,"").replace(" (Baseline)",""),c.setAttribute("aria-label","Edit "+a+" AI, "+c.title),c.appendChild(l)}else{const l=document.createElement("input");l.className="player-name",l.placeholder="Your name",l.setAttribute("aria-label",a+" name"),l.maxLength=Bh,l.autocomplete="off",l.spellcheck=!1,l.value=i.name??"",l.oninput=()=>{i.name=l.value},l.onkeydown=f=>{f.key==="Enter"&&!f.isComposing&&l.blur()},o.appendChild(l)}if(n){const l=document.createElement("button");l.className="player-remove",l.setAttribute("aria-label","Remove "+a),l.textContent="×",l.onclick=()=>n(e),o.appendChild(l)}return o}function Z_(i){var s,o;const e=i.querySelector(".setup-container"),t=()=>{const r=i.getBoundingClientRect(),a=e.getBoundingClientRect();if(!a.width)return;const c=(a.left+a.right-r.left-r.right)/2;i.style.setProperty("--panel-shift",c+"px"),i.style.setProperty("--panel-width",a.width+"px")},n=new ResizeObserver(t);n.observe(i.parentElement),n.observe(e),(s=window.visualViewport)==null||s.addEventListener("resize",t),(o=screen.orientation)==null||o.addEventListener("change",()=>requestAnimationFrame(t)),t()}function J_(){const i=document.createElement("canvas");i.width=i.height=640;const e=i.getContext("2d"),t=Li("starry-night");for(let n=0;n<255;n++){const s=Math.floor(t()*i.width),o=Math.floor(t()*i.height);e.fillStyle=["#9bcaff","#fff","#a2aafa","#ffe2af"][n%4],e.globalAlpha=.28+t()*.72;const r=t()<.84?1:2;e.fillRect(s,o,r,r),n%43===0&&(e.fillRect(s-2,o,6,2),e.fillRect(s,o-3,2,8))}return"url("+i.toDataURL()+")"}function Q_(i,e,t,n){let s=t,o=-.23,r=0,a=-10,c=null,l=0;return i.addEventListener("pointerdown",f=>{if(f.button!==0||!f.isPrimary)return;const h=e.getBoundingClientRect(),u=h.width/2;Math.hypot(f.clientX-h.left-u,f.clientY-h.top-u)>u||(i.setPointerCapture(f.pointerId),c={id:f.pointerId,radius:u,x:f.clientX,y:f.clientY,time:f.timeStamp},l=0)}),i.addEventListener("pointermove",f=>{if(f.pointerId!==(c==null?void 0:c.id))return;const h=(f.clientX-c.x)/c.radius*1.45;s+=h,o+=(f.clientY-c.y)/c.radius*1.45,l=Math.min(4,Math.max(-4,h*1e3/Math.max(12,f.timeStamp-c.time))),c.x=f.clientX,c.y=f.clientY,c.time=f.timeStamp}),i.addEventListener("lostpointercapture",f=>{f.pointerId===(c==null?void 0:c.id)&&((n||f.timeStamp-c.time>90)&&(l=0),a=performance.now()/1e3,c=null)}),(f,h)=>{const u=Math.max(0,Math.min(.08,h-r));if(r=h,!c&&!n){const p=h-a>2.5?.058:0;l+=(p-l)*(1-Math.exp(-4*u)),s+=l*u}f.set(o,s,-.06,"XYZ")}}const ex="Large",cu=[{color:16725318,faces:[3,4,5,6,7,8,9,10,11,13,63,64,48,50,67,76,78,79]},{color:4386663,faces:[21,23,51,52,53,54,55,56,57,58,59,60,148,108,111,106,137,136,134]},{color:16761370,faces:[19,15,16,20,26,27,17,30,29,28,31,33,34,92,93,95,96,66]},{color:12476927,faces:[35,36,37,38,39,40,41,42,43,44,81,82,85,83,86,155,112,109,116,117,120,115,119]}];function tx(i,e){const t=cu.map(({color:s},o)=>({id:o,color:new Ge(s)})),n=Qc({connectivity:i,mysteryBoxData:e,players:t,scores:t.map(()=>0),faceOwners:new Map,vertexOwners:new Map,rng:Li("land-demo")});for(const[s,{faces:o}]of cu.entries())for(const r of o){n.faceOwners.set(r,s),n.scores[s]++;for(const a of i.faces[r].indices)n.vertexOwners.set(a,s);e.has(r)&&(e.set(r,!1),n.silos.add(r))}for(const s of[149,97]){n.fallout.add(s);for(const o of i.faces[s].indices)n.vertexOwners.delete(o)}return n.submarines=[61,45,84].map(s=>({face:s,next:5})),n.sightings=n.submarines.map(({face:s})=>({face:s,turn:n.turn})),t[0].torpedoes=1,n}const ho=1e5,fo=[86,64,46,32,20,10,4,1.8,.8,.3,.1,0,0,0,0],qi=Float64Array.from({length:80},(i,e)=>.86**e);function wi(i,e){return{size:e,get:t=>i[t]<0?void 0:i[t],has:t=>i[t]>=0}}function nx(i,e,t){var a;const n=new Int8Array(e.vertexCount).fill(-1),s=new Int8Array(e.faceCount).fill(-1),o=new Uint8Array(e.vertexCount),r=new Int16Array(t);for(const[c,l]of i.vertexOwners)n[c]=l;for(const[c,l]of i.faceOwners){s[c]=l,r[l]++;for(const f of e.faceVertices[c])n[f]===l&&(o[f]=1)}return((a=i.scores)==null?void 0:a.length)===t&&r.set(i.scores),{vertices:n,faces:s,locked:o,scores:r,filled:i.vertexOwners.size,claimed:i.faceOwners.size,reward:0,hash:0,first:-1,value:0,terminal:!1}}function ix(i,e,t){const n=i.graph,s=Int32Array.from(n.faceVertices,(_,y)=>y);function o(_){for(;s[_]!==_;)s[_]=s[s[_]],_=s[_];return _}for(let _=0;_<n.vertexCount;_++){if(!e.locked[_]||e.vertices[_]===t)continue;const y=n.vertexToFaces[_];for(let x=1;x<y.length;x++)s[o(y[x])]=o(y[0])}const r=new Map;for(let _=0;_<n.faceCount;_++){const y=o(_);r.has(y)||r.set(y,[]),r.get(y).push(_)}const a=[],c=new Set,l=new Uint8Array(n.faceCount);function f(_){if(_.length<2||_.length>=n.faceCount/2)return;let y=0;for(const x of _)l[x]=1,e.faces[x]!==t&&!n.fallout.has(x)&&y++;if(y>=2||y&&_.some(x=>e.faces[x]>=0&&e.faces[x]!==t)){const x=new Set;let S=0;for(const b of _){for(const T of n.faceNeighbors[b])if(!l[T.neighbor])for(const E of[T.v1,T.v2])x.has(E)||(x.add(E),e.vertices[E]!==t&&(S+=e.vertices[E]<0?1:2));if(S>8)break}if(S>0&&S<=8){const b=[..._].sort((T,E)=>T-E).join(",");c.has(b)||(c.add(b),a.push({player:t,region:_,rim:[...x],rank:y*qi[S]}))}}for(const x of _)l[x]=0}for(const[_,y]of r){if(f(y),y.length>=n.faceCount/2)continue;const x=new Set;for(const S of y)for(const b of n.faceNeighbors[S]){const T=o(b.neighbor);T!==_&&x.add(T)}for(const S of x)S>_&&f(y.concat(r.get(S)));if(y.length===1){const S=n.faceNeighbors[y[0]];for(let b=0;b<S.length;b++){const T=o(S[b].neighbor),E=o(S[(b+1)%S.length].neighbor);T!==E&&_<T&&_<E&&f(y.concat(r.get(T),r.get(E)))}x.size===S.length&&f(y.concat(...[...x].map(b=>r.get(b))))}}const h=new Uint8Array(n.vertexCount);for(let _=0;_<h.length;_++)for(const y of n.vertexNeighbors[_])e.vertices[y]===t&&h[_]++;const u=[],p=new Uint8Array(n.vertexCount),v=wi(e.vertices,e.filled),m=wi(e.faces,e.claimed);let g=Math.min(160,Math.floor(14e3/n.faceCount)+12);function d(_,y){if(g<=0||e.vertices[_]===t||e.locked[_]||p[_]||(y+=e.vertices[_]<0?1:2,y>5))return;if(u.push(_),p[_]=1,u.length===1?h[_]>=2:h[_]&&_>u[0]){g--;const S=ut(n,v,m,t,u);for(const b of S.capturedComponents)f(b)}if(y<5&&(u.length===1||!h[_]))for(const S of n.vertexNeighbors[_])d(S,y);u.pop(),p[_]=0}for(let _=0;_<h.length&&g>0;_++)h[_]&&d(_,0);return a.sort((_,y)=>y.rank-_.rank),a.slice(0,14)}function sx(i,e,t){const n=i.faceCount,s=n+1,o=s+1,r=new Int32Array(o).fill(-1),a=[],c=[],l=[],f=[],h=[];function u(x,S,b,T){const E=a.length;return a.push(S,x),c.push(r[x],r[S]),l.push(b,T),r[x]=E,r[S]=E+1,E}const p=e.vertices.map((x,S)=>x===t?e.locked[S]?0:1:x<0?10:32);for(let x=0;x<i.faceCount;x++){for(const{neighbor:b,v1:T,v2:E}of i.faceNeighbors[x]){if(b<=x)continue;const w=[T,E].some(A=>e.locked[A]&&e.vertices[A]!==t)?8192:p[T]+p[E]+1;u(x,b,w,w)}const S=i.fallout.has(x)||e.faces[x]===t?0:e.faces[x]<0?5:14;h.push(u(n,x,S,0)),f.push(u(x,s,0,0))}const v=Int32Array.from(l),m=new Int32Array(l.length),g=new Int32Array(o),d=new Int32Array(o),_=new Int32Array(o);function y(x,S){if(x===s)return S;for(;d[x]!==-1;){const b=d[x],T=a[b];if(m[b]&&g[T]===g[x]+1){const E=y(T,Math.min(S,m[b]));if(E)return m[b]-=E,m[b^1]+=E,E}d[x]=c[b]}return 0}return function(S,b,T){m.set(v);for(let M=0;M<b;M++)m[h[S[M]]]=8192;for(let M=T;M<S.length;M++)m[f[S[M]]]=8192;let E=0;for(;E<8192;){g.fill(-1),g[n]=0;let M=0,w=0;for(_[w++]=n;M<w;){const C=_[M++];for(let L=r[C];L!==-1;L=c[L]){const R=a[L];m[L]&&g[R]<0&&(g[R]=g[C]+1,_[w++]=R)}}if(g[s]<0)return S.filter(C=>g[C]>=0);d.set(r);let A;do A=y(n,8192),E+=A;while(A&&E<8192)}return[]}}function ox(i,e){var m;const{graph:t,connectivity:n}=i,s=n.vertices;if(!Number.isFinite((m=s[0])==null?void 0:m.x))return;const o=t.faceVertices.map(g=>{let d=0,_=0,y=0;for(const S of g)d+=s[S].x,_+=s[S].y,y+=s[S].z;const x=Math.hypot(d,_,y)||1;return[d/x,_/x,y/x]}),r=Array.from({length:t.faceCount},(g,d)=>d),a=new Float64Array(t.faceCount),c=Math.ceil(t.faceCount/2)-1,l=Math.max(1,Math.ceil(t.faceCount/(t.faceCount>100?14:42))),f=[i.me,i.next],h=f.map(g=>sx(t,e,g)),u=[[],[]],p=[new Set,new Set],v=new Uint8Array(t.vertexCount);for(let g=0;g<o.length;g+=l){const[d,_,y]=o[g];for(let x=0;x<o.length;x++){const S=o[x];a[x]=S[0]*d+S[1]*_+S[2]*y}r.sort((x,S)=>a[S]-a[x]||x-S);for(let x=0;x<f.length;x++){const S=f[x];for(const b of[.13,.55]){const T=h[x](r,Math.max(1,Math.floor(c*b)),c);if(T.length<2)continue;const E=T.sort((L,R)=>L-R).join(",");if(p[x].has(E))continue;p[x].add(E),v.fill(0);let M=0,w=0;for(const L of T){for(const R of t.faceVertices[L])v[R]++;e.faces[L]!==S&&!t.fallout.has(L)&&(M++,e.faces[L]>=0&&w++)}const A=[];let C=0;for(let L=0;L<v.length;L++)!v[L]||v[L]===t.vertexToFaces[L].length||(A.push(L),e.vertices[L]!==S&&(C+=e.vertices[L]<0?1:2));C>0&&C<qi.length&&M>1&&u[x].push({player:S,region:T,rim:A,rank:(M+1.4*w)*qi[C]})}}}for(const g of u)g.sort((d,_)=>_.rank-d.rank),i.targets.push(...g.slice(0,20))}function rx(i,e,t,n){const s=i.playerId,o=new Float64Array(n),r=(s+1)%n,a=Math.max(...Array.from(t.scores,(u,p)=>p===s?0:u));for(let u=0;u<n;u++)o[u]=u===s?1:-(n===2?1:.38+(t.scores[u]===a?.2:0)+(u===r?.12:0));const c=e.faceIsPentagon.map((u,p)=>u&&(!i.mysteryBoxData||i.mysteryBoxData.has(p)&&i.mysteryBoxData.get(p)!==!1)),l=new Int32Array(e.vertexCount*n*2);let f=2435257005;for(let u=0;u<l.length;u++)f^=f<<13,f^=f>>>17,f^=f<<5,l[u]=f;const h=Float64Array.from(e.vertexNeighbors,()=>{var u;return(((u=i.rng)==null?void 0:u.call(i))??.5)*.12});return{graph:e,connectivity:i.connectivity,me:s,next:r,count:n,weights:o,box:c,noise:h,salt:l,majority:Math.floor((e.faceCount-e.fallout.size)/n)+1,targets:[],pending:[]}}function lu(i,e,t,n){const{graph:s,weights:o,count:r}=i,{vertices:a,faces:c,locked:l}=e;let f=e.reward;n&&n.fill(0);for(let m=0;m<r;m++)f+=o[m]*(e.scores[m]*155+(e.scores[m]?55:0));for(let m=0;m<a.length;m++){const g=a[m];g>=0&&(f+=o[g]*(l[m]?15:7)),n&&(n[m]=g<0?o[t]*7:-o[g]*7)}const h=new Uint8Array(r),u=new Uint8Array(r);for(let m=0;m<c.length;m++){if(c[m]>=0||s.fallout.has(m))continue;h.fill(0),u.fill(0);const g=s.faceVertices[m];let d=0,_=0;for(const y of g)a[y]<0||(d++,h[a[y]]++,l[y]&&(u[a[y]]++,_++));for(let y=0;y<r;y++){if(u[y]<_)continue;const x=g.length+d-2*h[y],S=o[y]*(i.box[m]?1.37:1);if(f+=S*(fo[x]+(u[y]?62:0)),!n)continue;const b=S*(fo[Math.max(0,x-1)]-fo[x]),T=S*(fo[x+1]-fo[x]);for(const E of g){const M=a[E];n[E]+=(M<0?t===y:M!==y)?b:T}}}const p=new Float64Array(r),v=n?[]:null;for(const{player:m,rim:g,region:d}of i.targets){let _=0;for(const E of g)if(a[E]!==m&&(_+=l[E]?qi.length:a[E]<0?1:2,_>=qi.length))break;if(!_||_>=qi.length)continue;let y=0,x=0;for(const E of d)c[E]!==m&&!s.fallout.has(E)&&(y++,c[E]>=0&&x++);if(!y)continue;const b=(m===i.me?i.region.attack:i.region.defense)*(y-1+1.4*x)+(y+e.scores[m]>=i.majority?i.region.majority:0),T=qi[_]*b;p[m]=Math.max(p[m],T),v&&v.push({player:m,rim:g,potential:T})}for(let m=0;m<r;m++)f+=o[m]*p[m];if(v){const m=new Uint8Array(s.vertexCount),g=new Float64Array(s.vertexCount);for(const d of[i.me,i.next])if(!(p[d]<=0)){g.fill(0);for(const{player:_,rim:y,potential:x}of v)if(!(d!==_||x<.86**2*p[d])){for(const S of y)m[S]=1;for(let S=0;S<a.length;S++){const b=a[S],T=b<0?t===d:b!==d,E=m[S]?T?x/.86:x*.86:x;E>g[S]&&(g[S]=E)}for(const S of y)m[S]=0}for(let _=0;_<a.length;_++)n[_]+=o[d]*(g[_]-p[d])}}return f}function ax(i,e,t,n){const s=i.graph;e.faces=e.faces.slice(),e.locked=e.locked.slice(),e.scores=e.scores.slice();for(const o of t.capturedComponents){for(const r of o){const a=e.faces[r];a>=0?e.scores[a]--:e.claimed++,e.scores[n]++,e.faces[r]=n;for(const c of s.faceVertices[r])e.vertices[c]<0&&e.filled++,e.vertices[c]=n,e.locked[c]=1;if(i.box[r]&&a<0){let c=1;for(const{neighbor:l}of s.faceNeighbors[r]){const f=e.faces[l];f>=0&&(c+=f===n?1:-1)}e.reward+=i.weights[n]*(Un(115,240,120)-wt.BOMB*180*c)}}if(e.scores[n]>=i.majority)break}}function Ha(i,e,t,n,s,o=!1){const r=i.graph,a=t===i.me?1:-1,c=new Float64Array(r.vertexCount);let l=[e],f=[];for(let h=0;h<n;h++){const u=f;f=[];const p=new Set;for(const v of l){if(v.terminal){u.push(v);continue}const m=lu(i,v,t,c),g=[],d=v.filled>.9*r.vertexCount?25:125,_=wi(v.vertices,v.filled),y=wi(v.faces,v.claimed);for(let S=0;S<r.vertexCount;S++){const b=v.vertices[S];if(b===t||v.locked[S])continue;const T=(t*2+ +(b>=0))*r.vertexCount+S,E=v.hash^i.salt[T];if(p.has(E))continue;let M=null;if(b<0){let C=0;for(const L of r.vertexNeighbors[S])v.vertices[L]===t&&C++;if(C>=2||v===e&&i.pending[t]){const L=ut(r,_,y,t,[S]);L.capturedFaces.length&&(M=L)}}const w=b<0?0:-d,A=a*(m+c[S])+w+i.noise[S];g.push({v:S,old:b,hash:E,capture:M,estimated:A})}if(g.sort((S,b)=>b.estimated-S.estimated),i.replacementProbes&&n-h>=2){const S=[];let b=0;for(const T of g){const{v:E,old:M,hash:w}=T;if(M<0)continue;let A=0;for(const L of r.vertexNeighbors[E])v.vertices[L]===t&&A++;if(A<2)continue;const C=ut(r,_,y,t,[E]);if(C.capturedFaces.length){const L=t*2*r.vertexCount+E;S.push({...T,hash:w^i.salt[L],capture:C,replace:!0})}if(++b>=i.replacementProbes)break}g.push(...S)}const x=Math.max(8,s+3);for(let S=0;S<g.length;S++){const{v:b,old:T,hash:E,capture:M,estimated:w,replace:A=!1}=g[S];if(S>=x&&!M&&!(T>=0&&n-h>=2&&r.vertexNeighbors[b].filter(R=>v.vertices[R]===t).length>=2))continue;A||p.add(E);const C={...v,vertices:v.vertices.slice(),hash:E,first:o&&h===0?b:v.first};C.vertices[b]=A||T<0?t:-1,A||(C.filled+=T<0?1:-1),T>=0&&(C.reward-=a*d),M&&ax(i,C,M,t);const L=C.vertices[b]===t&&!C.locked[b]&&ln(r,b,t,y);if(L&&(M||(C.locked=C.locked.slice()),C.locked[b]=1),C.value=M||L?lu(i,C,t,null):a*w,C.scores[t]>=i.majority){const R=h+Number(A);C.value=a*(ho-R*20)+.001*C.value,C.terminal=!0}else if(C.filled===r.vertexCount||C.claimed===r.faceCount-r.fallout.size){const R=Rh(i.connectivity,wi(C.vertices,C.filled),wi(C.faces,C.claimed),C.scores,i.count);R.isGameOver&&(C.value=R.winnerId<0?0:R.winnerId===i.me?ho:-ho,C.terminal=!0)}C.value+=a*i.noise[b]*.01,A?f.push(C):u.push(C)}}if(!u.length)break;if(u.sort((v,m)=>a*(m.value-v.value)),i.replacementProbes){l=[];const v=new Set;for(const m of u)if(!v.has(m.hash)&&(v.add(m.hash),l.push(m),l.length===s))break}else l=u.slice(0,s);if(l[0].value*a>ho/2)break}return l}function cx(i,e,t){const n=i.graph,s=i.me,o=wi(e.vertices,e.filled),r=wi(e.faces,e.claimed),a=new Set,c=e.filled>=.8*n.vertexCount;let l=-1,f=-1/0;function h(u){let p=0;const v=[];for(const b of u)if(e.vertices[b]!==s){if(e.locked[b]||(p+=e.vertices[b]<0?1:2,p>t))return;v.push(b)}if(!v.length)return;const m=v.sort((b,T)=>b-T).join(",");if(a.has(m))return;a.add(m);const g=ut(n,o,r,s,v);let d=e.scores[s],_=0;for(const b of g.capturedComponents){d+=b.length;for(const T of b)_+=i.box[T];if(d>=i.majority)break}const y=d-e.scores[s],x=d>=i.majority;if(!x&&(!c||y<2))return;const S=x?ho-10*_-p:10*(y+g.stolenFaces.length)-_-p;S>f&&(f=S,l=v.find(b=>e.vertices[b]>=0)??v[0])}for(let u=0;u<n.faceCount;u++)e.faces[u]!==s&&h(n.faceVertices[u]);for(const u of i.targets)u.player===s&&h(u.rim);return l}function kh(i,e,t){var x,S,b,T;const n=ft(i.connectivity);if(!n)return-1;const s=((x=i.players)==null?void 0:x.length)||((S=i.scores)==null?void 0:S.length)||2,o=nx(i,n,s),r=rx(i,n,o,s);r.replacementProbes=e.replacementProbes,r.region=e.region;let a=-1;for(let E=0;E<n.vertexCount;E++)if(!o.locked[E]&&o.vertices[E]!==r.me){a=E;break}if(a<0)return-1;for(const E of[r.me,r.next])r.targets.push(...ix(r,o,E)),r.pending[E]=ut(n,i.vertexOwners,i.faceOwners,E).capturedFaces.length>0;ox(r,o);const c=Math.max(1,i.movesRemaining||1),l=cx(r,o,c);if(l>=0)return l;const f=Math.min(1,Math.max(.14,(i.budgetMs??100)/100)*Math.min(1,135/n.vertexCount)*Math.min(1,3/s)),h=Math.max(4,Math.round(e.width*f)),u=Math.min(c,n.vertexCount<=200?4:3),p=Ha(r,o,r.me,u,h,!0);if(p[0].first<0)return t??a;if(p[0].terminal||c>u)return p[0].first;const v=Math.max(2,Math.round(e.replies*f)),m=Math.max(2,Math.round(4*f)),g=Math.min(4,i.movesPerTurn||Math.max(3,c)),d=Math.max(1,g-(((T=(b=i.players)==null?void 0:b[r.next])==null?void 0:T.nextTurnPenalty)||0));let _=-1/0,y=p[0].first;for(const E of p.slice(0,v)){let M=E.value;if(!E.terminal){const w=Ha(r,E,r.next,d,m)[0];if(w.terminal||s>2)M=w.value;else{const A=Ha(r,w,r.me,g,m)[0];M=e.score(r,E,w,A)}}M>_&&(_=M,y=E.first)}return y}const lx={width:16,replies:7,replacementProbes:4,region:{attack:200,defense:150,majority:900},score(i,e,t,n){return .1*e.value+.42*t.value+.48*n.value}};function fx(i){return Zn(i)??kh(i,lx)}const ux=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:fx},Symbol.toStringTag,{value:"Module"}));function hx(i){const{vertexOwners:e,faceOwners:t,playerId:n,movesRemaining:s,silos:o,fallout:r}=i,a=ft(i.connectivity),c=Math.floor((a.faceCount-r.size)/i.players.length)+1,l=new Set(i.sightings.filter(p=>p.turn===i.turn).map(p=>p.face)),f=new Set;let h=null;function u(p){const v=[];let m=0;for(const M of p){const w=e.get(M);if(w!==n){if(w!==void 0&&ln(a,M,w,t)||(m+=w===void 0?1:2,m>s))return;v.push(M)}}if(!v.length)return;const g=v.sort((M,w)=>M-w).join(",");if(f.has(g))return;f.add(g);const{capturedFaces:d,stolenFaces:_}=ut(a,e,t,n,v);if(!d.length)return;const y=i.scores[n]+d.length>=c,x=_.some(M=>o.has(M)),S=d.some(M=>l.has(M)),T=d.filter(M=>{var w;return((w=i.mysteryBoxData)==null?void 0:w.has(M))&&i.mysteryBoxData.get(M)!==!1}).reduce((M,w)=>{if(y)return M-1e4*wt.BOMB;let A=1;for(const{neighbor:C}of a.faceNeighbors[w])d.includes(C)||t.get(C)===n?A++:t.has(C)&&A--;return M+Un(16,90,65)-100*wt.BOMB*A},0),E=(y?1e4:0)+d.length*100+_.length*80+(x?130:0)+(S?65:0)+T-m*16;(!h||E>h.score)&&(h={move:v.find(w=>e.has(w))??v[0],score:E,wins:y,takesSilo:x,catchesSub:S,gain:d.length+_.length})}for(let p=0;p<a.faceCount;p++){if(r.has(p)||t.get(p)===n)continue;const v=a.faceVertices[p];u(v);for(const{neighbor:m}of a.faceNeighbors[p])m<=p||r.has(m)||t.get(m)===n||u(new Set([...v,...a.faceVertices[m]]))}return zh(i,n,s,u),h}function zh(i,e,t,n){const{vertexOwners:s,faceOwners:o}=i,r=ft(i.connectivity),a=Math.min(3,t),c=[],l=[],f=new Set,h=Math.min(200,Math.ceil(36e3/r.faceCount));function u(m,g,d){const _=s.get(g);if(_===e){if(g<=m||!l.length)return;const y=l.slice().sort((x,S)=>x-S).join(",");if(f.has(y))return;f.add(y),n(l),d>0&&c.push({gaps:l.slice(),cost:a-d});return}if(!(!d||l.includes(g))&&!(_!==void 0&&(d<2||ln(r,g,_,o)))){l.push(g);for(const y of r.vertexNeighbors[g])u(m,y,d-(_===void 0?1:2));l.pop()}}for(const[m,g]of s)if(g===e){if(f.size>=h)break;for(const d of r.vertexNeighbors[m])u(m,d,a)}let p=Math.min(160,Math.ceil(16e3/r.faceCount));function v(m,g,d){for(let _=m;p>0&&_<c.length;_++){const y=c[_];if(y.cost>d||y.gaps.some(S=>g.includes(S)))continue;const x=g.concat(y.gaps);p--,n(x),d>y.cost&&v(_+1,x,d-y.cost)}}c.forEach(({gaps:m,cost:g},d)=>v(d+1,m,a-g))}function dx(i,e){const{vertexOwners:t,faceOwners:n,playerId:s,players:o,fallout:r}=i,a=(s+1)%o.length,c=ft(i.connectivity),l=Math.max(1,3-(o[a].nextTurnPenalty??0));let f,h=Math.max(2,(e==null?void 0:e.gain)??0);if(zh(i,a,l,d=>{const _=ut(c,t,n,a,d,r),y=_.capturedFaces.length+_.stolenFaces.length;y<=h||!_.capturedComponents.some(x=>x.length>=2)||(h=y,f={gaps:d.slice(),faces:_.capturedFaces})}),!f)return;const u=new Map(t),p=new Set(f.faces.flatMap(d=>c.faceVertices[d]));let v,m=h,g=0;for(const d of p){if(u.get(d)!==a||ln(c,d,a,n))continue;if(++g>32)break;u.delete(d);const _=ut(c,u,n,a,f.gaps,r);u.set(d,a);const y=_.capturedFaces.length+_.stolenFaces.length;if(y<=1)return d;y<m&&(m=y,v=d)}for(const d of f.gaps){if(t.has(d))continue;const _=f.gaps.filter(S=>S!==d),y=ut(c,u,n,a,_,r),x=y.capturedFaces.length+y.stolenFaces.length;x<m&&(m=x,v=d)}return v}const px={width:15,replies:6,replacementProbes:4,region:{attack:250,defense:225,majority:1050},score(i,e,t,n){return n.terminal?.12*t.value+.88*n.value:.1*e.value+.46*t.value+.44*n.value}};function mx(i){const e=hx(i);if(e!=null&&e.wins||e!=null&&e.takesSilo)return e.move;const t=Zn(i);if(typeof t=="object"&&t!==null)return t;if(e!=null&&e.catchesSub)return e.move;if(t!=null)return t;const n=dx(i,{gain:Math.max(5,(e==null?void 0:e.gain)??0)});return n!==void 0?n:(e==null?void 0:e.gain)>=4?e.move:kh(i,px,e==null?void 0:e.move)}const gx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:mx},Symbol.toStringTag,{value:"Module"})),Nr=40,vx=Un(.5,1.5,.8),yx=.6,fu=.6,_x=2,uu=6,xx=10,Mx=16,bx=6,Sx=5,wx=12,Ex=.15,Tx=400,Wa=3,hu=12,Ax=80,du=new WeakMap;function Cx(i){let e=du.get(i);if(e)return e;const t=ft(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,o=new Int32Array(s+1);let r=0;for(let d=0;d<s;d++)o[d]=r,r+=t.faceVertices[d].length;o[s]=r;const a=new Int16Array(r),c=new Uint8Array(s),l=new Uint8Array(s);for(let d=0;d<s;d++){const _=t.faceVertices[d];c[d]=_.length,l[d]=t.faceIsPentagon[d];for(let y=0;y<_.length;y++)a[o[d]+y]=_[y]}const f=new Int16Array(n*3).fill(-1),h=new Int16Array(n*3).fill(-1);for(let d=0;d<n;d++){const _=t.vertexToFaces[d],y=t.vertexNeighbors[d];for(let x=0;x<3&&x<_.length;x++)f[d*3+x]=_[x];for(let x=0;x<3&&x<y.length;x++)h[d*3+x]=y[x]}const u=new Int32Array(s+1);let p=0;for(let d=0;d<s;d++)u[d]=p,p+=t.faceNeighbors[d].length;u[s]=p;const v=new Int16Array(p),m=new Int16Array(p),g=new Int16Array(p);for(let d=0;d<s;d++){const _=t.faceNeighbors[d];for(let y=0;y<_.length;y++)v[u[d]+y]=_[y].neighbor,m[u[d]+y]=_[y].v1,g[u[d]+y]=_[y].v2}return e={fallout:new Set(i.fallout),V:n,F:s,fOff:o,fV:a,fSize:c,isPent:l,vF:f,vN:h,eOff:u,eN:v,eA:m,eB:g,vis:new Uint8Array(s),queue:new Int16Array(s),pn:0,filled:new Uint8Array(s),totProt:new Uint8Array(s),cnt:null,prot:null,val:null,comp:new Int16Array(n),cc:new Uint8Array(n),stk:new Int16Array(n)},du.set(i,e),e}function Rx(i,e){i.pn!==e&&(i.pn=e,i.cnt=new Uint8Array(e*i.F),i.prot=new Uint8Array(e*i.F),i.val=new Float64Array(e))}function Vh(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),tiles:i.tiles.slice(),bon:i.bon.slice(),dirty:i.dirty.slice(),won:i.won}}function nl(i,e,t,n){const s=i.vF,o=e.fo,r=t*3;return s[r]>=0&&o[s[r]]===n||s[r+1]>=0&&o[s[r+1]]===n||s[r+2]>=0&&o[s[r+2]]===n}function Px(i,e,t,n,s){let o=0;for(let r=i.eOff[s];r<i.eOff[s+1];r++){const a=e[i.eN[r]];a===n?o++:a>=0&&(t[a]-=wt.BOMB)}t[n]+=vx-wt.BOMB*(1+o)}function Gh(i,e,t,n,s){const o=e.vo;o[n]=t;const r=i.vN;let a=0;for(let T=0;T<3;T++){const E=r[n*3+T];E>=0&&o[E]===t&&a++}if(a<2&&!e.dirty[t])return 0;e.dirty[t]=0;const c=i.F,{eOff:l,eN:f,eA:h,eB:u,vis:p,queue:v}=i,m=e.fo;p.fill(0);const g=c/2;let d=0,_=null;for(let T=0;T<c;T++){if(p[T])continue;const E=d;let M=d;for(v[d++]=T,p[T]=1;M<d;){const A=v[M++];for(let C=l[A];C<l[A+1];C++){const L=f[C];p[L]||o[h[C]]===t&&o[u[C]]===t||(p[L]=1,v[d++]=L)}}const w=d-E;if(w<g){for(let A=E;A<d;A++)if(m[v[A]]!==t){_||(_=[]),_.push(w*4096+E);break}}}if(!_)return 0;_.length>1&&_.sort((T,E)=>(T>>12)-(E>>12)||T-E);const{fOff:y,fV:x,isPent:S}=i;let b=0;for(let T=0;T<_.length;T++){const E=_[T]>>12,M=_[T]&4095;for(let w=M;w<M+E;w++){const A=v[w],C=m[A];if(!(C===t||i.fallout.has(A))){C>=0&&e.tiles[C]--,e.tiles[t]++,m[A]=t,b++;for(let L=y[A];L<y[A+1];L++)o[x[L]]=t;S[A]&&e.box[A]&&(e.box[A]=0,Px(i,m,e.bon,t,A))}}if(e.tiles[t]>=s){e.won=t;break}}return b&&(e.dirty[t]=1),b}const Hh=new Float64Array(24),Wh=new Float64Array(24);(()=>{const i=[.95,.56,.32,.17,.08,.03,.012,.006,.003],e=[.97,.85,.74,.62,.5,.4,.32,.26,.21,.17,.14];for(let t=0;t<24;t++)Hh[t]=t<i.length?i[t]:.002,Wh[t]=t<e.length?e[t]:.1})();const uo=new Float64Array(24),Xa=new Int32Array(24);function Lx(i,e,t,n){const{V:s,F:o,vF:r,fSize:a}=i,c=e.vo,l=e.fo,f=e.box,h=i.filled,u=i.totProt,p=i.cnt,v=i.prot,m=i.val;h.fill(0),u.fill(0),p.fill(0),v.fill(0);let g=0;for(let y=0;y<s;y++){const x=c[y];if(x<0){g++;continue}const S=y*3,b=r[S],T=r[S+1],E=r[S+2],M=x*o;h[b]++,h[T]++,h[E]++,p[M+b]++,p[M+T]++,p[M+E]++,(l[b]===x||l[T]===x||l[E]===x)&&(v[M+b]++,v[M+T]++,v[M+E]++,u[b]++,u[T]++,u[E]++)}const d=g/t+_x;for(let y=0;y<t;y++){const x=y*o;uo.fill(0),Xa.fill(0);let S=0;for(let E=0;E<o;E++){if(l[E]>=0)continue;const M=v[x+E];if(u[E]!==M)continue;const w=p[x+E],A=a[E]+h[E]-2*w,C=(M>0?Wh[A]:Hh[A])*(f[E]?1+yx:1);if(w===0){S+=C;continue}Xa[A]++,uo[A]+=C}let b=e.tiles[y]+e.bon[y]+uo[0]+S,T=0;for(let E=1;E<24;E++){const M=Xa[E];if(M===0)continue;const w=E*fu<1?1:E*fu,A=T+M*w;if(A<=d)b+=uo[E];else{let C=0;for(let L=1;L<=M;L++){const R=T+L*w-d;C+=R<=0?1:R>=uu?0:1-R/uu}b+=uo[E]*C/M}T=A}m[y]=b}let _=-1e9;for(let y=0;y<t;y++)y!==n&&m[y]>_&&(_=m[y]);return m[n]-_}function Ix(i,e,t){const n=i.F,{eOff:s,eN:o,eA:r,eB:a,vis:c,queue:l}=i,f=e.vo,h=e.fo;c.fill(0);const u=n/2;let p=0,v=0;for(let m=0;m<n;m++){if(c[m])continue;const g=p;let d=p;for(l[p++]=m,c[m]=1;d<p;){const _=l[d++];for(let y=s[_];y<s[_+1];y++){const x=o[y];c[x]||f[r[y]]===t&&f[a[y]]===t||(c[x]=1,l[p++]=x)}}if(p-g<u)for(let _=g;_<p;_++){const y=h[l[_]];y!==t&&!i.fallout.has(l[_])&&(v+=y>=0?2:1)}}return v}function gr(i,e,t,n,s){const{V:o,vN:r}=i,a=e.vo,{comp:c,cc:l,stk:f}=i;c.fill(-1);let h=0;for(let b=0;b<o;b++){if(a[b]!==t||c[b]>=0)continue;let T=0;for(f[T++]=b,c[b]=h;T>0;){const E=f[--T];for(let M=0;M<3;M++){const w=r[E*3+M];w>=0&&a[w]===t&&c[w]<0&&(c[w]=h,f[T++]=w)}}h++}if(h===0)return[];for(let b=0;b<o;b++){const T=a[b];l[b]=T===t?0:T<0?1:nl(i,e,b,T)?0:2}const u=(b,T)=>{const E=r[b*3+T];return E>=0?c[E]:-1},p=(b,T)=>u(b,0)===T||u(b,1)===T||u(b,2)===T,v=(b,T)=>{for(let E=0;E<3;E++){const M=u(b,E);if(M>=0&&p(T,M))return!0}return!1},m=[],g=new Set;let d=0;const _=(b,T,E)=>{if(d>=Tx)return;let M=b,w=T,A=E;if(w>=0&&M>w){const U=M;M=w,w=U}if(A>=0&&w>A){const U=w;w=A,A=U}if(w>=0&&M>w){const U=M;M=w,w=U}const C=(M*1024+(w+1))*1024+(A+1);if(g.has(C))return;g.add(C),d++;const L=a[b],R=T>=0?a[T]:0,I=E>=0?a[E]:0;a[b]=t,T>=0&&(a[T]=t),E>=0&&(a[E]=t);const P=Ix(i,e,t);if(a[b]=L,T>=0&&(a[T]=R),E>=0&&(a[E]=I),P>0){const U=E>=0?[b,T,E]:T>=0?[b,T]:[b];m.push({gain:P,cost:l[b]+(T>=0?l[T]:0)+(E>=0?l[E]:0),verts:U})}},y=new Map,x=(b,T,E,M,w)=>{const A=b<T?b*4096+T:T*4096+b;let C=y.get(A);C||y.set(A,C=[]),C.push({a:E,b:M,cost:w})};for(let b=0;b<o;b++){const T=l[b];if(T===0||T>n)continue;const E=u(b,0),M=u(b,1),w=u(b,2);(E>=0&&(E===M||E===w)||M>=0&&M===w)&&_(b,-1,-1),T<n&&(E>=0&&M>=0&&E!==M&&x(E,M,b,-1,T),E>=0&&w>=0&&E!==w&&x(E,w,b,-1,T),M>=0&&w>=0&&M!==w&&x(M,w,b,-1,T));for(let A=0;A<3;A++){const C=r[b*3+A];if(!(C<0||l[C]===0)){if(C>b&&T+l[C]<=n&&(v(b,C)&&_(b,C,-1),T+l[C]<n))for(let L=0;L<3;L++){const R=u(b,L);if(!(R<0))for(let I=0;I<3;I++){const P=u(C,I);P>=0&&P!==R&&x(R,P,b,C,T+l[C])}}if(n>=3&&T===1&&l[C]===1)for(let L=A+1;L<3;L++){const R=r[b*3+L];R>=0&&l[R]===1&&v(C,R)&&_(C,b,R)}}}}const S=new Map;for(const[b,T]of y){const E=Math.floor(b/4096),M=b%4096;for(let w=0;w<T.length;w++){const A=T[w];A.b<0&&A.cost===1&&(S.has(E)||S.set(E,[]),S.has(M)||S.set(M,[]),S.get(E).push({other:M,v:A.a}),S.get(M).push({other:E,v:A.a}));for(let C=w+1;C<T.length;C++){const L=T[C];A.cost+L.cost>n||A.a===L.a||A.a===L.b||A.b>=0&&(A.b===L.a||A.b===L.b)||A.b>=0&&L.b>=0||(A.b>=0?_(A.a,A.b,L.a):L.b>=0?_(A.a,L.a,L.b):_(A.a,L.a,-1))}}}if(n>=3)for(const[b,T]of S)for(const E of T){const M=E.other;if(M<=b)continue;const w=S.get(M);for(const A of w){const C=A.other;if(C<=M||A.v===E.v)continue;const L=y.get(b*4096+C);if(L)for(const R of L)R.b<0&&R.cost===1&&R.a!==E.v&&R.a!==A.v&&_(E.v,A.v,R.a)}}return m.sort((b,T)=>T.gain-b.gain||b.cost-T.cost||b.verts[0]-T.verts[0]),m.length>s?m.slice(0,s):m}function pu(i,e,t,n,s){const o=Vh(e);for(let r=0;r<n.length&&o.won<0;r++){const a=n[r];o.vo[a]>=0&&(o.vo[a]=-1),Gh(i,o,t,a,s)}return o}function Xh(i,e,t,n){const s=e.vo[n];return s<0?!0:s!==t&&!nl(i,e,n,s)}function Mc(i,e,t,n,s){const o=Vh(e);return o.vo[n]<0?Gh(i,o,t,n,s):o.vo[n]=-1,o}function Fs(i,e,t,n){return e.won>=0?e.won===n?Nr:-Nr:Lx(i,e,t,n)}function ja(i,e,t,n,s,o,r,a,c){const{V:l,vF:f,fOff:h,fV:u}=i,p=[],v=e.vo;for(let d=0;d<l;d++){const _=v[d];if(_>=0&&(_===n||nl(i,e,d,_)))continue;const y=Mc(i,e,n,d,o);p.push({v:d,st:y,val:Fs(i,y,t,n)+(c?c()*1e-6:0),rootV:d,a:d,b:-1})}p.sort((d,_)=>_.val-d.val);const m=Math.min(s,3);let g=p;for(let d=2;d<=m&&g.length>0&&g[0].st.won!==n;d++){const _=[],y=new Set,x=Math.min(r,g.length);for(let S=0;S<x;S++){const b=g[S];if(b.st.won>=0){_.push(b);continue}const T=new Set,E=[],M=A=>{A<0||T.has(A)||(T.add(A),Xh(i,b.st,n,A)&&E.push(A))};for(let A=0;A<p.length&&E.length<a;A++)M(p[A].v);const w=b.v;M(w);for(let A=0;A<3;A++){const C=f[w*3+A];if(!(C<0))for(let L=h[C];L<h[C+1];L++)M(u[L])}for(const A of E){let C=b.a,L=b.b,R=A;if(L<0){if(L=R,R=-1,C>L){const U=C;C=L,L=U}}else{if(C>L){const U=C;C=L,L=U}if(L>R){const U=L;L=R,R=U}if(C>L){const U=C;C=L,L=U}}const I=(C*1024+L)*1024+R;if(y.has(I))continue;y.add(I);const P=Mc(i,b.st,n,A,o);_.push({v:A,st:P,val:Fs(i,P,t,n)+(c?c()*1e-6:0),rootV:b.rootV,a:C,b:L})}}if(_.length===0)break;_.sort((S,b)=>b.val-S.val),g=_}return g}function Dx(i){const e=Zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o=null,playerId:r,movesRemaining:a=1,players:c=[],scores:l=[],rng:f=Math.random,budgetMs:h=100}=i,u=Cx(t);if(!u)return-1;const{V:p,F:v}=u,m=c.length?c.map(F=>F.id):Array.from({length:Math.max(2,l.length)},(F,G)=>G);m.includes(r)||m.push(r);for(const F of n.values())m.includes(F)||m.push(F);for(const F of s.values())m.includes(F)||m.push(F);const g=m.length,d=new Map;m.forEach((F,G)=>d.set(F,G));const _=d.get(r),y=Math.floor((v-u.fallout.size)/Math.max(1,c.length||g))+1;Rx(u,g);const x={vo:new Int8Array(p).fill(-1),fo:new Int8Array(v).fill(-1),box:new Uint8Array(v),tiles:new Int16Array(g),bon:new Float64Array(g),dirty:new Uint8Array(g),won:-1};for(const[F,G]of n){const W=d.get(G);W!==void 0&&F>=0&&F<p&&(x.vo[F]=W)}for(const[F,G]of s){const W=d.get(G);W!==void 0&&F>=0&&F<v&&(x.fo[F]=W,x.tiles[W]++)}for(let F=0;F<v;F++)u.isPent[F]&&(x.box[F]=!o||o.has(F)&&o.get(F)!==!1?1:0);x.dirty[_]=1;const S=Math.max(1,a|0),b=S>6?S:3,T=_+1===g?0:_+1,E=Math.max(.25,Math.min(2,h/100))*Math.min(1,200/p),M=Math.max(2,Math.round(xx*E)),w=Math.max(4,Math.round(Mx*E)),A=ja(u,x,g,_,S,y,M,w,f);if(A.length===0)return-1;if(A.length===1||A[0].st.won===_)return A[0].rootV;const C=Math.min(A.length,Math.max(1,Math.round(bx*E))),L=Math.max(2,Math.round(Sx*E)),R=Math.max(4,Math.round(wx*E)),I=A.slice(0,C),P=(F,G,W)=>{if(G.won<0&&W>0){const O=ja(u,G,g,_,W,y,M,w,null);O.length>0&&(G=O[0].st)}I.push({rootV:F,st:G,val:Fs(u,G,g,_)})},U=gr(u,x,_,Math.min(3,S),Wa);for(const F of U)F.gain<2&&F.cost<2||P(F.verts[0],pu(u,x,_,F.verts,y),S-F.cost);if(g>1){const F=Math.min(3,b);let G=x,W=-1,O=S,q=gr(u,G,T,F,Wa);for(;O>0&&q.length>0&&q[0].gain>=2;){const te=[],ae=de=>{te.length<hu&&!te.includes(de)&&Xh(u,G,_,de)&&te.push(de)},X=[],Y=new Set;for(const de of q)if(!(de.gain<2))for(const Ae of de.verts)ae(Ae),Y.has(Ae)||(Y.add(Ae),X.push(Ae));for(let de=0;de<X.length&&de<Ax&&te.length<hu;de++)for(let Ae=0;Ae<3;Ae++){const Z=u.vN[X[de]*3+Ae];Z<0||Y.has(Z)||G.vo[Z]!==T||(Y.add(Z),X.push(Z),ae(Z))}let ie=null;for(const de of te){const Ae=Mc(u,G,_,de,y),Z=Ae.won>=0?[]:gr(u,Ae,T,F,Wa);let Ce=0;for(let Q=0;Q<Z.length;Q++)Ce+=Z[Q].gain*(Q===0?100:1)*(4-Z[Q].cost);const me=Fs(u,Ae,g,_);(!ie||Ce<ie.danger||Ce===ie.danger&&me>ie.val)&&(ie={d:de,st:Ae,enc:Z,danger:Ce,val:me})}if(!ie||(W<0&&(W=ie.d),G=ie.st,q=ie.enc,O--,G.won>=0))break}W>=0&&P(W,G,O)}let z=I[0].rootV,B=-1/0;for(let F=0;F<I.length;F++){const G=I[F];let W;if(G.st.won>=0)W=G.st.won===_?Nr:-Nr;else{const O=ja(u,G.st,g,T,b,y,L,R,null);W=O.length===0?G.val:Fs(u,O[0].st,g,_);const q=gr(u,G.st,T,Math.min(3,b),2);for(const te of q){const ae=Fs(u,pu(u,G.st,T,te.verts,y),g,_);ae<W&&(W=ae)}}W+=G.val*Ex,W>B&&(B=W,z=G.rootV)}return z}const Nx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Dx},Symbol.toStringTag,{value:"Module"}));function Ux(i){const e=Zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,playerId:o,scores:r=[],players:a=[],movesRemaining:c=1,rng:l=Math.random}=i,f=ft(t);if(!f)return-1;const h=a.map(E=>E.id).filter(E=>E!==o),u=[];for(let E=0;E<f.vertexCount;E++)if(!n.has(E))u.push(E);else{const M=n.get(E);M!==o&&!ln(f,E,M,s)&&u.push(E)}if(!u.length)return-1;const p=r[o]||0,v=Math.floor((f.faceCount-f.fallout.size)/Math.max(2,a.length||r.length||2))+1,m=u.filter(E=>!n.has(E)),g=u.filter(E=>n.has(E)),d=s;let _=u[0],y=-1/0;const x=(E,M=n)=>{var R;const w=ut(f,M,d,o,[E]);let A=w.capturedFaces.length*115+w.stolenFaces.length*45+w.stolenPucks*2;w.stolenFaces.some(I=>{var P;return(P=i.silos)==null?void 0:P.has(I)})&&(A+=130),p+w.capturedFaces.length>=v&&(A+=1e5);for(const I of w.pentagonsCaptured)(R=i.mysteryBoxData)!=null&&R.has(I)&&i.mysteryBoxData.get(I)!==!1&&(A+=Un(10,30,18)-wt.BOMB*115);let C=0,L=0;for(const I of f.vertexNeighbors[E]){const P=M.get(I);P===o?C++:P!==void 0&&L++}A+=C*4-L*2;for(const I of f.vertexToFaces[E]){if(s.has(I))continue;const P=f.faceVertices[I];P.reduce((z,B)=>z+(M.get(B)===o||B===E?1:0),0)===P.length&&(A+=10)}return A};for(const E of m){const M=x(E);M>y&&(y=M,_=E)}if(y>=115)return _;if(c>=2&&m.length){const E=m.map(M=>{let w=0;for(const A of f.vertexNeighbors[M])n.has(A)&&w++;return{v:M,contact:w}}).sort((M,w)=>w.contact-M.contact).slice(0,20).map(M=>M.v);for(const M of E){const w=new Map(n);w.set(M,o);const A=new Set;for(const C of f.vertexNeighbors[M])w.has(C)||A.add(C);for(const C of f.vertexToFaces[M])for(const L of f.faceVertices[C])w.has(L)||A.add(L);for(const C of A){const L=ut(f,w,s,o,[C]),R=L.capturedFaces.length;if(!R)continue;const I=L.stolenFaces.some(U=>{var z;return(z=i.silos)==null?void 0:z.has(U)}),P=200+R*115+L.stolenFaces.length*45+(I?130:0)+(p+R>=v?1e5:0);P>y&&(y=P,_=M)}}if(y>=200)return _}const S=g.map(E=>{let M=0;for(const w of f.vertexNeighbors[E])n.get(w)===o&&M++;return{v:E,contact:M}}).sort((E,M)=>M.contact-E.contact).slice(0,12).map(E=>E.v),b=vr(f,n,s,h),T=h.filter(E=>(r[E]||0)+vr(f,n,s,[E])>=v);for(const E of S){n.get(E);const M=new Map(n);M.delete(E);let w=0;for(const I of f.vertexNeighbors[E])M.get(I)===o?w++:M.has(I);const A=vr(f,M,s,h),C=Math.max(0,b-A),L=T.some(I=>(r[I]||0)+vr(f,M,s,[I])<v),R=C>=2||L?-20+w*2+C*30:-100;R>y&&(y=R,_=E)}if(y<0)for(const E of m){let M=0;for(const A of f.vertexToFaces[E]){if(s.has(A))continue;const C=f.faceVertices[A],L=C.reduce((I,P)=>I+(n.get(P)===o?1:0),0),R=C.reduce((I,P)=>I+(n.has(P)&&n.get(P)!==o?1:0),0);M+=(L*2-R)/C.length}const w=M+l()*.01;w>y&&(y=w,_=E)}return _}function vr(i,e,t,n){let s=0;for(const o of n)for(let r=0;r<i.vertexCount;r++){if(e.has(r))continue;const a=ut(i,e,t,o,[r]).capturedFaces.length;a>s&&(s=a)}return s}const Ox=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Ux},Symbol.toStringTag,{value:"Module"})),Ln=99,bc=[90,62,46,32,20,9,0,0],Sc=[45,31,23,16,10,4.5,0,0],mu=22,jh=1.3,Fx=1,Bx=.06,kx=12,zx=500,Vx=6e3,qa=[0,.06,.1,.13,.15],Gx=Un(40,130,65)-100*wt.BOMB,Hx=100*wt.BOMB,Wx=88*wt.BOMB,gu=3,vu=new WeakMap;function Xx(i){let e=vu.get(i);if(e)return e;const t=ft(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,o=new Int32Array(s+1);let r=0;for(let h=0;h<s;h++)o[h]=r,r+=t.faceNeighbors[h].length;o[s]=r;const a=new Int32Array(r),c=new Int32Array(r),l=new Int32Array(r),f=new Array(s);for(let h=0;h<s;h++){const u=t.faceNeighbors[h],p=[];for(let v=0;v<u.length;v++){const m=o[h]+v;a[m]=u[v].neighbor,c[m]=u[v].v1,l[m]=u[v].v2,p.includes(u[v].neighbor)||p.push(u[v].neighbor)}f[h]=p}return e={V:n,F:s,fallout:t.fallout,half:s/2,nbr:t.vertexNeighbors,vf:t.vertexToFaces,fv:t.faceVertices,pent:t.faceIsPentagon,eStart:o,eN:a,eA:c,eB:l,fadj:f,stamp:new Int32Array(s),queue:new Int32Array(s),cap:new Int32Array(s),tick:0,fmark:new Int32Array(s),ftick:0,prot:new Uint8Array(n),tmpV:new Int32Array(n),tmpO:new Int8Array(n),lastN:0},vu.set(i,e),e}function qh(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice()}}function il(i,e,t,n){const{F:s,eStart:o,eN:r,eA:a,eB:c,stamp:l,queue:f,cap:h,half:u}=i,p=++i.tick;let v=0;for(let m=0;m<s;m++){if(l[m]===p)continue;let g=0,d=0;for(f[d++]=m,l[m]=p;g<d;){const _=f[g++];for(let y=o[_],x=o[_+1];y<x;y++){const S=r[y];l[S]!==p&&(e[a[y]]===n&&e[c[y]]===n||(l[S]=p,f[d++]=S))}}if(d<u)for(let _=0;_<d;_++)!i.fallout.has(f[_])&&t[f[_]]!==n&&(h[v++]=f[_])}return v}function sl(i,e,t,n){const s=i.fadj[n];let o=0,r=0;for(let a=0;a<s.length;a++){const c=e.fo[s[a]];c===t?o++:c!==-1&&r++}return Gx-Hx*o+Wx*r}function $h(i,e,t,n){e.vo[n]=t;const s=il(i,e.vo,e.fo,t);if(i.lastN=s,s===0)return 0;const o=i.cap;for(let a=0;a<s;a++){const c=o[a],l=e.fo[c];l>=0&&e.sc[l]--,e.sc[t]++,e.fo[c]=t;const f=i.fv[c];for(let h=0;h<f.length;h++)e.vo[f[h]]=t}let r=0;for(let a=0;a<s;a++){const c=o[a];i.pent[c]&&e.box[c]&&(e.box[c]=0,r+=sl(i,e,t,c))}return r}function ol(i,e,t,n){const s=i.vf[t];for(let o=0;o<s.length;o++)if(e.fo[s[o]]===n)return!0;return!1}function rl(i,e,t,n){const s=e.vo[n];return s===t?0:s===-1?1:ol(i,e,n,s)?Ln:2}function Yh(i,e,t,n,s){const{V:o,F:r,nbr:a,fv:c,pent:l}=i,{vo:f,fo:h,box:u,sc:p}=e,v=new Int8Array(o),m=new Int8Array(o);for(let E=0;E<o;E++)v[E]=rl(i,e,t,E);const g=[];for(let E=0;E<o;E++){if(v[E]===0||v[E]>=Ln)continue;const M=a[E];let w=0;for(let A=0;A<M.length;A++)f[M[A]]===t&&w++;m[E]=w,w>0&&g.push(E)}const d=new Map,_=[],y=(E,M)=>{for(let I=0;I<E.length;I++)_[I]=f[E[I]],f[E[I]]=t;const w=il(i,f,h,t);for(let I=0;I<E.length;I++)f[E[I]]=_[I];if(w===0)return!1;const A=Array.from(i.cap.subarray(0,w)).sort((I,P)=>I-P),C=A.join(","),L=d.get(C);if(L&&L.cost<=M)return!0;let R=0;for(let I=0;I<w;I++){const P=A[I];R+=h[P]!==-1?200:100,l[P]&&u[P]&&(R+=sl(i,e,t,P))}return p[t]+w>=s&&(R+=1e5),d.set(C,{verts:E.slice(),cost:M,faces:A,value:R}),!0};for(let E=0;E<r;E++){if(h[E]!==-1)continue;const M=c[E],w=[];let A=0;for(let C=0;C<M.length;C++){const L=v[M[C]];L&&(A+=L,w.push(M[C]))}w.length>0&&A<=n&&y(w,A)}const x=[],S=[];for(let E=0;E<g.length;E++){const M=g[E],w=v[M];if(w>n)continue;m[M]>=2&&!y([M],w)&&x.push(M);const A=a[M];for(let C=0;C<A.length;C++){const L=A[C],R=v[L];if(R===0||w+R>n||(m[L]>0&&M<L&&!y([M,L],w+R)&&S.push([M,L,w+R]),w+R>=n))continue;const I=a[L];for(let P=0;P<I.length;P++){const U=I[P];if(U<=M)continue;const z=v[U];z===0||m[U]===0||w+R+z>n||y([M,L,U],w+R+z)}}}const b=x.length>12?x.slice(0,12):x;for(let E=0;E<b.length;E++)for(let M=E+1;M<b.length;M++){const w=v[b[E]]+v[b[M]];if(!(w>n)&&!(y([b[E],b[M]],w)||w>=n))for(let A=M+1;A<b.length;A++){const C=w+v[b[A]];C<=n&&y([b[E],b[M],b[A]],C)}}const T=Math.min(S.length,16);for(let E=0;E<T;E++){const[M,w,A]=S[E];for(let C=0;C<b.length;C++){const L=b[C];L===M||L===w||A+v[L]>n||y([M,w,L],A+v[L])}}return Array.from(d.values())}function jx(i,e,t){const n=[];for(const s of t.opps){const o=Yh(i,e,s,t.budget[s],t.winT);for(const r of o){const a=new Uint8Array(i.V),c=r.verts.slice();for(const l of c)a[l]=1;for(const l of r.faces){const f=i.fv[l];for(let h=0;h<f.length;h++){const u=f[h];!a[u]&&e.vo[u]===s&&(a[u]=1,c.push(u))}}if(n.push({opp:s,need:c,nv:r.verts.length,mask:a,cost:r.cost,value:r.value,faces:r.faces}),!(r.value<zx))for(const l of r.verts){if(e.vo[l]!==t.me)continue;const f=Math.min(r.value,Vx);f>(t.guard.get(l)||0)&&t.guard.set(l,f)}}}return n.sort((s,o)=>o.value-s.value||s.cost-o.cost),n.length>t.NT&&(n.length=t.NT),n}function Kh(i,e,t,n){const{vo:s,fo:o,box:r,sc:a}=e,c=n.opp,l=t.budget[c],f=i.tmpV,h=i.tmpO;for(let u=0;u<2;u++){const p=u===0?n.nv:n.need.length;let v=0,m=0;for(let y=0;y<p;y++){const x=n.need[y],S=rl(i,e,c,x);S&&(v+=S,f[m++]=x)}if(v>l)return null;for(let y=0;y<m;y++)h[y]=s[f[y]],s[f[y]]=c;const g=il(i,s,o,c);for(let y=0;y<m;y++)s[f[y]]=h[y];if(g===0)continue;let d=0;const _=new Array(g);for(let y=0;y<g;y++){const x=i.cap[y];_[y]=x,d+=o[x]!==-1?200:100,i.pent[x]&&r[x]&&(d+=sl(i,e,c,x))}return a[c]+g>=t.winT&&(d+=1e5),{opp:c,need:n.need,nv:n.nv,mask:n.mask,cost:v,value:d,faces:_}}return null}function Zh(i){return i.value*(1-Bx*Math.max(0,i.cost-1))}function yu(i,e,t){const n=e.budget.slice(),s=++i.ftick,o=i.fmark;let r=0;for(let a=0;a<t.length;a++){const c=t[a];if(c.cost>n[c.opp])continue;let l=!1;for(let f=0;f<c.faces.length;f++)if(o[c.faces[f]]===s){l=!0;break}if(!l){for(let f=0;f<c.faces.length;f++)o[c.faces[f]]=s;n[c.opp]-=c.cost,r+=Zh(c)}}return r}function qx(i,e,t,n,s){const o=[];for(let a=0;a<n.length;a++){const c=n[a];let l=s===null;if(!l){for(let h=0;h<s.length;h++)if(c.mask[s[h]]){l=!0;break}}const f=l?Kh(i,e,t,c):c;f&&o.push(f)}if(o.length===0)return 0;if(o.length===1)return Zh(o[0]);o.sort((a,c)=>c.value-a.value);const r=yu(i,t,o);return o.sort((a,c)=>c.value/(c.cost+.5)-a.value/(a.cost+.5)),Math.max(r,yu(i,t,o))}function Jh(i,e){const{V:t,vf:n,prot:s}=i,{vo:o,fo:r}=e;for(let a=0;a<t;a++){const c=o[a];if(c===-1){s[a]=0;continue}const l=n[a];let f=0;for(let h=0;h<l.length;h++)if(r[l[h]]===c){f=1;break}s[a]=f}return s}function $x(i,e,t){const{F:n,fv:s,pent:o}=i,{vo:r,fo:a,box:c}=e,l=Jh(i,e);let f=0,h=0;for(let u=0;u<n;u++){if(a[u]!==-1)continue;const p=s[u];let v=0,m=0;for(let d=0;d<p.length;d++){const _=p[d],y=r[_];y===-1?(v++,m++):y===t?m+=l[_]?Ln:2:v+=l[_]?Ln:2}const g=o[u]&&c[u]?jh:1;v<Ln&&(f+=g*bc[v<7?v:7],m>=Ln&&(f+=mu),v<=3&&(h+=4-v)),m<Ln&&(f-=g*Sc[m<7?m:7],v>=Ln&&(f-=mu))}return h>3&&(f+=kx*Math.min(4,h-3)),f}function Yx(i,e,t){const n=t.me;let s=0;for(const[o,r]of t.guard){if(e.vo[o]!==n)continue;const a=i.vf[o];let c=qa.length-1;for(let l=0;l<a.length&&c>0;l++){const f=a[l];if(e.fo[f]===n){c=0;break}if(e.fo[f]!==-1||i.fallout.has(f))continue;const h=i.fv[f];let u=0;for(let p=0;p<h.length&&u<c;p++)u+=rl(i,e,n,h[p]);u<c&&(c=u)}r*qa[c]>s&&(s=r*qa[c])}return s}function wc(i,e,t,n,s){const o=t.me;if(t.nodes++,e.sc[o]>=t.winT)return 1e6;let r=0;for(const a of t.opps)e.sc[a]>r&&(r=e.sc[a]);return 100*(e.sc[o]-r)+$x(i,e,o)-Fx*qx(i,e,t,n,s)-(t.guard.size?Yx(i,e,t):0)}function Kx(i,e,t,n){const{V:s,F:o,fv:r,pent:a}=i,{vo:c,fo:l,box:f}=e,h=t.me,u=Jh(i,e),p=new Float64Array(s);for(let x=0;x<o;x++){if(l[x]!==-1)continue;const S=r[x];let b=0,T=0;for(let w=0;w<S.length;w++){const A=S[w],C=c[A];C===-1?(b++,T++):C===h?T+=u[A]?Ln:2:b+=u[A]?Ln:2}const E=a[x]&&f[x]?jh:1;let M=0;if(b<Ln&&b>=1&&(M+=E*(bc[b-1<7?b-1:7]-bc[b<7?b:7])),T<Ln&&(M+=E*(Sc[T<7?T:7]-Sc[T+1<7?T+1:7])),M!==0)for(let w=0;w<S.length;w++)p[S[w]]+=M}const v=[],m=[];for(let x=0;x<s;x++){const S=c[x];S===-1?v.push({v:x,g:p[x]+t.rng()*.5}):S!==h&&!u[x]&&m.push({v:x,g:p[x]+t.rng()*.5})}v.sort((x,S)=>S.g-x.g),m.sort((x,S)=>S.g-x.g);const g=[],d=new Uint8Array(s),_=x=>{d[x]||(d[x]=1,g.push(x))};let y=0;for(let x=0;x<n.length&&x<6&&y<10;x++){const S=n[x];for(let b=0;b<S.need.length;b++){const T=S.need[b],E=c[T];(E===-1||E===S.opp&&!u[T])&&(d[T]||y++,_(T))}}for(let x=0;x<v.length&&x<t.KD;x++)_(v[x].v);for(let x=0;x<m.length&&x<t.KS;x++)_(m[x].v);return g}function Qh(i,e,t,n,s,o,r){const a=Kx(i,e,r,o);if(a.length===0)return{val:wc(i,e,r,o,s),first:-1};const c=r.me,l=[];for(let u=0;u<a.length;u++){const p=a[u],v=qh(e);let m=0,g=s;v.vo[p]===-1?(m=$h(i,v,c,p),i.lastN>0?g=null:g!==null&&(g=[...g,p])):(v.vo[p]=-1,g!==null&&(g=[...g,p])),l.push({v:p,S2:v,ch:g,ev:m,val:m+wc(i,v,r,o,g)})}if(l.sort((u,p)=>p.val-u.val),t<=1||l[0].val>=1e6)return{val:l[0].val,first:l[0].v};const f=r.widths[n<r.widths.length?n:r.widths.length-1];let h={val:-1/0,first:-1};for(let u=0;u<l.length&&u<f&&!(u>0&&r.nodes>r.nodeCap);u++){const p=l[u],v=Qh(i,p.S2,t-1,n+1,p.ch,o,r);p.ev+v.val>h.val&&(h={val:p.ev+v.val,first:p.v})}return h}function ed(i,e,t,n,s,o){let r=Qh(i,e,t,0,[],s,o);if(n>=o.plansPerDepth.length)return r;const a=o.me,c=Yh(i,e,a,t,o.winT);c.sort((f,h)=>h.value/h.cost-f.value/f.cost||f.cost-h.cost);const l=Math.min(c.length,o.plansPerDepth[n]);for(let f=0;f<l&&!(f>0&&o.nodes>o.nodeCap);f++){const h=c[f],u=qh(e);let p=0;for(let d=0;d<h.verts.length;d++){const _=h.verts[d];u.vo[_]!==a&&(u.vo[_]=-1,p+=$h(i,u,a,_))}if(u.sc[a]>=o.winT)return{val:1e6-h.cost,first:h.verts[0]};const v=[];for(let d=0;d<s.length;d++){const _=Kh(i,u,o,s[d]);_&&v.push(_)}const m=t-h.cost,g=p+(m>0?ed(i,u,m,n+1,v,o).val:wc(i,u,o,v,[]));g>r.val&&(r={val:g,first:h.verts[0]})}return r}function Zx(i,e,t){for(let n=0;n<i.V;n++)if(e.vo[n]===-1)return n;for(let n=0;n<i.V;n++){const s=e.vo[n];if(s!==t&&!ol(i,e,n,s))return n}return-1}function Jx(i){const e=Zn(i),t=Number.isInteger(e)&&e>=0;if(e&&!t)return e;const n=Xx(i.connectivity);if(!n)return t?e:-1;const s=i.playerId,o=Array.isArray(i.players)?i.players:[],r=Array.isArray(i.scores)?i.scores:[];let a=Math.max(o.length,r.length,s+1,2);for(const S of i.vertexOwners.values())S+1>a&&(a=S+1);for(const S of i.faceOwners.values())S+1>a&&(a=S+1);const c={vo:new Int8Array(n.V).fill(-1),fo:new Int8Array(n.F).fill(-1),box:new Uint8Array(n.F),sc:new Int16Array(a)};for(const[S,b]of i.vertexOwners)c.vo[S]=b;for(const[S,b]of i.faceOwners)c.fo[S]=b;for(let S=0;S<r.length;S++)c.sc[S]=r[S]||0;const l=i.mysteryBoxData;for(let S=0;S<n.F;S++)n.pent[S]&&(c.box[S]=l?l.has(S)&&l.get(S)!==!1?1:0:1);const f=Zx(n,c,s);if(f===-1)return t?e:-1;const h=[],u=new Array(a).fill(gu),p=Math.max(o.length,r.length,2);for(let S=0;S<a;S++){if(S===s||S>=p)continue;h.push(S);const b=o.find(E=>E&&E.id===S),T=b&&b.nextTurnPenalty?b.nextTurnPenalty:0;u[S]=Math.max(1,gu-T)}const v=n.V<=100,m=n.V<=200,g={me:s,opps:h,budget:u,winT:Math.floor((n.F-n.fallout.size)/p)+1,rng:typeof i.rng=="function"?i.rng:Math.random,widths:v?[10,5,3,1]:m?[8,4,2,1]:[5,2,1],plansPerDepth:v?[6,3,2]:m?[5,3,2]:[4,2],NT:v?20:m?16:10,KD:v?8:m?7:5,KS:v?4:3,guard:new Map,nodes:0,nodeCap:v?5e3:m?4e3:2500},d=Math.max(1,i.movesRemaining|0),_=jx(n,c,g);if(t&&g.guard.size===0)return e;const x=ed(n,c,d,0,_,g).first;if(Number.isInteger(x)&&x>=0&&x<n.V){const S=c.vo[x];if(S===-1||S!==s&&!ol(n,c,x,S))return x}return f}const Qx=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Jx},Symbol.toStringTag,{value:"Module"})),$a=new WeakMap,_u=new WeakMap;function e1(i){if(!i||!i.faces||!i.vertices)return null;if($a.has(i))return $a.get(i);const e=i.faces,t=e.length,n=i.vertices.length,s=new Array(t),o=new Uint8Array(t),r=Array.from({length:n},()=>[]),a=Array.from({length:n},()=>new Set),c=new Map;for(let p=0;p<t;p++){const v=e[p].indices,m=v.length;s[p]=Int32Array.from(v),o[p]=e[p].type==="pentagon"||m===5?1:0;for(let g=0;g<m;g++){const d=v[g],_=v[(g+1)%m];r[d].push(p),a[d].add(_),a[_].add(d);const y=d<_?d:_,x=d<_?_:d,S=y*1e4+x;let b=c.get(S);b?b[1]=p:(b=[p,-1,y,x],c.set(S,b))}}const l=r.map(p=>Int32Array.from(p)),f=a.map(p=>Int32Array.from(p)),h=Array.from({length:t},()=>[]);for(const[p,v,m,g]of c.values())v!==-1&&(h[p].push({neighbor:v,v1:m,v2:g}),h[v].push({neighbor:p,v1:m,v2:g}));const u={faceCount:t,vertexCount:n,faceVertices:s,faceIsPentagon:o,vertexToFaces:l,vertexNeighbors:f,faceNeighbors:h};return $a.set(i,u),u}function t1(i){let e=_u.get(i);return e||(e={visited:new Uint8Array(i.faceCount),queue:new Int32Array(i.faceCount),compStarts:new Int32Array(i.faceCount),compSizes:new Int32Array(i.faceCount),compPhysSizes:new Int32Array(i.faceCount),compOrder:new Int32Array(i.faceCount),compFacesBuf:new Int32Array(i.faceCount),remBuf:new Int32Array(i.vertexCount),affBuf:new Uint8Array(i.faceCount)},_u.set(i,e)),e}function Bs(i,e,t,n){const s=i.vertexToFaces[e];for(let o=0;o<s.length;o++)if(n[s[o]]===t)return!0;return!1}function dt(i,e,t,n){const s=i.vertexNeighbors[e];let o=0;for(let r=0;r<s.length;r++)n[s[r]]===t&&o++;return o}function Ec(i,e,t,n){let s=0,o=0;const r=i.faceNeighbors[e];for(let a=0;a<r.length;a++){const c=n[r[a].neighbor];c===t?s++:c!==-1&&o++}return{ownAdj:s,oppAdj:o}}function Ys(i,e,t,n,s,o){if(!e||e.captured===0)return-9999;if(e.won)return 1e5;let r=e.captured*115+e.stolen*135+(e.stolenSilos||0)*320;for(let a=0;a<e.openedPentagons.length;a++){const c=e.openedPentagons[a],{ownAdj:l,oppAdj:f}=Ec(i,c,t,n),h=Un(50,110,65),u=(1+l*1.15-f*.7)*110,p=wt.BOMB*Math.max(0,u);r+=h-p,l>=2&&f===0&&(r-=l*85,(s[t]||0)>=o-5&&(r-=80))}return r}function vn(i,e,t,n,s,o,r,a,c,l,f){const h=e.slice(),u=t.slice(),p=n.slice(),v=s.slice();let m=0,g=0,d=0;const _=[],y=[];let x=!1;const{faceCount:S,faceNeighbors:b,faceVertices:T,faceIsPentagon:E}=i,{visited:M,queue:w,compStarts:A,compSizes:C,compPhysSizes:L,compOrder:R,compFacesBuf:I}=c,P=S/2;for(let U=0;U<r.length;U++){const z=r[U];if(h[z]=o,dt(i,z,o,h)<2)continue;M.fill(0);let B=0,F=0;for(let G=0;G<S;G++){if(M[G])continue;let W=0,O=0;for(w[O++]=G,M[G]=1;W<O;){const q=w[W++],te=b[q];for(let ae=0;ae<te.length;ae++){const X=te[ae];M[X.neighbor]||h[X.v1]===o&&h[X.v2]===o||(M[X.neighbor]=1,w[O++]=X.neighbor)}}if(O<P){const q=F;let te=0;for(let ae=0;ae<O;ae++){const X=w[ae];u[X]!==o&&!l[X]&&(I[F++]=X,te++)}te>0&&(A[B]=q,C[B]=te,L[B]=O,R[B]=B,B++)}}for(let G=1;G<B;G++){const W=R[G],O=L[W];let q=G-1;for(;q>=0&&L[R[q]]>O;)R[q+1]=R[q],q--;R[q+1]=W}for(let G=0;G<B;G++){const W=R[G],O=A[W],q=C[W];for(let te=0;te<q;te++){const ae=I[O+te],X=u[ae];if(X===o||l[ae])continue;X!==-1&&(v[X]--,g++,f&&f[ae]&&d++),v[o]++,m++,u[ae]=o,y.push(ae);const Y=T[ae];for(let ie=0;ie<Y.length;ie++)h[Y[ie]]=o;E[ae]&&p[ae]&&(p[ae]=0,_.push(ae))}if(v[o]>=a){x=!0;break}}if(x)break}return{captured:m,stolen:g,stolenSilos:d,openedPentagons:_,capturedList:y,won:x,vo:h,fo:u}}function xu(i,e,t,n,s,o,r,a,c,l,f,h=140){const u=i.vertexCount,p=[],v=[];for(let d=0;d<u;d++){if(e[d]!==-1||a&&a.has(d))continue;const _=dt(i,d,o,e);_>=2?p.push(d):_===1&&v.push(d)}let m=null,g=0;for(let d=0;d<p.length&&g<h;d++)for(let _=d+1;_<p.length&&g<h;_++){g++;const y=p[d],x=p[_],S=vn(i,e,t,n,s,o,[y,x],r,c,l,f);if(S.captured>=2||S.stolen>=1||S.won){const b=Ys(i,S,o,t,s,r);(!m||b>m.ev)&&(m={v1:y,v2:x,res:S,ev:b})}}for(let d=0;d<v.length&&g<h;d++){const _=v[d],y=i.vertexNeighbors[_];for(let x=0;x<y.length&&g<h;x++){const S=y[x];if(S<=_||e[S]!==-1||a&&a.has(S)||dt(i,S,o,e)<1)continue;g++;const b=vn(i,e,t,n,s,o,[_,S],r,c,l,f);if(b.captured>=2||b.stolen>=1||b.won){const T=Ys(i,b,o,t,s,r);(!m||T>m.ev)&&(m={v1:_,v2:S,res:b,ev:T})}}}return m}function n1(i,e,t,n,s,o,r,a,c,l,f,h=90){const u=i.vertexCount,p=[];for(let d=0;d<u;d++)e[d]===-1&&(a&&a.has(d)||dt(i,d,o,e)>=1&&p.push(d));let v=null,m=0;const g=new Set;for(let d=0;d<p.length&&m<h;d++){const _=p[d],y=i.vertexNeighbors[_];for(let x=0;x<y.length&&m<h;x++){const S=y[x];if(e[S]!==-1||a&&a.has(S))continue;const b=i.vertexNeighbors[S];for(let T=0;T<b.length&&m<h;T++){const E=b[T];if(E===_||e[E]!==-1||a&&a.has(E)||dt(i,E,o,e)<1)continue;let M=_,w=S,A=E;if(M>w){const R=M;M=w,w=R}if(w>A){const R=w;w=A,A=R}if(M>w){const R=M;M=w,w=R}const C=(M*1e3+w)*1e3+A;if(g.has(C))continue;g.add(C),m++;const L=vn(i,e,t,n,s,o,[_,S,E],r,c,l,f);if(L.won||L.captured>=4||L.captured>=3&&L.stolen>=1||L.stolenSilos>=1){const R=Ys(i,L,o,t,s,r);(!v||R>v.ev)&&(v={v1:_,v2:S,v3:E,res:L,ev:R})}}}}return v}function i1(i,e,t,n,s,o,r,a,c,l,f,h,u){const p=new Set;for(let g=0;g<c.length;g++){const d=i.faceVertices[c[g]];for(let _=0;_<d.length;_++){const y=d[_];e[y]===o&&!Bs(i,y,o,t)&&p.add(y)}}for(let g=0;g<r.length;g++){const d=i.vertexNeighbors[r[g]];for(let _=0;_<d.length;_++){const y=d[_];e[y]===o&&!Bs(i,y,o,t)&&p.add(y)}}let v=-1,m=0;for(const g of p){const d=e.slice();d[g]=-1;const _=vn(i,d,t,n,s,o,r,l,f,h,u),y=a-_.captured;y>m&&(m=y,v=g)}return v}function Ya(i,e,t,n,s,o,r,a,c,l,f){if(e[r]=o,dt(i,r,o,e)<2)return{bonus:0,won:!1};const{faceCount:h,faceNeighbors:u,faceVertices:p,faceIsPentagon:v,vertexToFaces:m}=i,{visited:g,queue:d,compStarts:_,compSizes:y,compPhysSizes:x,compOrder:S,compFacesBuf:b,affBuf:T}=c;g.fill(0);const E=h/2;let M=0,w=0;for(let C=0;C<h;C++){if(g[C])continue;let L=0,R=0;for(d[R++]=C,g[C]=1;L<R;){const I=d[L++],P=u[I];for(let U=0;U<P.length;U++){const z=P[U];g[z.neighbor]||e[z.v1]===o&&e[z.v2]===o||(g[z.neighbor]=1,d[R++]=z.neighbor)}}if(R<E){const I=w;let P=0;for(let U=0;U<R;U++){const z=d[U];t[z]!==o&&!f[z]&&(b[w++]=z,P++)}P>0&&(_[M]=I,y[M]=P,x[M]=R,S[M]=M,M++)}}for(let C=1;C<M;C++){const L=S[C],R=x[L];let I=C-1;for(;I>=0&&x[S[I]]>R;)S[I+1]=S[I],I--;S[I+1]=L}let A=0;for(let C=0;C<M;C++){const L=S[C],R=_[L],I=y[L];for(let P=0;P<I;P++){const U=b[R+P],z=t[U];if(z===o||f[U])continue;z!==-1&&s[z]--,s[o]++,t[U]=o;const B=p[U];for(let F=0;F<B.length;F++)e[B[F]]=o;if(v[U]&&n[U]){n[U]=0;const F=Xr({rng:l});if(A+=F.moveDelta,F.type==="BOMB"){T.fill(0),T[U]=1;for(let G=0;G<B.length;G++){const W=B[G];if(e[W]!==-1){e[W]=-1;const O=m[W];for(let q=0;q<O.length;q++)T[O[q]]=1}}for(let G=0;G<h;G++)T[G]&&t[G]!==-1&&(s[t[G]]--,t[G]=-1)}}}if(s[o]>=a)return{bonus:A,won:!0}}return{bonus:A,won:!1}}function s1(i,e,t,n,s,o,r,a,c,l,f,h,u){if(r>=2){let m=-1,g=-1/0;for(let d=0;d<c.length;d++){const _=c[d];if(dt(i,_,o,e)<2)continue;const y=vn(i,e,t,n,s,o,[_],a,l,h,u);if(y.captured>0){const x=Ys(i,y,o,t,s,a);x>g&&(g=x,m=_)}}if(m!==-1)return m}let p=c[0],v=-1/0;for(let m=0;m<c.length;m++){const g=c[m],d=e[g],_=dt(i,g,o,e),y=dt(i,g,d,e);let x=_*10+f()*14;r===1?x-=y>=2?45:y*8:x+=y*5;const S=i.vertexToFaces[g];for(let b=0;b<S.length;b++){const T=S[b];if(t[T]!==-1||h[T])continue;const E=i.faceVertices[T];let M=0,w=0;for(let A=0;A<E.length;A++)e[E[A]]===o?M++:e[E[A]]===d&&w++;M===E.length-1&&(x+=r>=2?85:-25),w===E.length-1&&(x+=35)}x>v&&(v=x,p=g)}return p}function Ka(i,e,t,n,s,o,r,a,c,l,f,h,u,p,v,m){const{silos:g,players:d}=i;if(!g)return null;const _=e.faceCount,y=Math.max(2,d.length||o.length||2),x=M=>t[M]===-1?0:t[M]===r?-1.6:1;let S=null,b=u?0:2.5,T=-1;for(const M of g)if(M>=0&&M<_&&n[M]===r){T=M;break}if(T!==-1){const M=Math.floor((_-l-1)/y)+1;for(let w=0;w<_;w++){const A=n[w];if(A===r||f[w])continue;let C=!1;for(let U=0;U<y;U++){if(U===r)continue;if(o[U]-(U===A?1:0)>=M){C=!0;break}}if(C)continue;if(o[r]>=M)return{type:"nuke",source:T,target:w};const L=A===-1?0:3+o[A]/_+(h[w]?5:0),R=e.faceVertices[w];let I=L,P=0;for(let U=0;U<R.length;U++){const z=R[U];I+=x(z),t[z]!==-1&&t[z]!==r&&P++}v&&v.has(w)&&P>=2&&(I+=p?10:3.5),I>b&&(b=I,S={type:"nuke",source:T,target:w})}}const E=pi(i,r);if(E.size>0)for(const M of E.keys()){if(t[M]===r)continue;const w=qr(i,E,M);let A=0,C=0,L=!1;for(let R=0;R<w.length;R++){const I=w[R];if(A+=x(I),t[I]!==-1&&t[I]!==r&&(C++,v)){const P=e.vertexToFaces[I];for(let U=0;U<P.length;U++)if(v.has(P[U])){L=!0;break}}}if(L&&C>=1&&(A+=p?8.5:2.5),a>=1&&C>=1&&A>-1){let R=!1;for(let I=0;I<w.length;I++){const P=w[I];if(t[P]!==r&&dt(e,P,r,t)>=2){R=!0;break}}if(R){const I=t.slice();for(let U=0;U<w.length;U++)I[w[U]]=-1;let P=0;for(let U=0;U<w.length;U++){const z=w[U];if(dt(e,z,r,I)<2)continue;const B=vn(e,I,n,s,o,r,[z],c,m,f,h);if(B.won){P=50;break}if(B.captured>0){const F=B.captured*1.4+B.stolen*1.6+(B.stolenSilos||0)*4;F>P&&(P=F)}}A+=P}}A>b&&(b=A,S={type:"torpedo",target:M})}return S}function o1(i){const{connectivity:e,vertexOwners:t,faceOwners:n,mysteryBoxData:s=null,playerId:o,movesRemaining:r=1,players:a=[],scores:c=[],fallout:l=null,silos:f=null,sightings:h=[],turn:u=1,turnsSinceCapture:p=0,rng:v=null}=i||{},m=e1(e);if(!m)return-1;const g=typeof v=="function"?v:Math.random,d=t1(m),_=m.vertexCount,y=m.faceCount,x=new Uint8Array(y);let S=0;if(l)for(const j of l)j>=0&&j<y&&!x[j]&&(x[j]=1,S++);const b=new Uint8Array(y);if(f)for(const j of f)j>=0&&j<y&&(b[j]=1);const T=Math.max(2,a.length||c.length||2),E=Math.floor((y-S)/T)+1,M=Math.max(1,r|0),w=di(e,t,n,l||void 0),A=new Int8Array(_).fill(-1);if(t)for(const[j,V]of t)j>=0&&j<_&&(A[j]=V);const C=new Int8Array(y).fill(-1);if(n)for(const[j,V]of n)j>=0&&j<y&&(C[j]=V);const L=new Uint8Array(y);for(let j=0;j<y;j++)m.faceIsPentagon[j]&&(s?L[j]=s.has(j)&&s.get(j)!==!1?1:0:L[j]=1);const R=new Int16Array(T);for(let j=0;j<T;j++)R[j]=c[j]||0;const I=[],P=[];let U=0,z=R[o];for(let j=0;j<_;j++){const V=A[j];V===-1?I.push(j):V===o?U++:Bs(m,j,V,C)||P.push(j)}if(w){const j=Ka(i,m,A,C,L,R,o,M,E,S,x,b,!0,!1,null,d);if(j)return j;const V=Fo(e,t,n,o,l||void 0);return V>=0&&A[V]!==-1&&M<2?-1:V}if(I.length===0&&P.length===0)return-1;if(I.length===0){const j=Ka(i,m,A,C,L,R,o,M,E,S,x,b,!0,!1,null,d);return j||s1(m,A,C,L,R,o,M,E,P,d,g,x,b)}if(I.length===1&&P.length===0)return I[0];const B=(_-I.length)/_;let F=-1,G=-1/0,W=null;const O=new Set;for(let j=0;j<I.length;j++){const V=I[j];if(dt(m,V,o,A)<2)continue;const se=vn(m,A,C,L,R,o,[V],E,d,x,b);if(se.captured===0)continue;if(se.won)return V;const fe=Ys(m,se,o,C,R,E);fe<25&&se.openedPentagons.length>0&&se.stolen===0&&O.add(V),fe>G&&(G=fe,F=V,W=se)}let q=-1,te=-1,ae=0,X=-1,Y=0;const ie=new Set,de=new Set;for(let j=0;j<T;j++){if(j===o)continue;const V=[];for(let fe=0;fe<I.length;fe++){const Ee=I[fe];if(dt(m,Ee,j,A)>=2){V.push(Ee);const xe=vn(m,A,C,L,R,j,[Ee],E,d,x,b);if(xe.captured===0)continue;if(ie.add(Ee),xe.won){q=Ee;for(let ze=0;ze<xe.capturedList.length;ze++)de.add(xe.capturedList[ze])}let Te=0;for(let ze=0;ze<xe.openedPentagons.length;ze++)Ec(m,xe.openedPentagons[ze],j,C).ownAdj<=1&&Te++;if(xe.captured>=2||xe.stolen>=1||Te>=1||xe.stolenSilos>=1){const ze=xe.captured*185+xe.stolen*270+Te*165+xe.stolenSilos*360;if(xe.captured>=3||xe.won)for(let We=0;We<xe.capturedList.length;We++)de.add(xe.capturedList[We]);ze>Y&&(Y=ze,X=Ee)}}}for(let fe=0;fe<_;fe++){if(A[fe]!==o||Bs(m,fe,o,C))continue;const Ee=dt(m,fe,j,A);if(Ee<1)continue;let xe=!1;if(Ee>=2){const Te=vn(m,A,C,L,R,j,[fe],E,d,x,b);if(Te.won||Te.captured>=3||Te.stolen>=1||Te.stolenSilos>=1){xe=!0;for(let Ie=0;Ie<Te.capturedList.length;Ie++)de.add(Te.capturedList[Ie]);const ze=(Te.won?6e4:0)+Te.captured*200+Te.stolen*280+Te.stolenSilos*360;let We=-1;const Fe=m.vertexToFaces[fe];for(let Ie=0;Ie<Fe.length&&We===-1;Ie++){const je=Fe[Ie];if(C[je]!==-1||x[je])continue;const qe=m.faceVertices[je];let at=-1,bt=0;for(let Ye=0;Ye<qe.length;Ye++)A[qe[Ye]]!==o&&(at=qe[Ye],bt++);bt===1&&at!==-1&&A[at]===-1&&!O.has(at)&&(We=at)}if(We!==-1&&ze+500>ae)ae=ze+500,te=We;else{const Ie=i1(m,A,C,L,R,j,[fe],Te.captured,Te.capturedList,E,d,x,b);Ie!==-1&&ze>ae&&(ae=ze,te=Ie)}}}if(!xe){const Te=new Set(V),ze=m.vertexNeighbors[fe];for(let We=0;We<ze.length;We++){const Fe=ze[We];A[Fe]===-1&&dt(m,Fe,j,A)>=1&&Te.add(Fe)}for(const We of Te){const Fe=vn(m,A,C,L,R,j,[fe,We],E,d,x,b);if(Fe.won||Fe.captured>=4||Fe.stolenSilos>=1){const Ie=vn(m,A,C,L,R,j,[We],E,d,x,b).captured;if(!Fe.won&&Fe.stolenSilos===0&&Fe.captured<Ie+3)continue;const je=(Fe.won?5e4:0)+Fe.captured*180+Fe.stolen*240+Fe.stolenSilos*360;ie.add(We);for(let qe=0;qe<Fe.capturedList.length;qe++)de.add(Fe.capturedList[qe]);je>Y&&(Y=je,X=We)}}}}const se=xu(m,A,C,L,R,j,E,null,d,x,b,110);if(se&&(se.res.won||se.res.captured>=3||se.res.stolen>=1||se.res.stolenSilos>=1)){const fe=(se.res.won?42e3:0)+se.res.captured*175+se.res.stolen*255+se.res.stolenSilos*360;ie.add(se.v1),ie.add(se.v2);for(let ze=0;ze<se.res.capturedList.length;ze++)de.add(se.res.capturedList[ze]);const Ee=dt(m,se.v1,o,A)*2+dt(m,se.v1,j,A),xe=dt(m,se.v2,o,A)*2+dt(m,se.v2,j,A),Te=Ee>=xe?se.v1:se.v2;fe>Y&&(Y=fe,X=Te)}}const Ae=q!==-1||ae>=6e4||Y>=4e4,Z=Ka(i,m,A,C,L,R,o,M,E,S,x,b,!1,Ae,de.size>0?de:null,d);if(Z)return Z;if(q!==-1)return q;if(M>=2)for(let j=0;j<P.length;j++){const V=P[j];if(dt(m,V,o,A)<2)continue;if(vn(m,A,C,L,R,o,[V],E,d,x,b).won)return V}const Ce=M>=2?xu(m,A,C,L,R,o,E,O,d,x,b,130):null;if(Ce&&Ce.res.won){const j=dt(m,Ce.v1,o,A),V=dt(m,Ce.v2,o,A);return j>=V?Ce.v1:Ce.v2}const me=M>=3?n1(m,A,C,L,R,o,E,O,d,x,b,90):null;if(me&&me.res.won)return me.v1;if(te!==-1&&(ae>=6e4||!W||G<ae*.92))return te;if(X!==-1&&Y>=4e4&&!O.has(X))return X;if(F!==-1&&W&&(W.captured>=2||W.stolen>=1)&&G>=120)return X!==-1&&M===1&&Y>G*1.35&&!O.has(X)?X:F;if(Ce&&(Ce.res.captured>=3||Ce.res.stolen>=1)&&Ce.ev>=360&&(!W||Ce.ev>G*1.75)){const j=dt(m,Ce.v1,o,A),V=dt(m,Ce.v2,o,A);return j>=V?Ce.v1:Ce.v2}if(me&&me.ev>=480&&(!W||me.ev>G*2.3))return me.v1;const Q=T<=2?B>=.84||z===0:B>=.84;if(M>=2){let j=-1,V=0;for(let se=0;se<P.length;se++){const fe=P[se];if(dt(m,fe,o,A)<2)continue;const Ee=vn(m,A,C,L,R,o,[fe],E,d,x,b);if(Ee.captured===0||!(Ee.captured>=2||Ee.stolen>=1)&&!Q)continue;const Te=Ys(m,Ee,o,C,R,E);Te>=105&&Te>V&&(V=Te,j=fe)}if(j!==-1&&(!W||V>G*1.15))return j}if(X!==-1&&Y>=330&&!O.has(X)&&(!W||G<Y*.85))return X;if(F!==-1&&G>=95)return F;if(h&&h.length>0){const j=new Set;for(let V=0;V<h.length;V++){const{face:se,turn:fe}=h[V];if(u===fe)j.add(se);else if(u===fe+1){const Ee=m.faceNeighbors[se];for(let xe=0;xe<Ee.length;xe++){const Te=Ee[xe].neighbor;!m.faceIsPentagon[Te]&&!x[Te]&&j.add(Te)}}}for(const V of j){if(C[V]!==-1||x[V])continue;const se=m.faceVertices[V],fe=[];let Ee=!0;for(let xe=0;xe<se.length;xe++){const Te=se[xe];if(A[Te]!==o){if(A[Te]!==-1||O.has(Te)){Ee=!1;break}fe.push(Te)}}if(Ee&&fe.length>0&&fe.length<=M)return fe[0]}}const le=_-I.length>_*.6,Se=Math.max(8,T*2)*(le?1:2);if(p>=Se){let j=-1,V=-1;for(let se=0;se<I.length;se++){const fe=I[se];if(O.has(fe))continue;const Ee=dt(m,fe,o,A);Ee>=V&&(V=Ee,j=fe)}if(j!==-1)return j}if(z===0&&U<5&&B<.38){let j=-1,V=-1/0;for(let se=0;se<y;se++){if(C[se]!==-1||x[se])continue;const fe=m.faceVertices[se];let Ee=0,xe=0;const Te=[];for(let Fe=0;Fe<fe.length;Fe++){const Ie=A[fe[Fe]];Ie===-1?O.has(fe[Fe])||Te.push(fe[Fe]):Ie===o?Ee++:xe++}if(xe>0||Te.length===0)continue;const We=(m.faceIsPentagon[se]&&L[se]?62:20)+Ee*48-Te.length*10;for(let Fe=0;Fe<Te.length;Fe++){const Ie=Te[Fe],je=dt(m,Ie,o,A);let qe=0;const at=m.vertexNeighbors[Ie];for(let Ye=0;Ye<at.length;Ye++)A[at[Ye]]!==-1&&A[at[Ye]]!==o&&qe++;const bt=We+je*26-qe*15+g()*.5;bt>V&&(V=bt,j=Ie)}}if(j!==-1)return j}const ge=[];for(let j=0;j<I.length;j++)O.has(I[j])||ge.push(I[j]);if(ge.length===0)return F!==-1?F:I[0];if(ge.length===1)return ge[0];const N=_<=100?14:_<=220?12:_<=360?10:8,D=[];for(let j=0;j<ge.length;j++){const V=ge[j];let se=0,fe=0,Ee=0;const xe=m.vertexNeighbors[V];for(let Fe=0;Fe<xe.length;Fe++){const Ie=xe[Fe],je=A[Ie];je===o?(se++,Bs(m,Ie,o,C)&&fe++):je!==-1&&Ee++}let Te=se*20+fe*10+Ee*18+(se>=2?30:0)+(Ee>=2?26:0);ie.has(V)&&(Te+=38);const ze=m.vertexToFaces[V];let We=0;for(let Fe=0;Fe<ze.length;Fe++){const Ie=ze[Fe];if(C[Ie]!==-1||x[Ie])continue;const je=m.faceVertices[Ie];let qe=0,at=0;for(let bt=0;bt<je.length;bt++){const Ye=A[je[bt]];Ye===o?qe++:Ye!==-1&&at++}if(qe>0&&at===0&&We++,qe>=je.length-2&&at===0?Te+=48:qe>0&&at===0?Te+=24+qe*8:at>=je.length-1&&qe===0?Te+=34:at>=je.length-2&&qe===0?Te+=16:qe===0&&at===0&&(Te+=12),m.faceIsPentagon[Ie]&&L[Ie]){const{ownAdj:bt,oppAdj:Ye}=Ec(m,Ie,o,C);bt===0&&at===0?Te+=20:bt>=2&&Ye===0&&(Te-=48)}}We>=2&&(Te+=18),Te+=g()*1.2,D.push({v:V,prior:Te})}D.sort((j,V)=>V.prior-j.prior);const $=Math.min(N,D.length),ne=new Int32Array($),ee=new Float64Array($);let ce=1/0,Me=-1/0;for(let j=0;j<$;j++)ne[j]=D[j].v,ee[j]=D[j].prior,ee[j]<ce&&(ce=ee[j]),ee[j]>Me&&(Me=ee[j]);const ye=new Float64Array($),K=Math.max(25,Me-ce);let ve=0;for(let j=0;j<$;j++){const V=Math.exp((ee[j]-Me)/K*2.2);ye[j]=V,ve+=V}for(let j=0;j<$;j++)ye[j]/=ve;const _e=_<=100?1800:_<=220?960:_<=360?420:180,re=Math.min(14,Math.max(6,Math.floor(_e/($*4)))),Le=Math.min(_,115),Ue=Math.max(3,M),we=new Float64Array($),Pe=new Int32Array($),be=d.remBuf,Re=1.65;let Oe=0;for(let j=0;j<_e;j++){let V=0;if(j<$*re)V=j%$;else{const Fe=Math.sqrt(Oe);let Ie=-1/0;for(let je=0;je<$;je++){const qe=Pe[je],at=qe>0?we[je]/qe:0,bt=Re*ye[je]*Fe/(1+qe),Ye=at+bt;Ye>Ie&&(Ie=Ye,V=je)}}const se=ne[V],fe=A.slice(),Ee=C.slice(),xe=L.slice(),Te=R.slice(),ze=Ya(m,fe,Ee,xe,Te,o,se,E,d,g,x);let We=0;if(ze.won)We=1.15;else{let Fe=0;for(let Ye=0;Ye<_;Ye++)fe[Ye]===-1&&(be[Fe++]=Ye);for(let Ye=Fe-1;Ye>0;Ye--){const Dt=Math.floor(g()*(Ye+1)),fn=be[Ye];be[Ye]=be[Dt],be[Dt]=fn}let Ie=o,je=Math.max(0,M-1+ze.bonus),qe=0,at=-1,bt=se;for(let Ye=0;Ye<Le&&qe<Fe;Ye++){for(je<=0&&(Ie=(Ie+1)%T,je=Ue);qe<Fe&&fe[be[qe]]!==-1;)qe++;if(qe>=Fe)break;let Dt=-1;if(bt!==-1&&g()<.78){const Nt=m.vertexNeighbors[bt];for(let Jt=0;Jt<Nt.length;Jt++){const Sn=Nt[Jt];if(fe[Sn]===-1&&dt(m,Sn,Ie,fe)>=2){Dt=Sn;break}}}if(Dt===-1){let Nt=qe,Jt=-1;const Sn=Math.min(Fe,qe+5);for(let Jn=qe;Jn<Sn;Jn++){const Hn=be[Jn];if(fe[Hn]!==-1)continue;const k=m.vertexNeighbors[Hn];let oe=0,he=0;for(let ue=0;ue<k.length;ue++){const ke=fe[k[ue]];ke===Ie?oe++:ke!==-1&&he++}const pe=oe>=2?3:he>=2?2:oe===1?1:0;if(pe>Jt&&(Jt=pe,Nt=Jn,pe===3))break}Dt=be[Nt],be[Nt]=be[qe],be[qe]=Dt,qe++}const fn=Ya(m,fe,Ee,xe,Te,Ie,Dt,E,d,g,x);if(bt=Dt,je=Math.max(0,je-1+fn.bonus),fn.won){at=Ie;break}}if(at===-1)for(let Ye=0;Ye<14;Ye++){let Dt=!1;for(let fn=0;fn<T&&!Dt;fn++){const Nt=(Ie+fn)%T;for(let Jt=0;Jt<y;Jt++){if(Ee[Jt]!==-1||x[Jt])continue;const Sn=m.faceVertices[Jt];let Jn=0,Hn=-1;for(let k=0;k<Sn.length;k++)fe[Sn[k]]===Nt?Jn++:Hn=Sn[k];if(Jn===Sn.length-1&&Hn!==-1){const k=fe[Hn];if(k!==-1&&Bs(m,Hn,k,Ee))continue;Ya(m,fe,Ee,xe,Te,Nt,Hn,E,d,g,x).won&&(at=Nt),Ie=(Nt+1)%T,Dt=!0;break}}}if(!Dt||at!==-1)break}if(at===o)We=1;else if(at!==-1)We=-1;else{let Ye=0;for(let Nt=0;Nt<T;Nt++)Nt!==o&&Te[Nt]>Ye&&(Ye=Te[Nt]);const Dt=Te[o]-Ye;We=Math.max(-1,Math.min(1,Dt/Math.max(6,E*.45)))*.7+(Dt>0?.3:Dt<0?-.3:0)}}we[V]+=We,Pe[V]++,Oe++}let He=0,Ne=-1/0;for(let j=0;j<$;j++){const V=Pe[j]>0?we[j]/Pe[j]:-2,se=Pe[j]/Oe*.08,fe=ye[j]*.04,Ee=V+se+fe;Ee>Ne&&(Ne=Ee,He=j)}return ne[He]}const r1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:o1},Symbol.toStringTag,{value:"Module"})),Za=new WeakMap,Mu=new WeakMap;function a1(i){if(!i||!i.faces||!i.vertices)return null;if(Za.has(i))return Za.get(i);const e=i.faces,t=e.length,n=i.vertices.length,s=new Array(t),o=new Uint8Array(t),r=Array.from({length:n},()=>[]),a=Array.from({length:n},()=>new Set),c=new Map;for(let p=0;p<t;p++){const v=e[p].indices,m=v.length;s[p]=Int32Array.from(v),o[p]=e[p].type==="pentagon"||m===5?1:0;for(let g=0;g<m;g++){const d=v[g],_=v[(g+1)%m];r[d].push(p),a[d].add(_),a[_].add(d);const y=d<_?d:_,x=d<_?_:d,S=y*1e4+x;let b=c.get(S);b?b[1]=p:(b=[p,-1,y,x],c.set(S,b))}}const l=r.map(p=>Int32Array.from(p)),f=a.map(p=>Int32Array.from(p)),h=Array.from({length:t},()=>[]);for(const[p,v,m,g]of c.values())v!==-1&&(h[p].push({neighbor:v,v1:m,v2:g}),h[v].push({neighbor:p,v1:m,v2:g}));const u={faceCount:t,fallout:new Set(i.fallout),vertexCount:n,faceVertices:s,faceIsPentagon:o,vertexToFaces:l,vertexNeighbors:f,faceNeighbors:h};return Za.set(i,u),u}function c1(i){let e=Mu.get(i);return e||(e={visited:new Uint8Array(i.faceCount),queue:new Int32Array(i.faceCount),compStarts:new Int32Array(i.faceCount),compSizes:new Int32Array(i.faceCount),compOrder:new Int32Array(i.faceCount),compFacesBuf:new Int32Array(i.faceCount),remBuf:new Int32Array(i.vertexCount),affBuf:new Uint8Array(i.faceCount)},Mu.set(i,e)),e}function ks(i,e,t,n){const s=i.vertexToFaces[e];for(let o=0;o<s.length;o++)if(n[s[o]]===t)return!0;return!1}function Mt(i,e,t,n){const s=i.vertexNeighbors[e];let o=0;for(let r=0;r<s.length;r++)n[s[r]]===t&&o++;return o}function Tc(i,e,t,n){let s=0,o=0;const r=i.faceNeighbors[e];for(let a=0;a<r.length;a++){const c=n[r[a].neighbor];c===t?s++:c!==-1&&o++}return{ownAdj:s,oppAdj:o}}function Ks(i,e,t,n,s,o){if(!e||e.captured===0)return-9999;if(e.won)return 1e5;let r=e.captured*115+e.stolen*135;for(let a=0;a<e.openedPentagons.length;a++){const c=e.openedPentagons[a],{ownAdj:l,oppAdj:f}=Tc(i,c,t,n),h=Un(50,110,65),u=(1+l*1.15-f*.7)*110,p=wt.BOMB*Math.max(0,u);r+=h-p,l>=2&&f===0&&(r-=l*85,(s[t]||0)>=o-5&&(r-=80))}return r}function Cn(i,e,t,n,s,o,r,a,c){const l=e.slice(),f=t.slice(),h=n.slice(),u=s.slice();let p=0,v=0;const m=[],g=[];let d=!1;const{faceCount:_,faceNeighbors:y,faceVertices:x,faceIsPentagon:S}=i,{visited:b,queue:T,compStarts:E,compSizes:M,compOrder:w,compFacesBuf:A}=c,C=_/2;for(let L=0;L<r.length;L++){const R=r[L];if(l[R]=o,Mt(i,R,o,l)<2)continue;b.fill(0);let I=0,P=0;for(let U=0;U<_;U++){if(b[U])continue;let z=0,B=0;for(T[B++]=U,b[U]=1;z<B;){const F=T[z++],G=y[F];for(let W=0;W<G.length;W++){const O=G[W];b[O.neighbor]||l[O.v1]===o&&l[O.v2]===o||(b[O.neighbor]=1,T[B++]=O.neighbor)}}if(B<C){const F=P;let G=0;for(let W=0;W<B;W++){const O=T[W];f[O]!==o&&(A[P++]=O,G++)}G>0&&(E[I]=F,M[I]=G,w[I]=I,I++)}}for(let U=1;U<I;U++){const z=w[U],B=M[z];let F=U-1;for(;F>=0&&M[w[F]]>B;)w[F+1]=w[F],F--;w[F+1]=z}for(let U=0;U<I;U++){const z=w[U],B=E[z],F=M[z];for(let G=0;G<F;G++){const W=A[B+G],O=f[W];if(O===o||i.fallout.has(W))continue;O!==-1&&(u[O]--,v++),u[o]++,p++,f[W]=o,g.push(W);const q=x[W];for(let te=0;te<q.length;te++)l[q[te]]=o;S[W]&&h[W]&&(h[W]=0,m.push(W))}if(u[o]>=a){d=!0;break}}if(d)break}return{captured:p,stolen:v,openedPentagons:m,capturedList:g,won:d,vo:l,fo:f}}function bu(i,e,t,n,s,o,r,a,c,l=140){const f=i.vertexCount,h=[],u=[];for(let m=0;m<f;m++){if(e[m]!==-1||a&&a.has(m))continue;const g=Mt(i,m,o,e);g>=2?h.push(m):g===1&&u.push(m)}let p=null,v=0;for(let m=0;m<h.length&&v<l;m++)for(let g=m+1;g<h.length&&v<l;g++){v++;const d=h[m],_=h[g],y=Cn(i,e,t,n,s,o,[d,_],r,c);if(y.captured>=2||y.stolen>=1||y.won){const x=Ks(i,y,o,t,s,r);(!p||x>p.ev)&&(p={v1:d,v2:_,res:y,ev:x})}}for(let m=0;m<u.length&&v<l;m++){const g=u[m],d=i.vertexNeighbors[g];for(let _=0;_<d.length&&v<l;_++){const y=d[_];if(y<=g||e[y]!==-1||a&&a.has(y)||Mt(i,y,o,e)<1)continue;v++;const x=Cn(i,e,t,n,s,o,[g,y],r,c);if(x.captured>=2||x.stolen>=1||x.won){const S=Ks(i,x,o,t,s,r);(!p||S>p.ev)&&(p={v1:g,v2:y,res:x,ev:S})}}}return p}function l1(i,e,t,n,s,o,r,a,c,l=90){const f=i.vertexCount,h=[];for(let m=0;m<f;m++)e[m]===-1&&(a&&a.has(m)||Mt(i,m,o,e)>=1&&h.push(m));let u=null,p=0;const v=new Set;for(let m=0;m<h.length&&p<l;m++){const g=h[m],d=i.vertexNeighbors[g];for(let _=0;_<d.length&&p<l;_++){const y=d[_];if(e[y]!==-1||a&&a.has(y))continue;const x=i.vertexNeighbors[y];for(let S=0;S<x.length&&p<l;S++){const b=x[S];if(b===g||e[b]!==-1||a&&a.has(b)||Mt(i,b,o,e)<1)continue;let T=g,E=y,M=b;if(T>E){const C=T;T=E,E=C}if(E>M){const C=E;E=M,M=C}if(T>E){const C=T;T=E,E=C}const w=(T*1e3+E)*1e3+M;if(v.has(w))continue;v.add(w),p++;const A=Cn(i,e,t,n,s,o,[g,y,b],r,c);if(A.won||A.captured>=4||A.captured>=3&&A.stolen>=1){const C=Ks(i,A,o,t,s,r);(!u||C>u.ev)&&(u={v1:g,v2:y,v3:b,res:A,ev:C})}}}}return u}function f1(i,e,t,n,s,o,r,a,c,l,f){const h=new Set;for(let v=0;v<c.length;v++){const m=i.faceVertices[c[v]];for(let g=0;g<m.length;g++){const d=m[g];e[d]===o&&!ks(i,d,o,t)&&h.add(d)}}for(let v=0;v<r.length;v++){const m=i.vertexNeighbors[r[v]];for(let g=0;g<m.length;g++){const d=m[g];e[d]===o&&!ks(i,d,o,t)&&h.add(d)}}let u=-1,p=0;for(const v of h){const m=e.slice();m[v]=-1;const g=Cn(i,m,t,n,s,o,r,l,f),d=a-g.captured;d>p&&(p=d,u=v)}return u}function Ja(i,e,t,n,s,o,r,a,c,l){if(e[r]=o,Mt(i,r,o,e)<2)return{bonus:0,won:!1};const{faceCount:f,faceNeighbors:h,faceVertices:u,faceIsPentagon:p,vertexToFaces:v}=i,{visited:m,queue:g,compStarts:d,compSizes:_,compOrder:y,compFacesBuf:x,affBuf:S}=c;m.fill(0);const b=f/2;let T=0,E=0;for(let w=0;w<f;w++){if(m[w])continue;let A=0,C=0;for(g[C++]=w,m[w]=1;A<C;){const L=g[A++],R=h[L];for(let I=0;I<R.length;I++){const P=R[I];m[P.neighbor]||e[P.v1]===o&&e[P.v2]===o||(m[P.neighbor]=1,g[C++]=P.neighbor)}}if(C<b){const L=E;let R=0;for(let I=0;I<C;I++){const P=g[I];t[P]!==o&&(x[E++]=P,R++)}R>0&&(d[T]=L,_[T]=R,y[T]=T,T++)}}for(let w=1;w<T;w++){const A=y[w],C=_[A];let L=w-1;for(;L>=0&&_[y[L]]>C;)y[L+1]=y[L],L--;y[L+1]=A}let M=0;for(let w=0;w<T;w++){const A=y[w],C=d[A],L=_[A];for(let R=0;R<L;R++){const I=x[C+R],P=t[I];if(P===o||i.fallout.has(I))continue;P!==-1&&s[P]--,s[o]++,t[I]=o;const U=u[I];for(let z=0;z<U.length;z++)e[U[z]]=o;if(p[I]&&n[I]){n[I]=0;const z=Xr({rng:l});if(M+=z.moveDelta,z.type==="BOMB"){S.fill(0),S[I]=1;for(let B=0;B<U.length;B++){const F=U[B];if(e[F]!==-1){e[F]=-1;const G=v[F];for(let W=0;W<G.length;W++)S[G[W]]=1}}for(let B=0;B<f;B++)S[B]&&t[B]!==-1&&(s[t[B]]--,t[B]=-1)}}}if(s[o]>=a)return{bonus:M,won:!0}}return{bonus:M,won:!1}}function u1(i,e,t,n,s,o,r,a,c,l,f){if(r>=2){let p=-1,v=-1/0;for(let m=0;m<c.length;m++){const g=c[m];if(Mt(i,g,o,e)<2)continue;const d=Cn(i,e,t,n,s,o,[g],a,l);if(d.captured>0){const _=Ks(i,d,o,t,s,a);_>v&&(v=_,p=g)}}if(p!==-1)return p}let h=c[0],u=-1/0;for(let p=0;p<c.length;p++){const v=c[p],m=e[v],g=Mt(i,v,o,e),d=Mt(i,v,m,e);let _=g*10+f()*14;r===1?_-=d>=2?45:d*8:_+=d*5;const y=i.vertexToFaces[v];for(let x=0;x<y.length;x++){const S=y[x];if(t[S]!==-1)continue;const b=i.faceVertices[S];let T=0,E=0;for(let M=0;M<b.length;M++)e[b[M]]===o?T++:e[b[M]]===m&&E++;T===b.length-1&&(_+=r>=2?85:-25),E===b.length-1&&(_+=35)}_>u&&(u=_,h=v)}return h}function h1(i){const e=Zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o=null,playerId:r,movesRemaining:a=1,players:c=[],scores:l=[],rng:f=null}=i||{},h=a1(t);if(!h)return-1;const u=typeof f=="function"?f:Math.random,p=c1(h),v=h.vertexCount,m=h.faceCount,g=Math.max(2,c.length||l.length||2),d=Math.floor((m-h.fallout.size)/g)+1,_=Math.max(1,a|0),y=new Int8Array(v).fill(-1);if(n)for(const[K,ve]of n)K>=0&&K<v&&(y[K]=ve);const x=new Int8Array(m).fill(-1);if(s)for(const[K,ve]of s)K>=0&&K<m&&(x[K]=ve);const S=new Uint8Array(m);for(let K=0;K<m;K++)h.faceIsPentagon[K]&&(o?S[K]=o.has(K)&&o.get(K)!==!1?1:0:S[K]=1);const b=new Int16Array(g);for(let K=0;K<g;K++)b[K]=l[K]||0;const T=[],E=[];let M=0,w=b[r];for(let K=0;K<v;K++){const ve=y[K];ve===-1?T.push(K):ve===r?M++:ks(h,K,ve,x)||E.push(K)}if(T.length===0&&E.length===0)return-1;if(T.length===0)return u1(h,y,x,S,b,r,_,d,E,p,u);if(T.length===1&&E.length===0)return T[0];const A=(v-T.length)/v;let C=-1,L=-1/0,R=null;const I=new Set;for(let K=0;K<T.length;K++){const ve=T[K];if(Mt(h,ve,r,y)<2)continue;const _e=Cn(h,y,x,S,b,r,[ve],d,p);if(_e.captured===0)continue;if(_e.won)return ve;const re=Ks(h,_e,r,x,b,d);re<25&&_e.openedPentagons.length>0&&_e.stolen===0&&I.add(ve),re>L&&(L=re,C=ve,R=_e)}let P=-1,U=-1,z=0,B=-1,F=0;const G=new Set;for(let K=0;K<g;K++){if(K===r)continue;const ve=[];for(let re=0;re<T.length;re++){const Le=T[re];if(Mt(h,Le,K,y)>=2){ve.push(Le);const Ue=Cn(h,y,x,S,b,K,[Le],d,p);if(Ue.captured===0)continue;G.add(Le),Ue.won&&(P=Le);let we=0;for(let Pe=0;Pe<Ue.openedPentagons.length;Pe++)Tc(h,Ue.openedPentagons[Pe],K,x).ownAdj<=1&&we++;if(Ue.captured>=2||Ue.stolen>=1||we>=1){const Pe=Ue.captured*185+Ue.stolen*270+we*165;Pe>F&&(F=Pe,B=Le)}}}for(let re=0;re<v;re++){if(y[re]!==r||ks(h,re,r,x))continue;const Le=Mt(h,re,K,y);if(Le<1)continue;let Ue=!1;if(Le>=2){const we=Cn(h,y,x,S,b,K,[re],d,p);if(we.won||we.captured>=3||we.stolen>=1){Ue=!0;const Pe=f1(h,y,x,S,b,K,[re],we.captured,we.capturedList,d,p);if(Pe!==-1){const be=(we.won?6e4:0)+we.captured*200+we.stolen*280;be>z&&(z=be,U=Pe)}}}if(!Ue){const we=new Set(ve),Pe=h.vertexNeighbors[re];for(let be=0;be<Pe.length;be++){const Re=Pe[be];y[Re]===-1&&Mt(h,Re,K,y)>=1&&we.add(Re)}for(const be of we){const Re=Cn(h,y,x,S,b,K,[re,be],d,p);if(Re.won||Re.captured>=4){const Oe=Cn(h,y,x,S,b,K,[be],d,p).captured;if(!Re.won&&Re.captured<Oe+3)continue;const He=(Re.won?5e4:0)+Re.captured*180+Re.stolen*240;G.add(be),He>F&&(F=He,B=be)}}}}const _e=bu(h,y,x,S,b,K,d,null,p,110);if(_e&&(_e.res.won||_e.res.captured>=3||_e.res.stolen>=1)){const re=(_e.res.won?42e3:0)+_e.res.captured*175+_e.res.stolen*255;G.add(_e.v1),G.add(_e.v2);const Le=Mt(h,_e.v1,r,y)*2+Mt(h,_e.v1,K,y),Ue=Mt(h,_e.v2,r,y)*2+Mt(h,_e.v2,K,y),we=Le>=Ue?_e.v1:_e.v2;re>F&&(F=re,B=we)}}if(P!==-1)return P;if(_>=2)for(let K=0;K<E.length;K++){const ve=E[K];if(Mt(h,ve,r,y)<2)continue;if(Cn(h,y,x,S,b,r,[ve],d,p).won)return ve}const W=_>=2?bu(h,y,x,S,b,r,d,I,p,130):null;if(W&&W.res.won){const K=Mt(h,W.v1,r,y),ve=Mt(h,W.v2,r,y);return K>=ve?W.v1:W.v2}const O=_>=3?l1(h,y,x,S,b,r,d,I,p,90):null;if(O&&O.res.won)return O.v1;if(U!==-1&&(z>=6e4||!R||L<z*.92))return U;if(C!==-1&&R&&(R.captured>=2||R.stolen>=1)&&L>=120)return B!==-1&&_===1&&F>L*1.35&&!I.has(B)?B:C;if(W&&(W.res.captured>=3||W.res.stolen>=1)&&W.ev>=360&&(!R||W.ev>L*1.75)){const K=Mt(h,W.v1,r,y),ve=Mt(h,W.v2,r,y);return K>=ve?W.v1:W.v2}if(O&&O.ev>=480&&(!R||O.ev>L*2.3))return O.v1;const q=g<=2?A>=.84||w===0:A>=.84;if(_>=2){let K=-1,ve=0;for(let _e=0;_e<E.length;_e++){const re=E[_e];if(Mt(h,re,r,y)<2)continue;const Le=Cn(h,y,x,S,b,r,[re],d,p);if(Le.captured===0||!(Le.captured>=2||Le.stolen>=1)&&!q)continue;const we=Ks(h,Le,r,x,b,d);we>=105&&we>ve&&(ve=we,K=re)}if(K!==-1&&(!R||ve>L*1.15))return K}if(B!==-1&&F>=330&&!I.has(B)&&(!R||L<F*.85))return B;if(C!==-1&&L>=95)return C;if(w===0&&M<5&&A<.38){let K=-1,ve=-1/0;for(let _e=0;_e<m;_e++){if(x[_e]!==-1)continue;const re=h.faceVertices[_e];let Le=0,Ue=0;const we=[];for(let Re=0;Re<re.length;Re++){const Oe=y[re[Re]];Oe===-1?I.has(re[Re])||we.push(re[Re]):Oe===r?Le++:Ue++}if(Ue>0||we.length===0)continue;const be=(h.faceIsPentagon[_e]&&S[_e]?62:20)+Le*48-we.length*10;for(let Re=0;Re<we.length;Re++){const Oe=we[Re],He=Mt(h,Oe,r,y);let Ne=0;const j=h.vertexNeighbors[Oe];for(let se=0;se<j.length;se++)y[j[se]]!==-1&&y[j[se]]!==r&&Ne++;const V=be+He*26-Ne*15+u()*.5;V>ve&&(ve=V,K=Oe)}}if(K!==-1)return K}const te=[];for(let K=0;K<T.length;K++)I.has(T[K])||te.push(T[K]);if(te.length===0)return C!==-1?C:T[0];if(te.length===1)return te[0];const ae=v<=100?14:v<=220?12:v<=360?10:8,X=[];for(let K=0;K<te.length;K++){const ve=te[K];let _e=0,re=0,Le=0;const Ue=h.vertexNeighbors[ve];for(let Re=0;Re<Ue.length;Re++){const Oe=Ue[Re],He=y[Oe];He===r?(_e++,ks(h,Oe,r,x)&&re++):He!==-1&&Le++}let we=_e*20+re*10+Le*18+(_e>=2?30:0)+(Le>=2?26:0);G.has(ve)&&(we+=38);const Pe=h.vertexToFaces[ve];let be=0;for(let Re=0;Re<Pe.length;Re++){const Oe=Pe[Re];if(x[Oe]!==-1)continue;const He=h.faceVertices[Oe];let Ne=0,j=0;for(let V=0;V<He.length;V++){const se=y[He[V]];se===r?Ne++:se!==-1&&j++}if(Ne>0&&j===0&&be++,Ne>=He.length-2&&j===0?we+=48:Ne>0&&j===0?we+=24+Ne*8:j>=He.length-1&&Ne===0?we+=34:j>=He.length-2&&Ne===0?we+=16:Ne===0&&j===0&&(we+=12),h.faceIsPentagon[Oe]&&S[Oe]){const{ownAdj:V,oppAdj:se}=Tc(h,Oe,r,x);V===0&&j===0?we+=20:V>=2&&se===0&&(we-=48)}}be>=2&&(we+=18),we+=u()*1.2,X.push({v:ve,prior:we})}X.sort((K,ve)=>ve.prior-K.prior);const Y=Math.min(ae,X.length),ie=new Int32Array(Y),de=new Float64Array(Y);let Ae=1/0,Z=-1/0;for(let K=0;K<Y;K++)ie[K]=X[K].v,de[K]=X[K].prior,de[K]<Ae&&(Ae=de[K]),de[K]>Z&&(Z=de[K]);const Ce=new Float64Array(Y),me=Math.max(25,Z-Ae);let Q=0;for(let K=0;K<Y;K++){const ve=Math.exp((de[K]-Z)/me*2.2);Ce[K]=ve,Q+=ve}for(let K=0;K<Y;K++)Ce[K]/=Q;const le=v<=100?1800:v<=220?960:v<=360?420:180,Se=Math.min(14,Math.max(6,Math.floor(le/(Y*4)))),ge=Math.min(v,115),N=Math.max(3,_),D=new Float64Array(Y),$=new Int32Array(Y),ne=p.remBuf,ee=1.65;let ce=0;for(let K=0;K<le;K++){let ve=0;if(K<Y*Se)ve=K%Y;else{const Re=Math.sqrt(ce);let Oe=-1/0;for(let He=0;He<Y;He++){const Ne=$[He],j=Ne>0?D[He]/Ne:0,V=ee*Ce[He]*Re/(1+Ne),se=j+V;se>Oe&&(Oe=se,ve=He)}}const _e=ie[ve],re=y.slice(),Le=x.slice(),Ue=S.slice(),we=b.slice(),Pe=Ja(h,re,Le,Ue,we,r,_e,d,p,u);let be=0;if(Pe.won)be=1.15;else{let Re=0;for(let se=0;se<v;se++)re[se]===-1&&(ne[Re++]=se);for(let se=Re-1;se>0;se--){const fe=Math.floor(u()*(se+1)),Ee=ne[se];ne[se]=ne[fe],ne[fe]=Ee}let Oe=r,He=Math.max(0,_-1+Pe.bonus),Ne=0,j=-1,V=_e;for(let se=0;se<ge&&Ne<Re;se++){for(He<=0&&(Oe=(Oe+1)%g,He=N);Ne<Re&&re[ne[Ne]]!==-1;)Ne++;if(Ne>=Re)break;let fe=-1;if(V!==-1&&u()<.78){const xe=h.vertexNeighbors[V];for(let Te=0;Te<xe.length;Te++){const ze=xe[Te];if(re[ze]===-1&&Mt(h,ze,Oe,re)>=2){fe=ze;break}}}if(fe===-1){let xe=Ne,Te=-1;const ze=Math.min(Re,Ne+5);for(let We=Ne;We<ze;We++){const Fe=ne[We];if(re[Fe]!==-1)continue;const Ie=h.vertexNeighbors[Fe];let je=0,qe=0;for(let bt=0;bt<Ie.length;bt++){const Ye=re[Ie[bt]];Ye===Oe?je++:Ye!==-1&&qe++}const at=je>=2?3:qe>=2?2:je===1?1:0;if(at>Te&&(Te=at,xe=We,at===3))break}fe=ne[xe],ne[xe]=ne[Ne],ne[Ne]=fe,Ne++}const Ee=Ja(h,re,Le,Ue,we,Oe,fe,d,p,u);if(V=fe,He=Math.max(0,He-1+Ee.bonus),Ee.won){j=Oe;break}}if(j===-1)for(let se=0;se<14;se++){let fe=!1;for(let Ee=0;Ee<g&&!fe;Ee++){const xe=(Oe+Ee)%g;for(let Te=0;Te<m;Te++){if(Le[Te]!==-1)continue;const ze=h.faceVertices[Te];let We=0,Fe=-1;for(let Ie=0;Ie<ze.length;Ie++)re[ze[Ie]]===xe?We++:Fe=ze[Ie];if(We===ze.length-1&&Fe!==-1){const Ie=re[Fe];if(Ie!==-1&&ks(h,Fe,Ie,Le))continue;Ja(h,re,Le,Ue,we,xe,Fe,d,p,u).won&&(j=xe),Oe=(xe+1)%g,fe=!0;break}}}if(!fe||j!==-1)break}if(j===r)be=1;else if(j!==-1)be=-1;else{let se=0;for(let xe=0;xe<g;xe++)xe!==r&&we[xe]>se&&(se=we[xe]);const fe=we[r]-se;be=Math.max(-1,Math.min(1,fe/Math.max(6,d*.45)))*.7+(fe>0?.3:fe<0?-.3:0)}}D[ve]+=be,$[ve]++,ce++}let Me=0,ye=-1/0;for(let K=0;K<Y;K++){const ve=$[K]>0?D[K]/$[K]:-2,_e=$[K]/ce*.08,re=Ce[K]*.04,Le=ve+_e+re;Le>ye&&(ye=Le,Me=K)}return ie[Me]}const d1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:h1},Symbol.toStringTag,{value:"Module"})),ct=-1,Ds=1e5,p1=[54,46,31,19,10,4.6,1.8,.6,.2];function xi(i,e,t){return i>0&&e===0&&p1[t]||0}function m1(i,e){return e.value-i.value||i.vertex-e.vertex}function g1(i,e){const{connectivity:t,faceOwners:n,vertexOwners:s,fallout:o,silos:r,scores:a,players:c,mysteryBoxData:l,movesRemaining:f,playerId:h}=i,u=ft(t),p=e.type==="nuke",v=Math.floor((u.faceCount-o.size-1)/c.length)+1;if(p&&a[h]>=v)return e;const m=p?null:pi(i,h),g=p?u.faceVertices.keys():m.keys();let d=e,_=-1/0;for(const y of new Set([e.target,...g])){const x=p?n.get(y):s.get(y);if(x===h||p&&(o.has(y)||a.some((C,L)=>L!==h&&C-+(L===x)>=v)))continue;const S=p?u.faceVertices[y].filter(C=>s.has(C)):qr(i,m,y),b=new Set(S),T=p&&x!==void 0?3+a[x]/u.faceCount+(r.has(y)?5:0):0,E=S.reduce((C,L)=>C+(s.get(L)===h?-1.6:1),T);let M=0;const w=new Set(S.filter(C=>s.get(C)!==h).flatMap(C=>u.vertexToFaces[C]));for(const C of w){const L=n.get(C);if(o.has(C)||L===h||p&&C===y)continue;let R=0,I=!1;for(const z of u.faceVertices[C])b.has(z)||!s.has(z)?R++:s.get(z)!==h&&(I=!0);if(I||R>f)continue;const P=(l==null?void 0:l.has(C))&&l.get(C)!==!1,U=4-.75*(R-1)+(L!==void 0?2:0)+(r.has(C)?3:0);M=Math.max(M,U*(P?1-wt.BOMB:1))}const A=E+M;A>_&&(_=A,d={...e,target:y})}return d}class v1{constructor(e,t){var a,c,l;this.graph=e,this.me=t.playerId;const n=e.faceCount<=42;this.landValue=n?190:100,this.lockValue=n?9:7,this.rivalWeight=n?.78:.73,this.boxReward=n?Un(25,65,35):Un(15,35,20),this.firstLandValue=n?20:0,this.threatWeight=n?.8:1,this.captureTempo=n?8:0,this.players=((a=t.players)==null?void 0:a.length)||((c=t.scores)==null?void 0:c.length)||2,this.threshold=Math.floor((e.faceCount-e.fallout.size)/this.players)+1;const s=3;if(this.replyMoves=Array.from({length:this.players},(f,h)=>{var u,p;return Math.min(3,Math.max(1,s-(((p=(u=t.players)==null?void 0:u[h])==null?void 0:p.nextTurnPenalty)||0)))}),this.boxes=Uint8Array.from(e.faceIsPentagon,(f,h)=>f&&(!t.mysteryBoxData||t.mysteryBoxData.has(h)&&t.mysteryBoxData.get(h)!==!1)),(l=t.scores)!=null&&l.length&&t.scores.every(f=>f===0)&&t.turnsSinceCapture>=6){const f=h=>t.vertexOwners.has(h)&&t.vertexOwners.get(h)!==this.me;this.openingWeights=e.faceVertices.map((h,u)=>e.fallout.has(u)?0:h.some(f)?.25:h.some(p=>e.vertexNeighbors[p].some(f))?.75:2.5)}this.visited=new Uint16Array(e.faceCount),this.queue=new Int32Array(e.faceCount),this.visit=0,this.blastFaces=e.faceVertices.map((f,h)=>this.boxes[h]?[...new Set(f.flatMap(u=>e.vertexToFaces[u]))]:[]);const o=Math.min(1,Math.max(.08,(t.budgetMs??100)/100)),r=Math.min(1,180/e.vertexCount)*Math.sqrt(o);this.width=Math.max(3,Math.round(19*r)),this.branch=Math.max(3,Math.round(14*r)),this.replies=Math.max(3,Math.round(13*r)),this.tacticalChecks=Math.max(12,Math.round(110*r)),this.noise=Float64Array.from({length:e.vertexCount},()=>{var f;return(((f=t.rng)==null?void 0:f.call(t))??0)*.06}),this.hints=new Float64Array(e.vertexCount)}captures(e,t){const{faceCount:n,faceNeighbors:s}=this.graph,{vertices:o,faces:r}=e,{queue:a,visited:c}=this;this.visit===65535&&(c.fill(0),this.visit=0);const l=++this.visit,f=[];for(let h=0;h<n;h++){if(c[h]===l)continue;a[0]=h,c[h]=l;let u=1;for(let v=0;v<u;v++)for(const m of s[a[v]])c[m.neighbor]===l||o[m.v1]===t&&o[m.v2]===t||(c[m.neighbor]=l,a[u++]=m.neighbor);if(2*u>=n)continue;const p=[];for(let v=0;v<u;v++)!this.graph.fallout.has(a[v])&&r[a[v]]!==t&&p.push(a[v]);p.length&&f.push({size:u,tiles:p})}return f.sort((h,u)=>h.size-u.size)}captureOutcome(e,t,n){let s=0,o=0,r=0,a=0,c=0,l=!1;const f=[];for(const p of n){for(const v of p.tiles){const m=e.faces[v];if(s++,f.push(v),m!==ct&&o++,m!==ct||!this.boxes[v])continue;c++;let g=1,d=0;for(const _ of this.blastFaces[v])e.faces[_]===t||_!==v&&f.includes(_)?g++:e.faces[_]!==ct&&d++;r+=this.boxReward+wt.BOMB*(75*d-125*g),a+=g}if(e.scores[t]+s>=this.threshold){l=!0;break}}const h=l&&e.scores[t]+s-a>=this.threshold,u=this.landValue*s+82*o+r;return{tiles:f,value:u,reward:r,winning:l,certain:h,risk:a,boxesOpened:c}}protection(e){const t=new Uint8Array(this.graph.vertexCount);for(let n=0;n<e.faces.length;n++){const s=e.faces[n];if(s!==ct)for(const o of this.graph.faceVertices[n])e.vertices[o]===s&&(t[o]=1)}return t}profile(e,t,n){var T;const{vertexCount:s,faceCount:o,faceVertices:r,vertexNeighbors:a}=this.graph,{vertices:c,faces:l,scores:f}=e,h=this.protection(e),u=new Float64Array(s),p=Float64Array.from(f,E=>E*this.landValue+(E>0?this.firstLandValue:0)),v=new Int8Array(this.players),m=new Int8Array(this.players),g=this.players===2?this.rivalWeight+.12:this.rivalWeight,d=n>1;let _=0,y=0;for(let E=0;E<s;E++){const M=c[E];if(M===ct)_++;else{p[M]+=13+(h[E]?this.lockValue:0);for(const A of a[E])A<E&&c[A]===M&&(p[M]+=3);y=Math.imul(y^E*17+M+1,73244475)}let w=0;for(const A of a[E])c[A]===t&&(w+=h[A]?1.3:1);u[E]=M===ct?13+3*w:9.36*g+(d?1.8*w-2:-6)}for(let E=0;E<o;E++){const M=l[E];if(M!==ct){y=Math.imul(y^E*17+M+1,295559667);continue}const w=r[E];v.fill(0),m.fill(0);let A=0,C=0;for(const W of w){const O=c[W];O!==ct&&(v[O]++,m[O]+=h[W],A++,C+=h[W])}const L=w.length+A,R=this.boxes[E]?1.2-.045*C:1,I=((T=this.openingWeights)==null?void 0:T[E])??1,P=v[t],U=xi(P,C-m[t],L-2*P);p[t]+=R*I*U;let z=I*(xi(P+1,C-m[t],L-2*P-1)-U),B=0;for(let W=0;W<this.players;W++){if(W===t||v[W]===0)continue;const O=v[W],q=C-m[W],te=L-2*O,ae=xi(O,q,te);if(p[W]+=R*ae,z+=g*(ae-xi(O,q,te+1)),O>m[W]){const X=ae-xi(O-1,q,te+1);for(const Y of w)c[Y]===W&&(u[Y]+=R*g*X)}B-=g*(xi(O,q,te-1)-ae)}const F=xi(P,C-m[t],L-2*P-1),G=xi(P+1,C-m[t],L-2*P-2);for(const W of w)c[W]===ct?u[W]+=R*z:c[W]!==t&&(u[W]+=R*(I*(F-U)+(d?.55*I*(G-F):.12*B)))}let x=0,S=0;for(let E=0;E<this.players;E++)E!==t&&(x=Math.max(x,p[E]),S+=p[E]);const b=p[t]-(this.rivalWeight-.11)*x-.11*S/(this.players-1);return{protectedPucks:h,priority:u,value:b,empty:_,signature:y}}degree(e,t,n){let s=0;for(const o of this.graph.vertexNeighbors[n])e[o]===t&&s++;return s}advance(e,t,n){const s=e.vertices.slice(),o=e.faces.slice(),r=e.scores.slice(),a=s[t];s[t]=a===ct?this.me:ct;const c=a===ct?e.steals:[...e.steals,{vertex:t,victim:a}];if(n)for(const u of n.tiles){const p=o[u];p!==ct&&r[p]--,r[this.me]++,o[u]=this.me;for(const v of this.graph.faceVertices[u])s[v]=this.me}const l=e.risk+((n==null?void 0:n.risk)||0),f=e.boxesOpened===0&&r[this.me]-l>=this.threshold,h=n!=null&&n.winning?f?1:(1-wt.BOMB)**Math.max(1,e.boxesOpened+n.boxesOpened):0;return{vertices:s,faces:o,scores:r,won:h,risk:l,steals:c,boxesOpened:e.boxesOpened+((n==null?void 0:n.boxesOpened)||0),boxValue:e.boxValue+((n==null?void 0:n.reward)||0),first:e.first===ct?t:e.first,tempo:e.tempo+(n?.015*n.value+this.captureTempo:0)}}refillDiscount(e){if(e.steals.length===0||e.scores[this.me]===0)return 0;let t;const n=new Uint8Array(this.players);for(const{vertex:o,victim:r}of e.steals)e.vertices[o]!==ct||e.scores[r]===0||n[r]>=this.replyMoves[r]||(t??(t=e.vertices.slice()),t[o]=r,n[r]++);if(!t)return 0;const s=this.profile({...e,vertices:t},this.me,0).value;return .72*Math.max(0,e.profile.value-s)}tactics(e,t,n,s,o,r){const{vertexNeighbors:a,vertexCount:c}=this.graph,{vertices:l}=e,f=new Int32Array(c).fill(ct),h=new Uint8Array(c),u=new Array(c),p=[],v=[],m=new Set;let g=0;for(let y=0;y<c;y++){if(l[y]!==t||f[y]!==ct)continue;const x=[y];f[y]=y;for(let S=0;S<x.length;S++)for(const b of a[x[S]])l[b]===t&&f[b]===ct&&(f[b]=y,x.push(b))}for(let y=0;y<c;y++)l[y]===t||s[y]||(h[y]=l[y]===ct?1:2,!(h[y]>n)&&(u[y]=a[y].map(x=>f[x]).filter(x=>x!==ct),u[y].length&&p.push(y)));const d=(y,x)=>{if(g>=o)return;const S=y.slice().sort((w,A)=>w-A).join(",");if(m.has(S))return;m.add(S),g++;const b=y.map(w=>l[w]);for(const w of y)l[w]=t;const T=this.captures(e,t);for(let w=0;w<y.length;w++)l[y[w]]=b[w];if(!T.length)return;const E=this.captureOutcome(e,t,T),M=E.value-15*(x-1)+(E.winning?E.certain?Ds:Ds*(1-wt.BOMB):0);v.push({holes:y,cost:x,value:M,outcome:E})},_=[];for(const y of p){const x=u[y];x.length<2||(new Set(x).size<x.length?d([y],h[y]):_.push(y))}if(n>=2){for(const y of p){if(g>=o)break;for(const x of a[y]){const S=h[y]+h[x];if(!(!u[x]||S>n)&&(x>y&&u[y].some(b=>u[x].includes(b))&&d([y,x],S),!(S>=n)))for(const b of a[x]){const T=S+h[b];b<=y||!u[b]||T>n||u[y].some(E=>u[b].includes(E))&&d([y,x,b],T)}}}for(let y=0;y<_.length&&g<o;y++){const x=_[y];for(let S=y+1;S<_.length&&g<o;S++){const b=_[S],T=h[x]+h[b];T<=n&&u[x].filter(E=>u[b].includes(E)).length>=2&&d([x,b],T)}}}return v.sort((y,x)=>x.value-y.value).slice(0,r)}actions(e,t,n){const{vertices:s}=e,o=[],r=this.captures(e,this.me).length>0;for(let a=0;a<s.length;a++){const c=s[a];if(c===this.me||t.protectedPucks[a])continue;let l=t.priority[a];n&&(l+=this.hints[a]+this.noise[a]);let f;if(c===ct&&(r||this.degree(s,this.me,a)>=2)){s[a]=this.me;const h=this.captures(e,this.me);s[a]=ct,h.length&&(f=this.captureOutcome(e,this.me,h),l+=f.value*.85,f.winning&&(l+=f.certain?Ds:Ds*(1-wt.BOMB)))}o.push({vertex:a,outcome:f,value:l})}return o.sort(m1).slice(0,this.branch)}prepareHints(e,t,n){const s=this.tactics(e,this.me,n,t,this.tacticalChecks,8);for(const r of s)for(const a of r.holes)this.hints[a]=Math.max(this.hints[a],Math.min(500,r.value*.47/r.cost));const o=new Float64Array(this.graph.vertexCount);for(let r=0;r<this.players;r++){if(r===this.me)continue;const a=this.tactics(e,r,this.replyMoves[r],t,this.tacticalChecks,8);for(const c of a){const l=Math.min(450,Math.max(0,c.value-57)*.55*this.threatWeight);for(const f of c.holes)e.vertices[f]===ct&&(o[f]=Math.max(o[f],l*.75));for(const f of c.outcome.tiles)for(const h of this.graph.faceVertices[f])e.vertices[h]===r&&!t[h]&&(o[h]=Math.max(o[h],l))}}for(let r=0;r<this.hints.length;r++)this.hints[r]+=o[r]}replyValue(e){let t=0;for(let n=0;n<this.players;n++){if(n===this.me)continue;const[s]=this.tactics(e,n,this.replyMoves[n],e.profile.protectedPucks,this.tacticalChecks,1);s&&(t=Math.max(t,s.outcome.winning?s.value*.95:Math.max(0,s.value-52)*.5*this.threatWeight+(e.scores[n]===0?this.firstLandValue*this.threatWeight:0)))}return t}endValue(e){if(e.won)return e.won*Ds;if(e.profile.empty>0)return null;const{vertices:t,faces:n}=e,{faceVertices:s}=this.graph,{protectedPucks:o}=e.profile;for(let c=0;c<n.length;c++){if(n[c]!==ct)continue;const l=s[c];let f=ct,h=ct,u=0,p=0,v=!1,m=!1;for(const g of l){const d=t[g];f===ct||f===d?(f=d,u++,v||(v=!o[g])):(h===ct||h===d)&&(h=d,p++,m||(m=!o[g]))}if(u===l.length-1&&p===1&&m||p===l.length-1&&u===1&&v)return null}let r=0;for(let c=0;c<this.players;c++)c!==this.me&&(r=Math.max(r,e.scores[c]));const a=e.scores[this.me]-r;return Math.sign(a)*Ds+a}choose(e,t){e.profile=this.profile(e,this.me,t);const n=e.vertices.findIndex((f,h)=>f!==this.me&&!e.profile.protectedPucks[h]);if(n===ct)return ct;this.prepareHints(e,e.profile.protectedPucks,t);let s=[e],o=[];for(let f=0;f<t;f++){const h=[];for(const v of s){const m=this.actions(v,v.profile,f===0);!m.length&&f>0&&o.push(v);for(const g of m){const d=this.advance(v,g.vertex,g.outcome);if(d.won===1)return d.first;d.profile=this.profile(d,this.me,t-f-1),d.end=d.profile.empty===0||d.won?this.endValue(d):null;const _=d.profile.value+d.boxValue+d.tempo+this.noise[d.first];d.value=d.end??_,f===t-1&&d.end===null&&(d.value-=this.refillDiscount(d)),d.rank=d.value+(t-f>1?.28*this.hints[d.first]:0),d.end!==null?o.push(d):h.push(d)}}if(!h.length)break;h.sort((v,m)=>m.rank-v.rank);const u=new Set,p=new Map;s=[];for(const v of h){const m=v.profile.signature,g=p.get(v.first)||0;if(!(u.has(m)||g>=Math.ceil(this.width/3))&&(u.add(m),p.set(v.first,g+1),s.push(v),s.length>=this.width))break}f===t-1&&(o=o.concat(s))}o.sort((f,h)=>h.value-f.value);let r=n,a=-1/0;const c=new Map;let l=0;for(const f of o){if(f.value<=a||l>=this.replies)break;const h=c.get(f.first)||0;if(h>=3)continue;c.set(f.first,h+1),l++;const u=f.end??f.value-this.replyValue(f);u>a&&(a=u,r=f.first)}return r}}function y1(i){var c;const e=Zn(i);if(e!==null)return typeof e=="object"?g1(i,e):e;const t=ft(i.connectivity);if(!t||t.vertexCount===0||t.faceCount===0)return ct;const n=new v1(t,i),s=new Int16Array(t.vertexCount).fill(ct),o=new Int16Array(t.faceCount).fill(ct),r=new Int16Array(n.players);for(const[l,f]of i.vertexOwners)s[l]=f;for(const[l,f]of i.faceOwners)o[l]=f,r[f]++;for(let l=0;l<r.length;l++)Number.isFinite((c=i.scores)==null?void 0:c[l])&&(r[l]=i.scores[l]);const a={vertices:s,faces:o,scores:r,steals:[],first:ct,risk:0,boxesOpened:0,boxValue:0,tempo:0};return n.choose(a,Math.min(4,Math.max(1,i.movesRemaining||1)))}const _1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:y1},Symbol.toStringTag,{value:"Module"})),Ur=200,Su=160,x1=.45,Ac=99,wu=(()=>{const i=new Float64Array(Ac+1);for(let e=1;e<Ac;e++)i[e]=e<=6?Su*Math.pow(x1,e):0;return i[0]=Su,i})(),Eu=1e6,Wn={myBeam:12,myLeaves:40,oppBeam:8,followBeam:6,ringCost:4,ringScale:.5,loopCap:140,stealPenalty:30},M1={myBeam:8,myLeaves:24,oppBeam:6,followBeam:4};function b1(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,scores:o,players:r}=e,a=(r==null?void 0:r.length)||(o==null?void 0:o.length)||2,c=new Int8Array(i.vertexCount).fill(-1);for(const[u,p]of t)c[u]=p;const l=new Int8Array(i.faceCount).fill(-1);for(const[u,p]of n)l[u]=p;const f=new Uint8Array(i.faceCount);for(let u=0;u<i.faceCount;u++)i.faceIsPentagon[u]&&(f[u]=!s||s.has(u)&&s.get(u)!==!1?1:0);const h=new Int16Array(a);for(let u=0;u<a;u++)h[u]=(o==null?void 0:o[u])||0;return{vo:c,fo:l,box:f,sc:h,ev:new Float64Array(a),winner:-1,np:a}}function Cc(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice(),ev:i.ev.slice(),winner:i.winner,np:i.np}}function zo(i,e,t,n){const s=i.vertexToFaces[t];for(let o=0;o<s.length;o++)if(e[s[o]]===n)return!0;return!1}function Tu(i,e,t,n,s){const o=i.faceVertices[n];let r=0;for(let a=0;a<o.length;a++){const c=e[o[a]];if(c!==s)if(c===-1)r+=1;else{if(zo(i,t,o[a],c))return Ac;r+=2}}return r}function td(i,e,t,n){if(e.fo[t]!==-1)return 0;let o=wu[Tu(i,e.vo,e.fo,t,n)];const r=e.np;let a=0;for(let c=0;c<r;c++)c!==n&&(a+=wu[Tu(i,e.vo,e.fo,t,c)]);return o-a/Math.max(1,r-1)}function Qa(i,e,t){if(e.winner>=0)return e.winner===t?Eu:-Eu;const n=e.np;let s=0,o=0;for(let r=0;r<n;r++)r===t?s+=Ur*e.sc[r]+e.ev[r]:o+=Ur*e.sc[r]+e.ev[r];s-=o/Math.max(1,n-1);for(let r=0;r<i.faceCount;r++)s+=td(i,e,r,t);return s}function Co(i,e,t,n){const s=i.vertexNeighbors[t];let o=0;for(let r=0;r<s.length;r++)e[s[r]]===n&&o++;return o}function al(i,e,t,n,s,o){const{vo:r,fo:a,sc:c}=e;if(r[n]=t,Co(i,r,n,t)<2)return 0;const l=i.faceCount,{visited:f,queue:h}=o;f.fill(0);const u=l/2,p=[];for(let m=0;m<l;m++){if(f[m])continue;let g=0,d=0;for(h[d++]=m,f[m]=1;g<d;){const _=h[g++],y=i.faceNeighbors[_];for(let x=0;x<y.length;x++){const S=y[x];f[S.neighbor]||r[S.v1]===t&&r[S.v2]===t||(f[S.neighbor]=1,h[d++]=S.neighbor)}}if(d<u){const _=[];for(let y=0;y<d;y++)a[h[y]]!==t&&_.push(h[y]);_.length&&p.push({size:d,faces:_})}}if(!p.length)return 0;p.sort((m,g)=>m.size-g.size);let v=0;for(const m of p){for(const g of m.faces){if(e.winner>=0)return v;const d=a[g];if(d===t||i.fallout.has(g))continue;d!==-1&&c[d]--,c[t]++,v++,a[g]=t;const _=i.faceVertices[g];for(let y=0;y<_.length;y++)r[_[y]]=t;if(i.faceIsPentagon[g]&&e.box[g]){e.box[g]=0;let y=0,x=0;const S=new Set;for(let b=0;b<_.length;b++)for(const T of i.vertexToFaces[_[b]]){if(T===g||S.has(T))continue;S.add(T);const E=a[T];E===t?y++:E!==-1&&x++}e.ev[t]+=Un(30,55,30)-wt.BOMB*Ur*(1+y-x)}}if(c[t]>=s)return e.winner=t,v}return v}function S1(i,e,t,n,s,o){return e.vo[n]===-1?al(i,e,t,n,s,o):(e.vo[n]=-1,0)}function Au(i,e,t,n){const s=i.vertexToFaces[t];let o=0;for(let r=0;r<s.length;r++)o+=td(i,e,s[r],n);return o}function Cu(i,e,t,n,s,o){const r=new Map;let a=0;const{vo:c}=e;for(let l=0;l<i.vertexCount&&a<o;l++){if(c[l]!==-1||Co(i,c,l,t)<1)continue;const f=i.vertexNeighbors[l];for(let h=0;h<f.length&&a<o;h++){const u=f[h];if(u<l||c[u]!==-1||Co(i,c,u,t)<1)continue;a++;const p=Cc(e);p.vo[l]=t;const v=al(i,p,t,u,n,s);if(v>=2||p.winner===t){const m=(p.winner===t?400:0)+v*55;r.set(l,Math.max(r.get(l)||0,m)),r.set(u,Math.max(r.get(u)||0,m))}}}return r}function ec(i,e,t,n,s){const{visited:o,queue:r}=s;o.fill(0);let a=0,c=0;r[c++]=n,o[n]=1;const l=i.faceCount/2;for(;a<c;){const f=r[a++],h=i.faceNeighbors[f];for(let u=0;u<h.length;u++){const p=h[u];if(!o[p.neighbor]&&!(e[p.v1]===t&&e[p.v2]===t)&&(o[p.neighbor]=1,r[c++]=p.neighbor,c>=l))return null}}return c<l?Array.from(r.subarray(0,c)):null}function Ru(i,e,t,n,s){const{vo:o,fo:r}=e,a=v=>o[v]===-1||o[v]!==t&&!zo(i,r,v,o[v]),c=new Uint8Array(i.vertexCount),l=[];for(let v=0;v<i.vertexCount;v++)a(v)&&Co(i,o,v,t)>=1&&(c[v]=1,l.push(v));const f=l.slice();for(const v of l)for(const m of i.vertexNeighbors[v])a(m)&&!c[m]&&(c[m]=1,f.push(m));if(f.length===0)return[];const h=o.slice();for(const v of f)h[v]=t;const u=new Uint8Array(i.faceCount),p=[];for(let v=0;v<i.faceCount;v++){if(u[v]||r[v]===t)continue;if(!ec(i,h,t,v,s)){u[v]=1;continue}const g=new Int16Array(i.vertexCount).fill(-1),d=[];for(const E of i.faceVertices[v])g[E]=0,d.push(E);for(let E=0;E<d.length;E++)for(const M of i.vertexNeighbors[d[E]])g[M]===-1&&(g[M]=g[d[E]]+1,d.push(M));const _=f.slice().sort((E,M)=>g[M]-g[E]||E-M),y=h.slice();for(const E of _){const M=y[E];y[E]=o[E],ec(i,y,t,v,s)||(y[E]=M)}const x=ec(i,y,t,v,s);if(!x){u[v]=1;continue}let S=0;for(const E of x)u[E]=1,r[E]!==t&&S++;const b=[];let T=0;for(const E of _)y[E]===t&&o[E]!==t&&(b.push(E),T+=o[E]===-1?1:2);S>=2&&b.length>0&&T<=n&&p.push({gain:S,cost:T,verts:b})}return p}function Pu(i,e,t,n){for(const s of i){if(s.gain<3)continue;const o=s.cost<=e,r=Ur*s.gain*(o?t:t*.4)/s.cost;for(const a of s.verts)r>(n.get(a)||0)&&n.set(a,r)}return n}function tc(i,e,t,n,s,o,r,a,c,l=!1){const f=t===s?1:-1;let h=[{st:e,seq:[],val:Qa(i,e,s),score:0,bsum:0,pen:0}];for(let u=0;u<n;u++){const p=[],v=new Set;for(const m of h){if(m.st.winner>=0){p.push(m);continue}const{st:g}=m,{vo:d,fo:_}=g,y=[];for(let S=0;S<i.vertexCount;S++){const b=d[S];let T=!1;if(b===t)continue;if(b!==-1){if(zo(i,_,S,b))continue;T=!0}const E=Au(i,g,S,s);let M,w=null;if(!T&&Co(i,d,S,t)>=2){const C=Cc(g);(al(i,C,t,S,r,a)>0||C.winner>=0)&&(w={st:C,val:Qa(i,C,s)})}if(w)M=f*w.val;else{d[S]=T?-1:t;const C=Au(i,g,S,s);d[S]=b,M=f*(m.val+C-E)}c&&c.has(S)&&(u===0||l)&&(M+=c.get(S));const A=T&&!(c&&c.has(S));A&&(M-=Wn.stealPenalty),y.push({v:S,key:M,exact:w,steal:A})}y.sort((S,b)=>b.key-S.key);const x=Math.min(o,y.length);for(let S=0;S<x;S++){const b=y[S];let T,E;b.exact?(T=b.exact.st,E=b.exact.val):(T=Cc(g),S1(i,T,t,b.v,r,a),E=Qa(i,T,s));const M=m.seq.concat(b.v).sort((C,L)=>C-L).join(",");if(v.has(M))continue;v.add(M);const w=m.pen+(b.steal?Wn.stealPenalty:0),A=m.bsum-(b.steal?Wn.stealPenalty:0)+(c&&c.has(b.v)&&(u===0||l)?c.get(b.v):0);p.push({st:T,seq:m.seq.concat(b.v),val:E,bsum:A,pen:w,score:f*E+A})}}if(!p.length)break;p.sort((m,g)=>g.score-m.score),h=p.slice(0,o*2)}return h.sort((u,p)=>p.score-u.score),h}function w1(i,e,t,n){let s=-1;for(let o=0;o<i.vertexCount;o++){if(e[o]===-1)return o;s===-1&&e[o]!==n&&!zo(i,t,o,e[o])&&(s=o)}return s}function E1(i){var C;const e=Zn(i);if(e)return e;const t=ft(i.connectivity);if(!t)return-1;const n=i.playerId,s=b1(t,i),o=w1(t,s.vo,s.fo,n);if(o===-1)return-1;const r=s.np,a=Math.floor((t.faceCount-t.fallout.size)/r)+1,c={visited:new Uint8Array(t.faceCount),queue:new Int32Array(t.faceCount)},l=Math.min(3,Math.max(1,i.movesRemaining||1)),f=3,u=t.vertexCount>100?M1:Wn,p=typeof i.rng=="function"?i.rng:Math.random,v=(C=i.players)!=null&&C.length?i.players.map(L=>L.id):Array.from({length:r},(L,R)=>R),m=v[(v.indexOf(n)+1)%v.length],g=3,d=Cu(t,s,n,a,c,Wn.loopCap),_=m!==n?Cu(t,s,m,a,c,Wn.loopCap):null,y=new Map(d);if(_)for(const[L,R]of _)y.set(L,(y.get(L)||0)+R*.6);const x=new Map;m!==n&&Pu(Ru(t,s,m,Wn.ringCost,c),g,Wn.ringScale,x);const S=Pu(Ru(t,s,n,Wn.ringCost+2,c),l,Wn.ringScale*.6,new Map);for(const[L,R]of x)y.set(L,(y.get(L)||0)+R*.5);for(const[L,R]of S)y.set(L,(y.get(L)||0)+R);const b=new Map(_||[]);for(const[L,R]of x)b.set(L,Math.max(b.get(L)||0,R));const T=tc(t,s,n,l,n,u.myBeam,a,c,y);if(!T.length||!T[0].seq.length)return o;let E=null;const M=T.slice(0,u.myLeaves);for(const L of M){if(L.st.winner===n)return L.seq[0];let R=L.val;if(m!==n&&L.st.winner<0){const I=tc(t,L.st,m,g,n,u.oppBeam,a,c,b,!0);if(I.length){let P=I[0];for(const U of I)U.val<P.val&&(P=U);if(R=P.val,u.followBeam>0&&P.st.winner<0){const U=tc(t,P.st,n,f,n,u.followBeam,a,c,null);U.length&&(R=U[0].val)}}}R-=L.pen,R+=p()*.01,(!E||R>E.val)&&(E={val:R,mv:L.seq[0]})}const w=E.mv;return s.vo[w]===-1||s.vo[w]!==n&&!zo(t,s.fo,w,s.vo[w])?w:o}const T1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:E1},Symbol.toStringTag,{value:"Module"}));function A1(i){const e=Zn(i);if(e)return e;const{connectivity:t,vertexOwners:n,faceOwners:s,playerId:o,mysteryBoxData:r,players:a=[],scores:c=[]}=i,l=ft(t);if(!l)return-1;const f=i.rng||(()=>.5),h=a.length||c.length||2,u=i.fallout||l.fallout,p=Math.floor((l.faceCount-u.size)/h)+1,v=Math.max(1,Math.min(3,i.movesRemaining||1)),m=Array.from({length:h},(R,I)=>c[I]||0),g=Array.from({length:l.vertexCount},()=>f()*.001),d=(R,I,P)=>{const U=R.get(P);return U!==void 0&&ln(l,P,U,I)},_=(R,I,P,U)=>!R.has(P)||R.get(P)!==U&&!d(R,I,P),y=(R,I,P)=>{if(!l.faceIsPentagon[R]||!r||!r.has(R)||r.get(R)===!1)return 0;const U=new Set;for(const F of l.faceVertices[R])for(const G of l.vertexToFaces[F])U.add(G);let z=0,B=0;for(const F of U)I.get(F)===P?z++:I.has(F)&&B++;return wt.BOMB*(z*1.1-B*.7)-Un(.15,.25,.15)};function x(R,I,P){let U=0;for(let z=0;z<l.faceCount;z++){if(u.has(z)||I.get(z)===P)continue;let B=0,F=0,G=0,W=0;for(const X of l.faceVertices[z]){const Y=R.get(X);Y===P?(B++,d(R,I,X)&&F++):Y!==void 0&&(G++,d(R,I,X)&&W++)}if(W)continue;const q=l.faceVertices[z].length-B+G;if(!B||q>5)continue;const te=[0,.78,.45,.25,.12,.055][q]||0,ae=.58+.42*F/B;U+=te*ae*(I.has(z)?1.4:1)*(l.faceIsPentagon[z]?1.06:1)}return U}function S(R,I,P,U){const z=[];for(let B=0;B<l.vertexCount;B++){if(!_(R,I,B,P))continue;const F=R.get(B);let G=g[B];if(F!==void 0){for(const W of l.vertexToFaces[B]){let O=0,q=0;for(const te of l.faceVertices[W])R.get(te)===P?O++:R.get(te)===F&&q++;G+=O*O*.1+q*q*.08}G-=.35}else{let W=0;for(const O of l.vertexNeighbors[B])R.get(O)===P&&W++;G+=W*.18+(W>=2?.25:0);for(const O of l.vertexToFaces[B]){if(u.has(O)||I.get(O)===P)continue;let q=0,te=0,ae=!1,X=0;for(const Y of l.faceVertices[O]){const ie=R.get(Y);ie===P?(q++,d(R,I,Y)&&X++):ie!==void 0&&(te++,d(R,I,Y)&&(ae=!0))}if(!ae){const Y=l.faceVertices[O].length-q+te,ie=[0,2.2,1.15,.59,.29,.15,.07][Y]||0;G+=ie*(.7+X*.12)*(I.has(O)?1.35:1),l.faceIsPentagon[O]&&Y>=3&&(G+=.08)}}}z.push({v:B,s:G})}return z.sort((B,F)=>F.s-B.s),z.slice(0,U).map(B=>B.v)}function b(R,I,P){const U=new Map(R.vo),z=new Map(R.fo),B=R.sc.slice();let F=R.bonus;if(U.has(P))U.delete(P);else{U.set(P,I);let G=0;for(const W of l.vertexNeighbors[P])U.get(W)===I&&G++;if(G>=2){const W=ut(l,U,z,I,[],u);for(const O of W.capturedFaces){const q=z.get(O);if(q!==I){F-=y(O,z,I),q!==void 0&&B[q]--,B[I]++,z.set(O,I);for(const te of l.faceVertices[O])U.set(te,I);if(B[I]>=p)break}}}}return{vo:U,fo:z,sc:B,bonus:F,first:R.first===void 0?P:R.first}}function T(R,I){let P=0;for(let U=0;U<h;U++)U!==I&&(P=Math.max(P,R.sc[U]));return R.sc[I]>=p?1e4+R.sc[I]:(R.sc[I]-m[I])*3.4+(Math.max(...m.filter((U,z)=>z!==I),0)-P)*2.5+x(R.vo,R.fo,I)+R.bonus}const E={vo:n,fo:s,sc:m,bonus:0},M=S(n,s,o,l.vertexCount);if(!M.length)return-1;const w=[];for(let R=0;R<h;R++)if(R!==o)for(let I=0;I<l.vertexCount;I++){if(!_(n,s,I,R))continue;let P=0;for(const F of l.vertexNeighbors[I])n.get(F)===R&&P++;if(P<2)continue;const U=ut(l,n,s,R,[I],u);if(!U.capturedFaces.length)continue;const B=(m[R]+U.capturedFaces.length>=p?1e3:0)+U.capturedFaces.length*2+U.stolenFaces.length*2;w.push({p:R,v:I,severity:B,faces:U.capturedFaces})}let A=[E],C=null;const L=l.vertexCount>400?8:14;for(let R=0;R<v;R++){const I=[];for(const P of A){const U=S(P.vo,P.fo,o,R?9:22);if(R===0){for(const z of w)_(P.vo,P.fo,z.v,o)&&!U.includes(z.v)&&U.push(z.v);for(let z=0;z<l.vertexCount;z++){if(!_(P.vo,P.fo,z,o))continue;let B=0;for(const F of l.vertexNeighbors[z])P.vo.get(F)===o&&B++;B>=2&&!U.includes(z)&&U.push(z)}}for(const z of U){const B=b(P,o,z);let F=T(B,o);if(R===v-1&&P.vo.has(z)&&(F-=.8),R===v-1&&F<1e4)for(const G of w){const W=B.vo.get(G.v);if(W===G.p||W!==void 0&&d(B.vo,B.fo,G.v))continue;const O=ut(l,B.vo,B.fo,G.p,[G.v],u),q=O.capturedFaces.length;q&&(F-=B.sc[G.p]+q>=p?900:Math.min(7,q*1.5+O.stolenFaces.length))}B.value=F+g[B.first],I.push(B),F>=1e4&&(!C||F>C.value)&&(C=B)}}if(!I.length)break;if(I.sort((P,U)=>U.value-P.value),A=I.slice(0,L),C)return C.first}return A.length&&A[0].first!==void 0?A[0].first:M[0]}const C1=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:A1},Symbol.toStringTag,{value:"Module"})),R1=Object.assign({"./bots/astra-6-2-high.js":ux,"./bots/astra-6-3-high.js":gx,"./bots/fable-5-2-high.js":Nx,"./bots/luna-6-high.js":Ox,"./bots/mythos-5-2-high.js":Qx,"./bots/neon-4-high.js":r1,"./bots/neon-old.js":d1,"./bots/sol-6-2-high.js":_1,"./bots/sonnet-5-5-high.js":T1,"./bots/terra-6-1-high.js":C1});k_(R1);const P1="2.0.3",L1={version:P1},cl=L1.version,ll="coastal-torpedoes-v1";class nd{constructor(){this.events=[],this.turnNumber=1,this.gameId=null,this.startedAt=null,this.config={},this.players=[],this.status="idle",this.summary=null,this._persistChain=Promise.resolve()}reset(e={},t=[]){const n=new Date().toISOString().replace(/[:.]/g,"-"),s=Math.random().toString(36).slice(2,8);this.gameId=`game_${n}_${s}`,this.startedAt=new Date().toISOString(),this.events=[],this.turnNumber=1,this.config={...e,version:cl,ruleset:ll},this.players=t.map(o=>({id:o.id,name:o.name,type:o.type,difficulty:o.difficulty||null,color:o.color&&typeof o.color.getHexString=="function"?`#${o.color.getHexString()}`:String(o.color||"")})),this.status="active",this.summary=null,this._persist({gameId:this.gameId,startedAt:this.startedAt,status:this.status,config:this.config,players:this.players,events:[]})}log(e,t,n=null,s={}){this.gameId||this.reset();const o={id:this.events.length+1,turn:this.turnNumber,timestamp:new Date,playerIndex:e?e.id:null,playerName:e?e.name:"System",action:t,targetIndex:n,details:s};this.events.unshift(o),console.log(`[LOG] Turn ${this.turnNumber}: ${o.playerName} - ${t}`,s);const r={gameId:this.gameId,status:t==="GAME_OVER"?"completed":this.status,event:{...o,timestamp:o.timestamp.toISOString()}};t==="GAME_OVER"&&(this.status="completed",this.summary=this._buildSummary(s),r.summary=this.summary),this._persist(r)}incrementTurn(){this.turnNumber++}getHistory(){return this.events}flush(){return this._persistChain}_buildSummary(e={}){const t=[...this.events].reverse(),n={};this.players.forEach(s=>{n[s.id]={name:s.name,type:s.type,difficulty:s.difficulty,places:0,takeovers:0,undos:0,captures:0,bombs:0,nukes:0,torpedoes:0,submarinesCaught:0,bonusMoves:0,penaltyMoves:0,passes:0,noMoves:0,turns:0}});for(const s of t){const o=s.playerIndex!==null?n[s.playerIndex]:null;if(o){if(s.action==="PLACE")o.places++;else if(s.action==="TAKEOVER")o.takeovers++;else if(s.action==="UNDO")o.undos++;else if(s.action==="CAPTURE_LAND")o.captures++;else if(s.action==="BOMB_TRIGGERED")o.bombs++;else if(s.action==="NUKE_STRIKE")o.nukes++;else if(s.action==="SUBMARINE_CAPTURED")o.submarinesCaught++;else if(s.action==="TORPEDO_STRIKE")o.torpedoes++;else if(s.action==="PASS")o.passes++;else if(s.action==="NO_MOVES")o.noMoves++;else if(s.action==="TURN_START")o.turns++;else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="BONUS"){const r=String(s.details.message||"").match(/\+(\d+)/);r&&(o.bonusMoves+=parseInt(r[1],10))}else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="PENALTY"){const r=String(s.details.message||"").match(/-(\d+)/);r&&(o.penaltyMoves+=parseInt(r[1],10))}}}return{winner:e.winner??-1,reason:e.reason,ties:e.ties||[],scores:e.scores||[],winThreshold:e.winThreshold,fallout:e.fallout??[],totalTurns:this.turnNumber,totalEvents:this.events.length,statsByPlayer:n}}_persist(e){}}function I1(){const i=new Ni({vertexColors:!0,roughness:.64}),e={value:0};return i.userData.clock=e,i.onBeforeCompile=t=>{t.uniforms.oceanTime=e,t.vertexShader=`varying mat3 seaBasis; varying vec3 coastPosition;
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
        `)},i}function D1(i){const e=new $n({transparent:!0,depthWrite:!1,side:rn,blending:wo,vertexShader:`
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
            }`});return new gt(new ps(i,96,64),e)}function id(i){const e={value:0},t=new $n({transparent:!0,depthWrite:!1,uniforms:{age:e},vertexShader:`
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
            }`}),n=new gt(new No(1.55,1.55),t);return n.rotation.x=-Math.PI/2,n.position.y=.028,n.visible=!1,i.add(n),s=>{n.visible=s>=0&&s<1,e.value=s}}class N1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),f=(3-Math.sqrt(3))/6,h=(c+l)*f,u=c-h,p=l-h,v=e-u,m=t-p;let g,d;v>m?(g=1,d=0):(g=0,d=1);const _=v-g+f,y=m-d+f,x=v-1+2*f,S=m-1+2*f,b=c&255,T=l&255,E=this.perm[b+this.perm[T]]%12,M=this.perm[b+g+this.perm[T+d]]%12,w=this.perm[b+1+this.perm[T+1]]%12;let A=.5-v*v-m*m;A<0?n=0:(A*=A,n=A*A*this.dot(this.grad3[E],v,m));let C=.5-_*_-y*y;C<0?s=0:(C*=C,s=C*C*this.dot(this.grad3[M],_,y));let L=.5-x*x-S*S;return L<0?o=0:(L*=L,o=L*L*this.dot(this.grad3[w],x,S)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a;const l=(e+t+n)*.3333333333333333,f=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(n+l),p=1/6,v=(f+h+u)*p,m=f-v,g=h-v,d=u-v,_=e-m,y=t-g,x=n-d;let S,b,T,E,M,w;_>=y?y>=x?(S=1,b=0,T=0,E=1,M=1,w=0):_>=x?(S=1,b=0,T=0,E=1,M=0,w=1):(S=0,b=0,T=1,E=1,M=0,w=1):y<x?(S=0,b=0,T=1,E=0,M=1,w=1):_<x?(S=0,b=1,T=0,E=0,M=1,w=1):(S=0,b=1,T=0,E=1,M=1,w=0);const A=_-S+p,C=y-b+p,L=x-T+p,R=_-E+2*p,I=y-M+2*p,P=x-w+2*p,U=_-1+3*p,z=y-1+3*p,B=x-1+3*p,F=f&255,G=h&255,W=u&255,O=this.perm[F+this.perm[G+this.perm[W]]]%12,q=this.perm[F+S+this.perm[G+b+this.perm[W+T]]]%12,te=this.perm[F+E+this.perm[G+M+this.perm[W+w]]]%12,ae=this.perm[F+1+this.perm[G+1+this.perm[W+1]]]%12;let X=.6-_*_-y*y-x*x;X<0?s=0:(X*=X,s=X*X*this.dot3(this.grad3[O],_,y,x));let Y=.6-A*A-C*C-L*L;Y<0?o=0:(Y*=Y,o=Y*Y*this.dot3(this.grad3[q],A,C,L));let ie=.6-R*R-I*I-P*P;ie<0?r=0:(ie*=ie,r=ie*ie*this.dot3(this.grad3[te],R,I,P));let de=.6-U*U-z*z-B*B;return de<0?a=0:(de*=de,a=de*de*this.dot3(this.grad3[ae],U,z,B)),32*(s+o+r+a)}noise4d(e,t,n,s){const o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let f,h,u,p,v;const m=(e+t+n+s)*c,g=Math.floor(e+m),d=Math.floor(t+m),_=Math.floor(n+m),y=Math.floor(s+m),x=(g+d+_+y)*l,S=g-x,b=d-x,T=_-x,E=y-x,M=e-S,w=t-b,A=n-T,C=s-E,L=M>w?32:0,R=M>A?16:0,I=w>A?8:0,P=M>C?4:0,U=w>C?2:0,z=A>C?1:0,B=L+R+I+P+U+z,F=r[B][0]>=3?1:0,G=r[B][1]>=3?1:0,W=r[B][2]>=3?1:0,O=r[B][3]>=3?1:0,q=r[B][0]>=2?1:0,te=r[B][1]>=2?1:0,ae=r[B][2]>=2?1:0,X=r[B][3]>=2?1:0,Y=r[B][0]>=1?1:0,ie=r[B][1]>=1?1:0,de=r[B][2]>=1?1:0,Ae=r[B][3]>=1?1:0,Z=M-F+l,Ce=w-G+l,me=A-W+l,Q=C-O+l,le=M-q+2*l,Se=w-te+2*l,ge=A-ae+2*l,N=C-X+2*l,D=M-Y+3*l,$=w-ie+3*l,ne=A-de+3*l,ee=C-Ae+3*l,ce=M-1+4*l,Me=w-1+4*l,ye=A-1+4*l,K=C-1+4*l,ve=g&255,_e=d&255,re=_&255,Le=y&255,Ue=a[ve+a[_e+a[re+a[Le]]]]%32,we=a[ve+F+a[_e+G+a[re+W+a[Le+O]]]]%32,Pe=a[ve+q+a[_e+te+a[re+ae+a[Le+X]]]]%32,be=a[ve+Y+a[_e+ie+a[re+de+a[Le+Ae]]]]%32,Re=a[ve+1+a[_e+1+a[re+1+a[Le+1]]]]%32;let Oe=.6-M*M-w*w-A*A-C*C;Oe<0?f=0:(Oe*=Oe,f=Oe*Oe*this.dot4(o[Ue],M,w,A,C));let He=.6-Z*Z-Ce*Ce-me*me-Q*Q;He<0?h=0:(He*=He,h=He*He*this.dot4(o[we],Z,Ce,me,Q));let Ne=.6-le*le-Se*Se-ge*ge-N*N;Ne<0?u=0:(Ne*=Ne,u=Ne*Ne*this.dot4(o[Pe],le,Se,ge,N));let j=.6-D*D-$*$-ne*ne-ee*ee;j<0?p=0:(j*=j,p=j*j*this.dot4(o[be],D,$,ne,ee));let V=.6-ce*ce-Me*Me-ye*ye-K*K;return V<0?v=0:(V*=V,v=V*V*this.dot4(o[Re],ce,Me,ye,K)),27*(f+h+u+p+v)}}const Lu=["bear","rabbit","deer"],U1=new H(0,1,0);function Iu(i){let e=0;for(let t=3;t<=i;t+=3+5*e)e++;return e}function O1(i,e){const t=new Map,n=ft(i.connectivity),s=new Set(e.values());let o=null;for(const r of s)Iu(r.faces.length)<2||!r.summit||r.summit.height<1.1||(!o||r.summit.height>o.summit.height)&&(o=r);for(const r of s){const a=Iu(r.faces.length);if(!a)continue;const c=r.faces.filter(v=>!i.silos.has(v)).sort((v,m)=>v-m),l=c.filter(v=>!r.peaks.has(v)&&!r.hills.has(v)),f=new Set;for(const v of c)for(const{neighbor:m}of n.faceNeighbors[v])!n.faceIsPentagon[m]&&!i.faceOwners.has(m)&&!i.fallout.has(m)&&!t.has(m)&&f.add(m);const h=Math.min(...r.faces),u=h+r.owner,p=[...f].sort((v,m)=>v-m);for(let v=0;v<a;v++){if(r===o&&v===1){t.set(r.summit.face,"eagle");continue}const m=a===1?h%4===0:v%2===1&&(u+Math.floor(v/2))%2===1,g=p.length&&(m||!l.length),d=g?p:l;if(!d.length)break;const _=g||r.owner%2?.55:.35,[y]=d.splice(Math.floor(d.length*_),1);t.set(y,g?"dolphin":Lu[(u+v)%Lu.length])}}return t}function F1(i,e,t,n,s){if(!e.size)return()=>{};const o=new Uo(new Oo(1,1),new Ni({roughness:.82,flatShading:!0}),e.size*24);o.castShadow=!0,o.frustumCulled=!1,i.add(o);const r=[];for(const[T,E]of e){const M=n[T],w=M.distanceTo(s.vertices[s.faces[T].indices[0]]),A=new Zt().setFromUnitVectors(U1,M.clone().normalize()),C={kind:E,face:T,center:M,radius:w,orientation:A,curve:t.get(T)};if(E==="dolphin"){const L=new hn;i.add(L),L.position.copy(M),L.quaternion.copy(A),L.scale.setScalar(w*.58),C.splash=id(L),C.anchor=L}r.push(C)}const a=new vt,c=new vt,l=new _t,f=new H,h=new Ge,u=16774877,p=1381402,v=6566175;let m;const g=(T,E,M,w,A,C,L,R=0,I=0,P=0)=>{c.position.set(T,E,M),c.rotation.set(R,P,I),c.scale.set(w,A,C),c.updateMatrix(),l.multiplyMatrices(a.matrix,c.matrix),o.setMatrixAt(m,l),o.setColorAt(m++,h.setHex(L))};function d(T){const E=T*5.4,M=.134+.009*Math.cos(E*2);g(0,M,0,.111,.112,.185,v),g(0,M+.025,.1,.107,.121,.115,7617312),g(0,M+.04,.194,.09,.083,.094,7617312),g(0,M+.019,.268,.055,.043,.047,13208150),g(0,M+.03,.31,.026,.021,.015,p);for(const w of[-1,1]){g(w*.062,M+.104,.181,.031,.035,.025,v),g(w*.062,M+.104,.2,.017,.018,.01,12814429),g(w*.043,M+.056,.27,.011,.012,.01,p);for(const A of[-1,1]){const C=w*A*Math.sin(E)*.46;g(w*.068,.088,A*.11+C*.062,.042,.086,.052,5384222,-C),g(w*.068,.03,A*.11+C*.12+.02,.04,.03,.055,3744797)}}}function _(T,E){g(0,.08,-.017,.073,.078,.113,u),g(0,.08+.052,.084,.061,.062,.057,16776696),g(0,.08+.041,.141,.012,.01,.01,13730944),g(0,.08+.02,-.126,.033,.033,.033,16777215);for(const w of[-1,1]){const A=-.27-.75*T+.09*Math.sin(E*4+w),C=.075+Math.sin(A)*.078,L=.08+.092+Math.cos(A)*.078;g(w*.034,L,C,.024,.095,.02,u,A,-w*.16),g(w*.034,L,C+.014,.013,.073,.01,16032416,A,-w*.16),g(w*.042,.08+.061,.124,.011,.012,.011,p),g(w*.052,.061,-.06,.037,.053,.061,14801094),g(w*.046,.023,-.03-T*.094,.023,.022,.058,u),g(w*.027,.032,.071+T*.027,.016,.023,.043,u)}}function y(T){const M=.16+Math.sin(7*T)*.53*ui.smoothstep(Math.cos(1.85*T),-.15,.69);g(0,0,0,.065,.056,.186,4795167),g(0,.02,.153,.062,.059,.079,u),g(0,.018,.236,.03,.024,.045,16758553,.14),g(0,.002,-.183,.105,.021,.099,u);for(const w of[-1,1]){g(w*.047,.036,.192,.01,.01,.011,p);const A=w*M;g(w*.169*Math.cos(M),.17*Math.sin(M),0,.2,.033,.106,v,0,A);const C=.316*Math.cos(M),L=.316*Math.sin(M),R=M*.6-.14;for(let I=0;I<6;I++){const P=.108-.011*I;g(w*(C+P*Math.cos(R)),L+P*Math.sin(R),.077-I*.038,.157-.009*I,.016,.032,3153435,0,w*R,w*(I*.13-.17))}}}function x(T){const w=.46*Math.sin(T*7);g(0,0,.024,.078,.094,.231,5405587),g(0,-.052,.043,.067,.051,.184,14348014),g(0,.017,.179,.066,.068,.089,6721443),g(0,-.018,.26,.034,.026,.082,5405587),g(0,.103,-.024,.015,.077,.041,3497332,-.44),g(0,0,-.158,.049,.055,.134,5405587),g(0,-.066*Math.sin(w),-.265,.032,.036,.105,5405587,w);for(const A of[-1,1])g(A*.058,.018,.201,.01,.011,.013,p),g(A*.091,-.053,.023,.029,.022,.097,3497332,0,-A*.5,A*.81),g(A*.063,-.14*Math.sin(w),-.343,.084,.014,.041,3497332,w,0,A*.33)}function S(T,E,M){for(let w=0;w<2;w++){const A=(T*.12+w*.18)%1,C=T*12+w*2.3;E.getPointAt(A,a.position),a.up.copy(a.position).normalize(),a.lookAt(E.getPointAt((A+.012)%1,f)),a.scale.setScalar(M*(w?.89:1)),a.updateMatrix();const L=.107+Math.abs(Math.sin(C))*.014;g(0,L,0,.04,.047,.101,9849631),g(0,L+.042,.08,.028,.07,.028,9849631,.53),g(0,L+.096,.124,.028,.029,.047,9849631),g(0,L+.089,.168,.014,.014,.014,3677974),g(0,L+.025,-.096,.019,.026,.026,16770222),g(0,L-.021,.004,.032,.022,.075,16770222);for(const R of[-1,1]){g(R*.021,L+.13,.104,.01,.026,.013,9849631,-.35);for(const I of[-1,1]){const P=.63*Math.sin(C+R*.65)*I;g(R*.02,L-.055,I*.065-Math.sin(P)*.048,.009,.061,.012,3677974,P)}}}}function b(T,E){m=0;for(const{kind:M,face:w,center:A,radius:C,orientation:L,curve:R,anchor:I,splash:P}of r){const U=T+w*.73;if(a.scale.setScalar(C),M==="eagle"){const z=U*.77,B=Math.cos(z),F=Math.sin(z);a.position.set(1.14*B,1.15+.09*Math.sin(z*2),1.14*F).multiplyScalar(C).applyQuaternion(L).add(A),a.quaternion.copy(L),a.rotateY(-z),a.rotateZ(.3),a.updateMatrix(),y(U)}else if(M==="dolphin"){if(E!=null&&E.has(w)){P(1);continue}const z=(T+.72+w%2*3+w%31*.12)%(8+w%5),B=z/1.48,F=1.21*(B-.5),G=.53-3.54*(B-.5)**2,W=z<1.1?.17:1.31;if(I.position.set(W<1?-.47:.47,0,0).multiplyScalar(C).applyQuaternion(L).add(A),P((z-W)/.87),B>1)continue;a.position.set(F,G,0).multiplyScalar(C).applyQuaternion(L).add(A),a.quaternion.copy(L),a.rotateY(Math.PI/2),a.rotateX(Math.atan2(7.08*(B-.5),1.21)),a.updateMatrix(),x(U)}else if(M==="deer")S(T,R,C);else{const z=M==="bear",B=U*1.27,F=Math.min(1,B%1/.62),G=z?0:4*F*(1-F),W=z?U*.056%1:(Math.floor(B)+F)*.119%1;R.getPointAt(W,a.position),a.up.copy(a.position).normalize(),a.lookAt(R.getPointAt((W+.009)%1,f)),a.position.addScaledVector(a.up,G*C*.155),a.updateMatrix(),z?d(U):_(G,U)}}o.count=m,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}return b(0),b}const B1=new N1({random:Li("land-relief")}),tn=ui.smoothstep,k1=new H(0,1,0),z1=Math.PI*2,ri=(i,e)=>B1.noise3d(i.x*e,i.y*e,i.z*e);function sd(i){const{faceNeighbors:e}=ft(i.connectivity),{faceOwners:t,silos:n}=i,s=new Map;for(const o of t.keys()){if(s.has(o))continue;const r=t.get(o),a={owner:r,faces:[o],peaks:new Set,hills:new Set};s.set(o,a);const c=new Map;for(const p of a.faces){const v=e[p].map(m=>m.neighbor).filter(m=>t.get(m)===r);c.set(p,v);for(const m of v)s.has(m)||(s.set(m,a),a.faces.push(m))}const l=a.faces.length;if(l<3)continue;const f=p=>c.get(p).length,h=a.faces.filter(p=>!n.has(p)).sort((p,v)=>f(v)-f(p)||p-v),u=l<5?0:Math.max(1,Math.round(l*.24));for(let p=0;p<u&&h.length;p++){const v=g=>{const d=c.get(g).filter(_=>a.peaks.has(_)).length;return f(g)+(d===1&&p%5?2.6:-d*1.5)+.45*Math.sin(g*45)},m=h.reduce((g,d)=>v(g)>=v(d)?g:d);a.peaks.add(m),h.splice(h.indexOf(m),1)}for(const p of h.slice(0,Math.ceil(l*.31)))a.hills.add(p)}return s}const nn={sand:16111765,wet:13151093,grass:10402388,meadow:6793282,pine:3304253,tundra:10064732,granite:7498854,stone:11248537,ice:12178402,snow:16776698,ash:5394778,dust:9868697};for(const i in nn)nn[i]=new Ge(nn[i]);function V1(i,e){const t=i.faces[e].indices;return t.reduce((n,s)=>n.add(i.vertices[s]),new H).divideScalar(t.length)}function Du(i,e,t,n,s,o){const r=.78+.25*o+.125*n+.05*s;return .008+.056*tn(i,0,.21)+tn(i,0,.37)*(.036+t*.046+n*.012+e*r)}function G1(i,e,t){var w;const n=i.connectivity,{faceNeighbors:s}=ft(n),{vertices:o}=n,r=o[n.edgeList[0][0]].distanceTo(o[n.edgeList[0][1]]),a=n.faces.map((A,C)=>V1(n,C)),c=[],l=[],f=[],h=[],u=[],p=n.faces.length<=100?16:n.faces.length<=180?12:9,v=new Map,m=new Float32Array(o.length),g=[],d=new Map,_=new Map,y=new Map;for(const[A,C]of e){const L=a[A].distanceTo(o[n.faces[A].indices[0]]),R=C.peaks.has(A),I=Math.min(1,C.faces.length/32),P=R?.79+I*.38:C.hills.has(A)?.26+I*.13:.04;if(R){const B=a[A],F=Du(1,P,ri(B,1.35/r),ri(B,5.2/r),ri(B,12/r),1-Math.abs(ri(B,3.1/r)));(!C.summit||F>C.summit.height)&&(C.summit={face:A,height:F})}const U=[{center:a[A],height:P,width:L*(R?1.22:.94)}],z=[];for(const{neighbor:B,v1:F,v2:G}of s[A])e.get(B)!==C?z.push({line:new M_(o[F],o[G]),beach:!e.has(B)&&!i.fallout.has(B)}):R&&C.peaks.has(B)&&U.push({center:o[F].clone().lerp(o[G],.5),height:P*.69,width:L});_.set(A,U),y.set(A,z)}const x=O1(i,e),S=new H;for(const A of[...e.keys(),...i.fallout]){const C=e.get(A),L=!C,R=a[A],I=n.faces[A].indices,P=R.distanceTo(o[I[0]]),U=L?[]:[A,...s[A].map(Ce=>Ce.neighbor).filter(Ce=>e.get(Ce)===C)],z=U.flatMap(Ce=>y.get(Ce)),B=U.flatMap(Ce=>_.get(Ce)),F=(C==null?void 0:C.faces.length)??0,G=Li(4001+A),W=new Ge,O=[],q=["bear","rabbit","deer"].includes(x.get(A)),te=[],ae=Math.round(p*.45),X=(w=i.players[C==null?void 0:C.owner])==null?void 0:w.color,Y=i.silos.has(A),ie=(Ce,me)=>{if(me&&v.has(me))return v.get(me);const Q=R.distanceTo(Ce)/P,le=ri(Ce,1.35/r),Se=ri(Ce,5.2/r),ge=ri(Ce,12/r);let N;if(L)N=.026+.135*Math.exp(-42*(Q-.56)**2)+.019*Se,W.copy(nn.ash).lerp(nn.dust,tn(Q,.25,.66)).multiplyScalar(1+ge*.23);else{let $=r,ne=!1;for(const ye of z){ye.line.closestPointToPoint(Ce,!0,S);const K=S.distanceTo(Ce);K<$&&($=K,ne=ye.beach)}$/=r;let ee=0;for(const ye of B){const K=Ce.distanceTo(ye.center)/ye.width,ve=Math.max(0,1-K+.13*le*Math.min(1,K*3));ee=Math.max(ee,ye.height*ve*ve*(1.45-.45*ve))}const ce=1-Math.abs(ri(Ce,3.1/r));N=Du($,ee,le,Se,ge,ce),Y&&(N=ui.lerp(.093,N,tn(Q,.49,.77)));const Me=N+.054*le+.043*Se+.032*ge;W.copy(nn.meadow).lerp(nn.grass,tn(le+Se*.28,-.5,.8)),W.lerp(nn.pine,tn(-le,.06,.9)*.82),W.lerp(nn.tundra,tn(Me,.24,.47)),W.lerp(nn.granite,tn(Me,.34,.54)),W.lerp(nn.stone,tn(Se,-.6,.75)*tn(N,.38,.6)),W.lerp(nn.ice,tn(Me,.62,.75)),W.lerp(nn.snow,tn(Me,.735,.86)),ne&&(W.lerp(nn.sand,1-tn($+.041*le+.019*Se,.135,.23)),W.lerp(nn.wet,1-tn($,0,.1))),W.multiplyScalar(1+.09*ge+.13*Se-tn(N,.6,.84)*.21),$<.045&&W.copy(X).multiplyScalar(1.25),$>.24&&!Y&&N<.47&&Q<.8&&O.push({index:c.length/3,h:N,broad:le,d:Q})}const D=c.length/3;return Ce.setLength(Ce.length()+r*N),c.push(Ce.x,Ce.y,Ce.z),l.push(W.r,W.g,W.b),me&&v.set(me,D),D},de=(Ce,me,Q)=>{f.push(Ce,me,Q),u.push(A)};for(let Ce=0;Ce<I.length;Ce++){const me=I[Ce],Q=I[(Ce+1)%I.length];let le;for(let Se=0;Se<=p;Se++){const ge=[];for(let N=0;N<=Se;N++){let D;if(Se===p){const ee=N===0?me:N===p?Q:null;D=(L?"ash"+A:C.owner)+":"+(ee!==null?"v"+ee:me<Q?[me,Q,N]:[Q,me,p-N])}else(!Se||N===0||N===Se)&&(D=A+"/"+Se+"/"+(Se?N?Q:me:""));const $=R.clone().multiplyScalar((p-Se)/p).addScaledVector(o[me],(Se-N)/p).addScaledVector(o[Q],N/p),ne=ie($,D);if(ge.push(ne),q&&Se===ae&&N<Se&&te.push(new H().fromArray(c,ne*3)),Se>=p-2){const ee=N<3?me:N>Se-3?Q:-1;if(ee>=0){const ce=S.fromArray(c,ne*3),Me=ce.length();ce.setLength(o[ee].length()).distanceTo(o[ee])<.12*r&&(m[ee]=Math.max(m[ee],Me))}}if(Se===p&&!N){const ee=new H().fromArray(c,ne*3);(!h[me]||ee.lengthSq()>h[me].lengthSq())&&(h[me]=ee)}N&&de(le[N-1],ge[N-1],ne),N&&N<Se&&de(le[N-1],ne,le[N])}le=ge}}if(te.length&&d.set(A,new Hc(te,!0)),!O.length)continue;const Ae=[],Z=5+Math.min(n.faces.length>180?10:17,Math.ceil(F*.82));for(let Ce=0;Ce<Z*4&&Ae.length<Z;Ce++){const me=O[Math.floor(G()*O.length)];if(q&&me.d>.21&&me.d<.65||me.broad>.22&&Ae.length>=3&&G()<.86)continue;const Q=new H().fromArray(c,me.index*3);if(!Ae.some(le=>le.distanceToSquared(Q)<(.138*P)**2)){Ae.push(Q),g.push({p:Q,radius:P,rng:G,rock:me.h>.33||G()<.12,pine:me.h>.19||me.broad<-.14});for(let le=0;le<3;le++)l[me.index*3+le]*=.47}}}const b=h.map((A,C)=>A.clone().setLength(Math.max(A.length(),m[C]))),T=new Et;T.setAttribute("position",new st(c,3)),T.setAttribute("color",new st(l,3)),T.setIndex(f),T.computeVertexNormals();const E=new gt(T,W1(r));E.receiveShadow=E.castShadow=!0,t.add(E),H1(t,g,n.faces.length>180);const M=F1(t,x,d,a,n);return{mesh:E,tileLookup:u,corners:h,supports:b,centers:a,animate:M,sites:x,herds:d.size,treeCount:g.filter(A=>!A.rock).length}}function H1(i,e,t){const n=new Map,s=new vt,o=(r,a,c,l,f,h,u,p,v,m,g)=>{s.position.set(f,h,u).applyQuaternion(l).add(c),s.quaternion.copy(l),s.rotateY(g),s.scale.set(p,v,m),s.updateMatrix(),n.has(r)||n.set(r,[]),n.get(r).push([s.matrix.clone(),a])};for(const{p:r,rng:a,radius:c,rock:l,pine:f}of e){const h=new Zt().setFromUnitVectors(k1,r.clone().normalize()),u=c*(.68+.62*a()),p=z1*a();if(l){o("stone",new Ge(9604473).multiplyScalar(.6+a()),r,h,0,.027*u,0,.101*u,.084*u,.075*u,p);continue}o("trunk",new Ge(5651237),r,h,0,.063*u,0,.018*u,.17*u,.018*u,p);const v=new Ge(f?1200699:a()<.5?4685101:6524978).multiplyScalar(.72+.6*a());for(let m=0;m<3;m++){const g=u*(f?.105-.019*m:.087),d=f?0:(m-1)*u*.047,_=f?.16+.075*m:.154+.06*(m===1);o(f?"fir":"leaf",v.clone().multiplyScalar(.78+.28*m),r,h,d,_*u,0,g,u*(f?.204:.098),g,p+m)}}for(const[r,a]of n){const c=r==="fir"?new ss(1,1,t?8:14):r==="trunk"?new cn(.7,1,1,6):new Oo(1,r==="leaf"&&!t?1:0);if(r==="leaf"||r==="fir"){const f=c.attributes.position,h=new H;for(let u=0;u<f.count;u++){h.fromBufferAttribute(f,u);const p=ri(h,2.9);h.multiplyScalar(1+.19*p),r==="fir"&&h.y<0&&(h.y+=.11*Math.sin(5*Math.atan2(h.z,h.x))),f.setXYZ(u,h.x,h.y,h.z)}c.computeVertexNormals()}const l=new Uo(c,new Ni({roughness:.95}),a.length);a.forEach(([f,h],u)=>{l.setMatrixAt(u,f),l.setColorAt(u,h)}),l.castShadow=l.receiveShadow=!0,i.add(l)}}function W1(i){const e=new Ni({vertexColors:!0,roughness:.94});return e.onBeforeCompile=t=>{t.uniforms.tileScale={value:1/i},t.vertexShader=`varying vec3 groundPoint;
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
        `)},e}const Or=new H(0,1,0);function X1(i,e,t=sd(i)){if(i.fallout.has(e))return"crater";if(i.silos.has(e))return"silo";const n=t.get(e);return n?n.peaks.has(e)?"peak":n.hills.has(e)?"hill":"grove":"water"}function Vt(i,e,t,n,s,o,r=!0){const a=r?Ni:an,c=new gt(e,new a(r?{color:t,flatShading:!0}:{color:t}));return c.position.set(n,s,o),i.add(c),c}function fl(i){i.removeFromParent(),i.traverse(e=>{var t,n;e.isInstancedMesh&&e.dispose(),(t=e.geometry)==null||t.dispose(),(n=e.material)==null||n.dispose()})}function to(i,e){const t=i.vertexOwners.get(e);return t===void 0?!1:ft(i.connectivity).vertexToFaces[e].every(s=>i.faceOwners.get(s)===t)}function j1(i,e){const s=(r,a,c,l,f)=>Vt(i,new cn(r,a,c,12),f,0,l,0);s(.52,.61,.2,.17,2108201),s(.5,.54,.12,.268,4742194),s(.46,.48,.045,.334,e),s(.435,.46,.048,.365,2108201),s(.383,.383,.018,.393,527885);for(const r of[-1,1]){Vt(i,new jn(.12,.18,.52),4742194,r*.49,.29,0),Vt(i,new jn(.084,.04,.36),2108201,r*.49,.391,0);for(const a of[-1,1])Vt(i,new cn(.036,.055,.06,8),9016180,r*.48,.402,a*.222);Vt(i,new ps(.044,8,5),16726048,r*.49,.415,0,!1)}const o=[];for(const r of[-1,1]){const a=new hn;i.add(a);const c=Vt(a,new cn(.36,.37,.06,20,1,!1,r<0?Math.PI:0,Math.PI),6715204,0,.421,0);c.position.x=r*.014;for(const l of[-1,1])Vt(a,new jn(.24,.022,.038),4742194,r*.155,.457,l*.165);for(let l=-2;l<=2;l++){const f=Vt(a,new jn(.076,.016,.091),l%2?16300328:2108201,r*.078,.471,l*.092);f.rotation.y=r*.46}o.push(a)}return o}function q1(i){const e=new hn;i.add(e);const t=4346208;Vt(e,new cn(.066,.08,.69,14),t,0,.018,0),Vt(e,new cn(.073,.073,.047,14),14790210,0,.267,0);const n=new qc(.107,.066,10,12,Math.PI/2);Vt(e,n,t,.107,.355,0).rotation.z=Math.PI/2;for(const[s,o,r,a]of[[.16,.084,.18,11581881],[.237,.092,.046,2108210],[.263,.072,.01,1004140]])Vt(e,new cn(o,o,r,16),a,s,.462,0).rotation.z=Math.PI/2;return Vt(e,new ps(.018,7,5),13238271,.27,.489,.023,!1),{tube:e,wake:id(i),root:i,level:1,ripple:1}}function $1(i,e){const t=new Map;function n(o=performance.now()/1e3){const r=Dr(i);for(const[a,c]of t)r.has(a)!==c.rising&&(c.start=o,c.from=c.level,c.rising=r.has(a));for(const a of r){if(t.has(a))continue;const c=q1(e(a));t.set(a,Object.assign(c,{rising:!0,start:o,from:0,level:0}))}}function s(o,r=!1){let a=!1;for(const[c,l]of t){let f=Math.max(0,o-l.start);if(r){const h=(o+1.5+c%4)%10;l.rising=h<6,l.from=l.rising?0:1,f=l.rising?h:h-6}l.level=ui.lerp(l.from,Number(l.rising),ui.smoothstep(f,0,.65)),l.tube.visible=l.level>0,l.tube.position.y=-.565*(1-l.level)+.012*Math.sin(o*3+c),l.tube.rotation.y=-.66+.58*Math.sin(o*.83+c),l.ripple=Math.min(1,f/1.18),l.wake(l.ripple),f<1.25?a=!0:!r&&!l.rising&&(fl(l.root),t.delete(c))}return a}return n(-2),s(0),{scopes:t,updateScopes:n,animateScopes:s}}function Y1(i){const e=new hn,t=sd(i),n=G1(i,t,e),s=new Map,{connectivity:o,players:r,faceOwners:a}=i;function c(l){const f=n.centers[l],h=new hn;return h.position.copy(f),h.quaternion.setFromUnitVectors(Or,f.clone().normalize()),h.scale.setScalar(f.distanceTo(o.vertices[o.faces[l].indices[0]])),e.add(h),h}for(const l of i.silos)s.set(l,j1(c(l),r[a.get(l)].color));return{root:e,doors:s,terrain:n,regions:t,...$1(i,c),dispose:()=>fl(e)}}function od(i,e,t=i.length()){const n=i.clone().normalize(),s=e.clone().normalize(),o=n.angleTo(s),r=new H().crossVectors(n,s);r.lengthSq()<1e-12&&r.crossVectors(n,Math.abs(n.y)<.9?Or:new H(1,0,0)),r.normalize();const a=t/2;return c=>n.clone().applyAxisAngle(r,o*c).multiplyScalar(ui.lerp(i.length(),e.length(),c)+4*c*(1-c)*a)}function K1(i,e,t,n,s,o,r,a){if(!r)return Promise.resolve();const c=od(t,n,s),l=new hn;i.add(l);const f=new hn;l.add(f),f.scale.setScalar(o),Vt(f,new cn(.09,.105,.47,12),16775660,0,0,0),Vt(f,new ss(.093,.2,12),16728385,0,.33,0),Vt(f,new cn(.108,.14,.11,12),14562373,0,-.21,0),Vt(f,new ss(.075,.29,10),16759859,0,-.4,0,!1).rotation.x=Math.PI;const h=Array.from({length:24},(v,m)=>{const g=Vt(l,new jc(o),m%2?13227484:16774623,0,0,0);return g.material.transparent=!0,g.material.depthWrite=!1,g}),u=new Zt().setFromUnitVectors(Or,t.clone().normalize()),p=performance.now();return new Promise(v=>{function m(g){const d=Math.min(1,(g-p)/r),_=Math.max(0,(d-.24)/.76);e==null||e.forEach((S,b)=>{S.position.x=(b?1:-1)*.36*Math.min(1,d/.23)}),f.visible=d>=.24;const y=c(_);f.position.copy(y);const x=c(Math.min(1,_+.002)).sub(c(Math.max(0,_-.002)));f.quaternion.setFromUnitVectors(Or,x.normalize()),a(y,d),h.forEach((S,b)=>{const T=(d-.12-b*.008)/.37;if(S.visible=T>0&&T<1,!S.visible)return;const E=(.12+T*.91)*o;S.position.set(Math.cos(b*2.4)*E,o*(.21+T*(b%3)*.48),Math.sin(b*2.4)*E).applyQuaternion(u).add(t),S.scale.setScalar(.055+T*.25),S.material.opacity=1-T}),d<1?requestAnimationFrame(m):(fl(l),v())}requestAnimationFrame(m)})}const Z1=6;function J1(i,{onHover:e,onSelect:t,canSelect:n=()=>!0}){let s=null;function o(a){return s&&s.id===a.pointerId&&Math.hypot(a.clientX-s.x,a.clientY-s.y)<=Z1}function r(){s=null}i.addEventListener("pointerdown",a=>{if(!a.isPrimary||a.button!==0||s||!n()){r();return}s={id:a.pointerId,x:a.clientX,y:a.clientY},a.pointerType==="touch"&&e(a)}),i.addEventListener("pointermove",a=>{s&&!o(a)&&r(),a.pointerType!=="touch"&&e(a)}),i.addEventListener("pointerup",a=>{const c=o(a);r(),c&&n()&&t(a)}),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",r)}function Q1({vertices:i,faces:e},t,n){const s=[];let o=i[n];for(let a=t;a;a=a.previous){const c=i[a.v1].clone().lerp(i[a.v2],.5),l=e[a.face].indices,f=new H;for(const h of l)f.add(i[h]);f.divideScalar(l.length),s.push(new Wc(c,f,o)),o=c}const r=new m_;for(const a of s.reverse())r.add(a);return a=>r.getPoint(a<.5?2*a*a:1-2*(1-a)**2)}const _n=Math.PI/2,Pt=Math.PI,yt=Math.PI*2;function Rc(i){let e=((i+Pt)%yt+yt)%yt-Pt;return e<-Pt&&(e+=yt),e}function nc(i,e=0,t=0){const n=Math.cos(-e),s=Math.sin(-e),o=i.x*n+i.z*s,r=i.y,a=-i.x*s+i.z*n,c=Math.cos(t),l=Math.sin(t),f=o,h=r*c-a*l,u=r*l+a*c;return{x:f,y:h,z:u}}function Hs(i){const e=Math.hypot(i.x,i.y,i.z)||1,t=Math.asin(Math.max(-1,Math.min(1,i.y/e)));return{lon:Math.atan2(i.x,i.z),lat:t}}function Rn(i,e){const t=Math.max(-_n,Math.min(_n,e)),n=Math.abs(i),s=i<0?-1:1;let o;if(n<1e-9)o=0;else if(n<=_n){const r=.5*(Pt*Pt/(4*n)+n),a=Math.max(0,r*r-t*t);o=s*(Math.sqrt(a)-(r-n))}else{const r=Math.max(0,_n*_n-t*t);o=s*(Math.sqrt(r)+(n-_n))}return{x:o,y:t}}function eM(i,e=8){const t=i.length;if(t<3)return{fillPolys:[],strokePolys:[],iconAnchors:[],enclosesPole:0};let n=0,s=0,o=0;for(let O=0;O<t;O++)n+=i[O].x,s+=i[O].y,o+=i[O].z;const r=Math.hypot(n,s,o)||1,a={x:n/r,y:s/r,z:o/r},c=i.slice(),l=c[0],f=c[1],h=f.x-l.x,u=f.y-l.y,p=f.z-l.z,v=c[2],m=v.x-l.x,g=v.y-l.y,d=v.z-l.z,_=u*d-p*g,y=p*m-h*d,x=h*g-u*m,S=_*a.x+y*a.y+x*a.z<0,b=O=>{const q=Math.floor(O/e)%t;return S?(2*t-2-q)%t:q};S&&c.reverse();const T=(O,q,te)=>{for(let ae=0;ae<t;ae++){const X=c[ae],Y=c[(ae+1)%t],ie=X.y*Y.z-X.z*Y.y,de=X.z*Y.x-X.x*Y.z,Ae=X.x*Y.y-X.y*Y.x;if(ie*O+de*q+Ae*te<=1e-7)return!1}return!0},E=T(0,1,0)?1:T(0,-1,0)?-1:0,M=[];for(let O=0;O<t;O++){const q=c[O],te=c[(O+1)%t];for(let ae=0;ae<e;ae++){const X=ae/e;let Y=q.x+(te.x-q.x)*X,ie=q.y+(te.y-q.y)*X,de=q.z+(te.z-q.z)*X;const Ae=Math.hypot(Y,ie,de)||1;if(Y/=Ae,ie/=Ae,de/=Ae,Math.hypot(Y,de)<1e-4){Y+=a.x*.001,ie+=a.y*.001,de+=a.z*.001;const Z=Math.hypot(Y,ie,de)||1;Y/=Z,ie/=Z,de/=Z}M.push(Hs({x:Y,y:ie,z:de}))}}const w=M.length;if(E!==0){const O=E>0?_n:-_n;let q=0,te=-1;for(let ee=0;ee<w;ee++){const ce=M[ee],Me=M[(ee+1)%w],ye=Math.abs(Me.lon-ce.lon);ye>te&&(te=ye,q=ee)}const ae=M[q],X=M[(q+1)%w],Y=ae.lon>=0?Pt:-Pt,ie=-Y,de=Rc(X.lon-ae.lon),Ae=Math.abs(de)>1e-9?Math.max(0,Math.min(1,(Y-ae.lon)/de)):.5,Z=ae.lat+Ae*(X.lat-ae.lat),Ce=[{lon:ie,lat:Z}];let me=0;for(let ee=0;ee<w;ee++){const ce=M[(q+1+ee)%w];Ce.push(ce),me+=ce.lat}Ce.push({lon:Y,lat:Z});const Q=Ce.slice(),le=6;for(let ee=1;ee<=le;ee++){const ce=ee/le;Q.push({lon:Y,lat:Z+(O-Z)*ce})}Q.push({lon:ie,lat:O});for(let ee=1;ee<le;ee++){const ce=ee/le;Q.push({lon:ie,lat:O+(Z-O)*ce})}const Se=Q.map(ee=>Rn(ee.lon,ee.lat)),ge=Ce.map(ee=>Rn(ee.lon,ee.lat)),N=me/w,D=Hs(a),$=Math.abs(D.lat)>_n-.16?N*.45+O*.55:D.lat,ne=Rn(D.lon,$);return{fillPolys:[Se],strokePolys:[ge],edgeIndices:Array.from({length:w+1},(ee,ce)=>b(q+ce)),iconAnchors:[ne],enclosesPole:E}}const A=[{lon:M[0].lon,lat:M[0].lat}];let C=M[0].lon;for(let O=1;O<w;O++){const q=A[O-1].lon,te=Rc(M[O].lon-M[O-1].lon),ae=q+te;A.push({lon:ae,lat:M[O].lat}),C+=ae}const L=C/w;let R=0;L>Pt?R=-yt:L<-Pt&&(R=yt);let I=1/0,P=-1/0;for(let O=0;O<w;O++)A[O].lon+=R,A[O].lon<I&&(I=A[O].lon),A[O].lon>P&&(P=A[O].lon);const U=[0];I<-Pt&&U.push(yt),P>Pt&&U.push(-yt);const z=Hs(a);let B=z.lon;for(;B-(L+R)>Pt;)B-=yt;for(;B-(L+R)<-Pt;)B+=yt;const F=[],G=[],W=[];for(const O of U){const q=A.map(te=>Rn(te.lon+O,te.lat));F.push(q),G.push(q),W.push(Rn(B+O,z.lat))}return{fillPolys:F,strokePolys:G,iconAnchors:W,edgeIndices:Array.from({length:w},(O,q)=>b(q)),enclosesPole:0}}function tM(i,e,t,n,s,o,r){i.save(),i.translate(t,n),i.scale(s,s);const a=(l,f,h=0)=>{i.fillStyle=l,i.beginPath(),i.arc(0,h,f,0,yt),i.fill()},c=(l,f,h,u)=>{i.fillStyle=l,i.beginPath(),i.moveTo(f,h-u),i.lineTo(f-u,h+u*.7),i.lineTo(f+u,h+u*.7),i.fill()};if(e==="scope"){const{level:l,ripple:f}=r;f<1&&(i.strokeStyle="rgba(185,243,255,"+(1-f)*.8+")",i.lineWidth=.09,i.beginPath(),i.ellipse(0,.24,.2+f,.09+f*.48,0,.18,4.9),i.stroke()),i.beginPath(),i.rect(-1,-1.5,2,1.8),i.clip(),i.translate(0,1.5*(1-l)),i.lineCap="round",i.lineWidth=.3,i.strokeStyle="#394e5d",i.beginPath(),i.moveTo(-.1,.38),i.lineTo(-.1,-.51),i.quadraticCurveTo(-.1,-.83,.22,-.83),i.lineTo(.58,-.83),i.stroke(),i.fillStyle="#b3c5ce",i.fillRect(.24,-1,.34,.34),i.fillStyle="#0b253e",i.beginPath(),i.ellipse(.58,-.83,.1,.18,0,0,yt),i.fill()}else if(e==="silo"){a("#293632",1),a("#829263",.87),a("#161b16",.74);for(const l of[-1,1]){const f=l*(.32+o*.55);i.fillStyle="#5e713c",i.fillRect(f-.27,-.51,.54,1.02),i.fillStyle="#ffb725";for(const h of[-.32,0,.32])i.fillRect(f-.13,h-.06,.26,.12);i.fillStyle="#ff3b22",i.fillRect(l*.91-.095,-.1,.19,.2)}}else if(e==="crater")a("#aaadb4",1),a("#505665",.81,.08);else if(e==="peak")for(const[l,f,h]of[[-.52,.16,.77],[.51,.09,.86],[0,-.13,1.05]])c("#615f58",l,f,h),c("#e3eff8",l,f-h*.56,h*.44);else if(e==="hill")for(const[l,f,h,u]of[[.28,.15,.86,"#589b39"],[-.28,-.16,.7,"#a7d554"]])i.fillStyle=u,i.beginPath(),i.ellipse(l,f,h,.66*h,-.35,0,yt),i.fill();else e==="grove"&&(c("#164e37",-.33,.04,.68),c("#248448",.35,-.18,.68));i.restore()}class nM{constructor({onVertexClick:e,onTileClick:t,getState:n}){this.onVertexClick=e,this.onTileClick=t,this.getState=n,this.visible=!1,this.centralMeridian=0,this.centerLat=0,this.hoveredVertex=null,this.hoveredFace=null,this.ripples=[],this.flights=[],this._isDragging=!1,this._dragMoved=!1,this._dragStartX=0,this._dragStartY=0,this._dragStartMeridian=0,this._dragStartLat=0,this._projectedVertices=[],this._projectedFaces=[],this._layout={cx:0,cy:0,scale:1},this._createDOM(),this._bindEvents()}_createDOM(){this.container=document.createElement("div"),this.container.id="ortelius-map-container",this.container.style.position="fixed",this.container.style.top="0",this.container.style.left="0",this.container.style.width="100%",this.container.style.height="100%",this.container.style.background="radial-gradient(ellipse at center, #081224 0%, #02040a 100%)",this.container.style.zIndex="500",this.container.style.display="none",this.container.style.userSelect="none",this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.touchAction="none",this.container.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.caption=document.createElement("div"),this.caption.style.position="absolute",this.caption.style.bottom="14px",this.caption.style.left="50%",this.caption.style.transform="translateX(-50%)",this.caption.style.fontFamily="'Press Start 2P', cursive",this.caption.style.fontSize="9px",this.caption.style.color="rgba(255,255,255,0.55)",this.caption.style.pointerEvents="none",this.caption.style.textShadow="1px 1px 0 #000",this.caption.innerText="Ortelius Oval Map  •  Drag to pan globe (←→↑↓)",this.container.appendChild(this.caption),document.body.appendChild(this.container)}_bindEvents(){this.canvas.addEventListener("pointerdown",e=>{var t,n;this.visible&&(this._isDragging=!0,this._dragMoved=!1,this._dragStartX=e.clientX,this._dragStartY=e.clientY,this._dragStartMeridian=this.centralMeridian,this._dragStartLat=this.centerLat,(n=(t=this.canvas).setPointerCapture)==null||n.call(t,e.pointerId))}),this.canvas.addEventListener("pointermove",e=>{if(this.visible){if(this._isDragging){const t=e.clientX-this._dragStartX,n=e.clientY-this._dragStartY;if(Math.hypot(t,n)>6){this._dragMoved=!0;const s=this._layout.scale||100,o=-(t/s)*.9,r=n/s*.9;this.centralMeridian=Rc(this._dragStartMeridian+o),this.centerLat=Math.max(-_n,Math.min(_n,this._dragStartLat+r)),this.render();return}}this._updateHover(e.clientX,e.clientY)}}),this.canvas.addEventListener("pointerup",e=>{var s,o;if(!this.visible)return;const t=this._dragMoved;if(this._isDragging=!1,this._dragMoved=!1,(o=(s=this.canvas).releasePointerCapture)==null||o.call(s,e.pointerId),t)return;this._updateHover(e.clientX,e.clientY);const n=this.getState();n!=null&&n.canInteract&&(n.isNukeTargeting||this.hoveredFace!==null?this.hoveredFace!==null&&this.onTileClick&&this.onTileClick(this.hoveredFace):this.hoveredVertex!==null&&this.onVertexClick&&this.onVertexClick(this.hoveredVertex))}),this.canvas.addEventListener("pointerleave",()=>{this.hoveredVertex=null,this.hoveredFace=null,this.visible&&this.render()}),window.addEventListener("resize",()=>{this.visible&&this.render()})}show(){this.visible=!0,this.container.style.display="block",this.render(),this._animateRipples()}hide(){this.visible=!1,this.container.style.display="none",this.hoveredVertex=null,this.hoveredFace=null}toggle(){return this.visible?this.hide():this.show(),this.visible}addRipple(e,t="#ff4444",n=1200){e&&(this.ripples.push({vec3:{x:e.x,y:e.y,z:e.z},color:t,startTime:Date.now(),duration:n}),this.visible&&this._animateRipples())}addFlight(e,t,n=!1){this.flights.push({nuke:n,path:e,startTime:Date.now(),duration:Math.max(100,t)}),this.visible&&this._animateRipples()}_animateRipples(){this._frame||!this.visible||!this.ripples.length&&!this.flights.length||(this._frame=requestAnimationFrame(()=>{this._frame=null,this.render(),this._animateRipples()}))}_toCanvas(e,t){return{cx:this._layout.cx+e*this._layout.scale,cy:this._layout.cy-t*this._layout.scale}}_traceOvalPath(e){e.beginPath();for(let n=0;n<=96;n++){const s=-_n+n/96*Pt,o=Rn(Pt,s),r=this._toCanvas(o.x,o.y);n===0?e.moveTo(r.cx,r.cy):e.lineTo(r.cx,r.cy)}for(let n=0;n<=96;n++){const s=_n-n/96*Pt,o=Rn(-Pt,s),r=this._toCanvas(o.x,o.y);e.lineTo(r.cx,r.cy)}e.closePath()}_pointInPoly(e,t,n){let s=!1;for(let o=0,r=n.length-1;o<n.length;r=o++){const a=n[o].cx,c=n[o].cy,l=n[r].cx,f=n[r].cy;c>t!=f>t&&e<(l-a)*(t-c)/(f-c+1e-9)+a&&(s=!s)}return s}_updateHover(e,t){const n=this.canvas.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=this.getState();if(!r||!r.connectivity)return;let a=!1;if(r.isNukeTargeting){this.canvas.style.cursor="crosshair";let c=null;for(let l=0;l<this._projectedFaces.length;l++){const f=this._projectedFaces[l];for(const h of f.polys)if(this._pointInPoly(s,o,h)){c=f.faceIdx;break}if(c!==null)break}c!==this.hoveredFace&&(this.hoveredFace=c,a=!0),this.hoveredVertex!==null&&(this.hoveredVertex=null,a=!0)}else{const c=Math.max(12,Math.min(24,this._layout.scale*.16)),l=c*c;let f=null,h=l;for(let v=0;v<this._projectedVertices.length;v++){const m=this._projectedVertices[v];if(r.torpedoTargets&&!r.torpedoTargets.has(m.vIdx))continue;const g=s-m.cx,d=o-m.cy,_=g*g+d*d;_<h&&(h=_,f=m.vIdx)}const u=!r.torpedoTargets&&r.canInteract&&this._projectedFaces.find(v=>r.world.silos.has(v.faceIdx)&&r.faceOwners.get(v.faceIdx)===r.playerId&&v.polys.some(m=>this._pointInPoly(s,o,m))),p=u&&h>(c*.52)**2?u.faceIdx:null;p!==null&&(f=null),this.canvas.style.cursor=p!==null||f!==null?"pointer":"grab",f!==this.hoveredVertex&&(this.hoveredVertex=f,a=!0),this.hoveredFace!==p&&(this.hoveredFace=p,a=!0)}a&&this.render()}render(){var I;if(!this.visible)return;const e=this.getState();if(!e||!e.connectivity)return;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:o,players:r,aiMoveTrail:a,isNukeTargeting:c}=e,l=window.devicePixelRatio||1,f=this.container.clientWidth||window.innerWidth,h=this.container.clientHeight||window.innerHeight;(this.canvas.width!==Math.floor(f*l)||this.canvas.height!==Math.floor(h*l))&&(this.canvas.width=Math.floor(f*l),this.canvas.height=Math.floor(h*l));const u=this.ctx;u.save(),u.scale(l,l),u.clearRect(0,0,f,h);const p=Math.max(24,f*.04),v=Math.max(88,h*.12),m=Math.max(46,h*.07),g=Math.max(200,f-p*2),d=Math.max(120,h-v-m),_=Math.min(g/yt,d/Pt);this._layout={cx:f/2,cy:v+d/2,scale:_},u.save(),this._traceOvalPath(u),u.fillStyle="#031326",u.fill(),u.clip(),u.strokeStyle="rgba(255,255,255,0.08)",u.lineWidth=1;for(const P of[-60,-30,0,30,60]){const U=P*Pt/180,z=Rn(-Pt,U),B=Rn(Pt,U),F=this._toCanvas(z.x,z.y),G=this._toCanvas(B.x,B.y);u.beginPath(),u.moveTo(F.cx,F.cy),u.lineTo(G.cx,G.cy),u.stroke()}const y=t.vertices,x=t.faces,S=y.map(P=>nc(P,this.centralMeridian,this.centerLat)),b=S.map(P=>Hs(P)),T=e.scopes,E=Date.now();this.flights=this.flights.filter(P=>E-P.startTime<P.duration);const M=this.flights.find(P=>P.nuke),w=ft(t),A=Math.min(19,Math.max(6,_*.78/Math.sqrt(x.length)));this._projectedFaces=[];for(let P=0;P<x.length;P++){const U=x[P],z=U.indices.map(X=>S[X]),{fillPolys:B,strokePolys:F,iconAnchors:G,edgeIndices:W}=eM(z,8),O=s.get(P);let q;O!==void 0&&r[O]?q=`#${r[O].color.getHexString()}`:e.world.fallout.has(P)?q="#777d88":U.type==="pentagon"?q="#c2b280":q="#006994";const te=c&&this.hoveredFace===P,ae=[];for(let X=0;X<B.length;X++){const Y=B[X].map(ge=>this._toCanvas(ge.x,ge.y)),ie=F[X].map(ge=>this._toCanvas(ge.x,ge.y)),de=this._toCanvas(G[X].x,G[X].y);ae.push(Y),u.beginPath(),Y.forEach((ge,N)=>{N===0?u.moveTo(ge.cx,ge.cy):u.lineTo(ge.cx,ge.cy)}),u.closePath();const Ae=O!==void 0,Z=Ae?"#72a35a":q;u.fillStyle=Z,u.globalAlpha=Ae?1:.85,u.fill(),u.globalAlpha=1,te&&(u.fillStyle="rgba(255, 0, 0, 0.35)",u.fill());const Ce=w.faceNeighbors[P],me=(ge,N,D)=>{u.beginPath();let $=!1;for(let ne=0;ne<W.length;ne++){const ee=Ce[W[ne]].neighbor;if(!ge(ee)){$=!1;continue}const ce=ie[ne],Me=ie[(ne+1)%ie.length];$||u.moveTo(ce.cx,ce.cy),u.lineTo(Me.cx,Me.cy),$=!0}u.lineWidth=D,u.strokeStyle=N,u.stroke()};Ae&&!te?(u.save(),u.clip(),me(ge=>!s.has(ge)&&!e.world.fallout.has(ge),"#ffda8a",A*1.1),me(ge=>s.get(ge)!==O,q,6),u.restore(),me(ge=>s.get(ge)===O,Z,1.6)):me(()=>!0,te?"#ff2222":"rgba(255,255,255,0.45)",te?3.5:1.1);const Q=de.cx,le=de.cy,Se=T!=null&&T.has(P)?"scope":X1(e.world,P,e.regions);if(Se!=="water"){const ge=M&&e.launchSource===P?Math.min(1,(E-M.startTime)/(.24*M.duration)):0;tM(u,Se,Q,le,A,ge,T==null?void 0:T.get(P))}if(U.type==="pentagon"&&o&&o.has(P)&&o.get(P)!==!1){const ge=Math.max(8,Math.min(14,_*.085)),N=ge*1.65,D=ge*1.5,$=Q-N/2,ne=le-D/2,ee=u.createLinearGradient($,ne,$+N,ne+D);ee.addColorStop(0,"#ff5353"),ee.addColorStop(1,"#911022"),u.fillStyle=ee,u.fillRect($,ne,N,D),u.strokeStyle="#ffffff",u.lineWidth=1.2,u.strokeRect($,ne,N,D),u.fillStyle="#850b23",u.fillRect($,ne+D*.26,N,D*.09),u.fillStyle="#f42c39",u.fillRect($-1,ne,N+2,D*.26);const ce=Math.max(2.5,ge*.34);u.fillStyle="#ffd700",u.fillRect(Q-ce/2,ne,ce,D),u.fillRect($,le-ce/2,N,ce),u.strokeStyle="#ffd700",u.lineWidth=1.6,u.beginPath(),u.ellipse(Q-ce*.9,ne-1.5,ce*.9,ce*.55,-.35,0,yt),u.ellipse(Q+ce*.9,ne-1.5,ce*.9,ce*.55,.35,0,yt),u.stroke()}if(te){const ge=Math.max(10,Math.min(18,_*.1));u.strokeStyle="#ff3333",u.lineWidth=2,u.beginPath(),u.arc(Q,le,ge,0,yt),u.moveTo(Q-ge*1.4,le),u.lineTo(Q+ge*1.4,le),u.moveTo(Q,le-ge*1.4),u.lineTo(Q,le+ge*1.4),u.stroke(),u.fillStyle="#fff",u.font="bold 10px monospace",u.textAlign="center",u.textBaseline="bottom",u.fillText(os(t,P),Q,le-ge-3)}}this._projectedFaces.push({faceIdx:P,polys:ae})}this._projectedVertices=[];const C=Math.max(4.5,Math.min(10,_*.055*(y.length<=100?1.15:y.length<=200?.9:.7))),L=new Map;Array.isArray(a)&&a.forEach(P=>{L.set(P.vertexIdx,P)});const R=e.canInteract!==!1;for(let P=0;P<y.length;P++){if(to(e.world,P))continue;const{lon:U,lat:z}=b[P],B=Rn(U,z),F=this._toCanvas(B.x,B.y);this._projectedVertices.push({vIdx:P,cx:F.cx,cy:F.cy});const G=n.get(P),W=(I=e.torpedoTargets)==null?void 0:I.has(P),O=R&&!c&&this.hoveredVertex===P&&(!e.torpedoTargets||W);G!==void 0&&r[G]?(u.beginPath(),u.arc(F.cx,F.cy,C*(O?1.4:W?1.2:1),0,yt),u.fillStyle=`#${r[G].color.getHexString()}`,u.fill(),u.strokeStyle=O?"#ffffff":W?"#62f3ff":"#111111",u.lineWidth=O||W?2.5:1.5,u.stroke()):!O&&w.vertexToFaces[P].some(te=>s.has(te)||e.world.fallout.has(te))?(u.beginPath(),u.arc(F.cx,F.cy,C*.83,0,yt),u.lineWidth=1.7,u.strokeStyle="#fff4bf",u.stroke()):O?(u.beginPath(),u.arc(F.cx,F.cy,C*1.15,0,yt),u.fillStyle="rgba(200, 200, 200, 0.85)",u.fill(),u.strokeStyle="#ffffff",u.lineWidth=2,u.stroke()):(u.beginPath(),u.arc(F.cx,F.cy,Math.max(2,C*.3),0,yt),u.fillStyle="rgba(255, 255, 255, 0.25)",u.fill()),P===e.suggestedVertex&&(u.beginPath(),u.arc(F.cx,F.cy,C*1.7,0,yt),u.lineWidth=3,u.strokeStyle="#ffed38",u.stroke());const q=L.get(P);if(q){const te=C*2.25,ae=u.createRadialGradient(F.cx,F.cy,C*.65,F.cx,F.cy,te);ae.addColorStop(0,"rgba(255, 255, 255, 0.6)"),ae.addColorStop(.55,`${q.color||"#ffffff"}55`),ae.addColorStop(1,"rgba(255, 255, 255, 0)"),u.beginPath(),u.arc(F.cx,F.cy,te,0,yt),u.fillStyle=ae,u.fill()}}for(const P of this.flights){const U=(E-P.startTime)/P.duration,z=P.nuke?Math.max(0,(U-.24)/.76):U,B=q=>{const te=nc(P.path(q),this.centralMeridian,this.centerLat),ae=Hs(te),X=Rn(ae.lon,ae.lat),Y=this._toCanvas(X.x,X.y);return P.nuke&&(Y.cy-=4*q*(1-q)*_*.5),Y};if(P.nuke&&U<.56){const q=B(0),te=U/.56;u.fillStyle="rgba(235,240,250,"+(1-te)*.84+")";for(let ae=0;ae<12;ae++){const X=A*te*1.35;u.beginPath(),u.arc(q.cx+X*Math.sin(ae*2.4),q.cy+X*Math.cos(ae*2.4),A*te*.65,0,yt),u.fill()}if(!z)continue}const F=Math.max(0,z-.35),G=16;u.beginPath();let W=null;for(let q=0;q<=G;q++){const te=F+(z-F)*(q/G),ae=B(te);!W||Math.hypot(ae.cx-W.cx,ae.cy-W.cy)>_*1.8?u.moveTo(ae.cx,ae.cy):u.lineTo(ae.cx,ae.cy),W=ae}u.strokeStyle=P.nuke?"#ffd06a":"rgba(0, 238, 255, 0.85)",u.lineWidth=3,u.stroke();const O=B(z);if(P.nuke){const q=B(Math.max(0,z-.01));u.save(),u.translate(O.cx,O.cy),u.rotate(Math.atan2(O.cy-q.cy,O.cx-q.cx)),u.fillStyle="#fffaf2",u.fillRect(-9,-4,16,8),u.fillStyle="#e53832",u.fillRect(-11,-5,4,10),u.beginPath(),u.moveTo(7,-4),u.lineTo(15,0),u.lineTo(7,4),u.fill(),u.restore();continue}u.beginPath(),u.arc(O.cx,O.cy,6,0,yt),u.fillStyle="#ffffff",u.fill(),u.strokeStyle="#00eeff",u.lineWidth=3,u.stroke()}this.ripples=this.ripples.filter(P=>E-P.startTime<P.duration);for(const P of this.ripples){const U=(E-P.startTime)/P.duration,z=nc(P.vec3,this.centralMeridian,this.centerLat),B=Hs(z),F=Rn(B.lon,B.lat),G=this._toCanvas(F.x,F.y);u.beginPath(),u.arc(G.cx,G.cy,8+U*_*.45,0,yt),u.strokeStyle=P.color,u.globalAlpha=1-U,u.lineWidth=4*(1-U)+1,u.stroke(),u.globalAlpha=1}u.restore(),this._traceOvalPath(u),u.strokeStyle=c?"#ff3333":"rgba(255,255,255,0.65)",u.lineWidth=c?3:2,u.stroke(),u.restore()}}class iM{constructor({gameLogger:e,getContext:t}){this.gameLogger=e,this.getContext=t,this.isOpen=new URLSearchParams(window.location.search).get("debug")==="1",this._createDOM()}_createDOM(){this.panel=document.createElement("div"),this.panel.id="game-log-panel",this.panel.style.position="fixed",this.panel.style.bottom="calc(var(--control-height, 52px) + 16px + env(safe-area-inset-bottom))",this.panel.style.left="12px",this.panel.style.width="min(460px, calc(100vw - 24px))",this.panel.style.height="min(220px, 54dvh)",this.panel.style.background="rgba(10, 12, 22, 0.88)",this.panel.style.border="2px solid rgba(255,255,255,0.6)",this.panel.style.borderRadius="6px",this.panel.style.boxShadow="4px 4px 0px #000",this.panel.style.color="#fff",this.panel.style.fontFamily="monospace",this.panel.style.fontSize="12px",this.panel.style.zIndex="3200",this.panel.style.display="none",this.panel.style.flexDirection="column",this.panel.style.pointerEvents="auto";const e=document.createElement("div");e.style.display="flex",e.style.justifyContent="space-between",e.style.alignItems="center",e.style.padding="6px 10px",e.style.background="rgba(255,255,255,0.08)",e.style.borderBottom="1px solid rgba(255,255,255,0.2)";const t=document.createElement("span");t.innerText="GAME LOG",t.style.fontFamily="'Press Start 2P', cursive",t.style.fontSize="10px",t.style.color="#ffcc00",e.appendChild(t);const n=document.createElement("div");n.style.display="flex",n.style.gap="6px";const s=document.createElement("button");s.innerText="JSON",s.title="Download full game log as JSON",s.style.background="#205080",s.style.color="#fff",s.style.border="1px solid #fff",s.style.padding="3px 8px",s.style.fontSize="10px",s.style.fontFamily="monospace",s.style.cursor="pointer",s.onclick=()=>this.downloadJson(),n.appendChild(s);const o=document.createElement("button");o.innerText="×",o.title="Close log",o.style.background="#444",o.style.color="#fff",o.style.border="1px solid #fff",o.style.padding="2px 7px",o.style.fontSize="12px",o.style.cursor="pointer",o.onclick=()=>this.setOpen(!1),n.appendChild(o),e.appendChild(n),this.panel.appendChild(e),this.list=document.createElement("div"),this.list.style.flex="1",this.list.style.overflowY="auto",this.list.style.padding="6px 10px",this.list.style.lineHeight="1.45",this.panel.appendChild(this.list),document.body.appendChild(this.panel)}setOpen(e){this.isOpen=e,this.panel.style.display=this.isOpen?"flex":"none",this.isOpen&&this.render()}toggle(){return this.setOpen(!this.isOpen),this.isOpen}downloadJson(){const e={gameId:this.gameLogger.gameId,startedAt:this.gameLogger.startedAt,exportedAt:new Date().toISOString(),status:this.gameLogger.status,config:this.gameLogger.config,players:this.gameLogger.players,summary:this.gameLogger.summary,events:[...this.gameLogger.getHistory()].reverse().map(o=>({...o,timestamp:o.timestamp instanceof Date?o.timestamp.toISOString():o.timestamp}))},t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=`${this.gameLogger.gameId||"land-game-log"}.json`,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}render(){var o;if(!this.isOpen){this.panel.style.display="none";return}this.panel.style.display="flex";const e=this.getContext(),t=e&&e.players||[],n=e?e.connectivity:null,s=this.gameLogger.getHistory();this.list.innerHTML="";for(let r=0;r<Math.min(s.length,80);r++){const a=s[r],c=document.createElement("div");c.style.marginBottom="2px";const l=a.timestamp instanceof Date?a.timestamp.toLocaleTimeString([],{hour12:!1}):"";let f="System",h="aaaaaa",u="";if(a.playerIndex!==null&&t.length>0){const g=t.find(d=>d.id===a.playerIndex);g&&(h=g.color.getHexString(),f=`P${g.id+1}`,g.type==="human"&&g.name&&(f+=" "+g.name),g.type==="ai"&&(u=` (AI-${g.difficulty||"?"})`))}let p="";a.action==="CAPTURE_LAND"&&a.details&&a.details.tileId!==void 0?p=`[${os(n,a.details.tileId)}]`:["BOMB_TRIGGERED","NUKE_STRIKE","MYSTERY_BOX","SUBMARINE_CAPTURED","PERISCOPE","SILO_CAPTURED"].includes(a.action)&&a.targetIndex!==null?p=`[${os(n,a.targetIndex)}]`:a.targetIndex!==null&&(p=`[${Eh(n,a.targetIndex)}]`);let v="";const m=a.details||{};if(m.message?v+=m.message:m.result&&(v+=m.result),a.action==="GAME_START"&&m.mapSize&&(v+=`Map:${m.mapSize}`),m.destroyedPucks!==void 0){const g=(o=m.losses)==null?void 0:o.map((d,_)=>d?"P"+(_+1)+" −"+d:"").filter(Boolean);v=m.destroyedPucks+(m.destroyedPucks===1?" puck":" pucks"),g!=null&&g.length&&(v+=" ("+g.join(", ")+")"),v+=a.action==="TORPEDO_STRIKE"?" • Land intact":" • "+m.destroyedTiles+(m.destroyedTiles===1?" tile lost":" tiles lost"),a.action==="NUKE_STRIKE"&&(v+=" • Fallout")}a.action==="GAME_OVER"&&(m.winner!==-1&&m.winner!==void 0?v+=`Winner:P${m.winner+1} (${m.scores?m.scores.join("-"):""})`:m.ties&&m.ties.length>0&&(v+=`Tie (${m.scores?m.scores.join("-"):""})`)),c.innerHTML=`<span style="color:#777">T${a.turn} ${l}</span> <span style="color:#${h};font-weight:bold">${un(f+u)}</span>: <span style="color:#eee">${a.action}</span> <span style="color:#ffcc00">${p}</span> <span style="color:#9ad">${un(v)}</span>`,this.list.appendChild(c)}this.list.scrollTop=0}}function sM(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=64/2,s=t.createRadialGradient(n,n,n*.15,n,n,n);return s.addColorStop(0,"rgba(255, 255, 255, 0.75)"),s.addColorStop(.45,"rgba(255, 255, 255, 0.32)"),s.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=s,t.fillRect(0,0,64,64),new e_(e)}class oM{constructor(e){this.parentGroup=e,this.meshesByVertex=new Map,this.entries=[],this._glowTexture=null}_getTexture(){return this._glowTexture||(this._glowTexture=sM()),this._glowTexture}clear(){for(const e of this.meshesByVertex.values())this.parentGroup.remove(e),e.geometry.dispose(),e.material.dispose();this.meshesByVertex.clear(),this.entries=[]}removeMove(e){const t=this.meshesByVertex.get(e);t&&(this.parentGroup.remove(t),t.geometry.dispose(),t.material.dispose(),this.meshesByVertex.delete(e)),this.entries=this.entries.filter(n=>n.vertexIdx!==e)}clearPlayer(e){const t=[];for(const n of this.entries)if(n.playerId===e){const s=this.meshesByVertex.get(n.vertexIdx);s&&(this.parentGroup.remove(s),s.geometry.dispose(),s.material.dispose(),this.meshesByVertex.delete(n.vertexIdx))}else t.push(n);this.entries=t}addMove(e,t,n,s="#ffffff",o=.04,r=null){if(this.removeMove(e),this.entries.push({vertexIdx:e,step:n,color:s,playerId:r}),!t)return;const a=Math.max(.06,o*4.8),c=new No(a,a),l=new an({map:this._getTexture(),color:new Ge(s),transparent:!0,opacity:.65,blending:wo,depthWrite:!1,side:Xt}),f=new gt(c,l),h=t.clone().normalize();f.quaternion.setFromUnitVectors(new H(0,0,1),h),f.position.copy(t).add(h.clone().multiplyScalar(o*.25)),this.parentGroup.add(f),this.meshesByVertex.set(e,f)}getEntries(){return this.entries}}const Fr=400,rM=1500,aM=400,cM=150,Nu=1.959963984540054,rd=Math.LN10,Uu=rd/Fr,yr=Fr/rd;function lM(i){if(i>=0)return 1/(1+Math.exp(-i));const e=Math.exp(i);return e/(1+e)}function fM(i){const e=i.length,t=new Array(e);for(let s=0;s<e;s++){const o=new Float64Array(2*e);for(let r=0;r<e;r++)o[r]=i[s][r];o[e+s]=1,t[s]=o}for(let s=0;s<e;s++){let o=s,r=Math.abs(t[s][s]);for(let l=s+1;l<e;l++){const f=Math.abs(t[l][s]);f>r&&(r=f,o=l)}if(r<1e-12)return null;if(o!==s){const l=t[s];t[s]=t[o],t[o]=l}const a=t[s][s],c=t[s];for(let l=s;l<2*e;l++)c[l]/=a;for(let l=0;l<e;l++){if(l===s)continue;const f=t[l][s];if(f===0)continue;const h=t[l];for(let u=s;u<2*e;u++)h[u]-=f*c[u]}}const n=new Array(e);for(let s=0;s<e;s++)n[s]=t[s].slice(e);return n}function uM(i,e){const t=i.length,n=i.map(r=>Float64Array.from(r)),s=Float64Array.from(e);for(let r=0;r<t;r++){let a=r,c=Math.abs(n[r][r]);for(let h=r+1;h<t;h++){const u=Math.abs(n[h][r]);u>c&&(c=u,a=h)}if(c<1e-12)return null;if(a!==r){const h=n[r];n[r]=n[a],n[a]=h;const u=s[r];s[r]=s[a],s[a]=u}const l=n[r][r],f=n[r];for(let h=r+1;h<t;h++){const u=n[h][r]/l;if(u===0)continue;const p=n[h];for(let v=r;v<t;v++)p[v]-=u*f[v];s[h]-=u*s[r]}}const o=new Float64Array(t);for(let r=t-1;r>=0;r--){let a=s[r];const c=n[r];for(let l=r+1;l<t;l++)a-=c[l]*o[l];o[r]=a/c[r]}return o}function hM(i){const e=[];for(const t of i){if(!t)continue;let n=null,s=null,o=null;t.seat0Id!=null&&t.seat1Id!=null?(n=t.seat0Id,s=t.seat1Id,typeof t.score0=="number"?o=t.score0:t.isDraw||t.winnerSeat===-1||t.winnerId==null?o=.5:o=t.winnerSeat===0||t.winnerId===n?1:0):t.spec&&t.metrics&&Array.isArray(t.spec.strategies)&&t.spec.strategies.length===2?([n,s]=t.spec.strategies,o=t.metrics.winner===0?1:t.metrics.winner===1?0:.5):t.first!=null&&t.second!=null&&(n=t.first,s=t.second,typeof t.score=="number"?o=t.score:t.winner===n?o=1:t.winner===s?o=0:o=.5),!(n==null||s==null||n===s||o==null)&&e.push({seat0Id:n,seat1Id:s,score0:o})}return e}function dM(i=[],e=[],t={}){const{anchorId:n="hard",anchorRating:s=rM,priorStdElo:o=aM,modelFirstPlayerAdvantage:r=!0,firstAdvantagePriorStdElo:a=cM,maxIterations:c=50}=t,l=hM(e),f=new Set(i.filter(Boolean)),h=new Map;for(const P of f)h.set(P,0);for(const P of l)f.add(P.seat0Id),f.add(P.seat1Id),h.set(P.seat0Id,(h.get(P.seat0Id)||0)+1),h.set(P.seat1Id,(h.get(P.seat1Id)||0)+1);const u=Array.from(f).filter(P=>(h.get(P)||0)>0),p={};for(const P of f)p[P]={elo:null,eloError:null,games:h.get(P)||0};if(u.length<2||l.length===0)return{scale:Fr,model:"bradley-terry-elo",anchorId:null,anchorRating:s,firstPlayerAdvantage:0,firstPlayerAdvantageError:null,ratingsById:p};const v=u.length,m=new Map(u.map((P,U)=>[P,U])),g=l.map(P=>({i:m.get(P.seat0Id),j:m.get(P.seat1Id),s:P.score0})),d=!!r,_=v+(d?1:0),y=o>0?1/(o*Uu)**2:1e-8,x=a>0?1/(a*Uu)**2:1e-8,S=new Float64Array(_),b=P=>{let U=0;const z=d?P[v]:0;for(let F=0;F<g.length;F++){const{i:G,j:W,s:O}=g[F],q=P[G]+z-P[W],te=q>0?q+Math.log1p(Math.exp(-q)):Math.log1p(Math.exp(q));U+=O*q-te}let B=0;for(let F=0;F<v;F++)B+=P[F]*P[F];return U-=.5*y*B,d&&(U-=.5*x*P[v]*P[v]),U},T=P=>{const U=new Float64Array(_),z=Array.from({length:_},()=>new Float64Array(_)),B=d?P[v]:0;for(let F=0;F<g.length;F++){const{i:G,j:W,s:O}=g[F],q=P[G]+B-P[W],te=lM(q),ae=te*(1-te),X=O-te;U[G]+=X,U[W]-=X,z[G][G]+=ae,z[W][W]+=ae,z[G][W]-=ae,z[W][G]-=ae,d&&(U[v]+=X,z[v][v]+=ae,z[G][v]+=ae,z[v][G]+=ae,z[W][v]-=ae,z[v][W]-=ae)}for(let F=0;F<v;F++)U[F]-=y*P[F],z[F][F]+=y;return d&&(U[v]-=x*P[v],z[v][v]+=x),{g:U,H:z}};let E=b(S);for(let P=0;P<c;P++){const{g:U,H:z}=T(S),B=uM(z,U);if(!B)break;let F=0;for(let O=0;O<_;O++){const q=Math.abs(B[O]);q>F&&(F=q)}if(F<1e-11)break;let G=1;const W=new Float64Array(_);for(;G>=1e-6;){for(let q=0;q<_;q++)W[q]=S[q]+G*B[q];const O=b(W);if(O>=E-1e-12){S.set(W),E=O;break}G*=.5}if(G<1e-6)break}const{H:M}=T(S),w=fM(M);let A=null,C=0;if(n&&m.has(n))A=n,C=S[m.get(n)];else{let P=0;for(let U=0;U<v;U++)P+=S[U];C=P/v}const L=1/v;for(let P=0;P<v;P++){const U=u[P],z=s+(S[P]-C)*yr;let B=null;if(w){let F=0;for(let G=0;G<v;G++){const W=(G===P?1:0)-L;for(let O=0;O<v;O++){const q=(O===P?1:0)-L;F+=W*w[G][O]*q}}B=Nu*yr*Math.sqrt(Math.max(0,F))}p[U]={elo:z,eloError:B,games:h.get(U)||0}}const R=d?S[v]*yr:0,I=d&&w?Nu*yr*Math.sqrt(Math.max(0,w[v][v])):null;return{scale:Fr,model:"bradley-terry-elo",anchorId:A,anchorRating:s,firstPlayerAdvantage:R,firstPlayerAdvantageError:I,ratingsById:p}}const pM=Object.freeze({Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5}),Ou=["#ff3333","#33ff33","#3333ff","#ffff33","#33ffff","#ff33ff","#ff8800","#8833ff"],ic=new Map;function mM(i,e){const t=String(i??2026).trim();return/^-?\d+$/.test(t)?String(Number(t)+e):`${t||"seed"}-${e+1}`}function gM(i="Small"){const t=new Sh(2,pM[i]??1).userData.connectivity;return{connectivity:t,graph:ft(t)}}function vM({mapSize:i="Small",movesPerTurn:e=3,strategies:t=["hard","medium"],difficulties:n=null,seed:s=null,budgetMs:o=ko,label:r="",collectLog:a=!0}={}){const c=Array.isArray(n)&&n.length>0?n:t;ic.has(i)||ic.set(i,gM(i));const{connectivity:l,graph:f}=ic.get(i),h=new Map,u=new Map,p=new Map;l.faces.forEach((Y,ie)=>{Y.type==="pentagon"&&p.set(ie,ie)});const v=s!=null&&String(s)!=="",m=v?s:Math.random(),g=Li(`${m}|engine`),d=c.map((Y,ie)=>Li(`${m}|seat:${ie}|strategy:${Y}`)),_=c.map((Y,ie)=>({id:ie,name:`P${ie+1} (${ai(Y)})`,type:"ai",difficulty:Y,strategyId:Y,color:Ou[ie%Ou.length],lastPuckIndex:null,torpedoes:0,nextTurnPenalty:0})),y=new Array(_.length).fill(0);let x=0;const S=console.log;console.log=()=>{};let b=null;const T={version:cl,ruleset:ll,mapSize:i,totalFaces:f.faceCount,totalVertices:f.vertexCount,maxMoves:e,source:"ai-tournament",seed:v?String(s):null,budgetMs:o,label:r};a&&(b=new nd,b.reset(T,_),b.log(null,"GAME_START",null,T));const E=(Y,ie,de=null,Ae={})=>{b&&b.log(Y,ie,de,Ae)};let M=0,w=1,A=null,C=0,L="turn_cap",R=-1,I=[];const P={},U=_.map(()=>({totalMs:0,count:0})),z=new Array(_.length).fill(0),B=new Array(_.length).fill(0),F=new Array(_.length).fill(0),G=new Array(_.length).fill(0),W=(Y,ie,de)=>{U[Y].totalMs+=de,U[Y].count++,P[ie]||(P[ie]={totalMs:0,count:0}),P[ie].totalMs+=de,P[ie].count++},O=Qc({connectivity:l,vertexOwners:h,faceOwners:u,mysteryBoxData:p,players:_,scores:y,rng:g,log:E}),q=Math.max(120,f.vertexCount*2);let te=!1;try{for(let Y=1;Y<=q&&!te;Y++){w=Y;const ie=_[M];Y>1&&(b&&b.incrementTurn(),E(ie,"TURN_START"),Lh(O));let de=0;const Ae=Ch(e,ie.nextTurnPenalty||0);let Z=Ae.maxMoves;for(ie.nextTurnPenalty=Ae.remainingPenalty;de<Z&&!te;){const Ce=Fh(ie.strategyId,{connectivity:l,world:O,vertexOwners:h,faceOwners:u,mysteryBoxData:p,playerId:ie.id,difficulty:ie.strategyId,movesRemaining:Z-de,players:_,scores:y,rng:d[ie.id],budgetMs:o});W(ie.id,ie.strategyId,Ce.durationMs);let me=Ce.move;if(!Ce.isLegal){z[ie.id]++;const Q=jr(l,h,u,ie.id);Q.emptyVertices.length>0?me=Q.emptyVertices[0]:Q.stealableVertices.length>0?me=Q.stealableVertices[0]:me=-1}if(typeof me=="object"){Uh(O,ie.id,me),me.type==="nuke"&&F[ie.id]++;const Q=Qi(O);Q.isGameOver&&(te=!0,R=Q.winnerId,I=Q.tiePlayers,L=Q.reason),x=0;continue}if(me===-1){x++;const Q=di(l,h,u,O.fallout);E(ie,Q?"PASS":"NO_MOVES",null,{message:Q?"Passed":"No valid moves available"});const le=Qi(O,x);le.isGameOver&&(te=!0,R=le.winnerId,I=le.tiePlayers,L=le.reason);break}if(h.has(me)){const Q=h.get(me);if(Q!==ie.id&&!Ir(l,me,Q,u))h.delete(me),x=0,de++,E(ie,"TAKEOVER",me,{victimId:Q});else break}else{h.set(me,ie.id),ie.lastPuckIndex=me,x=0,de++,E(ie,"PLACE",me);const Q=Th(l,h,u,ie.id,O.fallout),le=Q.capturedComponents&&Q.capturedComponents.length>0?Q.capturedComponents:Q.capturedFaces.length>0?[Q.capturedFaces]:[];let Se=0;for(const N of le){if(te)break;for(const D of N){if(te)break;const $=Dh(O,ie.id,D);if(!$)continue;Se++;const{reward:ne}=$;if(!ne||ne.type==="BOMB")continue;const ee={result:ne.type,message:ne.message};if(ne.type==="PENALTY"){const ce=Ah(de,Z,-ne.moveDelta);Z=ce.newMaxMoves,ie.nextTurnPenalty+=ce.carryover,Object.assign(ee,{appliedNow:ce.appliedNow,carryover:ce.carryover})}else ne.type==="BONUS"?Z+=ne.moveDelta:ne.type==="NUKE"&&B[ie.id]++;E(ie,"MYSTERY_BOX",D,ee)}if(y[ie.id]>=rs(O))break}Se>0&&(A===null&&(A=Y),Se>C&&(C=Se),Se>=2&&G[ie.id]++);const ge=Qi(O,x);ge.isGameOver&&(te=!0,R=ge.winnerId,I=ge.tiePlayers,L=ge.reason)}}M=(M+1)%_.length}if(!te){let Y=-1,ie=[];y.forEach((de,Ae)=>{de>Y?(Y=de,ie=[Ae]):de===Y&&ie.push(Ae)}),ie.length===1?R=ie[0]:I=ie}E(null,"GAME_OVER",null,{winner:R,ties:I,scores:[...y],reason:L,winThreshold:rs(O),fallout:[...O.fallout]})}finally{console.log=S}const ae=L==="turn_cap";return{record:b?{gameId:b.gameId,startedAt:b.startedAt,updatedAt:new Date().toISOString(),status:"completed",config:b.config,players:b.players,summary:{...b.summary,reason:L,isTurnCapped:ae,firstCaptureTurn:A,maxMultiCapture:C,silosBuiltByPlayer:B,nukesFiredByPlayer:F,multiCapByPlayer:G,illegalMovesByPlayer:z},events:[...b.getHistory()].reverse().map(Y=>({...Y,timestamp:Y.timestamp instanceof Date?Y.timestamp.toISOString():Y.timestamp}))}:null,metrics:{winner:R,ties:I,scores:[...y],turns:b?b.turnNumber:w,firstCaptureTurn:A,maxMultiCapture:C,endReason:L,isTurnCapped:ae,seed:v?String(s):null,strategies:[...c],moveTimesByDiff:P,moveTimesByStrategy:P,moveTimesByPlayer:U,illegalMovesByPlayer:z,silosBuiltByPlayer:B,nukesFiredByPlayer:F,multiCapByPlayer:G}}}function ad({entrants:i=[],baseSeed:e=2026,seedPairsPerMatchup:t=2,mapSize:n="Small",movesPerTurn:s=3,budgetMs:o=ko}={}){const r=[],a=new Set;for(const u of i)!u||a.has(u)||(a.add(u),r.push(u));const c=Math.max(1,Math.floor(Number(t)||1)),l=[];let f=0,h=0;for(let u=0;u<r.length;u++)for(let p=u+1;p<r.length;p++){const v=r[u],m=r[p];for(let g=0;g<c;g++){const d=mM(e,g);l.push({gameIndex:f++,matchupIndex:h,pairIndex:g,seed:d,seatOrder:"normal",strategies:[v,m],mapSize:n,movesPerTurn:s,budgetMs:o,label:`rr_${h+1}_p${g+1}_ab`}),l.push({gameIndex:f++,matchupIndex:h,pairIndex:g,seed:d,seatOrder:"swapped",strategies:[m,v],mapSize:n,movesPerTurn:s,budgetMs:o,label:`rr_${h+1}_p${g+1}_ba`})}h++}return l}function sc(i,e=[]){var f,h;const t=new Map,n={},s=u=>{if(!t.has(u)){const p=ms(u);t.set(u,{id:u,name:p?p.name:ai(u),kind:p?p.kind:"model",games:0,wins:0,draws:0,losses:0,points:0,winRate:0,totalTerritory:0,meanTerritory:0,totalMoveMs:0,totalMoves:0,meanMoveMs:0,turnCappedGames:0,illegalMoves:0})}return n[u]||(n[u]={}),t.get(u)};for(const u of i)s(u);const o=[];let r=0,a=0;for(const u of e){const p=u.spec,v=u.metrics,[m,g]=p.strategies,d=s(m),_=s(g),y=v.winner===-1,x=!!(v.isTurnCapped||v.endReason==="turn_cap");x&&r++,y&&a++;const S=(w,A,C)=>{var U,z;const L=v.winner===C,R=!y&&!L;w.games++,L?(w.wins++,w.points+=1):y?(w.draws++,w.points+=.5):R&&w.losses++,w.totalTerritory+=v.scores[C]||0;const I=(U=v.moveTimesByPlayer)==null?void 0:U[C];I&&(w.totalMoveMs+=I.totalMs,w.totalMoves+=I.count),x&&w.turnCappedGames++,w.illegalMoves+=((z=v.illegalMovesByPlayer)==null?void 0:z[C])||0,n[w.id][A]||(n[w.id][A]={games:0,wins:0,draws:0,losses:0,territoryFor:0,territoryAgainst:0,turnCapped:0});const P=n[w.id][A];P.games++,L?P.wins++:y?P.draws++:P.losses++,P.territoryFor+=v.scores[C]||0,P.territoryAgainst+=v.scores[1-C]||0,x&&P.turnCapped++};S(d,g,0),S(_,m,1);const b=((f=v.moveTimesByPlayer)==null?void 0:f[0])||{totalMs:0,count:0},T=((h=v.moveTimesByPlayer)==null?void 0:h[1])||{totalMs:0,count:0},E=b.count>0?b.totalMs/b.count:0,M=T.count>0?T.totalMs/T.count:0;o.push({gameIndex:p.gameIndex,pairIndex:p.pairIndex,seed:p.seed,seatOrder:p.seatOrder,seat0Id:m,seat0Name:d.name,seat1Id:g,seat1Name:_.name,scores:[...v.scores],winnerSeat:v.winner,winnerId:v.winner===0?m:v.winner===1?g:null,winnerName:v.winner===0?d.name:v.winner===1?_.name:"Draw",isDraw:y,turns:v.turns,endReason:v.endReason,isTurnCapped:x,meanMoveMsBySeat:[E,M],illegalMovesBySeat:[...v.illegalMovesByPlayer||[0,0]]})}const c=dM(Array.from(t.keys()),o);return{standings:Array.from(t.values()).map(u=>{const p=c.ratingsById[u.id];return{...u,elo:p?p.elo:null,eloError:p?p.eloError:null,winRate:u.games>0?u.wins/u.games:0,meanTerritory:u.games>0?u.totalTerritory/u.games:0,meanMoveMs:u.totalMoves>0?u.totalMoveMs/u.totalMoves:0}}).sort((u,p)=>p.points!==u.points?p.points-u.points:p.meanTerritory!==u.meanTerritory?p.meanTerritory-u.meanTerritory:p.wins!==u.wins?p.wins-u.wins:u.losses!==p.losses?u.losses-p.losses:u.id.localeCompare(p.id)),matches:o,headToHead:n,elo:{scale:c.scale,model:c.model,anchorId:c.anchorId,anchorRating:c.anchorRating,firstPlayerAdvantage:c.firstPlayerAdvantage,firstPlayerAdvantageError:c.firstPlayerAdvantageError},totals:{completedGames:o.length,turnCappedGames:r,draws:a}}}async function yM({entrants:i=[],mapSize:e="Small",movesPerTurn:t=3,baseSeed:n=2026,seedPairsPerMatchup:s=2,budgetMs:o=ko,collectLogs:r=!1,onProgress:a=null,signal:c=null}={}){const l=ad({entrants:i,baseSeed:n,seedPairsPerMatchup:s,mapSize:e,movesPerTurn:t,budgetMs:o}),f=[],h=l.length,u=()=>new Promise(m=>setTimeout(m,0));for(let m=0;m<l.length&&!(c&&c.aborted);m++){const g=l[m];if(a&&a({phase:"running",completed:m,total:h,currentSpec:g,summary:sc(i,f)}),await u(),c&&c.aborted)break;const{record:d,metrics:_}=vM({mapSize:g.mapSize,movesPerTurn:g.movesPerTurn,strategies:g.strategies,seed:g.seed,budgetMs:g.budgetMs,label:g.label,collectLog:r});f.push({spec:g,metrics:_,record:d}),a&&a({phase:"match_complete",completed:f.length,total:h,currentSpec:g,lastMatch:f[f.length-1],summary:sc(i,f)})}const p=sc(i,f),v={aborted:!!(c&&c.aborted),config:{version:cl,ruleset:ll,entrants:[...i],mapSize:e,movesPerTurn:t,baseSeed:String(n),seedPairsPerMatchup:s,budgetMs:o,scheduledGames:h},...p,records:r?f.map(m=>m.record).filter(Boolean):[]};return a&&a({phase:v.aborted?"aborted":"done",completed:f.length,total:h,currentSpec:null,summary:p}),v}function _M(i,e){return e||i==="turn_cap"?'<span class="tourn-badge-cap">TURN CAP</span>':un({majority:"Majority",board_full:"Board Full",no_moves:"No Moves",all_faces:"All Tiles"}[i]||i||"Done")}class xM{constructor(){this.overlay=null,this.worker=null,this.abortController=null,this.isRunning=!1,this.lastResult=null,this.selectedIds=new Set,this._ensureStyles()}_ensureStyles(){if(document.getElementById("tournament-modal-styles"))return;const e=document.createElement("style");e.id="tournament-modal-styles",e.textContent=`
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
            .tourn-elo-err {
                color: #8f9bb3;
                font-size: 10px;
                margin-left: 3px;
            }
            .tourn-elo-note {
                color: #8f9bb3;
                font-size: 11px;
                margin-top: 8px;
            }
            .tourn-empty {
                color: #8f9bb3;
                font-size: 12px;
                padding: 8px 0;
            }
        `,document.head.appendChild(e)}_initDefaultSelections(){const e=xo();this.selectedIds.clear();for(const t of e)(t.kind==="model"||t.id==="hard")&&this.selectedIds.add(t.id);this.selectedIds.size<2&&this.selectedIds.add("medium")}_ensureOverlay(){if(!this.overlay){this.overlay=document.createElement("div"),this.overlay.id="tournament-overlay",this.overlay.innerHTML=`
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
        `,document.body.appendChild(this.overlay),this.overlay.querySelector("#tourn-close-btn").addEventListener("click",()=>this.close()),this.overlay.querySelector("#tourn-run-btn").addEventListener("click",()=>this.startRun()),this.overlay.querySelector("#tourn-stop-btn").addEventListener("click",()=>this.stopRun()),this.overlay.querySelector("#tourn-export-btn").addEventListener("click",()=>this.exportJson());for(const e of["tourn-map-size","tourn-moves","tourn-seed","tourn-seed-pairs"])this.overlay.querySelector(`#${e}`).addEventListener("input",()=>this._updateSchedulePreview())}}_renderEntrants(){const e=this.overlay.querySelector("#tourn-entrants"),t=this.overlay.querySelector("#tourn-roster-note"),n=xo(),s=tl(),o=new Set(n.map(r=>r.id));for(const r of[...this.selectedIds])o.has(r)||this.selectedIds.delete(r);this.selectedIds.size===0&&this._initDefaultSelections(),e.innerHTML="";for(const r of n){const a=document.createElement("label");a.className="tourn-entrant-item";const c=document.createElement("input");c.type="checkbox",c.value=r.id,c.checked=this.selectedIds.has(r.id),c.disabled=this.isRunning,c.addEventListener("change",()=>{c.checked?this.selectedIds.add(r.id):this.selectedIds.delete(r.id),this._updateSchedulePreview()});const l=document.createElement("span");l.textContent=r.name;const f=document.createElement("span");f.className=`tourn-kind-tag ${r.kind==="model"?"model":""}`,f.textContent=r.kind==="model"?"MODEL":"BUILT-IN",a.appendChild(c),a.appendChild(l),a.appendChild(f),e.appendChild(a)}t.textContent=`Installed model bots: ${s.length} / ${$r.length}. Unfinished bots stay hidden until installed.`,this._updateSchedulePreview()}_readConfig(){const e=xo().filter(r=>this.selectedIds.has(r.id)).map(r=>r.id),t=this.overlay.querySelector("#tourn-map-size").value||"Small",n=Math.max(1,Math.min(9,parseInt(this.overlay.querySelector("#tourn-moves").value,10)||3)),s=this.overlay.querySelector("#tourn-seed").value.trim()||"2026",o=Math.max(1,Math.min(20,parseInt(this.overlay.querySelector("#tourn-seed-pairs").value,10)||2));return{entrants:e,mapSize:t,movesPerTurn:n,baseSeed:s,seedPairsPerMatchup:o,budgetMs:ko}}_updateSchedulePreview(){const e=this._readConfig(),t=this.overlay.querySelector("#tourn-schedule-info"),n=this.overlay.querySelector("#tourn-run-btn"),s=e.entrants.length,o=s*(s-1)/2,r=o*2*e.seedPairsPerMatchup;s<2?(t.textContent="Select at least 2 entrants to run a round robin.",n.disabled=!0):(t.textContent=`${s} entrants | ${o} matchup${o===1?"":"s"} | ${r} games (${e.seedPairsPerMatchup} seed pair${e.seedPairsPerMatchup===1?"":"s"}, seat-swapped)`,n.disabled=this.isRunning)}_setRunningUI(e){this.isRunning=e,this.overlay.querySelector("#tourn-run-btn").disabled=e||this.selectedIds.size<2,this.overlay.querySelector("#tourn-stop-btn").disabled=!e,this.overlay.querySelector("#tourn-export-btn").disabled=e||!this.lastResult;for(const t of this.overlay.querySelectorAll("#tourn-entrants input, #tourn-map-size, #tourn-moves, #tourn-seed, #tourn-seed-pairs"))t.disabled=e}_renderSummary(e){var c;const t=this.overlay.querySelector("#tourn-rankings"),n=this.overlay.querySelector("#tourn-matches");if(!e||!e.standings||e.standings.length===0){t.innerHTML='<div class="tourn-empty">Run a tournament to see standings.</div>',n.innerHTML='<div class="tourn-empty">No matches completed yet.</div>';return}const s=e.standings.map((l,f)=>{const h=(l.winRate*100).toFixed(1),u=typeof l.elo=="number"?`${Math.round(l.elo)}${typeof l.eloError=="number"?`<span class="tourn-elo-err">&plusmn;${Math.round(l.eloError)}</span>`:""}`:"&mdash;",p=l.turnCappedGames>0?`<span class="tourn-badge-cap">${l.turnCappedGames}</span>`:"0",v=l.illegalMoves>0?`<span class="tourn-badge-illegal" title="Illegal moves returned">ERR:${l.illegalMoves}</span>`:"";return`
                <tr>
                    <td>${f+1}</td>
                    <td><strong>${un(l.name)}</strong>${v}</td>
                    <td>${u}</td>
                    <td>${l.wins}-${l.draws}-${l.losses}</td>
                    <td>${l.points.toFixed(1)}</td>
                    <td>${h}%</td>
                    <td>${l.meanTerritory.toFixed(2)}</td>
                    <td>${l.meanMoveMs.toFixed(2)} ms</td>
                    <td>${p}</td>
                </tr>
            `}).join(""),o=e.elo;let r="";if(o&&((c=e.totals)==null?void 0:c.completedGames)>0){const l=o.anchorId?`${ai(o.anchorId)} = ${o.anchorRating}`:`Field mean = ${o.anchorRating}`,f=o.firstPlayerAdvantage??0,h=f>=0?"+":"";r=`<div class="tourn-elo-note">Chess-scale Elo (${un(l)}; +100 &approx; 64%, +200 &approx; 76%, +400 &approx; 91% expected score; first-seat edge ${h}${f.toFixed(1)} Elo; &plusmn; = 95% CI).</div>`}if(t.innerHTML=`
            <table class="tourn-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Entrant</th>
                        <th title="Chess-style Bradley-Terry Elo (400-pt logistic scale: +100 ≈ 64%, +200 ≈ 76%, +400 ≈ 91%)">Elo</th>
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
            ${r}
        `,!e.matches||e.matches.length===0){n.innerHTML='<div class="tourn-empty">Waiting for first match...</div>';return}const a=e.matches.map((l,f)=>{const h=l.seatOrder==="swapped"?"B/A":"A/B",u=l.isDraw?"Draw":`${un(l.winnerName)} wins`,p=`${l.meanMoveMsBySeat[0].toFixed(1)} / ${l.meanMoveMsBySeat[1].toFixed(1)} ms`;return`
                <tr class="${l.isTurnCapped?"is-turn-cap":""}">
                    <td>${f+1}</td>
                    <td>${un(l.seat0Name)} vs ${un(l.seat1Name)}</td>
                    <td>${un(l.seed)} (${h})</td>
                    <td>${l.scores[0]} - ${l.scores[1]}</td>
                    <td>${u}</td>
                    <td>${l.turns}</td>
                    <td>${_M(l.endReason,l.isTurnCapped)}</td>
                    <td>${p}</td>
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
                <tbody>${a}</tbody>
            </table>
        `}_updateProgress(e,t,n,s){const o=this.overlay.querySelector("#tourn-progress-fill"),r=this.overlay.querySelector("#tourn-status-text"),a=t>0?Math.min(100,e/t*100):0;o.style.width=`${a.toFixed(1)}%`,r.textContent=n,s&&this._renderSummary(s)}startRun(){if(this.isRunning)return;const e=this._readConfig();if(e.entrants.length<2)return;const t=ad(e);if(this.lastResult=null,this._setRunningUI(!0),this._updateProgress(0,t.length,`Starting ${t.length} matches...`,null),typeof Worker<"u")try{const n=new Worker(new URL("/land/assets/tournamentWorker-DKq0EFPX.js",import.meta.url),{type:"module"});this.worker=n,n.onmessage=s=>{var r;const o=s.data;if(o)if(o.type==="progress"){const a=o.currentSpec,c=a?`Game ${Math.min(o.completed+(o.phase==="running"?1:0),o.total)} / ${o.total}: ${ai(a.strategies[0])} vs ${ai(a.strategies[1])} (seed ${a.seed}, ${a.seatOrder})`:`Completed ${o.completed} / ${o.total}`;this._updateProgress(o.completed,o.total,c,o.summary)}else if(o.type==="done"){this.lastResult=o.result;const a=((r=o.result.totals)==null?void 0:r.turnCappedGames)||0,c=`Finished ${o.result.totals.completedGames} games (${a} turn-capped).`;this._updateProgress(o.result.config.scheduledGames,o.result.config.scheduledGames,c,o.result),this._cleanupRun()}else o.type==="error"&&(this._updateProgress(0,t.length,`Tournament error: ${o.error}`,null),this._cleanupRun())},n.onerror=()=>{this._cleanupWorkerOnly(),this._runMainThreadFallback(e)},n.postMessage({type:"start",config:e});return}catch{this._cleanupWorkerOnly()}this._runMainThreadFallback(e)}async _runMainThreadFallback(e){this.abortController=new AbortController;try{const t=await yM({...e,signal:this.abortController.signal,onProgress:n=>{var r,a;const s=n.currentSpec,o=s?`Game ${Math.min(n.completed+(n.phase==="running"?1:0),n.total)} / ${n.total}: ${ai(s.strategies[0])} vs ${ai(s.strategies[1])} (seed ${s.seed}, ${s.seatOrder})`:n.phase==="aborted"?`Stopped after ${n.completed} / ${n.total} games.`:`Finished ${n.completed} games (${((a=(r=n.summary)==null?void 0:r.totals)==null?void 0:a.turnCappedGames)||0} turn-capped).`;this._updateProgress(n.completed,n.total,o,n.summary)}});this.lastResult=t}catch(t){this._updateProgress(0,1,`Tournament error: ${t instanceof Error?t.message:String(t)}`,null)}finally{this._cleanupRun()}}stopRun(){if(this.isRunning){if(this.worker){this.worker.terminate(),this.worker=null,this.overlay.querySelector("#tourn-status-text").textContent="Tournament stopped by user.",this._cleanupRun();return}this.abortController&&this.abortController.abort()}}_cleanupWorkerOnly(){this.worker&&(this.worker.terminate(),this.worker=null)}_cleanupRun(){this._cleanupWorkerOnly(),this.abortController=null,this._setRunningUI(!1)}exportJson(){if(!this.lastResult)return;const e=new Blob([JSON.stringify(this.lastResult,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=`land_tournament_${this.lastResult.config.mapSize.toLowerCase()}_seed${this.lastResult.config.baseSeed}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}open(){this._ensureOverlay(),this._renderEntrants(),this.overlay.style.display="flex"}close(){this.isRunning&&this.stopRun(),this.overlay&&(this.overlay.style.display="none")}}function cd(i,e,t,n){return n.set((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function MM(i,e){i.aspect=e.width/e.height,i.zoom=Math.min(1.12,1.42*i.aspect),i.updateProjectionMatrix()}function bM({clientX:i,clientY:e,rect:t,camera:n,globe:s,terrain:o,pinRadius:r,canTarget:a}){const{vertices:c}=s.geometry.userData.connectivity,l=new H,f=new H,h=[],u=24**2;n.updateWorldMatrix(!0,!1),s.updateWorldMatrix(!0,!1),o.mesh.updateWorldMatrix(!0,!1);for(let m=0;m<c.length;m++){if(!a(m))continue;const g=o.supports[m]??c[m];if(l.copy(g).setLength(g.length()+r*.48),l.applyMatrix4(s.matrixWorld),f.copy(l).project(n),f.z<-1||f.z>1)continue;const d=t.left+(f.x+1)*t.width/2,_=t.top+(1-f.y)*t.height/2,y=(d-i)**2+(_-e)**2;y>u||h.push({index:m,distanceSquared:y,x:f.x,y:f.y,world:l.clone()})}const p=new bh,v=new Be;h.sort((m,g)=>m.distanceSquared-g.distanceSquared);for(const m of h){p.setFromCamera(v.set(m.x,m.y),n);const g=p.intersectObjects([s,o.mesh])[0],d=p.ray.origin.distanceTo(m.world);if(!g||g.distance>=d-.001)return m.index}return null}const SM=`<!DOCTYPE html>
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
`;console.log("Land Game Starting...");const as=new $y,It=new nd,Fu={normal:{startupDelay:2500,turnBannerDelay:1200,aiThinkDelay:100,aiRotateDelay:500,aiPostMoveDelay:200,bombDelay:5e3,torpedoTravelDelay:2e3,torpedoImpactDelay:1200},fast:{startupDelay:200,turnBannerDelay:150,aiThinkDelay:15,aiRotateDelay:90,aiPostMoveDelay:25,bombDelay:350,torpedoTravelDelay:280,torpedoImpactDelay:150},turbo:{startupDelay:20,turnBannerDelay:20,aiThinkDelay:0,aiRotateDelay:0,aiPostMoveDelay:0,bombDelay:40,torpedoTravelDelay:0,torpedoImpactDelay:0}};function Yn(){const i=window.__landGameSpeed||new URLSearchParams(window.location.search).get("speed")||"normal";return Fu[i]||Fu.normal}const Lt=new yn(75,1,.1,1e3);Lt.position.z=5;const Ht=new _h({antialias:!0,alpha:!0});Ht.shadowMap.enabled=!0;Ht.shadowMap.type=Gu;document.body.appendChild(Ht.domElement);const Kt=new b_(Lt,Ht.domElement);Kt.rotateSpeed=1;Kt.zoomSpeed=1.2;Kt.panSpeed=.8;Kt.noZoom=!1;Kt.noPan=!0;Kt.staticMoving=!1;Kt.dynamicDampingFactor=.1;Kt.minDistance=2.5;Kt.maxDistance=10;function ul(){const i=Ht.domElement.getBoundingClientRect();i.width===0||i.height===0||(MM(Lt,i),Ht.setDrawingBufferSize(i.width,i.height,Math.min(2,window.devicePixelRatio||1)),Kt.handleResize())}ul();new ResizeObserver(ul).observe(Ht.domElement);window.addEventListener("resize",ul);const wM=new x_(16777215,.6);as.add(wM);const ld=new g_(15398399,16769460,1.12);ld.position.set(0,20,0);as.add(ld);const Ui=new __(16773849,2.03);Ui.position.set(-6,9,6);Ui.castShadow=!0;const Bu=window.innerWidth<=600?1024:2048;Ui.shadow.mapSize.set(Bu,Bu);Object.assign(Ui.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:7,far:18});Ui.shadow.camera.updateProjectionMatrix();Ui.shadow.normalBias=.006;Ui.shadow.bias=-24e-5;as.add(Ui);let Je,St,Mn=.04;const es=new bh,Ro=new Be,EM=new Set;let J,Ve,ot;function hl(){ot==null||ot.dispose(),ot=Y1(Ve),rt.add(ot.root),Ml.visible=!0;for(const o of lt.keys())Nn(o,1),to(Ve,o)&&on.removeMove(o);const{vertices:i,edgeList:e,edgeToFaces:t}=Ve.connectivity,n=window.gridMesh.geometry;let s=0;for(const[o,r]of e){const[a,c]=t[Math.min(o,r)+"_"+Math.max(o,r)];if(!(mt.has(a)&&mt.get(a)===mt.get(c)))for(const l of[i[o],i[r]])n.attributes.position.setXYZ(s++,l.x,l.y,l.z)}n.setDrawRange(0,s),n.attributes.position.needsUpdate=!0}let lt,mt;const Mi=new Rd,fd={Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5},Ei={mapSize:"Medium",hexCount:0,playerCount:2};function ud(i=!1){Je&&(rt.remove(Je),Je.geometry.dispose(),Je.material.dispose()),St&&(rt.remove(St),St.dispose(),St.geometry.dispose(),St.material.dispose()),window.gridMesh&&(rt.remove(window.gridMesh),window.gridMesh.geometry.dispose(),window.gridMesh.material.dispose()),In&&(rt.remove(In),In.geometry.dispose(),In.material.dispose(),In.dispose(),In=null),on&&on.clear(),EM.clear(),lt=new Map,mt=new Map;const e=fd[i?ex:Ei.mapSize],t=e+1,n=10*(t*t)-10;Ei.hexCount=n;const s=2,o=new Sh(s,e),r=I1();Je=new gt(o,r),Je.receiveShadow=!0,rt.add(Je);const a=o.userData.connectivity;if(a){const c=a.vertices,l=a.edgeList,f=[];for(let T=0;T<l.length;T++){const E=c[l[T][0]],M=c[l[T][1]];f.push(E.x,E.y,E.z),f.push(M.x,M.y,M.z)}const h=new Et;h.setAttribute("position",new st(f,3));const u=new xh({color:16777215,opacity:.39,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new Zy(h,u);rt.add(p),window.gridMesh=p;let v=0;for(let T=0;T<l.length;T++){const E=c[l[T][0]],M=c[l[T][1]];v+=E.distanceTo(M)}const g=v/l.length*.1;Mn=g;const d=g*.64,_=[[0,0],[.92,0],[1,.1],[1,.39],[.89,.56],[.76,.59],[.71,.54],[0,.54]],y=new Xc(_.map(([T,E])=>new Be(T*g,(E-.27)*g)),28),x=new Ni({roughness:.29,metalness:.16});x.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <emissivemap_fragment>",`
                #include <emissivemap_fragment>
                #ifdef USE_INSTANCING_COLOR
                    // Add instance color as emissive glow
                    totalEmissiveRadiance += vColor.rgb * 0.34;
                #endif
                `)},St=new Uo(y,x,c.length),St.frustumCulled=!1,St.castShadow=!0;const S=new vt;new Ge;const b=new Ge(8947848);for(let T=0;T<c.length;T++){const E=c[T],M=E.clone().normalize(),w=new Zt().setFromUnitVectors(new H(0,1,0),M);S.position.copy(E),S.quaternion.copy(w),S.scale.set(0,0,0),S.position.add(M.multiplyScalar(d/2+.005)),S.updateMatrix(),St.setMatrixAt(T,S.matrix),St.setColorAt(T,b)}St.instanceMatrix.needsUpdate=!0,St.instanceColor.needsUpdate=!0,rt.add(St)}if(TM(),i){const c=new Map(li);Ve=tx(a,li),{vertexOwners:lt,faceOwners:mt}=Ve;for(const[l,f]of c)li.get(l)===!1&&yl(f);for(const[l,f]of lt)St.setColorAt(l,Ve.players[f].color);St.instanceColor.needsUpdate=!0}else Ve=Qc({connectivity:a,vertexOwners:lt,faceOwners:mt,mysteryBoxData:li,players:J.players,scores:J.scores,log:(...c)=>It.log(...c)});hl()}let In;const li=new Map;function TM(){li.clear();const i=Je.geometry.userData.connectivity,e=i.faces,t=[];if(e.forEach((a,c)=>{a.type==="pentagon"&&(t.push(c),li.set(c,!1))}),t.length===0)return;const n=i.edgeList;let s=0;for(let a=0;a<n.length;a++){const c=i.vertices[n[a][0]],l=i.vertices[n[a][1]];s+=c.distanceTo(l)}const o=s/n.length;In=E_(o*.53,t.length);const r=new vt;t.forEach((a,c)=>{const l=e[a];let f=new H;l.indices.forEach(p=>{f.add(i.vertices[p])}),f.divideScalar(l.indices.length);const h=f.clone().normalize(),u=new Zt().setFromUnitVectors(new H(0,1,0),h);r.position.copy(f),r.quaternion.copy(u),r.scale.set(1,1,1),r.updateMatrix(),In.setMatrixAt(c,r.matrix),li.set(a,c)}),In.instanceMatrix.needsUpdate=!0,rt.add(In)}const Po=Ht.domElement;J1(Po,{canSelect:()=>xn()&&!(ht!=null&&ht.visible),onHover:i=>{i.pointerType!=="touch"&&CM(i)},onSelect:AM});function Lo(i,e){const t=i.faces[e],n=new H;for(let s=0;s<t.indices.length;s++)n.add(i.vertices[t.indices[s]]);return n.divideScalar(t.indices.length),n}function ku(){if(!Je)return-1;es.setFromCamera(Ro,Lt);const i=es.intersectObjects([Je,ot.terrain.mesh],!1);if(i.length===0)return-1;if(i[0].object===ot.terrain.mesh)return ot.terrain.tileLookup[i[0].faceIndex];const e=i[0].faceIndex*3;return Je.geometry.userData.connectivity.faces.findIndex(({bufferRange:t})=>e>=t.start&&e<t.start+t.count)}function xn(){return J&&!cs.open&&!J.isGameOver&&!J.isInputLocked&&J.players[J.currentPlayerIndex].type==="human"}function Mr(i){var e;!xn()||i<0||(((e=J.armed)==null?void 0:e.type)==="nuke"?vl({...J.armed,target:i}):!J.armed&&Ve.silos.has(i)&&mt.get(i)===J.currentPlayerIndex&&Do({type:"nuke",source:i}))}function hd(i){var e;xn()&&(((e=J.armed)==null?void 0:e.type)==="torpedo"?vl({type:"torpedo",target:i}):J.armed||dd(i))}function AM(i){var o,r;const e=Ht.domElement.getBoundingClientRect(),{clientX:t,clientY:n}=i;if(cd(t,n,e,Ro),es.setFromCamera(Ro,Lt),!J.armed&&ot.doors.size){const a=((o=es.intersectObject(Je)[0])==null?void 0:o.distance)??1/0;for(const[c,l]of ot.doors){if(mt.get(c)!==J.currentPlayerIndex)continue;const f=es.intersectObject(l[0].parent,!0)[0];if(f&&f.distance<a)return Mr(c)}}if(((r=J.armed)==null?void 0:r.type)==="nuke"){Mr(ku());return}let s;i.pointerType==="touch"?s=bM({clientX:t,clientY:n,rect:e,camera:Lt,globe:Je,terrain:ot.terrain,pinRadius:Mn,canTarget:a=>J.armed?J.armed.routes.has(a):!to(Ve,a)}):(_l(),s=Ct),s!==null?hd(s):J.armed||Mr(ku())}function CM(i){ht&&ht.visible||(cd(i.clientX,i.clientY,Ht.domElement.getBoundingClientRect(),Ro),_l(),Ht.domElement.style.cursor=J!=null&&J.armed?"crosshair":"default")}function dd(i,e=!1){if(!J||J.isGameOver)return;const t=J.players[J.currentPlayerIndex];if(!t||J.armed||!e&&(J.isInputLocked||t.type==="ai")||e&&t.type!=="ai")return;const n=Je.geometry.userData.connectivity;if(lt.has(i)){const s=lt.get(i);if(s===t.id&&J.pucksPlacedInTurn.has(i)){if(Ir(n,i,t.id,mt)){console.log("Cannot remove puck that is part of claimed land!");return}lt.delete(i),J.pucksPlacedInTurn.delete(i),t.lastPuckIndex===i&&(t.lastPuckIndex=[...J.pucksPlacedInTurn].at(-1)??J.previousPuck),on&&on.removeMove(i),It.log(t,"UNDO",i),qn();const o=new Ge(8947848);Mo(i,o.r,o.g,o.b),Nn(i,(!ht||!ht.visible)&&Ct===i?1:0),J.movesInTurn--,bn(),St.instanceColor.needsUpdate=!0;return}if(s!==t.id)if(Ir(n,i,s,mt)){console.log("Puck is protected by land!");return}else{lt.delete(i),on&&on.removeMove(i),J.consecutiveNoMoveTurns=0;const r=new Ge(8947848);Mo(i,r.r,r.g,r.b),Nn(i,(!ht||!ht.visible)&&Ct===i?1:0),J.movesInTurn++,console.log(`Player ${t.name} removed Player ${J.players[s].name}'s puck!`),St.instanceColor.needsUpdate=!0,It.log(t,"TAKEOVER",i,{victimId:s}),qn(),J.movesInTurn>=J.maxMovesPerTurn?br():bn();return}return}lt.set(i,t.id),J.pucksPlacedInTurn.size||(J.previousPuck=t.lastPuckIndex),J.pucksPlacedInTurn.add(i),J.consecutiveNoMoveTurns=0,t.lastPuckIndex=i,Mo(i,t.color.r,t.color.g,t.color.b),Nn(i,1),J.movesInTurn++,on&&n.vertices[i]&&!to(Ve,i)&&on.addMove(i,n.vertices[i],J.movesInTurn,`#${t.color.getHexString()}`,Mn,t.id),St.instanceColor.needsUpdate=!0,It.log(t,"PLACE",i),qn(),J.animationDelay=0,PM(),!J.isGameOver&&(J.movesInTurn>=J.maxMovesPerTurn?J.animationDelay>0?(J.isInputLocked=!0,Zs(br,J.animationDelay)):br():bn())}function dl(i,e=!1){if(!J||J.isGameOver)return;J.consecutiveNoMoveTurns=(J.consecutiveNoMoveTurns||0)+1,J.noMovesNotice=i.name+(e?" passed":" has no more moves!"),It.log(i,e?"PASS":"NO_MOVES",null,{message:J.noMovesNotice}),qn(),Di(J.noMovesNotice,new Ge(16742212)),bn();const t=Qi(Ve,J.consecutiveNoMoveTurns);if(t.isGameOver){Zs(()=>{ml(t.winnerId,t.tiePlayers)},Yn().turnBannerDelay);return}Zs(br,Math.max(250,Yn().turnBannerDelay))}function br(){if(!J||J.isGameOver)return;J.isInputLocked=!0,J.armed=null,J.noMovesNotice="",gl(),J.movesInTurn=0,J.pucksPlacedInTurn.clear(),J.currentPlayerIndex=(J.currentPlayerIndex+1)%J.players.length;const i=J.players[J.currentPlayerIndex],e=Ch(J.defaultMaxMovesPerTurn,i.nextTurnPenalty||0);J.maxMovesPerTurn=e.maxMoves,i.nextTurnPenalty=e.remainingPenalty,It.incrementTurn(),It.log(i,"TURN_START",null,e.appliedPenalty>0?{penaltyApplied:-e.appliedPenalty}:{});const t=Je.geometry.userData.connectivity,n=jr(t,lt,mt,i.id),s=Dr(Ve).size>0;Lh(Ve),(s||Dr(Ve).size)&&ot.updateScopes(),qn();const o=di(t,lt,mt,Ve.fallout),r=o?Fo(t,lt,mt,i.id,Ve.fallout):-1;if((!n.hasAnyMove||o&&r<0)&&!Nh(Ve,i.id)){dl(i);return}const a=e.appliedPenalty>0?`${i.name}'s Turn (-${e.appliedPenalty} Move Penalty)`:`${i.name}'s Turn`;Di(a,i.color),Zs(()=>{on&&on.clear(),ht&&ht.visible&&ht.render(),i.type==="ai"?pd(i):(J.isInputLocked=!1,bn())},Yn().turnBannerDelay),bn(),r>=0&&i.type==="human"?pl(r):RM(i)}async function pd(i){console.log(`AI ${i.name} is thinking...`),J.isInputLocked=!0;const e=Je.geometry.userData.connectivity,t=J;for(;J===t&&!t.isGameOver&&t.currentPlayerIndex===i.id&&t.movesInTurn<t.maxMovesPerTurn;){const n=Yn();if(n.aiThinkDelay>0&&await So(n.aiThinkDelay),t!==J||t.isGameOver||J.currentPlayerIndex!==i.id)return;const s=J.maxMovesPerTurn-J.movesInTurn,o=W_(i.difficulty,{connectivity:e,world:Ve,rng:J.botRngs[i.id],vertexOwners:lt,faceOwners:mt,mysteryBoxData:li,playerId:i.id,difficulty:i.difficulty,movesRemaining:s,players:J.players,scores:J.scores});if(typeof o=="object"){await vl(o,!0);continue}if(o!==-1){pl(o);const r=Yn();if(r.aiRotateDelay>0&&await So(r.aiRotateDelay),t!==J||t.isGameOver)return;dd(o,!0),ht&&ht.visible&&ht.render(),await So(r.aiPostMoveDelay)}else{console.log(`AI ${i.name} has no valid moves!`),dl(i,di(e,lt,mt,Ve.fallout));break}}}let $i=null,Io=!1;function pl(i){const e=Je.geometry.userData.connectivity;if(!e)return;const t=e.vertices[i];if(t){Vo=!1,ls&&clearTimeout(ls);const n=t.clone().applyMatrix4(Je.matrixWorld),s=Lt.position.length();$i=n.normalize().multiplyScalar(s),Io=!0}}function RM(i){const e=Je.geometry.userData.connectivity;if(!e)return;const t=e.vertices,n=e.faces;let s=null;if(i.lastPuckIndex!==null&&lt.get(i.lastPuckIndex)===i.id)s=t[i.lastPuckIndex].clone();else{const o=[];if(mt.forEach((r,a)=>{if(r===i.id){const c=n[a];let l=new H;c.indices.forEach(f=>{l.add(t[f])}),l.divideScalar(c.indices.length),o.push(l)}}),o.length>0)s=new H,o.forEach(r=>s.add(r)),s.divideScalar(o.length);else{const r=[];lt.forEach((a,c)=>{a===i.id&&r.push(t[c])}),r.length>0&&(s=new H,r.forEach(a=>s.add(a)),s.divideScalar(r.length))}}s&&(s.applyMatrix4(rt.matrixWorld),s.normalize().multiplyScalar(Lt.position.length()),Io=!0,$i=s)}function Mo(i,e,t,n){const s=new Ge(e,t,n);St.setColorAt(i,s)}function PM(){if(!Je.geometry.userData.connectivity)return;const e=J.players[J.currentPlayerIndex].id;LM(e)}function LM(i){const e=Je.geometry.userData.connectivity,t=e.faces,n=Je.geometry.attributes.color,s=J.players[i].color,o=Th(e,lt,mt,i,Ve.fallout);for(const a of o.capturedComponents){for(const c of a){const l=Dh(Ve,i,c);if(!l)continue;const{bufferRange:f,indices:h}=t[c];for(let u=0;u<f.count;u++)n.setXYZ(f.start+u,s.r,s.g,s.b);for(const u of h)Mo(u,s.r,s.g,s.b),Nn(u,1);l.caught&&(Ws("+1 TORPEDO","#64edff",Lo(e,c)),Di("SUBMARINE CAUGHT!",s)),l.reward&&UM(i,c,l)}if(J.scores[i]>=rs(Ve))break}o.capturedFaces.length&&(hl(),n.needsUpdate=!0,St.instanceColor.needsUpdate=!0,qn());const r=Qi(Ve);r.isGameOver&&ml(r.winnerId,r.tiePlayers),bn()}function ml(i,e=[]){if(J.isGameOver)return;J.isGameOver=!0,document.getElementById("impact-report").hidden=!0,J.isInputLocked=!0;let t=document.getElementById("game-over-screen");t||(t=document.createElement("div"),t.id="game-over-screen",t.style.position="fixed",t.style.boxSizing="border-box",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="transparent",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="flex-end",t.style.zIndex="3000",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.pointerEvents="none",t.style.padding="0 8px calc(var(--control-height, 50px) + 12px + env(safe-area-inset-bottom))",document.body.appendChild(t));let n="";if(i!==-1){const r=J.players[i];r?n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: #${r.color.getHexString()}; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        ${un(r.name)} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${J.scores[i]}
                    </div>
                </div>
            `:n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: white; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        PLAYER ${i+1} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${J.scores[i]}
                    </div>
                </div>
            `}else{const r=e.map(a=>J.players[a]?J.players[a].name:`P${a+1}`).join(" & ");n=`
            <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                <h1 style="color: #ffffff; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                    IT'S A TIE!
                </h1>
                <div style="margin-top: 10px; font-size: 16px; color: #cccccc;">
                    ${un(r)}
                </div>
                <div style="margin-top: 5px; font-size: 16px;">
                    Score: ${J.scores[e[0]]}
                </div>
            </div>
        `}const s=Qi(Ve,J.consecutiveNoMoveTurns).reason,o={board_full:"No more captures available",no_moves:"All players passed",all_faces:"All playable tiles claimed",majority:"Goal reached"}[s];t.innerHTML=`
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
    `,document.getElementById("restart-btn").addEventListener("click",xl),bn(),It.log(null,"GAME_OVER",null,{winner:i,ties:e,reason:s,scores:J.scores,winThreshold:rs(Ve),fallout:[...Ve.fallout]}),qn()}function IM(i,e){const t=Je.geometry.attributes.color,n=i.faces[e],s=n.bufferRange,o=n.type==="pentagon"?new Ge(12759680):new Ge(27028);for(let r=0;r<s.count;r++)t.setXYZ(s.start+r,o.r,o.g,o.b)}let Pc;function md(i,e,t){const{connectivity:n}=Ve,s=document.getElementById("impact-report"),o=i.losses.map((a,c)=>a?"P"+(c+1)+" lost "+a+(a===1?" puck":" pucks"):"").filter(Boolean),r=t==="torpedo"?"TORPEDO • Land intact":t==="nuke"?"FALLOUT • "+(i.unclaimedFaces.length?"1 tile lost":"Neutral tile"):"BOMB";s.textContent=r+`
`+(o.join("  ")||"No pucks hit"),s.hidden=!1,clearTimeout(Pc),Pc=setTimeout(()=>{s.hidden=!0},4200);for(const a of i.removedVertices)J.pucksPlacedInTurn.delete(a),on==null||on.removeMove(a),OM(a,ot.terrain.corners[a]??n.vertices[a]),ht.addRipple(n.vertices[a],"#fff19d",1500),Nn(a,0),Mo(a,.533,.533,.533);St.instanceColor.needsUpdate=!0;for(const{faceIdx:a}of i.unclaimedFaces)IM(n,a);if(Je.geometry.attributes.color.needsUpdate=!0,t==="torpedo"){const a=n.vertices[e];NM(a),ht.addRipple(a,"#00eeff",1200),Ws("TORPEDO HIT!","#00eeff",a)}else{const a=Lo(n,e),c=t==="nuke";FM(a,c),ht.addRipple(a,c?"#ff00ff":"#ff3322",2e3),Ws(c?"FALLOUT":"BOMB!","#ff8866",a)}}function Do(i){var t;const e=(i==null?void 0:i.routes)||((t=J.armed)==null?void 0:t.routes);if(J.armed=i,e)for(const n of lt.keys())Nn(n,i!=null&&i.routes?i.routes.has(n)?1.3:.55:1);_l(),gl(),bn()}function gl(){let i=document.getElementById("nuke-target-banner");if(!(xn()&&J.armed)){i&&(i.style.display="none"),Ht&&Ht.domElement&&(Ht.domElement.style.cursor="default");return}i||(i=document.createElement("div"),i.id="nuke-target-banner",i.style.position="fixed",i.style.top="18px",i.style.left="50%",i.style.transform="translateX(-50%)",i.style.zIndex="2200",i.style.background="rgba(140, 0, 120, 0.92)",i.style.border="3px solid #ff66ff",i.style.borderRadius="6px",i.style.padding="10px 18px",i.style.color="#ffffff",i.style.fontFamily="'Press Start 2P', cursive",i.style.fontSize="11px",i.style.textAlign="center",i.style.boxShadow="4px 4px 0px #000",i.style.pointerEvents="none",document.body.appendChild(i)),i.innerText=J.armed.type==="nuke"?"SILO "+os(Ve.connectivity,J.armed.source)+" • Select a tile":"TORPEDO • Select a reachable shore puck",i.style.display="block"}window.addEventListener("keydown",i=>{i.key==="Escape"&&xn()&&J.armed&&Do(null)});async function vl(i,e=!1){const t=J,n=t.currentPlayerIndex,s=t.players[n];if(!e&&!xn()||!el(Ve,n,i))return;t.isInputLocked=!0,Do(null),t.consecutiveNoMoveTurns=0;const o=Yn(),{connectivity:r}=Ve,{source:a,target:c,type:l}=i,f=l==="nuke",h=o.torpedoTravelDelay*(f?1.65:1);if(Di(f?"SILO OPENING":"TORPEDO!",s.color),f){const v=Lo(r,a),m=Lo(r,c);Sd(),t.launchSource=a;const g=new H().crossVectors(v,m);g.lengthSq()<1e-6&&g.crossVectors(v,new H(1,0,0)),g.normalize(),h&&ht.addFlight(od(v,m),h,!0),await K1(rt,ot.doors.get(a),v,m,Je.geometry.parameters.radius,Mn*10,h,(d,_)=>{const y=.36+.85*Math.sin(Math.PI*_),x=d.clone().normalize().addScaledVector(g,y).applyQuaternion(rt.quaternion).normalize(),S=Math.max(Lt.position.length(),5.4),b=Lt.position.clone().normalize(),T=new Zt().setFromUnitVectors(b,x);T.slerp(new Zt,_<.2?.82:.87),Lt.position.copy(b.applyQuaternion(T)).multiplyScalar(S),Lt.lookAt(0,0,0)})}else if(pl(c),h){const v=Q1(r,pi(Ve,n).get(c),c);ht.addFlight(v,h),await new Promise(m=>DM(v,h,m))}if(await Md(),t!==J||t.isGameOver)return;t.launchSource=null;const u=Uh(Ve,n,i);Number.isInteger(u.instanceId)&&yl(u.instanceId),md(u,c,l),hl(),qn(),bn();const p=Qi(Ve);if(p.isGameOver){ml(p.winnerId,p.tiePlayers);return}await So(o.torpedoImpactDelay),!(t!==J||t.isGameOver)&&(t.isInputLocked=e,bn())}function DM(i,e,t){const n=new hn,s=new cn(.035,.042,.22,10);s.rotateX(Math.PI/2);const o=new an({color:61183}),r=new gt(s,o);n.add(r);const a=new ss(.036,.09,10);a.rotateX(Math.PI/2);const c=new an({color:16777215}),l=new gt(a,c);l.position.z=.14,n.add(l),rt.add(n);const f=v=>{const m=v.clone().normalize(),g=new Pi(.025,.055,16),d=new an({color:10092543,side:Xt,transparent:!0,opacity:.8}),_=new gt(g,d);_.quaternion.setFromUnitVectors(new H(0,0,1),m),_.position.copy(v).add(m.clone().multiplyScalar(.04)),rt.add(_);const y=Date.now(),x=750;function S(){const b=(Date.now()-y)/x;b<1?(_.scale.setScalar(1+b*2.2),d.opacity=.8*(1-b),requestAnimationFrame(S)):(rt.remove(_),g.dispose(),d.dispose())}S()},h=Date.now();let u=0;function p(){const v=Date.now()-h,m=Math.min(1,v/e),g=i(m),d=i(Math.min(1,m+.005));n.position.copy(g).setLength(g.length()+.045),d.distanceToSquared(g)>1e-8&&n.quaternion.setFromUnitVectors(new H(0,0,1),d.sub(g).normalize()),v-u>=85&&(u=v,f(g)),m<1?requestAnimationFrame(p):(rt.remove(n),s.dispose(),o.dispose(),a.dispose(),c.dispose(),t())}p()}function NM(i){const e=i.clone().normalize(),t=new Zt().setFromUnitVectors(new H(0,0,1),e),n=new Pi(.06,.13,28),s=new an({color:61183,side:Xt,transparent:!0,opacity:.95}),o=new gt(n,s);o.quaternion.copy(t),o.position.copy(i).add(e.clone().multiplyScalar(.05)),rt.add(o);const r=new Pi(.04,.09,28),a=new an({color:11206655,side:Xt,transparent:!0,opacity:.9}),c=new gt(r,a);c.quaternion.copy(t),c.position.copy(i).add(e.clone().multiplyScalar(.07)),rt.add(c);const l=new ss(.12,.55,12),f=new an({color:3399167,transparent:!0,opacity:.85}),h=new gt(l,f);h.quaternion.setFromUnitVectors(new H(0,1,0),e),h.position.copy(i).add(e.clone().multiplyScalar(.12)),rt.add(h);const u=Date.now(),p=2400;function v(){const m=(Date.now()-u)/p;if(m>=1){rt.remove(o),rt.remove(c),rt.remove(h),n.dispose(),s.dispose(),r.dispose(),a.dispose(),l.dispose(),f.dispose();return}const d=1+(1-Math.pow(1-m,2))*5;o.scale.set(d,d,1),s.opacity=.95*(1-m);const _=Math.max(0,(m-.15)/.85),y=1+_*4.2;c.scale.set(y,y,1),a.opacity=.85*(1-_);const x=Math.sin(Math.min(1,m*1.4)*Math.PI);h.scale.set(1+m*1.4,Math.max(.01,x*1.3),1+m*1.4),f.opacity=.85*(1-m),requestAnimationFrame(v)}v()}function yl(i){const e=new vt;e.scale.set(0,0,0),e.updateMatrix(),In.setMatrixAt(i,e.matrix),In.instanceMatrix.needsUpdate=!0}function UM(i,e,{instanceId:t,reward:n,damage:s}){yl(t);const o=Lo(Ve.connectivity,e),r=J.players[i];if(s){md(s,e,"bomb"),J.animationDelay=Yn().bombDelay;return}if(n.type==="BONUS")J.maxMovesPerTurn+=n.moveDelta,Ws(n.message,n.color,o),It.log(r,"MYSTERY_BOX",e,{result:"BONUS",message:n.message});else if(n.type==="PENALTY"){const a=Math.abs(n.moveDelta||1),c=Ah(J.movesInTurn,J.maxMovesPerTurn,a);J.maxMovesPerTurn=c.newMaxMoves,c.carryover>0&&(r.nextTurnPenalty=(r.nextTurnPenalty||0)+c.carryover);const l=c.carryover>0?`-${c.carryover} MOVE NEXT TURN!`:n.message;Ws(l,n.color,o),Di(`${r.name}: ${l}`,new Ge(16746496)),It.log(r,"MYSTERY_BOX",e,{result:"PENALTY",message:l,appliedNow:c.appliedNow,carryover:c.carryover})}else(n.type==="NUKE"||n.type==="TORPEDO")&&(Ws(n.message,n.color,o),Di(n.message,r.color),It.log(r,"MYSTERY_BOX",e,{result:n.type,message:n.message}));bn(),qn()}function OM(i,e){const t=new cn(Mn,Mn,Mn*.6,24),n=new Ge;St.getColorAt(i,n);const s=new Ni({color:n,emissive:n,emissiveIntensity:.42}),o=new gt(t,s);o.position.copy(e),o.lookAt(new H(0,0,0)),rt.add(o);const r=Date.now(),a=2400,c=e.clone().normalize(),l=new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.5);c.add(l).normalize();function f(){const u=(Date.now()-r)/a;if(u>=1){rt.remove(o),t.dispose(),s.dispose();return}o.position.copy(e).addScaledVector(c,u*2.3),o.rotation.x+=.08,o.rotation.z+=.08,s.opacity=1-u,s.transparent=!0,requestAnimationFrame(f)}f()}function FM(i,e=!1){const t=new cn(.18,.1,.9,10),n=new an({color:e?16729309:16729088,transparent:!0,opacity:.88}),s=new gt(t,n),o=new ps(e?.65:.52,16,16),r=new an({color:e?16711850:16720384,transparent:!0,opacity:.88}),a=new gt(o,r),c=new Pi(.12,.22,28),l=new an({color:e?16746751:16755251,side:Xt,transparent:!0,opacity:.9}),f=new gt(c,l);f.rotation.x=-Math.PI/2,f.position.set(0,.06,0);const h=new hn;h.add(s),h.add(a),h.add(f);const u=i.clone().normalize(),p=new Zt().setFromUnitVectors(new H(0,1,0),u);h.quaternion.copy(p),h.position.copy(i),s.position.set(0,.42,0),a.position.set(0,.85,0),rt.add(h);const v=Date.now(),m=Math.max(100,Yn().torpedoImpactDelay*(e?2.3:2));function g(){const _=(Date.now()-v)/m;if(_>=1){rt.remove(h),t.dispose(),n.dispose(),o.dispose(),r.dispose(),c.dispose(),l.dispose();return}const y=1-Math.pow(1-_,2),S=.55+y*(e?2.6:1.9);h.scale.set(S,S,S);const b=1+y*(e?4:2.8);f.scale.set(b,b,1),l.opacity=.9*(1-_),h.position.add(u.clone().multiplyScalar(4e-4)),_>.55&&(n.color.setHex(5592405),r.color.setHex(e?5579332:3355443)),n.opacity=.88*(1-_),r.opacity=.88*(1-_),requestAnimationFrame(g)}g()}function Ws(i,e,t){const n=document.createElement("div");n.innerText=i,n.style.position="fixed",n.style.color=e,n.style.fontFamily="'Press Start 2P', cursive",n.style.fontSize="24px",n.style.textShadow="2px 2px 0px black",n.style.pointerEvents="none",n.style.whiteSpace="nowrap",n.style.zIndex="2000",document.body.appendChild(n);const s=Date.now(),o=Math.max(200,Yn().turnBannerDelay*1.4);function r(){const a=Date.now()-s;if(a>=o){n.remove();return}const c=t.clone().applyMatrix4(rt.matrixWorld);c.project(Lt);const l=(c.x*.5+.5)*window.innerWidth,f=(-(c.y*.5)+.5)*window.innerHeight,h=a/o*50;n.style.left=`${l}px`,n.style.top=`${f-h}px`,n.style.transform="translate(-50%, -50%)",n.style.opacity=1-a/o,requestAnimationFrame(r)}r()}function Nn(i,e){e&&to(Ve,i)&&(e=0);const t=Je.geometry.userData.connectivity;if(!t)return;const n=(ot==null?void 0:ot.terrain.supports[i])??t.vertices[i],s=new vt,o=n.clone().normalize(),r=new Zt().setFromUnitVectors(new H(0,1,0),o);s.position.copy(n).addScaledVector(o,Mn*.48),s.quaternion.copy(r),s.scale.set(e,e,e),s.updateMatrix(),St.setMatrixAt(i,s.matrix),St.instanceMatrix.needsUpdate=!0}let Ct=null;function _l(){var t;if(!J||!Je)return;const i=J?J.players[J.currentPlayerIndex]:null;if(J&&(((t=J.armed)==null?void 0:t.type)==="nuke"||J.isGameOver||J.isInputLocked||i&&i.type==="ai")){Ct!==null&&(lt.has(Ct)||Nn(Ct,0),Ct=null);return}es.setFromCamera(Ro,Lt);const e=es.intersectObjects([Je,ot.terrain.mesh],!1);if(e.length>0){const n=e[0].point.clone();Je.worldToLocal(n);const o=Je.geometry.userData.connectivity.vertices;let r=1/0,a=-1;for(let l=0;l<o.length;l++){if(J.armed?!J.armed.routes.has(l):to(Ve,l))continue;const f=n.distanceToSquared(ot.terrain.corners[l]??o[l]);f<r&&(r=f,a=l)}const c=Mn*(J!=null&&J.armed?3.4:4.5);a!==-1&&r<c**2&&(!(J!=null&&J.armed)||lt.has(a))?Ct!==a&&(Ct!==null&&!lt.has(Ct)&&Nn(Ct,0),Ct=a,lt.has(Ct)||Nn(Ct,1)):Ct!==null&&(lt.has(Ct)||Nn(Ct,0),Ct=null)}else Ct!==null&&(lt.has(Ct)||Nn(Ct,0),Ct=null)}function Di(i,e){let t=document.getElementById("turn-banner");t||(t=document.createElement("div"),t.id="turn-banner",t.style.position="fixed",t.style.top="15%",t.style.left="50%",t.style.transform="translate(-50%, -50%)",t.style.fontSize="40px",t.style.fontWeight="bold",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.textShadow="4px 4px 0px black",t.style.pointerEvents="none",t.style.opacity="0",t.style.transition="opacity 0.5s",t.style.zIndex="1000",t.style.textAlign="center",document.body.appendChild(t)),t.innerText=i,e?t.style.color=`#${e.getHexString()}`:t.style.color="white",t.style.opacity="1",setTimeout(()=>{t.style.opacity="0"},1200)}function bn(){let i=document.getElementById("game-ui");if(i||(i=document.createElement("div"),i.id="game-ui",document.body.appendChild(i),new ResizeObserver(()=>{document.documentElement.style.setProperty("--hud-height",i.offsetHeight+"px")}).observe(i)),!J||!J.players||J.currentPlayerIndex<0||J.currentPlayerIndex>=J.players.length)return;const e=J.players[J.currentPlayerIndex];if(!e)return;const t=Ve.connectivity.faces.length-mt.size-Ve.fallout.size,n=Math.max(0,J.maxMovesPerTurn-J.movesInTurn);let s="";J.players.forEach((h,u)=>{if(h){const p=[...Ve.silos].filter(m=>mt.get(m)===u).length,v=[p&&"SILO ×"+p,h.torpedoes&&"TORP ×"+h.torpedoes].filter(Boolean).join(" • ");s+=`<div style="color:#${h.color.getHexString()}">
                ${un(h.name)}<span class="score">: ${J.scores[u]}</span>
                ${v?"<small>"+v+"</small>":""}
            </div>`}});const o=di(Ve.connectivity,lt,mt,Ve.fallout),r=xn()&&!J.armed&&o?Fo(Ve.connectivity,lt,mt,e.id,Ve.fallout):-1;if(J.suggestedVertex=r,ji.visible=r>=0,ji.visible){const h=ot.terrain.supports[r]??Ve.connectivity.vertices[r];ji.position.copy(h).setLength(h.length()+Mn*.95),ji.quaternion.setFromUnitVectors(new H(0,0,1),h.clone().normalize()),ji.scale.setScalar(Mn)}const a=r>=0?lt.has(r)?"Steal the marked puck or pass":"Fill the marked corner or pass":xn()&&!J.armed&&[...Ve.silos].some(h=>mt.get(h)===e.id)?"Click a silo to launch":"",c=`<div style="font-size:min(1em, 11px);color:#ffdb88">${un(J.noMovesNotice||a)}</div>`;i.innerHTML=`
        <div class="turn-info">
            <div>Turn: <span style="color:#${e.color.getHexString()}">${un(e.name)}</span></div>
            <div>Moves left: ${n}</div>
            <div style="margin-top: 10px; color: #ffcc00;">Tiles left: ${t}</div>
            ${c}
            <div style="margin-top: 6px">Goal: ${rs(Ve)} tiles</div>
        </div>
        <div class="player-scores">${s}</div>
    `,qM();const l=document.getElementById("strike-btn");l&&(l.style.display=xn()&&(J.armed||pi(Ve,e.id).size)?"inline-block":"none",l.innerText=J.armed?"CANCEL":"TORPEDO ("+e.torpedoes+")");const f=document.getElementById("pass-turn-btn");f&&(f.hidden=!o||!xn()||!!J.armed),ht&&ht.visible&&ht.render()}function BM(i){let e=document.getElementById("controls-ui");e||(e=document.createElement("div"),e.id="controls-ui",document.body.appendChild(e),new ResizeObserver(()=>{document.documentElement.style.setProperty("--control-height",e.offsetHeight+"px")}).observe(e));const t=document.createElement("div");t.className="main-controls";const n=document.createElement("button");n.id="map-toggle-btn",n.innerText=ht&&ht.visible?"GLOBE":"MAP",n.title="Switch between 3D Globe and Ortelius Oval 2D Map",n.addEventListener("click",()=>{if(!ht)return;const c=ht.toggle();n.innerText=c?"GLOBE":"MAP",n.style.color=c?"#ffcc00":"white"}),t.appendChild(n);const s=document.createElement("button");s.id="log-toggle-btn",s.innerText="LOG",s.title="Toggle Game Log & JSON Export",zs&&zs.isOpen&&(s.style.color="#ffcc00"),s.addEventListener("click",()=>{if(!zs)return;const c=zs.toggle();s.style.color=c?"#ffcc00":"white"}),t.appendChild(s);const o=document.createElement("button");o.id="strike-btn",o.style.color="#8ceeff",o.addEventListener("click",()=>{if(!xn())return;if(J.armed)return Do(null);const c=pi(Ve,J.currentPlayerIndex);c.size&&Do({type:"torpedo",routes:c})});const r=document.createElement("button");if(r.id="pass-turn-btn",r.innerText="PASS",r.title="Pass the rest of your turn",r.hidden=!0,r.style.color="#ffaa44",r.addEventListener("click",()=>{if(!J||J.isGameOver)return;const c=J.players[J.currentPlayerIndex];xn()&&!J.armed&&di(Ve.connectivity,lt,mt,Ve.fallout)&&(J.isInputLocked=!0,dl(c,!0))}),t.appendChild(r),i){const c=document.createElement("button"),l=()=>{c.innerText=Mi.isMuted?"UNMUTE":"MUTE",c.style.color=Mi.isMuted?"#ff5555":"white"},f=async()=>{const h=i==="random"?"music/"+rc[Math.floor(Math.random()*rc.length)].file:i;l();try{if(await Mi.startTrack(h))return}catch(u){console.warn("Could not start music",u)}c.innerText="RETRY MUSIC"};c.addEventListener("click",()=>{if(!Mi.isPlaying)return f();Mi.toggleMute(),l()}),Mi.onEnded=i==="random"?f:null,t.appendChild(c),f()}else Mi.onEnded=null,Mi.stop();const a=document.createElement("button");a.id="menu-btn",a.title="Game Menu",a.setAttribute("aria-label",a.title),a.setAttribute("aria-haspopup","dialog"),a.textContent="☰",a.onclick=()=>{cs.showModal(),Yr()},t.appendChild(a),e.replaceChildren(o,t)}const bo=document.getElementById("setup-screen"),Lc=document.getElementById("color-container"),kM=document.getElementById("start-btn"),gd=document.getElementById("music-select");for(const{title:i,file:e}of rc)gd.add(new Option(i,"music/"+e));const kn=X_()??[{color:"#ff0000",type:"human",difficulty:null},{color:"#00ff00",type:"ai",difficulty:eo}],hi=["#FF3333","#33FF33","#3333FF","#FFFF33","#33FFFF","#FF33FF","#FF8800","#8833FF","#CCFF00","#FF88CC","#00CCAA","#DDAAFF","#AA6644","#AAFFDD","#FFBB88","#FFFFFF"],ts=()=>j_(kn);Lc.addEventListener("input",ts);function Br(){const i=document.createDocumentFragment(),e=s=>{kn.splice(s,1),ts(),Br()};let t=0;for(const[s,o]of kn.entries())i.appendChild(K_(o,s,zM,kn.length>2?e:null,t)),o.type==="ai"&&t++;if(Lc.replaceChildren(i),kn.length===8)return;const n=document.createElement("div");n.className="player-count";for(const s of["Human","AI"]){const o=document.createElement("button");o.innerHTML='<span aria-hidden="true">+</span>'+s,o.setAttribute("aria-label","Add "+s),o.title=s==="AI"?"Add AI with a random model":"Add human player",o.onclick=()=>{const r=s.toLowerCase(),c=hi.slice(2).concat(hi.slice(0,2)).find(l=>!kn.some(f=>f.color===l));kn.push({type:r,color:c,difficulty:r==="ai"?Y_(kn):null}),ts(),Br()},n.appendChild(o)}Lc.appendChild(n)}function zM(i){const e=kn[i],t=document.createElement("div");t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="rgba(0,0,0,0.8)",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.zIndex="4000";const n=document.createElement("div");n.style.background="#222",n.style.padding="20px",n.style.borderRadius="10px",n.style.border="2px solid white",n.style.boxSizing="border-box",n.style.width="min(400px, 94vw)",n.style.maxHeight="90vh",n.style.overflowY="auto",n.style.textAlign="center",n.style.fontFamily="'Press Start 2P', cursive",n.style.color="white";const s=document.createElement("div");s.innerText="Select Color:",s.style.marginBottom="10px",s.style.fontSize="12px",n.appendChild(s);const o=document.createElement("div");o.style.display="grid",o.style.gridTemplateColumns="repeat(4, 1fr)",o.style.gap="5px",o.style.marginBottom="20px",hi.forEach(p=>{const v=document.createElement("div");v.style.backgroundColor=p,v.style.height="30px",v.style.cursor="pointer",v.style.border=e.color===p?"2px solid white":"1px solid #555",v.onclick=()=>{e.color=p,ts(),Array.from(o.children).forEach(m=>m.style.border="1px solid #555"),v.style.border="2px solid white"},o.appendChild(v)}),n.appendChild(o);const r=document.createElement("div");r.innerText="Player Type",r.style.fontSize="12px",n.appendChild(r);const a=document.createElement("div");a.style.cssText="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0 20px",n.appendChild(a);const c=document.createElement("label");c.htmlFor="ai-level",c.textContent="AI Model";const l=document.createElement("select");l.id=c.htmlFor,l.style.marginBottom="20px",l.style.fontSize="clamp(9px, 2.6vw, 12px)";const f={easy:"Easy",medium:"Medium",hard:"Hard"};for(const p of xo())l.add(new Option(f[p.id]??p.name,p.id));l.value=e.difficulty??eo,l.onchange=()=>{e.difficulty=l.value,ts()},n.append(c,l);function h(p){const v=p==="ai";e.type=p,e.difficulty=v?l.value:null,c.style.display=v?"block":"none",l.hidden=!v;for(const m of a.children){const g=m.value===p;m.setAttribute("aria-pressed",String(g)),m.style.backgroundColor=g?"#fff":"#444",m.style.color=g?"#000":"#fff"}}for(const p of["human","ai"]){const v=document.createElement("button");v.value=p,v.textContent=p.toUpperCase(),v.style.cssText='font:12px "Press Start 2P",cursive; padding:12px; cursor:pointer; border:2px solid white',v.onclick=()=>{h(p),ts()},a.appendChild(v)}h(e.type);const u=document.createElement("button");u.innerText="DONE",u.style.padding="10px 20px",u.style.fontFamily="'Press Start 2P', cursive",u.style.background="#444",u.style.color="white",u.style.border="2px solid white",u.style.cursor="pointer",u.onclick=()=>{t.remove(),Br()},n.appendChild(u),t.appendChild(n),document.body.appendChild(t)}Br();const vd=new xM,VM=document.getElementById("rules-dialog"),oc=document.getElementById("rules-content");function yd(){if(!oc.childElementCount){const i=new DOMParser().parseFromString(SM,"text/html");oc.append(...i.querySelectorAll(".rules-container > :is(h2, ul)"))}VM.showModal(),oc.scrollTop=0}document.getElementById("rules-btn").addEventListener("click",yd);document.getElementById("pause-rules-btn").addEventListener("click",yd);const zu=document.getElementById("tournament-btn");zu&&zu.addEventListener("click",()=>{vd.open()});const cs=document.getElementById("pause-menu"),Ic=document.getElementById("resume-btn"),_d=document.getElementById("keep-game-btn"),xd=document.getElementById("confirm-new-game");function Yr(i=!1){document.getElementById("pause-title").textContent=i?"END MATCH?":J.isGameOver?"GAME MENU":"PAUSED",document.getElementById("pause-options").hidden=i,xd.hidden=!i,Ic.textContent=J.isGameOver?"BACK TO BOARD":"RESUME",(i?_d:Ic).focus()}Ic.addEventListener("click",()=>cs.close());_d.addEventListener("click",()=>Yr());cs.addEventListener("cancel",i=>{xd.hidden||(i.preventDefault(),Yr())});function xl(){window.location.assign(window.location.pathname)}document.getElementById("new-game-btn").addEventListener("click",()=>{J.isGameOver?xl():Yr(!0)});document.getElementById("leave-game-btn").addEventListener("click",xl);async function Md(){for(;cs.open;)await new Promise(i=>cs.addEventListener("close",i,{once:!0}))}async function So(i){await new Promise(e=>setTimeout(e,i)),await Md()}async function Zs(i,e){const t=J;await So(e),t===J&&!t.isGameOver&&i()}kM.addEventListener("click",HM);function GM(i,e,t){var n;if(i.type==="human"&&((n=i.name)!=null&&n.trim()))return i.name.trim();if(i.type==="ai"){const s=ms(i.difficulty);if(s&&s.kind==="model")return t.filter(r=>r.type==="ai"&&r.difficulty===i.difficulty).length>1?`P${e+1} (${s.name})`:s.name}return`Player ${e+1}`}function HM(){ts();const i=document.getElementById("map-size").value,e=parseInt(document.getElementById("moves-per-turn").value),t=gd.value,n=kn.length,s=kn.slice(0,n),o=[];for(let r=0;r<n;r++){const a=s[r];o.push({id:r,name:GM(a,r,s),color:new Ge(a.color),lastPuckIndex:null,type:a.type,difficulty:a.difficulty})}Ei.mapSize=i,Ei.playerCount=n,bo.style.display="none",bd({mapSize:i,movesPerTurn:e,musicUrl:t,players:o})}function bd({mapSize:i="Medium",movesPerTurn:e=3,musicUrl:t="",players:n=null,speed:s=null}={}){s&&(window.__landGameSpeed=s);const o=document.getElementById("game-over-screen");o&&o.remove();const r=(n||[]).map((l,f)=>({id:f,name:l.name||`Player ${f+1}`,color:l.color instanceof Ge?l.color:new Ge(l.color||hi[f%hi.length]),lastPuckIndex:null,type:l.type||"human",difficulty:l.type==="ai"?l.difficulty||eo:null,torpedoes:0}));Ei.mapSize=i,Ei.playerCount=r.length,bo.style.display="none",WM(r,e,t);const a=Je.geometry.userData.connectivity,c={mapSize:Ei.mapSize,hexCount:Ei.hexCount,totalFaces:a?a.faces.length:0,totalVertices:a?a.vertices.length:0,maxMoves:e,music:t};return It.reset(c,r),It.log(null,"GAME_START",null,c),qn(),It.gameId}function WM(i,e,t){var l;Po.parentElement!==document.body&&document.body.appendChild(Po),ns.visible=!0,Kt.enabled=!0,Ht.setClearColor(0,1),rt.rotation.set(0,0,0),Kt.handleResize(),document.getElementById("impact-report").hidden=!0,clearTimeout(Pc);const n=e||parseInt(document.getElementById("moves-per-turn").value)||3;J={players:i,currentPlayerIndex:0,botRngs:i.map(()=>Li(String(Math.random()))),movesInTurn:0,maxMovesPerTurn:n,defaultMaxMovesPerTurn:n,scores:new Array(i.length).fill(0),pucksPlacedInTurn:new Set,animationDelay:0,isInputLocked:((l=i[0])==null?void 0:l.type)==="ai",isGameOver:!1,armed:null,consecutiveNoMoveTurns:0,noMovesNotice:""},gl(),Vo=!0,ls&&clearTimeout(ls),BM(t),ud(),bn(),Di("The Game of Land",new Ge(16777215));const s=Je.geometry.userData.connectivity,o=s.faces,r=s.edgeToFaces;let a=0;for(let f=0;f<o.length;f++){const h=o[f],u=h.indices;let p=0;for(let m=0;m<u.length;m++){const g=u[m],d=u[(m+1)%u.length],_=g<d?`${g}_${d}`:`${d}_${g}`;r[_]&&r[_].length>0&&p++}const v=h.type==="pentagon"?5:6;p<v&&(console.warn(`Face ${f} (${h.type}) has only ${p} neighbors! Expected ${v}.`),a++)}a>0?console.error(`Found ${a} faces with missing neighbors! Graph is disconnected.`):console.log("Graph connectivity verified: All faces have correct neighbor counts.");const c=Yn();Zs(()=>{if(Ve.turn!==1)return;const f=J.players[J.currentPlayerIndex];Di(`${f.name}'s Turn`,f.color),f.type==="ai"&&Zs(()=>{Ve.turn===1&&pd(f)},c.turnBannerDelay)},c.startupDelay)}window.__landGame={startMatch(i={}){const e=[{name:"AI-1",type:"ai",difficulty:"hard",color:hi[0]},{name:"AI-2",type:"ai",difficulty:"medium",color:hi[1]}];return bd({mapSize:i.mapSize||"Small",movesPerTurn:i.movesPerTurn||3,musicUrl:i.musicUrl||"",speed:i.speed||"fast",players:i.players||e})},setSpeed(i){window.__landGameSpeed=i},getState(){const i=Je?Je.geometry.userData.connectivity:null;return{gameId:It.gameId,status:It.status,isGameOver:J?J.isGameOver:!1,turn:It.turnNumber,currentPlayerIndex:J?J.currentPlayerIndex:-1,scores:J?[...J.scores]:[],players:J?J.players.map(e=>({id:e.id,name:e.name,type:e.type,difficulty:e.difficulty})):[],totalFaces:i?i.faces.length:0,totalVertices:i?i.vertices.length:0,claimedFaces:(mt==null?void 0:mt.size)??0,silos:[...(Ve==null?void 0:Ve.silos)??[]],fallout:[...(Ve==null?void 0:Ve.fallout)??[]],periscopes:Ve?[...Dr(Ve)]:[],winThreshold:Ve?rs(Ve):null,claimedVertices:(lt==null?void 0:lt.size)??0,eventCount:It.getHistory().length,summary:It.summary}},flushLogs(){return It.flush()},openTournament(){vd.open()},getStrategies(){return xo().map(i=>({id:i.id,name:i.name,kind:i.kind}))}};(function(){const e=new URLSearchParams(window.location.search);if(e.get("autoplay")!=="1")return;const t=(a,c)=>{const[l,f]=String(a||"ai").split(":"),h=l==="human"?"human":"ai",u=h==="ai"?f||eo:null,p=h==="ai"?ms(u):null;return{name:h==="ai"?p&&p.kind==="model"?p.name:`P${c+1} (${ai(u)})`:`Player ${c+1}`,type:h,difficulty:u,color:hi[c%hi.length]}},n=[];for(let a=1;a<=4;a++){const c=e.get(`p${a}`);c&&n.push(t(c,a-1))}n.length<2&&n.push(t("ai:hard",0),t("ai:medium",1));const s=e.get("map")||"Small",o=parseInt(e.get("moves")||"3",10)||3,r=e.get("speed")||"fast";setTimeout(()=>{window.__landGame.startMatch({mapSize:s,movesPerTurn:o,players:n,speed:r})},50)})();let Vo=!0,ls;function Sd(){Vo=!1,Io=!1,$i=null,ls&&clearTimeout(ls)}function wd(){ls=setTimeout(()=>{Vo=!0},5e3)}window.addEventListener("pointerdown",Sd);window.addEventListener("pointerup",wd);window.addEventListener("pointercancel",wd);let ns;function XM(){const e=Li("land-stars"),t=new Et,n=new Float32Array(2e3*3),s=new Float32Array(2e3),o=new Float32Array(2e3);for(let a=0;a<2e3;a++){const c=400+e()*400,l=e()*Math.PI*2,f=Math.acos(2*e()-1);n[a*3]=c*Math.sin(f)*Math.cos(l),n[a*3+1]=c*Math.sin(f)*Math.sin(l),n[a*3+2]=c*Math.cos(f),s[a]=e()*2+.5,o[a]=e()*100}t.setAttribute("position",new Yt(n,3)),t.setAttribute("size",new Yt(s,1)),t.setAttribute("shift",new Yt(o,1));const r=new $n({uniforms:{uTime:{value:0},uColor:{value:new Ge(16777215)}},vertexShader:`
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
        `,transparent:!0,depthWrite:!1,blending:wo});ns=new Qy(t,r),as.add(ns)}XM();const rt=new hn;as.add(rt);const Ml=D1(2.14);Ml.visible=!1;rt.add(Ml);const jM=20*(Math.max(...Object.values(fd))+1)**2,Yi=new Uo(new Pi(.73,1,20),new an({color:16774335,side:Xt}),jM);Yi.frustumCulled=!1;Yi.count=0;rt.add(Yi);function qM(){Yi.count=0;const i=new vt;for(const[e,t]of ot.terrain.supports.entries()){if(!t||lt.has(e))continue;const n=t.clone().normalize();i.position.copy(t).addScaledVector(n,Mn*.44),i.quaternion.setFromUnitVectors(new H(0,0,1),n),i.scale.setScalar(Mn),i.updateMatrix(),Yi.setMatrixAt(Yi.count++,i.matrix)}Yi.instanceMatrix.needsUpdate=!0}const on=new oM(rt),ji=new gt(new Pi(1.55,2.12,48),new an({color:16770614,side:Xt}));ji.visible=!1;rt.add(ji);const zs=new iM({gameLogger:It,getContext:()=>({players:J?J.players:[],connectivity:Je&&Je.geometry?Je.geometry.userData.connectivity:null})}),ht=new nM({onVertexClick:hd,onTileClick:Mr,getState:()=>{var i,e;return{connectivity:Je&&Je.geometry?Je.geometry.userData.connectivity:null,vertexOwners:lt,faceOwners:mt,mysteryBoxData:li,players:J?J.players:[],aiMoveTrail:on.getEntries(),world:Ve,regions:ot==null?void 0:ot.regions,scopes:ot==null?void 0:ot.scopes,playerId:J==null?void 0:J.currentPlayerIndex,launchSource:J==null?void 0:J.launchSource,suggestedVertex:J==null?void 0:J.suggestedVertex,isNukeTargeting:((i=J==null?void 0:J.armed)==null?void 0:i.type)==="nuke",torpedoTargets:(e=J==null?void 0:J.armed)==null?void 0:e.routes,canInteract:xn()}}}),Kr=new URLSearchParams(location.search),Dc=Kr.get("demo")==="1",Nc=Kr.has("angle")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ed=ui.degToRad(Number(Kr.get("angle")??14)||0),Td=new yn(32,1,.1,1e3);Td.position.z=8.25;const $M=performance.now(),YM=Q_(document.getElementById("demo-planet"),Po,Ed,Nc);Kr.get("autoplay")!=="1"&&(Dc?(bo.style.display="none",Ht.setClearColor(132118,1)):(bo.style.setProperty("--stars",J_()),document.getElementById("demo-planet").appendChild(Po),Z_(bo.querySelector(".setup-stage")),ns.visible=!1,Kt.enabled=!1),ud(!0));function Ad(){if(requestAnimationFrame(Ad),cs.open)return;if(ns&&ns.material.uniforms&&(ns.material.uniforms.uTime.value=!J&&Nc?0:performance.now()/1e3),!J&&ot){const t=Nc?0:(performance.now()-$M)/1e3;Dc?(rt.rotation.set(-.23,Ed+t*.058,-.06,"XYZ"),Kt.update()):YM(rt.rotation,performance.now()/1e3),ot.animateScopes(t,!0),ot.terrain.animate(t,ot.scopes),Je.material.userData.clock.value=t,Ht.render(as,Dc?Lt:Td);return}if(Io&&$i){const t=Lt.position.length();Lt.position.lerp($i,.1),Lt.position.normalize().multiplyScalar(t),Lt.lookAt(0,0,0),Lt.position.distanceTo($i)<.1&&(Io=!1,$i=null),Kt.update()}else Kt.update(),Vo&&(rt.rotation.y+=.001);const i=performance.now()/1e3,e=ot==null?void 0:ot.animateScopes(i);if(ht.visible){e&&ht.render();return}ot&&(ot.terrain.animate(i,ot.scopes),Je.material.userData.clock.value=i),Ht.render(as,Lt)}Ad();function qn(){zs&&zs.render()}
