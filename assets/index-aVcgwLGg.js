(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ga="160",Jr={ROTATE:0,DOLLY:1,PAN:2},wu=0,qa=1,Au=2,Ql=1,Cu=2,In=3,Kn=0,Ht=1,Gt=2,qn=0,is=1,Sr=2,ja=3,$a=4,Ru=5,fi=100,Pu=101,Lu=102,Ya=103,Ka=104,Iu=200,Du=201,Nu=202,Uu=203,Yo=204,Ko=205,Fu=206,Ou=207,Bu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,Xu=0,qu=1,ju=2,br=3,$u=4,Yu=5,Ku=6,Zu=7,ef=0,Ju=1,Qu=2,jn=0,eh=1,th=2,nh=3,ih=4,sh=5,rh=6,tf=300,cs=301,ls=302,Zo=303,Jo=304,Or=306,Qo=1e3,gn=1001,ea=1002,kt=1003,Za=1004,Qr=1005,sn=1006,oh=1007,Is=1008,$n=1009,ah=1010,ch=1011,va=1012,nf=1013,Gn=1014,Hn=1015,Ds=1016,sf=1017,rf=1018,gi=1020,lh=1021,vn=1023,fh=1024,uh=1025,vi=1026,fs=1027,hh=1028,of=1029,dh=1030,af=1031,cf=1033,eo=33776,to=33777,no=33778,io=33779,Ja=35840,Qa=35841,ec=35842,tc=35843,lf=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,fc=37814,uc=37815,hc=37816,dc=37817,pc=37818,mc=37819,gc=37820,vc=37821,so=36492,_c=36494,xc=36495,ph=36283,yc=36284,Mc=36285,Sc=36286,ff=3e3,_i=3001,mh=3200,gh=3201,uf=0,vh=1,an="",Mt="srgb",Nn="srgb-linear",_a="display-p3",Br="display-p3-linear",Er="linear",at="srgb",Tr="rec709",wr="p3",Ii=7680,bc=519,_h=512,xh=513,yh=514,hf=515,Mh=516,Sh=517,bh=518,Eh=519,Ec=35044,Tc="300 es",ta=1035,Dn=2e3,Ar=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wc=1234567;const ws=Math.PI/180,Ns=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function xa(i,e){return(i%e+e)%e}function Th(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wh(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function Ah(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function Ch(i,e=1){return e-Math.abs(xa(i,e*2)-e)}function Rh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ph(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ih(i,e){return i+Math.random()*(e-i)}function Dh(i){return i*(.5-Math.random())}function Nh(i){i!==void 0&&(wc=i);let e=wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uh(i){return i*ws}function Fh(i){return i*Ns}function na(i){return(i&i-1)===0&&i!==0}function Oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),u=r((e+n)/2),f=o((e+n)/2),h=r((e-n)/2),l=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*h,c*l,a*u);break;case"YZY":i.set(c*l,a*f,c*h,a*u);break;case"ZXZ":i.set(c*h,c*l,a*f,a*u);break;case"XZX":i.set(a*f,c*x,c*p,a*u);break;case"YXY":i.set(c*p,a*f,c*x,a*u);break;case"ZYZ":i.set(c*x,c*p,a*f,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ac={DEG2RAD:ws,RAD2DEG:Ns,generateUUID:ps,clamp:Ut,euclideanModulo:xa,mapLinear:Th,inverseLerp:wh,lerp:As,damp:Ah,pingpong:Ch,smoothstep:Rh,smootherstep:Ph,randInt:Lh,randFloat:Ih,randFloatSpread:Dh,seededRandom:Nh,degToRad:Uh,radToDeg:Fh,isPowerOfTwo:na,ceilPowerOfTwo:Oh,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:Bh,normalize:Ot,denormalize:Ki};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,o,a,c,u){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u)}set(e,t,n,s,r,o,a,c,u){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],f=n[4],h=n[7],l=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],_=s[1],g=s[4],y=s[7],E=s[2],M=s[5],S=s[8];return r[0]=o*v+a*_+c*E,r[3]=o*m+a*g+c*M,r[6]=o*d+a*y+c*S,r[1]=u*v+f*_+h*E,r[4]=u*m+f*g+h*M,r[7]=u*d+f*y+h*S,r[2]=l*v+p*_+x*E,r[5]=l*m+p*g+x*M,r[8]=l*d+p*y+x*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-n*r*f+n*a*c+s*r*u-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],h=f*o-a*u,l=a*c-f*r,p=u*r-o*c,x=t*h+n*l+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(s*u-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=l*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*c-u*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new $e;function df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kh(){const i=Rr("canvas");return i.style.display="block",i}const Cc={};function Cs(i){i in Cc||(Cc[i]=!0,console.warn(i))}const Rc=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pc=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[Nn]:{transfer:Er,primaries:Tr,toReference:i=>i,fromReference:i=>i},[Mt]:{transfer:at,primaries:Tr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Br]:{transfer:Er,primaries:wr,toReference:i=>i.applyMatrix3(Pc),fromReference:i=>i.applyMatrix3(Rc)},[_a]:{transfer:at,primaries:wr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Pc),fromReference:i=>i.applyMatrix3(Rc).convertLinearToSRGB()}},zh=new Set([Nn,Br]),tt={enabled:!0,_workingColorSpace:Nn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!zh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=js[e].toReference,s=js[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return js[i].primaries},getTransfer:function(i){return i===an?Er:js[i].transfer}};function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class pf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Di===void 0&&(Di=Rr("canvas")),Di.width=e.width,Di.height=e.height;const n=Di.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Di}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vh=0;class mf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ps(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ao(s[o].image)):r.push(ao(s[o]))}else r=ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gh=0;class Wt extends Ti{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=gn,s=gn,r=sn,o=Is,a=vn,c=$n,u=Wt.DEFAULT_ANISOTROPY,f=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=ps(),this.name="",this.source=new mf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===_i?Mt:an),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?_i:ff}set encoding(e){Cs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===_i?Mt:an}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=tf;Wt.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,n=0,s=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,u=c[0],f=c[4],h=c[8],l=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(f-l)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+l)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(u+1)/2,y=(p+1)/2,E=(d+1)/2,M=(f+l)/4,S=(h+v)/4,w=(x+m)/4;return g>y&&g>E?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=M/n,r=S/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(l-f)*(l-f));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(h-v)/_,this.z=(l-f)/_,this.w=Math.acos((u+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hh extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const s={width:e,height:t,depth:1};n.encoding!==void 0&&(Cs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===_i?Mt:an),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new mf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends Hh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gf extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wh extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],u=n[s+1],f=n[s+2],h=n[s+3];const l=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=l,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(h!==v||c!==l||u!==p||f!==x){let m=1-a;const d=c*l+u*p+f*x+h*v,_=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){const E=Math.sqrt(g),M=Math.atan2(E,d*_);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E}const y=a*_;if(c=c*m+l*y,u=u*m+p*y,f=f*m+x*y,h=h*m+v*y,m===1-a){const E=1/Math.sqrt(c*c+u*u+f*f+h*h);c*=E,u*=E,f*=E,h*=E}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o],l=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+f*h+c*p-u*l,e[t+1]=c*x+f*l+u*h-a*p,e[t+2]=u*x+f*p+a*l-c*h,e[t+3]=f*x-a*h-c*l-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(n/2),f=a(s/2),h=a(r/2),l=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=l*f*h+u*p*x,this._y=u*p*h-l*f*x,this._z=u*f*x+l*p*h,this._w=u*f*h-l*p*x;break;case"YXZ":this._x=l*f*h+u*p*x,this._y=u*p*h-l*f*x,this._z=u*f*x-l*p*h,this._w=u*f*h+l*p*x;break;case"ZXY":this._x=l*f*h-u*p*x,this._y=u*p*h+l*f*x,this._z=u*f*x+l*p*h,this._w=u*f*h-l*p*x;break;case"ZYX":this._x=l*f*h-u*p*x,this._y=u*p*h+l*f*x,this._z=u*f*x-l*p*h,this._w=u*f*h+l*p*x;break;case"YZX":this._x=l*f*h+u*p*x,this._y=u*p*h+l*f*x,this._z=u*f*x-l*p*h,this._w=u*f*h-l*p*x;break;case"XZY":this._x=l*f*h-u*p*x,this._y=u*p*h-l*f*x,this._z=u*f*x+l*p*h,this._w=u*f*h+l*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],f=t[6],h=t[10],l=n+a+h;if(l>0){const p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,f=t._w;return this._x=n*f+o*a+s*u-r*c,this._y=s*f+o*c+r*a-n*u,this._z=r*f+o*u+n*c-s*a,this._w=o*f-n*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,a),h=Math.sin((1-t)*f)/u,l=Math.sin(t*f)/u;return this._w=o*h+this._w*l,this._x=n*h+this._x*l,this._y=s*h+this._y*l,this._z=r*h+this._z*l,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*u+o*h-a*f,this.y=n+c*f+a*u-r*h,this.z=s+c*h+r*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new X,Lc=new Sn;class wi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Ys.subVectors(this.max,_s),Ni.subVectors(e.a,_s),Ui.subVectors(e.b,_s),Fi.subVectors(e.c,_s),Fn.subVectors(Ui,Ni),On.subVectors(Fi,Ui),ii.subVectors(Ni,Fi);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-ii.z,ii.y,Fn.z,0,-Fn.x,On.z,0,-On.x,ii.z,0,-ii.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-ii.y,ii.x,0];return!lo(t,Ni,Ui,Fi,Ys)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,Ni,Ui,Fi,Ys))?!1:(Ks.crossVectors(Fn,On),t=[Ks.x,Ks.y,Ks.z],lo(t,Ni,Ui,Fi,Ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const An=[new X,new X,new X,new X,new X,new X,new X,new X],fn=new X,$s=new wi,Ni=new X,Ui=new X,Fi=new X,Fn=new X,On=new X,ii=new X,_s=new X,Ys=new X,Ks=new X,si=new X;function lo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=e.dot(si),u=t.dot(si),f=n.dot(si);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>a)return!1}return!0}const Xh=new wi,xs=new X,fo=new X;class Ai{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(fo)),this.expandByPoint(xs.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new X,uo=new X,Zs=new X,Bn=new X,ho=new X,Js=new X,po=new X;class kr{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uo.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(uo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=Bn.dot(this.direction),c=-Bn.dot(Zs),u=Bn.lengthSq(),f=Math.abs(1-o*o);let h,l,p,x;if(f>0)if(h=o*c-a,l=o*a-c,x=r*f,h>=0)if(l>=-x)if(l<=x){const v=1/f;h*=v,l*=v,p=h*(h+o*l+2*a)+l*(o*h+l+2*c)+u}else l=r,h=Math.max(0,-(o*l+a)),p=-h*h+l*(l+2*c)+u;else l=-r,h=Math.max(0,-(o*l+a)),p=-h*h+l*(l+2*c)+u;else l<=-x?(h=Math.max(0,-(-o*r+a)),l=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+l*(l+2*c)+u):l<=x?(h=0,l=Math.min(Math.max(-r,-c),r),p=l*(l+2*c)+u):(h=Math.max(0,-(o*r+a)),l=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+l*(l+2*c)+u);else l=o>0?-r:r,h=Math.max(0,-(o*l+a)),p=-h*h+l*(l+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uo).addScaledVector(Zs,l),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,l=this.origin;return u>=0?(n=(e.min.x-l.x)*u,s=(e.max.x-l.x)*u):(n=(e.max.x-l.x)*u,s=(e.min.x-l.x)*u),f>=0?(r=(e.min.y-l.y)*f,o=(e.max.y-l.y)*f):(r=(e.max.y-l.y)*f,o=(e.min.y-l.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-l.z)*h,c=(e.max.z-l.z)*h):(a=(e.max.z-l.z)*h,c=(e.min.z-l.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){ho.subVectors(t,e),Js.subVectors(n,e),po.crossVectors(ho,Js);let o=this.direction.dot(po),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,e);const c=a*this.direction.dot(Js.crossVectors(Bn,Js));if(c<0)return null;const u=a*this.direction.dot(ho.cross(Bn));if(u<0||c+u>o)return null;const f=-a*Bn.dot(po);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,s,r,o,a,c,u,f,h,l,p,x,v,m){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u,f,h,l,p,x,v,m)}set(e,t,n,s,r,o,a,c,u,f,h,l,p,x,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=u,d[6]=f,d[10]=h,d[14]=l,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const l=o*f,p=o*h,x=a*f,v=a*h;t[0]=c*f,t[4]=-c*h,t[8]=u,t[1]=p+x*u,t[5]=l-v*u,t[9]=-a*c,t[2]=v-l*u,t[6]=x+p*u,t[10]=o*c}else if(e.order==="YXZ"){const l=c*f,p=c*h,x=u*f,v=u*h;t[0]=l+v*a,t[4]=x*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-x,t[6]=v+l*a,t[10]=o*c}else if(e.order==="ZXY"){const l=c*f,p=c*h,x=u*f,v=u*h;t[0]=l-v*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*f,t[9]=v-l*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const l=o*f,p=o*h,x=a*f,v=a*h;t[0]=c*f,t[4]=x*u-p,t[8]=l*u+v,t[1]=c*h,t[5]=v*u+l,t[9]=p*u-x,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const l=o*c,p=o*u,x=a*c,v=a*u;t[0]=c*f,t[4]=v-l*h,t[8]=x*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=p*h+x,t[10]=l-v*h}else if(e.order==="XZY"){const l=o*c,p=o*u,x=a*c,v=a*u;t[0]=c*f,t[4]=-h,t[8]=u*f,t[1]=l*h+v,t[5]=o*f,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*f,t[10]=v*h+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qh,e,jh)}lookAt(e,t,n){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),kn.crossVectors(n,jt),kn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),kn.crossVectors(n,jt)),kn.normalize(),Qs.crossVectors(jt,kn),s[0]=kn.x,s[4]=Qs.x,s[8]=jt.x,s[1]=kn.y,s[5]=Qs.y,s[9]=jt.y,s[2]=kn.z,s[6]=Qs.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],f=n[1],h=n[5],l=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],_=n[3],g=n[7],y=n[11],E=n[15],M=s[0],S=s[4],w=s[8],b=s[12],T=s[1],A=s[5],C=s[9],L=s[13],R=s[2],I=s[6],U=s[10],V=s[14],j=s[3],O=s[7],G=s[11],F=s[15];return r[0]=o*M+a*T+c*R+u*j,r[4]=o*S+a*A+c*I+u*O,r[8]=o*w+a*C+c*U+u*G,r[12]=o*b+a*L+c*V+u*F,r[1]=f*M+h*T+l*R+p*j,r[5]=f*S+h*A+l*I+p*O,r[9]=f*w+h*C+l*U+p*G,r[13]=f*b+h*L+l*V+p*F,r[2]=x*M+v*T+m*R+d*j,r[6]=x*S+v*A+m*I+d*O,r[10]=x*w+v*C+m*U+d*G,r[14]=x*b+v*L+m*V+d*F,r[3]=_*M+g*T+y*R+E*j,r[7]=_*S+g*A+y*I+E*O,r[11]=_*w+g*C+y*U+E*G,r[15]=_*b+g*L+y*V+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],f=e[2],h=e[6],l=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15];return x*(+r*c*h-s*u*h-r*a*l+n*u*l+s*a*p-n*c*p)+v*(+t*c*p-t*u*l+r*o*l-s*o*p+s*u*f-r*c*f)+m*(+t*u*h-t*a*p-r*o*h+n*o*p+r*a*f-n*u*f)+d*(-s*a*f-t*c*h+t*a*l+s*o*h-n*o*l+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],h=e[9],l=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],_=h*m*u-v*l*u+v*c*p-a*m*p-h*c*d+a*l*d,g=x*l*u-f*m*u-x*c*p+o*m*p+f*c*d-o*l*d,y=f*v*u-x*h*u+x*a*p-o*v*p-f*a*d+o*h*d,E=x*h*c-f*v*c-x*a*l+o*v*l+f*a*m-o*h*m,M=t*_+n*g+s*y+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return e[0]=_*S,e[1]=(v*l*r-h*m*r-v*s*p+n*m*p+h*s*d-n*l*d)*S,e[2]=(a*m*r-v*c*r+v*s*u-n*m*u-a*s*d+n*c*d)*S,e[3]=(h*c*r-a*l*r-h*s*u+n*l*u+a*s*p-n*c*p)*S,e[4]=g*S,e[5]=(f*m*r-x*l*r+x*s*p-t*m*p-f*s*d+t*l*d)*S,e[6]=(x*c*r-o*m*r-x*s*u+t*m*u+o*s*d-t*c*d)*S,e[7]=(o*l*r-f*c*r+f*s*u-t*l*u-o*s*p+t*c*p)*S,e[8]=y*S,e[9]=(x*h*r-f*v*r-x*n*p+t*v*p+f*n*d-t*h*d)*S,e[10]=(o*v*r-x*a*r+x*n*u-t*v*u-o*n*d+t*a*d)*S,e[11]=(f*a*r-o*h*r-f*n*u+t*h*u+o*n*p-t*a*p)*S,e[12]=E*S,e[13]=(f*v*s-x*h*s+x*n*l-t*v*l-f*n*m+t*h*m)*S,e[14]=(x*a*s-o*v*s-x*n*c+t*v*c+o*n*m-t*a*m)*S,e[15]=(o*h*s-f*a*s+f*n*c-t*h*c-o*n*l+t*a*l)*S,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,u=r*o,f=r*a;return this.set(u*o+n,u*a-s*c,u*c+s*a,0,u*a+s*c,f*a+n,f*c-s*o,0,u*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,f=o+o,h=a+a,l=r*u,p=r*f,x=r*h,v=o*f,m=o*h,d=a*h,_=c*u,g=c*f,y=c*h,E=n.x,M=n.y,S=n.z;return s[0]=(1-(v+d))*E,s[1]=(p+y)*E,s[2]=(x-g)*E,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(l+d))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(x+g)*S,s[9]=(m-_)*S,s[10]=(1-(l+v))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);const u=1/r,f=1/o,h=1/a;return un.elements[0]*=u,un.elements[1]*=u,un.elements[2]*=u,un.elements[4]*=f,un.elements[5]*=f,un.elements[6]*=f,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Dn){const c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),l=(n+s)/(n-s);let p,x;if(a===Dn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn){const c=this.elements,u=1/(t-e),f=1/(n-s),h=1/(o-r),l=(t+e)*u,p=(n+s)*f;let x,v;if(a===Dn)x=(o+r)*h,v=-2*h;else if(a===Ar)x=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new X,un=new ft,qh=new X(0,0,0),jh=new X(1,1,1),kn=new X,Qs=new X,jt=new X,Ic=new ft,Dc=new Sn;class zr{constructor(e=0,t=0,n=0,s=zr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],f=s[9],h=s[2],l=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zr.DEFAULT_ORDER="XYZ";class ya{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $h=0;const Nc=new X,Bi=new Sn,Rn=new ft,er=new X,ys=new X,Yh=new X,Kh=new Sn,Uc=new X(1,0,0),Fc=new X(0,1,0),Oc=new X(0,0,1),Zh={type:"added"},Jh={type:"removed"};class ht extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new X,t=new zr,n=new Sn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new $e}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Uc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Nc.copy(e).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ys,er,this.up):Rn.lookAt(er,ys,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Zh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jh)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Kh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const h=c[u];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),l=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),l.length>0&&(n.skeletons=l),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const u in a){const f=a[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ht.DEFAULT_UP=new X(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new X,Pn=new X,mo=new X,Ln=new X,ki=new X,zi=new X,Bc=new X,go=new X,vo=new X,_o=new X;let tr=!1;class pn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Pn.subVectors(n,t),mo.subVectors(e,t);const o=hn.dot(hn),a=hn.dot(Pn),c=hn.dot(mo),u=Pn.dot(Pn),f=Pn.dot(mo),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;const l=1/h,p=(u*c-a*f)*l,x=(o*f-a*c)*l;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getUV(e,t,n,s,r,o,a,c){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(o,Ln.y),c.addScaledVector(a,Ln.z),c)}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Pn.subVectors(e,t),hn.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),hn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ki.subVectors(s,n),zi.subVectors(r,n),go.subVectors(e,n);const c=ki.dot(go),u=zi.dot(go);if(c<=0&&u<=0)return t.copy(n);vo.subVectors(e,s);const f=ki.dot(vo),h=zi.dot(vo);if(f>=0&&h<=f)return t.copy(s);const l=c*h-f*u;if(l<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ki,o);_o.subVectors(e,r);const p=ki.dot(_o),x=zi.dot(_o);if(x>=0&&p<=x)return t.copy(r);const v=p*u-c*x;if(v<=0&&u>=0&&x<=0)return a=u/(u-x),t.copy(n).addScaledVector(zi,a);const m=f*x-p*h;if(m<=0&&h-f>=0&&p-x>=0)return Bc.subVectors(r,s),a=(h-f)/(h-f+(p-x)),t.copy(s).addScaledVector(Bc,a);const d=1/(m+v+l);return o=v*d,a=l*d,t.copy(n).addScaledVector(ki,o).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=xa(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xo(o,r,e+1/3),this.g=xo(o,r,e),this.b=xo(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return tt.fromWorkingColorSpace(Nt.copy(this),e),Math.round(Ut(Nt.r*255,0,255))*65536+Math.round(Ut(Nt.g*255,0,255))*256+Math.round(Ut(Nt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Nt.copy(this),t);const n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,u;const f=(a+o)/2;if(a===o)c=0,u=0;else{const h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Mt){tt.fromWorkingColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,s=Nt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(nr);const n=As(zn.h,nr.h,t),s=As(zn.s,nr.s,t),r=As(zn.l,nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Ue;Ue.NAMES=vf;let Qh=0;class Ci extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=is,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Ko,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cn extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new X,ir=new Ve;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}}class _f extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xf extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ed=0;const Qt=new ft,yo=new ht,Vi=new X,$t=new wi,Ms=new wi,At=new X;class Pt extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?xf:_f)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors($t.min,Ms.min),$t.expandByPoint(At),At.addVectors($t.max,Ms.max),$t.expandByPoint(At)):($t.expandByPoint(Ms.min),$t.expandByPoint(Ms.max))}$t.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)At.fromBufferAttribute(a,u),c&&(Vi.fromBufferAttribute(e,u),At.add(Vi)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,u=[],f=[];for(let T=0;T<a;T++)u[T]=new X,f[T]=new X;const h=new X,l=new X,p=new X,x=new Ve,v=new Ve,m=new Ve,d=new X,_=new X;function g(T,A,C){h.fromArray(s,T*3),l.fromArray(s,A*3),p.fromArray(s,C*3),x.fromArray(o,T*2),v.fromArray(o,A*2),m.fromArray(o,C*2),l.sub(h),p.sub(h),v.sub(x),m.sub(x);const L=1/(v.x*m.y-m.x*v.y);isFinite(L)&&(d.copy(l).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(L),_.copy(p).multiplyScalar(v.x).addScaledVector(l,-m.x).multiplyScalar(L),u[T].add(d),u[A].add(d),u[C].add(d),f[T].add(_),f[A].add(_),f[C].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let T=0,A=y.length;T<A;++T){const C=y[T],L=C.start,R=C.count;for(let I=L,U=L+R;I<U;I+=3)g(n[I+0],n[I+1],n[I+2])}const E=new X,M=new X,S=new X,w=new X;function b(T){S.fromArray(r,T*3),w.copy(S);const A=u[T];E.copy(A),E.sub(S.multiplyScalar(S.dot(A))).normalize(),M.crossVectors(w,A);const L=M.dot(f[T])<0?-1:1;c[T*4]=E.x,c[T*4+1]=E.y,c[T*4+2]=E.z,c[T*4+3]=L}for(let T=0,A=y.length;T<A;++T){const C=y[T],L=C.start,R=C.count;for(let I=L,U=L+R;I<U;I+=3)b(n[I+0]),b(n[I+1]),b(n[I+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,p=n.count;l<p;l++)n.setXYZ(l,0,0,0);const s=new X,r=new X,o=new X,a=new X,c=new X,u=new X,f=new X,h=new X;if(e)for(let l=0,p=e.count;l<p;l+=3){const x=e.getX(l+0),v=e.getX(l+1),m=e.getX(l+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),a.add(f),c.add(f),u.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let l=0,p=t.count;l<p;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,c){const u=a.array,f=a.itemSize,h=a.normalized,l=new u.constructor(c.length*f);let p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*f;for(let d=0;d<f;d++)l[x++]=u[p++]}return new Xt(l,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=e(c,n);t.setAttribute(a,u)}const r=this.morphAttributes;for(const a in r){const c=[],u=r[a];for(let f=0,h=u.length;f<h;f++){const l=u[f],p=e(l,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const u=n[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let h=0,l=u.length;h<l;h++){const p=u[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const u in s){const f=s[u];this.setAttribute(u,f.clone(t))}const r=e.morphAttributes;for(const u in r){const f=[],h=r[u];for(let l=0,p=h.length;l<p;l++)f.push(h[l].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new ft,ri=new kr,sr=new Ai,zc=new X,Gi=new X,Hi=new X,Wi=new X,Mo=new X,rr=new X,or=new Ve,ar=new Ve,cr=new Ve,Vc=new X,Gc=new X,Hc=new X,lr=new X,fr=new X;class mt extends ht{constructor(e=new Pt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const f=a[c],h=r[c];f!==0&&(Mo.fromBufferAttribute(h,e),o?rr.addScaledVector(Mo,f):rr.addScaledVector(Mo.sub(t),f))}t.add(rr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(sr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(sr,zc)===null||ri.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(kc.copy(r).invert(),ri.copy(e.ray).applyMatrix4(kc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,l=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=l.length;x<v;x++){const m=l[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,E=g;y<E;y+=3){const M=a.getX(y),S=a.getX(y+1),w=a.getX(y+2);s=ur(this,d,e,n,u,f,h,M,S,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){const _=a.getX(m),g=a.getX(m+1),y=a.getX(m+2);s=ur(this,o,e,n,u,f,h,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=l.length;x<v;x++){const m=l[x],d=o[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,E=g;y<E;y+=3){const M=y,S=y+1,w=y+2;s=ur(this,d,e,n,u,f,h,M,S,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){const _=m,g=m+1,y=m+2;s=ur(this,o,e,n,u,f,h,_,g,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function td(i,e,t,n,s,r,o,a){let c;if(e.side===Ht?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Kn,a),c===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(fr);return u<t.near||u>t.far?null:{distance:u,point:fr.clone(),object:i}}function ur(i,e,t,n,s,r,o,a,c,u){i.getVertexPosition(a,Gi),i.getVertexPosition(c,Hi),i.getVertexPosition(u,Wi);const f=td(i,e,t,n,Gi,Hi,Wi,lr);if(f){s&&(or.fromBufferAttribute(s,a),ar.fromBufferAttribute(s,c),cr.fromBufferAttribute(s,u),f.uv=pn.getInterpolation(lr,Gi,Hi,Wi,or,ar,cr,new Ve)),r&&(or.fromBufferAttribute(r,a),ar.fromBufferAttribute(r,c),cr.fromBufferAttribute(r,u),f.uv1=pn.getInterpolation(lr,Gi,Hi,Wi,or,ar,cr,new Ve),f.uv2=f.uv1),o&&(Vc.fromBufferAttribute(o,a),Gc.fromBufferAttribute(o,c),Hc.fromBufferAttribute(o,u),f.normal=pn.getInterpolation(lr,Gi,Hi,Wi,Vc,Gc,Hc,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:u,normal:new X,materialIndex:0};pn.getNormal(Gi,Hi,Wi,h.normal),f.face=h}return f}class ms extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],f=[],h=[];let l=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(h,2));function x(v,m,d,_,g,y,E,M,S,w,b){const T=y/S,A=E/w,C=y/2,L=E/2,R=M/2,I=S+1,U=w+1;let V=0,j=0;const O=new X;for(let G=0;G<U;G++){const F=G*A-L;for(let $=0;$<I;$++){const q=$*T-C;O[v]=q*_,O[m]=F*g,O[d]=R,u.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[d]=M>0?1:-1,f.push(O.x,O.y,O.z),h.push($/S),h.push(1-G/w),V+=1}}for(let G=0;G<w;G++)for(let F=0;F<S;F++){const $=l+F+I*G,q=l+F+I*(G+1),J=l+(F+1)+I*(G+1),re=l+(F+1)+I*G;c.push($,q,re),c.push(q,J,re),j+=6}a.addGroup(p,j,b),p+=j,l+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=us(i[t]);for(const s in n)e[s]=n[s]}return e}function nd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yf(i){return i.getRenderTarget()===null?i.outputColorSpace:tt.workingColorSpace}const id={clone:us,merge:Bt};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Mf extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class rn extends Mf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,qi=1;class od extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Xi,qi,e,t);s.layers=this.layers,this.add(s);const r=new rn(Xi,qi,e,t);r.layers=this.layers,this.add(r);const o=new rn(Xi,qi,e,t);o.layers=this.layers,this.add(o);const a=new rn(Xi,qi,e,t);a.layers=this.layers,this.add(a);const c=new rn(Xi,qi,e,t);c.layers=this.layers,this.add(c);const u=new rn(Xi,qi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const u of t)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,u,f]=this.children,h=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,l,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Sf extends Wt{constructor(e,t,n,s,r,o,a,c,u,f){e=e!==void 0?e:[],t=t!==void 0?t:cs,super(e,t,n,s,r,o,a,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ad extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Cs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===_i?Mt:an),this.texture=new Sf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:qn});r.uniforms.tEquirect.value=t;const o=new mt(s,r),a=t.minFilter;return t.minFilter===Is&&(t.minFilter=sn),new od(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const So=new X,cd=new X,ld=new $e;class ci{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=So.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ld.getNormalMatrix(e),s=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new Ai,hr=new X;class Ma{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],f=s[5],h=s[6],l=s[7],p=s[8],x=s[9],v=s[10],m=s[11],d=s[12],_=s[13],g=s[14],y=s[15];if(n[0].setComponents(c-r,l-u,m-p,y-d).normalize(),n[1].setComponents(c+r,l+u,m+p,y+d).normalize(),n[2].setComponents(c+o,l+f,m+x,y+_).normalize(),n[3].setComponents(c-o,l-f,m-x,y-_).normalize(),n[4].setComponents(c-a,l-h,m-v,y-g).normalize(),t===Dn)n[5].setComponents(c+a,l+h,m+v,y+g).normalize();else if(t===Ar)n[5].setComponents(a,h,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fd(i,e){const t=e.isWebGL2,n=new WeakMap;function s(u,f){const h=u.array,l=u.usage,p=h.byteLength,x=i.createBuffer();i.bindBuffer(f,x),i.bufferData(f,h,l),u.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(h instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:p}}function r(u,f,h){const l=f.array,p=f._updateRange,x=f.updateRanges;if(i.bindBuffer(h,u),p.count===-1&&x.length===0&&i.bufferSubData(h,0,l),x.length!==0){for(let v=0,m=x.length;v<m;v++){const d=x[v];t?i.bufferSubData(h,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count):i.bufferSubData(h,d.start*l.BYTES_PER_ELEMENT,l.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(h,p.offset*l.BYTES_PER_ELEMENT,l,p.offset,p.count):i.bufferSubData(h,p.offset*l.BYTES_PER_ELEMENT,l.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=n.get(u);f&&(i.deleteBuffer(f.buffer),n.delete(u))}function c(u,f){if(u.isGLBufferAttribute){const l=n.get(u);(!l||l.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const h=n.get(u);if(h===void 0)n.set(u,s(u,f));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,u,f),h.version=u.version}}return{get:o,remove:a,update:c}}class Vr extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),u=a+1,f=c+1,h=e/a,l=t/c,p=[],x=[],v=[],m=[];for(let d=0;d<f;d++){const _=d*l-o;for(let g=0;g<u;g++){const y=g*h-r;x.push(y,-_,0),v.push(0,0,1),m.push(g/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const g=_+u*d,y=_+u*(d+1),E=_+1+u*(d+1),M=_+1+u*d;p.push(g,y,M),p.push(y,E,M)}this.setIndex(p),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.widthSegments,e.heightSegments)}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xd=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`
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
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,fp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:ud,alphahash_pars_fragment:hd,alphamap_fragment:dd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:_d,batching_pars_vertex:xd,batching_vertex:yd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Rd,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Id,color_vertex:Dd,common:Nd,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Od,displacementmap_vertex:Bd,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Hd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sp,envmap_vertex:jd,fog_vertex:$d,fog_pars_vertex:Yd,fog_fragment:Kd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_fragment:Qd,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:cp,lights_physical_fragment:lp,lights_physical_pars_fragment:fp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:vp,map_fragment:_p,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ap,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Pp,normal_pars_vertex:Lp,normal_vertex:Ip,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:kp,premultiplied_alpha_fragment:zp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Yp,skinbase_vertex:Kp,skinning_pars_vertex:Zp,skinning_vertex:Jp,skinnormal_vertex:Qp,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:cm,worldpos_vertex:lm,background_vert:fm,background_frag:um,backgroundCube_vert:hm,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:_m,distanceRGBA_frag:xm,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:wm,meshlambert_frag:Am,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:km,shadow_vert:zm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},En={basic:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([Ee.points,Ee.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([Ee.common,Ee.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([Ee.sprite,Ee.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Bt([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Bt([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};En.physical={uniforms:Bt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const dr={r:0,b:0,g:0};function Wm(i,e,t,n,s,r,o){const a=new Ue(0);let c=r===!0?0:1,u,f,h=null,l=0,p=null;function x(m,d){let _=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?t:e).get(g)),g===null?v(a,c):g&&g.isColor&&(v(g,1),_=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Or)?(f===void 0&&(f=new mt(new ms(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:us(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=g,f.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=tt.getTransfer(g.colorSpace)!==at,(h!==g||l!==g.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=g,l=g.version,p=i.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new mt(new Vr(2,2),new Zn({name:"BackgroundMaterial",uniforms:us(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=tt.getTransfer(g.colorSpace)!==at,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||l!==g.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=g,l=g.version,p=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null))}function v(m,d){m.getRGB(dr,yf(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(a,c)},render:x}}function Xm(i,e,t,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null);let u=c,f=!1;function h(R,I,U,V,j){let O=!1;if(o){const G=v(V,U,I);u!==G&&(u=G,p(u.object)),O=d(R,V,U,j),O&&_(R,V,U,j)}else{const G=I.wireframe===!0;(u.geometry!==V.id||u.program!==U.id||u.wireframe!==G)&&(u.geometry=V.id,u.program=U.id,u.wireframe=G,O=!0)}j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(O||f)&&(f=!1,w(R,I,U,V),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(R){return n.isWebGL2?i.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return n.isWebGL2?i.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function v(R,I,U){const V=U.wireframe===!0;let j=a[R.id];j===void 0&&(j={},a[R.id]=j);let O=j[I.id];O===void 0&&(O={},j[I.id]=O);let G=O[V];return G===void 0&&(G=m(l()),O[V]=G),G}function m(R){const I=[],U=[],V=[];for(let j=0;j<s;j++)I[j]=0,U[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:V,object:R,attributes:{},index:null}}function d(R,I,U,V){const j=u.attributes,O=I.attributes;let G=0;const F=U.getAttributes();for(const $ in F)if(F[$].location>=0){const J=j[$];let re=O[$];if(re===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),J===void 0||J.attribute!==re||re&&J.data!==re.data)return!0;G++}return u.attributesNum!==G||u.index!==V}function _(R,I,U,V){const j={},O=I.attributes;let G=0;const F=U.getAttributes();for(const $ in F)if(F[$].location>=0){let J=O[$];J===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));const re={};re.attribute=J,J&&J.data&&(re.data=J.data),j[$]=re,G++}u.attributes=j,u.attributesNum=G,u.index=V}function g(){const R=u.newAttributes;for(let I=0,U=R.length;I<U;I++)R[I]=0}function y(R){E(R,0)}function E(R,I){const U=u.newAttributes,V=u.enabledAttributes,j=u.attributeDivisors;U[R]=1,V[R]===0&&(i.enableVertexAttribArray(R),V[R]=1),j[R]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,I),j[R]=I)}function M(){const R=u.newAttributes,I=u.enabledAttributes;for(let U=0,V=I.length;U<V;U++)I[U]!==R[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function S(R,I,U,V,j,O,G){G===!0?i.vertexAttribIPointer(R,I,U,j,O):i.vertexAttribPointer(R,I,U,V,j,O)}function w(R,I,U,V){if(n.isWebGL2===!1&&(R.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const j=V.attributes,O=U.getAttributes(),G=I.defaultAttributeValues;for(const F in O){const $=O[F];if($.location>=0){let q=j[F];if(q===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){const J=q.normalized,re=q.itemSize,le=t.get(q);if(le===void 0)continue;const z=le.buffer,K=le.type,Z=le.bytesPerElement,de=n.isWebGL2===!0&&(K===i.INT||K===i.UNSIGNED_INT||q.gpuType===nf);if(q.isInterleavedBufferAttribute){const ye=q.data,Y=ye.stride,Be=q.offset;if(ye.isInstancedInterleavedBuffer){for(let Ce=0;Ce<$.locationSize;Ce++)E($.location+Ce,ye.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)y($.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ce=0;Ce<$.locationSize;Ce++)S($.location+Ce,re/$.locationSize,K,J,Y*Z,(Be+re/$.locationSize*Ce)*Z,de)}else{if(q.isInstancedBufferAttribute){for(let ye=0;ye<$.locationSize;ye++)E($.location+ye,q.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ye=0;ye<$.locationSize;ye++)y($.location+ye);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ye=0;ye<$.locationSize;ye++)S($.location+ye,re/$.locationSize,K,J,re*Z,re/$.locationSize*ye*Z,de)}}else if(G!==void 0){const J=G[F];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv($.location,J);break;case 3:i.vertexAttrib3fv($.location,J);break;case 4:i.vertexAttrib4fv($.location,J);break;default:i.vertexAttrib1fv($.location,J)}}}}M()}function b(){C();for(const R in a){const I=a[R];for(const U in I){const V=I[U];for(const j in V)x(V[j].object),delete V[j];delete I[U]}delete a[R]}}function T(R){if(a[R.id]===void 0)return;const I=a[R.id];for(const U in I){const V=I[U];for(const j in V)x(V[j].object),delete V[j];delete I[U]}delete a[R.id]}function A(R){for(const I in a){const U=a[I];if(U[R.id]===void 0)continue;const V=U[R.id];for(const j in V)x(V[j].object),delete V[j];delete U[R.id]}}function C(){L(),f=!0,u!==c&&(u=c,p(u.object))}function L(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:C,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:y,disableUnusedAttributes:M}}function qm(i,e,t,n){const s=n.isWebGL2;let r;function o(f){r=f}function a(f,h){i.drawArrays(r,f,h),t.update(h,r,1)}function c(f,h,l){if(l===0)return;let p,x;if(s)p=i,x="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,f,h,l),t.update(h,r,l)}function u(f,h,l){if(l===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l;x++)this.render(f[x],h[x]);else{p.multiDrawArraysWEBGL(r,f,0,h,0,l);let x=0;for(let v=0;v<l;v++)x+=h[v];t.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function jm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const u=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),l=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=l>0,y=o||e.has("OES_texture_float"),E=g&&y,M=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:l,maxTextureSize:p,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:M}}function $m(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new ci,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,l){const p=h.length!==0||l||n!==0||s;return s=l,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,l){t=f(h,l,0)},this.setState=function(h,l,p){const x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?f(null):u();else{const _=r?0:n,g=_*4;let y=d.clippingState||null;c.value=y,y=f(x,l,g,p);for(let E=0;E!==g;++E)y[E]=t[E];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,l,p,x){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,x!==!0||m===null){const d=p+v*4,_=l.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,y=p;g!==v;++g,y+=4)o.copy(h[g]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ym(i){let e=new WeakMap;function t(o,a){return a===Zo?o.mapping=cs:a===Jo&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===Jo)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new ad(c.height/2);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ef extends Mf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ji=4,Wc=[.125,.215,.35,.446,.526,.582],ui=20,bo=new Ef,Xc=new Ue;let Eo=null,To=0,wo=0;const li=(1+Math.sqrt(5))/2,ji=1/li,qc=[new X(1,1,1),new X(-1,1,1),new X(1,1,-1),new X(-1,1,-1),new X(0,li,ji),new X(0,li,-ji),new X(ji,0,li),new X(-ji,0,li),new X(li,ji,0),new X(-li,ji,0)];class jc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eo,To,wo),e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ds,format:vn,colorSpace:Nn,depthBuffer:!1},s=$c(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=Zm(r,e,t)}return s}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,bo)}_sceneToCubeUV(e,t,n,s){const a=new rn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,l=f.toneMapping;f.getClearColor(Xc),f.toneMapping=jn,f.autoClear=!1;const p=new cn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),x=new mt(new ms,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Xc),v=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(u[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,u[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,u[d]));const g=this._cubeSize;pr(s,_*g,d>2?g:0,g,g),f.setRenderTarget(s),v&&f.render(x,a),f.render(e,a)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=l,f.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===cs||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=qc[(s-1)%qc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new mt(this._lodPlanes[s],u),l=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),v=r/x,m=isFinite(r)?1+Math.floor(f*v):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const d=[];let _=0;for(let S=0;S<ui;++S){const w=S/v,b=Math.exp(-w*w/2);d.push(b),S===0?_+=b:S<m&&(_+=2*b)}for(let S=0;S<d.length;S++)d[S]=d[S]/_;l.envMap.value=e.texture,l.samples.value=m,l.weights.value=d,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);const{_lodMax:g}=this;l.dTheta.value=x,l.mipInt.value=g-n;const y=this._sizeLods[s],E=3*y*(s>g-Ji?s-g+Ji:0),M=4*(this._cubeSize-y);pr(t,E,M,3*y,2*y),c.setRenderTarget(t),c.render(h,bo)}}function Km(i){const e=[],t=[],n=[];let s=i;const r=i-Ji+1+Wc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ji?c=Wc[o-i+Ji-1]:o===0&&(c=0),n.push(c);const u=1/(a-2),f=-u,h=1+u,l=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,x=6,v=3,m=2,d=1,_=new Float32Array(v*x*p),g=new Float32Array(m*x*p),y=new Float32Array(d*x*p);for(let M=0;M<p;M++){const S=M%3*2/3-1,w=M>2?0:-1,b=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];_.set(b,v*x*M),g.set(l,m*x*M);const T=[M,M,M,M,M,M];y.set(T,d*x*M)}const E=new Pt;E.setAttribute("position",new Xt(_,v)),E.setAttribute("uv",new Xt(g,m)),E.setAttribute("faceIndex",new Xt(y,d)),e.push(E),s>Ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $c(i,e,t){const n=new Mi(i,e,t);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zm(i,e,t){const n=new Float32Array(ui),s=new X(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Yc(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Kc(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function Jm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,u=c===Zo||c===Jo,f=c===cs||c===ls;if(u||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new jc(i)),h=u?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(u&&h&&h.height>0||f&&h&&s(h)){t===null&&(t=new jc(i));const l=u?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,l),a.addEventListener("dispose",r),l.texture}else return null}}}return a}function s(a){let c=0;const u=6;for(let f=0;f<u;f++)a[f]!==void 0&&c++;return c===u}function r(a){const c=a.target;c.removeEventListener("dispose",r);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,e,t,n){const s={},r=new WeakMap;function o(h){const l=h.target;l.index!==null&&e.remove(l.index);for(const x in l.attributes)e.remove(l.attributes[x]);for(const x in l.morphAttributes){const v=l.morphAttributes[x];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}l.removeEventListener("dispose",o),delete s[l.id];const p=r.get(l);p&&(e.remove(p),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(h,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,t.memory.geometries++),l}function c(h){const l=h.attributes;for(const x in l)e.update(l[x],i.ARRAY_BUFFER);const p=h.morphAttributes;for(const x in p){const v=p[x];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function u(h){const l=[],p=h.index,x=h.attributes.position;let v=0;if(p!==null){const _=p.array;v=p.version;for(let g=0,y=_.length;g<y;g+=3){const E=_[g+0],M=_[g+1],S=_[g+2];l.push(E,M,M,S,S,E)}}else if(x!==void 0){const _=x.array;v=x.version;for(let g=0,y=_.length/3-1;g<y;g+=3){const E=g+0,M=g+1,S=g+2;l.push(E,M,M,S,S,E)}}else return;const m=new(df(l)?xf:_f)(l,1);m.version=v;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function f(h){const l=r.get(h);if(l){const p=h.index;p!==null&&l.version<p.version&&u(h)}else u(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function tg(i,e,t,n){const s=n.isWebGL2;let r;function o(p){r=p}let a,c;function u(p){a=p.type,c=p.bytesPerElement}function f(p,x){i.drawElements(r,x,a,p*c),t.update(x,r,1)}function h(p,x,v){if(v===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,x,a,p*c,v),t.update(x,r,v)}function l(p,x,v){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<v;d++)this.render(p[d]/c,x[d]);else{m.multiDrawElementsWEBGL(r,x,0,a,p,0,v);let d=0;for(let _=0;_<v;_++)d+=x[_];t.update(d,r,1)}}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=l}function ng(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,e){return i[0]-e[0]}function sg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function rg(i,e,t){const n={},s=new Float32Array(8),r=new WeakMap,o=new Rt,a=[];for(let u=0;u<8;u++)a[u]=[u,0];function c(u,f,h){const l=u.morphTargetInfluences;if(e.isWebGL2===!0){const p=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=p!==void 0?p.length:0;let v=r.get(f);if(v===void 0||v.count!==x){let R=function(){C.dispose(),r.delete(f),f.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();const _=f.morphAttributes.position!==void 0,g=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,E=f.morphAttributes.position||[],M=f.morphAttributes.normal||[],S=f.morphAttributes.color||[];let w=0;_===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let b=f.attributes.position.count*w,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*T*4*x),C=new gf(A,b,T,x);C.type=Hn,C.needsUpdate=!0;const L=w*4;for(let I=0;I<x;I++){const U=E[I],V=M[I],j=S[I],O=b*T*4*I;for(let G=0;G<U.count;G++){const F=G*L;_===!0&&(o.fromBufferAttribute(U,G),A[O+F+0]=o.x,A[O+F+1]=o.y,A[O+F+2]=o.z,A[O+F+3]=0),g===!0&&(o.fromBufferAttribute(V,G),A[O+F+4]=o.x,A[O+F+5]=o.y,A[O+F+6]=o.z,A[O+F+7]=0),y===!0&&(o.fromBufferAttribute(j,G),A[O+F+8]=o.x,A[O+F+9]=o.y,A[O+F+10]=o.z,A[O+F+11]=j.itemSize===4?o.w:1)}}v={count:x,texture:C,size:new Ve(b,T)},r.set(f,v),f.addEventListener("dispose",R)}let m=0;for(let _=0;_<l.length;_++)m+=l[_];const d=f.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",d),h.getUniforms().setValue(i,"morphTargetInfluences",l),h.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const p=l===void 0?0:l.length;let x=n[f.id];if(x===void 0||x.length!==p){x=[];for(let g=0;g<p;g++)x[g]=[g,0];n[f.id]=x}for(let g=0;g<p;g++){const y=x[g];y[0]=g,y[1]=l[g]}x.sort(sg);for(let g=0;g<8;g++)g<p&&x[g][1]?(a[g][0]=x[g][0],a[g][1]=x[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(ig);const v=f.morphAttributes.position,m=f.morphAttributes.normal;let d=0;for(let g=0;g<8;g++){const y=a[g],E=y[0],M=y[1];E!==Number.MAX_SAFE_INTEGER&&M?(v&&f.getAttribute("morphTarget"+g)!==v[E]&&f.setAttribute("morphTarget"+g,v[E]),m&&f.getAttribute("morphNormal"+g)!==m[E]&&f.setAttribute("morphNormal"+g,m[E]),s[g]=M,d+=M):(v&&f.hasAttribute("morphTarget"+g)===!0&&f.deleteAttribute("morphTarget"+g),m&&f.hasAttribute("morphNormal"+g)===!0&&f.deleteAttribute("morphNormal"+g),s[g]=0)}const _=f.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function og(i,e,t,n){let s=new WeakMap;function r(c){const u=n.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const l=c.skeleton;s.get(l)!==u&&(l.update(),s.set(l,u))}return h}function o(){s=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}class Tf extends Wt{constructor(e,t,n,s,r,o,a,c,u,f){if(f=f!==void 0?f:vi,f!==vi&&f!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===vi&&(n=Gn),n===void 0&&f===fs&&(n=gi),super(null,s,r,o,a,c,f,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kt,this.minFilter=c!==void 0?c:kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wf=new Wt,Af=new Tf(1,1);Af.compareFunction=hf;const Cf=new gf,Rf=new Wh,Pf=new Sf,Zc=[],Jc=[],Qc=new Float32Array(16),el=new Float32Array(9),tl=new Float32Array(4);function gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gr(i,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ag(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;tl.set(n),i.uniformMatrix2fv(this.addr,!1,tl),Et(t,n)}}function hg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;el.set(n),i.uniformMatrix3fv(this.addr,!1,el),Et(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Et(t,n)}}function pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function _g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Af:wf;t.setTexture2D(e||r,s)}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rf,s)}function Eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pf,s)}function Tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function wg(i){switch(i){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return fg;case 35674:return ug;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){const t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Rg(i,e){const t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){const t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){const t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ig(i,e){const t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dg(i,e){const t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ng(i,e){i.uniform1iv(this.addr,e)}function Ug(i,e){i.uniform2iv(this.addr,e)}function Fg(i,e){i.uniform3iv(this.addr,e)}function Og(i,e){i.uniform4iv(this.addr,e)}function Bg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function zg(i,e){i.uniform3uiv(this.addr,e)}function Vg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){const n=this.cache,s=e.length,r=Gr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wf,r[o])}function Hg(i,e,t){const n=this.cache,s=e.length,r=Gr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rf,r[o])}function Wg(i,e,t){const n=this.cache,s=e.length,r=Gr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pf,r[o])}function Xg(i,e,t){const n=this.cache,s=e.length,r=Gr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return kg;case 36295:return zg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}}class $g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class Yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function nl(i,e){i.seq.push(e),i.map[e.id]=e}function Kg(i,e,t){const n=i.name,s=n.length;for(Ao.lastIndex=0;;){const r=Ao.exec(n),o=Ao.lastIndex;let a=r[1];const c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){nl(t,u===void 0?new jg(a,i,e):new $g(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yg(a),nl(t,h)),t=h}}}class Mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function il(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Zg=37297;let Jg=0;function Qg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function e0(i){const e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(i);let n;switch(e===t?n="":e===wr&&t===Tr?n="LinearDisplayP3ToLinearSRGB":e===Tr&&t===wr&&(n="LinearSRGBToLinearDisplayP3"),i){case Nn:case Br:return[n,"LinearTransferOETF"];case Mt:case _a:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function sl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qg(i.getShaderSource(e),o)}else return s}function t0(i,e){const t=e0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function n0(i,e){let t;switch(e){case eh:t="Linear";break;case th:t="Reinhard";break;case nh:t="OptimizedCineon";break;case ih:t="ACESFilmic";break;case rh:t="AgX";break;case sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function i0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qi).join(`
`)}function s0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qi).join(`
`)}function r0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Qi(i){return i!==""}function rl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ol(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(i){return i.replace(a0,l0)}const c0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function l0(i,e){let t=Xe[e];if(t===void 0){const n=c0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ia(t)}const f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(i){return i.replace(f0,u0)}function u0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cl(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function d0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case ls:e="ENVMAP_TYPE_CUBE";break;case Or:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function m0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ef:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Qu:e="ENVMAP_BLENDING_ADD";break}return e}function g0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function v0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=h0(t),u=d0(t),f=p0(t),h=m0(t),l=g0(t),p=t.isWebGL2?"":i0(t),x=s0(t),v=r0(r),m=s.createProgram();let d,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Qi).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Qi).join(`
`),_.length>0&&(_+=`
`)):(d=[cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),_=[p,cl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==jn?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,t0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qi).join(`
`)),o=ia(o),o=rl(o,t),o=ol(o,t),a=ia(a),a=rl(a,t),a=ol(a,t),o=al(o),a=al(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=g+d+o,E=g+_+a,M=il(s,s.VERTEX_SHADER,y),S=il(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(m).trim(),R=s.getShaderInfoLog(M).trim(),I=s.getShaderInfoLog(S).trim();let U=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{const j=sl(s,M,"vertex"),O=sl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+L+`
`+j+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(R===""||I==="")&&(V=!1);V&&(C.diagnostics={runnable:U,programLog:L,vertexShader:{log:R,prefix:d},fragmentShader:{log:I,prefix:_}})}s.deleteShader(M),s.deleteShader(S),b=new Mr(s,m),T=o0(s,m)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Zg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}let _0=0;class x0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new y0(e),t.set(e,n)),n}}class y0{constructor(e){this.id=_0++,this.code=e,this.usedTimes=0}}function M0(i,e,t,n,s,r,o){const a=new ya,c=new x0,u=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,l=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function m(b,T,A,C,L){const R=C.fog,I=L.geometry,U=b.isMeshStandardMaterial?C.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),j=V&&V.mapping===Or?V.image.height:null,O=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,F=G!==void 0?G.length:0;let $=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let q,J,re,le;if(O){const it=En[O];q=it.vertexShader,J=it.fragmentShader}else q=b.vertexShader,J=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),le=c.getFragmentShaderID(b);const z=i.getRenderTarget(),K=L.isInstancedMesh===!0,Z=L.isBatchedMesh===!0,de=!!b.map,ye=!!b.matcap,Y=!!V,Be=!!b.aoMap,Ce=!!b.lightMap,ce=!!b.bumpMap,ue=!!b.normalMap,Se=!!b.displacementMap,we=!!b.emissiveMap,D=!!b.metalnessMap,P=!!b.roughnessMap,W=b.anisotropy>0,te=b.clearcoat>0,oe=b.iridescence>0,fe=b.sheen>0,_e=b.transmission>0,H=W&&!!b.anisotropyMap,ee=te&&!!b.clearcoatMap,pe=te&&!!b.clearcoatNormalMap,he=te&&!!b.clearcoatRoughnessMap,ne=oe&&!!b.iridescenceMap,Pe=oe&&!!b.iridescenceThicknessMap,ve=fe&&!!b.sheenColorMap,Ae=fe&&!!b.sheenRoughnessMap,be=!!b.specularMap,me=!!b.specularColorMap,Te=!!b.specularIntensityMap,Ie=_e&&!!b.transmissionMap,Oe=_e&&!!b.thicknessMap,De=!!b.gradientMap,ge=!!b.alphaMap,B=b.alphaTest>0,xe=!!b.alphaHash,Me=!!b.extensions,Le=!!I.attributes.uv1,Ne=!!I.attributes.uv2,Ye=!!I.attributes.uv3;let Ze=jn;return b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ze=i.toneMapping),{isWebGL2:f,shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:J,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Z,instancing:K,instancingColor:K&&L.instanceColor!==null,supportsVertexTextures:l,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Nn,map:de,matcap:ye,envMap:Y,envMapMode:Y&&V.mapping,envMapCubeUVHeight:j,aoMap:Be,lightMap:Ce,bumpMap:ce,normalMap:ue,displacementMap:l&&Se,emissiveMap:we,normalMapObjectSpace:ue&&b.normalMapType===vh,normalMapTangentSpace:ue&&b.normalMapType===uf,metalnessMap:D,roughnessMap:P,anisotropy:W,anisotropyMap:H,clearcoat:te,clearcoatMap:ee,clearcoatNormalMap:pe,clearcoatRoughnessMap:he,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:Pe,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:Ae,specularMap:be,specularColorMap:me,specularIntensityMap:Te,transmission:_e,transmissionMap:Ie,thicknessMap:Oe,gradientMap:De,opaque:b.transparent===!1&&b.blending===is,alphaMap:ge,alphaTest:B,alphaHash:xe,combine:b.combine,mapUv:de&&v(b.map.channel),aoMapUv:Be&&v(b.aoMap.channel),lightMapUv:Ce&&v(b.lightMap.channel),bumpMapUv:ce&&v(b.bumpMap.channel),normalMapUv:ue&&v(b.normalMap.channel),displacementMapUv:Se&&v(b.displacementMap.channel),emissiveMapUv:we&&v(b.emissiveMap.channel),metalnessMapUv:D&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:H&&v(b.anisotropyMap.channel),clearcoatMapUv:ee&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(b.sheenRoughnessMap.channel),specularMapUv:be&&v(b.specularMap.channel),specularColorMapUv:me&&v(b.specularColorMap.channel),specularIntensityMapUv:Te&&v(b.specularIntensityMap.channel),transmissionMapUv:Ie&&v(b.transmissionMap.channel),thicknessMapUv:Oe&&v(b.thicknessMap.channel),alphaMapUv:ge&&v(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||W),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:Ne,vertexUv3s:Ye,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(de||ge),fog:!!R,useFog:b.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:$,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,useLegacyLights:i._useLegacyLights,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gt,flipSided:b.side===Ht,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Me&&b.extensions.derivatives===!0,extensionFragDepth:Me&&b.extensions.fragDepth===!0,extensionDrawBuffers:Me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(T,b),g(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function g(b,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function y(b){const T=x[b.type];let A;if(T){const C=En[T];A=id.clone(C.uniforms)}else A=b.uniforms;return A}function E(b,T){let A;for(let C=0,L=u.length;C<L;C++){const R=u[C];if(R.cacheKey===T){A=R,++A.usedTimes;break}}return A===void 0&&(A=new v0(i,T,b,r),u.push(A)),A}function M(b){if(--b.usedTimes===0){const T=u.indexOf(b);u[T]=u[u.length-1],u.pop(),b.destroy()}}function S(b){c.remove(b)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:u,dispose:w}}function S0(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function b0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ll(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,l,p,x,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:l,material:p,groupOrder:x,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=l,d.material=p,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,l,p,x,v,m){const d=o(h,l,p,x,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,l,p,x,v,m){const d=o(h,l,p,x,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function u(h,l){t.length>1&&t.sort(h||b0),n.length>1&&n.sort(l||ll),s.length>1&&s.sort(l||ll)}function f(){for(let h=e,l=i.length;h<l;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:u}}function E0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new fl,i.set(n,[o])):s>=r.length?(o=new fl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Ue};break;case"SpotLight":t={position:new X,direction:new X,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function w0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let A0=0;function C0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R0(i,e){const t=new T0,n=w0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new X);const r=new X,o=new ft,a=new ft;function c(f,h){let l=0,p=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let v=0,m=0,d=0,_=0,g=0,y=0,E=0,M=0,S=0,w=0,b=0;f.sort(C0);const T=h===!0?Math.PI:1;for(let C=0,L=f.length;C<L;C++){const R=f[C],I=R.color,U=R.intensity,V=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=I.r*U*T,p+=I.g*U*T,x+=I.b*U*T;else if(R.isLightProbe){for(let O=0;O<9;O++)s.probe[O].addScaledVector(R.sh.coefficients[O],U);b++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity*T),R.castShadow){const G=R.shadow,F=n.get(R);F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,s.directionalShadow[v]=F,s.directionalShadowMap[v]=j,s.directionalShadowMatrix[v]=R.shadow.matrix,y++}s.directional[v]=O,v++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(I).multiplyScalar(U*T),O.distance=V,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,s.spot[d]=O;const G=R.shadow;if(R.map&&(s.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&w++),s.spotLightMatrix[d]=G.matrix,R.castShadow){const F=n.get(R);F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,s.spotShadow[d]=F,s.spotShadowMap[d]=j,M++}d++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),s.rectArea[_]=O,_++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity*T),O.distance=R.distance,O.decay=R.decay,R.castShadow){const G=R.shadow,F=n.get(R);F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,s.pointShadow[m]=F,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=R.shadow.matrix,E++}s.point[m]=O,m++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(U*T),O.groundColor.copy(R.groundColor).multiplyScalar(U*T),s.hemi[g]=O,g++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=l,s.ambient[1]=p,s.ambient[2]=x;const A=s.hash;(A.directionalLength!==v||A.pointLength!==m||A.spotLength!==d||A.rectAreaLength!==_||A.hemiLength!==g||A.numDirectionalShadows!==y||A.numPointShadows!==E||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=g,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=M+S-w,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=w,s.numLightProbes=b,A.directionalLength=v,A.pointLength=m,A.spotLength=d,A.rectAreaLength=_,A.hemiLength=g,A.numDirectionalShadows=y,A.numPointShadows=E,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=b,s.version=A0++)}function u(f,h){let l=0,p=0,x=0,v=0,m=0;const d=h.matrixWorldInverse;for(let _=0,g=f.length;_<g;_++){const y=f[_];if(y.isDirectionalLight){const E=s.directional[l];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),l++}else if(y.isSpotLight){const E=s.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),x++}else if(y.isRectAreaLight){const E=s.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(y.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const E=s.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const E=s.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:c,setupView:u,state:s}}function ul(i,e){const t=new R0(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(h){n.push(h)}function a(h){s.push(h)}function c(h){t.setup(n,h)}function u(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a}}function P0(i,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new ul(i,e),t.set(r,[c])):o>=a.length?(c=new ul(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}class L0 extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I0 extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function U0(i,e,t){let n=new Ma;const s=new Ve,r=new Ve,o=new Rt,a=new L0({depthPacking:gh}),c=new I0,u={},f=t.maxTextureSize,h={[Kn]:Ht,[Ht]:Kn,[Gt]:Gt},l=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:D0,fragmentShader:N0}),p=l.clone();p.defines.HORIZONTAL_PASS=1;const x=new Pt;x.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new mt(x,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let d=this.type;this.render=function(M,S,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const b=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(qn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=d!==In&&this.type===In,R=d===In&&this.type!==In;for(let I=0,U=M.length;I<U;I++){const V=M[I],j=V.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const O=j.getFrameExtents();if(s.multiply(O),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,j.mapSize.y=r.y)),j.map===null||L===!0||R===!0){const F=this.type!==In?{minFilter:kt,magFilter:kt}:{};j.map!==null&&j.map.dispose(),j.map=new Mi(s.x,s.y,F),j.map.texture.name=V.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const G=j.getViewportCount();for(let F=0;F<G;F++){const $=j.getViewport(F);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),C.viewport(o),j.updateMatrices(V,F),n=j.getFrustum(),y(S,w,j.camera,V,this.type)}j.isPointLightShadow!==!0&&this.type===In&&_(j,w),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,T,A)};function _(M,S){const w=e.update(v);l.defines.VSM_SAMPLES!==M.blurSamples&&(l.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mi(s.x,s.y)),l.uniforms.shadow_pass.value=M.map.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,w,l,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,w,p,v,null)}function g(M,S,w,b){let T=null;const A=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const C=T.uuid,L=S.uuid;let R=u[C];R===void 0&&(R={},u[C]=R);let I=R[L];I===void 0&&(I=T.clone(),R[L]=I,S.addEventListener("dispose",E)),T=I}if(T.visible=S.visible,T.wireframe=S.wireframe,b===In?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:h[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const C=i.properties.get(T);C.light=w}return T}function y(M,S,w,b,T){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===In)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const L=e.update(M),R=M.material;if(Array.isArray(R)){const I=L.groups;for(let U=0,V=I.length;U<V;U++){const j=I[U],O=R[j.materialIndex];if(O&&O.visible){const G=g(M,O,b,T);M.onBeforeShadow(i,M,S,w,L,G,j),i.renderBufferDirect(w,null,L,G,M,j),M.onAfterShadow(i,M,S,w,L,G,j)}}}else if(R.visible){const I=g(M,R,b,T);M.onBeforeShadow(i,M,S,w,L,I,null),i.renderBufferDirect(w,null,L,I,M,null),M.onAfterShadow(i,M,S,w,L,I,null)}}const C=M.children;for(let L=0,R=C.length;L<R;L++)y(C[L],S,w,b,T)}function E(M){M.target.removeEventListener("dispose",E);for(const w in u){const b=u[w],T=M.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function F0(i,e,t){const n=t.isWebGL2;function s(){let B=!1;const xe=new Rt;let Me=null;const Le=new Rt(0,0,0,0);return{setMask:function(Ne){Me!==Ne&&!B&&(i.colorMask(Ne,Ne,Ne,Ne),Me=Ne)},setLocked:function(Ne){B=Ne},setClear:function(Ne,Ye,Ze,nt,it){it===!0&&(Ne*=nt,Ye*=nt,Ze*=nt),xe.set(Ne,Ye,Ze,nt),Le.equals(xe)===!1&&(i.clearColor(Ne,Ye,Ze,nt),Le.copy(xe))},reset:function(){B=!1,Me=null,Le.set(-1,0,0,0)}}}function r(){let B=!1,xe=null,Me=null,Le=null;return{setTest:function(Ne){Ne?Z(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Ne){xe!==Ne&&!B&&(i.depthMask(Ne),xe=Ne)},setFunc:function(Ne){if(Me!==Ne){switch(Ne){case Xu:i.depthFunc(i.NEVER);break;case qu:i.depthFunc(i.ALWAYS);break;case ju:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case $u:i.depthFunc(i.EQUAL);break;case Yu:i.depthFunc(i.GEQUAL);break;case Ku:i.depthFunc(i.GREATER);break;case Zu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ne}},setLocked:function(Ne){B=Ne},setClear:function(Ne){Le!==Ne&&(i.clearDepth(Ne),Le=Ne)},reset:function(){B=!1,xe=null,Me=null,Le=null}}}function o(){let B=!1,xe=null,Me=null,Le=null,Ne=null,Ye=null,Ze=null,nt=null,it=null;return{setTest:function(et){B||(et?Z(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(et){xe!==et&&!B&&(i.stencilMask(et),xe=et)},setFunc:function(et,Tt,Vt){(Me!==et||Le!==Tt||Ne!==Vt)&&(i.stencilFunc(et,Tt,Vt),Me=et,Le=Tt,Ne=Vt)},setOp:function(et,Tt,Vt){(Ye!==et||Ze!==Tt||nt!==Vt)&&(i.stencilOp(et,Tt,Vt),Ye=et,Ze=Tt,nt=Vt)},setLocked:function(et){B=et},setClear:function(et){it!==et&&(i.clearStencil(et),it=et)},reset:function(){B=!1,xe=null,Me=null,Le=null,Ne=null,Ye=null,Ze=null,nt=null,it=null}}}const a=new s,c=new r,u=new o,f=new WeakMap,h=new WeakMap;let l={},p={},x=new WeakMap,v=[],m=null,d=!1,_=null,g=null,y=null,E=null,M=null,S=null,w=null,b=new Ue(0,0,0),T=0,A=!1,C=null,L=null,R=null,I=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,O=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=O>=2);let F=null,$={};const q=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),re=new Rt().fromArray(q),le=new Rt().fromArray(J);function z(B,xe,Me,Le){const Ne=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(B,Ye),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<Me;Ze++)n&&(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)?i.texImage3D(xe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(xe+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Ye}const K={};K[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(K[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Z(i.DEPTH_TEST),c.setFunc(br),we(!1),D(qa),Z(i.CULL_FACE),ue(qn);function Z(B){l[B]!==!0&&(i.enable(B),l[B]=!0)}function de(B){l[B]!==!1&&(i.disable(B),l[B]=!1)}function ye(B,xe){return p[B]!==xe?(i.bindFramebuffer(B,xe),p[B]=xe,n&&(B===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=xe)),!0):!1}function Y(B,xe){let Me=v,Le=!1;if(B)if(Me=x.get(xe),Me===void 0&&(Me=[],x.set(xe,Me)),B.isWebGLMultipleRenderTargets){const Ne=B.texture;if(Me.length!==Ne.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,Ze=Ne.length;Ye<Ze;Ye++)Me[Ye]=i.COLOR_ATTACHMENT0+Ye;Me.length=Ne.length,Le=!0}}else Me[0]!==i.COLOR_ATTACHMENT0&&(Me[0]=i.COLOR_ATTACHMENT0,Le=!0);else Me[0]!==i.BACK&&(Me[0]=i.BACK,Le=!0);Le&&(t.isWebGL2?i.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function Be(B){return m!==B?(i.useProgram(B),m=B,!0):!1}const Ce={[fi]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};if(n)Ce[Ya]=i.MIN,Ce[Ka]=i.MAX;else{const B=e.get("EXT_blend_minmax");B!==null&&(Ce[Ya]=B.MIN_EXT,Ce[Ka]=B.MAX_EXT)}const ce={[Iu]:i.ZERO,[Du]:i.ONE,[Nu]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(B,xe,Me,Le,Ne,Ye,Ze,nt,it,et){if(B===qn){d===!0&&(de(i.BLEND),d=!1);return}if(d===!1&&(Z(i.BLEND),d=!0),B!==Ru){if(B!==_||et!==A){if((g!==fi||M!==fi)&&(i.blendEquation(i.FUNC_ADD),g=fi,M=fi),et)switch(B){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,E=null,S=null,w=null,b.set(0,0,0),T=0,_=B,A=et}return}Ne=Ne||xe,Ye=Ye||Me,Ze=Ze||Le,(xe!==g||Ne!==M)&&(i.blendEquationSeparate(Ce[xe],Ce[Ne]),g=xe,M=Ne),(Me!==y||Le!==E||Ye!==S||Ze!==w)&&(i.blendFuncSeparate(ce[Me],ce[Le],ce[Ye],ce[Ze]),y=Me,E=Le,S=Ye,w=Ze),(nt.equals(b)===!1||it!==T)&&(i.blendColor(nt.r,nt.g,nt.b,it),b.copy(nt),T=it),_=B,A=!1}function Se(B,xe){B.side===Gt?de(i.CULL_FACE):Z(i.CULL_FACE);let Me=B.side===Ht;xe&&(Me=!Me),we(Me),B.blending===is&&B.transparent===!1?ue(qn):ue(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),c.setFunc(B.depthFunc),c.setTest(B.depthTest),c.setMask(B.depthWrite),a.setMask(B.colorWrite);const Le=B.stencilWrite;u.setTest(Le),Le&&(u.setMask(B.stencilWriteMask),u.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),u.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),W(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function D(B){B!==wu?(Z(i.CULL_FACE),B!==L&&(B===qa?i.cullFace(i.BACK):B===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),L=B}function P(B){B!==R&&(j&&i.lineWidth(B),R=B)}function W(B,xe,Me){B?(Z(i.POLYGON_OFFSET_FILL),(I!==xe||U!==Me)&&(i.polygonOffset(xe,Me),I=xe,U=Me)):de(i.POLYGON_OFFSET_FILL)}function te(B){B?Z(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function oe(B){B===void 0&&(B=i.TEXTURE0+V-1),F!==B&&(i.activeTexture(B),F=B)}function fe(B,xe,Me){Me===void 0&&(F===null?Me=i.TEXTURE0+V-1:Me=F);let Le=$[Me];Le===void 0&&(Le={type:void 0,texture:void 0},$[Me]=Le),(Le.type!==B||Le.texture!==xe)&&(F!==Me&&(i.activeTexture(Me),F=Me),i.bindTexture(B,xe||K[B]),Le.type=B,Le.texture=xe)}function _e(){const B=$[F];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(B){re.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function Ie(B){le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),le.copy(B))}function Oe(B,xe){let Me=h.get(xe);Me===void 0&&(Me=new WeakMap,h.set(xe,Me));let Le=Me.get(B);Le===void 0&&(Le=i.getUniformBlockIndex(xe,B.name),Me.set(B,Le))}function De(B,xe){const Le=h.get(xe).get(B);f.get(xe)!==Le&&(i.uniformBlockBinding(xe,Le,B.__bindingPointIndex),f.set(xe,Le))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},F=null,$={},p={},x=new WeakMap,v=[],m=null,d=!1,_=null,g=null,y=null,E=null,M=null,S=null,w=null,b=new Ue(0,0,0),T=0,A=!1,C=null,L=null,R=null,I=null,U=null,re.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:Z,disable:de,bindFramebuffer:ye,drawBuffers:Y,useProgram:Be,setBlending:ue,setMaterial:Se,setFlipSided:we,setCullFace:D,setLineWidth:P,setPolygonOffset:W,setScissorTest:te,activeTexture:oe,bindTexture:fe,unbindTexture:_e,compressedTexImage2D:H,compressedTexImage3D:ee,texImage2D:be,texImage3D:me,updateUBOMapping:Oe,uniformBlockBinding:De,texStorage2D:ve,texStorage3D:Ae,texSubImage2D:pe,texSubImage3D:he,compressedTexSubImage2D:ne,compressedTexSubImage3D:Pe,scissor:Te,viewport:Ie,reset:ge}}function O0(i,e,t,n,s,r,o){const a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap;let h;const l=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,P){return p?new OffscreenCanvas(D,P):Rr("canvas")}function v(D,P,W,te){let oe=1;if((D.width>te||D.height>te)&&(oe=te/Math.max(D.width,D.height)),oe<1||P===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){const fe=P?Cr:Math.floor,_e=fe(oe*D.width),H=fe(oe*D.height);h===void 0&&(h=x(_e,H));const ee=W?x(_e,H):h;return ee.width=_e,ee.height=H,ee.getContext("2d").drawImage(D,0,0,_e,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+_e+"x"+H+")."),ee}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return na(D.width)&&na(D.height)}function d(D){return a?!1:D.wrapS!==gn||D.wrapT!==gn||D.minFilter!==kt&&D.minFilter!==sn}function _(D,P){return D.generateMipmaps&&P&&D.minFilter!==kt&&D.minFilter!==sn}function g(D){i.generateMipmap(D)}function y(D,P,W,te,oe=!1){if(a===!1)return P;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let fe=P;if(P===i.RED&&(W===i.FLOAT&&(fe=i.R32F),W===i.HALF_FLOAT&&(fe=i.R16F),W===i.UNSIGNED_BYTE&&(fe=i.R8)),P===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(fe=i.R8UI),W===i.UNSIGNED_SHORT&&(fe=i.R16UI),W===i.UNSIGNED_INT&&(fe=i.R32UI),W===i.BYTE&&(fe=i.R8I),W===i.SHORT&&(fe=i.R16I),W===i.INT&&(fe=i.R32I)),P===i.RG&&(W===i.FLOAT&&(fe=i.RG32F),W===i.HALF_FLOAT&&(fe=i.RG16F),W===i.UNSIGNED_BYTE&&(fe=i.RG8)),P===i.RGBA){const _e=oe?Er:tt.getTransfer(te);W===i.FLOAT&&(fe=i.RGBA32F),W===i.HALF_FLOAT&&(fe=i.RGBA16F),W===i.UNSIGNED_BYTE&&(fe=_e===at?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(D,P,W){return _(D,W)===!0||D.isFramebufferTexture&&D.minFilter!==kt&&D.minFilter!==sn?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function M(D){return D===kt||D===Za||D===Qr?i.NEAREST:i.LINEAR}function S(D){const P=D.target;P.removeEventListener("dispose",S),b(P),P.isVideoTexture&&f.delete(P)}function w(D){const P=D.target;P.removeEventListener("dispose",w),A(P)}function b(D){const P=n.get(D);if(P.__webglInit===void 0)return;const W=D.source,te=l.get(W);if(te){const oe=te[P.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(D),Object.keys(te).length===0&&l.delete(W)}n.remove(D)}function T(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const W=D.source,te=l.get(W);delete te[P.__cacheKey],o.memory.textures--}function A(D){const P=D.texture,W=n.get(D),te=n.get(P);if(te.__webglTexture!==void 0&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(W.__webglFramebuffer[oe]))for(let fe=0;fe<W.__webglFramebuffer[oe].length;fe++)i.deleteFramebuffer(W.__webglFramebuffer[oe][fe]);else i.deleteFramebuffer(W.__webglFramebuffer[oe]);W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer[oe])}else{if(Array.isArray(W.__webglFramebuffer))for(let oe=0;oe<W.__webglFramebuffer.length;oe++)i.deleteFramebuffer(W.__webglFramebuffer[oe]);else i.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&i.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let oe=0;oe<W.__webglColorRenderbuffer.length;oe++)W.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(W.__webglColorRenderbuffer[oe]);W.__webglDepthRenderbuffer&&i.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let oe=0,fe=P.length;oe<fe;oe++){const _e=n.get(P[oe]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(P[oe])}n.remove(P),n.remove(D)}let C=0;function L(){C=0}function R(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function I(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function U(D,P){const W=n.get(D);if(D.isVideoTexture&&Se(D),D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){const te=D.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(W,D,P);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+P)}function V(D,P){const W=n.get(D);if(D.version>0&&W.__version!==D.version){re(W,D,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+P)}function j(D,P){const W=n.get(D);if(D.version>0&&W.__version!==D.version){re(W,D,P);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+P)}function O(D,P){const W=n.get(D);if(D.version>0&&W.__version!==D.version){le(W,D,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+P)}const G={[Qo]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},F={[kt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},$={[_h]:i.NEVER,[Eh]:i.ALWAYS,[xh]:i.LESS,[hf]:i.LEQUAL,[yh]:i.EQUAL,[bh]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function q(D,P,W){if(W?(i.texParameteri(D,i.TEXTURE_WRAP_S,G[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,G[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,G[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,F[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,F[P.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(P.wrapS!==gn||P.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M(P.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M(P.minFilter)),P.minFilter!==kt&&P.minFilter!==sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const te=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===kt||P.minFilter!==Qr&&P.minFilter!==Is||P.type===Hn&&e.has("OES_texture_float_linear")===!1||a===!1&&P.type===Ds&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(i.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function J(D,P){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",S));const te=P.source;let oe=l.get(te);oe===void 0&&(oe={},l.set(te,oe));const fe=I(P);if(fe!==D.__cacheKey){oe[fe]===void 0&&(oe[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[fe].usedTimes++;const _e=oe[D.__cacheKey];_e!==void 0&&(oe[D.__cacheKey].usedTimes--,_e.usedTimes===0&&T(P)),D.__cacheKey=fe,D.__webglTexture=oe[fe].texture}return W}function re(D,P,W){let te=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(te=i.TEXTURE_3D);const oe=J(D,P),fe=P.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+W);const _e=n.get(fe);if(fe.version!==_e.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);const H=tt.getPrimaries(tt.workingColorSpace),ee=P.colorSpace===an?null:tt.getPrimaries(P.colorSpace),pe=P.colorSpace===an||H===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const he=d(P)&&m(P.image)===!1;let ne=v(P.image,he,!1,s.maxTextureSize);ne=we(P,ne);const Pe=m(ne)||a,ve=r.convert(P.format,P.colorSpace);let Ae=r.convert(P.type),be=y(P.internalFormat,ve,Ae,P.colorSpace,P.isVideoTexture);q(te,P,Pe);let me;const Te=P.mipmaps,Ie=a&&P.isVideoTexture!==!0&&be!==lf,Oe=_e.__version===void 0||oe===!0,De=E(P,ne,Pe);if(P.isDepthTexture)be=i.DEPTH_COMPONENT,a?P.type===Hn?be=i.DEPTH_COMPONENT32F:P.type===Gn?be=i.DEPTH_COMPONENT24:P.type===gi?be=i.DEPTH24_STENCIL8:be=i.DEPTH_COMPONENT16:P.type===Hn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===vi&&be===i.DEPTH_COMPONENT&&P.type!==va&&P.type!==Gn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=Gn,Ae=r.convert(P.type)),P.format===fs&&be===i.DEPTH_COMPONENT&&(be=i.DEPTH_STENCIL,P.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=gi,Ae=r.convert(P.type))),Oe&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,be,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,be,ne.width,ne.height,0,ve,Ae,null));else if(P.isDataTexture)if(Te.length>0&&Pe){Ie&&Oe&&t.texStorage2D(i.TEXTURE_2D,De,be,Te[0].width,Te[0].height);for(let ge=0,B=Te.length;ge<B;ge++)me=Te[ge],Ie?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,me.width,me.height,ve,Ae,me.data):t.texImage2D(i.TEXTURE_2D,ge,be,me.width,me.height,0,ve,Ae,me.data);P.generateMipmaps=!1}else Ie?(Oe&&t.texStorage2D(i.TEXTURE_2D,De,be,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Ae,ne.data)):t.texImage2D(i.TEXTURE_2D,0,be,ne.width,ne.height,0,ve,Ae,ne.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ie&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,be,Te[0].width,Te[0].height,ne.depth);for(let ge=0,B=Te.length;ge<B;ge++)me=Te[ge],P.format!==vn?ve!==null?Ie?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,me.width,me.height,ne.depth,ve,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,be,me.width,me.height,ne.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,me.width,me.height,ne.depth,ve,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,be,me.width,me.height,ne.depth,0,ve,Ae,me.data)}else{Ie&&Oe&&t.texStorage2D(i.TEXTURE_2D,De,be,Te[0].width,Te[0].height);for(let ge=0,B=Te.length;ge<B;ge++)me=Te[ge],P.format!==vn?ve!==null?Ie?t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,be,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,me.width,me.height,ve,Ae,me.data):t.texImage2D(i.TEXTURE_2D,ge,be,me.width,me.height,0,ve,Ae,me.data)}else if(P.isDataArrayTexture)Ie?(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,be,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ae,ne.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,ve,Ae,ne.data);else if(P.isData3DTexture)Ie?(Oe&&t.texStorage3D(i.TEXTURE_3D,De,be,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ae,ne.data)):t.texImage3D(i.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,ve,Ae,ne.data);else if(P.isFramebufferTexture){if(Oe)if(Ie)t.texStorage2D(i.TEXTURE_2D,De,be,ne.width,ne.height);else{let ge=ne.width,B=ne.height;for(let xe=0;xe<De;xe++)t.texImage2D(i.TEXTURE_2D,xe,be,ge,B,0,ve,Ae,null),ge>>=1,B>>=1}}else if(Te.length>0&&Pe){Ie&&Oe&&t.texStorage2D(i.TEXTURE_2D,De,be,Te[0].width,Te[0].height);for(let ge=0,B=Te.length;ge<B;ge++)me=Te[ge],Ie?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ve,Ae,me):t.texImage2D(i.TEXTURE_2D,ge,be,ve,Ae,me);P.generateMipmaps=!1}else Ie?(Oe&&t.texStorage2D(i.TEXTURE_2D,De,be,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ae,ne)):t.texImage2D(i.TEXTURE_2D,0,be,ve,Ae,ne);_(P,Pe)&&g(te),_e.__version=fe.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function le(D,P,W){if(P.image.length!==6)return;const te=J(D,P),oe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);const fe=n.get(oe);if(oe.version!==fe.__version||te===!0){t.activeTexture(i.TEXTURE0+W);const _e=tt.getPrimaries(tt.workingColorSpace),H=P.colorSpace===an?null:tt.getPrimaries(P.colorSpace),ee=P.colorSpace===an||_e===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=P.isCompressedTexture||P.image[0].isCompressedTexture,he=P.image[0]&&P.image[0].isDataTexture,ne=[];for(let ge=0;ge<6;ge++)!pe&&!he?ne[ge]=v(P.image[ge],!1,!0,s.maxCubemapSize):ne[ge]=he?P.image[ge].image:P.image[ge],ne[ge]=we(P,ne[ge]);const Pe=ne[0],ve=m(Pe)||a,Ae=r.convert(P.format,P.colorSpace),be=r.convert(P.type),me=y(P.internalFormat,Ae,be,P.colorSpace),Te=a&&P.isVideoTexture!==!0,Ie=fe.__version===void 0||te===!0;let Oe=E(P,Pe,ve);q(i.TEXTURE_CUBE_MAP,P,ve);let De;if(pe){Te&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,me,Pe.width,Pe.height);for(let ge=0;ge<6;ge++){De=ne[ge].mipmaps;for(let B=0;B<De.length;B++){const xe=De[B];P.format!==vn?Ae!==null?Te?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B,0,0,xe.width,xe.height,Ae,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B,me,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B,0,0,xe.width,xe.height,Ae,be,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B,me,xe.width,xe.height,0,Ae,be,xe.data)}}}else{De=P.mipmaps,Te&&Ie&&(De.length>0&&Oe++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,me,ne[0].width,ne[0].height));for(let ge=0;ge<6;ge++)if(he){Te?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne[ge].width,ne[ge].height,Ae,be,ne[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,ne[ge].width,ne[ge].height,0,Ae,be,ne[ge].data);for(let B=0;B<De.length;B++){const Me=De[B].image[ge].image;Te?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B+1,0,0,Me.width,Me.height,Ae,be,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B+1,me,Me.width,Me.height,0,Ae,be,Me.data)}}else{Te?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ae,be,ne[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,Ae,be,ne[ge]);for(let B=0;B<De.length;B++){const xe=De[B];Te?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B+1,0,0,Ae,be,xe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,B+1,me,Ae,be,xe.image[ge])}}}_(P,ve)&&g(i.TEXTURE_CUBE_MAP),fe.__version=oe.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function z(D,P,W,te,oe,fe){const _e=r.convert(W.format,W.colorSpace),H=r.convert(W.type),ee=y(W.internalFormat,_e,H,W.colorSpace);if(!n.get(P).__hasExternalTextures){const he=Math.max(1,P.width>>fe),ne=Math.max(1,P.height>>fe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,fe,ee,he,ne,P.depth,0,_e,H,null):t.texImage2D(oe,fe,ee,he,ne,0,_e,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ue(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,oe,n.get(W).__webglTexture,0,ce(P)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,oe,n.get(W).__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(D,P,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer&&!P.stencilBuffer){let te=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||ue(P)){const oe=P.depthTexture;oe&&oe.isDepthTexture&&(oe.type===Hn?te=i.DEPTH_COMPONENT32F:oe.type===Gn&&(te=i.DEPTH_COMPONENT24));const fe=ce(P);ue(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,te,P.width,P.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,te,P.width,P.height)}else i.renderbufferStorage(i.RENDERBUFFER,te,P.width,P.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(P.depthBuffer&&P.stencilBuffer){const te=ce(P);W&&ue(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,P.width,P.height):ue(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{const te=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let oe=0;oe<te.length;oe++){const fe=te[oe],_e=r.convert(fe.format,fe.colorSpace),H=r.convert(fe.type),ee=y(fe.internalFormat,_e,H,fe.colorSpace),pe=ce(P);W&&ue(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ee,P.width,P.height):ue(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ee,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ee,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);const te=n.get(P.depthTexture).__webglTexture,oe=ce(P);if(P.depthTexture.format===vi)ue(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(P.depthTexture.format===fs)ue(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function de(D){const P=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Z(P.__webglFramebuffer,D)}else if(W){P.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[te]),P.__webglDepthbuffer[te]=i.createRenderbuffer(),K(P.__webglDepthbuffer[te],D,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=i.createRenderbuffer(),K(P.__webglDepthbuffer,D,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(D,P,W){const te=n.get(D);P!==void 0&&z(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&de(D)}function Y(D){const P=D.texture,W=n.get(D),te=n.get(P);D.addEventListener("dispose",w),D.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=P.version,o.memory.textures++);const oe=D.isWebGLCubeRenderTarget===!0,fe=D.isWebGLMultipleRenderTargets===!0,_e=m(D)||a;if(oe){W.__webglFramebuffer=[];for(let H=0;H<6;H++)if(a&&P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[H]=[];for(let ee=0;ee<P.mipmaps.length;ee++)W.__webglFramebuffer[H][ee]=i.createFramebuffer()}else W.__webglFramebuffer[H]=i.createFramebuffer()}else{if(a&&P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let H=0;H<P.mipmaps.length;H++)W.__webglFramebuffer[H]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(fe)if(s.drawBuffers){const H=D.texture;for(let ee=0,pe=H.length;ee<pe;ee++){const he=n.get(H[ee]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&ue(D)===!1){const H=fe?P:[P];W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<H.length;ee++){const pe=H[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);const he=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),Pe=y(pe.internalFormat,he,ne,pe.colorSpace,D.isXRRenderTarget===!0),ve=ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),K(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),q(i.TEXTURE_CUBE_MAP,P,_e);for(let H=0;H<6;H++)if(a&&P.mipmaps&&P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)z(W.__webglFramebuffer[H][ee],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ee);else z(W.__webglFramebuffer[H],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);_(P,_e)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){const H=D.texture;for(let ee=0,pe=H.length;ee<pe;ee++){const he=H[ee],ne=n.get(he);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),q(i.TEXTURE_2D,he,_e),z(W.__webglFramebuffer,D,he,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),_(he,_e)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?H=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(H,te.__webglTexture),q(H,P,_e),a&&P.mipmaps&&P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)z(W.__webglFramebuffer[ee],D,P,i.COLOR_ATTACHMENT0,H,ee);else z(W.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,H,0);_(P,_e)&&g(H),t.unbindTexture()}D.depthBuffer&&de(D)}function Be(D){const P=m(D)||a,W=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let te=0,oe=W.length;te<oe;te++){const fe=W[te];if(_(fe,P)){const _e=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,H=n.get(fe).__webglTexture;t.bindTexture(_e,H),g(_e),t.unbindTexture()}}}function Ce(D){if(a&&D.samples>0&&ue(D)===!1){const P=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],W=D.width,te=D.height;let oe=i.COLOR_BUFFER_BIT;const fe=[],_e=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(D),ee=D.isWebGLMultipleRenderTargets===!0;if(ee)for(let pe=0;pe<P.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let pe=0;pe<P.length;pe++){fe.push(i.COLOR_ATTACHMENT0+pe),D.depthBuffer&&fe.push(_e);const he=H.__ignoreDepthValues!==void 0?H.__ignoreDepthValues:!1;if(he===!1&&(D.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ee&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[pe]),he===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[_e]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_e])),ee){const ne=n.get(P[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,oe,i.NEAREST),u&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<P.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);const he=n.get(P[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}}function ce(D){return Math.min(s.maxSamples,D.samples)}function ue(D){const P=n.get(D);return a&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Se(D){const P=o.render.frame;f.get(D)!==P&&(f.set(D,P),D.update())}function we(D,P){const W=D.colorSpace,te=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===ta||W!==Nn&&W!==an&&(tt.getTransfer(W)===at?a===!1?e.has("EXT_sRGB")===!0&&te===vn?(D.format=ta,D.minFilter=sn,D.generateMipmaps=!1):P=pf.sRGBToLinear(P):(te!==vn||oe!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=O,this.rebindTextures=ye,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ue}function B0(i,e,t){const n=t.isWebGL2;function s(r,o=an){let a;const c=tt.getTransfer(o);if(r===$n)return i.UNSIGNED_BYTE;if(r===sf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===rf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ah)return i.BYTE;if(r===ch)return i.SHORT;if(r===va)return i.UNSIGNED_SHORT;if(r===nf)return i.INT;if(r===Gn)return i.UNSIGNED_INT;if(r===Hn)return i.FLOAT;if(r===Ds)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===lh)return i.ALPHA;if(r===vn)return i.RGBA;if(r===fh)return i.LUMINANCE;if(r===uh)return i.LUMINANCE_ALPHA;if(r===vi)return i.DEPTH_COMPONENT;if(r===fs)return i.DEPTH_STENCIL;if(r===ta)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===hh)return i.RED;if(r===of)return i.RED_INTEGER;if(r===dh)return i.RG;if(r===af)return i.RG_INTEGER;if(r===cf)return i.RGBA_INTEGER;if(r===eo||r===to||r===no||r===io)if(c===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===eo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===to)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===eo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===to)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===no)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===io)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ja||r===Qa||r===ec||r===tc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ja)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ec)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===tc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===nc||r===ic)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===nc)return c===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ic)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sc||r===rc||r===oc||r===ac||r===cc||r===lc||r===fc||r===uc||r===hc||r===dc||r===pc||r===mc||r===gc||r===vc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===sc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ac)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===uc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vc)return c===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===so||r===_c||r===xc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===so)return c===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_c)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ph||r===yc||r===Mc||r===Sc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===so)return a.COMPRESSED_RED_RGTC1_EXT;if(r===yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class k0 extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hi extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z0={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(u,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],l=f.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&l>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&l<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class V0 extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,u=null,f=null,h=null,l=null,p=null,x=null;const v=t.getContextAttributes();let m=null,d=null;const _=[],g=[],y=new Ve;let E=null;const M=new rn;M.layers.enable(1),M.viewport=new Rt;const S=new rn;S.layers.enable(2),S.viewport=new Rt;const w=[M,S],b=new k0;b.layers.enable(1),b.layers.enable(2);let T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=_[q];return J===void 0&&(J=new Co,_[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=_[q];return J===void 0&&(J=new Co,_[q]=J),J.getGripSpace()},this.getHand=function(q){let J=_[q];return J===void 0&&(J=new Co,_[q]=J),J.getHandSpace()};function C(q){const J=g.indexOf(q.inputSource);if(J===-1)return;const re=_[J];re!==void 0&&(re.update(q.inputSource,q.frame,u||o),re.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let q=0;q<_.length;q++){const J=g[q];J!==null&&(g[q]=null,_[q].disconnect(J))}T=null,A=null,e.setRenderTarget(m),p=null,l=null,h=null,s=null,d=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Mi(p.framebufferWidth,p.framebufferHeight,{format:vn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let J=null,re=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?fs:vi,re=v.stencil?gi:Gn);const z={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=new XRWebGLBinding(s,t),l=h.createProjectionLayer(z),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),d=new Mi(l.textureWidth,l.textureHeight,{format:vn,type:$n,depthTexture:new Tf(l.textureWidth,l.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});const K=e.properties.get(d);K.__ignoreDepthValues=l.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(q){for(let J=0;J<q.removed.length;J++){const re=q.removed[J],le=g.indexOf(re);le>=0&&(g[le]=null,_[le].disconnect(re))}for(let J=0;J<q.added.length;J++){const re=q.added[J];let le=g.indexOf(re);if(le===-1){for(let K=0;K<_.length;K++)if(K>=g.length){g.push(re),le=K;break}else if(g[K]===null){g[K]=re,le=K;break}if(le===-1)break}const z=_[le];z&&z.connect(re)}}const I=new X,U=new X;function V(q,J,re){I.setFromMatrixPosition(J.matrixWorld),U.setFromMatrixPosition(re.matrixWorld);const le=I.distanceTo(U),z=J.projectionMatrix.elements,K=re.projectionMatrix.elements,Z=z[14]/(z[10]-1),de=z[14]/(z[10]+1),ye=(z[9]+1)/z[5],Y=(z[9]-1)/z[5],Be=(z[8]-1)/z[0],Ce=(K[8]+1)/K[0],ce=Z*Be,ue=Z*Ce,Se=le/(-Be+Ce),we=Se*-Be;J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(we),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const D=Z+Se,P=de+Se,W=ce-we,te=ue+(le-we),oe=ye*de/P*D,fe=Y*de/P*D;q.projectionMatrix.makePerspective(W,te,oe,fe,D,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function j(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=S.near=M.near=q.near,b.far=S.far=M.far=q.far,(T!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,A=b.far);const J=q.parent,re=b.cameras;j(b,J);for(let le=0;le<re.length;le++)j(re[le],J);re.length===2?V(b,M,S):b.projectionMatrix.copy(M.projectionMatrix),O(q,b,J)};function O(q,J,re){re===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(re.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&p===null))return c},this.setFoveation=function(q){c=q,l!==null&&(l.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let G=null;function F(q,J){if(f=J.getViewerPose(u||o),x=J,f!==null){const re=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let le=!1;re.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let z=0;z<re.length;z++){const K=re[z];let Z=null;if(p!==null)Z=p.getViewport(K);else{const ye=h.getViewSubImage(l,K);Z=ye.viewport,z===0&&(e.setRenderTargetTextures(d,ye.colorTexture,l.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(d))}let de=w[z];de===void 0&&(de=new rn,de.layers.enable(z),de.viewport=new Rt,w[z]=de),de.matrix.fromArray(K.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(K.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Z.x,Z.y,Z.width,Z.height),z===0&&(b.matrix.copy(de.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(de)}}for(let re=0;re<_.length;re++){const le=g[re],z=_[re];le!==null&&z!==void 0&&z.update(le,J,u||o)}G&&G(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}const $=new bf;$.setAnimationLoop(F),this.setAnimationLoop=function(q){G=q},this.dispose=function(){}}}function G0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,yf(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,g,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),l(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,g):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ht&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ht&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const g=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*g,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=g*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function l(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H0(i,e,t,n){let s={},r={},o=[];const a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,g){const y=g.program;n.uniformBlockBinding(_,y)}function u(_,g){let y=s[_.id];y===void 0&&(x(_),y=f(_),s[_.id]=y,_.addEventListener("dispose",m));const E=g.program;n.updateUBOMapping(_,E);const M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function f(_){const g=h();_.__bindingPointIndex=g;const y=i.createBuffer(),E=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(_){const g=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,S=y.length;M<S;M++){const w=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,T=w.length;b<T;b++){const A=w[b];if(p(A,M,b,E)===!0){const C=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let R=0;for(let I=0;I<L.length;I++){const U=L[I],V=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+R,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,g,y,E){const M=_.value,S=g+"_"+y;if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:E[S]=M.clone(),!0;{const w=E[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[S]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function x(_){const g=_.uniforms;let y=0;const E=16;for(let S=0,w=g.length;S<w;S++){const b=Array.isArray(g[S])?g[S]:[g[S]];for(let T=0,A=b.length;T<A;T++){const C=b[T],L=Array.isArray(C.value)?C.value:[C.value];for(let R=0,I=L.length;R<I;R++){const U=L[R],V=v(U),j=y%E;j!==0&&E-j<V.boundary&&(y+=E-j),C.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=V.storage}}}const M=y%E;return M>0&&(y+=E-M),_.__size=y,_.__cache={},this}function v(_){const g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),g}function m(_){const g=_.target;g.removeEventListener("dispose",m);const y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:u,dispose:d}}class Lf{constructor(e={}){const{canvas:t=kh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let l;n!==null?l=n.getContextAttributes().alpha:l=o;const p=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;const g=this;let y=!1,E=0,M=0,S=null,w=-1,b=null;const T=new Rt,A=new Rt;let C=null;const L=new Ue(0);let R=0,I=t.width,U=t.height,V=1,j=null,O=null;const G=new Rt(0,0,I,U),F=new Rt(0,0,I,U);let $=!1;const q=new Ma;let J=!1,re=!1,le=null;const z=new ft,K=new Ve,Z=new X,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ye(){return S===null?V:1}let Y=n;function Be(N,Q){for(let se=0;se<N.length;se++){const ae=N[se],ie=t.getContext(ae,Q);if(ie!==null)return ie}return null}try{const N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ga}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Y===null){const Q=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&Q.shift(),Y=Be(Q,N),Y===null)throw Be(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ce,ce,ue,Se,we,D,P,W,te,oe,fe,_e,H,ee,pe,he,ne,Pe,ve,Ae,be,me,Te,Ie;function Oe(){Ce=new Qm(Y),ce=new jm(Y,Ce,e),Ce.init(ce),me=new B0(Y,Ce,ce),ue=new F0(Y,Ce,ce),Se=new ng(Y),we=new S0,D=new O0(Y,Ce,ue,we,ce,me,Se),P=new Ym(g),W=new Jm(g),te=new fd(Y,ce),Te=new Xm(Y,Ce,te,ce),oe=new eg(Y,te,Se,Te),fe=new og(Y,oe,te,Se),ve=new rg(Y,ce,D),he=new $m(we),_e=new M0(g,P,W,Ce,ce,Te,he),H=new G0(g,we),ee=new E0,pe=new P0(Ce,ce),Pe=new Wm(g,P,W,ue,fe,l,c),ne=new U0(g,fe,ce),Ie=new H0(Y,Se,ce,ue),Ae=new qm(Y,Ce,Se,ce),be=new tg(Y,Ce,Se,ce),Se.programs=_e.programs,g.capabilities=ce,g.extensions=Ce,g.properties=we,g.renderLists=ee,g.shadowMap=ne,g.state=ue,g.info=Se}Oe();const De=new V0(g,Y);this.xr=De,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const N=Ce.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Ce.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(I,U,!1))},this.getSize=function(N){return N.set(I,U)},this.setSize=function(N,Q,se=!0){if(De.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=N,U=Q,t.width=Math.floor(N*V),t.height=Math.floor(Q*V),se===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(I*V,U*V).floor()},this.setDrawingBufferSize=function(N,Q,se){I=N,U=Q,V=se,t.width=Math.floor(N*se),t.height=Math.floor(Q*se),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(T)},this.getViewport=function(N){return N.copy(G)},this.setViewport=function(N,Q,se,ae){N.isVector4?G.set(N.x,N.y,N.z,N.w):G.set(N,Q,se,ae),ue.viewport(T.copy(G).multiplyScalar(V).floor())},this.getScissor=function(N){return N.copy(F)},this.setScissor=function(N,Q,se,ae){N.isVector4?F.set(N.x,N.y,N.z,N.w):F.set(N,Q,se,ae),ue.scissor(A.copy(F).multiplyScalar(V).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(N){ue.setScissorTest($=N)},this.setOpaqueSort=function(N){j=N},this.setTransparentSort=function(N){O=N},this.getClearColor=function(N){return N.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(N=!0,Q=!0,se=!0){let ae=0;if(N){let ie=!1;if(S!==null){const Re=S.texture.format;ie=Re===cf||Re===af||Re===of}if(ie){const Re=S.texture.type,Fe=Re===$n||Re===Gn||Re===va||Re===gi||Re===sf||Re===rf,ze=Pe.getClearColor(),Ge=Pe.getClearAlpha(),qe=ze.r,He=ze.g,We=ze.b;Fe?(p[0]=qe,p[1]=He,p[2]=We,p[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,p)):(x[0]=qe,x[1]=He,x[2]=We,x[3]=Ge,Y.clearBufferiv(Y.COLOR,0,x))}else ae|=Y.COLOR_BUFFER_BIT}Q&&(ae|=Y.DEPTH_BUFFER_BIT),se&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ee.dispose(),pe.dispose(),we.dispose(),P.dispose(),W.dispose(),fe.dispose(),Te.dispose(),Ie.dispose(),_e.dispose(),De.dispose(),De.removeEventListener("sessionstart",it),De.removeEventListener("sessionend",et),le&&(le.dispose(),le=null),Tt.stop()};function ge(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const N=Se.autoReset,Q=ne.enabled,se=ne.autoUpdate,ae=ne.needsUpdate,ie=ne.type;Oe(),Se.autoReset=N,ne.enabled=Q,ne.autoUpdate=se,ne.needsUpdate=ae,ne.type=ie}function xe(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Me(N){const Q=N.target;Q.removeEventListener("dispose",Me),Le(Q)}function Le(N){Ne(N),we.remove(N)}function Ne(N){const Q=we.get(N).programs;Q!==void 0&&(Q.forEach(function(se){_e.releaseProgram(se)}),N.isShaderMaterial&&_e.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,se,ae,ie,Re){Q===null&&(Q=de);const Fe=ie.isMesh&&ie.matrixWorld.determinant()<0,ze=Su(N,Q,se,ae,ie);ue.setMaterial(ae,Fe);let Ge=se.index,qe=1;if(ae.wireframe===!0){if(Ge=oe.getWireframeAttribute(se),Ge===void 0)return;qe=2}const He=se.drawRange,We=se.attributes.position;let gt=He.start*qe,qt=(He.start+He.count)*qe;Re!==null&&(gt=Math.max(gt,Re.start*qe),qt=Math.min(qt,(Re.start+Re.count)*qe)),Ge!==null?(gt=Math.max(gt,0),qt=Math.min(qt,Ge.count)):We!=null&&(gt=Math.max(gt,0),qt=Math.min(qt,We.count));const wt=qt-gt;if(wt<0||wt===1/0)return;Te.setup(ie,ae,ze,se,Ge);let wn,ut=Ae;if(Ge!==null&&(wn=te.get(Ge),ut=be,ut.setIndex(wn)),ie.isMesh)ae.wireframe===!0?(ue.setLineWidth(ae.wireframeLinewidth*ye()),ut.setMode(Y.LINES)):ut.setMode(Y.TRIANGLES);else if(ie.isLine){let je=ae.linewidth;je===void 0&&(je=1),ue.setLineWidth(je*ye()),ie.isLineSegments?ut.setMode(Y.LINES):ie.isLineLoop?ut.setMode(Y.LINE_LOOP):ut.setMode(Y.LINE_STRIP)}else ie.isPoints?ut.setMode(Y.POINTS):ie.isSprite&&ut.setMode(Y.TRIANGLES);if(ie.isBatchedMesh)ut.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)ut.renderInstances(gt,wt,ie.count);else if(se.isInstancedBufferGeometry){const je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,$r=Math.min(se.instanceCount,je);ut.renderInstances(gt,wt,$r)}else ut.render(gt,wt)};function Ye(N,Q,se){N.transparent===!0&&N.side===Gt&&N.forceSinglePass===!1?(N.side=Ht,N.needsUpdate=!0,qs(N,Q,se),N.side=Kn,N.needsUpdate=!0,qs(N,Q,se),N.side=Gt):qs(N,Q,se)}this.compile=function(N,Q,se=null){se===null&&(se=N),m=pe.get(se),m.init(),_.push(m),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),N!==se&&N.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),m.setupLights(g._useLegacyLights);const ae=new Set;return N.traverse(function(ie){const Re=ie.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){const ze=Re[Fe];Ye(ze,se,ie),ae.add(ze)}else Ye(Re,se,ie),ae.add(Re)}),_.pop(),m=null,ae},this.compileAsync=function(N,Q,se=null){const ae=this.compile(N,Q,se);return new Promise(ie=>{function Re(){if(ae.forEach(function(Fe){we.get(Fe).currentProgram.isReady()&&ae.delete(Fe)}),ae.size===0){ie(N);return}setTimeout(Re,10)}Ce.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ze=null;function nt(N){Ze&&Ze(N)}function it(){Tt.stop()}function et(){Tt.start()}const Tt=new bf;Tt.setAnimationLoop(nt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(N){Ze=N,De.setAnimationLoop(N),N===null?Tt.stop():Tt.start()},De.addEventListener("sessionstart",it),De.addEventListener("sessionend",et),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(Q),Q=De.getCamera()),N.isScene===!0&&N.onBeforeRender(g,N,Q,S),m=pe.get(N,_.length),m.init(),_.push(m),z.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q.setFromProjectionMatrix(z),re=this.localClippingEnabled,J=he.init(this.clippingPlanes,re),v=ee.get(N,d.length),v.init(),d.push(v),Vt(N,Q,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(j,O),this.info.render.frame++,J===!0&&he.beginShadows();const se=m.state.shadowsArray;if(ne.render(se,N,Q),J===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pe.render(v,N),m.setupLights(g._useLegacyLights),Q.isArrayCamera){const ae=Q.cameras;for(let ie=0,Re=ae.length;ie<Re;ie++){const Fe=ae[ie];Li(v,N,Fe,Fe.viewport)}}else Li(v,N,Q);S!==null&&(D.updateMultisampleRenderTarget(S),D.updateRenderTargetMipmap(S)),N.isScene===!0&&N.onAfterRender(g,N,Q),Te.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Vt(N,Q,se,ae){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||q.intersectsSprite(N)){ae&&Z.setFromMatrixPosition(N.matrixWorld).applyMatrix4(z);const Fe=fe.update(N),ze=N.material;ze.visible&&v.push(N,Fe,ze,se,Z.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||q.intersectsObject(N))){const Fe=fe.update(N),ze=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Z.copy(N.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Z.copy(Fe.boundingSphere.center)),Z.applyMatrix4(N.matrixWorld).applyMatrix4(z)),Array.isArray(ze)){const Ge=Fe.groups;for(let qe=0,He=Ge.length;qe<He;qe++){const We=Ge[qe],gt=ze[We.materialIndex];gt&&gt.visible&&v.push(N,Fe,gt,se,Z.z,We)}}else ze.visible&&v.push(N,Fe,ze,se,Z.z,null)}}const Re=N.children;for(let Fe=0,ze=Re.length;Fe<ze;Fe++)Vt(Re[Fe],Q,se,ae)}function Li(N,Q,se,ae){const ie=N.opaque,Re=N.transmissive,Fe=N.transparent;m.setupLightsView(se),J===!0&&he.setGlobalState(g.clippingPlanes,se),Re.length>0&&Ws(ie,Re,Q,se),ae&&ue.viewport(T.copy(ae)),ie.length>0&&Xs(ie,Q,se),Re.length>0&&Xs(Re,Q,se),Fe.length>0&&Xs(Fe,Q,se),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ws(N,Q,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;const Re=ce.isWebGL2;le===null&&(le=new Mi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")?Ds:$n,minFilter:Is,samples:Re?4:0})),g.getDrawingBufferSize(K),Re?le.setSize(K.x,K.y):le.setSize(Cr(K.x),Cr(K.y));const Fe=g.getRenderTarget();g.setRenderTarget(le),g.getClearColor(L),R=g.getClearAlpha(),R<1&&g.setClearColor(16777215,.5),g.clear();const ze=g.toneMapping;g.toneMapping=jn,Xs(N,se,ae),D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le);let Ge=!1;for(let qe=0,He=Q.length;qe<He;qe++){const We=Q[qe],gt=We.object,qt=We.geometry,wt=We.material,wn=We.group;if(wt.side===Gt&&gt.layers.test(ae.layers)){const ut=wt.side;wt.side=Ht,wt.needsUpdate=!0,Va(gt,se,ae,qt,wt,wn),wt.side=ut,wt.needsUpdate=!0,Ge=!0}}Ge===!0&&(D.updateMultisampleRenderTarget(le),D.updateRenderTargetMipmap(le)),g.setRenderTarget(Fe),g.setClearColor(L,R),g.toneMapping=ze}function Xs(N,Q,se){const ae=Q.isScene===!0?Q.overrideMaterial:null;for(let ie=0,Re=N.length;ie<Re;ie++){const Fe=N[ie],ze=Fe.object,Ge=Fe.geometry,qe=ae===null?Fe.material:ae,He=Fe.group;ze.layers.test(se.layers)&&Va(ze,Q,se,Ge,qe,He)}}function Va(N,Q,se,ae,ie,Re){N.onBeforeRender(g,Q,se,ae,ie,Re),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ie.onBeforeRender(g,Q,se,ae,N,Re),ie.transparent===!0&&ie.side===Gt&&ie.forceSinglePass===!1?(ie.side=Ht,ie.needsUpdate=!0,g.renderBufferDirect(se,Q,ae,ie,N,Re),ie.side=Kn,ie.needsUpdate=!0,g.renderBufferDirect(se,Q,ae,ie,N,Re),ie.side=Gt):g.renderBufferDirect(se,Q,ae,ie,N,Re),N.onAfterRender(g,Q,se,ae,ie,Re)}function qs(N,Q,se){Q.isScene!==!0&&(Q=de);const ae=we.get(N),ie=m.state.lights,Re=m.state.shadowsArray,Fe=ie.state.version,ze=_e.getParameters(N,ie.state,Re,Q,se),Ge=_e.getProgramCacheKey(ze);let qe=ae.programs;ae.environment=N.isMeshStandardMaterial?Q.environment:null,ae.fog=Q.fog,ae.envMap=(N.isMeshStandardMaterial?W:P).get(N.envMap||ae.environment),qe===void 0&&(N.addEventListener("dispose",Me),qe=new Map,ae.programs=qe);let He=qe.get(Ge);if(He!==void 0){if(ae.currentProgram===He&&ae.lightsStateVersion===Fe)return Ha(N,ze),He}else ze.uniforms=_e.getUniforms(N),N.onBuild(se,ze,g),N.onBeforeCompile(ze,g),He=_e.acquireProgram(ze,Ge),qe.set(Ge,He),ae.uniforms=ze.uniforms;const We=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(We.clippingPlanes=he.uniform),Ha(N,ze),ae.needsLights=Eu(N),ae.lightsStateVersion=Fe,ae.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.directionalShadowMap.value=ie.state.directionalShadowMap,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotShadowMap.value=ie.state.spotShadowMap,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMap.value=ie.state.pointShadowMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.currentProgram=He,ae.uniformsList=null,He}function Ga(N){if(N.uniformsList===null){const Q=N.currentProgram.getUniforms();N.uniformsList=Mr.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function Ha(N,Q){const se=we.get(N);se.outputColorSpace=Q.outputColorSpace,se.batching=Q.batching,se.instancing=Q.instancing,se.instancingColor=Q.instancingColor,se.skinning=Q.skinning,se.morphTargets=Q.morphTargets,se.morphNormals=Q.morphNormals,se.morphColors=Q.morphColors,se.morphTargetsCount=Q.morphTargetsCount,se.numClippingPlanes=Q.numClippingPlanes,se.numIntersection=Q.numClipIntersection,se.vertexAlphas=Q.vertexAlphas,se.vertexTangents=Q.vertexTangents,se.toneMapping=Q.toneMapping}function Su(N,Q,se,ae,ie){Q.isScene!==!0&&(Q=de),D.resetTextureUnits();const Re=Q.fog,Fe=ae.isMeshStandardMaterial?Q.environment:null,ze=S===null?g.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Nn,Ge=(ae.isMeshStandardMaterial?W:P).get(ae.envMap||Fe),qe=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,He=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),We=!!se.morphAttributes.position,gt=!!se.morphAttributes.normal,qt=!!se.morphAttributes.color;let wt=jn;ae.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(wt=g.toneMapping);const wn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ut=wn!==void 0?wn.length:0,je=we.get(ae),$r=m.state.lights;if(J===!0&&(re===!0||N!==b)){const Jt=N===b&&ae.id===w;he.setState(ae,N,Jt)}let dt=!1;ae.version===je.__version?(je.needsLights&&je.lightsStateVersion!==$r.state.version||je.outputColorSpace!==ze||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||je.envMap!==Ge||ae.fog===!0&&je.fog!==Re||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==qe||je.vertexTangents!==He||je.morphTargets!==We||je.morphNormals!==gt||je.morphColors!==qt||je.toneMapping!==wt||ce.isWebGL2===!0&&je.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,je.__version=ae.version);let ti=je.currentProgram;dt===!0&&(ti=qs(ae,Q,ie));let Wa=!1,vs=!1,Yr=!1;const It=ti.getUniforms(),ni=je.uniforms;if(ue.useProgram(ti.program)&&(Wa=!0,vs=!0,Yr=!0),ae.id!==w&&(w=ae.id,vs=!0),Wa||b!==N){It.setValue(Y,"projectionMatrix",N.projectionMatrix),It.setValue(Y,"viewMatrix",N.matrixWorldInverse);const Jt=It.map.cameraPosition;Jt!==void 0&&Jt.setValue(Y,Z.setFromMatrixPosition(N.matrixWorld)),ce.logarithmicDepthBuffer&&It.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&It.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,vs=!0,Yr=!0)}if(ie.isSkinnedMesh){It.setOptional(Y,ie,"bindMatrix"),It.setOptional(Y,ie,"bindMatrixInverse");const Jt=ie.skeleton;Jt&&(ce.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),It.setValue(Y,"boneTexture",Jt.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ie.isBatchedMesh&&(It.setOptional(Y,ie,"batchingTexture"),It.setValue(Y,"batchingTexture",ie._matricesTexture,D));const Kr=se.morphAttributes;if((Kr.position!==void 0||Kr.normal!==void 0||Kr.color!==void 0&&ce.isWebGL2===!0)&&ve.update(ie,se,ti),(vs||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,It.setValue(Y,"receiveShadow",ie.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ni.envMap.value=Ge,ni.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),vs&&(It.setValue(Y,"toneMappingExposure",g.toneMappingExposure),je.needsLights&&bu(ni,Yr),Re&&ae.fog===!0&&H.refreshFogUniforms(ni,Re),H.refreshMaterialUniforms(ni,ae,V,U,le),Mr.upload(Y,Ga(je),ni,D)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Mr.upload(Y,Ga(je),ni,D),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&It.setValue(Y,"center",ie.center),It.setValue(Y,"modelViewMatrix",ie.modelViewMatrix),It.setValue(Y,"normalMatrix",ie.normalMatrix),It.setValue(Y,"modelMatrix",ie.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Jt=ae.uniformsGroups;for(let Zr=0,Tu=Jt.length;Zr<Tu;Zr++)if(ce.isWebGL2){const Xa=Jt[Zr];Ie.update(Xa,ti),Ie.bind(Xa,ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ti}function bu(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function Eu(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(N,Q,se){we.get(N.texture).__webglTexture=Q,we.get(N.depthTexture).__webglTexture=se;const ae=we.get(N);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,Q){const se=we.get(N);se.__webglFramebuffer=Q,se.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(N,Q=0,se=0){S=N,E=Q,M=se;let ae=!0,ie=null,Re=!1,Fe=!1;if(N){const Ge=we.get(N);Ge.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(Y.FRAMEBUFFER,null),ae=!1):Ge.__webglFramebuffer===void 0?D.setupRenderTarget(N):Ge.__hasExternalTextures&&D.rebindTextures(N,we.get(N.texture).__webglTexture,we.get(N.depthTexture).__webglTexture);const qe=N.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);const He=we.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(He[Q])?ie=He[Q][se]:ie=He[Q],Re=!0):ce.isWebGL2&&N.samples>0&&D.useMultisampledRTT(N)===!1?ie=we.get(N).__webglMultisampledFramebuffer:Array.isArray(He)?ie=He[se]:ie=He,T.copy(N.viewport),A.copy(N.scissor),C=N.scissorTest}else T.copy(G).multiplyScalar(V).floor(),A.copy(F).multiplyScalar(V).floor(),C=$;if(ue.bindFramebuffer(Y.FRAMEBUFFER,ie)&&ce.drawBuffers&&ae&&ue.drawBuffers(N,ie),ue.viewport(T),ue.scissor(A),ue.setScissorTest(C),Re){const Ge=we.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ge.__webglTexture,se)}else if(Fe){const Ge=we.get(N.texture),qe=Q||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.__webglTexture,se||0,qe)}w=-1},this.readRenderTargetPixels=function(N,Q,se,ae,ie,Re,Fe){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=we.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){ue.bindFramebuffer(Y.FRAMEBUFFER,ze);try{const Ge=N.texture,qe=Ge.format,He=Ge.type;if(qe!==vn&&me.convert(qe)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const We=He===Ds&&(Ce.has("EXT_color_buffer_half_float")||ce.isWebGL2&&Ce.has("EXT_color_buffer_float"));if(He!==$n&&me.convert(He)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===Hn&&(ce.isWebGL2||Ce.has("OES_texture_float")||Ce.has("WEBGL_color_buffer_float")))&&!We){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-ae&&se>=0&&se<=N.height-ie&&Y.readPixels(Q,se,ae,ie,me.convert(qe),me.convert(He),Re)}finally{const Ge=S!==null?we.get(S).__webglFramebuffer:null;ue.bindFramebuffer(Y.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(N,Q,se=0){const ae=Math.pow(2,-se),ie=Math.floor(Q.image.width*ae),Re=Math.floor(Q.image.height*ae);D.setTexture2D(Q,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,se,0,0,N.x,N.y,ie,Re),ue.unbindTexture()},this.copyTextureToTexture=function(N,Q,se,ae=0){const ie=Q.image.width,Re=Q.image.height,Fe=me.convert(se.format),ze=me.convert(se.type);D.setTexture2D(se,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,se.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,se.unpackAlignment),Q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ae,N.x,N.y,ie,Re,Fe,ze,Q.image.data):Q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ae,N.x,N.y,Q.mipmaps[0].width,Q.mipmaps[0].height,Fe,Q.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,ae,N.x,N.y,Fe,ze,Q.image),ae===0&&se.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,se,ae,ie=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Re=N.max.x-N.min.x+1,Fe=N.max.y-N.min.y+1,ze=N.max.z-N.min.z+1,Ge=me.convert(ae.format),qe=me.convert(ae.type);let He;if(ae.isData3DTexture)D.setTexture3D(ae,0),He=Y.TEXTURE_3D;else if(ae.isDataArrayTexture||ae.isCompressedArrayTexture)D.setTexture2DArray(ae,0),He=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,ae.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,ae.unpackAlignment);const We=Y.getParameter(Y.UNPACK_ROW_LENGTH),gt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),qt=Y.getParameter(Y.UNPACK_SKIP_PIXELS),wt=Y.getParameter(Y.UNPACK_SKIP_ROWS),wn=Y.getParameter(Y.UNPACK_SKIP_IMAGES),ut=se.isCompressedTexture?se.mipmaps[ie]:se.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ut.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ut.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,N.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,N.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,N.min.z),se.isDataTexture||se.isData3DTexture?Y.texSubImage3D(He,ie,Q.x,Q.y,Q.z,Re,Fe,ze,Ge,qe,ut.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(He,ie,Q.x,Q.y,Q.z,Re,Fe,ze,Ge,ut.data)):Y.texSubImage3D(He,ie,Q.x,Q.y,Q.z,Re,Fe,ze,Ge,qe,ut),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,We),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,gt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,qt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,wt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,wn),ie===0&&ae.generateMipmaps&&Y.generateMipmap(He),ue.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),ue.unbindTexture()},this.resetState=function(){E=0,M=0,S=null,ue.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===_a?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===Br?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?_i:ff}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===_i?Mt:Nn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class W0 extends Lf{}W0.prototype.isWebGL1Renderer=!0;class X0 extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class hl extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $i=new ft,dl=new ft,mr=[],pl=new wi,q0=new ft,Ss=new mt,bs=new Ai;class If extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),pl.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),bs.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),dl.multiplyMatrices(n,$i),Ss.matrixWorld=dl,Ss.raycast(e,mr);for(let o=0,a=mr.length;o<a;o++){const c=mr[o];c.instanceId=r,c.object=this,t.push(c)}mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hl(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Df extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ml=new X,gl=new X,vl=new ft,Ro=new kr,gr=new Ai;class j0 extends ht{constructor(e=new Pt,t=new Df){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ml.fromBufferAttribute(t,s-1),gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;vl.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=new X,f=new X,h=new X,l=new X,p=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){const d=Math.max(0,o.start),_=Math.min(x.count,o.start+o.count);for(let g=d,y=_-1;g<y;g+=p){const E=x.getX(g),M=x.getX(g+1);if(u.fromBufferAttribute(m,E),f.fromBufferAttribute(m,M),Ro.distanceSqToSegment(u,f,l,h)>c)continue;l.applyMatrix4(this.matrixWorld);const w=e.ray.origin.distanceTo(l);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let g=d,y=_-1;g<y;g+=p){if(u.fromBufferAttribute(m,g),f.fromBufferAttribute(m,g+1),Ro.distanceSqToSegment(u,f,l,h)>c)continue;l.applyMatrix4(this.matrixWorld);const M=e.ray.origin.distanceTo(l);M<e.near||M>e.far||t.push({distance:M,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const _l=new X,xl=new X;class $0 extends j0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_l.fromBufferAttribute(t,s),xl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_l.distanceTo(xl);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Y0 extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yl=new ft,sa=new kr,vr=new Ai,_r=new X;class K0 extends ht{constructor(e=new Pt,t=new Y0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;yl.copy(s).invert(),sa.copy(e.ray).applyMatrix4(yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=n.index,h=n.attributes.position;if(u!==null){const l=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=l,v=p;x<v;x++){const m=u.getX(x);_r.fromBufferAttribute(h,m),Ml(_r,m,c,s,e,t,this)}}else{const l=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=l,v=p;x<v;x++)_r.fromBufferAttribute(h,x),Ml(_r,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ml(i,e,t,n,s,r,o){const a=sa.distanceSqToPoint(i);if(a<t){const c=new X;sa.closestPointToPoint(i,c),c.applyMatrix4(n);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class ra extends Wt{constructor(e,t,n,s,r,o,a,c,u){super(e,t,n,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],l=[],p=[];let x=0;const v=[],m=n/2;let d=0;_(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(f),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(p,2));function _(){const y=new X,E=new X;let M=0;const S=(t-e)/n;for(let w=0;w<=r;w++){const b=[],T=w/r,A=T*(t-e)+e;for(let C=0;C<=s;C++){const L=C/s,R=L*c+a,I=Math.sin(R),U=Math.cos(R);E.x=A*I,E.y=-T*n+m,E.z=A*U,h.push(E.x,E.y,E.z),y.set(I,S,U).normalize(),l.push(y.x,y.y,y.z),p.push(L,1-T),b.push(x++)}v.push(b)}for(let w=0;w<s;w++)for(let b=0;b<r;b++){const T=v[b][w],A=v[b+1][w],C=v[b+1][w+1],L=v[b][w+1];f.push(T,A,L),f.push(A,C,L),M+=6}u.addGroup(d,M,0),d+=M}function g(y){const E=x,M=new Ve,S=new X;let w=0;const b=y===!0?e:t,T=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*T,0),l.push(0,T,0),p.push(.5,.5),x++;const A=x;for(let C=0;C<=s;C++){const R=C/s*c+a,I=Math.cos(R),U=Math.sin(R);S.x=b*U,S.y=m*T,S.z=b*I,h.push(S.x,S.y,S.z),l.push(0,T,0),M.x=I*.5+.5,M.y=U*.5*T+.5,p.push(M.x,M.y),x++}for(let C=0;C<s;C++){const L=E+C,R=A+C;y===!0?f.push(R,R+1,L):f.push(R+1,R,L),w+=3}u.addGroup(d,w,y===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hr extends Ri{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Hr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ba extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),u(n),f(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const g=new X,y=new X,E=new X;for(let M=0;M<t.length;M+=3)p(t[M+0],g),p(t[M+1],y),p(t[M+2],E),c(g,y,E,_)}function c(_,g,y,E){const M=E+1,S=[];for(let w=0;w<=M;w++){S[w]=[];const b=_.clone().lerp(y,w/M),T=g.clone().lerp(y,w/M),A=M-w;for(let C=0;C<=A;C++)C===0&&w===M?S[w][C]=b:S[w][C]=b.clone().lerp(T,C/A)}for(let w=0;w<M;w++)for(let b=0;b<2*(M-w)-1;b++){const T=Math.floor(b/2);b%2===0?(l(S[w][T+1]),l(S[w+1][T]),l(S[w][T])):(l(S[w][T+1]),l(S[w+1][T+1]),l(S[w+1][T]))}}function u(_){const g=new X;for(let y=0;y<r.length;y+=3)g.x=r[y+0],g.y=r[y+1],g.z=r[y+2],g.normalize().multiplyScalar(_),r[y+0]=g.x,r[y+1]=g.y,r[y+2]=g.z}function f(){const _=new X;for(let g=0;g<r.length;g+=3){_.x=r[g+0],_.y=r[g+1],_.z=r[g+2];const y=m(_)/2/Math.PI+.5,E=d(_)/Math.PI+.5;o.push(y,1-E)}x(),h()}function h(){for(let _=0;_<o.length;_+=6){const g=o[_+0],y=o[_+2],E=o[_+4],M=Math.max(g,y,E),S=Math.min(g,y,E);M>.9&&S<.1&&(g<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function l(_){r.push(_.x,_.y,_.z)}function p(_,g){const y=_*3;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function x(){const _=new X,g=new X,y=new X,E=new X,M=new Ve,S=new Ve,w=new Ve;for(let b=0,T=0;b<r.length;b+=9,T+=6){_.set(r[b+0],r[b+1],r[b+2]),g.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(o[T+0],o[T+1]),S.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),E.copy(_).add(g).add(y).divideScalar(3);const A=m(E);v(M,T+0,_,A),v(S,T+2,g,A),v(w,T+4,y,A)}}function v(_,g,y,E){E<0&&_.x===1&&(o[g]=_.x-1),y.x===0&&y.z===0&&(o[g]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.vertices,e.indices,e.radius,e.details)}}class Ea extends ba{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ea(e.radius,e.detail)}}class hs extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],u=[],f=[];let h=e;const l=(t-e)/s,p=new X,x=new Ve;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),c.push(p.x,p.y,p.z),u.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,f.push(x.x,x.y)}h+=l}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const _=d+m,g=_,y=_+n+1,E=_+n+2,M=_+1;a.push(g,y,M),a.push(y,E,M)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ta extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let u=0;const f=[],h=new X,l=new X,p=[],x=[],v=[],m=[];for(let d=0;d<=n;d++){const _=[],g=d/n;let y=0;d===0&&o===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const M=E/t;h.x=-e*Math.cos(s+M*r)*Math.sin(o+g*a),h.y=e*Math.cos(o+g*a),h.z=e*Math.sin(s+M*r)*Math.sin(o+g*a),x.push(h.x,h.y,h.z),l.copy(h).normalize(),v.push(l.x,l.y,l.z),m.push(M+y,1-g),_.push(u++)}f.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){const g=f[d][_+1],y=f[d][_],E=f[d+1][_],M=f[d+1][_+1];(d!==0||o>0)&&p.push(g,y,M),(d!==n-1||c<Math.PI)&&p.push(y,E,M)}this.setIndex(p),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Us extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Z0 extends Us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wa extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class J0 extends wa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Po=new ft,Sl=new X,bl=new X;class Q0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),bl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bl),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ev extends Q0{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tv extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new ev}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nv extends wa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class iv{constructor(e,t,n=0,s=1/0){this.ray=new kr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return oa(e,this,n,t),n.sort(El),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oa(e[s],this,n,t);return n.sort(El),n}}function El(i,e){return i.distance-e.distance}function oa(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)oa(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ga);const Lo={type:"change"},Io={type:"start"},Do={type:"end"};class sv extends Ti{constructor(e,t){super();const n=this,s={NONE:-1,ROTATE:0,ZOOM:1,PAN:2,TOUCH_ROTATE:3,TOUCH_ZOOM_PAN:4};this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.screen={left:0,top:0,width:0,height:0},this.rotateSpeed=1,this.zoomSpeed=1.2,this.panSpeed=.3,this.noRotate=!1,this.noZoom=!1,this.noPan=!1,this.staticMoving=!1,this.dynamicDampingFactor=.2,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.keys=["KeyA","KeyS","KeyD"],this.mouseButtons={LEFT:Jr.ROTATE,MIDDLE:Jr.DOLLY,RIGHT:Jr.PAN},this.target=new X;const r=1e-6,o=new X;let a=1,c=s.NONE,u=s.NONE,f=0,h=0,l=0;const p=new X,x=new Ve,v=new Ve,m=new X,d=new Ve,_=new Ve,g=new Ve,y=new Ve,E=[],M={};this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.up0=this.object.up.clone(),this.zoom0=this.object.zoom,this.handleResize=function(){const z=n.domElement.getBoundingClientRect(),K=n.domElement.ownerDocument.documentElement;n.screen.left=z.left+window.pageXOffset-K.clientLeft,n.screen.top=z.top+window.pageYOffset-K.clientTop,n.screen.width=z.width,n.screen.height=z.height};const S=function(){const z=new Ve;return function(Z,de){return z.set((Z-n.screen.left)/n.screen.width,(de-n.screen.top)/n.screen.height),z}}(),w=function(){const z=new Ve;return function(Z,de){return z.set((Z-n.screen.width*.5-n.screen.left)/(n.screen.width*.5),(n.screen.height+2*(n.screen.top-de))/n.screen.width),z}}();this.rotateCamera=function(){const z=new X,K=new Sn,Z=new X,de=new X,ye=new X,Y=new X;return function(){Y.set(v.x-x.x,v.y-x.y,0);let Ce=Y.length();Ce?(p.copy(n.object.position).sub(n.target),Z.copy(p).normalize(),de.copy(n.object.up).normalize(),ye.crossVectors(de,Z).normalize(),de.setLength(v.y-x.y),ye.setLength(v.x-x.x),Y.copy(de.add(ye)),z.crossVectors(Y,p).normalize(),Ce*=n.rotateSpeed,K.setFromAxisAngle(z,Ce),p.applyQuaternion(K),n.object.up.applyQuaternion(K),m.copy(z),l=Ce):!n.staticMoving&&l&&(l*=Math.sqrt(1-n.dynamicDampingFactor),p.copy(n.object.position).sub(n.target),K.setFromAxisAngle(m,l),p.applyQuaternion(K),n.object.up.applyQuaternion(K)),x.copy(v)}}(),this.zoomCamera=function(){let z;c===s.TOUCH_ZOOM_PAN?(z=f/h,f=h,n.object.isPerspectiveCamera?p.multiplyScalar(z):n.object.isOrthographicCamera?(n.object.zoom=Ac.clamp(n.object.zoom/z,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")):(z=1+(_.y-d.y)*n.zoomSpeed,z!==1&&z>0&&(n.object.isPerspectiveCamera?p.multiplyScalar(z):n.object.isOrthographicCamera?(n.object.zoom=Ac.clamp(n.object.zoom/z,n.minZoom,n.maxZoom),a!==n.object.zoom&&n.object.updateProjectionMatrix()):console.warn("THREE.TrackballControls: Unsupported camera type")),n.staticMoving?d.copy(_):d.y+=(_.y-d.y)*this.dynamicDampingFactor)},this.panCamera=function(){const z=new Ve,K=new X,Z=new X;return function(){if(z.copy(y).sub(g),z.lengthSq()){if(n.object.isOrthographicCamera){const ye=(n.object.right-n.object.left)/n.object.zoom/n.domElement.clientWidth,Y=(n.object.top-n.object.bottom)/n.object.zoom/n.domElement.clientWidth;z.x*=ye,z.y*=Y}z.multiplyScalar(p.length()*n.panSpeed),Z.copy(p).cross(n.object.up).setLength(z.x),Z.add(K.copy(n.object.up).setLength(z.y)),n.object.position.add(Z),n.target.add(Z),n.staticMoving?g.copy(y):g.add(z.subVectors(y,g).multiplyScalar(n.dynamicDampingFactor))}}}(),this.checkDistances=function(){(!n.noZoom||!n.noPan)&&(p.lengthSq()>n.maxDistance*n.maxDistance&&(n.object.position.addVectors(n.target,p.setLength(n.maxDistance)),d.copy(_)),p.lengthSq()<n.minDistance*n.minDistance&&(n.object.position.addVectors(n.target,p.setLength(n.minDistance)),d.copy(_)))},this.update=function(){p.subVectors(n.object.position,n.target),n.noRotate||n.rotateCamera(),n.noZoom||n.zoomCamera(),n.noPan||n.panCamera(),n.object.position.addVectors(n.target,p),n.object.isPerspectiveCamera?(n.checkDistances(),n.object.lookAt(n.target),o.distanceToSquared(n.object.position)>r&&(n.dispatchEvent(Lo),o.copy(n.object.position))):n.object.isOrthographicCamera?(n.object.lookAt(n.target),(o.distanceToSquared(n.object.position)>r||a!==n.object.zoom)&&(n.dispatchEvent(Lo),o.copy(n.object.position),a=n.object.zoom)):console.warn("THREE.TrackballControls: Unsupported camera type")},this.reset=function(){c=s.NONE,u=s.NONE,n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.up.copy(n.up0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),p.subVectors(n.object.position,n.target),n.object.lookAt(n.target),n.dispatchEvent(Lo),o.copy(n.object.position),a=n.object.zoom};function b(z){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(z.pointerId),n.domElement.addEventListener("pointermove",T),n.domElement.addEventListener("pointerup",A)),q(z),z.pointerType==="touch"?O(z):I(z))}function T(z){n.enabled!==!1&&(z.pointerType==="touch"?G(z):U(z))}function A(z){n.enabled!==!1&&(z.pointerType==="touch"?F(z):V(),J(z),E.length===0&&(n.domElement.releasePointerCapture(z.pointerId),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",A)))}function C(z){J(z)}function L(z){n.enabled!==!1&&(window.removeEventListener("keydown",L),u===s.NONE&&(z.code===n.keys[s.ROTATE]&&!n.noRotate?u=s.ROTATE:z.code===n.keys[s.ZOOM]&&!n.noZoom?u=s.ZOOM:z.code===n.keys[s.PAN]&&!n.noPan&&(u=s.PAN)))}function R(){n.enabled!==!1&&(u=s.NONE,window.addEventListener("keydown",L))}function I(z){if(c===s.NONE)switch(z.button){case n.mouseButtons.LEFT:c=s.ROTATE;break;case n.mouseButtons.MIDDLE:c=s.ZOOM;break;case n.mouseButtons.RIGHT:c=s.PAN;break}const K=u!==s.NONE?u:c;K===s.ROTATE&&!n.noRotate?(v.copy(w(z.pageX,z.pageY)),x.copy(v)):K===s.ZOOM&&!n.noZoom?(d.copy(S(z.pageX,z.pageY)),_.copy(d)):K===s.PAN&&!n.noPan&&(g.copy(S(z.pageX,z.pageY)),y.copy(g)),n.dispatchEvent(Io)}function U(z){const K=u!==s.NONE?u:c;K===s.ROTATE&&!n.noRotate?(x.copy(v),v.copy(w(z.pageX,z.pageY))):K===s.ZOOM&&!n.noZoom?_.copy(S(z.pageX,z.pageY)):K===s.PAN&&!n.noPan&&y.copy(S(z.pageX,z.pageY))}function V(){c=s.NONE,n.dispatchEvent(Do)}function j(z){if(n.enabled!==!1&&n.noZoom!==!0){switch(z.preventDefault(),z.deltaMode){case 2:d.y-=z.deltaY*.025;break;case 1:d.y-=z.deltaY*.01;break;default:d.y-=z.deltaY*25e-5;break}n.dispatchEvent(Io),n.dispatchEvent(Do)}}function O(z){switch(re(z),E.length){case 1:c=s.TOUCH_ROTATE,v.copy(w(E[0].pageX,E[0].pageY)),x.copy(v);break;default:c=s.TOUCH_ZOOM_PAN;const K=E[0].pageX-E[1].pageX,Z=E[0].pageY-E[1].pageY;h=f=Math.sqrt(K*K+Z*Z);const de=(E[0].pageX+E[1].pageX)/2,ye=(E[0].pageY+E[1].pageY)/2;g.copy(S(de,ye)),y.copy(g);break}n.dispatchEvent(Io)}function G(z){switch(re(z),E.length){case 1:x.copy(v),v.copy(w(z.pageX,z.pageY));break;default:const K=le(z),Z=z.pageX-K.x,de=z.pageY-K.y;h=Math.sqrt(Z*Z+de*de);const ye=(z.pageX+K.x)/2,Y=(z.pageY+K.y)/2;y.copy(S(ye,Y));break}}function F(z){switch(E.length){case 0:c=s.NONE;break;case 1:c=s.TOUCH_ROTATE,v.copy(w(z.pageX,z.pageY)),x.copy(v);break;case 2:c=s.TOUCH_ZOOM_PAN;for(let K=0;K<E.length;K++)if(E[K].pointerId!==z.pointerId){const Z=M[E[K].pointerId];v.copy(w(Z.x,Z.y)),x.copy(v);break}break}n.dispatchEvent(Do)}function $(z){n.enabled!==!1&&z.preventDefault()}function q(z){E.push(z)}function J(z){delete M[z.pointerId];for(let K=0;K<E.length;K++)if(E[K].pointerId==z.pointerId){E.splice(K,1);return}}function re(z){let K=M[z.pointerId];K===void 0&&(K=new Ve,M[z.pointerId]=K),K.set(z.pageX,z.pageY)}function le(z){const K=z.pointerId===E[0].pointerId?E[1]:E[0];return M[K.pointerId]}this.dispose=function(){n.domElement.removeEventListener("contextmenu",$),n.domElement.removeEventListener("pointerdown",b),n.domElement.removeEventListener("pointercancel",C),n.domElement.removeEventListener("wheel",j),n.domElement.removeEventListener("pointermove",T),n.domElement.removeEventListener("pointerup",A),window.removeEventListener("keydown",L),window.removeEventListener("keyup",R)},this.domElement.addEventListener("contextmenu",$),this.domElement.addEventListener("pointerdown",b),this.domElement.addEventListener("pointercancel",C),this.domElement.addEventListener("wheel",j,{passive:!1}),window.addEventListener("keydown",L),window.addEventListener("keyup",R),this.handleResize(),this.update()}}class Nf extends Pt{constructor(e=1,t=0){super(),this.type="GoldbergGeometry",this.parameters={radius:e,detail:t};const n=this.generate(e,t);this.copy(n),this.userData=n.userData}generate(e,t){const n=new Ea(e,t);let s=null;const r=this.mergeVertices(n),o=r.attributes.position,a=r.index,c=[];for(let d=0;d<o.count;d++)c[d]=[];const u=[],f=a.count/3;for(let d=0;d<f;d++){const _=a.getX(d*3+0),g=a.getX(d*3+1),y=a.getX(d*3+2);c[_].push(d),c[g].push(d),c[y].push(d);const E=new X().fromBufferAttribute(o,_),M=new X().fromBufferAttribute(o,g),S=new X().fromBufferAttribute(o,y),w=new X().addVectors(E,M).add(S).divideScalar(3);u.push(w)}const h=[],l=[],p=[],x=new Ue(27028),v=new Ue(12759680);for(let d=0;d<o.count;d++){const _=c[d];if(_.length<3)continue;const g=new X().fromBufferAttribute(o,d);_.sort((T,A)=>{const C=u[T],L=u[A],R=g.clone().normalize();new X().subVectors(C,g).normalize(),new X().subVectors(L,g).normalize();let I=new X;Math.abs(R.y)<.9?I.set(0,1,0).cross(R).normalize():I.set(1,0,0).cross(R).normalize();const U=new X().crossVectors(R,I),V=j=>{const O=new X().subVectors(j,g),G=O.dot(I),F=O.dot(U);return Math.atan2(F,G)};return V(C)-V(L)});const y=_.length===5,E=y?v:x,M=_.map(T=>u[T]);s||(s={vertices:u,faces:[],edges:new Set,edgeList:[],edgeToFaces:{}});const w=(M.length-2)*3;s.faces[d]={type:y?"pentagon":"hexagon",indices:_,bufferRange:{start:h.length/3,count:w}};for(let T=0;T<_.length;T++){const A=_[T],C=_[(T+1)%_.length],L=A<C?`${A}_${C}`:`${C}_${A}`;s.edges.has(L)||(s.edges.add(L),s.edgeList.push([A,C])),s.edgeToFaces[L]||(s.edgeToFaces[L]=[]),s.edgeToFaces[L].push(d)}const b=g.clone().normalize();for(let T=1;T<M.length-1;T++){const A=M[0],C=M[T],L=M[T+1];h.push(A.x,A.y,A.z),h.push(C.x,C.y,C.z),h.push(L.x,L.y,L.z),p.push(b.x,b.y,b.z),p.push(b.x,b.y,b.z),p.push(b.x,b.y,b.z),l.push(E.r,E.g,E.b),l.push(E.r,E.g,E.b),l.push(E.r,E.g,E.b)}}const m=new Pt;return m.setAttribute("position",new rt(h,3)),m.setAttribute("normal",new rt(p,3)),m.setAttribute("color",new rt(l,3)),m.userData.connectivity=s,m}mergeVertices(e,t=1e-4){const n=e.attributes.position,s=n.count,r=new Map,o=[],c=Math.pow(10,4),u=(v,m,d)=>`${Math.round(v*c)}_${Math.round(m*c)}_${Math.round(d*c)}`;let f=0;for(let v=0;v<s;v++){const m=n.getX(v),d=n.getY(v),_=n.getZ(v),g=u(m,d,_);r.has(g)||(r.set(g,f),o.push(m,d,_),f++)}const h=e.index,l=[],p=new Int32Array(s);for(let v=0;v<s;v++){const m=n.getX(v),d=n.getY(v),_=n.getZ(v),g=u(m,d,_);p[v]=r.get(g)}if(h)for(let v=0;v<h.count;v++){const m=h.getX(v);l.push(p[m])}else for(let v=0;v<s;v++)l.push(p[v]);const x=new Pt;return x.setAttribute("position",new rt(o,3)),x.setIndex(l),x}}class rv{constructor(){this.audioContext=null,this.isPlaying=!1,this.midiData=null,this.currentNoteIndex=0,this.baseTempo=230,this.currentTempo=230,this.ticksPerQuarter=128,this.lookahead=25,this.scheduleAheadTime=.1,this.timerID=null,this.notes=[],this.totalTicks=0,this.masterGain=null,this.isMuted=!1,this.songStartTime=0,this.onEnded=null}async init(){this.audioContext||(this.audioContext=new(window.AudioContext||window.webkitAudioContext),this.masterGain=this.audioContext.createGain(),this.masterGain.connect(this.audioContext.destination)),this.audioContext.state==="suspended"&&await this.audioContext.resume()}async load(e){if(this.stop(),!!e)try{const t=await fetch(e);if(!t.ok)throw new Error(`Fetch failed: ${t.status}`);const n=await t.arrayBuffer();this.midiData=new Uint8Array(n),this.parseMidi(),console.log("Music Loaded Successfully")}catch(t){console.error("Music Load Error:",t),alert(`Music Error: ${t.message}`)}}parseMidi(){let e=0;this.readString(e,4),e+=4,this.readInt32(e),e+=4,this.readInt16(e),e+=2;const t=this.readInt16(e);e+=2,this.ticksPerQuarter=this.readInt16(e),e+=2;let n=[],s=-1;for(let r=0;r<t;r++)for(;e<this.midiData.length;){const o=this.readString(e,4);e+=4;const a=this.readInt32(e);if(e+=4,o==="MTrk"){const c=this.parseTrack(e,a);c.length>s&&(s=c.length,n=c),e+=a;break}else e+=a}this.notes=n,this.processNotes()}parseTrack(e,t){let n=e;const s=e+t;let r=0,o=null;const a=[];for(;n<s;){const{value:c,bytesRead:u}=this.readVarInt(n);n+=u,r+=c;let f=this.midiData[n];if(f&128?(n++,f<240&&(o=f)):f=o,!f){console.warn("Missing status byte and no running status"),n++;continue}const h=f&240;if(h===144){const l=this.midiData[n++];this.midiData[n++]>0?a.push({note:l,startTicks:r,durationTicks:0}):this.closeTrackNote(a,l,r)}else if(h===128){const l=this.midiData[n++];this.midiData[n++],this.closeTrackNote(a,l,r)}else if(h===240)if(f===255){this.midiData[n++];const{value:l,bytesRead:p}=this.readVarInt(n);n+=p,n+=l}else if(f===240||f===247){const{value:l,bytesRead:p}=this.readVarInt(n);n+=p,n+=l}else f===241||f===243?n+=1:f===242&&(n+=2);else h===192||h===208?n+=1:(h===176||h===224||h===160)&&(n+=2)}return a}closeTrackNote(e,t,n){for(let s=e.length-1;s>=0;s--)if(e[s].note===t&&e[s].durationTicks===0){e[s].durationTicks=n-e[s].startTicks;break}}processNotes(){if(this.notes.length===0){this.totalTicks=0;return}let e=this.notes[0].startTicks;this.notes.forEach(t=>{t.startTicks<e&&(e=t.startTicks)}),this.notes.forEach(t=>{t.startTicks-=e}),this.totalTicks=0,this.notes.forEach(t=>{const n=t.startTicks+t.durationTicks;n>this.totalTicks&&(this.totalTicks=n)})}readString(e,t){let n="";for(let s=0;s<t;s++)n+=String.fromCharCode(this.midiData[e+s]);return n}readInt32(e){return this.midiData[e]<<24|this.midiData[e+1]<<16|this.midiData[e+2]<<8|this.midiData[e+3]}readInt16(e){return this.midiData[e]<<8|this.midiData[e+1]}readVarInt(e){let t=0,n=0,s;do s=this.midiData[e+n],t=t<<7|s&127,n++;while(s&128);return{value:t,bytesRead:n}}play(){this.isPlaying||(this.isPlaying=!0,this.currentNoteIndex=0,this.currentTempo=230,this.songStartTime=void 0,this.scheduler())}stop(){this.isPlaying=!1,this.timerID&&(clearTimeout(this.timerID),this.timerID=null),this.masterGain&&(this.masterGain.gain.cancelScheduledValues(this.audioContext.currentTime),this.masterGain.gain.setValueAtTime(0,this.audioContext.currentTime),this.isMuted||this.masterGain.gain.setTargetAtTime(1,this.audioContext.currentTime+.1,.1))}scheduler(){this.songStartTime===void 0&&(this.songStartTime=this.audioContext.currentTime+.1);const e=60/this.currentTempo/this.ticksPerQuarter;for(;this.currentNoteIndex<this.notes.length;){const t=this.notes[this.currentNoteIndex],n=this.songStartTime+t.startTicks*e;if(n<this.audioContext.currentTime+this.scheduleAheadTime)this.playTone(t.note,n,t.durationTicks*e),this.currentNoteIndex++;else break}if(this.currentNoteIndex>=this.notes.length&&this.notes.length>0){if(this.onEnded){this.isPlaying=!1,this.onEnded();return}const t=this.totalTicks*e,n=this.songStartTime+t;if(n<this.audioContext.currentTime+this.scheduleAheadTime){this.songStartTime=n,this.currentNoteIndex=0;const s=Math.random()<.5?-20:20;this.currentTempo+=s,this.currentTempo<60&&(this.currentTempo=60),this.currentTempo>400&&(this.currentTempo=400),console.log(`Looping! New Tempo: ${this.currentTempo} BPM`)}}this.isPlaying&&(this.timerID=setTimeout(()=>this.scheduler(),this.lookahead))}playTone(e,t,n){const s=this.audioContext.createOscillator(),r=this.audioContext.createGain();s.type="square",s.frequency.value=440*Math.pow(2,(e-69)/12),s.connect(r),r.connect(this.masterGain),s.start(t),s.stop(t+n),r.gain.setValueAtTime(.1,t),r.gain.exponentialRampToValueAtTime(.01,t+n-.01)}toggleMute(){return this.isMuted=!this.isMuted,this.masterGain&&this.masterGain.gain.setValueAtTime(this.isMuted?0:1,this.audioContext.currentTime),this.isMuted}}const No=new WeakMap;function Lt(i){if(!i||!i.faces||!i.vertices)return null;if(No.has(i))return No.get(i);const e=i.vertices.length,t=i.faces,n=t.length,s=i.edgeToFaces||{},r=Array.from({length:e},()=>[]),o=Array.from({length:e},()=>new Set),a=Array.from({length:n},()=>[]),c=new Array(n),u=new Uint8Array(n);for(let l=0;l<n;l++){const p=t[l],x=p.indices;c[l]=x,u[l]=p.type==="pentagon"||x.length===5?1:0;for(let v=0;v<x.length;v++){const m=x[v],d=x[(v+1)%x.length];r[m].push(l),o[m].add(d),o[d].add(m);const _=m<d?`${m}_${d}`:`${d}_${m}`,g=s[_];if(g)for(let y=0;y<g.length;y++){const E=g[y];E!==l&&a[l].push({neighbor:E,v1:m,v2:d})}}}const f=o.map(l=>Array.from(l)),h={vertexCount:e,faceCount:n,vertexToFaces:r,vertexNeighbors:f,faceNeighbors:a,faceVertices:c,faceIsPentagon:u};return No.set(i,h),h}function yn(i,e,t,n){const s=i.vertexToFaces[e];for(let r=0;r<s.length;r++)if(n.get(s[r])===t)return!0;return!1}function en(i,e,t,n){const s=i.vertexNeighbors[e];let r=0;for(let o=0;o<s.length;o++)n.get(s[o])===t&&r++;return r}function pt(i,e,t,n,s=[]){const{faceCount:r,faceNeighbors:o,faceVertices:a,faceIsPentagon:c}=i,u=s.length>0?new Set(s):null,f=y=>u&&u.has(y)||e.get(y)===n,h=new Uint8Array(r),l=new Int32Array(r),p=r/2,x=[],v=[],m=[],d=[];let _=0;const g=[];for(let y=0;y<r;y++){if(h[y])continue;let E=0,M=0;for(l[M++]=y,h[y]=1;E<M;){const S=l[E++],w=o[S];for(let b=0;b<w.length;b++){const{neighbor:T,v1:A,v2:C}=w[b];h[T]||f(A)&&f(C)||(h[T]=1,l[M++]=T)}}if(M<p){const S=[];for(let w=0;w<M;w++){const b=l[w],T=t.get(b);if(T!==n){S.push(b),T!==void 0&&d.push(b),c[b]&&g.push(b);const A=a[b];for(let C=0;C<A.length;C++){const L=e.get(A[C]);L!==void 0&&L!==n&&_++}}}S.length>0&&m.push({size:M,faces:S})}}m.sort((y,E)=>y.size-E.size);for(let y=0;y<m.length;y++){const E=m[y].faces;v.push(E);for(let M=0;M<E.length;M++)x.push(E[M])}return{capturedFaces:x,capturedComponents:v,stolenFaces:d,stolenPucks:_,pentagonsCaptured:g}}function Pr(i,e){return e?e.has(i)&&e.get(i)!==!1:!0}function Aa(i,e,t,n){const s=new Set([e]),r=i.faceVertices[e];for(let c=0;c<r.length;c++){const u=i.vertexToFaces[r[c]];for(let f=0;f<u.length;f++)s.add(u[f])}let o=0,a=0;for(const c of s){if(c===e)continue;const u=n.get(c);u===t?o++:u!==void 0&&a++}return{ownAdjacent:o,oppAdjacent:a}}function Lr(i,e,t,n=t.playerId){const{faceOwners:s,mysteryBoxData:r,scores:o,playerCount:a}=t,c=Math.floor(i.faceCount/a)+1,u=o[n]||0;if(e.capturedFaces.length===0)return 0;if(u+e.capturedFaces.length>=c)return 1e5+e.capturedFaces.length*100;let f=e.capturedFaces.length*170;e.capturedFaces.length>=2&&(f+=(e.capturedFaces.length-1)*90),f+=e.stolenFaces.length*230,f+=e.stolenPucks*20;for(const h of e.pentagonsCaptured){if(!Pr(h,r))continue;const{ownAdjacent:l,oppAdjacent:p}=Aa(i,h,n,s),x=135,v=30,m=25+l*85,d=p*55;f+=x-v+d-m}return f}function Rs(i,e,t){const n=[];for(let s=0;s<i.vertexCount;s++)e.has(s)||en(i,s,t,e)>=2&&n.push(s);return n}function Tl(i,e,t,n,s,r=null,o=140){const a=[],c=[];for(let v=0;v<i.vertexCount;v++){if(e.has(v)||r&&r.has(v))continue;const m=en(i,v,n,e);m>=2?a.push(v):m===1&&c.push(v)}let u=null,f=0;const h=(v,m)=>{if(f>=o)return;f++;const d=pt(i,e,t,n,[v,m]);if(d.capturedFaces.length<2)return;const _=Lr(i,d,s,n);(!u||_>u.score)&&(u={v1:v,v2:m,sim:d,score:_})},l=Math.min(a.length,14);for(let v=0;v<l&&f<o;v++)for(let m=v+1;m<l&&f<o;m++)h(a[v],a[m]);const p=[...a,...c],x=new Set(p);for(let v=0;v<p.length&&f<o;v++){const m=p[v],d=i.vertexNeighbors[m];for(let _=0;_<d.length&&f<o;_++){const g=d[_];g>m&&x.has(g)&&h(m,g)}}return u}function ov(i,e,t,n,s,r,o){const a=new Set;for(let h=0;h<o.length;h++){const l=i.faceVertices[o[h]];for(let p=0;p<l.length;p++){const x=l[p];e.get(x)===n&&!yn(i,x,n,t)&&a.add(x)}}if(a.size===0)return-1;const c=new Map(e);let u=-1,f=0;for(const h of a){c.delete(h);const l=pt(i,c,t,n,s);c.set(h,n);const p=r-l.capturedFaces.length;p>f&&(f=p,u=h)}return f>=2?u:-1}function Ca(i,e,t,n){const{faceCount:s,faceVertices:r,faceIsPentagon:o}=i,a=[];for(let c=0;c<s;c++){if(t.get(c)===n)continue;const u=r[c],f=u.length;let h=0,l=0;const p=[],x=[],v=[],m=new Map;for(let g=0;g<f;g++){const y=u[g],E=e.get(y);E===void 0?p.push(y):E===n?(h++,yn(i,y,n,t)&&l++):(m.set(E,(m.get(E)||0)+1),yn(i,y,E,t)?v.push({v:y,owner:E}):x.push({v:y,owner:E}))}const d=v.length===0,_=d?p.length+x.length*2:1/0;a.push({fIdx:c,size:f,isPentagon:o[c]===1,currentOwner:t.get(c),myCount:h,myProtectedCount:l,freeVerts:p,vulnOppVerts:x,protOppVerts:v,oppCounts:m,canDirectCapture:d,directMovesNeeded:_})}return a}function Ra(i,e,t,n,s=2,r=!1){if(s<2)return-1;const o=Ca(i,e,t,n);let a=-1,c=-1/0;for(const u of o)if(u.myCount===u.size-1&&u.vulnOppVerts.length===1){const f=u.vulnOppVerts[0].v,h=pt(i,e,t,n,[f]),l=h.capturedFaces.length*120+h.stolenFaces.length*180+(u.isPentagon?45:0);l>c&&(c=l,a=f)}if(a!==-1)return a;if(r){let u=-1,f=-1/0;for(const h of o)if(h.currentOwner===void 0)for(const[l,p]of h.oppCounts){if(p!==h.size-1)continue;const x=i.faceVertices[h.fIdx].find(m=>e.get(m)!==l);if(x===void 0)continue;const v=e.get(x);if(!(v!==void 0&&yn(i,x,v,t)))for(const{v:m,owner:d}of h.vulnOppVerts){if(d!==l)continue;const _=100+(h.isPentagon?50:0);_>f&&(f=_,u=m)}}if(u!==-1)return u}return-1}function Uo(i,e,t,n,s,r,o,a,c,u,f=Math.random){e[o]=r;const h=i.vertexNeighbors[o];let l=0;for(let m=0;m<h.length;m++)e[h[m]]===r&&l++;if(l<2)return{bonus:0,won:!1};const p=i.faceCount;c.fill(0);const x=p/2;let v=0;for(let m=0;m<p;m++){if(c[m])continue;let d=0,_=0;for(u[_++]=m,c[m]=1;d<_;){const g=u[d++],y=i.faceNeighbors[g];for(let E=0;E<y.length;E++){const M=y[E];c[M.neighbor]||e[M.v1]===r&&e[M.v2]===r||(c[M.neighbor]=1,u[_++]=M.neighbor)}}if(_<x){for(let g=0;g<_;g++){const y=u[g],E=t[y];if(E!==r){E!==-1&&s[E]--,s[r]++,t[y]=r;const M=i.faceVertices[y];for(let S=0;S<M.length;S++)e[M[S]]=r;if(i.faceIsPentagon[y]&&n[y]){n[y]=0;const S=f();if(S<.36)v+=Math.floor(f()*3)+1;else if(S<.52)v-=f()<.6?1:2;else if(S<.68){const w=new Set([y]);for(let b=0;b<M.length;b++){const T=M[b];if(e[T]!==-1){e[T]=-1;const A=i.vertexToFaces[T];for(let C=0;C<A.length;C++)w.add(A[C])}}for(const b of w)t[b]!==-1&&(s[t[b]]--,t[b]=-1)}else if(S<.84){let w=-1;for(let b=0;b<p;b++)if(t[b]!==-1&&t[b]!==r){w=b;break}if(w!==-1){const b=i.faceVertices[w],T=new Set([w]);for(let A=0;A<b.length;A++){const C=b[A];if(e[C]!==-1){e[C]=-1;const L=i.vertexToFaces[C];for(let R=0;R<L.length;R++)T.add(L[R])}}for(const A of T)t[A]!==-1&&(s[t[A]]--,t[A]=-1)}}else{const w=[];for(let b=0;b<i.vertexCount;b++)e[b]!==-1&&e[b]!==r&&w.push(b);if(w.length>0){const b=w[Math.floor(f()*w.length)],T=e[b];e[b]=-1;const A=i.vertexToFaces[b];for(let C=0;C<A.length;C++)t[A[C]]===T&&(s[T]--,t[A[C]]=-1)}}}}}if(s[r]>=a)return{bonus:v,won:!0}}}return{bonus:v,won:!1}}function av(i,e){const{vertexOwners:t,faceOwners:n,playerId:s,movesRemaining:r,rng:o=Math.random}=e,a=Ca(i,t,n,s),c=[];for(const f of a)f.directMovesNeeded===1&&f.freeVerts.length===1&&c.push(f.freeVerts[0]);if(c.length>0&&o()<.45)return c[Math.floor(o()*c.length)];if(o()<.35){const f=[];for(const h of a)h.myCount>0&&h.freeVerts.length>0&&f.push(...h.freeVerts);if(f.length>0)return f[Math.floor(o()*f.length)]}const u=[];for(let f=0;f<i.vertexCount;f++)t.has(f)||u.push(f);return u.length>0?u[Math.floor(o()*u.length)]:o()<.4?Ra(i,t,n,s,r,!1):-1}function cv(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:r,movesRemaining:o,players:a,scores:c,playerCount:u}=e,f=Math.floor(i.faceCount/u)+1,h=Rs(i,t,r);let l=-1,p=0;const x=new Set;for(let d=0;d<h.length;d++){const _=h[d],g=pt(i,t,n,r,[_]);if(g.capturedFaces.length>0){const y=Lr(i,g,e);y<30&&x.add(_),y>p&&(p=y,l=_)}}if(l!==-1&&p>=1e5)return l;for(let d=0;d<a.length;d++){const _=a[d].id;if(_===r)continue;const g=c[_]||0,y=Rs(i,t,_);for(let E=0;E<y.length;E++){const M=y[E],S=pt(i,t,n,_,[M]);if(S.capturedFaces.length!==0&&(g+S.capturedFaces.length>=f||S.capturedFaces.length>=2||S.stolenFaces.length>=1))return M}}if(l!==-1&&p>=60)return l;let v=-1,m=-1/0;for(let d=0;d<i.vertexCount;d++){if(t.has(d)||x.has(d))continue;let _=0,g=0;const y=i.vertexNeighbors[d];for(let S=0;S<y.length;S++){const w=t.get(y[S]);w===r?_++:w!==void 0&&g++}let E=0;const M=i.vertexToFaces[d];for(let S=0;S<M.length;S++){const w=M[S];if(n.has(w))continue;const b=i.faceVertices[w];let T=0,A=0;for(let C=0;C<b.length;C++){const L=t.get(b[C]);L===r?T++:L!==void 0&&A++}if(T>=b.length-2&&A===0?E+=46:T>0&&A===0?E+=24+T*7:A>=b.length-1&&T===0?E+=28:T===0&&A===0&&(E+=14),i.faceIsPentagon[w]&&Pr(w,s)){const{ownAdjacent:C}=Aa(i,w,r,n);C===0&&A===0?E+=12:C>=2&&(E-=45)}}E+=_*20+g*18,_>=2&&(E+=26),g>=2&&(E+=24),E+=(e.rng||Math.random)()*2,E>m&&(m=E,v=d)}if(v!==-1)return v;if(l!==-1)return l;for(let d=0;d<i.vertexCount;d++)if(!t.has(d))return d;return Ra(i,t,n,r,o,!0)}function lv(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,playerId:r,movesRemaining:o,players:a,scores:c,playerCount:u}=e,f=Math.floor(i.faceCount/u)+1,h=c[r]||0,l=Rs(i,t,r);let p=-1,x=-1/0,v=null;const m=new Set;for(let ce=0;ce<l.length;ce++){const ue=l[ce],Se=pt(i,t,n,r,[ue]);if(Se.capturedFaces.length>0){const we=Lr(i,Se,e);we<40&&m.add(ue),we>x&&(x=we,p=ue,v=Se)}}if(p!==-1&&v&&h+v.capturedFaces.length>=f)return p;let d=-1,_=-1,g=0,y=-1,E=0;const M=new Set;for(let ce=0;ce<a.length;ce++){const ue=a[ce].id;if(ue===r)continue;const Se=c[ue]||0,we=Rs(i,t,ue);for(let W=0;W<we.length;W++){const te=we[W],oe=pt(i,t,n,ue,[te]);if(oe.capturedFaces.length!==0&&(M.add(te),Se+oe.capturedFaces.length>=f&&(d=te),oe.capturedFaces.length>=2||oe.stolenFaces.length>=1)){const fe=oe.capturedFaces.length*180+oe.stolenFaces.length*260;fe>g&&(g=fe,_=te)}}const D=Rs(i,t,ue);for(const[W,te]of t){if(te!==r||yn(i,W,r,n))continue;const oe=en(i,W,ue,t);if(oe<1)continue;let fe=!1;if(oe>=2){const _e=pt(i,t,n,ue,[W]),H=Se+_e.capturedFaces.length>=f;if(H||_e.capturedFaces.length>=3||_e.stolenFaces.length>=1){fe=!0;const ee=ov(i,t,n,ue,[W],_e.capturedFaces.length,_e.capturedFaces);if(ee!==-1){const pe=(H?6e4:0)+_e.capturedFaces.length*200+_e.stolenFaces.length*280;pe>E&&(E=pe,y=ee)}}}if(!fe){const _e=new Set(D);for(const H of i.vertexNeighbors[W])!t.has(H)&&en(i,H,ue,t)>=1&&_e.add(H);for(const H of _e){const ee=pt(i,t,n,ue,[W,H]),pe=Se+ee.capturedFaces.length>=f;if(pe||ee.capturedFaces.length>=4){const he=pt(i,t,n,ue,[H]).capturedFaces.length;if(!pe&&ee.capturedFaces.length<he+3)continue;const ne=(pe?5e4:0)+ee.capturedFaces.length*180+ee.stolenFaces.length*240;M.add(H),ne>g&&(g=ne,_=H)}}}}const P=Tl(i,t,n,ue,e,null,110);if(P&&(P.sim.capturedFaces.length>=3||P.sim.stolenFaces.length>=1||Se+P.sim.capturedFaces.length>=f)){const te=(Se+P.sim.capturedFaces.length>=f?4e4:0)+P.sim.capturedFaces.length*170+P.sim.stolenFaces.length*250;M.add(P.v1),M.add(P.v2);const oe=en(i,P.v1,r,t)*2+en(i,P.v1,ue,t),fe=en(i,P.v2,r,t)*2+en(i,P.v2,ue,t),_e=oe>=fe?P.v1:P.v2;te>g&&(g=te,_=_e)}}if(d!==-1)return d;if(y!==-1&&(E>=6e4||!v||x<E*.95))return y;if(p!==-1&&v&&(v.capturedFaces.length>=2||v.stolenFaces.length>=1)&&x>=120)return _!==-1&&o===1&&g>x*1.4&&!m.has(_)?_:p;if(o>=2){const ce=Tl(i,t,n,r,e,m,120);if(ce&&(ce.sim.capturedFaces.length>=3||ce.sim.stolenFaces.length>=1||h+ce.sim.capturedFaces.length>=f)&&ce.score>=380&&(!v||ce.score>x*1.8)){const ue=en(i,ce.v1,r,t),Se=en(i,ce.v2,r,t);return ue>=Se?ce.v1:ce.v2}}const S=Ca(i,t,n,r),w=t.size/i.vertexCount;let b=0,T=0;for(const ce of n.values())ce===r&&b++;for(const ce of t.values())ce===r&&T++;const A=u<=2?w>=.85||b===0:w>=.85;if(o>=2){let ce=-1,ue=0;for(const[Se,we]of t){if(we===r||yn(i,Se,we,n)||en(i,Se,r,t)<2)continue;const D=pt(i,t,n,r,[Se]);if(D.capturedFaces.length===0)continue;const P=h+D.capturedFaces.length>=f,W=D.capturedFaces.length>=2||D.stolenFaces.length>=1;if(!P&&!W&&!A)continue;const te=Lr(i,D,e)-20;te>=100&&te>ue&&(ue=te,ce=Se)}if(ce!==-1&&(!v||ue>x*1.15))return ce}if(_!==-1&&g>=340&&!m.has(_)&&(!v||x<g*.85))return _;if(p!==-1&&x>=95)return p;if(b===0&&T<5&&t.size<i.vertexCount*.4){let ce=-1,ue=-1/0;for(const Se of S){if(!Se.canDirectCapture||Se.vulnOppVerts.length>0||Se.freeVerts.length===0)continue;const we=Se.freeVerts.filter(P=>!m.has(P));if(we.length===0)continue;let D=(Se.isPentagon?55:20)+Se.myCount*45-Se.freeVerts.length*10;for(const P of we){const W=en(i,P,r,t);let te=0;for(const fe of i.vertexNeighbors[P]){const _e=t.get(fe);_e!==void 0&&_e!==r&&te++}const oe=D+W*25-te*14+(e.rng||Math.random)()*1;oe>ue&&(ue=oe,ce=P)}}if(ce!==-1)return ce}const C=[];for(let ce=0;ce<i.vertexCount;ce++)!t.has(ce)&&!m.has(ce)&&C.push(ce);if(C.length===0){if(p!==-1)return p;for(let ce=0;ce<i.vertexCount;ce++)if(!t.has(ce))return ce;return Ra(i,t,n,r,o,!0)}if(C.length===1)return C[0];const L=i.vertexCount<=100?12:i.vertexCount<=220?10:8,R=C.map(ce=>{let ue=0,Se=0;const we=i.vertexNeighbors[ce];for(let W=0;W<we.length;W++){const te=t.get(we[W]);te===r?ue++:te!==void 0&&Se++}let D=ue*20+Se*18+(ue>=2?28:0)+(Se>=2?26:0);M.has(ce)&&(D+=32);const P=i.vertexToFaces[ce];for(let W=0;W<P.length;W++){const te=P[W];if(n.has(te))continue;const oe=i.faceVertices[te];let fe=0,_e=0;for(let H=0;H<oe.length;H++){const ee=t.get(oe[H]);ee===r?fe++:ee!==void 0&&_e++}if(fe>=oe.length-2&&_e===0?D+=44:fe>0&&_e===0?D+=22+fe*7:_e>=oe.length-1&&fe===0?D+=28:fe===0&&_e===0&&(D+=12),i.faceIsPentagon[te]&&Pr(te,s)){const{ownAdjacent:H}=Aa(i,te,r,n);H===0&&_e===0?D+=14:H>=2&&(D-=40)}}return D+=(e.rng||Math.random)()*2,{v:ce,prior:D}}).sort((ce,ue)=>ue.prior-ce.prior),I=R.slice(0,Math.min(L,R.length)),U=I.map(ce=>ce.v),V=new Int8Array(i.vertexCount).fill(-1);for(const[ce,ue]of t)V[ce]=ue;const j=new Int8Array(i.faceCount).fill(-1);for(const[ce,ue]of n)j[ce]=ue;const O=new Uint8Array(i.faceCount);for(let ce=0;ce<i.faceCount;ce++)i.faceIsPentagon[ce]&&(O[ce]=Pr(ce,s)?1:0);const G=Int16Array.from(c.length?c:new Array(u).fill(0)),F=new Uint8Array(i.faceCount),$=new Int32Array(i.faceCount),q=e.rng||Math.random,J=i.vertexCount<=100?36:i.vertexCount<=220?18:8,re=Math.min(i.vertexCount,120),le=Math.max(3,o),z=Date.now(),K=Math.max(20,Math.min(100,e.budgetMs||75)),Z=!e.deterministic,de=new Float64Array(U.length),ye=new Int32Array(U.length);for(let ce=0;ce<J&&!(Z&&ce>=6&&Date.now()-z>K);ce++)for(let ue=0;ue<U.length;ue++){const Se=U[ue],we=V.slice(),D=j.slice(),P=O.slice(),W=G.slice(),te=Uo(i,we,D,P,W,r,Se,f,F,$,q);if(te.won){de[ue]+=140,ye[ue]++;continue}const oe=[];for(let he=0;he<i.vertexCount;he++)we[he]===-1&&oe.push(he);for(let he=oe.length-1;he>0;he--){const ne=Math.floor(q()*(he+1)),Pe=oe[he];oe[he]=oe[ne],oe[ne]=Pe}let fe=r,_e=Math.max(0,o-1+te.bonus),H=0,ee=-1;for(let he=0;he<re&&H<oe.length;he++){for(_e<=0&&(fe=(fe+1)%u,_e=le);H<oe.length&&we[oe[H]]!==-1;)H++;if(H>=oe.length)break;const ne=oe[H++],Pe=Uo(i,we,D,P,W,fe,ne,f,F,$,q);if(_e=Math.max(0,_e-1+Pe.bonus),Pe.won){ee=fe;break}}if(ee===-1)for(let he=0;he<16;he++){let ne=!1;for(let Pe=0;Pe<u&&!ne;Pe++){const ve=(fe+Pe)%u;for(let Ae=0;Ae<i.faceCount;Ae++){if(D[Ae]!==-1)continue;const be=i.faceVertices[Ae];let me=0,Te=-1;for(let Ie=0;Ie<be.length;Ie++)we[be[Ie]]===ve?me++:Te=be[Ie];if(me===be.length-1&&Te!==-1){const Ie=we[Te];if(Ie!==-1){let De=!1;const ge=i.vertexToFaces[Te];for(let B=0;B<ge.length;B++)if(D[ge[B]]===Ie){De=!0;break}if(De)continue}Uo(i,we,D,P,W,ve,Te,f,F,$,q).won&&(ee=ve),fe=(ve+1)%u,ne=!0;break}}}if(!ne||ee!==-1)break}let pe=0;if(ee===r)pe=100;else if(ee!==-1)pe=-100;else{const he=W[r];let ne=0;for(let ve=0;ve<u;ve++)ve!==r&&W[ve]>ne&&(ne=W[ve]);const Pe=he-ne;pe=Pe*5+(Pe>0?45:Pe<0?-45:0)}de[ue]+=pe,ye[ue]++}const Y=.08;let Be=0,Ce=-1/0;for(let ce=0;ce<U.length;ce++){const Se=(ye[ce]>0?de[ce]/ye[ce]:-1/0)+I[ce].prior*Y;Se>Ce&&(Ce=Se,Be=ce)}return U[Be]}function fv({connectivity:i,vertexOwners:e,faceOwners:t,mysteryBoxData:n=null,playerId:s,difficulty:r="medium",movesRemaining:o=1,players:a=[],scores:c=[],rng:u=null,budgetMs:f=75}){const h=Lt(i);if(!h)return-1;const l={vertexOwners:e,faceOwners:t,mysteryBoxData:n,playerId:s,movesRemaining:Math.max(1,o),players:a,scores:c,playerCount:a.length||c.length||2,rng:typeof u=="function"?u:Math.random,deterministic:typeof u=="function",budgetMs:f};return r==="easy"?av(h,l):r==="medium"?cv(h,l):lv(h,l)}const Fo=new WeakMap;function Uf(i){if(!i||!i.faces||!i.vertices)return{faceLabels:[],vertexLabels:[]};if(Fo.has(i))return Fo.get(i);let e=0,t=0;const n=i.faces.map(a=>a.type==="pentagon"||a.indices.length===5?(e++,`P${String(e).padStart(2,"0")}`):(t++,`H${String(t).padStart(2,"0")}`)),s=String(i.vertices.length).length,r=i.vertices.map((a,c)=>`V${String(c).padStart(s,"0")}`),o={faceLabels:n,vertexLabels:r};return Fo.set(i,o),o}function Jn(i,e){if(e==null||e<0)return"";const{faceLabels:t}=Uf(i);return t[e]||`T${e}`}function Pa(i,e){if(e==null||e<0)return"";const{vertexLabels:t}=Uf(i);return t[e]||`V${e}`}function Ir(i,e,t,n){const s=Lt(i);return s?yn(s,e,t,n):!1}function Ff(i,e,t,n){const s=Lt(i);return s?pt(s,e,t,n,[]):{capturedFaces:[],capturedComponents:[],stolenFaces:[],stolenPucks:0,pentagonsCaptured:[]}}function Of(i,e,t=1){const n=Math.max(0,e-i),s=Math.min(n,t),r=Math.max(0,t-s);return{newMaxMoves:e-s,appliedNow:s,carryover:r}}function Bf(i,e=0){const t=Math.min(Math.max(0,e),Math.max(0,i-1));return{maxMoves:Math.max(1,i-t),appliedPenalty:t,remainingPenalty:Math.max(0,e-t)}}function uv(i,e,t){const n=Lt(i);if(!n)return!1;for(let s=0;s<n.faceCount;s++){if(t.has(s))continue;const r=n.faceVertices[s],o=new Map;for(let a=0;a<r.length;a++){const c=r[a];if(e.has(c)){const u=e.get(c);o.set(u,(o.get(u)||0)+1)}}for(const[a,c]of o)if(c===r.length-1){const u=r.find(f=>e.get(f)!==a);if(u!==void 0&&e.has(u)){const f=e.get(u);if(!yn(n,u,f,t))return!0}}}return!1}function Fs(i,e,t,n){const s=Lt(i);if(!s)return{emptyVertices:[],stealableVertices:[],hasAnyMove:!1};const r=[],o=[];for(let a=0;a<s.vertexCount;a++)if(!e.has(a))r.push(a);else{const c=e.get(a);c!==n&&!yn(s,a,c,t)&&o.push(a)}return{emptyVertices:r,stealableVertices:o,hasAnyMove:r.length>0||o.length>0}}function rs(i,e,t,n,s,r=0){const o=Lt(i);if(!o)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};const a=Math.floor(o.faceCount/s)+1;for(let v=0;v<n.length;v++)if(n[v]>=a)return{isGameOver:!0,winnerId:v,tiePlayers:[],reason:"majority"};const c=t.size===o.faceCount,u=e.size===o.vertexCount,f=r>=s;let h=!1,l=null;if(c?(h=!0,l="all_faces"):f?(h=!0,l="no_moves"):u&&!uv(i,e,t)&&(h=!0,l="board_full"),!h)return{isGameOver:!1,winnerId:-1,tiePlayers:[],reason:null};let p=-1,x=[];return n.forEach((v,m)=>{v>p?(p=v,x=[m]):v===p&&x.push(m)}),x.length===1?{isGameOver:!0,winnerId:x[0],tiePlayers:[],reason:l}:{isGameOver:!0,winnerId:-1,tiePlayers:x,reason:l}}function kf({hasOpponentPucks:i=!0,rng:e=Math.random}={}){const t=e();if(t<.36){const n=Math.floor(e()*3)+1;return{type:"BONUS",moveDelta:n,message:`+${n} MOVE${n>1?"S":""}!`,color:"#00FF66"}}if(t<.52){const n=e()<.6?1:2;return{type:"PENALTY",moveDelta:-n,message:`-${n} MOVE${n>1?"S":""}!`,color:"#FF8800"}}return t<.68?{type:"BOMB",moveDelta:0,message:"BOMB!",color:"#FF2222"}:t<.84?{type:"NUKE",moveDelta:0,message:"NUKE READY!",color:"#FF00FF"}:i?{type:"TORPEDO",moveDelta:0,message:"TORPEDO!",color:"#00EEFF"}:{type:"BONUS",moveDelta:1,message:"+1 MOVE!",color:"#00FF66"}}function La(i,e,t,n){const s=Lt(i);if(!s||e<0||e>=s.faceCount)return{removedVertices:[],unclaimedFaces:[],scoreDeltas:new Map};const r=s.faceVertices[e],o=[],a=new Set([e]);for(let f=0;f<r.length;f++){const h=r[f];t.has(h)&&o.push(h);const l=s.vertexToFaces[h];for(let p=0;p<l.length;p++)a.add(l[p])}const c=[],u=new Map;for(const f of a)if(n.has(f)){const h=n.get(f);c.push({faceIdx:f,prevOwner:h}),u.set(h,(u.get(h)||0)-1)}return{removedVertices:o,unclaimedFaces:c,scoreDeltas:u}}function aa(i,e,t,n,s=Math.random){const r=Lt(i);if(!r)return null;const o=[];for(const[f,h]of e)h!==n&&o.push({vertexIdx:f,victimId:h});if(o.length===0)return null;const a=o[Math.floor(s()*o.length)],c=[],u=r.vertexToFaces[a.vertexIdx];for(let f=0;f<u.length;f++){const h=u[f];t.get(h)===a.victimId&&c.push({faceIdx:h,prevOwner:a.victimId})}return{vertexIdx:a.vertexIdx,victimId:a.victimId,unclaimedFaces:c}}function zf(i,e,t,n){const s=Lt(i);if(!s)return{faceIdx:-1,score:-1/0,enemyTiles:0,enemyPucks:0,worthFiring:!1};let r=0,o=-1/0,a=0,c=0;for(let h=0;h<s.faceCount;h++){const l=La(i,h,e,t);let p=0,x=0,v=0;for(const{prevOwner:d}of l.unclaimedFaces)d===n?p-=140:(p+=110,x++);for(const d of l.removedVertices)e.get(d)===n?p-=20:(p+=18,v++);const m=t.get(h);m!==void 0&&m!==n&&(p+=25),p>o&&(o=p,r=h,a=x,c=v)}const u=e.size/s.vertexCount,f=a>=2&&o>=120||o>=110&&(a>=1||c>=3)||u>=.75&&o>=55;return{faceIdx:r,score:o,enemyTiles:a,enemyPucks:c,worthFiring:f}}const xr=1e5,Es=[86,64,46,32,20,10,4,1.8,.8,.3,.1,0,0,0,0],di=Float64Array.from({length:80},(i,e)=>.86**e);function Wn(i,e){return{size:e,get:t=>i[t]<0?void 0:i[t],has:t=>i[t]>=0}}function hv(i,e,t){var a;const n=new Int8Array(e.vertexCount).fill(-1),s=new Int8Array(e.faceCount).fill(-1),r=new Uint8Array(e.vertexCount),o=new Int16Array(t);for(const[c,u]of i.vertexOwners)n[c]=u;for(const[c,u]of i.faceOwners){s[c]=u,o[u]++;for(const f of e.faceVertices[c])n[f]===u&&(r[f]=1)}return((a=i.scores)==null?void 0:a.length)===t&&o.set(i.scores),{vertices:n,faces:s,locked:r,scores:o,filled:i.vertexOwners.size,claimed:i.faceOwners.size,reward:0,hash:0,first:-1,value:0,terminal:!1}}function dv(i,e,t){const n=i.graph,s=Int32Array.from(n.faceVertices,(_,g)=>g);function r(_){for(;s[_]!==_;)s[_]=s[s[_]],_=s[_];return _}for(let _=0;_<n.vertexCount;_++){if(!e.locked[_]||e.vertices[_]===t)continue;const g=n.vertexToFaces[_];for(let y=1;y<g.length;y++)s[r(g[y])]=r(g[0])}const o=new Map;for(let _=0;_<n.faceCount;_++){const g=r(_);o.has(g)||o.set(g,[]),o.get(g).push(_)}const a=[],c=new Set,u=new Uint8Array(n.faceCount);function f(_){if(_.length<2||_.length>=n.faceCount/2)return;let g=0;for(const y of _)u[y]=1,e.faces[y]!==t&&g++;if(g>=2||g&&_.some(y=>e.faces[y]>=0&&e.faces[y]!==t)){const y=new Set;let E=0;for(const M of _){for(const S of n.faceNeighbors[M])if(!u[S.neighbor])for(const w of[S.v1,S.v2])y.has(w)||(y.add(w),e.vertices[w]!==t&&(E+=e.vertices[w]<0?1:2));if(E>8)break}if(E>0&&E<=8){const M=[..._].sort((S,w)=>S-w).join(",");c.has(M)||(c.add(M),a.push({player:t,region:_,rim:[...y],rank:g*di[E]}))}}for(const y of _)u[y]=0}for(const[_,g]of o){if(f(g),g.length>=n.faceCount/2)continue;const y=new Set;for(const E of g)for(const M of n.faceNeighbors[E]){const S=r(M.neighbor);S!==_&&y.add(S)}for(const E of y)E>_&&f(g.concat(o.get(E)));if(g.length===1){const E=n.faceNeighbors[g[0]];for(let M=0;M<E.length;M++){const S=r(E[M].neighbor),w=r(E[(M+1)%E.length].neighbor);S!==w&&_<S&&_<w&&f(g.concat(o.get(S),o.get(w)))}y.size===E.length&&f(g.concat(...[...y].map(M=>o.get(M))))}}const h=new Uint8Array(n.vertexCount);for(let _=0;_<h.length;_++)for(const g of n.vertexNeighbors[_])e.vertices[g]===t&&h[_]++;const l=[],p=new Uint8Array(n.vertexCount),x=Wn(e.vertices,e.filled),v=Wn(e.faces,e.claimed);let m=Math.min(160,Math.floor(14e3/n.faceCount)+12);function d(_,g){if(m<=0||e.vertices[_]===t||e.locked[_]||p[_]||(g+=e.vertices[_]<0?1:2,g>5))return;if(l.push(_),p[_]=1,l.length===1?h[_]>=2:h[_]&&_>l[0]){m--;const E=pt(n,x,v,t,l);for(const M of E.capturedComponents)f(M)}if(g<5&&(l.length===1||!h[_]))for(const E of n.vertexNeighbors[_])d(E,g);l.pop(),p[_]=0}for(let _=0;_<h.length&&m>0;_++)h[_]&&d(_,0);return a.sort((_,g)=>g.rank-_.rank),a.slice(0,14)}function pv(i,e,t){const n=i.faceCount,s=n+1,r=s+1,o=new Int32Array(r).fill(-1),a=[],c=[],u=[],f=[],h=[];function l(y,E,M,S){const w=a.length;return a.push(E,y),c.push(o[y],o[E]),u.push(M,S),o[y]=w,o[E]=w+1,w}const p=e.vertices.map((y,E)=>y===t?e.locked[E]?0:1:y<0?10:32);for(let y=0;y<i.faceCount;y++){for(const{neighbor:E,v1:M,v2:S}of i.faceNeighbors[y]){if(E<=y)continue;const b=[M,S].some(T=>e.locked[T]&&e.vertices[T]!==t)?8192:p[M]+p[S]+1;l(y,E,b,b)}h.push(l(n,y,e.faces[y]<0?5:e.faces[y]===t?0:14,0)),f.push(l(y,s,0,0))}const x=Int32Array.from(u),v=new Int32Array(u.length),m=new Int32Array(r),d=new Int32Array(r),_=new Int32Array(r);function g(y,E){if(y===s)return E;for(;d[y]!==-1;){const M=d[y],S=a[M];if(v[M]&&m[S]===m[y]+1){const w=g(S,Math.min(E,v[M]));if(w)return v[M]-=w,v[M^1]+=w,w}d[y]=c[M]}return 0}return function(E,M,S){v.set(x);for(let b=0;b<M;b++)v[h[E[b]]]=8192;for(let b=S;b<E.length;b++)v[f[E[b]]]=8192;let w=0;for(;w<8192;){m.fill(-1),m[n]=0;let b=0,T=0;for(_[T++]=n;b<T;){const C=_[b++];for(let L=o[C];L!==-1;L=c[L]){const R=a[L];v[L]&&m[R]<0&&(m[R]=m[C]+1,_[T++]=R)}}if(m[s]<0)return E.filter(C=>m[C]>=0);d.set(o);let A;do A=g(n,8192),w+=A;while(A&&w<8192)}return[]}}function mv(i,e){var v;const{graph:t,connectivity:n}=i,s=n.vertices;if(!Number.isFinite((v=s[0])==null?void 0:v.x))return;const r=t.faceVertices.map(m=>{let d=0,_=0,g=0;for(const E of m)d+=s[E].x,_+=s[E].y,g+=s[E].z;const y=Math.hypot(d,_,g)||1;return[d/y,_/y,g/y]}),o=Array.from({length:t.faceCount},(m,d)=>d),a=new Float64Array(t.faceCount),c=Math.ceil(t.faceCount/2)-1,u=Math.max(1,Math.ceil(t.faceCount/(t.faceCount>100?14:42))),f=[i.me,i.next],h=f.map(m=>pv(t,e,m)),l=[[],[]],p=[new Set,new Set],x=new Uint8Array(t.vertexCount);for(let m=0;m<r.length;m+=u){const[d,_,g]=r[m];for(let y=0;y<r.length;y++){const E=r[y];a[y]=E[0]*d+E[1]*_+E[2]*g}o.sort((y,E)=>a[E]-a[y]||y-E);for(let y=0;y<f.length;y++){const E=f[y];for(const M of[.13,.55]){const S=h[y](o,Math.max(1,Math.floor(c*M)),c);if(S.length<2)continue;const w=S.sort((L,R)=>L-R).join(",");if(p[y].has(w))continue;p[y].add(w),x.fill(0);let b=0,T=0;for(const L of S){for(const R of t.faceVertices[L])x[R]++;e.faces[L]!==E&&(b++,e.faces[L]>=0&&T++)}const A=[];let C=0;for(let L=0;L<x.length;L++)!x[L]||x[L]===t.vertexToFaces[L].length||(A.push(L),e.vertices[L]!==E&&(C+=e.vertices[L]<0?1:2));C>0&&C<di.length&&b>1&&l[y].push({player:E,region:S,rim:A,rank:(b+1.4*T)*di[C]})}}}for(const m of l)m.sort((d,_)=>_.rank-d.rank),i.targets.push(...m.slice(0,20))}function gv(i,e,t,n){const s=i.graph,r=new Float64Array(s.vertexCount);if(i.count!==2||!t)return r;const o=new Int8Array(s.vertexCount),a=new Int32Array(s.faceCount),c=new Int32Array(s.faceCount),u=new Int32Array(s.faceCount),f=new Float64Array(s.faceCount),h=new Float64Array(s.faceCount),l=new Float64Array(s.vertexCount);for(let p=0;p<l.length;p++)for(const x of s.vertexToFaces[p])for(const v of s.faceVertices[x])e.vertices[v]>=0&&(l[p]+=(e.vertices[v]===i.me?1:-1)*.022);for(let p=0;p<n;p++){for(let v=0;v<h.length;v++)h[v]=(t()-.5)*.55;const x=(t()-.5)*.28;for(let v=0;v<o.length;v++){const m=e.vertices[v];if(m>=0&&(e.locked[v]||t()<.91)){o[v]=m;continue}let d=.5+x+l[v];for(const _ of s.vertexToFaces[v])d+=h[_];o[v]=t()<d?i.me:i.next}for(const v of[i.me,i.next]){a.fill(-1);for(let m=0;m<s.faceCount;m++){if(a[m]>=0)continue;c[0]=m,a[m]=m;let d=0,_=1,g=0;for(;d<_;){const y=c[d++];e.faces[y]!==v&&(g+=e.faces[y]<0?1:1.65);for(const{neighbor:E,v1:M,v2:S}of s.faceNeighbors[y])a[E]>=0||o[M]===v&&o[S]===v||(a[E]=m,c[_++]=E)}u[m]=_,f[m]=_<s.faceCount/2?g:0}for(let m=0;m<o.length;m++){if(o[m]!==v||e.vertices[m]>=0)continue;const d=s.vertexToFaces[m];if(d.length!==3)continue;const _=a[d[0]],g=a[d[1]],y=a[d[2]];if(_===g&&_===y||u[_]+(g===_?0:u[g])+(y===_||y===g?0:u[y])<s.faceCount/2)continue;const M=f[_]+(g===_?0:f[g])+(y===_||y===g?0:f[y]);r[m]+=Math.min(10,M)}}}for(let p=0;p<r.length;p++)r[p]=Math.min(210,150*r[p]/n);return r}function vv(i,e,t,n){const s=i.playerId,r=new Float64Array(n),o=(s+1)%n,a=Math.max(...Array.from(t.scores,(l,p)=>p===s?0:l));for(let l=0;l<n;l++)r[l]=l===s?1:-(n===2?1:.38+(t.scores[l]===a?.2:0)+(l===o?.12:0));const c=e.faceIsPentagon.map((l,p)=>l&&(!i.mysteryBoxData||i.mysteryBoxData.has(p)&&i.mysteryBoxData.get(p)!==!1)),u=new Int32Array(e.vertexCount*n*2);let f=2435257005;for(let l=0;l<u.length;l++)f^=f<<13,f^=f>>>17,f^=f<<5,u[l]=f;const h=Float64Array.from(e.vertexNeighbors,()=>{var l;return(((l=i.rng)==null?void 0:l.call(i))??.5)*.12});return{graph:e,connectivity:i.connectivity,me:s,next:o,count:n,weights:r,box:c,noise:h,salt:u,majority:Math.floor(e.faceCount/n)+1,targets:[],pending:[]}}function wl(i,e,t,n){const{graph:s,weights:r,count:o}=i,{vertices:a,faces:c,locked:u}=e;let f=e.reward;n&&n.fill(0);for(let v=0;v<o;v++)f+=r[v]*(e.scores[v]*155+(e.scores[v]?55:0));for(let v=0;v<a.length;v++){const m=a[v];m>=0&&(f+=r[m]*(u[v]?15:7)),n&&(n[v]=m<0?r[t]*7:-r[m]*7)}const h=new Uint8Array(o),l=new Uint8Array(o);for(let v=0;v<c.length;v++){if(c[v]>=0)continue;h.fill(0),l.fill(0);const m=s.faceVertices[v];let d=0,_=0;for(const g of m)a[g]<0||(d++,h[a[g]]++,u[g]&&(l[a[g]]++,_++));for(let g=0;g<o;g++){if(l[g]<_)continue;const y=m.length+d-2*h[g],E=r[g]*(i.box[v]?1.37:1);if(f+=E*(Es[y]+(l[g]?62:0)),!n)continue;const M=E*(Es[Math.max(0,y-1)]-Es[y]),S=E*(Es[y+1]-Es[y]);for(const w of m){const b=a[w];n[w]+=(b<0?t===g:b!==g)?M:S}}}const p=new Float64Array(o),x=n?[]:null;for(const{player:v,rim:m,region:d}of i.targets){let _=0;for(const S of m)if(a[S]!==v&&(_+=u[S]?di.length:a[S]<0?1:2,_>=di.length))break;if(!_||_>=di.length)continue;let g=0,y=0;for(const S of d)c[S]!==v&&(g++,c[S]>=0&&y++);if(!g)continue;const E=(v===i.me?73:52)*(g-1+1.4*y)+(g+e.scores[v]>=i.majority?370:0),M=di[_]*E;p[v]=Math.max(p[v],M),x&&x.push({player:v,rim:m,potential:M})}for(let v=0;v<o;v++)f+=r[v]*p[v];if(x){const v=new Uint8Array(s.vertexCount),m=new Float64Array(s.vertexCount);for(const d of[i.me,i.next])if(!(p[d]<=0)){m.fill(0);for(const{player:_,rim:g,potential:y}of x)if(!(d!==_||y<.86**2*p[d])){for(const E of g)v[E]=1;for(let E=0;E<a.length;E++){const M=a[E],S=M<0?t===d:M!==d,w=v[E]?S?y/.86:y*.86:y;w>m[E]&&(m[E]=w)}for(const E of g)v[E]=0}for(let _=0;_<a.length;_++)n[_]+=r[d]*(m[_]-p[d])}}return f}function _v(i,e,t,n){const s=i.graph;e.faces=e.faces.slice(),e.locked=e.locked.slice(),e.scores=e.scores.slice();for(const r of t.capturedComponents){for(const o of r){const a=e.faces[o];a>=0?e.scores[a]--:e.claimed++,e.scores[n]++,e.faces[o]=n;for(const c of s.faceVertices[o])e.vertices[c]<0&&e.filled++,e.vertices[c]=n,e.locked[c]=1;if(i.box[o]&&a<0){let c=1;for(const{neighbor:u}of s.faceNeighbors[o]){const f=e.faces[u];f>=0&&(c+=f===n?1:-1)}e.reward+=i.weights[n]*(135-29*c)}}if(e.scores[n]>=i.majority)break}}function Oo(i,e,t,n,s,r=!1){const o=i.graph,a=t===i.me?1:-1,c=new Float64Array(o.vertexCount);let u=[e];for(let f=0;f<n;f++){const h=[],l=new Set;for(const p of u){if(p.terminal){h.push(p);continue}const x=wl(i,p,t,c),v=[],m=p.filled>.9*o.vertexCount?25:125,d=Wn(p.vertices,p.filled),_=Wn(p.faces,p.claimed);for(let y=0;y<o.vertexCount;y++){const E=p.vertices[y];if(E===t||p.locked[y])continue;const M=(t*2+ +(E>=0))*o.vertexCount+y,S=p.hash^i.salt[M];if(l.has(S))continue;let w=null;if(E<0){let A=0;for(const C of o.vertexNeighbors[y])p.vertices[C]===t&&A++;if(A>=2||p===e&&i.pending[t]){const C=pt(o,d,_,t,[y]);C.capturedFaces.length&&(w=C)}}const b=E<0?i.influence[y]:-m,T=a*(x+c[y])+b+i.noise[y];v.push({v:y,old:E,hash:S,capture:w,estimated:T})}v.sort((y,E)=>E.estimated-y.estimated);const g=Math.max(8,s+3);for(let y=0;y<v.length;y++){const{v:E,old:M,hash:S,capture:w,estimated:b}=v[y];if(y>=g&&!w&&!(M>=0&&n-f>=2&&o.vertexNeighbors[E].filter(A=>p.vertices[A]===t).length>=2))continue;l.add(S);const T={...p,vertices:p.vertices.slice(),hash:S,first:r&&f===0?E:p.first};if(T.vertices[E]=M<0?t:-1,T.filled+=M<0?1:-1,T.reward+=a*(M<0?i.influence[E]:-m),w&&_v(i,T,w,t),T.value=w?wl(i,T,t,null):a*b,T.scores[t]>=i.majority)T.value=a*(xr-f*20)+.001*T.value,T.terminal=!0;else if(T.filled===o.vertexCount||T.claimed===o.faceCount){const A=rs(i.connectivity,Wn(T.vertices,T.filled),Wn(T.faces,T.claimed),T.scores,i.count);A.isGameOver&&(T.value=A.winnerId<0?0:A.winnerId===i.me?xr:-xr,T.terminal=!0)}T.value+=a*i.noise[E]*.01,h.push(T)}}if(!h.length||(h.sort((p,x)=>a*(x.value-p.value)),u=h.slice(0,s),u[0].value*a>xr/2))break}return u}function xv(i,e,t){const n=i.graph,s=i.me,r=Wn(e.vertices,e.filled),o=Wn(e.faces,e.claimed),a=new Set;let c=-1,u=-1/0;function f(h){let l=0;const p=[];for(const _ of h)if(e.vertices[_]!==s){if(e.locked[_]||(l+=e.vertices[_]<0?1:2,l>t))return;p.push(_)}if(!p.length)return;const x=p.sort((_,g)=>_-g).join(",");if(a.has(x))return;a.add(x);const v=pt(n,r,o,s,p);let m=e.scores[s],d=0;for(const _ of v.capturedComponents){m+=_.length;for(const g of _)d+=i.box[g];if(m>=i.majority){const g=-10*d-l;g>u&&(u=g,c=p.find(y=>e.vertices[y]>=0)??p[0]);return}}}for(let h=0;h<n.faceCount;h++)e.faces[h]!==s&&f(n.faceVertices[h]);for(const h of i.targets)h.player===s&&f(h.rim);return c}function yv(i){var d,_,g,y;const e=Lt(i.connectivity);if(!e)return-1;const t=((d=i.players)==null?void 0:d.length)||((_=i.scores)==null?void 0:_.length)||2,n=hv(i,e,t),s=vv(i,e,n,t);let r=-1;for(let E=0;E<e.vertexCount;E++)if(!n.locked[E]&&n.vertices[E]!==s.me){r=E;break}if(r<0)return-1;for(const E of[s.me,s.next])s.targets.push(...dv(s,n,E)),s.pending[E]=pt(e,i.vertexOwners,i.faceOwners,E).capturedFaces.length>0;mv(s,n);const o=Math.max(1,i.movesRemaining||1),a=xv(s,n,o);if(a>=0)return a;const c=Math.min(1,Math.max(.14,(i.budgetMs??100)/100)*Math.min(1,135/e.vertexCount)*Math.min(1,3/t));s.influence=gv(s,n,i.rng,Math.max(32,Math.round(176*c)));const u=Math.max(4,Math.round(16*c)),f=Math.min(o,e.vertexCount<=200?4:3),h=Oo(s,n,s.me,f,u,!0);if(h[0].first<0)return r;if(h[0].terminal||o>f)return h[0].first;const l=Math.max(2,Math.round(7*c)),p=Math.max(2,Math.round(4*c)),x=Math.max(1,Math.min(4,(i.movesPerTurn||Math.max(3,o))-(((y=(g=i.players)==null?void 0:g[s.next])==null?void 0:y.nextTurnPenalty)||0)));let v=-1/0,m=h[0].first;for(const E of h.slice(0,l)){let M=E.value;if(!E.terminal){const S=Oo(s,E,s.next,x,p)[0];if(S.terminal||t>2)M=S.value;else{const w=Oo(s,S,s.me,x,p)[0];M=.1*E.value+.42*S.value+.48*w.value}}M>v&&(v=M,m=E.first)}return m}const Mv=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:yv},Symbol.toStringTag,{value:"Module"})),Dr=40,Sv=.8,Al=.16,bv=.6,Cl=.6,Ev=2,Rl=6,Tv=10,wv=16,Av=6,Cv=5,Rv=12,Pv=.15,Lv=400,Bo=3,Iv=8,Pl=new WeakMap;function Dv(i){let e=Pl.get(i);if(e)return e;const t=Lt(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,r=new Int32Array(s+1);let o=0;for(let d=0;d<s;d++)r[d]=o,o+=t.faceVertices[d].length;r[s]=o;const a=new Int16Array(o),c=new Uint8Array(s),u=new Uint8Array(s);for(let d=0;d<s;d++){const _=t.faceVertices[d];c[d]=_.length,u[d]=t.faceIsPentagon[d];for(let g=0;g<_.length;g++)a[r[d]+g]=_[g]}const f=new Int16Array(n*3).fill(-1),h=new Int16Array(n*3).fill(-1);for(let d=0;d<n;d++){const _=t.vertexToFaces[d],g=t.vertexNeighbors[d];for(let y=0;y<3&&y<_.length;y++)f[d*3+y]=_[y];for(let y=0;y<3&&y<g.length;y++)h[d*3+y]=g[y]}const l=new Int32Array(s+1);let p=0;for(let d=0;d<s;d++)l[d]=p,p+=t.faceNeighbors[d].length;l[s]=p;const x=new Int16Array(p),v=new Int16Array(p),m=new Int16Array(p);for(let d=0;d<s;d++){const _=t.faceNeighbors[d];for(let g=0;g<_.length;g++)x[l[d]+g]=_[g].neighbor,v[l[d]+g]=_[g].v1,m[l[d]+g]=_[g].v2}return e={V:n,F:s,fOff:r,fV:a,fSize:c,isPent:u,vF:f,vN:h,eOff:l,eN:x,eA:v,eB:m,vis:new Uint8Array(s),queue:new Int16Array(s),pn:0,filled:new Uint8Array(s),totProt:new Uint8Array(s),cnt:null,prot:null,val:null,comp:new Int16Array(n),cc:new Uint8Array(n),stk:new Int16Array(n)},Pl.set(i,e),e}function Nv(i,e){i.pn!==e&&(i.pn=e,i.cnt=new Uint8Array(e*i.F),i.prot=new Uint8Array(e*i.F),i.val=new Float64Array(e))}function Vf(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),tiles:i.tiles.slice(),bon:i.bon.slice(),dirty:i.dirty.slice(),won:i.won}}function Ia(i,e,t,n){const s=i.vF,r=e.fo,o=t*3;return s[o]>=0&&r[s[o]]===n||s[o+1]>=0&&r[s[o+1]]===n||s[o+2]>=0&&r[s[o+2]]===n}function Uv(i,e,t,n,s){let r=0;for(let o=i.eOff[s];o<i.eOff[s+1];o++){const a=e[i.eN[o]];a===n?r++:a>=0&&(t[a]-=Al)}t[n]+=Sv-Al*(1+r)}function Gf(i,e,t,n,s){const r=e.vo;r[n]=t;const o=i.vN;let a=0;for(let S=0;S<3;S++){const w=o[n*3+S];w>=0&&r[w]===t&&a++}if(a<2&&!e.dirty[t])return 0;e.dirty[t]=0;const c=i.F,{eOff:u,eN:f,eA:h,eB:l,vis:p,queue:x}=i,v=e.fo;p.fill(0);const m=c/2;let d=0,_=null;for(let S=0;S<c;S++){if(p[S])continue;const w=d;let b=d;for(x[d++]=S,p[S]=1;b<d;){const A=x[b++];for(let C=u[A];C<u[A+1];C++){const L=f[C];p[L]||r[h[C]]===t&&r[l[C]]===t||(p[L]=1,x[d++]=L)}}const T=d-w;if(T<m){for(let A=w;A<d;A++)if(v[x[A]]!==t){_||(_=[]),_.push(T*4096+w);break}}}if(!_)return 0;_.length>1&&_.sort((S,w)=>(S>>12)-(w>>12)||S-w);const{fOff:g,fV:y,isPent:E}=i;let M=0;for(let S=0;S<_.length;S++){const w=_[S]>>12,b=_[S]&4095;for(let T=b;T<b+w;T++){const A=x[T],C=v[A];if(C!==t){C>=0&&e.tiles[C]--,e.tiles[t]++,v[A]=t,M++;for(let L=g[A];L<g[A+1];L++)r[y[L]]=t;E[A]&&e.box[A]&&(e.box[A]=0,Uv(i,v,e.bon,t,A))}}if(e.tiles[t]>=s){e.won=t;break}}return M&&(e.dirty[t]=1),M}const Hf=new Float64Array(24),Wf=new Float64Array(24);(()=>{const i=[.95,.56,.32,.17,.08,.03,.012,.006,.003],e=[.97,.85,.74,.62,.5,.4,.32,.26,.21,.17,.14];for(let t=0;t<24;t++)Hf[t]=t<i.length?i[t]:.002,Wf[t]=t<e.length?e[t]:.1})();const Ts=new Float64Array(24),ko=new Int32Array(24);function Fv(i,e,t,n){const{V:s,F:r,vF:o,fSize:a}=i,c=e.vo,u=e.fo,f=e.box,h=i.filled,l=i.totProt,p=i.cnt,x=i.prot,v=i.val;h.fill(0),l.fill(0),p.fill(0),x.fill(0);let m=0;for(let g=0;g<s;g++){const y=c[g];if(y<0){m++;continue}const E=g*3,M=o[E],S=o[E+1],w=o[E+2],b=y*r;h[M]++,h[S]++,h[w]++,p[b+M]++,p[b+S]++,p[b+w]++,(u[M]===y||u[S]===y||u[w]===y)&&(x[b+M]++,x[b+S]++,x[b+w]++,l[M]++,l[S]++,l[w]++)}const d=m/t+Ev;for(let g=0;g<t;g++){const y=g*r;Ts.fill(0),ko.fill(0);let E=0;for(let w=0;w<r;w++){if(u[w]>=0)continue;const b=x[y+w];if(l[w]!==b)continue;const T=p[y+w],A=a[w]+h[w]-2*T,C=(b>0?Wf[A]:Hf[A])*(f[w]?1+bv:1);if(T===0){E+=C;continue}ko[A]++,Ts[A]+=C}let M=e.tiles[g]+e.bon[g]+Ts[0]+E,S=0;for(let w=1;w<24;w++){const b=ko[w];if(b===0)continue;const T=w*Cl<1?1:w*Cl,A=S+b*T;if(A<=d)M+=Ts[w];else{let C=0;for(let L=1;L<=b;L++){const R=S+L*T-d;C+=R<=0?1:R>=Rl?0:1-R/Rl}M+=Ts[w]*C/b}S=A}v[g]=M}let _=-1e9;for(let g=0;g<t;g++)g!==n&&v[g]>_&&(_=v[g]);return v[n]-_}function Ov(i,e,t){const n=i.F,{eOff:s,eN:r,eA:o,eB:a,vis:c,queue:u}=i,f=e.vo,h=e.fo;c.fill(0);const l=n/2;let p=0,x=0;for(let v=0;v<n;v++){if(c[v])continue;const m=p;let d=p;for(u[p++]=v,c[v]=1;d<p;){const _=u[d++];for(let g=s[_];g<s[_+1];g++){const y=r[g];c[y]||f[o[g]]===t&&f[a[g]]===t||(c[y]=1,u[p++]=y)}}if(p-m<l)for(let _=m;_<p;_++){const g=h[u[_]];g!==t&&(x+=g>=0?2:1)}}return x}function yr(i,e,t,n,s){const{V:r,vN:o}=i,a=e.vo,{comp:c,cc:u,stk:f}=i;c.fill(-1);let h=0;for(let M=0;M<r;M++){if(a[M]!==t||c[M]>=0)continue;let S=0;for(f[S++]=M,c[M]=h;S>0;){const w=f[--S];for(let b=0;b<3;b++){const T=o[w*3+b];T>=0&&a[T]===t&&c[T]<0&&(c[T]=h,f[S++]=T)}}h++}if(h===0)return[];for(let M=0;M<r;M++){const S=a[M];u[M]=S===t?0:S<0?1:Ia(i,e,M,S)?0:2}const l=(M,S)=>{const w=o[M*3+S];return w>=0?c[w]:-1},p=(M,S)=>l(M,0)===S||l(M,1)===S||l(M,2)===S,x=(M,S)=>{for(let w=0;w<3;w++){const b=l(M,w);if(b>=0&&p(S,b))return!0}return!1},v=[],m=new Set;let d=0;const _=(M,S,w)=>{if(d>=Lv)return;let b=M,T=S,A=w;if(T>=0&&b>T){const V=b;b=T,T=V}if(A>=0&&T>A){const V=T;T=A,A=V}if(T>=0&&b>T){const V=b;b=T,T=V}const C=(b*1024+(T+1))*1024+(A+1);if(m.has(C))return;m.add(C),d++;const L=a[M],R=S>=0?a[S]:0,I=w>=0?a[w]:0;a[M]=t,S>=0&&(a[S]=t),w>=0&&(a[w]=t);const U=Ov(i,e,t);if(a[M]=L,S>=0&&(a[S]=R),w>=0&&(a[w]=I),U>0){const V=w>=0?[M,S,w]:S>=0?[M,S]:[M];v.push({gain:U,cost:u[M]+(S>=0?u[S]:0)+(w>=0?u[w]:0),verts:V})}},g=new Map,y=(M,S,w,b,T)=>{const A=M<S?M*4096+S:S*4096+M;let C=g.get(A);C||g.set(A,C=[]),C.push({a:w,b,cost:T})};for(let M=0;M<r;M++){const S=u[M];if(S===0||S>n)continue;const w=l(M,0),b=l(M,1),T=l(M,2);(w>=0&&(w===b||w===T)||b>=0&&b===T)&&_(M,-1,-1),S<n&&(w>=0&&b>=0&&w!==b&&y(w,b,M,-1,S),w>=0&&T>=0&&w!==T&&y(w,T,M,-1,S),b>=0&&T>=0&&b!==T&&y(b,T,M,-1,S));for(let A=0;A<3;A++){const C=o[M*3+A];if(!(C<0||u[C]===0)){if(C>M&&S+u[C]<=n&&(x(M,C)&&_(M,C,-1),S+u[C]<n))for(let L=0;L<3;L++){const R=l(M,L);if(!(R<0))for(let I=0;I<3;I++){const U=l(C,I);U>=0&&U!==R&&y(R,U,M,C,S+u[C])}}if(n>=3&&S===1&&u[C]===1)for(let L=A+1;L<3;L++){const R=o[M*3+L];R>=0&&u[R]===1&&x(C,R)&&_(C,M,R)}}}}const E=new Map;for(const[M,S]of g){const w=Math.floor(M/4096),b=M%4096;for(let T=0;T<S.length;T++){const A=S[T];A.b<0&&A.cost===1&&(E.has(w)||E.set(w,[]),E.has(b)||E.set(b,[]),E.get(w).push({other:b,v:A.a}),E.get(b).push({other:w,v:A.a}));for(let C=T+1;C<S.length;C++){const L=S[C];A.cost+L.cost>n||A.a===L.a||A.a===L.b||A.b>=0&&(A.b===L.a||A.b===L.b)||A.b>=0&&L.b>=0||(A.b>=0?_(A.a,A.b,L.a):L.b>=0?_(A.a,L.a,L.b):_(A.a,L.a,-1))}}}if(n>=3)for(const[M,S]of E)for(const w of S){const b=w.other;if(b<=M)continue;const T=E.get(b);for(const A of T){const C=A.other;if(C<=b||A.v===w.v)continue;const L=g.get(M*4096+C);if(L)for(const R of L)R.b<0&&R.cost===1&&R.a!==w.v&&R.a!==A.v&&_(w.v,A.v,R.a)}}return v.sort((M,S)=>S.gain-M.gain||M.cost-S.cost||M.verts[0]-S.verts[0]),v.length>s?v.slice(0,s):v}function Ll(i,e,t,n,s){const r=Vf(e);for(let o=0;o<n.length&&r.won<0;o++){const a=n[o];r.vo[a]>=0&&(r.vo[a]=-1),Gf(i,r,t,a,s)}return r}function Xf(i,e,t,n){const s=e.vo[n];return s<0?!0:s!==t&&!Ia(i,e,n,s)}function ca(i,e,t,n,s){const r=Vf(e);return r.vo[n]<0?Gf(i,r,t,n,s):r.vo[n]=-1,r}function es(i,e,t,n){return e.won>=0?e.won===n?Dr:-Dr:Fv(i,e,t,n)}function zo(i,e,t,n,s,r,o,a,c){const{V:u,vF:f,fOff:h,fV:l}=i,p=[],x=e.vo;for(let d=0;d<u;d++){const _=x[d];if(_>=0&&(_===n||Ia(i,e,d,_)))continue;const g=ca(i,e,n,d,r);p.push({v:d,st:g,val:es(i,g,t,n)+(c?c()*1e-6:0),rootV:d,a:d,b:-1})}p.sort((d,_)=>_.val-d.val);const v=Math.min(s,3);let m=p;for(let d=2;d<=v&&m.length>0&&m[0].st.won!==n;d++){const _=[],g=new Set,y=Math.min(o,m.length);for(let E=0;E<y;E++){const M=m[E];if(M.st.won>=0){_.push(M);continue}const S=new Set,w=[],b=A=>{A<0||S.has(A)||(S.add(A),Xf(i,M.st,n,A)&&w.push(A))};for(let A=0;A<p.length&&w.length<a;A++)b(p[A].v);const T=M.v;b(T);for(let A=0;A<3;A++){const C=f[T*3+A];if(!(C<0))for(let L=h[C];L<h[C+1];L++)b(l[L])}for(const A of w){let C=M.a,L=M.b,R=A;if(L<0){if(L=R,R=-1,C>L){const V=C;C=L,L=V}}else{if(C>L){const V=C;C=L,L=V}if(L>R){const V=L;L=R,R=V}if(C>L){const V=C;C=L,L=V}}const I=(C*1024+L)*1024+R;if(g.has(I))continue;g.add(I);const U=ca(i,M.st,n,A,r);_.push({v:A,st:U,val:es(i,U,t,n)+(c?c()*1e-6:0),rootV:M.rootV,a:C,b:L})}}if(_.length===0)break;_.sort((E,M)=>M.val-E.val),m=_}return m}function Bv(i){const{connectivity:e,vertexOwners:t,faceOwners:n,mysteryBoxData:s=null,playerId:r,movesRemaining:o=1,players:a=[],scores:c=[],rng:u=Math.random,budgetMs:f=100}=i,h=Dv(e);if(!h)return-1;const{V:l,F:p}=h,x=a.length?a.map(O=>O.id):Array.from({length:Math.max(2,c.length)},(O,G)=>G);x.includes(r)||x.push(r);for(const O of t.values())x.includes(O)||x.push(O);for(const O of n.values())x.includes(O)||x.push(O);const v=x.length,m=new Map;x.forEach((O,G)=>m.set(O,G));const d=m.get(r),_=Math.floor(p/Math.max(1,a.length||v))+1;Nv(h,v);const g={vo:new Int8Array(l).fill(-1),fo:new Int8Array(p).fill(-1),box:new Uint8Array(p),tiles:new Int16Array(v),bon:new Float64Array(v),dirty:new Uint8Array(v),won:-1};for(const[O,G]of t){const F=m.get(G);F!==void 0&&O>=0&&O<l&&(g.vo[O]=F)}for(const[O,G]of n){const F=m.get(G);F!==void 0&&O>=0&&O<p&&(g.fo[O]=F,g.tiles[F]++)}for(let O=0;O<p;O++)h.isPent[O]&&(g.box[O]=!s||s.has(O)&&s.get(O)!==!1?1:0);g.dirty[d]=1;const y=Math.max(1,o|0),E=y>6?y:3,M=d+1===v?0:d+1,S=Math.max(.25,Math.min(2,f/100))*Math.min(1,200/l),w=Math.max(2,Math.round(Tv*S)),b=Math.max(4,Math.round(wv*S)),T=zo(h,g,v,d,y,_,w,b,u);if(T.length===0)return-1;if(T.length===1||T[0].st.won===d)return T[0].rootV;const A=Math.min(T.length,Math.max(1,Math.round(Av*S))),C=Math.max(2,Math.round(Cv*S)),L=Math.max(4,Math.round(Rv*S)),R=T.slice(0,A),I=(O,G,F)=>{if(G.won<0&&F>0){const $=zo(h,G,v,d,F,_,w,b,null);$.length>0&&(G=$[0].st)}R.push({rootV:O,st:G,val:es(h,G,v,d)})},U=yr(h,g,d,Math.min(3,y),Bo);for(const O of U)O.gain<2&&O.cost<2||I(O.verts[0],Ll(h,g,d,O.verts,_),y-O.cost);if(v>1){const O=Math.min(3,E);let G=g,F=-1,$=y,q=yr(h,G,M,O,Bo);for(;$>0&&q.length>0&&q[0].gain>=2;){const J=[],re=z=>{J.length<Iv&&!J.includes(z)&&Xf(h,G,d,z)&&J.push(z)};for(const z of q)if(!(z.gain<2))for(const K of z.verts){re(K);for(let Z=0;Z<3;Z++){const de=h.vN[K*3+Z];if(!(de<0||G.vo[de]!==M)){re(de);for(let ye=0;ye<3;ye++){const Y=h.vN[de*3+ye];Y>=0&&G.vo[Y]===M&&re(Y)}}}}let le=null;for(const z of J){const K=ca(h,G,d,z,_),Z=K.won>=0?[]:yr(h,K,M,O,Bo);let de=0;for(let Y=0;Y<Z.length;Y++)de+=Z[Y].gain*(Y===0?100:1);const ye=es(h,K,v,d);(!le||de<le.danger||de===le.danger&&ye>le.val)&&(le={d:z,st:K,enc:Z,danger:de,val:ye})}if(!le||(F<0&&(F=le.d),G=le.st,q=le.enc,$--,G.won>=0))break}F>=0&&I(F,G,$)}let V=R[0].rootV,j=-1/0;for(let O=0;O<R.length;O++){const G=R[O];let F;if(G.st.won>=0)F=G.st.won===d?Dr:-Dr;else{const $=zo(h,G.st,v,M,E,_,C,L,null);F=$.length===0?G.val:es(h,$[0].st,v,d);const q=yr(h,G.st,M,Math.min(3,E),2);for(const J of q){const re=es(h,Ll(h,G.st,M,J.verts,_),v,d);re<F&&(F=re)}}F+=G.val*Pv,F>j&&(j=F,V=G.rootV)}return V}const kv=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Bv},Symbol.toStringTag,{value:"Module"}));function zv(i){const{connectivity:e,vertexOwners:t,faceOwners:n,playerId:s,scores:r=[],players:o=[],movesRemaining:a=1,rng:c=Math.random}=i,u=Lt(e);if(!u)return-1;const f=o.map(M=>M.id).filter(M=>M!==s),h=[];for(let M=0;M<u.vertexCount;M++)if(!t.has(M))h.push(M);else{const S=t.get(M);S!==s&&!yn(u,M,S,n)&&h.push(M)}if(!h.length)return-1;const l=r[s]||0,p=Math.floor(u.faceCount/Math.max(2,o.length||r.length||2))+1,x=h.filter(M=>!t.has(M)),v=h.filter(M=>t.has(M)),m=n;let d=h[0],_=-1/0;const g=(M,S=t)=>{const w=pt(u,S,m,s,[M]);let b=w.capturedFaces.length*115+w.stolenFaces.length*45+w.stolenPucks*2;l+w.capturedFaces.length>=p&&(b+=1e5);for(const C of w.pentagonsCaptured)b+=3;let T=0,A=0;for(const C of u.vertexNeighbors[M]){const L=S.get(C);L===s?T++:L!==void 0&&A++}b+=T*4-A*2;for(const C of u.vertexToFaces[M]){if(n.has(C))continue;const L=u.faceVertices[C];L.reduce((I,U)=>I+(S.get(U)===s||U===M?1:0),0)===L.length&&(b+=10)}return b};for(const M of x){const S=g(M);S>_&&(_=S,d=M)}if(_>=115)return d;if(a>=2&&x.length){const M=x.map(S=>{let w=0;for(const b of u.vertexNeighbors[S])t.has(b)&&w++;return{v:S,contact:w}}).sort((S,w)=>w.contact-S.contact).slice(0,20).map(S=>S.v);for(const S of M){const w=new Map(t);w.set(S,s);const b=new Set;for(const T of u.vertexNeighbors[S])w.has(T)||b.add(T);for(const T of u.vertexToFaces[S])for(const A of u.faceVertices[T])w.has(A)||b.add(A);for(const T of b){const A=pt(u,w,n,s,[T]),C=A.capturedFaces.length;if(!C)continue;const L=200+C*115+A.stolenFaces.length*45+(l+C>=p?1e5:0);L>_&&(_=L,d=S)}}if(_>=200)return d}const y=v.map(M=>{let S=0;for(const w of u.vertexNeighbors[M])t.get(w)===s&&S++;return{v:M,contact:S}}).sort((M,S)=>S.contact-M.contact).slice(0,12).map(M=>M.v),E=Il(u,t,n,f);for(const M of y){t.get(M);const S=new Map(t);S.delete(M);let w=0;for(const C of u.vertexNeighbors[M])S.get(C)===s?w++:S.has(C);const b=Il(u,S,n,f),T=Math.max(0,E-b),A=T>0?-20+w*2+T*30:-100;A>_&&(_=A,d=M)}if(_<0)for(const M of x){let S=0;for(const b of u.vertexToFaces[M]){if(n.has(b))continue;const T=u.faceVertices[b],A=T.reduce((L,R)=>L+(t.get(R)===s?1:0),0),C=T.reduce((L,R)=>L+(t.has(R)&&t.get(R)!==s?1:0),0);S+=(A*2-C)/T.length}const w=S+c()*.01;w>_&&(_=w,d=M)}return d}function Il(i,e,t,n){let s=0;for(const r of n)for(let o=0;o<i.vertexCount;o++){if(e.has(o))continue;const a=pt(i,e,t,r,[o]).capturedFaces.length;a>s&&(s=a)}return s}const Vv=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:zv},Symbol.toStringTag,{value:"Module"})),on=99,la=[90,62,46,32,20,9,0,0],fa=[45,31,23,16,10,4.5,0,0],Dl=22,qf=1.3,Gv=.35,Hv=12,Wv=60,Xv=16,qv=14,Nl=3,Ul=new WeakMap;function jv(i){let e=Ul.get(i);if(e)return e;const t=Lt(i);if(!t)return null;const n=t.vertexCount,s=t.faceCount,r=new Int32Array(s+1);let o=0;for(let h=0;h<s;h++)r[h]=o,o+=t.faceNeighbors[h].length;r[s]=o;const a=new Int32Array(o),c=new Int32Array(o),u=new Int32Array(o),f=new Array(s);for(let h=0;h<s;h++){const l=t.faceNeighbors[h],p=[];for(let x=0;x<l.length;x++){const v=r[h]+x;a[v]=l[x].neighbor,c[v]=l[x].v1,u[v]=l[x].v2,p.includes(l[x].neighbor)||p.push(l[x].neighbor)}f[h]=p}return e={V:n,F:s,half:s/2,nbr:t.vertexNeighbors,vf:t.vertexToFaces,fv:t.faceVertices,pent:t.faceIsPentagon,eStart:r,eN:a,eA:c,eB:u,fadj:f,stamp:new Int32Array(s),queue:new Int32Array(s),cap:new Int32Array(s),tick:0,fmark:new Int32Array(s),ftick:0,prot:new Uint8Array(n),tmpV:new Int32Array(n),tmpO:new Int8Array(n),lastN:0},Ul.set(i,e),e}function jf(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice()}}function Da(i,e,t,n){const{F:s,eStart:r,eN:o,eA:a,eB:c,stamp:u,queue:f,cap:h,half:l}=i,p=++i.tick;let x=0;for(let v=0;v<s;v++){if(u[v]===p)continue;let m=0,d=0;for(f[d++]=v,u[v]=p;m<d;){const _=f[m++];for(let g=r[_],y=r[_+1];g<y;g++){const E=o[g];u[E]!==p&&(e[a[g]]===n&&e[c[g]]===n||(u[E]=p,f[d++]=E))}}if(d<l)for(let _=0;_<d;_++)t[f[_]]!==n&&(h[x++]=f[_])}return x}function Na(i,e,t,n){const s=i.fadj[n];let r=0,o=0;for(let a=0;a<s.length;a++){const c=e.fo[s[a]];c===t?r++:c!==-1&&o++}return Wv-Xv*r+qv*o}function $f(i,e,t,n){e.vo[n]=t;const s=Da(i,e.vo,e.fo,t);if(i.lastN=s,s===0)return 0;const r=i.cap;for(let a=0;a<s;a++){const c=r[a],u=e.fo[c];u>=0&&e.sc[u]--,e.sc[t]++,e.fo[c]=t;const f=i.fv[c];for(let h=0;h<f.length;h++)e.vo[f[h]]=t}let o=0;for(let a=0;a<s;a++){const c=r[a];i.pent[c]&&e.box[c]&&(e.box[c]=0,o+=Na(i,e,t,c))}return o}function Ua(i,e,t,n){const s=i.vf[t];for(let r=0;r<s.length;r++)if(e.fo[s[r]]===n)return!0;return!1}function Yf(i,e,t,n){const s=e.vo[n];return s===t?0:s===-1?1:Ua(i,e,n,s)?on:2}function Kf(i,e,t,n,s){const{V:r,F:o,nbr:a,fv:c,pent:u}=i,{vo:f,fo:h,box:l,sc:p}=e,x=new Int8Array(r),v=new Int8Array(r);for(let w=0;w<r;w++)x[w]=Yf(i,e,t,w);const m=[];for(let w=0;w<r;w++){if(x[w]===0||x[w]>=on)continue;const b=a[w];let T=0;for(let A=0;A<b.length;A++)f[b[A]]===t&&T++;v[w]=T,T>0&&m.push(w)}const d=new Map,_=[],g=(w,b)=>{for(let I=0;I<w.length;I++)_[I]=f[w[I]],f[w[I]]=t;const T=Da(i,f,h,t);for(let I=0;I<w.length;I++)f[w[I]]=_[I];if(T===0)return!1;const A=Array.from(i.cap.subarray(0,T)).sort((I,U)=>I-U),C=A.join(","),L=d.get(C);if(L&&L.cost<=b)return!0;let R=0;for(let I=0;I<T;I++){const U=A[I];R+=h[U]!==-1?200:100,u[U]&&l[U]&&(R+=Na(i,e,t,U))}return p[t]+T>=s&&(R+=1e5),d.set(C,{verts:w.slice(),cost:b,faces:A,value:R}),!0};for(let w=0;w<o;w++){if(h[w]!==-1)continue;const b=c[w],T=[];let A=0;for(let C=0;C<b.length;C++){const L=x[b[C]];L&&(A+=L,T.push(b[C]))}T.length>0&&A<=n&&g(T,A)}const y=[],E=[];for(let w=0;w<m.length;w++){const b=m[w],T=x[b];if(T>n)continue;v[b]>=2&&!g([b],T)&&y.push(b);const A=a[b];for(let C=0;C<A.length;C++){const L=A[C],R=x[L];if(R===0||T+R>n||(v[L]>0&&b<L&&!g([b,L],T+R)&&E.push([b,L,T+R]),T+R>=n))continue;const I=a[L];for(let U=0;U<I.length;U++){const V=I[U];if(V<=b)continue;const j=x[V];j===0||v[V]===0||T+R+j>n||g([b,L,V],T+R+j)}}}const M=y.length>12?y.slice(0,12):y;for(let w=0;w<M.length;w++)for(let b=w+1;b<M.length;b++){const T=x[M[w]]+x[M[b]];if(!(T>n)&&!(g([M[w],M[b]],T)||T>=n))for(let A=b+1;A<M.length;A++){const C=T+x[M[A]];C<=n&&g([M[w],M[b],M[A]],C)}}const S=Math.min(E.length,16);for(let w=0;w<S;w++){const[b,T,A]=E[w];for(let C=0;C<M.length;C++){const L=M[C];L===b||L===T||A+x[L]>n||g([b,T,L],A+x[L])}}return Array.from(d.values())}function $v(i,e,t){const n=[];for(const s of t.opps){const r=Kf(i,e,s,t.budget[s],t.winT);for(const o of r){const a=new Uint8Array(i.V),c=o.verts.slice();for(const u of c)a[u]=1;for(const u of o.faces){const f=i.fv[u];for(let h=0;h<f.length;h++){const l=f[h];!a[l]&&e.vo[l]===s&&(a[l]=1,c.push(l))}}n.push({opp:s,need:c,nv:o.verts.length,mask:a,cost:o.cost,value:o.value,faces:o.faces})}}return n.sort((s,r)=>r.value-s.value||s.cost-r.cost),n.length>t.NT&&(n.length=t.NT),n}function Zf(i,e,t,n){const{vo:s,fo:r,box:o,sc:a}=e,c=n.opp,u=t.budget[c],f=i.tmpV,h=i.tmpO;for(let l=0;l<2;l++){const p=l===0?n.nv:n.need.length;let x=0,v=0;for(let g=0;g<p;g++){const y=n.need[g],E=Yf(i,e,c,y);E&&(x+=E,f[v++]=y)}if(x>u)return null;for(let g=0;g<v;g++)h[g]=s[f[g]],s[f[g]]=c;const m=Da(i,s,r,c);for(let g=0;g<v;g++)s[f[g]]=h[g];if(m===0)continue;let d=0;const _=new Array(m);for(let g=0;g<m;g++){const y=i.cap[g];_[g]=y,d+=r[y]!==-1?200:100,i.pent[y]&&o[y]&&(d+=Na(i,e,c,y))}return a[c]+m>=t.winT&&(d+=1e5),{opp:c,need:n.need,nv:n.nv,mask:n.mask,cost:x,value:d,faces:_}}return null}function Fl(i,e,t){const n=e.budget.slice(),s=++i.ftick,r=i.fmark;let o=0;for(let a=0;a<t.length;a++){const c=t[a];if(c.cost>n[c.opp])continue;let u=!1;for(let f=0;f<c.faces.length;f++)if(r[c.faces[f]]===s){u=!0;break}if(!u){for(let f=0;f<c.faces.length;f++)r[c.faces[f]]=s;n[c.opp]-=c.cost,o+=c.value}}return o}function Yv(i,e,t,n,s){const r=[];for(let a=0;a<n.length;a++){const c=n[a];let u=s===null;if(!u){for(let h=0;h<s.length;h++)if(c.mask[s[h]]){u=!0;break}}const f=u?Zf(i,e,t,c):c;f&&r.push(f)}if(r.length===0)return 0;if(r.length===1)return r[0].value;r.sort((a,c)=>c.value-a.value);const o=Fl(i,t,r);return r.sort((a,c)=>c.value/(c.cost+.5)-a.value/(a.cost+.5)),Math.max(o,Fl(i,t,r))}function Jf(i,e){const{V:t,vf:n,prot:s}=i,{vo:r,fo:o}=e;for(let a=0;a<t;a++){const c=r[a];if(c===-1){s[a]=0;continue}const u=n[a];let f=0;for(let h=0;h<u.length;h++)if(o[u[h]]===c){f=1;break}s[a]=f}return s}function Kv(i,e,t){const{F:n,fv:s,pent:r}=i,{vo:o,fo:a,box:c}=e,u=Jf(i,e);let f=0,h=0;for(let l=0;l<n;l++){if(a[l]!==-1)continue;const p=s[l];let x=0,v=0;for(let d=0;d<p.length;d++){const _=p[d],g=o[_];g===-1?(x++,v++):g===t?v+=u[_]?on:2:x+=u[_]?on:2}const m=r[l]&&c[l]?qf:1;x<on&&(f+=m*la[x<7?x:7],v>=on&&(f+=Dl),x<=3&&(h+=4-x)),v<on&&(f-=m*fa[v<7?v:7],x>=on&&(f-=Dl))}return h>3&&(f+=Hv*Math.min(4,h-3)),f}function ua(i,e,t,n,s){const r=t.me;if(t.nodes++,e.sc[r]>=t.winT)return 1e6;let o=0;for(const a of t.opps)e.sc[a]>o&&(o=e.sc[a]);return 100*(e.sc[r]-o)+Kv(i,e,r)-Gv*Yv(i,e,t,n,s)}function Zv(i,e,t,n){const{V:s,F:r,fv:o,pent:a}=i,{vo:c,fo:u,box:f}=e,h=t.me,l=Jf(i,e),p=new Float64Array(s);for(let y=0;y<r;y++){if(u[y]!==-1)continue;const E=o[y];let M=0,S=0;for(let T=0;T<E.length;T++){const A=E[T],C=c[A];C===-1?(M++,S++):C===h?S+=l[A]?on:2:M+=l[A]?on:2}const w=a[y]&&f[y]?qf:1;let b=0;if(M<on&&M>=1&&(b+=w*(la[M-1<7?M-1:7]-la[M<7?M:7])),S<on&&(b+=w*(fa[S<7?S:7]-fa[S+1<7?S+1:7])),b!==0)for(let T=0;T<E.length;T++)p[E[T]]+=b}const x=[],v=[];for(let y=0;y<s;y++){const E=c[y];E===-1?x.push({v:y,g:p[y]+t.rng()*.5}):E!==h&&!l[y]&&v.push({v:y,g:p[y]+t.rng()*.5})}x.sort((y,E)=>E.g-y.g),v.sort((y,E)=>E.g-y.g);const m=[],d=new Uint8Array(s),_=y=>{d[y]||(d[y]=1,m.push(y))};let g=0;for(let y=0;y<n.length&&y<6&&g<10;y++){const E=n[y];for(let M=0;M<E.need.length;M++){const S=E.need[M],w=c[S];(w===-1||w===E.opp&&!l[S])&&(d[S]||g++,_(S))}}for(let y=0;y<x.length&&y<t.KD;y++)_(x[y].v);for(let y=0;y<v.length&&y<t.KS;y++)_(v[y].v);return m}function Qf(i,e,t,n,s,r,o){const a=Zv(i,e,o,r);if(a.length===0)return{val:ua(i,e,o,r,s),first:-1};const c=o.me,u=[];for(let l=0;l<a.length;l++){const p=a[l],x=jf(e);let v=0,m=s;x.vo[p]===-1?(v=$f(i,x,c,p),i.lastN>0?m=null:m!==null&&(m=[...m,p])):(x.vo[p]=-1,m!==null&&(m=[...m,p])),u.push({v:p,S2:x,ch:m,ev:v,val:v+ua(i,x,o,r,m)})}if(u.sort((l,p)=>p.val-l.val),t<=1||u[0].val>=1e6)return{val:u[0].val,first:u[0].v};const f=o.widths[n<o.widths.length?n:o.widths.length-1];let h={val:-1/0,first:-1};for(let l=0;l<u.length&&l<f&&!(l>0&&o.nodes>o.nodeCap);l++){const p=u[l],x=Qf(i,p.S2,t-1,n+1,p.ch,r,o);p.ev+x.val>h.val&&(h={val:p.ev+x.val,first:p.v})}return h}function eu(i,e,t,n,s,r){let o=Qf(i,e,t,0,[],s,r);if(n>=r.plansPerDepth.length)return o;const a=r.me,c=Kf(i,e,a,t,r.winT);c.sort((f,h)=>h.value/h.cost-f.value/f.cost||f.cost-h.cost);const u=Math.min(c.length,r.plansPerDepth[n]);for(let f=0;f<u&&!(f>0&&r.nodes>r.nodeCap);f++){const h=c[f],l=jf(e);let p=0;for(let d=0;d<h.verts.length;d++){const _=h.verts[d];l.vo[_]!==a&&(l.vo[_]=-1,p+=$f(i,l,a,_))}if(l.sc[a]>=r.winT)return{val:1e6-h.cost,first:h.verts[0]};const x=[];for(let d=0;d<s.length;d++){const _=Zf(i,l,r,s[d]);_&&x.push(_)}const v=t-h.cost,m=p+(v>0?eu(i,l,v,n+1,x,r).val:ua(i,l,r,x,[]));m>o.val&&(o={val:m,first:h.verts[0]})}return o}function Jv(i,e,t){for(let n=0;n<i.V;n++)if(e.vo[n]===-1)return n;for(let n=0;n<i.V;n++){const s=e.vo[n];if(s!==t&&!Ua(i,e,n,s))return n}return-1}function Qv(i){const e=jv(i.connectivity);if(!e)return-1;const t=i.playerId,n=Array.isArray(i.players)?i.players:[],s=Array.isArray(i.scores)?i.scores:[];let r=Math.max(n.length,s.length,t+1,2);for(const g of i.vertexOwners.values())g+1>r&&(r=g+1);for(const g of i.faceOwners.values())g+1>r&&(r=g+1);const o={vo:new Int8Array(e.V).fill(-1),fo:new Int8Array(e.F).fill(-1),box:new Uint8Array(e.F),sc:new Int16Array(r)};for(const[g,y]of i.vertexOwners)o.vo[g]=y;for(const[g,y]of i.faceOwners)o.fo[g]=y;for(let g=0;g<s.length;g++)o.sc[g]=s[g]||0;const a=i.mysteryBoxData;for(let g=0;g<e.F;g++)e.pent[g]&&(o.box[g]=a?a.has(g)&&a.get(g)!==!1?1:0:1);const c=Jv(e,o,t);if(c===-1)return-1;const u=[],f=new Array(r).fill(Nl),h=Math.max(n.length,s.length,2);for(let g=0;g<r;g++){if(g===t||g>=h)continue;u.push(g);const y=n.find(M=>M&&M.id===g),E=y&&y.nextTurnPenalty?y.nextTurnPenalty:0;f[g]=Math.max(1,Nl-E)}const l=e.V<=100,p=e.V<=200,x={me:t,opps:u,budget:f,winT:Math.floor(e.F/h)+1,rng:typeof i.rng=="function"?i.rng:Math.random,widths:l?[10,5,3,1]:p?[8,4,2,1]:[5,2,1],plansPerDepth:l?[6,3,2]:p?[5,3,2]:[4,2],NT:l?20:p?16:10,KD:l?8:p?7:5,KS:l?4:3,nodes:0,nodeCap:l?5e3:p?4e3:2500},v=Math.max(1,i.movesRemaining|0),m=$v(e,o,x),_=eu(e,o,v,0,m,x).first;if(Number.isInteger(_)&&_>=0&&_<e.V){const g=o.vo[_];if(g===-1||g!==t&&!Ua(e,o,_,g))return _}return c}const e_=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:Qv},Symbol.toStringTag,{value:"Module"})),Vo=new WeakMap,Ol=new WeakMap;function t_(i){if(!i||!i.faces||!i.vertices)return null;if(Vo.has(i))return Vo.get(i);const e=i.faces,t=e.length,n=i.vertices.length,s=new Array(t),r=new Uint8Array(t),o=Array.from({length:n},()=>[]),a=Array.from({length:n},()=>new Set),c=new Map;for(let p=0;p<t;p++){const x=e[p].indices,v=x.length;s[p]=Int32Array.from(x),r[p]=e[p].type==="pentagon"||v===5?1:0;for(let m=0;m<v;m++){const d=x[m],_=x[(m+1)%v];o[d].push(p),a[d].add(_),a[_].add(d);const g=d<_?d:_,y=d<_?_:d,E=g*1e4+y;let M=c.get(E);M?M[1]=p:(M=[p,-1,g,y],c.set(E,M))}}const u=o.map(p=>Int32Array.from(p)),f=a.map(p=>Int32Array.from(p)),h=Array.from({length:t},()=>[]);for(const[p,x,v,m]of c.values())x!==-1&&(h[p].push({neighbor:x,v1:v,v2:m}),h[x].push({neighbor:p,v1:v,v2:m}));const l={faceCount:t,vertexCount:n,faceVertices:s,faceIsPentagon:r,vertexToFaces:u,vertexNeighbors:f,faceNeighbors:h};return Vo.set(i,l),l}function n_(i){let e=Ol.get(i);return e||(e={visited:new Uint8Array(i.faceCount),queue:new Int32Array(i.faceCount),compStarts:new Int32Array(i.faceCount),compSizes:new Int32Array(i.faceCount),compOrder:new Int32Array(i.faceCount),compFacesBuf:new Int32Array(i.faceCount),remBuf:new Int32Array(i.vertexCount),affBuf:new Uint8Array(i.faceCount)},Ol.set(i,e)),e}function ts(i,e,t,n){const s=i.vertexToFaces[e];for(let r=0;r<s.length;r++)if(n[s[r]]===t)return!0;return!1}function ct(i,e,t,n){const s=i.vertexNeighbors[e];let r=0;for(let o=0;o<s.length;o++)n[s[o]]===t&&r++;return r}function ha(i,e,t,n){let s=0,r=0;const o=i.faceNeighbors[e];for(let a=0;a<o.length;a++){const c=n[o[a].neighbor];c===t?s++:c!==-1&&r++}return{ownAdj:s,oppAdj:r}}function ds(i,e,t,n,s,r){if(!e||e.captured===0)return-9999;if(e.won)return 1e5;let o=e.captured*115+e.stolen*135;for(let a=0;a<e.openedPentagons.length;a++){const c=e.openedPentagons[a],{ownAdj:u,oppAdj:f}=ha(i,c,t,n),h=92,l=(1+u*1.15-f*.7)*110,p=14+.16*Math.max(0,l);o+=h-p,u>=2&&f===0&&(o-=u*85,(s[t]||0)>=r-5&&(o-=80))}return o}function tn(i,e,t,n,s,r,o,a,c){const u=e.slice(),f=t.slice(),h=n.slice(),l=s.slice();let p=0,x=0;const v=[],m=[];let d=!1;const{faceCount:_,faceNeighbors:g,faceVertices:y,faceIsPentagon:E}=i,{visited:M,queue:S,compStarts:w,compSizes:b,compOrder:T,compFacesBuf:A}=c,C=_/2;for(let L=0;L<o.length;L++){const R=o[L];if(u[R]=r,ct(i,R,r,u)<2)continue;M.fill(0);let I=0,U=0;for(let V=0;V<_;V++){if(M[V])continue;let j=0,O=0;for(S[O++]=V,M[V]=1;j<O;){const G=S[j++],F=g[G];for(let $=0;$<F.length;$++){const q=F[$];M[q.neighbor]||u[q.v1]===r&&u[q.v2]===r||(M[q.neighbor]=1,S[O++]=q.neighbor)}}if(O<C){const G=U;let F=0;for(let $=0;$<O;$++){const q=S[$];f[q]!==r&&(A[U++]=q,F++)}F>0&&(w[I]=G,b[I]=F,T[I]=I,I++)}}for(let V=1;V<I;V++){const j=T[V],O=b[j];let G=V-1;for(;G>=0&&b[T[G]]>O;)T[G+1]=T[G],G--;T[G+1]=j}for(let V=0;V<I;V++){const j=T[V],O=w[j],G=b[j];for(let F=0;F<G;F++){const $=A[O+F],q=f[$];if(q===r)continue;q!==-1&&(l[q]--,x++),l[r]++,p++,f[$]=r,m.push($);const J=y[$];for(let re=0;re<J.length;re++)u[J[re]]=r;E[$]&&h[$]&&(h[$]=0,v.push($))}if(l[r]>=a){d=!0;break}}if(d)break}return{captured:p,stolen:x,openedPentagons:v,capturedList:m,won:d,vo:u,fo:f}}function Bl(i,e,t,n,s,r,o,a,c,u=140){const f=i.vertexCount,h=[],l=[];for(let v=0;v<f;v++){if(e[v]!==-1||a&&a.has(v))continue;const m=ct(i,v,r,e);m>=2?h.push(v):m===1&&l.push(v)}let p=null,x=0;for(let v=0;v<h.length&&x<u;v++)for(let m=v+1;m<h.length&&x<u;m++){x++;const d=h[v],_=h[m],g=tn(i,e,t,n,s,r,[d,_],o,c);if(g.captured>=2||g.stolen>=1||g.won){const y=ds(i,g,r,t,s,o);(!p||y>p.ev)&&(p={v1:d,v2:_,res:g,ev:y})}}for(let v=0;v<l.length&&x<u;v++){const m=l[v],d=i.vertexNeighbors[m];for(let _=0;_<d.length&&x<u;_++){const g=d[_];if(g<=m||e[g]!==-1||a&&a.has(g)||ct(i,g,r,e)<1)continue;x++;const y=tn(i,e,t,n,s,r,[m,g],o,c);if(y.captured>=2||y.stolen>=1||y.won){const E=ds(i,y,r,t,s,o);(!p||E>p.ev)&&(p={v1:m,v2:g,res:y,ev:E})}}}return p}function i_(i,e,t,n,s,r,o,a,c,u=90){const f=i.vertexCount,h=[];for(let v=0;v<f;v++)e[v]===-1&&(a&&a.has(v)||ct(i,v,r,e)>=1&&h.push(v));let l=null,p=0;const x=new Set;for(let v=0;v<h.length&&p<u;v++){const m=h[v],d=i.vertexNeighbors[m];for(let _=0;_<d.length&&p<u;_++){const g=d[_];if(e[g]!==-1||a&&a.has(g))continue;const y=i.vertexNeighbors[g];for(let E=0;E<y.length&&p<u;E++){const M=y[E];if(M===m||e[M]!==-1||a&&a.has(M)||ct(i,M,r,e)<1)continue;let S=m,w=g,b=M;if(S>w){const C=S;S=w,w=C}if(w>b){const C=w;w=b,b=C}if(S>w){const C=S;S=w,w=C}const T=(S*1e3+w)*1e3+b;if(x.has(T))continue;x.add(T),p++;const A=tn(i,e,t,n,s,r,[m,g,M],o,c);if(A.won||A.captured>=4||A.captured>=3&&A.stolen>=1){const C=ds(i,A,r,t,s,o);(!l||C>l.ev)&&(l={v1:m,v2:g,v3:M,res:A,ev:C})}}}}return l}function s_(i,e,t,n,s,r,o,a,c,u,f){const h=new Set;for(let x=0;x<c.length;x++){const v=i.faceVertices[c[x]];for(let m=0;m<v.length;m++){const d=v[m];e[d]===r&&!ts(i,d,r,t)&&h.add(d)}}for(let x=0;x<o.length;x++){const v=i.vertexNeighbors[o[x]];for(let m=0;m<v.length;m++){const d=v[m];e[d]===r&&!ts(i,d,r,t)&&h.add(d)}}let l=-1,p=0;for(const x of h){const v=e.slice();v[x]=-1;const m=tn(i,v,t,n,s,r,o,u,f),d=a-m.captured;d>p&&(p=d,l=x)}return l}function Go(i,e,t,n,s,r,o,a,c,u){if(e[o]=r,ct(i,o,r,e)<2)return{bonus:0,won:!1};const{faceCount:f,faceNeighbors:h,faceVertices:l,faceIsPentagon:p,vertexToFaces:x}=i,{visited:v,queue:m,compStarts:d,compSizes:_,compOrder:g,compFacesBuf:y,affBuf:E}=c;v.fill(0);const M=f/2;let S=0,w=0;for(let T=0;T<f;T++){if(v[T])continue;let A=0,C=0;for(m[C++]=T,v[T]=1;A<C;){const L=m[A++],R=h[L];for(let I=0;I<R.length;I++){const U=R[I];v[U.neighbor]||e[U.v1]===r&&e[U.v2]===r||(v[U.neighbor]=1,m[C++]=U.neighbor)}}if(C<M){const L=w;let R=0;for(let I=0;I<C;I++){const U=m[I];t[U]!==r&&(y[w++]=U,R++)}R>0&&(d[S]=L,_[S]=R,g[S]=S,S++)}}for(let T=1;T<S;T++){const A=g[T],C=_[A];let L=T-1;for(;L>=0&&_[g[L]]>C;)g[L+1]=g[L],L--;g[L+1]=A}let b=0;for(let T=0;T<S;T++){const A=g[T],C=d[A],L=_[A];for(let R=0;R<L;R++){const I=y[C+R],U=t[I];if(U===r)continue;U!==-1&&s[U]--,s[r]++,t[I]=r;const V=l[I];for(let j=0;j<V.length;j++)e[V[j]]=r;if(p[I]&&n[I]){n[I]=0;const j=u();if(j<.36)b+=Math.floor(u()*3)+1;else if(j<.52)b-=u()<.6?1:2;else if(j<.68){E.fill(0),E[I]=1;for(let O=0;O<V.length;O++){const G=V[O];if(e[G]!==-1){e[G]=-1;const F=x[G];for(let $=0;$<F.length;$++)E[F[$]]=1}}for(let O=0;O<f;O++)E[O]&&t[O]!==-1&&(s[t[O]]--,t[O]=-1)}else if(j<.84){let O=-1,G=-1;for(let F=0;F<f;F++)if(t[F]!==-1&&t[F]!==r){let $=10;const q=h[F];for(let J=0;J<q.length;J++){const re=t[q[J].neighbor];re===r?$-=12:re!==-1&&($+=8)}$>G&&(G=$,O=F)}if(O!==-1&&G>0){E.fill(0),E[O]=1;const F=l[O];for(let $=0;$<F.length;$++){const q=F[$];if(e[q]!==-1){e[q]=-1;const J=x[q];for(let re=0;re<J.length;re++)E[J[re]]=1}}for(let $=0;$<f;$++)E[$]&&t[$]!==-1&&(s[t[$]]--,t[$]=-1)}}else{let O=0;for(let G=0;G<i.vertexCount;G++)e[G]!==-1&&e[G]!==r&&O++;if(O>0){let G=Math.floor(u()*O);for(let F=0;F<i.vertexCount;F++)if(e[F]!==-1&&e[F]!==r&&G--===0){const $=e[F];e[F]=-1;const q=x[F];for(let J=0;J<q.length;J++)t[q[J]]===$&&(s[$]--,t[q[J]]=-1);break}}}}}if(s[r]>=a)return{bonus:b,won:!0}}return{bonus:b,won:!1}}function r_(i,e,t,n,s,r,o,a,c,u,f){if(o>=2){let p=-1,x=-1/0;for(let v=0;v<c.length;v++){const m=c[v];if(ct(i,m,r,e)<2)continue;const d=tn(i,e,t,n,s,r,[m],a,u);if(d.captured>0){const _=ds(i,d,r,t,s,a);_>x&&(x=_,p=m)}}if(p!==-1)return p}let h=c[0],l=-1/0;for(let p=0;p<c.length;p++){const x=c[p],v=e[x],m=ct(i,x,r,e),d=ct(i,x,v,e);let _=m*10+f()*14;o===1?_-=d>=2?45:d*8:_+=d*5;const g=i.vertexToFaces[x];for(let y=0;y<g.length;y++){const E=g[y];if(t[E]!==-1)continue;const M=i.faceVertices[E];let S=0,w=0;for(let b=0;b<M.length;b++)e[M[b]]===r?S++:e[M[b]]===v&&w++;S===M.length-1&&(_+=o>=2?85:-25),w===M.length-1&&(_+=35)}_>l&&(l=_,h=x)}return h}function o_(i){const{connectivity:e,vertexOwners:t,faceOwners:n,mysteryBoxData:s=null,playerId:r,movesRemaining:o=1,players:a=[],scores:c=[],rng:u=null}=i||{},f=t_(e);if(!f)return-1;const h=typeof u=="function"?u:Math.random,l=n_(f),p=f.vertexCount,x=f.faceCount,v=Math.max(2,a.length||c.length||2),m=Math.floor(x/v)+1,d=Math.max(1,o|0),_=new Int8Array(p).fill(-1);if(t)for(const[H,ee]of t)H>=0&&H<p&&(_[H]=ee);const g=new Int8Array(x).fill(-1);if(n)for(const[H,ee]of n)H>=0&&H<x&&(g[H]=ee);const y=new Uint8Array(x);for(let H=0;H<x;H++)f.faceIsPentagon[H]&&(s?y[H]=s.has(H)&&s.get(H)!==!1?1:0:y[H]=1);const E=new Int16Array(v);for(let H=0;H<v;H++)E[H]=c[H]||0;const M=[],S=[];let w=0,b=E[r];for(let H=0;H<p;H++){const ee=_[H];ee===-1?M.push(H):ee===r?w++:ts(f,H,ee,g)||S.push(H)}if(M.length===0&&S.length===0)return-1;if(M.length===0)return r_(f,_,g,y,E,r,d,m,S,l,h);if(M.length===1&&S.length===0)return M[0];const T=(p-M.length)/p;let A=-1,C=-1/0,L=null;const R=new Set;for(let H=0;H<M.length;H++){const ee=M[H];if(ct(f,ee,r,_)<2)continue;const pe=tn(f,_,g,y,E,r,[ee],m,l);if(pe.captured===0)continue;if(pe.won)return ee;const he=ds(f,pe,r,g,E,m);he<25&&pe.openedPentagons.length>0&&pe.stolen===0&&R.add(ee),he>C&&(C=he,A=ee,L=pe)}let I=-1,U=-1,V=0,j=-1,O=0;const G=new Set;for(let H=0;H<v;H++){if(H===r)continue;const ee=[];for(let he=0;he<M.length;he++){const ne=M[he];if(ct(f,ne,H,_)>=2){ee.push(ne);const Pe=tn(f,_,g,y,E,H,[ne],m,l);if(Pe.captured===0)continue;G.add(ne),Pe.won&&(I=ne);let ve=0;for(let Ae=0;Ae<Pe.openedPentagons.length;Ae++)ha(f,Pe.openedPentagons[Ae],H,g).ownAdj<=1&&ve++;if(Pe.captured>=2||Pe.stolen>=1||ve>=1){const Ae=Pe.captured*185+Pe.stolen*270+ve*165;Ae>O&&(O=Ae,j=ne)}}}for(let he=0;he<p;he++){if(_[he]!==r||ts(f,he,r,g))continue;const ne=ct(f,he,H,_);if(ne<1)continue;let Pe=!1;if(ne>=2){const ve=tn(f,_,g,y,E,H,[he],m,l);if(ve.won||ve.captured>=3||ve.stolen>=1){Pe=!0;const Ae=s_(f,_,g,y,E,H,[he],ve.captured,ve.capturedList,m,l);if(Ae!==-1){const be=(ve.won?6e4:0)+ve.captured*200+ve.stolen*280;be>V&&(V=be,U=Ae)}}}if(!Pe){const ve=new Set(ee),Ae=f.vertexNeighbors[he];for(let be=0;be<Ae.length;be++){const me=Ae[be];_[me]===-1&&ct(f,me,H,_)>=1&&ve.add(me)}for(const be of ve){const me=tn(f,_,g,y,E,H,[he,be],m,l);if(me.won||me.captured>=4){const Te=tn(f,_,g,y,E,H,[be],m,l).captured;if(!me.won&&me.captured<Te+3)continue;const Ie=(me.won?5e4:0)+me.captured*180+me.stolen*240;G.add(be),Ie>O&&(O=Ie,j=be)}}}}const pe=Bl(f,_,g,y,E,H,m,null,l,110);if(pe&&(pe.res.won||pe.res.captured>=3||pe.res.stolen>=1)){const he=(pe.res.won?42e3:0)+pe.res.captured*175+pe.res.stolen*255;G.add(pe.v1),G.add(pe.v2);const ne=ct(f,pe.v1,r,_)*2+ct(f,pe.v1,H,_),Pe=ct(f,pe.v2,r,_)*2+ct(f,pe.v2,H,_),ve=ne>=Pe?pe.v1:pe.v2;he>O&&(O=he,j=ve)}}if(I!==-1)return I;if(d>=2)for(let H=0;H<S.length;H++){const ee=S[H];if(ct(f,ee,r,_)<2)continue;if(tn(f,_,g,y,E,r,[ee],m,l).won)return ee}const F=d>=2?Bl(f,_,g,y,E,r,m,R,l,130):null;if(F&&F.res.won){const H=ct(f,F.v1,r,_),ee=ct(f,F.v2,r,_);return H>=ee?F.v1:F.v2}const $=d>=3?i_(f,_,g,y,E,r,m,R,l,90):null;if($&&$.res.won)return $.v1;if(U!==-1&&(V>=6e4||!L||C<V*.92))return U;if(A!==-1&&L&&(L.captured>=2||L.stolen>=1)&&C>=120)return j!==-1&&d===1&&O>C*1.35&&!R.has(j)?j:A;if(F&&(F.res.captured>=3||F.res.stolen>=1)&&F.ev>=360&&(!L||F.ev>C*1.75)){const H=ct(f,F.v1,r,_),ee=ct(f,F.v2,r,_);return H>=ee?F.v1:F.v2}if($&&$.ev>=480&&(!L||$.ev>C*2.3))return $.v1;const q=v<=2?T>=.84||b===0:T>=.84;if(d>=2){let H=-1,ee=0;for(let pe=0;pe<S.length;pe++){const he=S[pe];if(ct(f,he,r,_)<2)continue;const ne=tn(f,_,g,y,E,r,[he],m,l);if(ne.captured===0||!(ne.captured>=2||ne.stolen>=1)&&!q)continue;const ve=ds(f,ne,r,g,E,m);ve>=105&&ve>ee&&(ee=ve,H=he)}if(H!==-1&&(!L||ee>C*1.15))return H}if(j!==-1&&O>=330&&!R.has(j)&&(!L||C<O*.85))return j;if(A!==-1&&C>=95)return A;if(b===0&&w<5&&T<.38){let H=-1,ee=-1/0;for(let pe=0;pe<x;pe++){if(g[pe]!==-1)continue;const he=f.faceVertices[pe];let ne=0,Pe=0;const ve=[];for(let me=0;me<he.length;me++){const Te=_[he[me]];Te===-1?R.has(he[me])||ve.push(he[me]):Te===r?ne++:Pe++}if(Pe>0||ve.length===0)continue;const be=(f.faceIsPentagon[pe]&&y[pe]?62:20)+ne*48-ve.length*10;for(let me=0;me<ve.length;me++){const Te=ve[me],Ie=ct(f,Te,r,_);let Oe=0;const De=f.vertexNeighbors[Te];for(let B=0;B<De.length;B++)_[De[B]]!==-1&&_[De[B]]!==r&&Oe++;const ge=be+Ie*26-Oe*15+h()*.5;ge>ee&&(ee=ge,H=Te)}}if(H!==-1)return H}const J=[];for(let H=0;H<M.length;H++)R.has(M[H])||J.push(M[H]);if(J.length===0)return A!==-1?A:M[0];if(J.length===1)return J[0];const re=p<=100?14:p<=220?12:p<=360?10:8,le=[];for(let H=0;H<J.length;H++){const ee=J[H];let pe=0,he=0,ne=0;const Pe=f.vertexNeighbors[ee];for(let me=0;me<Pe.length;me++){const Te=Pe[me],Ie=_[Te];Ie===r?(pe++,ts(f,Te,r,g)&&he++):Ie!==-1&&ne++}let ve=pe*20+he*10+ne*18+(pe>=2?30:0)+(ne>=2?26:0);G.has(ee)&&(ve+=38);const Ae=f.vertexToFaces[ee];let be=0;for(let me=0;me<Ae.length;me++){const Te=Ae[me];if(g[Te]!==-1)continue;const Ie=f.faceVertices[Te];let Oe=0,De=0;for(let ge=0;ge<Ie.length;ge++){const B=_[Ie[ge]];B===r?Oe++:B!==-1&&De++}if(Oe>0&&De===0&&be++,Oe>=Ie.length-2&&De===0?ve+=48:Oe>0&&De===0?ve+=24+Oe*8:De>=Ie.length-1&&Oe===0?ve+=34:De>=Ie.length-2&&Oe===0?ve+=16:Oe===0&&De===0&&(ve+=12),f.faceIsPentagon[Te]&&y[Te]){const{ownAdj:ge,oppAdj:B}=ha(f,Te,r,g);ge===0&&De===0?ve+=20:ge>=2&&B===0&&(ve-=48)}}be>=2&&(ve+=18),ve+=h()*1.2,le.push({v:ee,prior:ve})}le.sort((H,ee)=>ee.prior-H.prior);const z=Math.min(re,le.length),K=new Int32Array(z),Z=new Float64Array(z);let de=1/0,ye=-1/0;for(let H=0;H<z;H++)K[H]=le[H].v,Z[H]=le[H].prior,Z[H]<de&&(de=Z[H]),Z[H]>ye&&(ye=Z[H]);const Y=new Float64Array(z),Be=Math.max(25,ye-de);let Ce=0;for(let H=0;H<z;H++){const ee=Math.exp((Z[H]-ye)/Be*2.2);Y[H]=ee,Ce+=ee}for(let H=0;H<z;H++)Y[H]/=Ce;const ce=p<=100?1800:p<=220?960:p<=360?420:180,ue=Math.min(14,Math.max(6,Math.floor(ce/(z*4)))),Se=Math.min(p,115),we=Math.max(3,d),D=new Float64Array(z),P=new Int32Array(z),W=l.remBuf,te=1.65;let oe=0;for(let H=0;H<ce;H++){let ee=0;if(H<z*ue)ee=H%z;else{const me=Math.sqrt(oe);let Te=-1/0;for(let Ie=0;Ie<z;Ie++){const Oe=P[Ie],De=Oe>0?D[Ie]/Oe:0,ge=te*Y[Ie]*me/(1+Oe),B=De+ge;B>Te&&(Te=B,ee=Ie)}}const pe=K[ee],he=_.slice(),ne=g.slice(),Pe=y.slice(),ve=E.slice(),Ae=Go(f,he,ne,Pe,ve,r,pe,m,l,h);let be=0;if(Ae.won)be=1.15;else{let me=0;for(let B=0;B<p;B++)he[B]===-1&&(W[me++]=B);for(let B=me-1;B>0;B--){const xe=Math.floor(h()*(B+1)),Me=W[B];W[B]=W[xe],W[xe]=Me}let Te=r,Ie=Math.max(0,d-1+Ae.bonus),Oe=0,De=-1,ge=pe;for(let B=0;B<Se&&Oe<me;B++){for(Ie<=0&&(Te=(Te+1)%v,Ie=we);Oe<me&&he[W[Oe]]!==-1;)Oe++;if(Oe>=me)break;let xe=-1;if(ge!==-1&&h()<.78){const Le=f.vertexNeighbors[ge];for(let Ne=0;Ne<Le.length;Ne++){const Ye=Le[Ne];if(he[Ye]===-1&&ct(f,Ye,Te,he)>=2){xe=Ye;break}}}if(xe===-1){let Le=Oe,Ne=-1;const Ye=Math.min(me,Oe+5);for(let Ze=Oe;Ze<Ye;Ze++){const nt=W[Ze];if(he[nt]!==-1)continue;const it=f.vertexNeighbors[nt];let et=0,Tt=0;for(let Li=0;Li<it.length;Li++){const Ws=he[it[Li]];Ws===Te?et++:Ws!==-1&&Tt++}const Vt=et>=2?3:Tt>=2?2:et===1?1:0;if(Vt>Ne&&(Ne=Vt,Le=Ze,Vt===3))break}xe=W[Le],W[Le]=W[Oe],W[Oe]=xe,Oe++}const Me=Go(f,he,ne,Pe,ve,Te,xe,m,l,h);if(ge=xe,Ie=Math.max(0,Ie-1+Me.bonus),Me.won){De=Te;break}}if(De===-1)for(let B=0;B<14;B++){let xe=!1;for(let Me=0;Me<v&&!xe;Me++){const Le=(Te+Me)%v;for(let Ne=0;Ne<x;Ne++){if(ne[Ne]!==-1)continue;const Ye=f.faceVertices[Ne];let Ze=0,nt=-1;for(let it=0;it<Ye.length;it++)he[Ye[it]]===Le?Ze++:nt=Ye[it];if(Ze===Ye.length-1&&nt!==-1){const it=he[nt];if(it!==-1&&ts(f,nt,it,ne))continue;Go(f,he,ne,Pe,ve,Le,nt,m,l,h).won&&(De=Le),Te=(Le+1)%v,xe=!0;break}}}if(!xe||De!==-1)break}if(De===r)be=1;else if(De!==-1)be=-1;else{let B=0;for(let Le=0;Le<v;Le++)Le!==r&&ve[Le]>B&&(B=ve[Le]);const xe=ve[r]-B;be=Math.max(-1,Math.min(1,xe/Math.max(6,m*.45)))*.7+(xe>0?.3:xe<0?-.3:0)}}D[ee]+=be,P[ee]++,oe++}let fe=0,_e=-1/0;for(let H=0;H<z;H++){const ee=P[H]>0?D[H]/P[H]:-2,pe=P[H]/oe*.08,he=Y[H]*.04,ne=ee+pe+he;ne>_e&&(_e=ne,fe=H)}return K[fe]}const a_=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:o_},Symbol.toStringTag,{value:"Module"})),Je=-1,Yi=1e5,c_=[54,46,31,19,10,4.6,1.8,.6,.2];function Vn(i,e,t){return i>0&&e===0&&c_[t]||0}function l_(i,e){return e.value-i.value||i.vertex-e.vertex}class f_{constructor(e,t){var a,c;this.graph=e,this.me=t.playerId;const n=e.faceCount<=42;this.landValue=n?190:100,this.lockValue=n?9:7,this.rivalWeight=n?.78:.73,this.boxReward=n?34:19,this.firstLandValue=n?20:0,this.threatWeight=n?.8:1,this.captureTempo=n?8:0,this.players=((a=t.players)==null?void 0:a.length)||((c=t.scores)==null?void 0:c.length)||2,this.threshold=Math.floor(e.faceCount/this.players)+1;const s=3;this.replyMoves=Array.from({length:this.players},(u,f)=>{var h,l;return Math.min(3,Math.max(1,s-(((l=(h=t.players)==null?void 0:h[f])==null?void 0:l.nextTurnPenalty)||0)))}),this.boxes=Uint8Array.from(e.faceIsPentagon,(u,f)=>u&&(!t.mysteryBoxData||t.mysteryBoxData.has(f)&&t.mysteryBoxData.get(f)!==!1)),this.visited=new Uint16Array(e.faceCount),this.queue=new Int32Array(e.faceCount),this.visit=0,this.blastFaces=e.faceVertices.map((u,f)=>this.boxes[f]?[...new Set(u.flatMap(h=>e.vertexToFaces[h]))]:[]);const r=Math.min(1,Math.max(.08,(t.budgetMs??100)/100)),o=Math.min(1,180/e.vertexCount)*Math.sqrt(r);this.width=Math.max(3,Math.round(19*o)),this.branch=Math.max(3,Math.round(14*o)),this.replies=Math.max(3,Math.round(13*o)),this.tacticalChecks=Math.max(12,Math.round(110*o)),this.noise=Float64Array.from({length:e.vertexCount},()=>{var u;return(((u=t.rng)==null?void 0:u.call(t))??0)*.06}),this.hints=new Float64Array(e.vertexCount)}captures(e,t){const{faceCount:n,faceNeighbors:s}=this.graph,{vertices:r,faces:o}=e,{queue:a,visited:c}=this;this.visit===65535&&(c.fill(0),this.visit=0);const u=++this.visit,f=[];for(let h=0;h<n;h++){if(c[h]===u)continue;a[0]=h,c[h]=u;let l=1;for(let x=0;x<l;x++)for(const v of s[a[x]])c[v.neighbor]===u||r[v.v1]===t&&r[v.v2]===t||(c[v.neighbor]=u,a[l++]=v.neighbor);if(2*l>=n)continue;const p=[];for(let x=0;x<l;x++)o[a[x]]!==t&&p.push(a[x]);p.length&&f.push({size:l,tiles:p})}return f.sort((h,l)=>h.size-l.size)}captureOutcome(e,t,n){let s=0,r=0,o=0,a=0,c=0,u=!1;const f=[];for(const p of n){for(const x of p.tiles){const v=e.faces[x];if(s++,f.push(x),v!==Je&&r++,v!==Je||!this.boxes[x])continue;c++;let m=1,d=0;for(const _ of this.blastFaces[x])e.faces[_]===t||_!==x&&f.includes(_)?m++:e.faces[_]!==Je&&d++;o+=this.boxReward+12*d-20*m,a+=m}if(e.scores[t]+s>=this.threshold){u=!0;break}}const h=u&&e.scores[t]+s-a>=this.threshold,l=this.landValue*s+82*r+o;return{tiles:f,value:l,reward:o,winning:u,certain:h,risk:a,boxesOpened:c}}protection(e){const t=new Uint8Array(this.graph.vertexCount);for(let n=0;n<e.faces.length;n++){const s=e.faces[n];if(s!==Je)for(const r of this.graph.faceVertices[n])e.vertices[r]===s&&(t[r]=1)}return t}profile(e,t,n){const{vertexCount:s,faceCount:r,faceVertices:o,vertexNeighbors:a}=this.graph,{vertices:c,faces:u,scores:f}=e,h=this.protection(e),l=new Float64Array(s),p=Float64Array.from(f,S=>S*this.landValue+(S>0?this.firstLandValue:0)),x=new Int8Array(this.players),v=new Int8Array(this.players),m=this.players===2?this.rivalWeight+.12:this.rivalWeight,d=n>1;let _=0,g=0;for(let S=0;S<s;S++){const w=c[S];if(w===Je)_++;else{p[w]+=13+(h[S]?this.lockValue:0);for(const T of a[S])T<S&&c[T]===w&&(p[w]+=3);g=Math.imul(g^S*17+w+1,73244475)}let b=0;for(const T of a[S])c[T]===t&&(b+=h[T]?1.3:1);l[S]=w===Je?13+3*b:9.36*m+(d?1.8*b-2:-6)}for(let S=0;S<r;S++){const w=u[S];if(w!==Je){g=Math.imul(g^S*17+w+1,295559667);continue}const b=o[S];x.fill(0),v.fill(0);let T=0,A=0;for(const G of b){const F=c[G];F!==Je&&(x[F]++,v[F]+=h[G],T++,A+=h[G])}const C=b.length+T,L=this.boxes[S]?1.2-.045*A:1,R=x[t],I=Vn(R,A-v[t],C-2*R);p[t]+=L*I;let U=Vn(R+1,A-v[t],C-2*R-1)-I,V=0;for(let G=0;G<this.players;G++){if(G===t||x[G]===0)continue;const F=x[G],$=A-v[G],q=C-2*F,J=Vn(F,$,q);if(p[G]+=L*J,U+=m*(J-Vn(F,$,q+1)),F>v[G]){const re=J-Vn(F-1,$,q+1);for(const le of b)c[le]===G&&(l[le]+=L*m*re)}V-=m*(Vn(F,$,q-1)-J)}const j=Vn(R,A-v[t],C-2*R-1),O=Vn(R+1,A-v[t],C-2*R-2);for(const G of b)c[G]===Je?l[G]+=L*U:c[G]!==t&&(l[G]+=L*(j-I+(d?.55*(O-j):.12*V)))}let y=0,E=0;for(let S=0;S<this.players;S++)S!==t&&(y=Math.max(y,p[S]),E+=p[S]);const M=p[t]-(this.rivalWeight-.11)*y-.11*E/(this.players-1);return{protectedPucks:h,priority:l,value:M,empty:_,signature:g}}degree(e,t,n){let s=0;for(const r of this.graph.vertexNeighbors[n])e[r]===t&&s++;return s}advance(e,t,n){const s=e.vertices.slice(),r=e.faces.slice(),o=e.scores.slice(),a=s[t];s[t]=a===Je?this.me:Je;const c=a===Je?e.steals:[...e.steals,{vertex:t,victim:a}];if(n)for(const l of n.tiles){const p=r[l];p!==Je&&o[p]--,o[this.me]++,r[l]=this.me;for(const x of this.graph.faceVertices[l])s[x]=this.me}const u=e.risk+((n==null?void 0:n.risk)||0),f=e.boxesOpened===0&&o[this.me]-u>=this.threshold,h=n!=null&&n.winning?f?1:.84**Math.max(1,e.boxesOpened+n.boxesOpened):0;return{vertices:s,faces:r,scores:o,won:h,risk:u,steals:c,boxesOpened:e.boxesOpened+((n==null?void 0:n.boxesOpened)||0),boxValue:e.boxValue+((n==null?void 0:n.reward)||0),first:e.first===Je?t:e.first,tempo:e.tempo+(n?.015*n.value+this.captureTempo:0)}}refillDiscount(e){if(e.steals.length===0||e.scores[this.me]===0)return 0;let t;const n=new Uint8Array(this.players);for(const{vertex:r,victim:o}of e.steals)e.vertices[r]!==Je||e.scores[o]===0||n[o]>=this.replyMoves[o]||(t??(t=e.vertices.slice()),t[r]=o,n[o]++);if(!t)return 0;const s=this.profile({...e,vertices:t},this.me,0).value;return .72*Math.max(0,e.profile.value-s)}tactics(e,t,n,s,r,o){const{vertexNeighbors:a,vertexCount:c}=this.graph,{vertices:u}=e,f=new Int32Array(c).fill(Je),h=new Uint8Array(c),l=new Array(c),p=[],x=[],v=new Set;let m=0;for(let g=0;g<c;g++){if(u[g]!==t||f[g]!==Je)continue;const y=[g];f[g]=g;for(let E=0;E<y.length;E++)for(const M of a[y[E]])u[M]===t&&f[M]===Je&&(f[M]=g,y.push(M))}for(let g=0;g<c;g++)u[g]===t||s[g]||(h[g]=u[g]===Je?1:2,!(h[g]>n)&&(l[g]=a[g].map(y=>f[y]).filter(y=>y!==Je),l[g].length&&p.push(g)));const d=(g,y)=>{if(m>=r)return;const E=g.slice().sort((T,A)=>T-A).join(",");if(v.has(E))return;v.add(E),m++;const M=g.map(T=>u[T]);for(const T of g)u[T]=t;const S=this.captures(e,t);for(let T=0;T<g.length;T++)u[g[T]]=M[T];if(!S.length)return;const w=this.captureOutcome(e,t,S),b=w.value-15*(y-1)+(w.winning?w.certain?Yi:Yi*.84:0);x.push({holes:g,cost:y,value:b,outcome:w})},_=[];for(const g of p){const y=l[g];y.length<2||(new Set(y).size<y.length?d([g],h[g]):_.push(g))}if(n>=2){for(const g of p){if(m>=r)break;for(const y of a[g]){const E=h[g]+h[y];if(!(!l[y]||E>n)&&(y>g&&l[g].some(M=>l[y].includes(M))&&d([g,y],E),!(E>=n)))for(const M of a[y]){const S=E+h[M];M<=g||!l[M]||S>n||l[g].some(w=>l[M].includes(w))&&d([g,y,M],S)}}}for(let g=0;g<_.length&&m<r;g++){const y=_[g];for(let E=g+1;E<_.length&&m<r;E++){const M=_[E],S=h[y]+h[M];S<=n&&l[y].filter(w=>l[M].includes(w)).length>=2&&d([y,M],S)}}}return x.sort((g,y)=>y.value-g.value).slice(0,o)}actions(e,t,n){const{vertices:s}=e,r=[],o=this.captures(e,this.me).length>0;for(let a=0;a<s.length;a++){const c=s[a];if(c===this.me||t.protectedPucks[a])continue;let u=t.priority[a];n&&(u+=this.hints[a]+this.noise[a]);let f;if(c===Je&&(o||this.degree(s,this.me,a)>=2)){s[a]=this.me;const h=this.captures(e,this.me);s[a]=Je,h.length&&(f=this.captureOutcome(e,this.me,h),u+=f.value*.85,f.winning&&(u+=f.certain?Yi:Yi*.84))}r.push({vertex:a,outcome:f,value:u})}return r.sort(l_).slice(0,this.branch)}prepareHints(e,t,n){const s=this.tactics(e,this.me,n,t,this.tacticalChecks,8);for(const o of s)for(const a of o.holes)this.hints[a]=Math.max(this.hints[a],Math.min(500,o.value*.47/o.cost));const r=new Float64Array(this.graph.vertexCount);for(let o=0;o<this.players;o++){if(o===this.me)continue;const a=this.tactics(e,o,this.replyMoves[o],t,this.tacticalChecks,8);for(const c of a){const u=Math.min(450,Math.max(0,c.value-57)*.55*this.threatWeight);for(const f of c.holes)e.vertices[f]===Je&&(r[f]=Math.max(r[f],u*.75));for(const f of c.outcome.tiles)for(const h of this.graph.faceVertices[f])e.vertices[h]===o&&!t[h]&&(r[h]=Math.max(r[h],u))}}for(let o=0;o<this.hints.length;o++)this.hints[o]+=r[o]}replyValue(e){let t=0;for(let n=0;n<this.players;n++){if(n===this.me)continue;const[s]=this.tactics(e,n,this.replyMoves[n],e.profile.protectedPucks,this.tacticalChecks,1);s&&(t=Math.max(t,s.outcome.winning?s.value*.95:Math.max(0,s.value-52)*.5*this.threatWeight+(e.scores[n]===0?this.firstLandValue*this.threatWeight:0)))}return t}endValue(e){if(e.won)return e.won*Yi;if(e.profile.empty>0)return null;const{vertices:t,faces:n}=e,{faceVertices:s}=this.graph,{protectedPucks:r}=e.profile;for(let c=0;c<n.length;c++){if(n[c]!==Je)continue;const u=s[c];let f=Je,h=Je,l=0,p=0,x=!1,v=!1;for(const m of u){const d=t[m];f===Je||f===d?(f=d,l++,x||(x=!r[m])):(h===Je||h===d)&&(h=d,p++,v||(v=!r[m]))}if(l===u.length-1&&p===1&&v||p===u.length-1&&l===1&&x)return null}let o=0;for(let c=0;c<this.players;c++)c!==this.me&&(o=Math.max(o,e.scores[c]));const a=e.scores[this.me]-o;return Math.sign(a)*Yi+a}choose(e,t){e.profile=this.profile(e,this.me,t);const n=e.vertices.findIndex((f,h)=>f!==this.me&&!e.profile.protectedPucks[h]);if(n===Je)return Je;this.prepareHints(e,e.profile.protectedPucks,t);let s=[e],r=[];for(let f=0;f<t;f++){const h=[];for(const x of s){const v=this.actions(x,x.profile,f===0);!v.length&&f>0&&r.push(x);for(const m of v){const d=this.advance(x,m.vertex,m.outcome);if(d.won===1)return d.first;d.profile=this.profile(d,this.me,t-f-1),d.end=d.profile.empty===0||d.won?this.endValue(d):null;const _=d.profile.value+d.boxValue+d.tempo+this.noise[d.first];d.value=d.end??_,f===t-1&&d.end===null&&(d.value-=this.refillDiscount(d)),d.rank=d.value+(t-f>1?.28*this.hints[d.first]:0),d.end!==null?r.push(d):h.push(d)}}if(!h.length)break;h.sort((x,v)=>v.rank-x.rank);const l=new Set,p=new Map;s=[];for(const x of h){const v=x.profile.signature,m=p.get(x.first)||0;if(!(l.has(v)||m>=Math.ceil(this.width/3))&&(l.add(v),p.set(x.first,m+1),s.push(x),s.length>=this.width))break}f===t-1&&(r=r.concat(s))}r.sort((f,h)=>h.value-f.value);let o=n,a=-1/0;const c=new Map;let u=0;for(const f of r){if(f.value<=a||u>=this.replies)break;const h=c.get(f.first)||0;if(h>=3)continue;c.set(f.first,h+1),u++;const l=f.end??f.value-this.replyValue(f);l>a&&(a=l,o=f.first)}return o}}function u_(i){var a;const e=Lt(i.connectivity);if(!e||e.vertexCount===0||e.faceCount===0)return Je;const t=new f_(e,i),n=new Int16Array(e.vertexCount).fill(Je),s=new Int16Array(e.faceCount).fill(Je),r=new Int16Array(t.players);for(const[c,u]of i.vertexOwners)n[c]=u;for(const[c,u]of i.faceOwners)s[c]=u,r[u]++;for(let c=0;c<r.length;c++)Number.isFinite((a=i.scores)==null?void 0:a[c])&&(r[c]=i.scores[c]);const o={vertices:n,faces:s,scores:r,steals:[],first:Je,risk:0,boxesOpened:0,boxValue:0,tempo:0};return t.choose(o,Math.min(4,Math.max(1,i.movesRemaining||1)))}const h_=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:u_},Symbol.toStringTag,{value:"Module"})),Os=200,kl=160,d_=.45,da=99,zl=(()=>{const i=new Float64Array(da+1);for(let e=1;e<da;e++)i[e]=e<=6?kl*Math.pow(d_,e):0;return i[0]=kl,i})(),Vl=1e6,ai={myBeam:12,myLeaves:40,oppBeam:8,followBeam:6,ringCost:4,ringScale:.5,loopCap:140},p_={myBeam:8,myLeaves:24,oppBeam:6,followBeam:4};function m_(i,e){const{vertexOwners:t,faceOwners:n,mysteryBoxData:s,scores:r,players:o}=e,a=(o==null?void 0:o.length)||(r==null?void 0:r.length)||2,c=new Int8Array(i.vertexCount).fill(-1);for(const[l,p]of t)c[l]=p;const u=new Int8Array(i.faceCount).fill(-1);for(const[l,p]of n)u[l]=p;const f=new Uint8Array(i.faceCount);for(let l=0;l<i.faceCount;l++)i.faceIsPentagon[l]&&(f[l]=!s||s.has(l)&&s.get(l)!==!1?1:0);const h=new Int16Array(a);for(let l=0;l<a;l++)h[l]=(r==null?void 0:r[l])||0;return{vo:c,fo:u,box:f,sc:h,ev:new Float64Array(a),winner:-1,np:a}}function pa(i){return{vo:i.vo.slice(),fo:i.fo.slice(),box:i.box.slice(),sc:i.sc.slice(),ev:i.ev.slice(),winner:i.winner,np:i.np}}function zs(i,e,t,n){const s=i.vertexToFaces[t];for(let r=0;r<s.length;r++)if(e[s[r]]===n)return!0;return!1}function Gl(i,e,t,n,s){const r=i.faceVertices[n];let o=0;for(let a=0;a<r.length;a++){const c=e[r[a]];if(c!==s)if(c===-1)o+=1;else{if(zs(i,t,r[a],c))return da;o+=2}}return o}function tu(i,e,t,n){if(e.fo[t]!==-1)return 0;let r=zl[Gl(i,e.vo,e.fo,t,n)];const o=e.np;let a=0;for(let c=0;c<o;c++)c!==n&&(a+=zl[Gl(i,e.vo,e.fo,t,c)]);return r-a/Math.max(1,o-1)}function Ho(i,e,t){if(e.winner>=0)return e.winner===t?Vl:-Vl;const n=e.np;let s=0,r=0;for(let o=0;o<n;o++)o===t?s+=Os*e.sc[o]+e.ev[o]:r+=Os*e.sc[o]+e.ev[o];s-=r/Math.max(1,n-1);for(let o=0;o<i.faceCount;o++)s+=tu(i,e,o,t);return s}function Bs(i,e,t,n){const s=i.vertexNeighbors[t];let r=0;for(let o=0;o<s.length;o++)e[s[o]]===n&&r++;return r}function Fa(i,e,t,n,s,r){const{vo:o,fo:a,sc:c}=e;if(o[n]=t,Bs(i,o,n,t)<2)return 0;const u=i.faceCount,{visited:f,queue:h}=r;f.fill(0);const l=u/2,p=[];for(let v=0;v<u;v++){if(f[v])continue;let m=0,d=0;for(h[d++]=v,f[v]=1;m<d;){const _=h[m++],g=i.faceNeighbors[_];for(let y=0;y<g.length;y++){const E=g[y];f[E.neighbor]||o[E.v1]===t&&o[E.v2]===t||(f[E.neighbor]=1,h[d++]=E.neighbor)}}if(d<l){const _=[];for(let g=0;g<d;g++)a[h[g]]!==t&&_.push(h[g]);_.length&&p.push({size:d,faces:_})}}if(!p.length)return 0;p.sort((v,m)=>v.size-m.size);let x=0;for(const v of p){for(const m of v.faces){if(e.winner>=0)return x;const d=a[m];if(d===t)continue;d!==-1&&c[d]--,c[t]++,x++,a[m]=t;const _=i.faceVertices[m];for(let g=0;g<_.length;g++)o[_[g]]=t;if(i.faceIsPentagon[m]&&e.box[m]){e.box[m]=0;let g=0,y=0;const E=new Set;for(let M=0;M<_.length;M++)for(const S of i.vertexToFaces[_[M]]){if(S===m||E.has(S))continue;E.add(S);const w=a[S];w===t?g++:w!==-1&&y++}e.ev[t]+=30-.16*Os*(1+g)+.16*Os*y}}if(c[t]>=s)return e.winner=t,x}return x}function g_(i,e,t,n,s,r){return e.vo[n]===-1?Fa(i,e,t,n,s,r):(e.vo[n]=-1,0)}function Hl(i,e,t,n){const s=i.vertexToFaces[t];let r=0;for(let o=0;o<s.length;o++)r+=tu(i,e,s[o],n);return r}function Wl(i,e,t,n,s,r){const o=new Map;let a=0;const{vo:c}=e;for(let u=0;u<i.vertexCount&&a<r;u++){if(c[u]!==-1||Bs(i,c,u,t)<1)continue;const f=i.vertexNeighbors[u];for(let h=0;h<f.length&&a<r;h++){const l=f[h];if(l<u||c[l]!==-1||Bs(i,c,l,t)<1)continue;a++;const p=pa(e);p.vo[u]=t;const x=Fa(i,p,t,l,n,s);if(x>=2||p.winner===t){const v=(p.winner===t?400:0)+x*55;o.set(u,Math.max(o.get(u)||0,v)),o.set(l,Math.max(o.get(l)||0,v))}}}return o}function Wo(i,e,t,n,s){const{visited:r,queue:o}=s;r.fill(0);let a=0,c=0;o[c++]=n,r[n]=1;const u=i.faceCount/2;for(;a<c;){const f=o[a++],h=i.faceNeighbors[f];for(let l=0;l<h.length;l++){const p=h[l];if(!r[p.neighbor]&&!(e[p.v1]===t&&e[p.v2]===t)&&(r[p.neighbor]=1,o[c++]=p.neighbor,c>=u))return null}}return c<u?Array.from(o.subarray(0,c)):null}function Xl(i,e,t,n,s){const{vo:r,fo:o}=e,a=x=>r[x]===-1||r[x]!==t&&!zs(i,o,x,r[x]),c=new Uint8Array(i.vertexCount),u=[];for(let x=0;x<i.vertexCount;x++)a(x)&&Bs(i,r,x,t)>=1&&(c[x]=1,u.push(x));const f=u.slice();for(const x of u)for(const v of i.vertexNeighbors[x])a(v)&&!c[v]&&(c[v]=1,f.push(v));if(f.length===0)return[];const h=r.slice();for(const x of f)h[x]=t;const l=new Uint8Array(i.faceCount),p=[];for(let x=0;x<i.faceCount;x++){if(l[x]||o[x]===t)continue;if(!Wo(i,h,t,x,s)){l[x]=1;continue}const m=new Int16Array(i.vertexCount).fill(-1),d=[];for(const w of i.faceVertices[x])m[w]=0,d.push(w);for(let w=0;w<d.length;w++)for(const b of i.vertexNeighbors[d[w]])m[b]===-1&&(m[b]=m[d[w]]+1,d.push(b));const _=f.slice().sort((w,b)=>m[b]-m[w]||w-b),g=h.slice();for(const w of _){const b=g[w];g[w]=r[w],Wo(i,g,t,x,s)||(g[w]=b)}const y=Wo(i,g,t,x,s);if(!y){l[x]=1;continue}let E=0;for(const w of y)l[w]=1,o[w]!==t&&E++;const M=[];let S=0;for(const w of _)g[w]===t&&r[w]!==t&&(M.push(w),S+=r[w]===-1?1:2);E>=2&&M.length>0&&S<=n&&p.push({gain:E,cost:S,verts:M})}return p}function ql(i,e,t,n){for(const s of i){if(s.gain<3)continue;const r=s.cost<=e,o=Os*s.gain*(r?t:t*.4)/s.cost;for(const a of s.verts)o>(n.get(a)||0)&&n.set(a,o)}return n}function Xo(i,e,t,n,s,r,o,a,c,u=!1){const f=t===s?1:-1;let h=[{st:e,seq:[],val:Ho(i,e,s),score:0,bsum:0}];for(let l=0;l<n;l++){const p=[],x=new Set;for(const v of h){if(v.st.winner>=0){p.push(v);continue}const{st:m}=v,{vo:d,fo:_}=m,g=[];for(let E=0;E<i.vertexCount;E++){const M=d[E];let S=!1;if(M===t)continue;if(M!==-1){if(zs(i,_,E,M))continue;S=!0}const w=Hl(i,m,E,s);let b,T=null;if(!S&&Bs(i,d,E,t)>=2){const A=pa(m);(Fa(i,A,t,E,o,a)>0||A.winner>=0)&&(T={st:A,val:Ho(i,A,s)})}if(T)b=f*T.val;else{d[E]=S?-1:t;const A=Hl(i,m,E,s);d[E]=M,b=f*(v.val+A-w)}c&&c.has(E)&&(l===0||u)&&(b+=c.get(E)),g.push({v:E,key:b,exact:T,steal:S})}g.sort((E,M)=>M.key-E.key);const y=Math.min(r,g.length);for(let E=0;E<y;E++){const M=g[E];let S,w;M.exact?(S=M.exact.st,w=M.exact.val):(S=pa(m),g_(i,S,t,M.v,o,a),w=Ho(i,S,s));const b=v.seq.concat(M.v).sort((A,C)=>A-C).join(",");if(x.has(b))continue;x.add(b);const T=v.bsum+(c&&c.has(M.v)&&(l===0||u)?c.get(M.v):0);p.push({st:S,seq:v.seq.concat(M.v),val:w,bsum:T,score:f*w+T})}}if(!p.length)break;p.sort((v,m)=>m.score-v.score),h=p.slice(0,r*2)}return h.sort((l,p)=>p.score-l.score),h}function v_(i,e,t,n){let s=-1;for(let r=0;r<i.vertexCount;r++){if(e[r]===-1)return r;s===-1&&e[r]!==n&&!zs(i,t,r,e[r])&&(s=r)}return s}function __(i){var A;const e=Lt(i.connectivity);if(!e)return-1;const t=i.playerId,n=m_(e,i),s=v_(e,n.vo,n.fo,t);if(s===-1)return-1;const r=n.np,o=Math.floor(e.faceCount/r)+1,a={visited:new Uint8Array(e.faceCount),queue:new Int32Array(e.faceCount)},c=Math.min(3,Math.max(1,i.movesRemaining||1)),u=3,h=e.vertexCount>100?p_:ai,l=typeof i.rng=="function"?i.rng:Math.random,p=(A=i.players)!=null&&A.length?i.players.map(C=>C.id):Array.from({length:r},(C,L)=>L),x=p[(p.indexOf(t)+1)%p.length],v=3,m=Wl(e,n,t,o,a,ai.loopCap),d=x!==t?Wl(e,n,x,o,a,ai.loopCap):null,_=new Map(m);if(d)for(const[C,L]of d)_.set(C,(_.get(C)||0)+L*.6);const g=new Map;x!==t&&ql(Xl(e,n,x,ai.ringCost,a),v,ai.ringScale,g);const y=ql(Xl(e,n,t,ai.ringCost+2,a),c,ai.ringScale*.6,new Map);for(const[C,L]of g)_.set(C,(_.get(C)||0)+L*.5);for(const[C,L]of y)_.set(C,(_.get(C)||0)+L);const E=new Map(d||[]);for(const[C,L]of g)E.set(C,Math.max(E.get(C)||0,L));const M=Xo(e,n,t,c,t,h.myBeam,o,a,_);if(!M.length||!M[0].seq.length)return s;let S=null;const w=M.slice(0,h.myLeaves);for(const C of w){if(C.st.winner===t)return C.seq[0];let L=C.val;if(x!==t&&C.st.winner<0){const R=Xo(e,C.st,x,v,t,h.oppBeam,o,a,E,!0);if(R.length){let I=R[0];for(const U of R)U.val<I.val&&(I=U);if(L=I.val,h.followBeam>0&&I.st.winner<0){const U=Xo(e,I.st,t,u,t,h.followBeam,o,a,null);U.length&&(L=U[0].val)}}}L+=l()*.01,(!S||L>S.val)&&(S={val:L,mv:C.seq[0]})}const b=S.mv;return n.vo[b]===-1||n.vo[b]!==t&&!zs(e,n.fo,b,n.vo[b])?b:s}const x_=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:__},Symbol.toStringTag,{value:"Module"}));function y_(i){const{connectivity:e,vertexOwners:t,faceOwners:n,playerId:s,mysteryBoxData:r,players:o=[],scores:a=[]}=i,c=Lt(e);if(!c)return-1;const u=i.rng||(()=>.5),f=o.length||a.length||2,h=Math.floor(c.faceCount/f)+1,l=Math.max(1,Math.min(3,i.movesRemaining||1)),p=Array.from({length:f},(C,L)=>a[L]||0),x=Array.from({length:c.vertexCount},()=>u()*.001),v=(C,L,R)=>{const I=C.get(R);return I!==void 0&&yn(c,R,I,L)},m=(C,L,R,I)=>!C.has(R)||C.get(R)!==I&&!v(C,L,R),d=(C,L,R)=>{if(!c.faceIsPentagon[C]||!r||!r.has(C)||r.get(C)===!1)return 0;const I=new Set;for(const j of c.faceVertices[C])for(const O of c.vertexToFaces[j])I.add(O);let U=0,V=0;for(const j of I)L.get(j)===R?U++:L.has(j)&&V++;return .16*(U*1.1-V*.7)-.12};function _(C,L,R){let I=0;for(let U=0;U<c.faceCount;U++){if(L.get(U)===R)continue;let V=0,j=0,O=0,G=0;for(const re of c.faceVertices[U]){const le=C.get(re);le===R?(V++,v(C,L,re)&&j++):le!==void 0&&(O++,v(C,L,re)&&G++)}if(G)continue;const $=c.faceVertices[U].length-V+O;if(!V||$>5)continue;const q=[0,.78,.45,.25,.12,.055][$]||0,J=.58+.42*j/V;I+=q*J*(L.has(U)?1.4:1)*(c.faceIsPentagon[U]?1.06:1)}return I}function g(C,L,R,I){const U=[];for(let V=0;V<c.vertexCount;V++){if(!m(C,L,V,R))continue;const j=C.get(V);let O=x[V];if(j!==void 0){for(const G of c.vertexToFaces[V]){let F=0,$=0;for(const q of c.faceVertices[G])C.get(q)===R?F++:C.get(q)===j&&$++;O+=F*F*.1+$*$*.08}O-=.35}else{let G=0;for(const F of c.vertexNeighbors[V])C.get(F)===R&&G++;O+=G*.18+(G>=2?.25:0);for(const F of c.vertexToFaces[V]){if(L.get(F)===R)continue;let $=0,q=0,J=!1,re=0;for(const le of c.faceVertices[F]){const z=C.get(le);z===R?($++,v(C,L,le)&&re++):z!==void 0&&(q++,v(C,L,le)&&(J=!0))}if(!J){const le=c.faceVertices[F].length-$+q,z=[0,2.2,1.15,.59,.29,.15,.07][le]||0;O+=z*(.7+re*.12)*(L.has(F)?1.35:1),c.faceIsPentagon[F]&&le>=3&&(O+=.08)}}}U.push({v:V,s:O})}return U.sort((V,j)=>j.s-V.s),U.slice(0,I).map(V=>V.v)}function y(C,L,R){const I=new Map(C.vo),U=new Map(C.fo),V=C.sc.slice();let j=C.bonus;if(I.has(R))I.delete(R);else{I.set(R,L);let O=0;for(const G of c.vertexNeighbors[R])I.get(G)===L&&O++;if(O>=2){const G=pt(c,I,U,L);for(const F of G.capturedFaces){const $=U.get(F);if($!==L){j-=d(F,U,L),$!==void 0&&V[$]--,V[L]++,U.set(F,L);for(const q of c.faceVertices[F])I.set(q,L);if(V[L]>=h)break}}}}return{vo:I,fo:U,sc:V,bonus:j,first:C.first===void 0?R:C.first}}function E(C,L){let R=0;for(let I=0;I<f;I++)I!==L&&(R=Math.max(R,C.sc[I]));return C.sc[L]>=h?1e4+C.sc[L]:(C.sc[L]-p[L])*3.4+(Math.max(...p.filter((I,U)=>U!==L),0)-R)*2.5+_(C.vo,C.fo,L)+C.bonus}const M={vo:t,fo:n,sc:p,bonus:0},S=g(t,n,s,c.vertexCount);if(!S.length)return-1;const w=[];for(let C=0;C<f;C++)if(C!==s)for(let L=0;L<c.vertexCount;L++){if(!m(t,n,L,C))continue;let R=0;for(const j of c.vertexNeighbors[L])t.get(j)===C&&R++;if(R<2)continue;const I=pt(c,t,n,C,[L]);if(!I.capturedFaces.length)continue;const V=(p[C]+I.capturedFaces.length>=h?1e3:0)+I.capturedFaces.length*2+I.stolenFaces.length*2;w.push({p:C,v:L,severity:V,faces:I.capturedFaces})}let b=[M],T=null;const A=c.vertexCount>400?8:14;for(let C=0;C<l;C++){const L=[];for(const R of b){const I=g(R.vo,R.fo,s,C?9:22);if(C===0){for(const U of w)m(R.vo,R.fo,U.v,s)&&!I.includes(U.v)&&I.push(U.v);for(let U=0;U<c.vertexCount;U++){if(!m(R.vo,R.fo,U,s))continue;let V=0;for(const j of c.vertexNeighbors[U])R.vo.get(j)===s&&V++;V>=2&&!I.includes(U)&&I.push(U)}}for(const U of I){const V=y(R,s,U);let j=E(V,s);if(C===l-1&&j<1e4)for(const O of w){const G=V.vo.get(O.v);if(G===O.p||G!==void 0&&v(V.vo,V.fo,O.v))continue;const F=pt(c,V.vo,V.fo,O.p,[O.v]),$=F.capturedFaces.length;$&&(j-=V.sc[O.p]+$>=h?900:Math.min(7,$*1.5+F.stolenFaces.length))}V.value=j+x[V.first],L.push(V),j>=1e4&&(!T||j>T.value)&&(T=V)}}if(!L.length)break;if(L.sort((R,I)=>I.value-R.value),b=L.slice(0,A),T)return T.first}return b.length&&b[0].first!==void 0?b[0].first:S[0]}const M_=Object.freeze(Object.defineProperty({__proto__:null,chooseMove:y_},Symbol.toStringTag,{value:"Module"})),Vs=100,nu=Object.freeze([{id:"easy",name:"AI - Easy",shortName:"EASY",kind:"builtin",defaultInTournament:!1},{id:"medium",name:"AI - Medium",shortName:"MED",kind:"builtin",defaultInTournament:!1},{id:"hard",name:"Hard (Baseline)",shortName:"HARD",kind:"builtin",defaultInTournament:!0}]),Wr=Object.freeze([{id:"sol-6-2-high",name:"Sol 6.2 High",shortName:"SOL",modulePath:"./bots/sol-6-2-high.js",kind:"model"},{id:"astra-6-2-high",name:"Astra 6.2 High",shortName:"AST",modulePath:"./bots/astra-6-2-high.js",kind:"model"},{id:"neon-4-high",name:"Neon 4 High",shortName:"NEO",modulePath:"./bots/neon-4-high.js",kind:"model"},{id:"fable-5-2-high",name:"Fable 5.2 High",shortName:"FAB",modulePath:"./bots/fable-5-2-high.js",kind:"model"},{id:"terra-6-1-high",name:"Terra 6.1 High",shortName:"TER",modulePath:"./bots/terra-6-1-high.js",kind:"model"},{id:"luna-6-high",name:"GPT-6 Luna High",shortName:"LUNA",modulePath:"./bots/luna-6-high.js",kind:"model"},{id:"mythos-5-2-high",name:"Claude Mythos 5.2 High",shortName:"MYTH",modulePath:"./bots/mythos-5-2-high.js",kind:"model"},{id:"sonnet-5-5-high",name:"Claude Sonnet 5.5 High",shortName:"SONN",modulePath:"./bots/sonnet-5-5-high.js",kind:"model"}]),S_=new Map(Wr.map(i=>[i.id,i])),Si=new Map;function b_(){for(const i of nu)Si.set(i.id,{...i,chooseMove:e=>fv({connectivity:e.connectivity,vertexOwners:e.vertexOwners,faceOwners:e.faceOwners,mysteryBoxData:e.mysteryBoxData??null,playerId:e.playerId,difficulty:i.id,movesRemaining:e.movesRemaining,players:e.players,scores:e.scores,rng:e.rng,budgetMs:e.budgetMs})})}b_();function E_(i,e,t={}){if(!i||!e||typeof e.chooseMove!="function")return!1;const n=S_.get(i),s={id:i,name:t.name||(n==null?void 0:n.name)||i,shortName:t.shortName||(n==null?void 0:n.shortName)||i.slice(0,4).toUpperCase(),kind:t.kind||(n==null?void 0:n.kind)||"model",modulePath:t.modulePath||(n==null?void 0:n.modulePath)||null,defaultInTournament:t.defaultInTournament??!0,chooseMove:e.chooseMove};return Si.set(i,s),!0}function T_(i={}){let e=0;for(const t of Wr){const n=i[t.modulePath];n&&typeof n.chooseMove=="function"&&E_(t.id,n)&&e++}return e}function ei(i){return i&&(Si.get(String(i).toLowerCase())||Si.get(i))||null}function w_(i){return!!ei(i)}function iu(){const i=[],e=new Set;for(const t of Wr){const n=Si.get(t.id);n&&(i.push(n),e.add(t.id))}for(const[t,n]of Si)n.kind!=="builtin"&&!e.has(t)&&i.push(n);return i}function Ps(){return[...nu.map(e=>Si.get(e.id)).filter(Boolean),...iu()]}function pi(i){const e=ei(i);return e?e.name:String(i||"AI")}function A_(i){const e=ei(i);return e?e.shortName:"AI"}function C_(i,e,t,n,s,{allowVoluntaryPass:r=!1}={}){if(!i||!i.vertices)return!1;if(s===-1)return r?!0:!Fs(i,e,t,n).hasAnyMove;if(!Number.isInteger(s)||s<0||s>=i.vertices.length)return!1;if(!e.has(s))return!0;const o=e.get(s);return o===n?!1:!Ir(i,s,o,t)}function R_(i,e){const t=Array.isArray(e.players)?e.players.map(n=>n&&typeof n=="object"?{...n}:n):[];return{connectivity:e.connectivity,vertexOwners:new Map(e.vertexOwners),faceOwners:new Map(e.faceOwners),mysteryBoxData:e.mysteryBoxData?new Map(e.mysteryBoxData):null,playerId:e.playerId,difficulty:i,movesRemaining:e.movesRemaining??1,players:t,scores:Array.isArray(e.scores)?[...e.scores]:[],rng:typeof e.rng=="function"?e.rng:Math.random,budgetMs:e.budgetMs??Vs}}function su(i,e){const t=ei(i);if(!t)return{move:-1,rawMove:-1,isLegal:!1,error:`Strategy "${i}" is not installed`,durationMs:0};const n=t.kind==="builtin"?{...e,difficulty:t.id,rng:typeof e.rng=="function"?e.rng:null,budgetMs:e.budgetMs??75}:R_(t.id,e),s=typeof performance<"u"?performance.now():Date.now();let r=-1,o=null;try{r=t.chooseMove(n)}catch(u){o=u instanceof Error?u.message:String(u),r=-1}const a=(typeof performance<"u"?performance.now():Date.now())-s;return!o&&C_(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId,r,{allowVoluntaryPass:t.kind==="builtin"})?{move:r,rawMove:r,isLegal:!0,error:null,durationMs:a}:{move:-1,rawMove:r,isLegal:!1,error:o||`Illegal move returned: ${String(r)}`,durationMs:a}}function P_(i,e){const t=w_(i)?i:"medium",n=su(t,e);if(n.isLegal)return n.move;const s=Fs(e.connectivity,e.vertexOwners,e.faceOwners,e.playerId);return s.emptyVertices.length>0?s.emptyVertices[0]:s.stealableVertices.length>0?s.stealableVertices[0]:-1}const L_=Object.assign({"./bots/astra-6-2-high.js":Mv,"./bots/fable-5-2-high.js":kv,"./bots/luna-6-high.js":Vv,"./bots/mythos-5-2-high.js":e_,"./bots/neon-4-high.js":a_,"./bots/sol-6-2-high.js":h_,"./bots/sonnet-5-5-high.js":x_,"./bots/terra-6-1-high.js":M_});T_(L_);class ru{constructor(){this.events=[],this.turnNumber=1,this.gameId=null,this.startedAt=null,this.config={},this.players=[],this.status="idle",this.summary=null,this._persistChain=Promise.resolve()}reset(e={},t=[]){const n=new Date().toISOString().replace(/[:.]/g,"-"),s=Math.random().toString(36).slice(2,8);this.gameId=`game_${n}_${s}`,this.startedAt=new Date().toISOString(),this.events=[],this.turnNumber=1,this.config={...e},this.players=t.map(r=>({id:r.id,name:r.name,type:r.type,difficulty:r.difficulty||null,color:r.color&&typeof r.color.getHexString=="function"?`#${r.color.getHexString()}`:String(r.color||"")})),this.status="active",this.summary=null,this._persist({gameId:this.gameId,startedAt:this.startedAt,status:this.status,config:this.config,players:this.players,events:[]})}log(e,t,n=null,s={}){this.gameId||this.reset();const r={id:this.events.length+1,turn:this.turnNumber,timestamp:new Date,playerIndex:e?e.id:null,playerName:e?e.name:"System",action:t,targetIndex:n,details:s};this.events.unshift(r),console.log(`[LOG] Turn ${this.turnNumber}: ${r.playerName} - ${t}`,s);const o={gameId:this.gameId,status:t==="GAME_OVER"?"completed":this.status,event:{...r,timestamp:r.timestamp.toISOString()}};t==="GAME_OVER"&&(this.status="completed",this.summary=this._buildSummary(s),o.summary=this.summary),this._persist(o)}incrementTurn(){this.turnNumber++}getHistory(){return this.events}flush(){return this._persistChain}_buildSummary(e={}){const t=[...this.events].reverse(),n={};this.players.forEach(s=>{n[s.id]={name:s.name,type:s.type,difficulty:s.difficulty,places:0,takeovers:0,undos:0,captures:0,bombs:0,nukes:0,torpedoes:0,bonusMoves:0,penaltyMoves:0,noMoves:0,turns:0}});for(const s of t){const r=s.playerIndex!==null?n[s.playerIndex]:null;if(r){if(s.action==="PLACE")r.places++;else if(s.action==="TAKEOVER")r.takeovers++;else if(s.action==="UNDO")r.undos++;else if(s.action==="CAPTURE_LAND")r.captures++;else if(s.action==="BOMB_TRIGGERED")r.bombs++;else if(s.action==="NUKE_STRIKE")r.nukes++;else if(s.action==="TORPEDO_STRIKE")r.torpedoes++;else if(s.action==="NO_MOVES")r.noMoves++;else if(s.action==="TURN_START")r.turns++;else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="BONUS"){const o=String(s.details.message||"").match(/\+(\d+)/);o&&(r.bonusMoves+=parseInt(o[1],10))}else if(s.action==="MYSTERY_BOX"&&s.details&&s.details.result==="PENALTY"){const o=String(s.details.message||"").match(/-(\d+)/);o&&(r.penaltyMoves+=parseInt(o[1],10))}}}return{winner:e.winner??-1,ties:e.ties||[],scores:e.scores||[],totalTurns:this.turnNumber,totalEvents:this.events.length,statsByPlayer:n}}_persist(e){}}const Kt=Math.PI/2,_t=Math.PI,vt=Math.PI*2;function ma(i){let e=((i+_t)%vt+vt)%vt-_t;return e<-_t&&(e+=vt),e}function qo(i,e=0,t=0){const n=Math.cos(-e),s=Math.sin(-e),r=i.x*n+i.z*s,o=i.y,a=-i.x*s+i.z*n,c=Math.cos(t),u=Math.sin(t),f=r,h=o*c-a*u,l=o*u+a*c;return{x:f,y:h,z:l}}function os(i){const e=Math.hypot(i.x,i.y,i.z)||1,t=Math.asin(Math.max(-1,Math.min(1,i.y/e)));return{lon:Math.atan2(i.x,i.z),lat:t}}function nn(i,e){const t=Math.max(-Kt,Math.min(Kt,e)),n=Math.abs(i),s=i<0?-1:1;let r;if(n<1e-9)r=0;else if(n<=Kt){const o=.5*(_t*_t/(4*n)+n),a=Math.max(0,o*o-t*t);r=s*(Math.sqrt(a)-(o-n))}else{const o=Math.max(0,Kt*Kt-t*t);r=s*(Math.sqrt(o)+(n-Kt))}return{x:r,y:t}}function I_(i,e=8){const t=i.length;if(t<3)return{fillPolys:[],strokePolys:[],iconAnchors:[],enclosesPole:0};let n=0,s=0,r=0;for(let F=0;F<t;F++)n+=i[F].x,s+=i[F].y,r+=i[F].z;const o=Math.hypot(n,s,r)||1,a={x:n/o,y:s/o,z:r/o},c=i.slice(),u=c[0],f=c[1],h=f.x-u.x,l=f.y-u.y,p=f.z-u.z,x=c[2],v=x.x-u.x,m=x.y-u.y,d=x.z-u.z,_=l*d-p*m,g=p*v-h*d,y=h*m-l*v;_*a.x+g*a.y+y*a.z<0&&c.reverse();const E=(F,$,q)=>{for(let J=0;J<t;J++){const re=c[J],le=c[(J+1)%t],z=re.y*le.z-re.z*le.y,K=re.z*le.x-re.x*le.z,Z=re.x*le.y-re.y*le.x;if(z*F+K*$+Z*q<=1e-7)return!1}return!0},M=E(0,1,0)?1:E(0,-1,0)?-1:0,S=[];for(let F=0;F<t;F++){const $=c[F],q=c[(F+1)%t];for(let J=0;J<e;J++){const re=J/e;let le=$.x+(q.x-$.x)*re,z=$.y+(q.y-$.y)*re,K=$.z+(q.z-$.z)*re;const Z=Math.hypot(le,z,K)||1;if(le/=Z,z/=Z,K/=Z,Math.hypot(le,K)<1e-4){le+=a.x*.001,z+=a.y*.001,K+=a.z*.001;const de=Math.hypot(le,z,K)||1;le/=de,z/=de,K/=de}S.push(os({x:le,y:z,z:K}))}}const w=S.length;if(M!==0){const F=M>0?Kt:-Kt;let $=0,q=-1;for(let W=0;W<w;W++){const te=S[W],oe=S[(W+1)%w],fe=Math.abs(oe.lon-te.lon);fe>q&&(q=fe,$=W)}const J=S[$],re=S[($+1)%w],le=J.lon>=0?_t:-_t,z=-le,K=ma(re.lon-J.lon),Z=Math.abs(K)>1e-9?Math.max(0,Math.min(1,(le-J.lon)/K)):.5,de=J.lat+Z*(re.lat-J.lat),ye=[{lon:z,lat:de}];let Y=0;for(let W=0;W<w;W++){const te=S[($+1+W)%w];ye.push(te),Y+=te.lat}ye.push({lon:le,lat:de});const Be=ye.slice(),Ce=6;for(let W=1;W<=Ce;W++){const te=W/Ce;Be.push({lon:le,lat:de+(F-de)*te})}Be.push({lon:z,lat:F});for(let W=1;W<Ce;W++){const te=W/Ce;Be.push({lon:z,lat:F+(de-F)*te})}const ce=Be.map(W=>nn(W.lon,W.lat)),ue=ye.map(W=>nn(W.lon,W.lat)),Se=Y/w,we=os(a),D=Math.abs(we.lat)>Kt-.16?Se*.45+F*.55:we.lat,P=nn(we.lon,D);return{fillPolys:[ce],strokePolys:[ue],iconAnchors:[P],enclosesPole:M}}const b=[{lon:S[0].lon,lat:S[0].lat}];let T=S[0].lon;for(let F=1;F<w;F++){const $=b[F-1].lon,q=ma(S[F].lon-S[F-1].lon),J=$+q;b.push({lon:J,lat:S[F].lat}),T+=J}const A=T/w;let C=0;A>_t?C=-vt:A<-_t&&(C=vt);let L=1/0,R=-1/0;for(let F=0;F<w;F++)b[F].lon+=C,b[F].lon<L&&(L=b[F].lon),b[F].lon>R&&(R=b[F].lon);const I=[0];L<-_t&&I.push(vt),R>_t&&I.push(-vt);const U=os(a);let V=U.lon;for(;V-(A+C)>_t;)V-=vt;for(;V-(A+C)<-_t;)V+=vt;const j=[],O=[],G=[];for(const F of I){const $=b.map(q=>nn(q.lon+F,q.lat));j.push($),O.push($),G.push(nn(V+F,U.lat))}return{fillPolys:j,strokePolys:O,iconAnchors:G,enclosesPole:0}}class D_{constructor({onVertexClick:e,onTileClick:t,getState:n}){this.onVertexClick=e,this.onTileClick=t,this.getState=n,this.visible=!1,this.centralMeridian=0,this.centerLat=0,this.hoveredVertex=null,this.hoveredFace=null,this.ripples=[],this.torpedoes=[],this._isDragging=!1,this._dragMoved=!1,this._dragStartX=0,this._dragStartY=0,this._dragStartMeridian=0,this._dragStartLat=0,this._projectedVertices=[],this._projectedFaces=[],this._layout={cx:0,cy:0,scale:1},this._createDOM(),this._bindEvents()}_createDOM(){this.container=document.createElement("div"),this.container.id="ortelius-map-container",this.container.style.position="fixed",this.container.style.top="0",this.container.style.left="0",this.container.style.width="100%",this.container.style.height="100%",this.container.style.background="radial-gradient(ellipse at center, #081224 0%, #02040a 100%)",this.container.style.zIndex="500",this.container.style.display="none",this.container.style.userSelect="none",this.canvas=document.createElement("canvas"),this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.container.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.caption=document.createElement("div"),this.caption.style.position="absolute",this.caption.style.bottom="14px",this.caption.style.left="50%",this.caption.style.transform="translateX(-50%)",this.caption.style.fontFamily="'Press Start 2P', cursive",this.caption.style.fontSize="9px",this.caption.style.color="rgba(255,255,255,0.55)",this.caption.style.pointerEvents="none",this.caption.style.textShadow="1px 1px 0 #000",this.caption.innerText="Ortelius Oval Map  •  Drag to pan globe (←→↑↓)",this.container.appendChild(this.caption),document.body.appendChild(this.container)}_bindEvents(){this.canvas.addEventListener("pointerdown",e=>{var t,n;this.visible&&(this._isDragging=!0,this._dragMoved=!1,this._dragStartX=e.clientX,this._dragStartY=e.clientY,this._dragStartMeridian=this.centralMeridian,this._dragStartLat=this.centerLat,(n=(t=this.canvas).setPointerCapture)==null||n.call(t,e.pointerId))}),this.canvas.addEventListener("pointermove",e=>{if(this.visible){if(this._isDragging){const t=e.clientX-this._dragStartX,n=e.clientY-this._dragStartY;if(Math.hypot(t,n)>6){this._dragMoved=!0;const s=this._layout.scale||100,r=-(t/s)*.9,o=n/s*.9;this.centralMeridian=ma(this._dragStartMeridian+r),this.centerLat=Math.max(-Kt,Math.min(Kt,this._dragStartLat+o)),this.render();return}}this._updateHover(e.clientX,e.clientY)}}),this.canvas.addEventListener("pointerup",e=>{var s,r;if(!this.visible)return;const t=this._dragMoved;if(this._isDragging=!1,this._dragMoved=!1,(r=(s=this.canvas).releasePointerCapture)==null||r.call(s,e.pointerId),t)return;this._updateHover(e.clientX,e.clientY);const n=this.getState();n&&n.isNukeTargeting?this.hoveredFace!==null&&this.onTileClick&&this.onTileClick(this.hoveredFace):this.hoveredVertex!==null&&this.onVertexClick&&this.onVertexClick(this.hoveredVertex)}),this.canvas.addEventListener("pointerleave",()=>{this.hoveredVertex=null,this.hoveredFace=null,this.visible&&this.render()}),window.addEventListener("resize",()=>{this.visible&&this.render()})}show(){this.visible=!0,this.container.style.display="block",this.render()}hide(){this.visible=!1,this.container.style.display="none",this.hoveredVertex=null,this.hoveredFace=null}toggle(){return this.visible?this.hide():this.show(),this.visible}addRipple(e,t="#ff4444",n=1200){e&&(this.ripples.push({vec3:{x:e.x,y:e.y,z:e.z},color:t,startTime:Date.now(),duration:n}),this.visible&&this._animateRipples())}addTorpedoTrack(e,t,n=1800){!e||!t||(this.torpedoes.push({fromVec3:{x:e.x,y:e.y,z:e.z},toVec3:{x:t.x,y:t.y,z:t.z},startTime:Date.now(),duration:Math.max(100,n)}),this.visible&&this._animateRipples())}_animateRipples(){!this.visible||this.ripples.length===0&&this.torpedoes.length===0||(this.render(),(this.ripples.length>0||this.torpedoes.length>0)&&requestAnimationFrame(()=>this._animateRipples()))}_toCanvas(e,t){return{cx:this._layout.cx+e*this._layout.scale,cy:this._layout.cy-t*this._layout.scale}}_traceOvalPath(e){e.beginPath();for(let n=0;n<=96;n++){const s=-Kt+n/96*_t,r=nn(_t,s),o=this._toCanvas(r.x,r.y);n===0?e.moveTo(o.cx,o.cy):e.lineTo(o.cx,o.cy)}for(let n=0;n<=96;n++){const s=Kt-n/96*_t,r=nn(-_t,s),o=this._toCanvas(r.x,r.y);e.lineTo(o.cx,o.cy)}e.closePath()}_pointInPoly(e,t,n){let s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){const a=n[r].cx,c=n[r].cy,u=n[o].cx,f=n[o].cy;c>t!=f>t&&e<(u-a)*(t-c)/(f-c+1e-9)+a&&(s=!s)}return s}_updateHover(e,t){const n=this.canvas.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=this.getState();if(!o||!o.connectivity)return;let a=!1;if(o.isNukeTargeting){this.canvas.style.cursor="crosshair";let c=null;for(let u=0;u<this._projectedFaces.length;u++){const f=this._projectedFaces[u];for(const h of f.polys)if(this._pointInPoly(s,r,h)){c=f.faceIdx;break}if(c!==null)break}c!==this.hoveredFace&&(this.hoveredFace=c,a=!0),this.hoveredVertex!==null&&(this.hoveredVertex=null,a=!0)}else{const c=Math.max(12,Math.min(24,this._layout.scale*.16)),u=c*c;let f=null,h=u;for(let l=0;l<this._projectedVertices.length;l++){const p=this._projectedVertices[l],x=s-p.cx,v=r-p.cy,m=x*x+v*v;m<h&&(h=m,f=p.vIdx)}this.canvas.style.cursor=f!==null?"pointer":"grab",f!==this.hoveredVertex&&(this.hoveredVertex=f,a=!0),this.hoveredFace!==null&&(this.hoveredFace=null,a=!0)}a&&this.render()}render(){if(!this.visible)return;const e=this.getState();if(!e||!e.connectivity)return;const{connectivity:t,vertexOwners:n,faceOwners:s,mysteryBoxData:r,players:o,aiMoveTrail:a,isNukeTargeting:c}=e,u=window.devicePixelRatio||1,f=this.container.clientWidth||window.innerWidth,h=this.container.clientHeight||window.innerHeight;(this.canvas.width!==Math.floor(f*u)||this.canvas.height!==Math.floor(h*u))&&(this.canvas.width=Math.floor(f*u),this.canvas.height=Math.floor(h*u));const l=this.ctx;l.save(),l.scale(u,u),l.clearRect(0,0,f,h);const p=Math.max(24,f*.04),x=Math.max(88,h*.12),v=Math.max(46,h*.07),m=Math.max(200,f-p*2),d=Math.max(120,h-x-v),_=Math.min(m/vt,d/_t);this._layout={cx:f/2,cy:x+d/2,scale:_},l.save(),this._traceOvalPath(l),l.fillStyle="#031326",l.fill(),l.clip(),l.strokeStyle="rgba(255,255,255,0.08)",l.lineWidth=1;for(const A of[-60,-30,0,30,60]){const C=A*_t/180,L=nn(-_t,C),R=nn(_t,C),I=this._toCanvas(L.x,L.y),U=this._toCanvas(R.x,R.y);l.beginPath(),l.moveTo(I.cx,I.cy),l.lineTo(U.cx,U.cy),l.stroke()}const g=t.vertices,y=t.faces,E=g.map(A=>qo(A,this.centralMeridian,this.centerLat)),M=E.map(A=>os(A));this._projectedFaces=[];for(let A=0;A<y.length;A++){const C=y[A],L=C.indices.map($=>E[$]),{fillPolys:R,strokePolys:I,iconAnchors:U,enclosesPole:V}=I_(L,8),j=s.get(A);let O;j!==void 0&&o[j]?O=`#${o[j].color.getHexString()}`:C.type==="pentagon"?O="#c2b280":O="#006994";const G=c&&this.hoveredFace===A,F=[];for(let $=0;$<R.length;$++){const q=R[$].map(K=>this._toCanvas(K.x,K.y)),J=I[$].map(K=>this._toCanvas(K.x,K.y)),re=this._toCanvas(U[$].x,U[$].y);F.push(q),l.beginPath(),q.forEach((K,Z)=>{Z===0?l.moveTo(K.cx,K.cy):l.lineTo(K.cx,K.cy)}),l.closePath(),l.fillStyle=O,l.globalAlpha=j!==void 0?.9:.85,l.fill(),l.globalAlpha=1,G&&(l.fillStyle="rgba(255, 0, 0, 0.35)",l.fill()),l.beginPath(),J.forEach((K,Z)=>{Z===0?l.moveTo(K.cx,K.cy):l.lineTo(K.cx,K.cy)}),V===0&&l.closePath(),l.strokeStyle=G?"#ff2222":"rgba(255,255,255,0.45)",l.lineWidth=G?3.5:1.1,l.stroke();const le=re.cx,z=re.cy;if(C.type==="pentagon"&&r&&r.has(A)&&r.get(A)!==!1){const K=Math.max(8,Math.min(14,_*.085)),Z=K*1.65,de=K*1.5,ye=le-Z/2,Y=z-de/2;l.fillStyle="#d6222a",l.fillRect(ye,Y,Z,de),l.strokeStyle="#ffffff",l.lineWidth=1.2,l.strokeRect(ye,Y,Z,de);const Be=Math.max(2.5,K*.34);l.fillStyle="#ffd700",l.fillRect(le-Be/2,Y,Be,de),l.fillRect(ye,z-Be/2,Z,Be),l.strokeStyle="#ffd700",l.lineWidth=1.6,l.beginPath(),l.ellipse(le-Be*.9,Y-1.5,Be*.9,Be*.55,-.35,0,vt),l.ellipse(le+Be*.9,Y-1.5,Be*.9,Be*.55,.35,0,vt),l.stroke(),l.fillStyle="#1b1024",l.beginPath(),l.arc(le,z,K*.72,0,vt),l.fill(),l.strokeStyle="#ffd700",l.lineWidth=1.2,l.stroke(),l.fillStyle="#ffffff",l.font=`bold ${Math.max(10,Math.round(K*1.15))}px monospace`,l.textAlign="center",l.textBaseline="middle",l.fillText("?",le,z+.5)}if(G){const K=Math.max(10,Math.min(18,_*.1));l.strokeStyle="#ff3333",l.lineWidth=2,l.beginPath(),l.arc(le,z,K,0,vt),l.moveTo(le-K*1.4,z),l.lineTo(le+K*1.4,z),l.moveTo(le,z-K*1.4),l.lineTo(le,z+K*1.4),l.stroke(),l.fillStyle="#fff",l.font="bold 10px monospace",l.textAlign="center",l.textBaseline="bottom",l.fillText(Jn(t,A),le,z-K-3)}}this._projectedFaces.push({faceIdx:A,polys:F})}this._projectedVertices=[];const S=Math.max(4.5,Math.min(10,_*.055*(g.length<=100?1.15:g.length<=200?.9:.7))),w=new Map;Array.isArray(a)&&a.forEach(A=>{w.set(A.vertexIdx,A)});const b=e.canInteract!==!1;for(let A=0;A<g.length;A++){const{lon:C,lat:L}=M[A],R=nn(C,L),I=this._toCanvas(R.x,R.y);this._projectedVertices.push({vIdx:A,cx:I.cx,cy:I.cy});const U=n.get(A),V=b&&!c&&this.hoveredVertex===A;U!==void 0&&o[U]?(l.beginPath(),l.arc(I.cx,I.cy,V?S*1.25:S,0,vt),l.fillStyle=`#${o[U].color.getHexString()}`,l.fill(),l.strokeStyle=V?"#ffffff":"#111111",l.lineWidth=V?2.5:1.5,l.stroke()):V?(l.beginPath(),l.arc(I.cx,I.cy,S*1.15,0,vt),l.fillStyle="rgba(200, 200, 200, 0.85)",l.fill(),l.strokeStyle="#ffffff",l.lineWidth=2,l.stroke()):(l.beginPath(),l.arc(I.cx,I.cy,Math.max(2,S*.3),0,vt),l.fillStyle="rgba(255, 255, 255, 0.25)",l.fill());const j=w.get(A);if(j){const O=S*2.25,G=l.createRadialGradient(I.cx,I.cy,S*.65,I.cx,I.cy,O);G.addColorStop(0,"rgba(255, 255, 255, 0.6)"),G.addColorStop(.55,`${j.color||"#ffffff"}55`),G.addColorStop(1,"rgba(255, 255, 255, 0)"),l.beginPath(),l.arc(I.cx,I.cy,O,0,vt),l.fillStyle=G,l.fill()}}const T=Date.now();this.torpedoes=this.torpedoes.filter(A=>T-A.startTime<A.duration);for(const A of this.torpedoes){const C=Math.max(0,Math.min(1,(T-A.startTime)/A.duration)),L=Math.hypot(A.fromVec3.x,A.fromVec3.y,A.fromVec3.z)||1,R=Math.hypot(A.toVec3.x,A.toVec3.y,A.toVec3.z)||1,I={x:A.fromVec3.x/L,y:A.fromVec3.y/L,z:A.fromVec3.z/L},U={x:A.toVec3.x/R,y:A.toVec3.y/R,z:A.toVec3.z/R},V=Math.max(-1,Math.min(1,I.x*U.x+I.y*U.y+I.z*U.z)),j=Math.acos(V),O=Math.sin(j),G=re=>{let le,z,K;if(O<1e-4)le=I.x+(U.x-I.x)*re,z=I.y+(U.y-I.y)*re,K=I.z+(U.z-I.z)*re;else{const Y=Math.sin((1-re)*j)/O,Be=Math.sin(re*j)/O;le=I.x*Y+U.x*Be,z=I.y*Y+U.y*Be,K=I.z*Y+U.z*Be}const Z=qo({x:le,y:z,z:K},this.centralMeridian,this.centerLat),de=os(Z),ye=nn(de.lon,de.lat);return this._toCanvas(ye.x,ye.y)},F=Math.max(0,C-.35),$=16;l.beginPath();let q=null;for(let re=0;re<=$;re++){const le=F+(C-F)*(re/$),z=G(le);!q||Math.hypot(z.cx-q.cx,z.cy-q.cy)>_*1.8?l.moveTo(z.cx,z.cy):l.lineTo(z.cx,z.cy),q=z}l.strokeStyle="rgba(0, 238, 255, 0.85)",l.lineWidth=3,l.stroke();const J=G(C);l.beginPath(),l.arc(J.cx,J.cy,6,0,vt),l.fillStyle="#ffffff",l.fill(),l.strokeStyle="#00eeff",l.lineWidth=3,l.stroke()}this.ripples=this.ripples.filter(A=>T-A.startTime<A.duration);for(const A of this.ripples){const C=(T-A.startTime)/A.duration,L=qo(A.vec3,this.centralMeridian,this.centerLat),R=os(L),I=nn(R.lon,R.lat),U=this._toCanvas(I.x,I.y);l.beginPath(),l.arc(U.cx,U.cy,8+C*_*.45,0,vt),l.strokeStyle=A.color,l.globalAlpha=1-C,l.lineWidth=4*(1-C)+1,l.stroke(),l.globalAlpha=1}l.restore(),this._traceOvalPath(l),l.strokeStyle=c?"#ff3333":"rgba(255,255,255,0.65)",l.lineWidth=c?3:2,l.stroke(),l.restore()}}class N_{constructor({gameLogger:e,getContext:t}){this.gameLogger=e,this.getContext=t,this.isOpen=new URLSearchParams(window.location.search).get("debug")==="1",this._createDOM()}_createDOM(){this.panel=document.createElement("div"),this.panel.id="game-log-panel",this.panel.style.position="fixed",this.panel.style.bottom="12px",this.panel.style.left="12px",this.panel.style.width="min(460px, calc(100vw - 24px))",this.panel.style.height="220px",this.panel.style.background="rgba(10, 12, 22, 0.88)",this.panel.style.border="2px solid rgba(255,255,255,0.6)",this.panel.style.borderRadius="6px",this.panel.style.boxShadow="4px 4px 0px #000",this.panel.style.color="#fff",this.panel.style.fontFamily="monospace",this.panel.style.fontSize="12px",this.panel.style.zIndex="1600",this.panel.style.display="none",this.panel.style.flexDirection="column",this.panel.style.pointerEvents="auto";const e=document.createElement("div");e.style.display="flex",e.style.justifyContent="space-between",e.style.alignItems="center",e.style.padding="6px 10px",e.style.background="rgba(255,255,255,0.08)",e.style.borderBottom="1px solid rgba(255,255,255,0.2)";const t=document.createElement("span");t.innerText="GAME LOG",t.style.fontFamily="'Press Start 2P', cursive",t.style.fontSize="10px",t.style.color="#ffcc00",e.appendChild(t);const n=document.createElement("div");n.style.display="flex",n.style.gap="6px";const s=document.createElement("button");s.innerText="JSON",s.title="Download full game log as JSON",s.style.background="#205080",s.style.color="#fff",s.style.border="1px solid #fff",s.style.padding="3px 8px",s.style.fontSize="10px",s.style.fontFamily="monospace",s.style.cursor="pointer",s.onclick=()=>this.downloadJson(),n.appendChild(s);const r=document.createElement("button");r.innerText="×",r.title="Close log",r.style.background="#444",r.style.color="#fff",r.style.border="1px solid #fff",r.style.padding="2px 7px",r.style.fontSize="12px",r.style.cursor="pointer",r.onclick=()=>this.setOpen(!1),n.appendChild(r),e.appendChild(n),this.panel.appendChild(e),this.list=document.createElement("div"),this.list.style.flex="1",this.list.style.overflowY="auto",this.list.style.padding="6px 10px",this.list.style.lineHeight="1.45",this.panel.appendChild(this.list),document.body.appendChild(this.panel)}setOpen(e){this.isOpen=e,this.panel.style.display=this.isOpen?"flex":"none",this.isOpen&&this.render()}toggle(){return this.setOpen(!this.isOpen),this.isOpen}downloadJson(){const e={gameId:this.gameLogger.gameId,startedAt:this.gameLogger.startedAt,exportedAt:new Date().toISOString(),status:this.gameLogger.status,config:this.gameLogger.config,players:this.gameLogger.players,summary:this.gameLogger.summary,events:[...this.gameLogger.getHistory()].reverse().map(r=>({...r,timestamp:r.timestamp instanceof Date?r.timestamp.toISOString():r.timestamp}))},t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=`${this.gameLogger.gameId||"land-game-log"}.json`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(n)}render(){if(!this.isOpen){this.panel.style.display="none";return}this.panel.style.display="flex";const e=this.getContext(),t=e&&e.players||[],n=e?e.connectivity:null,s=this.gameLogger.getHistory();this.list.innerHTML="";for(let r=0;r<Math.min(s.length,80);r++){const o=s[r],a=document.createElement("div");a.style.marginBottom="2px";const c=o.timestamp instanceof Date?o.timestamp.toLocaleTimeString([],{hour12:!1}):"";let u="System",f="aaaaaa",h="";if(o.playerIndex!==null&&t.length>0){const v=t.find(m=>m.id===o.playerIndex);v&&(f=v.color.getHexString(),u=`P${v.id+1}`,v.type==="ai"&&(h=` (AI-${v.difficulty||"?"})`))}let l="";o.action==="CAPTURE_LAND"&&o.details&&o.details.tileId!==void 0?l=`[${Jn(n,o.details.tileId)}]`:["BOMB_TRIGGERED","NUKE_STRIKE","MYSTERY_BOX"].includes(o.action)&&o.targetIndex!==null?l=`[${Jn(n,o.targetIndex)}]`:o.targetIndex!==null&&(l=`[${Pa(n,o.targetIndex)}]`);let p="";const x=o.details||{};x.message?p+=x.message:x.result&&(p+=x.result),o.action==="GAME_START"&&x.mapSize&&(p+=`Map:${x.mapSize}`),o.action==="TORPEDO_STRIKE"&&x.victimId!==void 0&&(p+=`Hit P${x.victimId+1}`),o.action==="GAME_OVER"&&(x.winner!==-1&&x.winner!==void 0?p+=`Winner:P${x.winner+1} (${x.scores?x.scores.join("-"):""})`:x.ties&&x.ties.length>0&&(p+=`Tie (${x.scores?x.scores.join("-"):""})`)),a.innerHTML=`<span style="color:#777">T${o.turn} ${c}</span> <span style="color:#${f};font-weight:bold">${u}${h}</span>: <span style="color:#eee">${o.action}</span> <span style="color:#ffcc00">${l}</span> <span style="color:#9ad">${p}</span>`,this.list.appendChild(a)}this.list.scrollTop=0}}function U_(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=64/2,s=t.createRadialGradient(n,n,n*.15,n,n,n);return s.addColorStop(0,"rgba(255, 255, 255, 0.75)"),s.addColorStop(.45,"rgba(255, 255, 255, 0.32)"),s.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=s,t.fillRect(0,0,64,64),new ra(e)}class F_{constructor(e){this.parentGroup=e,this.meshesByVertex=new Map,this.entries=[],this._glowTexture=null}_getTexture(){return this._glowTexture||(this._glowTexture=U_()),this._glowTexture}clear(){for(const e of this.meshesByVertex.values())this.parentGroup.remove(e),e.geometry.dispose(),e.material.dispose();this.meshesByVertex.clear(),this.entries=[]}removeMove(e){const t=this.meshesByVertex.get(e);t&&(this.parentGroup.remove(t),t.geometry.dispose(),t.material.dispose(),this.meshesByVertex.delete(e)),this.entries=this.entries.filter(n=>n.vertexIdx!==e)}clearPlayer(e){const t=[];for(const n of this.entries)if(n.playerId===e){const s=this.meshesByVertex.get(n.vertexIdx);s&&(this.parentGroup.remove(s),s.geometry.dispose(),s.material.dispose(),this.meshesByVertex.delete(n.vertexIdx))}else t.push(n);this.entries=t}addMove(e,t,n,s="#ffffff",r=.04,o=null){if(this.removeMove(e),this.entries.push({vertexIdx:e,step:n,color:s,playerId:o}),!t)return;const a=Math.max(.06,r*4.8),c=new Vr(a,a),u=new cn({map:this._getTexture(),color:new Ue(s),transparent:!0,opacity:.65,blending:Sr,depthWrite:!1,side:Gt}),f=new mt(c,u),h=t.clone().normalize();f.quaternion.setFromUnitVectors(new X(0,0,1),h),f.position.copy(t).add(h.clone().multiplyScalar(r*.25)),this.parentGroup.add(f),this.meshesByVertex.set(e,f)}getEntries(){return this.entries}}const O_=Object.freeze({Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5}),jl=["#ff3333","#33ff33","#3333ff","#ffff33","#33ffff","#ff33ff","#ff8800","#8833ff"],jo=new Map;function B_(i){const e=String(i??0);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function $l(i){let e=typeof i=="number"&&Number.isFinite(i)?i>>>0:B_(i);return e===0&&(e=2654435769),function(){e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function k_(i,e){const t=String(i??2026).trim();return/^-?\d+$/.test(t)?String(Number(t)+e):`${t||"seed"}-${e+1}`}function z_(i="Small"){if(!jo.has(i)){const e=O_[i]??1,n=new Nf(2,e).userData.connectivity,s=Lt(n);jo.set(i,{connectivity:n,graph:s})}return jo.get(i)}function V_({mapSize:i="Small",movesPerTurn:e=3,strategies:t=["hard","medium"],difficulties:n=null,seed:s=null,budgetMs:r=Vs,label:o="",collectLog:a=!0}={}){const c=Array.isArray(n)&&n.length>0?n:t,{connectivity:u,graph:f}=z_(i),h=new Map,l=new Map,p=new Map;u.faces.forEach((K,Z)=>{K.type==="pentagon"&&p.set(Z,Z)});const x=s!=null&&String(s)!=="",v=x?$l(`${s}|engine`):Math.random,m=c.map((K,Z)=>x?$l(`${s}|seat:${Z}|strategy:${K}`):null),d=c.map((K,Z)=>({id:Z,name:`P${Z+1} (${pi(K)})`,type:"ai",difficulty:K,strategyId:K,color:jl[Z%jl.length],nukes:0,nextTurnPenalty:0})),_=new Array(d.length).fill(0);let g=0;const y=console.log;console.log=()=>{};let E=null;const M={mapSize:i,totalFaces:f.faceCount,totalVertices:f.vertexCount,maxMoves:e,source:"ai-tournament",seed:x?String(s):null,budgetMs:r,label:o};a&&(E=new ru,E.reset(M,d),E.log(null,"GAME_START",null,M));const S=(K,Z,de=null,ye={})=>{E&&E.log(K,Z,de,ye)};let w=0,b=1,T=null,A=0,C="turn_cap",L=-1,R=[];const I={},U=d.map(()=>({totalMs:0,count:0})),V=new Array(d.length).fill(0),j=new Array(d.length).fill(0),O=new Array(d.length).fill(0),G=new Array(d.length).fill(0),F=(K,Z,de)=>{U[K].totalMs+=de,U[K].count++,I[Z]||(I[Z]={totalMs:0,count:0}),I[Z].totalMs+=de,I[Z].count++},$=(K,Z,de)=>{const ye=La(u,K,h,l);for(const Y of ye.removedVertices)h.delete(Y);for(const{faceIdx:Y,prevOwner:Be}of ye.unclaimedFaces)l.delete(Y),_[Be]>0&&_[Be]--;S(Z,de,K,{coord:Jn(u,K),destroyedTiles:ye.unclaimedFaces.length,destroyedPucks:ye.removedVertices.length})},q=Math.max(120,f.vertexCount*2),J=Math.floor(f.faceCount/d.length)+1;let re=!1;try{for(let K=1;K<=q&&!re;K++){b=K;const Z=d[w];if(K>1&&(E&&E.incrementTurn(),S(Z,"TURN_START")),!Fs(u,h,l,Z.id).hasAnyMove){g++,S(Z,"NO_MOVES",null,{message:"No valid moves available"});const ce=rs(u,h,l,_,d.length,g);if(ce.isGameOver){re=!0,L=ce.winnerId,R=ce.tiePlayers,C=ce.reason;break}w=(w+1)%d.length;continue}if(Z.nukes>0){const ce=zf(u,h,l,Z.id);ce.worthFiring&&ce.faceIdx!==-1&&(Z.nukes--,O[Z.id]++,$(ce.faceIdx,Z,"NUKE_STRIKE"))}let ye=0;const Y=Bf(e,Z.nextTurnPenalty||0);let Be=Y.maxMoves;Z.nextTurnPenalty=Y.remainingPenalty;let Ce=0;for(;ye<Be&&!re&&Ce++<25;){const ce=su(Z.strategyId,{connectivity:u,vertexOwners:h,faceOwners:l,mysteryBoxData:p,playerId:Z.id,difficulty:Z.strategyId,movesRemaining:Be-ye,players:d,scores:_,rng:m[Z.id],budgetMs:r});F(Z.id,Z.strategyId,ce.durationMs);let ue=ce.move;if(!ce.isLegal){V[Z.id]++;const Se=Fs(u,h,l,Z.id);Se.emptyVertices.length>0?ue=Se.emptyVertices[0]:Se.stealableVertices.length>0?ue=Se.stealableVertices[0]:ue=-1}if(ue===-1){g++,S(Z,"NO_MOVES",null,{message:"No valid moves available"});const Se=rs(u,h,l,_,d.length,g);Se.isGameOver&&(re=!0,L=Se.winnerId,R=Se.tiePlayers,C=Se.reason);break}if(h.has(ue)){const Se=h.get(ue);if(Se!==Z.id&&!Ir(u,ue,Se,l))h.delete(ue),g=0,ye++,S(Z,"TAKEOVER",ue,{victimId:Se});else break}else{h.set(ue,Z.id),g=0,ye++,S(Z,"PLACE",ue);const Se=Ff(u,h,l,Z.id),we=Se.capturedComponents&&Se.capturedComponents.length>0?Se.capturedComponents:Se.capturedFaces.length>0?[Se.capturedFaces]:[];let D=0;for(const W of we){if(re)break;for(const te of W){if(re)break;const oe=l.get(te);if(oe!==Z.id){oe!==void 0&&_[oe]--,_[Z.id]++,D++,l.set(te,Z.id);const fe=u.faces[te];for(const _e of fe.indices)h.set(_e,Z.id);if(S(Z,"CAPTURE_LAND",null,{tileId:te,coord:Jn(u,te),vertexCount:fe.indices.length,type:fe.type}),fe.type==="pentagon"&&p.has(te)&&p.get(te)!==!1){p.set(te,!1);let _e=!1;for(const ee of h.values())if(ee!==Z.id){_e=!0;break}const H=kf({hasOpponentPucks:_e,rng:v});if(H.type==="BOMB")$(te,Z,"BOMB_TRIGGERED");else if(H.type==="BONUS")Be+=H.moveDelta,S(Z,"MYSTERY_BOX",te,{result:"BONUS",message:H.message});else if(H.type==="PENALTY"){const ee=Of(ye,Be,Math.abs(H.moveDelta||1));Be=ee.newMaxMoves,ee.carryover>0&&(Z.nextTurnPenalty=(Z.nextTurnPenalty||0)+ee.carryover),S(Z,"MYSTERY_BOX",te,{result:"PENALTY",message:ee.carryover>0?`-${ee.carryover} MOVE NEXT TURN!`:H.message,appliedNow:ee.appliedNow,carryover:ee.carryover})}else if(H.type==="NUKE")Z.nukes++,j[Z.id]++,S(Z,"MYSTERY_BOX",te,{result:"NUKE",message:`Saved NUKE (total: ${Z.nukes})`});else if(H.type==="TORPEDO"){S(Z,"MYSTERY_BOX",te,{result:"TORPEDO",message:H.message});const ee=aa(u,h,l,Z.id,v);if(ee){h.delete(ee.vertexIdx);for(const{faceIdx:pe,prevOwner:he}of ee.unclaimedFaces)l.delete(pe),_[he]>0&&_[he]--;S(Z,"TORPEDO_STRIKE",ee.vertexIdx,{victimId:ee.victimId,coord:Pa(u,ee.vertexIdx),unclaimedTiles:ee.unclaimedFaces.length})}}}}}if(_[Z.id]>=J)break}D>0&&(T===null&&(T=K),D>A&&(A=D),D>=2&&G[Z.id]++);const P=rs(u,h,l,_,d.length,g);P.isGameOver&&(re=!0,L=P.winnerId,R=P.tiePlayers,C=P.reason)}}w=(w+1)%d.length}if(!re){let K=-1,Z=[];_.forEach((de,ye)=>{de>K?(K=de,Z=[ye]):de===K&&Z.push(ye)}),Z.length===1?L=Z[0]:R=Z}S(null,"GAME_OVER",null,{winner:L,ties:R,scores:[..._],reason:C})}finally{console.log=y}const le=C==="turn_cap";return{record:E?{gameId:E.gameId,startedAt:E.startedAt,updatedAt:new Date().toISOString(),status:"completed",config:M,players:E.players,summary:{...E.summary,reason:C,isTurnCapped:le,firstCaptureTurn:T,maxMultiCapture:A,nukesSavedByPlayer:j,nukesFiredByPlayer:O,multiCapByPlayer:G,illegalMovesByPlayer:V},events:[...E.getHistory()].reverse().map(K=>({...K,timestamp:K.timestamp instanceof Date?K.timestamp.toISOString():K.timestamp}))}:null,metrics:{winner:L,ties:R,scores:[..._],turns:E?E.turnNumber:b,firstCaptureTurn:T,maxMultiCapture:A,endReason:C,isTurnCapped:le,seed:x?String(s):null,strategies:[...c],moveTimesByDiff:I,moveTimesByStrategy:I,moveTimesByPlayer:U,illegalMovesByPlayer:V,nukesSavedByPlayer:j,nukesFiredByPlayer:O,multiCapByPlayer:G}}}function ou({entrants:i=[],baseSeed:e=2026,seedPairsPerMatchup:t=2,mapSize:n="Small",movesPerTurn:s=3,budgetMs:r=Vs}={}){const o=[],a=new Set;for(const l of i)!l||a.has(l)||(a.add(l),o.push(l));const c=Math.max(1,Math.floor(Number(t)||1)),u=[];let f=0,h=0;for(let l=0;l<o.length;l++)for(let p=l+1;p<o.length;p++){const x=o[l],v=o[p];for(let m=0;m<c;m++){const d=k_(e,m);u.push({gameIndex:f++,matchupIndex:h,pairIndex:m,seed:d,seatOrder:"normal",strategies:[x,v],mapSize:n,movesPerTurn:s,budgetMs:r,label:`rr_${h+1}_p${m+1}_ab`}),u.push({gameIndex:f++,matchupIndex:h,pairIndex:m,seed:d,seatOrder:"swapped",strategies:[v,x],mapSize:n,movesPerTurn:s,budgetMs:r,label:`rr_${h+1}_p${m+1}_ba`})}h++}return u}function $o(i,e=[]){var u,f;const t=new Map,n={},s=h=>{if(!t.has(h)){const l=ei(h);t.set(h,{id:h,name:l?l.name:pi(h),kind:l?l.kind:"model",games:0,wins:0,draws:0,losses:0,points:0,winRate:0,totalTerritory:0,meanTerritory:0,totalMoveMs:0,totalMoves:0,meanMoveMs:0,turnCappedGames:0,illegalMoves:0})}return n[h]||(n[h]={}),t.get(h)};for(const h of i)s(h);const r=[];let o=0,a=0;for(const h of e){const l=h.spec,p=h.metrics,[x,v]=l.strategies,m=s(x),d=s(v),_=p.winner===-1,g=!!(p.isTurnCapped||p.endReason==="turn_cap");g&&o++,_&&a++;const y=(b,T,A)=>{var U,V;const C=p.winner===A,L=!_&&!C;b.games++,C?(b.wins++,b.points+=1):_?(b.draws++,b.points+=.5):L&&b.losses++,b.totalTerritory+=p.scores[A]||0;const R=(U=p.moveTimesByPlayer)==null?void 0:U[A];R&&(b.totalMoveMs+=R.totalMs,b.totalMoves+=R.count),g&&b.turnCappedGames++,b.illegalMoves+=((V=p.illegalMovesByPlayer)==null?void 0:V[A])||0,n[b.id][T]||(n[b.id][T]={games:0,wins:0,draws:0,losses:0,territoryFor:0,territoryAgainst:0,turnCapped:0});const I=n[b.id][T];I.games++,C?I.wins++:_?I.draws++:I.losses++,I.territoryFor+=p.scores[A]||0,I.territoryAgainst+=p.scores[1-A]||0,g&&I.turnCapped++};y(m,v,0),y(d,x,1);const E=((u=p.moveTimesByPlayer)==null?void 0:u[0])||{totalMs:0,count:0},M=((f=p.moveTimesByPlayer)==null?void 0:f[1])||{totalMs:0,count:0},S=E.count>0?E.totalMs/E.count:0,w=M.count>0?M.totalMs/M.count:0;r.push({gameIndex:l.gameIndex,pairIndex:l.pairIndex,seed:l.seed,seatOrder:l.seatOrder,seat0Id:x,seat0Name:m.name,seat1Id:v,seat1Name:d.name,scores:[...p.scores],winnerSeat:p.winner,winnerId:p.winner===0?x:p.winner===1?v:null,winnerName:p.winner===0?m.name:p.winner===1?d.name:"Draw",isDraw:_,turns:p.turns,endReason:p.endReason,isTurnCapped:g,meanMoveMsBySeat:[S,w],illegalMovesBySeat:[...p.illegalMovesByPlayer||[0,0]]})}return{standings:Array.from(t.values()).map(h=>({...h,winRate:h.games>0?h.wins/h.games:0,meanTerritory:h.games>0?h.totalTerritory/h.games:0,meanMoveMs:h.totalMoves>0?h.totalMoveMs/h.totalMoves:0})).sort((h,l)=>l.points!==h.points?l.points-h.points:l.meanTerritory!==h.meanTerritory?l.meanTerritory-h.meanTerritory:l.wins!==h.wins?l.wins-h.wins:h.losses!==l.losses?h.losses-l.losses:h.id.localeCompare(l.id)),matches:r,headToHead:n,totals:{completedGames:r.length,turnCappedGames:o,draws:a}}}async function G_({entrants:i=[],mapSize:e="Small",movesPerTurn:t=3,baseSeed:n=2026,seedPairsPerMatchup:s=2,budgetMs:r=Vs,collectLogs:o=!1,onProgress:a=null,signal:c=null}={}){const u=ou({entrants:i,baseSeed:n,seedPairsPerMatchup:s,mapSize:e,movesPerTurn:t,budgetMs:r}),f=[],h=u.length,l=()=>new Promise(v=>setTimeout(v,0));for(let v=0;v<u.length&&!(c&&c.aborted);v++){const m=u[v];if(a&&a({phase:"running",completed:v,total:h,currentSpec:m,summary:$o(i,f)}),await l(),c&&c.aborted)break;const{record:d,metrics:_}=V_({mapSize:m.mapSize,movesPerTurn:m.movesPerTurn,strategies:m.strategies,seed:m.seed,budgetMs:m.budgetMs,label:m.label,collectLog:o});f.push({spec:m,metrics:_,record:d}),a&&a({phase:"match_complete",completed:f.length,total:h,currentSpec:m,lastMatch:f[f.length-1],summary:$o(i,f)})}const p=$o(i,f),x={aborted:!!(c&&c.aborted),config:{entrants:[...i],mapSize:e,movesPerTurn:t,baseSeed:String(n),seedPairsPerMatchup:s,budgetMs:r,scheduledGames:h},...p,records:o?f.map(v=>v.record).filter(Boolean):[]};return a&&a({phase:x.aborted?"aborted":"done",completed:f.length,total:h,currentSpec:null,summary:p}),x}function Zi(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function H_(i,e){return e||i==="turn_cap"?'<span class="tourn-badge-cap">TURN CAP</span>':Zi({majority:"Majority",board_full:"Board Full",no_moves:"No Moves",all_faces:"All Tiles"}[i]||i||"Done")}class W_{constructor(){this.overlay=null,this.worker=null,this.abortController=null,this.isRunning=!1,this.lastResult=null,this.selectedIds=new Set,this._ensureStyles()}_ensureStyles(){if(document.getElementById("tournament-modal-styles"))return;const e=document.createElement("style");e.id="tournament-modal-styles",e.textContent=`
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
        `,document.head.appendChild(e)}_initDefaultSelections(){const e=Ps();this.selectedIds.clear();for(const t of e)(t.kind==="model"||t.id==="hard")&&this.selectedIds.add(t.id);this.selectedIds.size<2&&this.selectedIds.add("medium")}_ensureOverlay(){if(!this.overlay){this.overlay=document.createElement("div"),this.overlay.id="tournament-overlay",this.overlay.innerHTML=`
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
                        <div class="tourn-section-title">Rankings</div>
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
        `,document.body.appendChild(this.overlay),this.overlay.querySelector("#tourn-close-btn").addEventListener("click",()=>this.close()),this.overlay.querySelector("#tourn-run-btn").addEventListener("click",()=>this.startRun()),this.overlay.querySelector("#tourn-stop-btn").addEventListener("click",()=>this.stopRun()),this.overlay.querySelector("#tourn-export-btn").addEventListener("click",()=>this.exportJson());for(const e of["tourn-map-size","tourn-moves","tourn-seed","tourn-seed-pairs"])this.overlay.querySelector(`#${e}`).addEventListener("input",()=>this._updateSchedulePreview())}}_renderEntrants(){const e=this.overlay.querySelector("#tourn-entrants"),t=this.overlay.querySelector("#tourn-roster-note"),n=Ps(),s=iu(),r=new Set(n.map(o=>o.id));for(const o of[...this.selectedIds])r.has(o)||this.selectedIds.delete(o);this.selectedIds.size===0&&this._initDefaultSelections(),e.innerHTML="";for(const o of n){const a=document.createElement("label");a.className="tourn-entrant-item";const c=document.createElement("input");c.type="checkbox",c.value=o.id,c.checked=this.selectedIds.has(o.id),c.disabled=this.isRunning,c.addEventListener("change",()=>{c.checked?this.selectedIds.add(o.id):this.selectedIds.delete(o.id),this._updateSchedulePreview()});const u=document.createElement("span");u.textContent=o.name;const f=document.createElement("span");f.className=`tourn-kind-tag ${o.kind==="model"?"model":""}`,f.textContent=o.kind==="model"?"MODEL":"BUILT-IN",a.appendChild(c),a.appendChild(u),a.appendChild(f),e.appendChild(a)}t.textContent=`Installed model bots: ${s.length} / ${Wr.length}. Unfinished bots stay hidden until installed.`,this._updateSchedulePreview()}_readConfig(){const e=Ps().filter(o=>this.selectedIds.has(o.id)).map(o=>o.id),t=this.overlay.querySelector("#tourn-map-size").value||"Small",n=Math.max(1,Math.min(9,parseInt(this.overlay.querySelector("#tourn-moves").value,10)||3)),s=this.overlay.querySelector("#tourn-seed").value.trim()||"2026",r=Math.max(1,Math.min(20,parseInt(this.overlay.querySelector("#tourn-seed-pairs").value,10)||2));return{entrants:e,mapSize:t,movesPerTurn:n,baseSeed:s,seedPairsPerMatchup:r,budgetMs:Vs}}_updateSchedulePreview(){const e=this._readConfig(),t=this.overlay.querySelector("#tourn-schedule-info"),n=this.overlay.querySelector("#tourn-run-btn"),s=e.entrants.length,r=s*(s-1)/2,o=r*2*e.seedPairsPerMatchup;s<2?(t.textContent="Select at least 2 entrants to run a round robin.",n.disabled=!0):(t.textContent=`${s} entrants | ${r} matchup${r===1?"":"s"} | ${o} games (${e.seedPairsPerMatchup} seed pair${e.seedPairsPerMatchup===1?"":"s"}, seat-swapped)`,n.disabled=this.isRunning)}_setRunningUI(e){this.isRunning=e,this.overlay.querySelector("#tourn-run-btn").disabled=e||this.selectedIds.size<2,this.overlay.querySelector("#tourn-stop-btn").disabled=!e,this.overlay.querySelector("#tourn-export-btn").disabled=e||!this.lastResult;for(const t of this.overlay.querySelectorAll("#tourn-entrants input, #tourn-map-size, #tourn-moves, #tourn-seed, #tourn-seed-pairs"))t.disabled=e}_renderSummary(e){const t=this.overlay.querySelector("#tourn-rankings"),n=this.overlay.querySelector("#tourn-matches");if(!e||!e.standings||e.standings.length===0){t.innerHTML='<div class="tourn-empty">Run a tournament to see standings.</div>',n.innerHTML='<div class="tourn-empty">No matches completed yet.</div>';return}const s=e.standings.map((o,a)=>{const c=(o.winRate*100).toFixed(1),u=o.turnCappedGames>0?`<span class="tourn-badge-cap">${o.turnCappedGames}</span>`:"0",f=o.illegalMoves>0?`<span class="tourn-badge-illegal" title="Illegal moves returned">ERR:${o.illegalMoves}</span>`:"";return`
                <tr>
                    <td>${a+1}</td>
                    <td><strong>${Zi(o.name)}</strong>${f}</td>
                    <td>${o.wins}-${o.draws}-${o.losses}</td>
                    <td>${o.points.toFixed(1)}</td>
                    <td>${c}%</td>
                    <td>${o.meanTerritory.toFixed(2)}</td>
                    <td>${o.meanMoveMs.toFixed(2)} ms</td>
                    <td>${u}</td>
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
        `,!e.matches||e.matches.length===0){n.innerHTML='<div class="tourn-empty">Waiting for first match...</div>';return}const r=e.matches.map((o,a)=>{const c=o.seatOrder==="swapped"?"B/A":"A/B",u=o.isDraw?"Draw":`${Zi(o.winnerName)} wins`,f=`${o.meanMoveMsBySeat[0].toFixed(1)} / ${o.meanMoveMsBySeat[1].toFixed(1)} ms`;return`
                <tr class="${o.isTurnCapped?"is-turn-cap":""}">
                    <td>${a+1}</td>
                    <td>${Zi(o.seat0Name)} vs ${Zi(o.seat1Name)}</td>
                    <td>${Zi(o.seed)} (${c})</td>
                    <td>${o.scores[0]} - ${o.scores[1]}</td>
                    <td>${u}</td>
                    <td>${o.turns}</td>
                    <td>${H_(o.endReason,o.isTurnCapped)}</td>
                    <td>${f}</td>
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
                <tbody>${r}</tbody>
            </table>
        `}_updateProgress(e,t,n,s){const r=this.overlay.querySelector("#tourn-progress-fill"),o=this.overlay.querySelector("#tourn-status-text"),a=t>0?Math.min(100,e/t*100):0;r.style.width=`${a.toFixed(1)}%`,o.textContent=n,s&&this._renderSummary(s)}startRun(){if(this.isRunning)return;const e=this._readConfig();if(e.entrants.length<2)return;const t=ou(e);if(this.lastResult=null,this._setRunningUI(!0),this._updateProgress(0,t.length,`Starting ${t.length} matches...`,null),typeof Worker<"u")try{const n=new Worker(new URL("/land/assets/tournamentWorker-VhcAqpbs.js",import.meta.url),{type:"module"});this.worker=n,n.onmessage=s=>{var o;const r=s.data;if(r)if(r.type==="progress"){const a=r.currentSpec,c=a?`Game ${Math.min(r.completed+(r.phase==="running"?1:0),r.total)} / ${r.total}: ${pi(a.strategies[0])} vs ${pi(a.strategies[1])} (seed ${a.seed}, ${a.seatOrder})`:`Completed ${r.completed} / ${r.total}`;this._updateProgress(r.completed,r.total,c,r.summary)}else if(r.type==="done"){this.lastResult=r.result;const a=((o=r.result.totals)==null?void 0:o.turnCappedGames)||0,c=`Finished ${r.result.totals.completedGames} games (${a} turn-capped).`;this._updateProgress(r.result.config.scheduledGames,r.result.config.scheduledGames,c,r.result),this._cleanupRun()}else r.type==="error"&&(this._updateProgress(0,t.length,`Tournament error: ${r.error}`,null),this._cleanupRun())},n.onerror=()=>{this._cleanupWorkerOnly(),this._runMainThreadFallback(e)},n.postMessage({type:"start",config:e});return}catch{this._cleanupWorkerOnly()}this._runMainThreadFallback(e)}async _runMainThreadFallback(e){this.abortController=new AbortController;try{const t=await G_({...e,signal:this.abortController.signal,onProgress:n=>{var o,a;const s=n.currentSpec,r=s?`Game ${Math.min(n.completed+(n.phase==="running"?1:0),n.total)} / ${n.total}: ${pi(s.strategies[0])} vs ${pi(s.strategies[1])} (seed ${s.seed}, ${s.seatOrder})`:n.phase==="aborted"?`Stopped after ${n.completed} / ${n.total} games.`:`Finished ${n.completed} games (${((a=(o=n.summary)==null?void 0:o.totals)==null?void 0:a.turnCappedGames)||0} turn-capped).`;this._updateProgress(n.completed,n.total,r,n.summary)}});this.lastResult=t}catch(t){this._updateProgress(0,1,`Tournament error: ${t instanceof Error?t.message:String(t)}`,null)}finally{this._cleanupRun()}}stopRun(){if(this.isRunning){if(this.worker){this.worker.terminate(),this.worker=null,this.overlay.querySelector("#tourn-status-text").textContent="Tournament stopped by user.",this._cleanupRun();return}this.abortController&&this.abortController.abort()}}_cleanupWorkerOnly(){this.worker&&(this.worker.terminate(),this.worker=null)}_cleanupRun(){this._cleanupWorkerOnly(),this.abortController=null,this._setRunningUI(!1)}exportJson(){if(!this.lastResult)return;const e=new Blob([JSON.stringify(this.lastResult,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=`land_tournament_${this.lastResult.config.mapSize.toLowerCase()}_seed${this.lastResult.config.baseSeed}.json`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}open(){this._ensureOverlay(),this._renderEntrants(),this.overlay.style.display="flex"}close(){this.isRunning&&this.stopRun(),this.overlay&&(this.overlay.style.display="none")}}console.log("Land Game Starting...");const Pi=new X0,lt=new ru,Yl={normal:{startupDelay:2500,turnBannerDelay:1200,aiThinkDelay:100,aiRotateDelay:500,aiPostMoveDelay:200,bombDelay:5e3,torpedoAnnounceDelay:1300,torpedoTravelDelay:2e3,torpedoImpactDelay:1200},fast:{startupDelay:200,turnBannerDelay:150,aiThinkDelay:15,aiRotateDelay:90,aiPostMoveDelay:25,bombDelay:350,torpedoAnnounceDelay:180,torpedoTravelDelay:280,torpedoImpactDelay:150},turbo:{startupDelay:20,turnBannerDelay:20,aiThinkDelay:0,aiRotateDelay:0,aiPostMoveDelay:0,bombDelay:40,torpedoAnnounceDelay:0,torpedoTravelDelay:0,torpedoImpactDelay:0}};function xn(){const i=window.__landGameSpeed||new URLSearchParams(window.location.search).get("speed")||"normal";return Yl[i]||Yl.normal}const St=new rn(75,window.innerWidth/window.innerHeight,.1,1e3);St.position.z=5;const Tn=new Lf({antialias:!0});Tn.setSize(window.innerWidth,window.innerHeight);document.body.appendChild(Tn.domElement);const Mn=new sv(St,Tn.domElement);Mn.rotateSpeed=1;Mn.zoomSpeed=1.2;Mn.panSpeed=.8;Mn.noZoom=!1;Mn.noPan=!0;Mn.staticMoving=!1;Mn.dynamicDampingFactor=.1;Mn.minDistance=2.5;Mn.maxDistance=10;const X_=new nv(16777215,.6);Pi.add(X_);const au=new J0(16777215,4473924,1);au.position.set(0,20,0);Pi.add(au);const cu=new tv(16777215,.8);cu.position.set(5,10,7);Pi.add(cu);let ke,Ct,lu=.04;const Nr=new iv,Qn=new Ve,q_=new Set;let k,Qe,xt;const dn=new rv,j_={Small:1,Medium:2,Large:3,"Extra-Large":4,XXL:5},Xn={mapSize:"Medium",hexCount:0,playerCount:2};function $_(){ke&&(st.remove(ke),ke.geometry.dispose(),ke.material.dispose()),Ct&&(st.remove(Ct),Ct.dispose()),window.gridMesh&&(st.remove(window.gridMesh),window.gridMesh.geometry.dispose(),window.gridMesh.material.dispose()),Yt&&(st.remove(Yt),Yt.dispose(),Yt=null),zt&&zt.clear(),q_.clear(),Qe=new Map,xt=new Map,Ft();const i=j_[Xn.mapSize],e=i+1,t=10*(e*e)-10;Xn.hexCount=t;const n=2,s=new Nf(n,i),r=new Us({vertexColors:!0,roughness:.5,metalness:.1,flatShading:!0});ke=new mt(s,r),st.add(ke);const o=s.userData.connectivity;if(o){const a=o.vertices,c=o.edgeList,u=[];for(let E=0;E<c.length;E++){const M=a[c[E][0]],S=a[c[E][1]];u.push(M.x,M.y,M.z),u.push(S.x,S.y,S.z)}const f=new Pt;f.setAttribute("position",new rt(u,3));const h=new Df({color:16777215,opacity:.5,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),l=new $0(f,h);st.add(l),window.gridMesh=l;let p=0;for(let E=0;E<c.length;E++){const M=a[c[E][0]],S=a[c[E][1]];p+=M.distanceTo(S)}const v=p/c.length*.1;lu=v;const m=v*.4,d=new Ri(v,v,m,16),_=new Z0({color:16777215,emissive:0,roughness:.1,metalness:.1,transmission:.6,thickness:1,transparent:!0});_.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <emissivemap_fragment>",`
                #include <emissivemap_fragment>
                #ifdef USE_INSTANCING_COLOR
                    // Add instance color as emissive glow
                    totalEmissiveRadiance += vColor.rgb * 0.8;
                #endif
                `)},Ct=new If(d,_,a.length);const g=new ht;new Ue;const y=new Ue(8947848);for(let E=0;E<a.length;E++){const M=a[E],S=M.clone().normalize(),w=new Sn().setFromUnitVectors(new X(0,1,0),S);g.position.copy(M),g.quaternion.copy(w),g.scale.set(0,0,0),g.position.add(S.multiplyScalar(m/2+.005)),g.updateMatrix(),Ct.setMatrixAt(E,g.matrix),Ct.setColorAt(E,y)}Ct.instanceMatrix.needsUpdate=!0,Ct.instanceColor.needsUpdate=!0,st.add(Ct)}Y_()}let Yt;const Yn=new Map;function Y_(){Yt&&(Pi.remove(Yt),Yt.dispose()),Yn.clear();const i=ke.geometry.userData.connectivity,e=i.faces,t=[];if(e.forEach((_,g)=>{_.type==="pentagon"&&(t.push(g),Yn.set(g,!1))}),t.length===0)return;const n=i.edgeList;let s=0;for(let _=0;_<n.length;_++){const g=i.vertices[n[_][0]],y=i.vertices[n[_][1]];s+=g.distanceTo(y)}const o=s/n.length*.48,a=new ms(o,o,o),c=document.createElement("canvas");c.width=256,c.height=256;const u=c.getContext("2d");u.fillStyle="#c81d25",u.fillRect(0,0,256,256),u.fillStyle="#8e1118",u.fillRect(0,56,256,12),u.fillStyle="#ffd700",u.fillRect(104,0,48,256),u.strokeStyle="#b8860b",u.lineWidth=4,u.strokeRect(104,0,48,256),u.strokeStyle="rgba(255,255,255,0.28)",u.lineWidth=6,u.strokeRect(3,3,250,250);const f=new ra(c);f.colorSpace=Mt;const h=document.createElement("canvas");h.width=256,h.height=256;const l=h.getContext("2d");l.fillStyle="#d6222a",l.fillRect(0,0,256,256),l.fillStyle="#ffd700",l.fillRect(104,0,48,256),l.fillRect(0,104,256,48),l.fillStyle="#ffe55c",l.strokeStyle="#9e6b00",l.lineWidth=4;for(const[_,g,y]of[[72,72,-.78],[184,72,.78],[72,184,.78],[184,184,-.78]])l.save(),l.translate(_,g),l.rotate(y),l.beginPath(),l.ellipse(0,0,26,14,0,0,Math.PI*2),l.fill(),l.stroke(),l.restore();l.beginPath(),l.arc(128,128,82,0,Math.PI*2),l.fillStyle="#1b1024",l.fill(),l.lineWidth=8,l.strokeStyle="#ffd700",l.stroke(),l.font='bold 114px "Press Start 2P", monospace',l.textAlign="center",l.textBaseline="middle",l.fillStyle="#ffffff",l.fillText("?",131,136),l.strokeStyle="rgba(255,255,255,0.35)",l.lineWidth=6,l.strokeRect(3,3,250,250);const p=new ra(h);p.colorSpace=Mt;const x=new Us({map:f,roughness:.4,metalness:.15,emissive:3344392,emissiveIntensity:.25}),v=new Us({map:p,roughness:.35,metalness:.15,emissive:3346448,emissiveIntensity:.3}),m=[x,x,v,x,x,x];Yt=new If(a,m,t.length);const d=new ht;t.forEach((_,g)=>{const y=e[_];let E=new X;y.indices.forEach(b=>{E.add(i.vertices[b])}),E.divideScalar(y.indices.length);const M=E.clone().normalize(),S=new Sn().setFromUnitVectors(new X(0,1,0),M),w=-o*.12;d.position.copy(E.add(M.multiplyScalar(w))),d.quaternion.copy(S),d.scale.set(1,1,1),d.updateMatrix(),Yt.setMatrixAt(g,d.matrix),Yn.set(_,g)}),Yt.instanceMatrix.needsUpdate=!0,st.add(Yt)}let bi=!1,Xr=new X;const fu=10;function K_(i){bi=!1,Xr.copy(St.position)}function Z_(i){Xr.angleTo(St.position)*(180/Math.PI)>fu?bi=!0:bi=!1}function Oa(i,e){const t=i.faces[e],n=new X;for(let s=0;s<t.indices.length;s++)n.add(i.vertices[t.indices[s]]);return n.divideScalar(t.indices.length),n}function uu(){if(!ke)return-1;Nr.setFromCamera(Qn,St);const i=Nr.intersectObject(ke);if(i.length===0)return-1;const e=i[0].point.clone();ke.worldToLocal(e);const t=ke.geometry.userData.connectivity;let n=-1,s=1/0;for(let r=0;r<t.faces.length;r++){const o=e.distanceToSquared(Oa(t,r));o<s&&(s=o,n=r)}return n}function J_(i){if(!bi&&!(Ke&&Ke.visible)&&!(i.target&&i.target.closest&&(i.target.closest("#controls-ui")||i.target.closest("#game-log-panel")||i.target.closest("#setup-screen")||i.target.closest("#menu-btn")))){if(k&&k.pendingNukePlayerId!==null){const e=k.players[k.currentPlayerIndex];if(e&&e.type==="human"){const t=uu();t!==-1&&jr(t)}return}ot!==null&&qr(ot)}}function Q_(i){if(!(Ke&&Ke.visible)){if(Qn.x=i.clientX/window.innerWidth*2-1,Qn.y=-(i.clientY/window.innerHeight)*2+1,k&&k.pendingNukePlayerId!==null){Tn.domElement.style.cursor="crosshair";return}Tn.domElement.style.cursor="default",ka()}}window.addEventListener("mousedown",K_);window.addEventListener("mouseup",Z_);window.addEventListener("click",J_);window.addEventListener("mousemove",Q_);function ex(i){if(i.touches.length>1)return;za(),bi=!1,Xr.copy(St.position);const e=i.touches[0];Qn.x=e.clientX/window.innerWidth*2-1,Qn.y=-(e.clientY/window.innerHeight)*2+1,ka()}function tx(i){if(i.touches.length>1)return;const e=i.touches[0];Qn.x=e.clientX/window.innerWidth*2-1,Qn.y=-(e.clientY/window.innerHeight)*2+1}function nx(i){if(Xr.angleTo(St.position)*(180/Math.PI)>fu)bi=!0;else{if(bi=!1,Ke&&Ke.visible)return;if(k&&k.pendingNukePlayerId!==null){const t=k.players[k.currentPlayerIndex];if(t&&t.type==="human"){const n=uu();n!==-1&&jr(n)}return}ka(),ot!==null&&qr(ot)}}window.addEventListener("touchstart",ex,{passive:!1});window.addEventListener("touchmove",tx,{passive:!1});window.addEventListener("touchend",nx);function qr(i,e=!1){if(!k||k.isGameOver)return;const t=k.players[k.currentPlayerIndex];if(!t||k.pendingNukePlayerId!==null||!e&&(k.isInputLocked||t.type==="ai")||e&&t.type!=="ai")return;const n=ke.geometry.userData.connectivity;if(Qe.has(i)){const s=Qe.get(i);if(s===t.id&&k.pucksPlacedInTurn.has(i)){if(Ir(n,i,t.id,xt)){console.log("Cannot remove puck that is part of claimed land!");return}Qe.delete(i),k.pucksPlacedInTurn.delete(i),zt&&zt.removeMove(i),lt.log(t,"UNDO",i),ln();const r=new Ue(8947848);as(i,r.r,r.g,r.b),_n(i,(!Ke||!Ke.visible)&&ot===i?1:0),k.movesInTurn--,Ft(),Ct.instanceColor.needsUpdate=!0;return}if(s!==t.id)if(Ir(n,i,s,xt)){console.log("Puck is protected by land!");return}else{Qe.delete(i),zt&&zt.removeMove(i),k.consecutiveNoMoveTurns=0;const o=new Ue(8947848);as(i,o.r,o.g,o.b),_n(i,(!Ke||!Ke.visible)&&ot===i?1:0),k.movesInTurn++,console.log(`Player ${t.name} removed Player ${k.players[s].name}'s puck!`),Ct.instanceColor.needsUpdate=!0,lt.log(t,"TAKEOVER",i,{victimId:s}),ln(),k.movesInTurn>=k.maxMovesPerTurn?xi():Ft();return}return}if(Qe.set(i,t.id),k.pucksPlacedInTurn.add(i),k.consecutiveNoMoveTurns=0,t.lastPuckIndex=i,as(i,t.color.r,t.color.g,t.color.b),_n(i,1),k.movesInTurn++,zt&&n.vertices[i]&&zt.addMove(i,n.vertices[i],k.movesInTurn,`#${t.color.getHexString()}`,lu,t.id),Ct.instanceColor.needsUpdate=!0,lt.log(t,"PLACE",i),ln(),k.animationDelay=0,sx(),!k.isGameOver){if(k.pendingNukePlayerId!==null||k.pendingTorpedoes>0){Ft();return}k.movesInTurn>=k.maxMovesPerTurn?k.animationDelay>0?(k.isInputLocked=!0,setTimeout(xi,k.animationDelay)):xi():Ft()}}function Ba(i){if(!k||k.isGameOver)return;k.consecutiveNoMoveTurns=(k.consecutiveNoMoveTurns||0)+1,k.noMovesNotice=`${i.name} has no more moves!`,lt.log(i,"NO_MOVES",null,{message:"No valid moves available"}),ln(),Un(`${i.name} has no more moves!`,new Ue(16742212)),Ft();const e=ke.geometry.userData.connectivity,t=rs(e,Qe,xt,k.scores,k.players.length,k.consecutiveNoMoveTurns);if(t.isGameOver){setTimeout(()=>{k&&!k.isGameOver&&du(t.winnerId,t.tiePlayers)},xn().turnBannerDelay);return}setTimeout(()=>{k&&!k.isGameOver&&(k.noMovesNotice="",xi())},Math.max(250,xn().turnBannerDelay))}function xi(){if(!k||k.isGameOver)return;k.isInputLocked=!0,k.pendingNukePlayerId=null,k.noMovesNotice="",Gs(),k.movesInTurn=0,k.pucksPlacedInTurn.clear(),k.currentPlayerIndex=(k.currentPlayerIndex+1)%k.players.length;const i=k.players[k.currentPlayerIndex],e=Bf(k.defaultMaxMovesPerTurn,i.nextTurnPenalty||0);k.maxMovesPerTurn=e.maxMoves,i.nextTurnPenalty=e.remainingPenalty,lt.incrementTurn(),lt.log(i,"TURN_START",null,e.appliedPenalty>0?{penaltyApplied:-e.appliedPenalty}:{}),ln();const t=ke.geometry.userData.connectivity;if(!Fs(t,Qe,xt,i.id).hasAnyMove){Ba(i);return}const s=e.appliedPenalty>0?`${i.name}'s Turn (-${e.appliedPenalty} Move Penalty)`:`${i.name}'s Turn`;Un(s,i.color),setTimeout(()=>{k&&!k.isGameOver&&(zt&&zt.clear(),Ke&&Ke.visible&&Ke.render(),i.type==="ai"?(k.isInputLocked=!0,hu(i)):(k.isInputLocked=!1,Ft()))},xn().turnBannerDelay),Ft(),ix(i)}async function hu(i){console.log(`AI ${i.name} is thinking...`),k.isInputLocked=!0;const e=ke.geometry.userData.connectivity;if(i.nukes>0&&!k.isGameOver){const n=zf(e,Qe,xt,i.id);if(n.worthFiring&&n.faceIdx!==-1){const s=e.faces[n.faceIdx].indices[0];s!==void 0&&Ur(s);const r=Math.max(40,xn().aiRotateDelay);if(await new Promise(a=>setTimeout(a,r)),!k||k.isGameOver)return;k.pendingNukePlayerId=i.id,jr(n.faceIdx,!0);const o=Math.max(40,xn().aiPostMoveDelay);await new Promise(a=>setTimeout(a,o))}}let t=0;for(;k&&!k.isGameOver&&k.movesInTurn<k.maxMovesPerTurn;){if(t++,t>25){console.warn("AI Loop Safety Break!"),xi();break}if(k.pendingNukePlayerId!==null||k.pendingTorpedoes>0){await new Promise(o=>setTimeout(o,80));continue}const n=xn();if(n.aiThinkDelay>0&&await new Promise(o=>setTimeout(o,n.aiThinkDelay)),!k||k.isGameOver||k.currentPlayerIndex!==i.id)return;const s=k.maxMovesPerTurn-k.movesInTurn,r=P_(i.difficulty,{connectivity:e,vertexOwners:Qe,faceOwners:xt,mysteryBoxData:Yn,playerId:i.id,difficulty:i.difficulty,movesRemaining:s,players:k.players,scores:k.scores});if(r!==-1){Ur(r);const o=xn();if(o.aiRotateDelay>0&&await new Promise(a=>setTimeout(a,o.aiRotateDelay)),!k||k.isGameOver)return;qr(r,!0),Ke&&Ke.visible&&Ke.render(),o.aiPostMoveDelay>0?await new Promise(a=>setTimeout(a,o.aiPostMoveDelay)):await new Promise(a=>setTimeout(a,0))}else{console.log(`AI ${i.name} has no valid moves!`),Ba(i);break}}}let mi=null,ks=!1;function Ur(i){const e=ke.geometry.userData.connectivity;if(!e)return;const t=e.vertices[i];if(t){Hs=!1,Ei&&clearTimeout(Ei);const n=t.clone().applyMatrix4(ke.matrixWorld),s=St.position.length();mi=n.normalize().multiplyScalar(s),ks=!0}}function ix(i){const e=ke.geometry.userData.connectivity;if(!e)return;const t=e.vertices,n=e.faces;let s=null;if(i.lastPuckIndex!==null&&Qe.get(i.lastPuckIndex)===i.id)s=t[i.lastPuckIndex].clone();else{const r=[];if(xt.forEach((o,a)=>{if(o===i.id){const c=n[a];let u=new X;c.indices.forEach(f=>{u.add(t[f])}),u.divideScalar(c.indices.length),r.push(u)}}),r.length>0)s=new X,r.forEach(o=>s.add(o)),s.divideScalar(r.length);else{const o=[];Qe.forEach((a,c)=>{a===i.id&&o.push(t[c])}),o.length>0&&(s=new X,o.forEach(a=>s.add(a)),s.divideScalar(o.length))}}s&&(s.applyMatrix4(st.matrixWorld),s.normalize().multiplyScalar(St.position.length()),ks=!0,mi=s)}function as(i,e,t,n){const s=new Ue(e,t,n);Ct.setColorAt(i,s)}function sx(){if(!ke.geometry.userData.connectivity)return;const e=k.players[k.currentPlayerIndex].id;rx(e)}function rx(i){const e=ke.geometry.userData.connectivity,t=e.faces,n=ke.geometry.attributes.color,s=k.players[i].color,r=Ff(e,Qe,xt,i),o=Math.floor(t.length/k.players.length)+1,a=r.capturedComponents&&r.capturedComponents.length>0?r.capturedComponents:r.capturedFaces.length>0?[r.capturedFaces]:[];for(const u of a){if(k.isGameOver)break;for(const f of u){if(k.isGameOver)break;const h=xt.get(f);if(h!==i){h!==void 0&&k.scores[h]--,k.scores[i]++,xt.set(f,i);const l=t[f],p=l.bufferRange;for(let x=0;x<p.count;x++)n.setXYZ(p.start+x,s.r,s.g,s.b);if(l.indices.forEach(x=>{Qe.get(x)!==i&&(Qe.set(x,i),as(x,s.r,s.g,s.b),_n(x,1))}),lt.log(k.players[i],"CAPTURE_LAND",null,{tileId:f,coord:Jn(e,f),vertexCount:l.indices.length,type:l.type}),ln(),l.type==="pentagon"&&Yn.has(f)){const x=Yn.get(f);x!==!1&&(Yn.set(f,!1),lx(i,f,x))}}}if(k.scores[i]>=o)break}n.needsUpdate=!0,Ct.instanceColor.needsUpdate=!0;const c=rs(e,Qe,xt,k.scores,k.players.length,k.consecutiveNoMoveTurns||0);c.isGameOver&&du(c.winnerId,c.tiePlayers),Ft()}function du(i,e=[]){if(k.isGameOver)return;k.isGameOver=!0,k.isInputLocked=!0;let t=document.getElementById("game-over-screen");t||(t=document.createElement("div"),t.id="game-over-screen",t.style.position="absolute",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="transparent",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="flex-end",t.style.zIndex="3000",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.pointerEvents="none",t.style.padding="0 0 40px 0",document.body.appendChild(t));let n="";if(i!==-1){const s=k.players[i];s?n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: #${s.color.getHexString()}; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        ${s.name} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${k.scores[i]}
                    </div>
                </div>
            `:n=`
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: white; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        PLAYER ${i+1} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${k.scores[i]}
                    </div>
                </div>
            `}else n=`
            <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                <h1 style="color: #ffffff; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                    IT'S A TIE!
                </h1>
                <div style="margin-top: 10px; font-size: 16px; color: #cccccc;">
                    ${e.map(r=>k.players[r]?k.players[r].name:`P${r+1}`).join(" & ")}
                </div>
                <div style="margin-top: 5px; font-size: 16px;">
                    Score: ${k.scores[e[0]]}
                </div>
            </div>
        `;t.innerHTML=`
        ${n}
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
    `,document.getElementById("restart-btn").addEventListener("click",()=>{location.reload()}),lt.log(null,"GAME_OVER",null,{winner:i,ties:e,scores:k.scores}),ln()}function pu(i,e){const t=ke.geometry.attributes.color,n=i.faces[e],s=n.bufferRange,r=n.type==="pentagon"?new Ue(12759680):new Ue(27028);for(let o=0;o<s.count;o++)t.setXYZ(s.start+o,r.r,r.g,r.b)}function mu(i,e,t="BOMB_TRIGGERED"){const n=ke.geometry.userData.connectivity,s=k.players[e],r=La(n,i,Qe,xt);for(const f of r.removedVertices)Qe.delete(f),zt&&zt.removeMove(f),gu(f,n.vertices[f]),_n(f,0),as(f,.533,.533,.533);Ct.instanceColor.needsUpdate=!0;for(const{faceIdx:f,prevOwner:h}of r.unclaimedFaces)xt.delete(f),k.scores[h]>0&&k.scores[h]--,pu(n,f);ke.geometry.attributes.color.needsUpdate=!0;const o=Oa(n,i),a=t==="NUKE_STRIKE";fx(o,a),Ke&&Ke.addRipple(o,a?"#ff00ff":"#ff3322",a?2600:2e3);const c=Jn(n,i),u=a?`NUKE ${c}!`:"BOMB!";yi(u,a?"#FF00FF":"#FF2222",o),k.animationDelay=Math.max(k.animationDelay,xn().bombDelay),lt.log(s,t,i,{coord:c,destroyedTiles:r.unclaimedFaces.length,destroyedPucks:r.removedVertices.length}),ln(),Ft()}function Gs(){let i=document.getElementById("nuke-target-banner");const e=k&&!k.isGameOver&&k.pendingNukePlayerId!==null,t=e?k.players[k.pendingNukePlayerId]:null;if(!(e&&t&&t.type==="human")){i&&(i.style.display="none"),Tn&&Tn.domElement&&(Tn.domElement.style.cursor="default");return}i||(i=document.createElement("div"),i.id="nuke-target-banner",i.style.position="fixed",i.style.top="18px",i.style.left="50%",i.style.transform="translateX(-50%)",i.style.zIndex="2200",i.style.background="rgba(140, 0, 120, 0.92)",i.style.border="3px solid #ff66ff",i.style.borderRadius="6px",i.style.padding="10px 18px",i.style.color="#ffffff",i.style.fontFamily="'Press Start 2P', cursive",i.style.fontSize="11px",i.style.textAlign="center",i.style.boxShadow="4px 4px 0px #000",i.style.pointerEvents="none",document.body.appendChild(i)),i.innerText="NUKE ARMED! Click any tile to strike (ESC to cancel)",i.style.display="block",Ke&&Ke.visible&&Ke.render()}window.addEventListener("keydown",i=>{if(i.key==="Escape"&&k&&k.pendingNukePlayerId!==null){const e=k.players[k.currentPlayerIndex];e&&e.type==="human"&&(k.pendingNukePlayerId=null,Gs(),Ft())}});function jr(i,e=!1){if(!k||k.isGameOver||k.pendingNukePlayerId===null)return;const t=k.pendingNukePlayerId,n=k.players[t];if(!n||!e&&n.type==="ai"||e&&n.type!=="ai"||(k.pendingNukePlayerId=null,Gs(),!n.nukes||n.nukes<=0))return;n.nukes--;const s=ke.geometry.userData.connectivity,r=s.faces[i].indices[0];r!==void 0&&Ur(r),mu(i,t,"NUKE_STRIKE"),Un(`${n.name} NUKED ${Jn(s,i)}!`,new Ue(16729343)),!k.isGameOver&&k.movesInTurn>=k.maxMovesPerTurn&&(k.isInputLocked=!0,setTimeout(()=>{k&&!k.isGameOver&&xi()},Math.max(250,xn().bombDelay*.5)))}function ox(i,e,t,n){if(!i||!e||t<=0){n();return}const s=i.length()||2,r=i.clone().normalize(),o=e.clone().normalize(),a=Math.max(-1,Math.min(1,r.dot(o))),c=Math.acos(a),u=Math.sin(c);let f=null;if(u<1e-4&&a<0){const S=Math.abs(r.y)<.9?new X(0,1,0):new X(1,0,0);f=new X().crossVectors(r,S).normalize()}const h=S=>{if(u<1e-4)return f?r.clone().multiplyScalar(Math.cos(S*Math.PI)).add(f.clone().multiplyScalar(Math.sin(S*Math.PI))).normalize():r.clone().lerp(o,S).normalize();const w=Math.sin((1-S)*c)/u,b=Math.sin(S*c)/u;return r.clone().multiplyScalar(w).add(o.clone().multiplyScalar(b)).normalize()},l=new hi,p=new Ri(.035,.042,.22,10);p.rotateX(Math.PI/2);const x=new cn({color:61183}),v=new mt(p,x);l.add(v);const m=new Hr(.036,.09,10);m.rotateX(Math.PI/2);const d=new cn({color:16777215}),_=new mt(m,d);_.position.z=.14,l.add(_),st.add(l);const g=S=>{const w=S.clone().normalize(),b=new hs(.025,.055,16),T=new cn({color:10092543,side:Gt,transparent:!0,opacity:.8}),A=new mt(b,T);A.quaternion.setFromUnitVectors(new X(0,0,1),w),A.position.copy(S).add(w.clone().multiplyScalar(.04)),st.add(A);const C=Date.now(),L=750;function R(){const I=(Date.now()-C)/L;I<1?(A.scale.setScalar(1+I*2.2),T.opacity=.8*(1-I),requestAnimationFrame(R)):(st.remove(A),b.dispose(),T.dispose())}R()},y=Date.now();let E=0;function M(){const S=Date.now()-y,w=Math.min(1,S/t),b=w<.5?2*w*w:1-Math.pow(-2*w+2,2)/2,T=h(b),A=h(Math.min(1,b+.02)),C=T.clone().multiplyScalar(s+.09),L=A.clone().multiplyScalar(s+.09);l.position.copy(C),L.distanceToSquared(C)>1e-8&&l.lookAt(L),S-E>=85&&(E=S,g(T.clone().multiplyScalar(s))),w<1?requestAnimationFrame(M):(st.remove(l),p.dispose(),x.dispose(),m.dispose(),d.dispose(),n())}M()}function ax(i,e){const t=ke.geometry.userData.connectivity,n=k.players[i],s=xn();if(!aa(t,Qe,xt,i)){k.maxMovesPerTurn+=1,yi("+1 MOVE!","#00FF00",e),lt.log(n,"MYSTERY_BOX",null,{result:"BONUS",message:"+1 MOVE!"}),ln(),Ft();return}k.pendingTorpedoes=(k.pendingTorpedoes||0)+1,k.isInputLocked=!0;const o=(k.pendingTorpedoes-1)*(s.torpedoAnnounceDelay+400);yi("TORPEDO!","#00EEFF",e),Un(`${n.name} GOT A TORPEDO! Launching...`,new Ue(61183)),Ke&&e&&Ke.addRipple(e,"#00eeff",1400);const a=()=>{if(k&&(k.pendingTorpedoes=Math.max(0,(k.pendingTorpedoes||1)-1),!k.isGameOver&&k.pendingTorpedoes===0))if(k.movesInTurn>=k.maxMovesPerTurn)xi();else{const f=k.players[k.currentPlayerIndex];f&&f.type==="human"&&(k.isInputLocked=!1),Ft()}},c=()=>{if(!k||k.isGameOver){a();return}const f=aa(t,Qe,xt,i);if(!f){a();return}const{vertexIdx:h,victimId:l}=f,p=k.players[l],x=t.vertices[h],v=Pa(t,h);Ur(h),Ke&&e&&x&&s.torpedoTravelDelay>0&&Ke.addTorpedoTrack(e,x,s.torpedoTravelDelay);const m=()=>{if(!k||k.isGameOver){a();return}const d=[];if(Qe.get(h)===l){Qe.delete(h),zt&&zt.removeMove(h),gu(h,x),_n(h,0),as(h,.533,.533,.533),Ct.instanceColor.needsUpdate=!0;for(let _=0;_<t.faces.length;_++)xt.get(_)===l&&t.faces[_].indices.includes(h)&&(xt.delete(_),k.scores[l]>0&&k.scores[l]--,pu(t,_),d.push(_));d.length>0&&(ke.geometry.attributes.color.needsUpdate=!0)}cx(x),Ke&&Ke.addRipple(x,"#00eeff",2400),yi(`TORPEDO HIT! ${v}`,"#00EEFF",x),Un(`TORPEDO HIT ${p?p.name:`P${l+1}`} at ${v}!`,new Ue(61183)),lt.log(n,"TORPEDO_STRIKE",h,{victimId:l,coord:v,unclaimedTiles:d.length}),ln(),Ft(),Ke&&Ke.visible&&Ke.render(),s.torpedoImpactDelay>0?setTimeout(a,s.torpedoImpactDelay):a()};ox(e,x,s.torpedoTravelDelay,m)},u=s.torpedoAnnounceDelay+o;u>0?setTimeout(c,u):c()}function cx(i){const e=i.clone().normalize(),t=new Sn().setFromUnitVectors(new X(0,0,1),e),n=new hs(.06,.13,28),s=new cn({color:61183,side:Gt,transparent:!0,opacity:.95}),r=new mt(n,s);r.quaternion.copy(t),r.position.copy(i).add(e.clone().multiplyScalar(.05)),st.add(r);const o=new hs(.04,.09,28),a=new cn({color:11206655,side:Gt,transparent:!0,opacity:.9}),c=new mt(o,a);c.quaternion.copy(t),c.position.copy(i).add(e.clone().multiplyScalar(.07)),st.add(c);const u=new Hr(.12,.55,12),f=new cn({color:3399167,transparent:!0,opacity:.85}),h=new mt(u,f);h.quaternion.setFromUnitVectors(new X(0,1,0),e),h.position.copy(i).add(e.clone().multiplyScalar(.12)),st.add(h);const l=Date.now(),p=2400;function x(){const v=(Date.now()-l)/p;if(v>=1){st.remove(r),st.remove(c),st.remove(h),n.dispose(),s.dispose(),o.dispose(),a.dispose(),u.dispose(),f.dispose();return}const d=1+(1-Math.pow(1-v,2))*5;r.scale.set(d,d,1),s.opacity=.95*(1-v);const _=Math.max(0,(v-.15)/.85),g=1+_*4.2;c.scale.set(g,g,1),a.opacity=.85*(1-_);const y=Math.sin(Math.min(1,v*1.4)*Math.PI);h.scale.set(1+v*1.4,Math.max(.01,y*1.3),1+v*1.4),f.opacity=.85*(1-v),requestAnimationFrame(x)}x()}function lx(i,e,t){const n=new ht;n.scale.set(0,0,0),Yt.setMatrixAt(t,n.matrix),Yt.instanceMatrix.needsUpdate=!0;const s=ke.geometry.userData.connectivity,r=Oa(s,e),o=k.players[i];let a=!1;for(const u of Qe.values())if(u!==i){a=!0;break}const c=kf({hasOpponentPucks:a});if(c.type==="BOMB"){mu(e,i,"BOMB_TRIGGERED");return}if(c.type==="BONUS")k.maxMovesPerTurn+=c.moveDelta,yi(c.message,c.color,r),lt.log(o,"MYSTERY_BOX",e,{result:"BONUS",message:c.message});else if(c.type==="PENALTY"){const u=Math.abs(c.moveDelta||1),f=Of(k.movesInTurn,k.maxMovesPerTurn,u);k.maxMovesPerTurn=f.newMaxMoves,f.carryover>0&&(o.nextTurnPenalty=(o.nextTurnPenalty||0)+f.carryover);const h=f.carryover>0?`-${f.carryover} MOVE NEXT TURN!`:c.message;yi(h,c.color,r),Un(`${o.name}: ${h}`,new Ue(16746496)),lt.log(o,"MYSTERY_BOX",e,{result:"PENALTY",message:h,appliedNow:f.appliedNow,carryover:f.carryover})}else c.type==="TORPEDO"?(lt.log(o,"MYSTERY_BOX",e,{result:"TORPEDO",message:c.message}),ax(i,r)):c.type==="NUKE"&&(o.nukes=(o.nukes||0)+1,yi("NUKE SAVED!",c.color,r),Un(`${o.name} gained a NUKE!`,new Ue(16738047)),lt.log(o,"MYSTERY_BOX",e,{result:"NUKE",message:`Saved NUKE (total: ${o.nukes})`}));Ft(),ln()}function gu(i,e){const t=new Ri(.15,.15,.1,16),n=new Us({color:3355443,emissive:1114112}),s=new mt(t,n);s.position.copy(e),s.lookAt(new X(0,0,0)),st.add(s);const r=Date.now(),o=2400,a=e.clone().normalize(),c=new X(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.5);a.add(c).normalize();function u(){const h=(Date.now()-r)/o;if(h>=1){st.remove(s),t.dispose(),n.dispose();return}s.position.add(a.clone().multiplyScalar(.012)),s.rotation.x+=.08,s.rotation.z+=.08,n.opacity=1-h,n.transparent=!0,requestAnimationFrame(u)}u()}function fx(i,e=!1){const t=new Ri(.18,.1,.9,10),n=new cn({color:e?16729309:16729088,transparent:!0,opacity:.88}),s=new mt(t,n),r=new Ta(e?.65:.52,16,16),o=new cn({color:e?16711850:16720384,transparent:!0,opacity:.88}),a=new mt(r,o),c=new hs(.12,.22,28),u=new cn({color:e?16746751:16755251,side:Gt,transparent:!0,opacity:.9}),f=new mt(c,u);f.rotation.x=-Math.PI/2,f.position.set(0,.06,0);const h=new hi;h.add(s),h.add(a),h.add(f);const l=i.clone().normalize(),p=new Sn().setFromUnitVectors(new X(0,1,0),l);h.quaternion.copy(p),h.position.copy(i),s.position.set(0,.42,0),a.position.set(0,.85,0),st.add(h);const x=Date.now(),v=e?3400:2400;function m(){const _=(Date.now()-x)/v;if(_>=1){st.remove(h),t.dispose(),n.dispose(),r.dispose(),o.dispose(),c.dispose(),u.dispose();return}const g=1-Math.pow(1-_,2),E=.55+g*(e?2.6:1.9);h.scale.set(E,E,E);const M=1+g*(e?4:2.8);f.scale.set(M,M,1),u.opacity=.9*(1-_),h.position.add(l.clone().multiplyScalar(4e-4)),_>.55&&(n.color.setHex(5592405),o.color.setHex(e?5579332:3355443)),n.opacity=.88*(1-_),o.opacity=.88*(1-_),requestAnimationFrame(m)}m()}function yi(i,e,t){const n=document.createElement("div");n.innerText=i,n.style.position="absolute",n.style.color=e,n.style.fontFamily="'Press Start 2P', cursive",n.style.fontSize="24px",n.style.textShadow="2px 2px 0px black",n.style.pointerEvents="none",n.style.whiteSpace="nowrap",n.style.zIndex="2000",document.body.appendChild(n);const s=Date.now(),r=2800;function o(){const a=Date.now()-s;if(a>=r){n.remove();return}const c=t.clone();c.project(St);const u=(c.x*.5+.5)*window.innerWidth,f=(-(c.y*.5)+.5)*window.innerHeight,h=a/r*50;n.style.left=`${u}px`,n.style.top=`${f-h}px`,n.style.transform="translate(-50%, -50%)",n.style.opacity=1-a/r,requestAnimationFrame(o)}o()}function _n(i,e){const t=ke.geometry.userData.connectivity;if(!t)return;const n=t.vertices[i],s=new ht,r=n.clone().normalize(),o=new Sn().setFromUnitVectors(new X(0,1,0),r);s.position.copy(n),s.quaternion.copy(o),s.scale.set(e,e,e),s.updateMatrix(),Ct.setMatrixAt(i,s.matrix),Ct.instanceMatrix.needsUpdate=!0}let ot=null;function ka(){if(!ke)return;const i=k?k.players[k.currentPlayerIndex]:null;if(k&&(k.isGameOver||k.isInputLocked||i&&i.type==="ai")){ot!==null&&(Qe.has(ot)||_n(ot,0),ot=null);return}Nr.setFromCamera(Qn,St);const e=Nr.intersectObject(ke);if(e.length>0){const t=e[0].point.clone();ke.worldToLocal(t);const s=ke.geometry.userData.connectivity.vertices;let r=1/0,o=-1;for(let a=0;a<s.length;a++){const c=t.distanceToSquared(s[a]);c<r&&(r=c,o=a)}o!==-1&&r<1?ot!==o&&(ot!==null&&!Qe.has(ot)&&_n(ot,0),ot=o,Qe.has(ot)||_n(ot,1)):ot!==null&&(Qe.has(ot)||_n(ot,0),ot=null)}else ot!==null&&(Qe.has(ot)||_n(ot,0),ot=null)}function Un(i,e){let t=document.getElementById("turn-banner");t||(t=document.createElement("div"),t.id="turn-banner",t.style.position="absolute",t.style.top="15%",t.style.left="50%",t.style.transform="translate(-50%, -50%)",t.style.fontSize="40px",t.style.fontWeight="bold",t.style.fontFamily="'Press Start 2P', cursive",t.style.color="white",t.style.textShadow="4px 4px 0px black",t.style.pointerEvents="none",t.style.opacity="0",t.style.transition="opacity 0.5s",t.style.zIndex="1000",t.style.textAlign="center",document.body.appendChild(t)),t.innerText=i,e?t.style.color=`#${e.getHexString()}`:t.style.color="white",t.style.opacity="1",setTimeout(()=>{t.style.opacity="0"},1200)}function Ft(){let i=document.getElementById("game-ui");if(i||(i=document.createElement("div"),i.id="game-ui",document.body.appendChild(i)),!k||!k.players||k.currentPlayerIndex<0||k.currentPlayerIndex>=k.players.length)return;const e=k.players[k.currentPlayerIndex];if(!e)return;let t=0;if(typeof ke<"u"&&ke&&ke.geometry){const u=ke.geometry.userData.connectivity.faces;for(let f=0;f<u.length;f++)if(!xt.has(f)){const h=u[f];let l=!1;for(let p=0;p<h.indices.length;p++)if(!Qe.has(h.indices[p])){l=!0;break}l&&t++}}const n=Math.max(0,k.maxMovesPerTurn-k.movesInTurn);let s="";k.players.forEach((c,u)=>{if(c){const f=c.nukes>0?` <span style="color:#ff66ff; font-size:11px;">[NUKE×${c.nukes}]</span>`:"";s+=`<div style="color:#${c.color.getHexString()}">${c.name}: ${k.scores[u]}${f}</div>`}});const r=k.pendingNukePlayerId!==null?'<div style="margin-top:8px; color:#ff66ff;">NUKE ARMED!</div>':k.noMovesNotice?`<div style="margin-top:8px; color:#ff7744;">${k.noMovesNotice}</div>`:"";i.innerHTML=`
        <div>Turn: <span style="color:#${e.color.getHexString()}">${e.name}</span></div>
        <div>Moves left: ${n}</div>
        <div style="margin-top: 10px; color: #ffcc00;">Tiles left: ${t}</div>
        ${r}
        <br>
        <div>Scores:</div>
        ${s}
    `;const o=document.getElementById("nuke-btn");if(o){const c=!k.isGameOver&&!k.isInputLocked&&e.type==="human"&&(e.nukes||0)>0,u=k.pendingNukePlayerId===e.id;o.style.display=c||u?"inline-block":"none",o.innerText=u?"CANCEL NUKE":`NUKE (${e.nukes||0})`,o.style.background=u?"#990066":"#550055",o.style.borderColor=u?"#ff88ff":"#ff44ff"}const a=document.getElementById("pass-turn-btn");if(a&&ke&&ke.geometry){const c=ke.geometry.userData.connectivity,u=c&&Qe.size===c.vertices.length,f=!k.isGameOver&&e.type==="human"&&u&&k.pendingNukePlayerId===null;a.style.display=f?"inline-block":"none"}Ke&&Ke.visible&&Ke.render()}function ux(i){let e=document.getElementById("controls-ui");e||(e=document.createElement("div"),e.id="controls-ui",document.body.appendChild(e)),e.innerHTML="";const t=document.createElement("button");t.id="map-toggle-btn",t.innerText=Ke&&Ke.visible?"GLOBE":"MAP",t.title="Switch between 3D Globe and Ortelius Oval 2D Map",t.addEventListener("click",()=>{if(!Ke)return;const o=Ke.toggle();t.innerText=o?"GLOBE":"MAP",t.style.color=o?"#ffcc00":"white"}),e.appendChild(t);const n=document.createElement("button");n.id="log-toggle-btn",n.innerText="LOG",n.title="Toggle Game Log & JSON Export",ns&&ns.isOpen&&(n.style.color="#ffcc00"),n.addEventListener("click",()=>{if(!ns)return;const o=ns.toggle();n.style.color=o?"#ffcc00":"white"}),e.appendChild(n);const s=document.createElement("button");s.id="nuke-btn",s.innerText="NUKE (0)",s.title="Arm a saved Nuke and click any tile to strike (saveable across turns)",s.style.display="none",s.style.color="#ff88ff",s.addEventListener("click",()=>{if(!k||k.isGameOver)return;const o=k.players[k.currentPlayerIndex];!o||o.type!=="human"||(k.pendingNukePlayerId===o.id?k.pendingNukePlayerId=null:(o.nukes||0)>0&&(k.pendingNukePlayerId=o.id),Gs(),Ft())}),e.appendChild(s);const r=document.createElement("button");if(r.id="pass-turn-btn",r.innerText="PASS",r.title="Skip turn when no moves remain",r.style.display="none",r.style.color="#ffaa44",r.addEventListener("click",()=>{if(!k||k.isGameOver)return;const o=k.players[k.currentPlayerIndex];o&&o.type==="human"&&Ba(o)}),e.appendChild(r),i){const o=document.createElement("button");o.innerText="MUTE",o.addEventListener("click",()=>{const a=dn.toggleMute();o.innerText=a?"UNMUTE":"MUTE",o.style.color=a?"#ff5555":"white"}),e.appendChild(o)}}const vu=document.getElementById("setup-screen"),Kl=document.getElementById("color-container"),hx=document.getElementById("start-btn"),Zl=["#ff0000","#00ff00","#0000ff","#ffff00"];let bn=2;const mn=[],Zt=["#FF3333","#33FF33","#3333FF","#FFFF33","#33FFFF","#FF33FF","#FF8800","#8833FF","#CCFF00","#FF88CC","#00CCAA","#DDAAFF","#AA6644","#AAFFDD","#FFBB88","#FFFFFF"];function dx(){mn.length=0;for(let i=0;i<bn;i++)i===1?mn.push({color:Zl[i]||Zt[i%Zt.length],type:"ai",difficulty:"hard"}):mn.push({color:Zl[i]||Zt[i%Zt.length],type:"human",difficulty:null})}function Fr(){if(Kl.innerHTML="",mn.length<bn)for(let t=mn.length;t<bn;t++)mn.push({color:Zt[t%Zt.length],type:"human",difficulty:null});else mn.length>bn&&(mn.length=bn);const i=document.createElement("div");i.style.display="flex",i.style.flexWrap="wrap",i.style.gap="10px",i.style.justifyContent="center",i.style.alignItems="center",i.style.width="100%",i.style.marginBottom="20px";const e="44px";if(mn.forEach((t,n)=>{const s=document.createElement("div");s.className="player-tile",s.style.width=e,s.style.height=e,s.style.boxSizing="border-box",s.style.backgroundColor=t.color,s.style.borderRadius="5px",s.style.display="flex",s.style.flexDirection="column",s.style.alignItems="center",s.style.justifyContent="center",s.style.cursor="pointer",s.style.border="2px solid white",s.style.boxShadow="2px 2px 4px rgba(0,0,0,0.5)",s.style.position="relative";const r=document.createElement("span");if(r.innerText=`P${n+1}`,r.style.fontFamily="'Press Start 2P', cursive",r.style.fontSize="8px",r.style.color="white",r.style.textShadow="1px 1px 0 #000",r.style.pointerEvents="none",s.appendChild(r),t.type==="ai"){const o=ei(t.difficulty);s.title=`P${n+1}: ${o?o.name:t.difficulty}`;const a=document.createElement("span");a.innerText=o&&o.kind==="model"?A_(o.id):"AI",a.style.fontFamily="'Press Start 2P', cursive",a.style.fontSize="6px",a.style.color=o&&o.kind==="model"?"#88ff88":"#ffcc00",a.style.textShadow="1px 1px 0 #000",a.style.position="absolute",a.style.bottom="2px",a.style.pointerEvents="none",s.appendChild(a)}else s.title=`P${n+1}: Human`;s.onclick=()=>px(n),i.appendChild(s)}),bn<8){const t=document.createElement("button");t.innerText="+",t.className="nes-btn is-primary",t.style.width=e,t.style.height=e,t.style.boxSizing="border-box",t.style.padding="0",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.fontFamily="'Press Start 2P', cursive",t.style.fontSize="16px",t.style.cursor="pointer",t.style.backgroundColor="#444",t.style.color="#fff",t.style.border="2px solid white",t.style.borderRadius="5px",t.style.boxShadow="2px 2px 4px rgba(0,0,0,0.5)",t.onclick=()=>{bn++,Fr()},i.appendChild(t)}if(bn>2){const t=document.createElement("button");t.innerText="-",t.style.width=e,t.style.height=e,t.style.boxSizing="border-box",t.style.padding="0",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.fontFamily="'Press Start 2P', cursive",t.style.fontSize="16px",t.style.cursor="pointer",t.style.backgroundColor="#444",t.style.color="#fff",t.style.border="2px solid white",t.style.borderRadius="5px",t.style.boxShadow="2px 2px 4px rgba(0,0,0,0.5)",t.onclick=()=>{bn--,Fr()},i.appendChild(t)}Kl.appendChild(i)}function px(i){const e=mn[i],t=document.createElement("div");t.style.position="fixed",t.style.top="0",t.style.left="0",t.style.width="100%",t.style.height="100%",t.style.background="rgba(0,0,0,0.8)",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.zIndex="4000";const n=document.createElement("div");n.style.background="#222",n.style.padding="20px",n.style.borderRadius="10px",n.style.border="2px solid white",n.style.width="min(360px, 92vw)",n.style.maxHeight="90vh",n.style.overflowY="auto",n.style.textAlign="center",n.style.fontFamily="'Press Start 2P', cursive",n.style.color="white";const s=document.createElement("div");s.innerText="Select Color:",s.style.marginBottom="10px",s.style.fontSize="12px",n.appendChild(s);const r=document.createElement("div");r.style.display="grid",r.style.gridTemplateColumns="repeat(4, 1fr)",r.style.gap="5px",r.style.marginBottom="20px",Zt.forEach(l=>{const p=document.createElement("div");p.style.backgroundColor=l,p.style.height="30px",p.style.cursor="pointer",p.style.border=e.color===l?"2px solid white":"1px solid #555",p.onclick=()=>{e.color=l,Array.from(r.children).forEach(x=>x.style.border="1px solid #555"),p.style.border="2px solid white"},r.appendChild(p)}),n.appendChild(r);const o=document.createElement("div");o.innerText="Player Type:",o.style.marginBottom="10px",o.style.fontSize="12px",n.appendChild(o);const a=document.createElement("div");a.style.display="grid",a.style.gridTemplateColumns="repeat(2, 1fr)",a.style.gap="10px",a.style.marginBottom="20px";const c={easy:"AI - EASY",medium:"AI - MED",hard:"AI - HARD"},u=Ps();[{label:"HUMAN",type:"human",difficulty:null,kind:"human"},...u.map(l=>({label:l.kind==="builtin"&&c[l.id]||l.name,type:"ai",difficulty:l.id,kind:l.kind}))].forEach(l=>{const p=document.createElement("button");p.innerText=l.label,p.style.fontFamily="'Press Start 2P', cursive",p.style.fontSize=l.kind==="model"?"8px":"10px",p.style.lineHeight="1.35",p.style.padding="10px 6px",p.style.cursor="pointer",p.style.border=l.kind==="model"?"2px solid #88ff88":"2px solid white",p.style.backgroundColor="#444",p.style.color="#fff",e.type===l.type&&e.difficulty===l.difficulty&&(p.style.backgroundColor="#fff",p.style.color="#000"),p.onclick=()=>{e.type=l.type,e.difficulty=l.difficulty,Array.from(a.children).forEach(v=>{v.style.backgroundColor="#444",v.style.color="#fff"}),p.style.backgroundColor="#fff",p.style.color="#000"},a.appendChild(p)}),n.appendChild(a);const h=document.createElement("button");h.innerText="DONE",h.style.padding="10px 20px",h.style.fontFamily="'Press Start 2P', cursive",h.style.background="#444",h.style.color="white",h.style.border="2px solid white",h.style.cursor="pointer",h.onclick=()=>{t.remove(),Fr()},n.appendChild(h),t.appendChild(n),document.body.appendChild(t)}dx();Fr();const _u=new W_;document.getElementById("rules-btn").addEventListener("click",()=>{window.location.href="rules/"});const Jl=document.getElementById("tournament-btn");Jl&&Jl.addEventListener("click",()=>{_u.open()});document.getElementById("menu-btn").addEventListener("click",()=>{window.location.reload()});hx.addEventListener("click",gx);function mx(i,e,t){if(i.type==="ai"){const n=ei(i.difficulty);if(n&&n.kind==="model")return t.filter(r=>r.type==="ai"&&r.difficulty===i.difficulty).length>1?`P${e+1} (${n.name})`:n.name}return`Player ${e+1}`}function gx(){const i=document.getElementById("map-size").value,e=parseInt(document.getElementById("moves-per-turn").value),t=document.getElementById("music-select").value,n=bn,s=mn.slice(0,n),r=[];for(let o=0;o<n;o++){const a=s[o];r.push({id:o,name:mx(a,o,s),color:new Ue(a.color),lastPuckIndex:null,type:a.type,difficulty:a.difficulty})}Xn.mapSize=i,Xn.playerCount=n,vu.style.display="none",document.getElementById("menu-btn").style.display="flex",xu({mapSize:i,movesPerTurn:e,musicUrl:t,players:r})}function xu({mapSize:i="Medium",movesPerTurn:e=3,musicUrl:t="",players:n=null,speed:s=null}={}){s&&(window.__landGameSpeed=s);const r=document.getElementById("game-over-screen");r&&r.remove();const o=(n||[]).map((u,f)=>({id:f,name:u.name||`Player ${f+1}`,color:u.color instanceof Ue?u.color:new Ue(u.color||Zt[f%Zt.length]),lastPuckIndex:null,type:u.type||"human",difficulty:u.difficulty||"medium",nukes:0}));Xn.mapSize=i,Xn.playerCount=o.length,vu.style.display="none",document.getElementById("menu-btn").style.display="flex",vx(o,e,t);const a=ke.geometry.userData.connectivity,c={mapSize:Xn.mapSize,hexCount:Xn.hexCount,totalFaces:a?a.faces.length:0,totalVertices:a?a.vertices.length:0,maxMoves:e,music:t};return lt.reset(c,o),lt.log(null,"GAME_START",null,c),ln(),lt.gameId}function vx(i,e,t){var f;const n=e||parseInt(document.getElementById("moves-per-turn").value)||3;k={players:i,currentPlayerIndex:0,movesInTurn:0,maxMovesPerTurn:n,defaultMaxMovesPerTurn:n,scores:new Array(i.length).fill(0),pucksPlacedInTurn:new Set,animationDelay:0,isInputLocked:((f=i[0])==null?void 0:f.type)==="ai",isGameOver:!1,pendingNukePlayerId:null,pendingTorpedoes:0,consecutiveNoMoveTurns:0,noMovesNotice:""},Gs(),Hs=!0,Ei&&clearTimeout(Ei),$_();const s=["music/woodie_guthrie.mid"];if(t==="random"){const h=()=>{const l=s[Math.floor(Math.random()*s.length)];console.log(`Playing Random Song: ${l}`),dn.load(l).then(()=>{dn.init().then(()=>{dn.play();const p=Math.floor(230*(.8+Math.random()*.4));dn.currentTempo=p,console.log(`Random Tempo: ${p}`)})})};dn.onEnded=h,h()}else t?(dn.onEnded=null,dn.load(t).then(()=>{dn.init().then(()=>{dn.play()})})):dn.stop();ux(t),Un("The Game of Land",new Ue(16777215));const r=ke.geometry.userData.connectivity,o=r.faces,a=r.edgeToFaces;let c=0;for(let h=0;h<o.length;h++){const l=o[h],p=l.indices;let x=0;for(let m=0;m<p.length;m++){const d=p[m],_=p[(m+1)%p.length],g=d<_?`${d}_${_}`:`${_}_${d}`;a[g]&&a[g].length>0&&x++}const v=l.type==="pentagon"?5:6;x<v&&(console.warn(`Face ${h} (${l.type}) has only ${x} neighbors! Expected ${v}.`),c++)}c>0?console.error(`Found ${c} faces with missing neighbors! Graph is disconnected.`):console.log("Graph connectivity verified: All faces have correct neighbor counts.");const u=xn();setTimeout(()=>{if(!k||k.isGameOver)return;const h=k.players[k.currentPlayerIndex];Un(`${h.name}'s Turn`,h.color),setTimeout(()=>{!k||k.isGameOver||h.type==="ai"&&hu(h)},u.turnBannerDelay)},u.startupDelay)}window.__landGame={startMatch(i={}){const e=[{name:"AI-1",type:"ai",difficulty:"hard",color:Zt[0]},{name:"AI-2",type:"ai",difficulty:"medium",color:Zt[1]}];return xu({mapSize:i.mapSize||"Small",movesPerTurn:i.movesPerTurn||3,musicUrl:i.musicUrl||"",speed:i.speed||"fast",players:i.players||e})},setSpeed(i){window.__landGameSpeed=i},getState(){const i=ke?ke.geometry.userData.connectivity:null;return{gameId:lt.gameId,status:lt.status,isGameOver:k?k.isGameOver:!1,turn:lt.turnNumber,currentPlayerIndex:k?k.currentPlayerIndex:-1,scores:k?[...k.scores]:[],players:k?k.players.map(e=>({id:e.id,name:e.name,type:e.type,difficulty:e.difficulty})):[],totalFaces:i?i.faces.length:0,totalVertices:i?i.vertices.length:0,claimedFaces:xt.size,claimedVertices:Qe.size,eventCount:lt.getHistory().length,summary:lt.summary}},flushLogs(){return lt.flush()},openTournament(){_u.open()},getStrategies(){return Ps().map(i=>({id:i.id,name:i.name,kind:i.kind}))}};(function(){const e=new URLSearchParams(window.location.search);if(e.get("autoplay")!=="1")return;const t=(a,c)=>{const[u,f]=String(a||"ai:medium").split(":"),h=u==="human"?"human":"ai",l=f||"medium",p=h==="ai"?ei(l):null;return{name:h==="ai"?p&&p.kind==="model"?p.name:`P${c+1} (${pi(l)})`:`Player ${c+1}`,type:h,difficulty:l,color:Zt[c%Zt.length]}},n=[];for(let a=1;a<=4;a++){const c=e.get(`p${a}`);c&&n.push(t(c,a-1))}n.length<2&&n.push(t("ai:hard",0),t("ai:medium",1));const s=e.get("map")||"Small",r=parseInt(e.get("moves")||"3",10)||3,o=e.get("speed")||"fast";setTimeout(()=>{window.__landGame.startMatch({mapSize:s,movesPerTurn:r,players:n,speed:o})},50)})();window.addEventListener("resize",()=>{St.aspect=window.innerWidth/window.innerHeight,St.updateProjectionMatrix(),Tn.setSize(window.innerWidth,window.innerHeight)});let Hs=!0,Ei;function za(){Hs=!1,ks=!1,mi=null,Ei&&clearTimeout(Ei)}function yu(){Ei=setTimeout(()=>{Hs=!0},5e3)}window.addEventListener("mousedown",za);window.addEventListener("mouseup",yu);window.addEventListener("touchstart",za);window.addEventListener("touchend",yu);let Ls;function _x(){const e=new Pt,t=new Float32Array(2e3*3),n=new Float32Array(2e3),s=new Float32Array(2e3);for(let o=0;o<2e3;o++){const a=400+Math.random()*400,c=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);t[o*3]=a*Math.sin(u)*Math.cos(c),t[o*3+1]=a*Math.sin(u)*Math.sin(c),t[o*3+2]=a*Math.cos(u),n[o]=Math.random()*2+.5,s[o]=Math.random()*100}e.setAttribute("position",new Xt(t,3)),e.setAttribute("size",new Xt(n,1)),e.setAttribute("shift",new Xt(s,1));const r=new Zn({uniforms:{uTime:{value:0},uColor:{value:new Ue(16777215)}},vertexShader:`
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
        `,transparent:!0,depthWrite:!1,blending:Sr});Ls=new K0(e,r),Pi.add(Ls)}_x();const st=new hi;Pi.add(st);const zt=new F_(st),ns=new N_({gameLogger:lt,getContext:()=>({players:k?k.players:[],connectivity:ke&&ke.geometry?ke.geometry.userData.connectivity:null})}),Ke=new D_({onVertexClick:i=>qr(i),onTileClick:i=>jr(i),getState:()=>{var i,e;return{connectivity:ke&&ke.geometry?ke.geometry.userData.connectivity:null,vertexOwners:Qe,faceOwners:xt,mysteryBoxData:Yn,players:k?k.players:[],aiMoveTrail:zt.getEntries(),isNukeTargeting:!!(k&&!k.isGameOver&&k.pendingNukePlayerId!==null&&((i=k.players[k.currentPlayerIndex])==null?void 0:i.type)==="human"),canInteract:!!(k&&!k.isGameOver&&!k.isInputLocked&&((e=k.players[k.currentPlayerIndex])==null?void 0:e.type)==="human")}}});function Mu(){if(requestAnimationFrame(Mu),Ls&&Ls.material.uniforms&&(Ls.material.uniforms.uTime.value=performance.now()/1e3),ks&&mi){const i=St.position.length();St.position.lerp(mi,.1),St.position.normalize().multiplyScalar(i),St.lookAt(0,0,0),St.position.distanceTo(mi)<.1&&(ks=!1,mi=null),Mn.update()}else Mn.update(),Hs&&(st.rotation.y+=.001);Tn.render(Pi,St)}Mu();function ln(){ns&&ns.render()}
