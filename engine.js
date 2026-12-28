var jf=0,ah=1,$f=2;var Js=1,td=2,Xr=3,bn=0,je=1,ne=2,Xs=0,Zr=1,ch=2,lh=3,Ah=4,jr=5;var Zs=100,ed=101,nd=102,id=103,rl=104,sd=200,pa=201,rd=202,od=203,ga=204,ma=205,ad=206,cd=207,ld=208,Ad=209,hd=210,ud=211,fd=212,dd=213,pd=214,Mc=0,Sc=1,wc=2,Fr=3,bc=4,Tc=5,Rc=6,Dc=7,Ia=0,gd=1,md=2,mi=0,hh=1,uh=2,fh=3,dh=4,ph=5,gh=6,mh=7;var Ih=300,Ii=301,fs=302,Ca=303,xa=304,Oe=1e3,ei=1001,Qc=1002,Se=1003,$r=1004;var Ch=1005;var ce=1006,Id=1007;var Fe=1008;var Zt=1009,xh=1010,_h=1011,ki=1012,ol=1013,ri=1014,We=1015,$e=1016,al=1017,cl=1018,js=1020,to=35902,eo=35899,Eh=1021,$s=1022,tn=1023,ui=1026,Ci=1027,ze=1028,ll=1029,an=1030,Al=1031;var hl=1033,ds=33776,zi=33777,_a=33778,Hi=33779,no=35840,ul=35841,ps=35842,tr=35843,io=36196,er=37492,nr=37496,so=37488,ro=37489,ir=37490,oo=37491,Vi=37808,fl=37809,dl=37810,pl=37811,gs=37812,gl=37813,ml=37814,Il=37815,Cl=37816,xl=37817,_l=37818,El=37819,yl=37820,vl=37821,ms=36492,Bl=36494,ao=36495,co=36283,lo=36284,sr=36285,Ao=36286;var qo=2300,Fc=2301,vc=2302,ZA=2303,jA=2400,$A=2401,th=2402;var Cd=3200,yh=3201;var ho=0,xd=1,Vn="",pe="srgb",Gs="srgb-linear",Lr="linear",Ee="srgb";var Bc=7680;var _d=519,Ed=512,yd=513,vd=514,vh=515,Bd=516,Md=517,Bh=518,Mh=519,Sh=35044,qe=35048;var wh="300 es",On=2e3,Nr=2001;function sC(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var rC={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rC.Float16Array=Float16Array);function oC(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){let i=Ur("canvas");return i.style.display="block",i}var ff={},Pr=null;function Jo(...i){let t="THREE."+i.shift();Pr?Pr("log",t,...i):console.log(t,...i)}function wd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=wd(i);let t="THREE."+i.shift();if(Pr)Pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=wd(i);let t="THREE."+i.shift();if(Pr)Pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in ff||(ff[t]=!0,Jt(...i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Td={[Mc]:Mc,[wc]:Rc,[bc]:bc,[Fr]:Tc,[Sc]:Sc,[Rc]:wc,[Dc]:Dc,[Tc]:Fr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,Vo=Math.PI/180,Or=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function bh(i,t){return(i%t+t)%t}function aC(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cC(i,t,e){return i!==t?(e-i)/(t-i):0}function Ko(i,t,e){return(1-e)*i+e*t}function lC(i,t,e,n){return Ko(i,t,1-Math.exp(-e*n))}function AC(i,t=1){return t-Math.abs(bh(i,t*2)-t)}function hC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fC(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dC(i,t){return i+Math.random()*(t-i)}function pC(i){return i*(.5-Math.random())}function gC(i){i!==void 0&&(df=i);let t=df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mC(i){return i*Vo}function IC(i){return i*Or}function CC(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xC(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _C(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),A=r((t+n)/2),c=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*h,l*u,a*A);break;case"YZY":i.set(l*u,a*c,l*h,a*A);break;case"ZXZ":i.set(l*h,l*u,a*c,a*A);break;case"XZX":i.set(a*c,l*p,l*f,a*A);break;case"YXY":i.set(l*f,a*c,l*p,a*A);break;case"ZYZ":i.set(l*p,l*f,a*c,a*A);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var en={DEG2RAD:Vo,RAD2DEG:Or,generateUUID:Is,clamp:he,euclideanModulo:bh,mapLinear:aC,inverseLerp:cC,lerp:Ko,damp:lC,pingpong:AC,smoothstep:hC,smootherstep:uC,randInt:fC,randFloat:dC,randFloatSpread:pC,seededRandom:gC,degToRad:mC,radToDeg:IC,isPowerOfTwo:CC,ceilPowerOfTwo:xC,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:_C,normalize:Rh,denormalize:Th},Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],A=n[s+1],c=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==u||A!==f||c!==p){let d=l*u+A*f+c*p+h*m;d<0&&(u=-u,f=-f,p=-p,m=-m,d=-d);let g=1-a;if(d<.9995){let I=Math.acos(d),_=Math.sin(I);g=Math.sin(g*I)/_,a=Math.sin(a*I)/_,l=l*g+u*a,A=A*g+f*a,c=c*g+p*a,h=h*g+m*a}else{l=l*g+u*a,A=A*g+f*a,c=c*g+p*a,h=h*g+m*a;let I=1/Math.sqrt(l*l+A*A+c*c+h*h);l*=I,A*=I,c*=I,h*=I}}t[e]=l,t[e+1]=A,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],A=n[s+2],c=n[s+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*h+l*f-A*u,t[e+1]=l*p+c*u+A*h-a*f,t[e+2]=A*p+c*f+a*u-l*h,t[e+3]=c*p-a*h-l*u-A*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,A=a(n/2),c=a(s/2),h=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*c*h+A*f*p,this._y=A*f*h-u*c*p,this._z=A*c*p+u*f*h,this._w=A*c*h-u*f*p;break;case"YXZ":this._x=u*c*h+A*f*p,this._y=A*f*h-u*c*p,this._z=A*c*p-u*f*h,this._w=A*c*h+u*f*p;break;case"ZXY":this._x=u*c*h-A*f*p,this._y=A*f*h+u*c*p,this._z=A*c*p+u*f*h,this._w=A*c*h-u*f*p;break;case"ZYX":this._x=u*c*h-A*f*p,this._y=A*f*h+u*c*p,this._z=A*c*p-u*f*h,this._w=A*c*h+u*f*p;break;case"YZX":this._x=u*c*h+A*f*p,this._y=A*f*h+u*c*p,this._z=A*c*p-u*f*h,this._w=A*c*h-u*f*p;break;case"XZY":this._x=u*c*h-A*f*p,this._y=A*f*h-u*c*p,this._z=A*c*p+u*f*h,this._w=A*c*h+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],A=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-A)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+A)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-A)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+A)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,A=e._z,c=e._w;return this._x=n*c+o*a+s*A-r*l,this._y=s*c+o*l+r*a-n*A,this._z=r*c+o*A+n*l-s*a,this._w=o*c-n*a-s*l-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let A=Math.acos(a),c=Math.sin(A);l=Math.sin(l*A)/c,e=Math.sin(e*A)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,A=2*(o*s-a*n),c=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*A+o*h-a*c,this.y=n+l*c+a*A-r*h,this.z=s+l*h+r*c-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return MA.copy(this).projectOnVector(t),this.sub(MA)}reflect(t){return this.sub(MA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},MA=new F,pf=new ye,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A)}set(t,e,n,s,r,o,a,l,A){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],A=n[1],c=n[4],h=n[7],u=n[2],f=n[5],p=n[8],m=s[0],d=s[3],g=s[6],I=s[1],_=s[4],x=s[7],y=s[2],E=s[5],C=s[8];return r[0]=o*m+a*I+l*y,r[3]=o*d+a*_+l*E,r[6]=o*g+a*x+l*C,r[1]=A*m+c*I+h*y,r[4]=A*d+c*_+h*E,r[7]=A*g+c*x+h*C,r[2]=u*m+f*I+p*y,r[5]=u*d+f*_+p*E,r[8]=u*g+f*x+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8];return e*o*c-e*a*A-n*r*c+n*a*l+s*r*A-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=c*o-a*A,u=a*l-c*r,f=A*r-o*l,p=e*h+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*A-c*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(n*l-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),A=Math.sin(r);return this.set(n*l,n*A,-n*(l*o+A*a)+o+t,-s*A,s*l,-s*(-A*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(SA.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(SA.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(SA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},SA=new te,gf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EC(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:gf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:gf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var de=EC();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Ur("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yC=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yC++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wA(s[o].image)):r.push(wA(s[o]))}else r=wA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var vC=0,bA=new F,Ke=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=ce,o=Fe,a=tn,l=Zt,A=i.DEFAULT_ANISOTROPY,c=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=Is(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bA).x}get height(){return this.source.getSize(bA).y}get depth(){return this.source.getSize(bA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oe:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oe:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Ih;Ke.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,A=l[0],c=l[4],h=l[8],u=l[1],f=l[5],p=l[9],m=l[2],d=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-d)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+d)<.1&&Math.abs(A+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(A+1)/2,x=(f+1)/2,y=(g+1)/2,E=(c+u)/4,C=(h+m)/4,v=(p+d)/4;return _>x&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=C/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=v/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=C/r,s=v/r),this.set(n,s,r,e),this}let I=Math.sqrt((d-p)*(d-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(I)<.001&&(I=1),this.x=(d-p)/I,this.y=(h-m)/I,this.z=(u-c)/I,this.w=Math.acos((A+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,A,c,h,u,f,p,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,A,c,h,u,f,p,m,d)}set(t,e,n,s,r,o,a,l,A,c,h,u,f,p,m,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=A,g[6]=c,g[10]=h,g[14]=u,g[3]=f,g[7]=p,g[11]=m,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),A=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=-l*h,e[8]=A,e[1]=f+p*A,e[5]=u-m*A,e[9]=-a*l,e[2]=m-u*A,e[6]=p+f*A,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,f=l*h,p=A*c,m=A*h;e[0]=u+m*a,e[4]=p*a-f,e[8]=o*A,e[1]=o*h,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=m+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,f=l*h,p=A*c,m=A*h;e[0]=u-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=m-u*a,e[2]=-o*A,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,f=o*h,p=a*c,m=a*h;e[0]=l*c,e[4]=p*A-f,e[8]=u*A+m,e[1]=l*h,e[5]=m*A+u,e[9]=f*A-p,e[2]=-A,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*A,p=a*l,m=a*A;e[0]=l*c,e[4]=m-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*c,e[9]=-a*c,e[2]=-A*c,e[6]=f*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*l,f=o*A,p=a*l,m=a*A;e[0]=l*c,e[4]=-h,e[8]=A*c,e[1]=u*h+m,e[5]=o*c,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*c,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(BC,t,MC)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),is.crossVectors(n,Qn),is.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),is.crossVectors(n,Qn)),is.normalize(),Xa.crossVectors(Qn,is),s[0]=is.x,s[4]=Xa.x,s[8]=Qn.x,s[1]=is.y,s[5]=Xa.y,s[9]=Qn.y,s[2]=is.z,s[6]=Xa.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],A=n[12],c=n[1],h=n[5],u=n[9],f=n[13],p=n[2],m=n[6],d=n[10],g=n[14],I=n[3],_=n[7],x=n[11],y=n[15],E=s[0],C=s[4],v=s[8],M=s[12],B=s[1],b=s[5],S=s[9],T=s[13],Q=s[2],N=s[6],U=s[10],L=s[14],z=s[3],G=s[7],k=s[11],Z=s[15];return r[0]=o*E+a*B+l*Q+A*z,r[4]=o*C+a*b+l*N+A*G,r[8]=o*v+a*S+l*U+A*k,r[12]=o*M+a*T+l*L+A*Z,r[1]=c*E+h*B+u*Q+f*z,r[5]=c*C+h*b+u*N+f*G,r[9]=c*v+h*S+u*U+f*k,r[13]=c*M+h*T+u*L+f*Z,r[2]=p*E+m*B+d*Q+g*z,r[6]=p*C+m*b+d*N+g*G,r[10]=p*v+m*S+d*U+g*k,r[14]=p*M+m*T+d*L+g*Z,r[3]=I*E+_*B+x*Q+y*z,r[7]=I*C+_*b+x*N+y*G,r[11]=I*v+_*S+x*U+y*k,r[15]=I*M+_*T+x*L+y*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],A=t[13],c=t[2],h=t[6],u=t[10],f=t[14],p=t[3],m=t[7],d=t[11],g=t[15],I=l*f-A*u,_=a*f-A*h,x=a*u-l*h,y=o*f-A*c,E=o*u-l*c,C=o*h-a*c;return e*(m*I-d*_+g*x)-n*(p*I-d*y+g*E)+s*(p*_-m*y+g*C)-r*(p*x-m*E+d*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],A=t[6],c=t[10];return e*(o*c-a*A)-n*(r*c-a*l)+s*(r*A-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],A=t[7],c=t[8],h=t[9],u=t[10],f=t[11],p=t[12],m=t[13],d=t[14],g=t[15],I=e*a-n*o,_=e*l-s*o,x=e*A-r*o,y=n*l-s*a,E=n*A-r*a,C=s*A-r*l,v=c*m-h*p,M=c*d-u*p,B=c*g-f*p,b=h*d-u*m,S=h*g-f*m,T=u*g-f*d,Q=I*T-_*S+x*b+y*B-E*M+C*v;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Q;return t[0]=(a*T-l*S+A*b)*N,t[1]=(s*S-n*T-r*b)*N,t[2]=(m*C-d*E+g*y)*N,t[3]=(u*E-h*C-f*y)*N,t[4]=(l*B-o*T-A*M)*N,t[5]=(e*T-s*B+r*M)*N,t[6]=(d*x-p*C-g*_)*N,t[7]=(c*C-u*x+f*_)*N,t[8]=(o*S-a*B+A*v)*N,t[9]=(n*B-e*S-r*v)*N,t[10]=(p*E-m*x+g*I)*N,t[11]=(h*x-c*E-f*I)*N,t[12]=(a*M-o*b-l*v)*N,t[13]=(e*b-n*M+s*v)*N,t[14]=(m*_-p*y-d*I)*N,t[15]=(c*y-h*_+u*I)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,A=r*o,c=r*a;return this.set(A*o+n,A*a-s*l,A*l+s*a,0,A*a+s*l,c*a+n,c*l-s*o,0,A*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,A=r+r,c=o+o,h=a+a,u=r*A,f=r*c,p=r*h,m=o*c,d=o*h,g=a*h,I=l*A,_=l*c,x=l*h,y=n.x,E=n.y,C=n.z;return s[0]=(1-(m+g))*y,s[1]=(f+x)*y,s[2]=(p-_)*y,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+g))*E,s[6]=(d+I)*E,s[7]=0,s[8]=(p+_)*C,s[9]=(d-I)*C,s[10]=(1-(u+m))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let A=1/o,c=1/a,h=1/l;return Xn.elements[0]*=A,Xn.elements[1]*=A,Xn.elements[2]*=A,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=On,l=!1){let A=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Nr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=h,A[9]=f,A[13]=0,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,l=!1){let A=this.elements,c=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===On)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Nr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=0,A[12]=u,A[1]=0,A[5]=h,A[9]=0,A[13]=f,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new F,Xn=new ee,BC=new F(0,0,0),MC=new F(1,1,1),is=new F,Xa=new F,Qn=new F,If=new ee,Cf=new ye,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],A=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,A),this._z=0);break;case"YXZ":this._x=Math.asin(-he(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},SC=0,xf=new F,Cr=new ye,bi=new ee,Za=new F,Po=new F,wC=new F,bC=new ye,_f=new F(1,0,0),Ef=new F(0,1,0),yf=new F(0,0,1),vf={type:"added"},TC={type:"removed"},xr={type:"childadded",child:null},TA={type:"childremoved",child:null},RA=!0,DA=!0,hn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SC++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new ye,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new te}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=RA,this.matrixWorldAutoUpdate=DA,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Po,Za,this.up):bi.lookAt(Za,Po,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(bi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),xr.child=t,this.dispatchEvent(xr),xr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(TC),TA.child=t,this.dispatchEvent(TA),TA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,wC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,bC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let A=0,c=l.length;A<c;A++){let h=l[A];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,A=this.material.length;l<A;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),A=o(t.textures),c=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let A in a){let c=a[A];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA=t}};hn.DEFAULT_UP=new F(0,1,0);var kn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},RC={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let d=e.getJointPose(m,n),g=this._getHandJoint(A,m);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let c=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,p=.005;A.inputState.pinching&&u>f+p?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&u<=f-p&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RC)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function QA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=bh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=QA(o,r,t+1/3),this.g=QA(o,r,t),this.b=QA(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return de.workingToColorSpace(mn.copy(this),t),Math.round(he(mn.r*255,0,255))*65536+Math.round(he(mn.g*255,0,255))*256+Math.round(he(mn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,A,c=(a+o)/2;if(a===o)l=0,A=0;else{let h=o-a;switch(A=c<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=A,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=pe){de.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(Ls),Zn.s===0&&(Zn.h=Ls.h),Ls.s===0&&(Ls.h=Zn.h);let n=Ko(Zn.h,Ls.h,e),s=Ko(Zn.s,Ls.s,e),r=Ko(Zn.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new _t;_t.NAMES=Rd;var Zo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ni=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new F,Ti=new F,FA=new F,Ri=new F,_r=new F,Er=new F,Bf=new F,LA=new F,NA=new F,UA=new F,PA=new Te,OA=new Te,GA=new Te,jo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ti.subVectors(n,e),FA.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ti),l=jn.dot(FA),A=Ti.dot(Ti),c=Ti.dot(FA),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(A*l-a*c)*u,p=(o*c-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return PA.setScalar(0),OA.setScalar(0),GA.setScalar(0),PA.fromBufferAttribute(t,e),OA.fromBufferAttribute(t,n),GA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(PA,r.x),o.addScaledVector(OA,r.y),o.addScaledVector(GA,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),Er.subVectors(r,n),LA.subVectors(t,n);let l=_r.dot(LA),A=Er.dot(LA);if(l<=0&&A<=0)return e.copy(n);NA.subVectors(t,s);let c=_r.dot(NA),h=Er.dot(NA);if(c>=0&&h<=c)return e.copy(s);let u=l*h-c*A;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(_r,o);UA.subVectors(t,r);let f=_r.dot(UA),p=Er.dot(UA);if(p>=0&&f<=p)return e.copy(r);let m=f*A-l*p;if(m<=0&&A>=0&&p<=0)return a=A/(A-p),e.copy(n).addScaledVector(Er,a);let d=c*p-f*h;if(d<=0&&h-c>=0&&f-p>=0)return Bf.subVectors(r,s),a=(h-c)/(h-c+(f-p)),e.copy(s).addScaledVector(Bf,a);let g=1/(d+m+u);return o=m*g,a=u*g,e.copy(n).addScaledVector(_r,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Oo),$a.subVectors(this.max,Oo),yr.subVectors(t.a,Oo),vr.subVectors(t.b,Oo),Br.subVectors(t.c,Oo),!kA(DC,yr,vr,Br,$a)))return!1;ss.subVectors(vr,yr),rs.subVectors(Br,vr),Ns.subVectors(yr,Br);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ns.z,Ns.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ns.z,0,-Ns.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ns.y,Ns.x,0];return kA(e,yr,vr,Br,$a)?(tc.crossVectors(ss,rs),e=[tc.x,tc.y,tc.z],kA(e,yr,vr,Br,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,ja=new di,yr=new F,vr=new F,Br=new F,ss=new F,rs=new F,Ns=new F,Oo=new F,$a=new F,tc=new F,Us=new F,DC=[1,0,0,0,1,0,0,0,1];function kA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),A=e.dot(Us),c=n.dot(Us);if(Math.max(-Math.max(l,A,c),Math.min(l,A,c))>a)return!1}return!0}var Je=new F,ec=new Bt,QC=0,Ht=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=We,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.array)}};var as=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pt=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},FC=new di,Go=new F,zA=new F,ni=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):FC.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(zA)),this.expandByPoint(Go.copy(t.center).sub(zA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},LC=0,Pn=new ee,HA=new hn,Mr=new F,Fn=new di,ko=new di,Ai=new F,nc=new F,ic=new F,Qt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LC++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sC(t)?Hr:as)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return HA.lookAt(t),HA.updateMatrix(),this.applyMatrix4(HA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Fn.min),ic.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(nc.addVectors(Fn.min,ko.min),ic.addVectors(Fn.max,ko.max),Fn.expandByPoint(nc),Fn.expandByPoint(ic)):(Fn.expandByPoint(ko.min),Fn.expandByPoint(ko.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let A=0,c=a.count;A<c;A++)Ai.fromBufferAttribute(a,A),l&&(Mr.fromBufferAttribute(t,A),Ai.add(Mr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],A=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new F,l[M]=new F;let c=new F,h=new F,u=new F,f=new Bt,p=new Bt,m=new Bt,d=new F,g=new F;function I(M,B,b){A[M]=A[B]=A[b]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let S=1/(p.x*m.y-m.x*p.y);isFinite(S)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(S),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(S),a[M].add(d),a[B].add(d),a[b].add(d),l[M].add(g),l[B].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,B=_.length;M<B;++M){let b=_[M],S=b.start,T=b.count;for(let Q=S,N=Math.min(t.count,S+T);Q<N;Q+=3)I(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new F,y=new F,E=new F,C=new F;function v(M){E.fromBufferAttribute(s,M),C.copy(E);let B=a[M];x.copy(B),x.sub(E.multiplyScalar(E.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(C.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(C,x).normalize()),y.crossVectors(C,B);let S=y.dot(l[M])<0?-1:1;o.setXYZW(M,x.x,x.y,x.z,S)}for(let M=0,B=n.count;M<B;++M)A[M]&&v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,A=new F,c=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),m=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,d),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),A.fromBufferAttribute(n,d),a.add(c),l.add(c),A.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(d,A.x,A.y,A.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),h.subVectors(s,r),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(a,l){let A=a.array,c=a.itemSize,h=a.normalized,u=new A.constructor(l.length*c),f=0,p=0;for(let m=0,d=l.length;m<d;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*c;for(let g=0;g<c;g++)u[p++]=A[f++]}return new Ht(u,c,h)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],A=t(l,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let l=[],A=r[a];for(let c=0,h=A.length;c<h;c++){let u=A[c],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let A in l)l[A]!==void 0&&(t[A]=l[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let A=n[l];t.data.attributes[l]=A.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let A=this.morphAttributes[l],c=[];for(let h=0,u=A.length;h<u;h++){let f=A[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let c=s[A];this.setAttribute(A,c.clone(e))}let r=t.morphAttributes;for(let A in r){let c=[],h=r[A];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,c=o.length;A<c;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new F,Ln=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.data.array)}},VA=new F,NC=new F,UC=new te,ti=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=VA.subVectors(n,e).cross(NC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(VA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||UC.getNormalMatrix(t),s=this.coplanarPoint(VA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},PC=0,ii=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PC++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Zr,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=ma,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new F,KA=new F,sc=new F,rc=new F,Vr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){KA.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),rc.copy(this.origin).sub(KA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sc),a=rc.dot(this.direction),l=-rc.dot(sc),A=rc.lengthSq(),c=Math.abs(1-o*o),h,u,f,p;if(c>0)if(h=o*l-a,u=o*a-l,p=r*c,h>=0)if(u>=-p)if(u<=p){let m=1/c;h*=m,u*=m,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+A}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+A):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+A):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+A);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(KA).addScaledVector(sc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,A=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return A>=0?(n=(t.min.x-u.x)*A,s=(t.max.x-u.x)*A):(n=(t.max.x-u.x)*A,s=(t.min.x-u.x)*A),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,A=a.y,c=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,d=e.z-o.z,g=n.x-o.x,I=n.y-o.y,_=n.z-o.z,x=Math.abs(l),y=Math.abs(A),E=Math.abs(c),C,v,M,B,b,S,T,Q,N,U,L,z;if(x>=y&&x>=E?(M=l,S=h,N=p,z=g,l>=0?(C=A,v=c,B=u,b=f,T=m,Q=d,U=I,L=_):(C=c,v=A,B=f,b=u,T=d,Q=m,U=_,L=I)):y>=E?(M=A,S=u,N=m,z=I,A>=0?(C=c,v=l,B=f,b=h,T=d,Q=p,U=_,L=g):(C=l,v=c,B=h,b=f,T=p,Q=d,U=g,L=_)):(M=c,S=f,N=d,z=_,c>=0?(C=l,v=A,B=h,b=u,T=p,Q=m,U=g,L=I):(C=A,v=l,B=u,b=h,T=m,Q=p,U=I,L=g)),M===0)return null;let G=C/M,k=v/M,Z=1/M,j=B-G*S,it=b-k*S,V=T-G*N,P=Q-k*N,H=U-G*z,$=L-k*z,q=H*P-$*V,st=j*$-it*H,mt=V*it-P*j;if(s){if(q<0||st<0||mt<0)return null}else if((q<0||st<0||mt<0)&&(q>0||st>0||mt>0))return null;let lt=q+st+mt;if(lt===0)return null;let Ct=Z*(q*S+st*N+mt*z);return(lt>0?Ct<0:Ct>0)?null:this.at(Ct/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sf=new ee,Ps=new Vr,oc=new ni,wf=new F,ac=new F,cc=new F,lc=new F,bf=new F,Tf=new F,Rf=new F,Ac=new Bt,hc=new Bt,uc=new Bt,YA=new Te,fc=new Te,Df=new F,dc=new F,Wt=class extends hn{constructor(t=new Qt,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){fc.setScalar(0);for(let A=0,c=o.length;A<c;A++){let h=l[A];h!==0&&(YA.fromBufferAttribute(o[A],e),a?fc.addScaledVector(YA,h):fc.addScaledVector(YA.sub(n),h))}n.add(fc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(oc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(oc,wf)===null||Ps.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,A=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let d=u[p],g=o[d.materialIndex],I=Math.max(d.start,f.start),_=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let x=I,y=_;x<y;x+=3){let E=a.getX(x),C=a.getX(x+1),v=a.getX(x+2);s=pc(this,g,t,n,A,c,h,E,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let d=p,g=m;d<g;d+=3){let I=a.getX(d),_=a.getX(d+1),x=a.getX(d+2);s=pc(this,o,t,n,A,c,h,I,_,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let d=u[p],g=o[d.materialIndex],I=Math.max(d.start,f.start),_=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let x=I,y=_;x<y;x+=3){let E=x,C=x+1,v=x+2;s=pc(this,g,t,n,A,c,h,E,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let d=p,g=m;d<g;d+=3){let I=d,_=d+1,x=d+2;s=pc(this,o,t,n,A,c,h,I,_,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function OC(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bn,a),l===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(dc);return A<e.near||A>e.far?null:{distance:A,point:dc.clone(),object:i}}function pc(i,t,e,n,s,r,o,a,l,A){i.getVertexAttribute("position",a,ac),i.getVertexAttribute("position",l,cc),i.getVertexAttribute("position",A,lc);let c=OC(i,t,e,n,ac,cc,lc,Df);if(c){let h=new F;jo.getBarycoord(Df,ac,cc,lc,h),s&&(i.getVertexAttribute("uv",a,Ac),i.getVertexAttribute("uv",l,hc),i.getVertexAttribute("uv",A,uc),c.uv=new Bt().addScaledVector(Ac,h.x).addScaledVector(hc,h.y).addScaledVector(uc,h.z)),r&&(i.getVertexAttribute("uv1",a,Ac),i.getVertexAttribute("uv1",l,hc),i.getVertexAttribute("uv1",A,uc),c.uv1=new Bt().addScaledVector(Ac,h.x).addScaledVector(hc,h.y).addScaledVector(uc,h.z)),o&&(i.getVertexAttribute("normal",a,bf),i.getVertexAttribute("normal",l,Tf),i.getVertexAttribute("normal",A,Rf),c.normal=new F().addScaledVector(bf,h.x).addScaledVector(Tf,h.y).addScaledVector(Rf,h.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:A,normal:new F,materialIndex:0};jo.getNormal(ac,cc,lc,u.normal),c.face=u,c.barycoord=h}return c}var Re=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,A=Se,c=Se,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new ee,Qf=new ee,gc=[],Ff=new di,GC=new ee,zo=new Wt,Ho=new ni,Ui=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,GC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Ff.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Ho.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),t.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Qf.multiplyMatrices(n,Sr),zo.matrixWorld=Qf,zo.raycast(t,gc);for(let o=0,a=gc.length;o<a;o++){let l=gc[o];l.instanceId=r,l.object=this,e.push(l)}gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Re(new Float32Array(s*this.count),s,this.count,ze,We));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new ni,kC=new Bt(.5,.5),mc=new F,pi=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],A=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],m=r[9],d=r[10],g=r[11],I=r[12],_=r[13],x=r[14],y=r[15];if(s[0].setComponents(A-o,f-c,g-p,y-I).normalize(),s[1].setComponents(A+o,f+c,g+p,y+I).normalize(),s[2].setComponents(A+a,f+h,g+m,y+_).normalize(),s[3].setComponents(A-a,f-h,g-m,y-_).normalize(),n)s[4].setComponents(l,u,d,x).normalize(),s[5].setComponents(A-l,f-u,g-d,y-x).normalize();else if(s[4].setComponents(A-l,f-u,g-d,y-x).normalize(),e===On)s[5].setComponents(A+l,f+u,g+d,y+x).normalize();else if(e===Nr)s[5].setComponents(l,u,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=kC.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new ee,Uc=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pi),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nf=new ee,eh=new Vr,Ic=new ni,Cc=new F,$o=class extends hn{constructor(t=new Qt,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;Nf.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Nf);let a=r/s.getMaxScaleOnAxis(),l=a*a,A=n.index,h=n.attributes.position;if(A!==null){let u=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let p=u,m=f;p<m;p++){let d=A.getX(p);Cc.fromBufferAttribute(h,d),Uf(Cc,d,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,m=f;p<m;p++)Cc.fromBufferAttribute(h,p),Uf(Cc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(i,t,e,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<e){let l=new F;eh.closestPointToPoint(i,l),l.applyMatrix4(n);let A=s.ray.origin.distanceTo(l);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends Ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Se,this.minFilter=Se,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this}},cs=class extends Ke{constructor(t=[],e,n,s,r,o,a,l,A,c,h,u){super(null,o,a,l,A,c,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ea=class extends cs{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ei,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Yr=class extends cs{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},na=class extends Ke{constructor(t=[],e=Ii,n,s,r,o,a,l,A,c){super(t,e,n,s,r,o,a,l,A,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends Ke{constructor(t,e,n,s,r,o,a,l,A){super(t,e,n,s,r,o,a,l,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Ke{constructor(t,e,n=ri,s,r,o,a=Se,l=Se,A,c=ui,h=1){if(c!==ui&&c!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,l,c,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends Pi{constructor(t,e=ri,n=Ii,s,r,o=Se,a=Se,l,A=ui){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,A),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Qt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],A=[],c=[],h=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2));function p(m,d,g,I,_,x,y,E,C,v,M){let B=x/C,b=y/v,S=x/2,T=y/2,Q=E/2,N=C+1,U=v+1,L=0,z=0,G=new F;for(let k=0;k<U;k++){let Z=k*b-T;for(let j=0;j<N;j++){let it=j*B-S;G[m]=it*I,G[d]=Z*_,G[g]=Q,A.push(G.x,G.y,G.z),G[m]=0,G[d]=0,G[g]=E>0?1:-1,c.push(G.x,G.y,G.z),h.push(j/C),h.push(1-k/v),L+=1}}for(let k=0;k<v;k++)for(let Z=0;Z<C;Z++){let j=u+Z+N*k,it=u+Z+N*(k+1),V=u+(Z+1)+N*(k+1),P=u+(Z+1)+N*k;l.push(j,it,P),l.push(it,V,P),z+=6}a.addGroup(f,z,M),f+=z,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ra=class i extends Qt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],A=new F,c=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=n+h/e*s;A.x=t*Math.cos(f),A.y=t*Math.sin(f),o.push(A.x,A.y,A.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class i extends Qt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let A=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],u=[],f=[],p=0,m=[],d=n/2,g=0;I(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function I(){let x=new F,y=new F,E=0,C=(e-t)/n;for(let v=0;v<=r;v++){let M=[],B=v/r,b=B*(e-t)+t;for(let S=0;S<=s;S++){let T=S/s,Q=T*l+a,N=Math.sin(Q),U=Math.cos(Q);y.x=b*N,y.y=-B*n+d,y.z=b*U,h.push(y.x,y.y,y.z),x.set(N,C,U).normalize(),u.push(x.x,x.y,x.z),f.push(T,1-B),M.push(p++)}m.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let B=m[M][v],b=m[M+1][v],S=m[M+1][v+1],T=m[M][v+1];(t>0||M!==0)&&(c.push(B,b,T),E+=3),(e>0||M!==r-1)&&(c.push(b,S,T),E+=3)}A.addGroup(g,E,0),g+=E}function _(x){let y=p,E=new Bt,C=new F,v=0,M=x===!0?t:e,B=x===!0?1:-1;for(let S=1;S<=s;S++)h.push(0,d*B,0),u.push(0,B,0),f.push(.5,.5),p++;let b=p;for(let S=0;S<=s;S++){let Q=S/s*l+a,N=Math.cos(Q),U=Math.sin(Q);C.x=M*U,C.y=d*B,C.z=M*N,h.push(C.x,C.y,C.z),u.push(0,B,0),E.x=N*.5+.5,E.y=U*.5*B+.5,f.push(E.x,E.y),p++}for(let S=0;S<s;S++){let T=y+S,Q=b+S;x===!0?c.push(Q,Q+1,T):c.push(Q+1,Q,T),v+=3}A.addGroup(g,v,x===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,A;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(o-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let A=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=A&&(A=c,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),u<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=A-this.aY;l=u*c-f*h+this.aX,A=u*h+f*c+this.aY}return n.set(l,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends oa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,A){s(o,a,A*(a-r),A*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,A,c,h){let u=(o-r)/A-(a-r)/(A+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+h)+(l-a)/h;u*=c,f*=c,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Pf=new F,Of=new F,WA=new Dh,qA=new Dh,JA=new Dh,Hn=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let A,c;this.closed||a>0?A=s[(a-1)%r]:(Of.subVectors(s[0],s[1]).add(s[0]),A=Of);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(A.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(c),f);m<1e-4&&(m=1),p<1e-4&&(p=m),d<1e-4&&(d=m),WA.initNonuniformCatmullRom(A.x,h.x,u.x,c.x,p,m,d),qA.initNonuniformCatmullRom(A.y,h.y,u.y,c.y,p,m,d),JA.initNonuniformCatmullRom(A.z,h.z,u.z,c.z,p,m,d)}else this.curveType==="catmullrom"&&(WA.initCatmullRom(A.x,h.x,u.x,c.x,this.tension),qA.initCatmullRom(A.y,h.y,u.y,c.y,this.tension),JA.initCatmullRom(A.z,h.z,u.z,c.z,this.tension));return n.set(WA.calc(l),qA.calc(l),JA.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function zC(i,t){let e=1-i;return e*e*t}function HC(i,t){return 2*(1-i)*i*t}function VC(i,t){return i*i*t}function Yo(i,t,e,n){return zC(i,t)+HC(i,e)+VC(i,n)}function KC(i,t){let e=1-i;return e*e*e*t}function YC(i,t){let e=1-i;return 3*e*e*i*t}function WC(i,t){return 3*(1-i)*i*i*t}function qC(i,t){return i*i*i*t}function Wo(i,t,e,n,s){return KC(i,t)+YC(i,e)+WC(i,n)+qC(i,s)}var Oc=class extends zn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(t,s.x,r.x,o.x,a.x),Wo(t,s.y,r.y,o.y,a.y),Wo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends zn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends zn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],A=s[o],c=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gf(a,l.x,A.x,c.x,h.x),Gf(a,l.y,A.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},JC=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Hn,CubicBezierCurve:Oc,CubicBezierCurve3:Gc,EllipseCurve:oa,LineCurve:kc,LineCurve3:zc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:aa,SplineCurve:Vc});var Hs=class i extends Qt{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],A=[],c=1/e,h=new F,u=new Bt,f=new F,p=new F,m=new F,d=0,g=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:d=t[I+1].x-t[I].x,g=t[I+1].y-t[I].y,f.x=g*1,f.y=-d,f.z=g*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:d=t[I+1].x-t[I].x,g=t[I+1].y-t[I].y,f.x=g*1,f.y=-d,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let I=0;I<=e;I++){let _=n+I*c*s,x=Math.sin(_),y=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*x,h.y=t[E].y,h.z=t[E].x*y,o.push(h.x,h.y,h.z),u.x=I/e,u.y=E/(t.length-1),a.push(u.x,u.y);let C=l[3*E+0]*x,v=l[3*E+1],M=l[3*E+0]*y;A.push(C,v,M)}}for(let I=0;I<e;I++)for(let _=0;_<t.length-1;_++){let x=_+I*t.length,y=x,E=x+t.length,C=x+t.length+1,v=x+1;r.push(y,E,v),r.push(C,v,E)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends Qt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),A=a+1,c=l+1,h=t/a,u=e/l,f=[],p=[],m=[],d=[];for(let g=0;g<c;g++){let I=g*u-o;for(let _=0;_<A;_++){let x=_*h-r;p.push(x,-I,0),m.push(0,0,1),d.push(_/a),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let I=0;I<a;I++){let _=I+A*g,x=I+A*(g+1),y=I+1+A*(g+1),E=I+1+A*g;f.push(_,x,E),f.push(x,y,E)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gi=class i extends Qt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],A=[],c=[],h=t,u=(e-t)/s,f=new F,p=new Bt;for(let m=0;m<=s;m++){for(let d=0;d<=n;d++){let g=r+d/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),A.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){let d=m*(n+1);for(let g=0;g<n;g++){let I=g+d,_=I,x=I+n+1,y=I+n+2,E=I+1;a.push(_,x,E),a.push(x,y,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(A,3)),this.setAttribute("uv",new pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cn=class i extends Qt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),A=0,c=[],h=new F,u=new F,f=[],p=[],m=[],d=[];for(let g=0;g<=n;g++){let I=[],_=g/n,x=o+_*a,y=t*Math.cos(x),E=Math.sqrt(t*t-y*y),C=0;g===0&&o===0?C=.5/e:g===n&&l===Math.PI&&(C=-.5/e);for(let v=0;v<=e;v++){let M=v/e,B=s+M*r;h.x=-E*Math.cos(B),h.y=y,h.z=E*Math.sin(B),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),d.push(M+C,1-_),I.push(A++)}c.push(I)}for(let g=0;g<n;g++)for(let I=0;I<e;I++){let _=c[g][I+1],x=c[g][I],y=c[g+1][I],E=c[g+1][I+1];(g!==0||o>0)&&f.push(_,x,E),(g!==n-1||l<Math.PI)&&f.push(x,y,E)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ls=class i extends Qt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],A=[],c=[],h=[],u=new F,f=new F,p=new F;for(let m=0;m<=n;m++){let d=o+m/n*a;for(let g=0;g<=s;g++){let I=g/s*r;f.x=(t+e*Math.cos(d))*Math.cos(I),f.y=(t+e*Math.cos(d))*Math.sin(I),f.z=e*Math.sin(d),A.push(f.x,f.y,f.z),u.x=t*Math.cos(I),u.y=t*Math.sin(I),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),h.push(g/s),h.push(m/n)}}for(let m=1;m<=n;m++)for(let d=1;d<=s;d++){let g=(s+1)*m+d-1,I=(s+1)*(m-1)+d-1,_=(s+1)*(m-1)+d,x=(s+1)*m+d;l.push(g,I,x),l.push(I,_,x)}this.setIndex(l),this.setAttribute("position",new pt(A,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var si=class i extends Qt{constructor(t=new aa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,A=new Bt,c=new F,h=[],u=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function m(){for(let _=0;_<e;_++)d(_);d(r===!1?e:0),I(),g()}function d(_){c=t.getPointAt(_/e,c);let x=o.normals[_],y=o.binormals[_];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,v=Math.sin(C),M=-Math.cos(C);l.x=M*x.x+v*y.x,l.y=M*x.y+v*y.y,l.z=M*x.z+v*y.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let y=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),C=(s+1)*_+x,v=(s+1)*(_-1)+x;p.push(y,E,v),p.push(E,C,v)}}function I(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)A.x=_/e,A.y=x/s,f.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new JC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function XC(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Dd={clone:rr,merge:xn},ZC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZC,this.fragmentShader=jC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=XC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wr=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vs=class extends Wr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ve=class extends ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ia,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Me=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ia,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qr=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jA,endingEnd:jA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $A:r=t,a=2*e-n;break;case th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $A:o=t,l=2*n-e;break;case th:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),m=p*p,d=m*p,g=-u*d+2*u*m-u*p,I=(1+u)*d+(-1.5-2*u)*m+(-.5+u)*p+1,_=(-1-f)*d+(1.5+f)*m+.5*p,x=f*d-f*m;for(let y=0;y!==a;++y)r[y]=g*o[c+y]+I*o[A+y]+_*o[l+y]+x*o[h+y];return r}},qc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=(n-e)/(s-e),h=1-c;for(let u=0;u!==a;++u)r[u]=o[A+u]*h+o[l+u]*c;return r}},Jc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,A=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(s-e),m=1-p;for(let d=0;d!==a;++d)r[d]=o[A+d]*m+o[l+d]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[A+p],d=o[l+p],g=f*u+p*2,I=h[g],_=h[g+1],x=t*u+p*2,y=c[x],E=c[x+1],C=tx(n,e,I,y,s);r[p]=Qd(C,m,_,E,d)}return r}};function Qd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $C(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$C(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xc(t.settings)&&(n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case ZA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return ZA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xc(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xc(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&oC(s))for(let a=0,l=s.length;a!==l;++a){let A=s[a];if(isNaN(A)){Xt("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,A=t[a],c=t[a+1];if(A!==c&&(a!==1||A!==t[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,A=0;A!==n;++A)e[l+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Fc;var hs=class extends Nn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=qo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="color";var jc=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="number";var $c=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),A=t*a;for(let c=A+a;A!==c;A+=4)ye.slerpFlat(r,0,o,A-a,o,A,l);return r}},ca=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Nn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=qo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var Qr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Vf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Vf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return A.push(c,h),this},this.removeHandler=function(c){let h=A.indexOf(c);return h!==-1&&A.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=A.length;h<u;h+=2){let f=A[h],p=A[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new el,Oi=class{constructor(t){this.manager=t!==void 0?t:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},nh=class extends Error{constructor(t,e){super(t),this.response=e}},Ks=class extends Oi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Qr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Fi[t]!==void 0){Fi[t].push({onLoad:e,onProgress:n,onError:s});return}Fi[t]=[],Fi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let c=Fi[t],h=A.body.getReader(),u=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,m=0,d=new ReadableStream({start(g){I();function I(){h.read().then(({done:_,value:x})=>{if(_)g.close();else{m+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let E=0,C=c.length;E<C;E++){let v=c[E];v.onProgress&&v.onProgress(y)}g.enqueue(x),I()}},_=>{g.error(_)})}}});return new Response(d)}else throw new nh(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(l){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return A.json();default:if(a==="")return A.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return A.arrayBuffer().then(p=>f.decode(p))}}}).then(A=>{Qr.add(`file:${t}`,A);let c=Fi[t];delete Fi[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onLoad&&f.onLoad(A)}}).catch(A=>{let c=Fi[t];if(c===void 0)throw this.manager.itemError(t),A;delete Fi[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onError&&f.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var br=new WeakMap,nl=class extends Oi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=br.get(o);h===void 0&&(h=[],br.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Ur("img");function l(){c(),e&&e(this);let h=br.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}br.delete(this),r.manager.itemEnd(t)}function A(h){c(),s&&s(h),Qr.remove(`image:${t}`);let u=br.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(h)}br.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ys=class extends Oi{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},la=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},XA=new ee,Kf=new F,Yf=new F,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){XA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(XA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(XA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new F,Ec=new ye,hi=new F,Gi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,Ec,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_c,Ec,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new F,Wf=new Bt,qf=new Bt,yn=class extends Gi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,qf),e.subVectors(qf,Wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/A,s*=o.width/l,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends Gi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends il{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},qs=class extends zs{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Tr=-90,Rr=1,Jr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Tr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Tr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new yn(Tr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Tr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new yn(Tr,Rr,t,e);l.layers=this.layers,this.add(l);let A=new yn(Tr,Rr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let A of e)this.remove(A);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,A,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",ex=new RegExp("["+Fh+"]","g"),Lh="[^"+Fh+"]",nx="[^"+Fh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Lh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],yc=["__proto__","constructor","prototype"],sh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yc.includes(n)||yc.includes(e.objectIndex)||yc.includes(s)||yc.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=sh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qB=new Float32Array(1);var Jf=new ee,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Vr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(Xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(Xf),n}};function Xf(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}var oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Zf=new Bt,da=class{constructor(t=new Bt(1/0,1/0),e=new Bt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Nh(i,t,e,n){let s=lx(n);switch(e){case Eh:return i*t;case ze:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case an:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case $s:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case ds:case zi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case Hi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case tr:return Math.max(i,16)*Math.max(t,8)/4;case no:case ps:return Math.max(i,8)*Math.max(t,8)/2;case io:case er:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ms:case Bl:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16;case co:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sr:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lx(i){switch(i){case Zt:case xh:return{byteLength:1,components:1};case ki:case _h:case $e:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case ri:case ol:case We:return{byteLength:4,components:1};case to:case eo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function np(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dx(i){let t=new WeakMap;function e(l,A){let c=l.array,h=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(A,f),i.bufferData(A,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,A,c){let h=A.array,u=A.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let m=u[f],d=u[p];d.start<=m.start+m.count+1?m.count=Math.max(m.count,d.start+d.count-m.start):(++f,u[f]=d)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let d=u[p];i.bufferSubData(c,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(l,A){return l.start-A.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let A=t.get(l);A&&(i.deleteBuffer(A.buffer),t.delete(l))}function a(l,A){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,A));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,A),c.version=l.version}}return{get:r,remove:o,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gx=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,u1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,f1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,$1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,D_=`#define MATCAP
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
}`,Q_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,L_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,P_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,G_=`#define TOON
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
}`,k_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,K_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Y_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:px,alphahash_pars_fragment:gx,alphamap_fragment:mx,alphamap_pars_fragment:Ix,alphatest_fragment:Cx,alphatest_pars_fragment:xx,aomap_fragment:_x,aomap_pars_fragment:Ex,batching_pars_vertex:yx,batching_vertex:vx,begin_vertex:Bx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:bx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Qx,color_fragment:Fx,color_pars_fragment:Lx,color_pars_vertex:Nx,color_vertex:Ux,common:Px,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Gx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Kx,envmap_fragment:Yx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:qx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:o1,envmap_vertex:Xx,fog_vertex:Zx,fog_pars_vertex:jx,fog_fragment:$x,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:c1,lights_phong_fragment:l1,lights_phong_pars_fragment:A1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:f1,lights_fragment_maps:d1,lights_fragment_end:p1,lightprobes_pars_fragment:g1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:I1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:x1,map_fragment:_1,map_pars_fragment:E1,map_particle_fragment:y1,map_particle_pars_fragment:v1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:w1,morphnormal_vertex:b1,morphtarget_pars_vertex:T1,morphtarget_vertex:R1,normal_fragment_begin:D1,normal_fragment_maps:Q1,normal_pars_fragment:F1,normal_pars_vertex:L1,normal_vertex:N1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:k1,opaque_fragment:z1,packing:H1,premultiplied_alpha_fragment:V1,project_vertex:K1,dithering_fragment:Y1,dithering_pars_fragment:W1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:Z1,shadowmap_vertex:j1,shadowmask_pars_fragment:$1,skinbase_vertex:t_,skinning_pars_vertex:e_,skinning_vertex:n_,skinnormal_vertex:i_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:c_,transmission_pars_fragment:l_,uv_pars_fragment:A_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:g_,backgroundCube_frag:m_,cube_vert:I_,cube_frag:C_,depth_vert:x_,depth_frag:__,distance_vert:E_,distance_frag:y_,equirect_vert:v_,equirect_frag:B_,linedashed_vert:M_,linedashed_frag:S_,meshbasic_vert:w_,meshbasic_frag:b_,meshlambert_vert:T_,meshlambert_frag:R_,meshmatcap_vert:D_,meshmatcap_frag:Q_,meshnormal_vert:F_,meshnormal_frag:L_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:P_,meshphysical_frag:O_,meshtoon_vert:G_,meshtoon_frag:k_,points_vert:z_,points_frag:H_,shadow_vert:V_,shadow_frag:K_,sprite_vert:Y_,sprite_frag:W_},Ba=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Fe&&(e.minFilter=ce),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Wt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,t,e){return new Ba(i,{minFilter:Fe,generateMipmaps:t,type:$e,colorSpace:Gs,depthBuffer:e})}function fo(i,t,e){return new De({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:je,blending:Xs,depthTest:!1,depthWrite:!1})}function Ld(i){return fo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nd(i){return fo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q_=256,Ud=256,J_=512,Oh=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ea(6/r),16),q_),a=Math.min(2*o,Ud),l=2/a,A=2/o,c=Math.max(Math.sqrt(Math.max(r*r-A*A/3-l*l/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tl(o,!1,!1),n.texture.minFilter=ce);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Ud),J_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X_(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},_i={basic:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:xn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:xn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new _t(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:xn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:xn([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:xn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:xn([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:xn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:xn([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:xn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:xn([bt.lights,bt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};_i.physical={uniforms:xn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Sl={r:0,b:0,g:0},Z_=new ee,ip=new te;ip.set(-1,0,0,0,1,0,0,0,1);function j_(i,t,e,n,s,r){let o=new _t(0),a=s===!0?0:1,l,A,c=null,h=0,u=null,f=new WeakMap,p=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let C=E.mapping;(C===Ii||C===fs||C===Ca||C===xa)&&y.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(y):E=t.get(E)}return E}function d(y){let E=y.background,C=f.get(y);C===void 0&&(C={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){C.texture.removeEventListener("dispose",C.onTextureDispose),C.texture=null,C.renderTarget.dispose(),C.renderTarget=null}},f.set(y,C));let v=y.backgroundBlurriness;if(C.texture!==E||C.version!==E.pmremVersion||C.blurriness!==v){let M=E.image;if(!(M&&(E.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new Oh(i)),C.renderTarget=p.fromTexture(E,v,C.renderTarget),C.texture!==E&&(C.texture!==null&&C.texture.removeEventListener("dispose",C.onTextureDispose),E.addEventListener("dispose",C.onTextureDispose),C.texture=E),C.version=E.pmremVersion,C.blurriness=v}return C.renderTarget.texture}function g(y){let E=!1,C=m(y);C===null?_(o,a):C&&C.isColor&&(_(C,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(y,E){let C=m(E);C&&C.isCubeTexture?(A===void 0&&(A=new Wt(new vn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:rr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(v,M,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=C,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(E.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(ip),A.material.toneMapped=de.getTransfer(C.colorSpace)!==Ee,(c!==C||h!==C.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,c=C,h=C.version,u=i.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Wt(new fn(2,2),new De({name:"BackgroundMaterial",uniforms:rr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=de.getTransfer(C.colorSpace)!==Ee,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(c!==C||h!==C.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=C,h=C.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function _(y,E){y.getRGB(Sl,Qh(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,E,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,_(o,a)},render:g,addToRenderList:I,dispose:x}}function $_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,S,T,Q,N){let U=!1,L=h(b,Q,T,S);r!==L&&(r=L,A(r.object)),U=f(b,Q,T,N),U&&p(b,Q,T,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(b,S,T,Q),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function A(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function h(b,S,T,Q){let N=Q.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let L=b.isInstancedMesh===!0?b.id:0,z=U[L];z===void 0&&(z={},U[L]=z);let G=z[T.id];G===void 0&&(G={},z[T.id]=G);let k=G[N];return k===void 0&&(k=u(l()),G[N]=k),k}function u(b){let S=[],T=[],Q=[];for(let N=0;N<e;N++)S[N]=0,T[N]=0,Q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:Q,object:b,attributes:{},index:null}}function f(b,S,T,Q){let N=r.attributes,U=S.attributes,L=0,z=T.getAttributes();for(let G in z)if(z[G].location>=0){let Z=N[G],j=U[G];if(j===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==Q}function p(b,S,T,Q){let N={},U=S.attributes,L=0,z=T.getAttributes();for(let G in z)if(z[G].location>=0){let Z=U[G];Z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),N[G]=j,L++}r.attributes=N,r.attributesNum=L,r.index=Q}function m(){let b=r.newAttributes;for(let S=0,T=b.length;S<T;S++)b[S]=0}function d(b){g(b,0)}function g(b,S){let T=r.newAttributes,Q=r.enabledAttributes,N=r.attributeDivisors;T[b]=1,Q[b]===0&&(i.enableVertexAttribArray(b),Q[b]=1),N[b]!==S&&(i.vertexAttribDivisor(b,S),N[b]=S)}function I(){let b=r.newAttributes,S=r.enabledAttributes;for(let T=0,Q=S.length;T<Q;T++)S[T]!==b[T]&&(i.disableVertexAttribArray(T),S[T]=0)}function _(b,S,T,Q,N,U,L){L===!0?i.vertexAttribIPointer(b,S,T,N,U):i.vertexAttribPointer(b,S,T,Q,N,U)}function x(b,S,T,Q){m();let N=Q.attributes,U=T.getAttributes(),L=S.defaultAttributeValues;for(let z in U){let G=U[z];if(G.location>=0){let k=N[z];if(k===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let Z=k.normalized,j=k.itemSize,it=t.get(k);if(it===void 0)continue;let V=it.buffer,P=it.type,H=it.bytesPerElement,$=P===i.INT||P===i.UNSIGNED_INT||k.gpuType===ol;if(k.isInterleavedBufferAttribute){let q=k.data,st=q.isInterleavedBuffer===!0?q.stride:q.itemSize,mt=k.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt,q.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<G.locationSize;lt++)d(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let lt=0;lt<G.locationSize;lt++)_(G.location+lt,j/G.locationSize,P,Z,st*H,(mt+j/G.locationSize*lt)*H,$)}else{if(k.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)g(G.location+q,k.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let q=0;q<G.locationSize;q++)d(G.location+q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let q=0;q<G.locationSize;q++)_(G.location+q,j/G.locationSize,P,Z,j*H,j/G.locationSize*q*H,$)}}else if(L!==void 0){let Z=L[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}I()}function y(){M();for(let b in n){let S=n[b];for(let T in S){let Q=S[T];for(let N in Q){let U=Q[N];for(let L in U)c(U[L].object),delete U[L];delete Q[N]}}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let T in S){let Q=S[T];for(let N in Q){let U=Q[N];for(let L in U)c(U[L].object),delete U[L];delete Q[N]}}delete n[b.id]}function C(b){for(let S in n){let T=n[S];for(let Q in T){let N=T[Q];if(N[b.id]===void 0)continue;let U=N[b.id];for(let L in U)c(U[L].object),delete U[L];delete N[b.id]}}}function v(b){for(let S in n){let T=n[S],Q=b.isInstancedMesh===!0?b.id:0,N=T[Q];if(N!==void 0){for(let U in N){let L=N[U];for(let z in L)c(L[z].object),delete L[z];delete N[U]}delete T[Q],Object.keys(T).length===0&&delete n[S]}}}function M(){B(),o=!0,r!==s&&(r=s,A(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:B,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:d,disableUnusedAttributes:I}}function tE(i,t,e){let n;function s(l){n=l}function r(l,A){i.drawArrays(n,l,A),e.update(A,n,1)}function o(l,A,c){c!==0&&(i.drawArraysInstanced(n,l,A,c),e.update(A,n,c))}function a(l,A,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,A,0,c);let u=0;for(let f=0;f<c;f++)u+=A[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eE(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let v=C===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zt&&C!==We&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",c=l(A);c!==A&&(Jt("WebGLRenderer:",A,"not supported, using",c,"instead."),A=c);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:I,maxVaryings:_,maxFragmentUniforms:x,maxSamples:y,samples:E}}function nE(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,m=h.clipIntersection,d=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!d)r?c(null):A();else{let I=r?0:n,_=I*4,x=g.clippingState||null;l.value=x,x=c(p,u,_,f);for(let y=0;y!==_;++y)x[y]=e[y];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function A(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,u,f,p){let m=h!==null?h.length:0,d=null;if(m!==0){if(d=l.value,p!==!0||d===null){let g=f+m*4,I=u.matrixWorldInverse;a.getNormalMatrix(I),(d===null||d.length<g)&&(d=new Float32Array(g));for(let _=0,x=f;_!==m;++_,x+=4)o.copy(h[_]).applyMatrix4(I,a),o.normal.toArray(d,x),d[x+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,d}}var Pd=256,iE=3,sE=20,sp=256,rp=16,rE=3,oE=new F,aE=new _t,Rl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=oE}=r,l=this._renderer;this._setSize(o);let A=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(aE));let d=new Jr(n,s,c);return d.position.copy(a),d.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pd,Ea(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===fs?this._setSize(t.image.length===0?Pd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tl(t,!1,!1),n=Math.log2(t)-iE;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cE(),this._integrationMaterial=lE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-rE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=AE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cE(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lE(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function AE(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sE}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ca||f===xa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let m=new Ba(p.height);return m.fromEquirectangularTexture(i,u),t.set(u,m),u.addEventListener("dispose",A),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ca||f===xa,m=f===Ii||f===fs;if(p||m){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Rl(i)),d=p?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let I=u.image;return p&&I&&I.height>0||m&&I&&l(I)?(n===null&&(n=new Rl(i)),d=p?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",c),d.texture):null}}}return u}function a(u,f){return f===Ca?u.mapping=Ii:f===xa&&(u.mapping=fs),u}function l(u){let f=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&f++;return f===p}function A(u){let f=u.target;f.removeEventListener("dispose",A);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function uE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function fE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function A(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(p){let m=p.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function h(p){let m=p.index,d=p.attributes.position,g=0;if(d===void 0)return;let I=m!==null?m.count:d.count-1,_=d.count>=65535?Hr:as,x=new _(Math.ceil(I/3)*6,1),y=x.array;if(m!==null){let C=m.array;g=m.version;for(let v=0,M=0;v<I;v+=3){let B=C[v+0],b=C[v+1],S=C[v+2];y[M++]=B,y[M++]=b,y[M++]=b,y[M++]=S,y[M++]=S,y[M++]=B}}else{g=d.version;for(let C=0,v=0;C<I;C+=3){let M=C+0,B=C+1,b=C+2;y[v++]=M,y[v++]=B,y[v++]=B,y[v++]=b,y[v++]=b,y[v++]=M}}x.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,x)}function u(p){let m=r.get(p);if(m){let d=p.index;d!==null&&m.version<d.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&l(m)}}return{get:A,update:c,getWireframeAttribute:u,dispose:f}}function dE(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function A(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function c(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=A,this.renderMultiDraw=c}function pE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gE(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,l){let A=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*y*4*h),C=new Xo(E,x,y,h);C.type=We,C.needsUpdate=!0;let v=_*4;for(let B=0;B<h;B++){let b=d[B],S=g[B],T=I[B],Q=x*y*4*B;for(let N=0;N<b.count;N++){let U=N*v;f===!0&&(s.fromBufferAttribute(b,N),E[Q+U+0]=s.x,E[Q+U+1]=s.y,E[Q+U+2]=s.z,E[Q+U+3]=0),p===!0&&(s.fromBufferAttribute(S,N),E[Q+U+4]=s.x,E[Q+U+5]=s.y,E[Q+U+6]=s.z,E[Q+U+7]=0),m===!0&&(s.fromBufferAttribute(T,N),E[Q+U+8]=s.x,E[Q+U+9]=s.y,E[Q+U+10]=s.z,E[Q+U+11]=T.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new Bt(x,y)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<A.length;m++)f+=A[m];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",A)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mE(i,t,e,n,s){let r=new WeakMap;function o(A){let c=s.render.frame,h=A.geometry,u=t.get(A,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",l)===!1&&A.addEventListener("dispose",l),r.get(A)!==c&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,c))),A.isSkinnedMesh){let f=A.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function l(A){let c=A.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var IE={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function CE(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,A=null,c=new Qt;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let h=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Wt(c,h),f=new ha(-1,1,1,-1,0,1),p=null,m=null,d=!1,g,I=null,_=[],x=!1,y=performance.now();this.setSize=function(E,C){o.setSize(E,C),a!==null&&a.setSize(E,C),l!==null&&l.setSize(E,C);for(let v=0;v<_.length;v++){let M=_[v];M.setSize&&M.setSize(E,C)}},this.setEffects=function(E){_=E,x=_.length>0&&_[0].isRenderPass===!0;let C=o.width,v=o.height;_.length>0&&a===null&&(a=new ln(C,v,{type:$e,depthBuffer:!1,stencilBuffer:!1}),l=new ln(C,v,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(B=>B.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&A===null&&(A=new Pi(C,v),r===!0&&(A.format=Ci,A.type=js)),o.dispose(),o.depthTexture=M?A:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let B=0;B<_.length;B++){let b=_[B];b.setSize&&b.setSize(C,v),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(A)}},this.begin=function(E,C){if(d||E.toneMapping===mi&&_.length===0)return!1;if(I=C,C!==null){let v=C.width,M=C.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=g,d=!0;let C=performance.now(),v=(C-y)/1e3;y=C;let M=o,B=a;for(let b=0;b<_.length;b++){let S=_[b];S.enabled!==!1&&(S.render(E,B,M,v),S.needsSwap!==!1&&(M=B,B=B===a?l:a))}if(p!==E.outputColorSpace||m!==E.toneMapping){p=E.outputColorSpace,m=E.toneMapping,h.defines={},de.getTransfer(p)===Ee&&(h.defines.SRGB_TRANSFER="");let b=IE[m];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(I),E.render(u,f),I=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A!==null&&A.dispose(),c.dispose(),h.dispose()}}var op=new Ke,ap=new Pi(1,1),cp=new ia(1),lp=new Xo,Ap=new Gr,hp=new na,Od=[],Gd=[],kd=new Float32Array(16),zd=new Float32Array(9),Hd=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _E(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function EE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function vE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),sn(e,n)}}function BE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),sn(e,n)}}function ME(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),sn(e,n)}}function SE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function bE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function TE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function RE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function DE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function QE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function FE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function LE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(ap):r=op,e.setTexture2D(t||r,s)}function NE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function UE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(cp):r=hp,e.setTextureCube(t||r,s)}function PE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lp,s)}function OE(i){switch(i){case 5126:return xE;case 35664:return _E;case 35665:return EE;case 35666:return yE;case 35674:return vE;case 35675:return BE;case 35676:return ME;case 5124:case 35670:return SE;case 35667:case 35671:return wE;case 35668:case 35672:return bE;case 35669:case 35673:return TE;case 5125:return RE;case 36294:return DE;case 36295:return QE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return LE;case 35679:case 36299:case 36307:return NE;case 35680:case 36300:case 36308:case 36293:return UE;case 36289:case 36303:case 36311:case 36292:return PE}}function GE(i,t){i.uniform1fv(this.addr,t)}function kE(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function zE(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function HE(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function VE(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function KE(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function YE(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function WE(i,t){i.uniform1iv(this.addr,t)}function qE(i,t){i.uniform2iv(this.addr,t)}function JE(i,t){i.uniform3iv(this.addr,t)}function XE(i,t){i.uniform4iv(this.addr,t)}function ZE(i,t){i.uniform1uiv(this.addr,t)}function jE(i,t){i.uniform2uiv(this.addr,t)}function $E(i,t){i.uniform3uiv(this.addr,t)}function ty(i,t){i.uniform4uiv(this.addr,t)}function ey(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(ap):o=op;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ny(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ap,r[o])}function iy(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(cp):o=hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lp,r[o])}function ry(i){switch(i){case 5126:return GE;case 35664:return kE;case 35665:return zE;case 35666:return HE;case 35674:return VE;case 35675:return KE;case 35676:return YE;case 5124:case 35670:return WE;case 35667:case 35671:return qE;case 35668:case 35672:return JE;case 35669:case 35673:return XE;case 5125:return ZE;case 36294:return jE;case 36295:return $E;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=OE(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ry(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function oy(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",A=r[3];if(l&&(a=a|0),A===void 0||A==="["&&o+2===s){Vd(e,A===void 0?new Gh(a,i,t):new kh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new zh(a),Vd(e,h)),e=h}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);oy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ay=37297,cy=0;function ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yd=new te;function Ay(i){de._getMatrix(Yd,de.workingColorSpace,i);let t=`mat3( ${Yd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ly(i.getShaderSource(t),a)}else return r}function hy(i,t){let e=Ay(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uy={[hh]:"Linear",[uh]:"Reinhard",[fh]:"Cineon",[dh]:"ACESFilmic",[gh]:"AgX",[mh]:"Neutral",[ph]:"Custom"};function fy(i,t){let e=uy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new F;function dy(){de.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function gy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function my(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function va(i){return i!==""}function qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Iy,Cy)}function Cy(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(xy,_y)}function _y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ey={[Js]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function yy(i){return Ey[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vy={[fs]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[Ia]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function Sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":My[i.combine]||"ENVMAP_BLENDING_NONE"}function wy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yy(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=By(e),h=Sy(e),u=py(e),f=gy(r),p=s.createProgram(),m,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),d.length>0&&(d+=`
`)):(m=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),d=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?oe.tonemapping_pars_fragment:"",e.toneMapping!==mi?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,hy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=Hh(o),o=qd(o,e),o=Jd(o,e),a=Hh(a),a=qd(a,e),a=Jd(a,e),o=Xd(o),a=Xd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let I=g+m+o,_=g+d+a,x=Kd(s,s.VERTEX_SHADER,I),y=Kd(s,s.FRAGMENT_SHADER,_);s.attachShader(p,x),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(B){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(p)||"",S=s.getShaderInfoLog(x)||"",T=s.getShaderInfoLog(y)||"",Q=b.trim(),N=S.trim(),U=T.trim(),L=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,y);else{let G=Wd(s,x,"vertex"),k=Wd(s,y,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+G+`
`+k)}else Q!==""?Jt("WebGLProgram: Program Info Log:",Q):(N===""||U==="")&&(z=!1);z&&(B.diagnostics={runnable:L,programLog:Q,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:d}})}s.deleteShader(x),s.deleteShader(y),C=new uo(s,p),v=my(s,p)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,ay)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}var by=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function Ty(i){return i===an||i===ir||i===sr}function Ry(i,t,e,n,s,r){let o=new kr,a=new Vh,l=new Set,A=[],c=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(C){return l.add(C),C===0?"uv":`uv${C}`}function p(C,v,M,B,b,S){let T=B.fog,Q=b.geometry,N=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,U=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,L=t.get(C.envMap||N,U),z=u[C.type],G=n.precision;C.precision!==null&&(G=n.getMaxPrecision(C.precision),G!==C.precision&&Jt("WebGLProgram.getParameters:",C.precision,"not supported, using",G,"instead."));let k=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Z=k!==void 0?k.length:0,j=0;Q.morphAttributes.position!==void 0&&(j=1),Q.morphAttributes.normal!==void 0&&(j=2),Q.morphAttributes.color!==void 0&&(j=3);let it,V,P,H;if(z){let yt=_i[z];it=yt.vertexShader,V=yt.fragmentShader}else{it=C.vertexShader,V=C.fragmentShader;let yt=a.getVertexShaderStage(C),re=a.getFragmentShaderStage(C);a.update(C,yt,re),P=yt.id,H=re.id}let $=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),st=b.isInstancedMesh===!0,mt=b.isBatchedMesh===!0,lt=!!C.map,Ct=!!C.matcap,Rt=!!L,Ft=Rt&&L.isPMREMTexture===!0,Dt=!!C.aoMap,Vt=!!C.lightMap,Ae=!!C.bumpMap&&C.wireframe===!1,ie=!!C.normalMap,Ge=!!C.displacementMap,Ut=!!C.emissiveMap,we=!!C.metalnessMap,ge=!!C.roughnessMap,xe=C.anisotropy>0,K=C.clearcoat>0,me=C.diffuseRoughness>0,Kt=C.dispersion>0,se=C.retroreflectivity>0,At=C.iridescence>0,ae=C.sheen>0,Mt=C.transmission>0,Lt=xe&&!!C.anisotropyMap,D=K&&!!C.clearcoatMap,w=K&&!!C.clearcoatNormalMap,X=K&&!!C.clearcoatRoughnessMap,at=me&&!!C.diffuseRoughnessMap,rt=At&&!!C.iridescenceMap,dt=At&&!!C.iridescenceThicknessMap,ct=ae&&!!C.sheenColorMap,tt=ae&&!!C.sheenRoughnessMap,nt=!!C.specularMap,ht=!!C.specularColorMap,wt=!!C.specularIntensityMap,O=Mt&&!!C.transmissionMap,ot=Mt&&!!C.thicknessMap,ut=!!C.gradientMap,gt=!!C.alphaMap,Et=C.alphaTest>0,vt=!!C.alphaHash,Yt=!!C.extensions,ft=mi;C.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ft=i.toneMapping);let $t=Ft?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ot={shaderID:z,shaderType:C.type,shaderName:C.name,vertexShader:it,fragmentShader:V,defines:C.defines,customVertexShaderID:P,customFragmentShaderID:H,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:G,batching:mt,batchingColor:mt&&b._colorsTexture!==null,instancing:st,instancingColor:st&&b.instanceColor!==null,instancingMorph:st&&b.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!C.alphaToCoverage,map:lt,matcap:Ct,envMap:Rt,envMapMode:Rt&&L.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?$t.length-1:null,envMapSize:Ft?$t[0].width:null,aoMap:Dt,lightMap:Vt,bumpMap:Ae,normalMap:ie,displacementMap:Ge,emissiveMap:Ut,normalMapObjectSpace:ie&&C.normalMapType===xd,normalMapTangentSpace:ie&&C.normalMapType===ho,packedNormalMap:ie&&C.normalMapType===ho&&Ty(C.normalMap.format),metalnessMap:we,roughnessMap:ge,anisotropy:xe,anisotropyMap:Lt,clearcoat:K,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:me,diffuseRoughnessMap:at,dispersion:Kt,retroreflection:se,iridescence:At,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:ae,sheenColorMap:ct,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:ht,specularIntensityMap:wt,transmission:Mt,transmissionMap:O,thicknessMap:ot,gradientMap:ut,opaque:C.transparent===!1&&C.blending===Zr&&C.alphaToCoverage===!1,alphaMap:gt,alphaTest:Et,alphaHash:vt,combine:C.combine,mapUv:lt&&f(C.map.channel),aoMapUv:Dt&&f(C.aoMap.channel),lightMapUv:Vt&&f(C.lightMap.channel),bumpMapUv:Ae&&f(C.bumpMap.channel),normalMapUv:ie&&f(C.normalMap.channel),displacementMapUv:Ge&&f(C.displacementMap.channel),emissiveMapUv:Ut&&f(C.emissiveMap.channel),metalnessMapUv:we&&f(C.metalnessMap.channel),roughnessMapUv:ge&&f(C.roughnessMap.channel),anisotropyMapUv:Lt&&f(C.anisotropyMap.channel),clearcoatMapUv:D&&f(C.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(C.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(C.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(C.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(C.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(C.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(C.sheenRoughnessMap.channel),specularMapUv:nt&&f(C.specularMap.channel),specularColorMapUv:ht&&f(C.specularColorMap.channel),specularIntensityMapUv:wt&&f(C.specularIntensityMap.channel),transmissionMapUv:O&&f(C.transmissionMap.channel),thicknessMapUv:ot&&f(C.thicknessMap.channel),alphaMapUv:gt&&f(C.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ie||xe),vertexNormals:!!Q.attributes.normal,vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!Q.attributes.uv&&(lt||gt),fog:!!T,useFog:C.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:C.wireframe===!1&&(C.flatShading===!0||Q.attributes.normal===void 0&&ie===!1&&(C.isMeshLambertMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isMeshPhysicalMaterial)),sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:q,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:S.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:lt&&C.map.isVideoTexture===!0&&de.getTransfer(C.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ut&&C.emissiveMap.isVideoTexture===!0&&de.getTransfer(C.emissiveMap.colorSpace)===Ee,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===ne,flipSided:C.side===je,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Yt&&C.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&C.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(C){let v=[];if(C.shaderID?v.push(C.shaderID):(v.push(C.customVertexShaderID),v.push(C.customFragmentShaderID)),C.defines!==void 0)for(let M in C.defines)v.push(M),v.push(C.defines[M]);return C.isRawShaderMaterial===!1&&(d(v,C),g(v,C)),v.push(C.customProgramCacheKey),v.join()}function d(C,v){C.push(v.precision),C.push(v.outputColorSpace),C.push(v.envMapMode),C.push(v.envMapPMREM),C.push(v.envMapMaxLod),C.push(v.envMapSize),C.push(v.mapUv),C.push(v.alphaMapUv),C.push(v.lightMapUv),C.push(v.aoMapUv),C.push(v.bumpMapUv),C.push(v.normalMapUv),C.push(v.displacementMapUv),C.push(v.emissiveMapUv),C.push(v.metalnessMapUv),C.push(v.roughnessMapUv),C.push(v.anisotropyMapUv),C.push(v.clearcoatMapUv),C.push(v.clearcoatNormalMapUv),C.push(v.clearcoatRoughnessMapUv),C.push(v.diffuseRoughnessMapUv),C.push(v.iridescenceMapUv),C.push(v.iridescenceThicknessMapUv),C.push(v.sheenColorMapUv),C.push(v.sheenRoughnessMapUv),C.push(v.specularMapUv),C.push(v.specularColorMapUv),C.push(v.specularIntensityMapUv),C.push(v.transmissionMapUv),C.push(v.thicknessMapUv),C.push(v.combine),C.push(v.fogExp2),C.push(v.sizeAttenuation),C.push(v.morphTargetsCount),C.push(v.numSunLights),C.push(v.numDirLights),C.push(v.numPointLights),C.push(v.numSpotLights),C.push(v.numSpotLightMaps),C.push(v.numHemiLights),C.push(v.numRectAreaLights),C.push(v.numSunLightShadows),C.push(v.numDirLightShadows),C.push(v.numPointLightShadows),C.push(v.numSpotLightShadows),C.push(v.numSpotLightShadowsWithMaps),C.push(v.numLightProbeGrids),C.push(v.shadowMapType),C.push(v.toneMapping),C.push(v.numClippingPlanes),C.push(v.numClipIntersection),C.push(v.depthPacking)}function g(C,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),C.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),C.push(o.mask)}function I(C){let v=u[C.type],M;if(v){let B=_i[v];M=Dd.clone(B.uniforms)}else M=C.uniforms;return M}function _(C,v){let M=c.get(v);return M!==void 0?++M.usedTimes:(M=new wy(i,v,C,s),A.push(M),c.set(v,M)),M}function x(C){if(--C.usedTimes===0){let v=A.indexOf(C);A[v]=A[A.length-1],A.pop(),c.delete(C.cacheKey),C.destroy()}}function y(C){a.remove(C)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:I,acquireProgram:_,releaseProgram:x,releaseShaderCache:y,programs:A,dispose:E}}function Dy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,m,d,g){let I=i[t];return I===void 0?(I={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:d,group:g},i[t]=I):(I.id=u.id,I.object=u,I.geometry=f,I.material=p,I.materialVariant=o(u),I.groupOrder=m,I.renderOrder=u.renderOrder,I.z=d,I.group=g),t++,I}function l(u,f,p,m,d,g,I){I.reversedDepth===!0&&(d=-d);let _=a(u,f,p,m,d,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function A(u,f,p,m,d,g){let I=a(u,f,p,m,d,g);p.transmission>0?n.unshift(I):p.transparent===!0?s.unshift(I):e.unshift(I)}function c(u,f){e.length>1&&e.sort(u||Qy),n.length>1&&n.sort(f||jd),s.length>1&&s.sort(f||jd)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:A,finish:h,sort:c}}function Fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $d,i.set(n,[o])):s>=r.length?(o=new $d,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ly(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new _t};break;case"SpotLight":e={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uy=0;function Py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Oy(i){let t=new Ly,e=Ny(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ee,o=new ee;function a(A){let c=0,h=0,u=0,f=0,p=0,m=0,d=0,g=0,I=0,_=0,x=0,y=0,E=0,C=0,v=0,M=0;A.sort(Py);for(let b=0,S=A.length;b<S;b++){let T=A[b],Q=T.color,N=T.intensity,U=T.distance,L=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===an?L=T.shadow.map.texture:L=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=Q.r*N,h+=Q.g*N,u+=Q.b*N;else if(T.isSunLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,k=e.get(T);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=L;let Z=G.getViewportCount();for(let j=0;j<Z;j++)n.sunShadowMatrix[m+j]=G.getMatrix(j),n.sunShadowCascade[m+j]=G._cascadeData[j];m+=Z,p++}n.sun[f]=z,f++}else if(T.isDirectionalLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,k=e.get(T);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=z,d++}else if(T.isSpotLight){let z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(Q).multiplyScalar(N),z.distance=U,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[I]=z;let G=T.shadow;if(T.map&&(n.spotLightMap[v]=T.map,v++,G.updateMatrices(T),T.castShadow&&M++),n.spotLightMatrix[I]=G.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[I]=k,n.spotShadowMap[I]=L,C++}I++}else if(T.isRectAreaLight){let z=t.get(T);z.color.copy(Q).multiplyScalar(N),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=z,_++}else if(T.isPointLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let G=T.shadow,k=e.get(T);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=T.shadow.matrix,E++}n.point[g]=z,g++}else if(T.isHemisphereLight){let z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(N),z.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[x]=z,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;let B=n.hash;(B.sunLength!==f||B.directionalLength!==d||B.pointLength!==g||B.spotLength!==I||B.rectAreaLength!==_||B.hemiLength!==x||B.numSunShadows!==p||B.numDirectionalShadows!==y||B.numPointShadows!==E||B.numSpotShadows!==C||B.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=d,n.spot.length=I,n.rectArea.length=_,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,B.sunLength=f,B.directionalLength=d,B.pointLength=g,B.spotLength=I,B.rectAreaLength=_,B.hemiLength=x,B.numSunShadows=p,B.numDirectionalShadows=y,B.numPointShadows=E,B.numSpotShadows=C,B.numSpotMaps=v,n.version=Uy++)}function l(A,c){let h=0,u=0,f=0,p=0,m=0,d=0,g=c.matrixWorldInverse;for(let I=0,_=A.length;I<_;I++){let x=A[I];if(x.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),d++}}}return{setup:a,setupView:l,state:n}}function tp(i){let t=new Oy(i),e=[],n=[],s=[];function r(h){c.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function A(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:A,pushLight:o,pushShadow:a}}function Gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tp(i),t.set(s,[a])):r>=o.length?(a=new tp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Vy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ep=new ee,ya=new F,Ph=new F;function Ky(i,t,e){let n=new pi,s=new Bt,r=new Bt,o=new Te,a=new qr,l=new Yc,A={},c=e.maxTextureSize,h={[bn]:je,[je]:bn,[ne]:ne},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:ky,fragmentShader:zy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Wt(p,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;this.render=function(E,C,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===td&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let M=i.getRenderTarget(),B=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),S=i.state;S.setBlending(Xs),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let T=g!==this.type;T&&C.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(N=>N.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,N=E.length;Q<N;Q++){let U=E[Q],L=U.shadow;if(L===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();s.multiply(z),r.copy(L.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/z.y),s.y=r.y*z.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||T===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Xr){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ln(s.x,s.y,{format:an,type:$e,minFilter:ce,magFilter:ce,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new Pi(s.x,s.y,We),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=ui,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Se,L.map.depthTexture.magFilter=Se}else U.isPointLight?(L.map=new Ba(s.x),L.map.depthTexture=new ia(s.x,ri)):(L.map=new ln(s.x,s.y),L.map.depthTexture=new Pi(s.x,s.y,ri)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=ui,this.type===Js?(L.map.depthTexture.compareFunction=G?Bh:vh,L.map.depthTexture.minFilter=ce,L.map.depthTexture.magFilter=ce):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Se,L.map.depthTexture.magFilter=Se);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,v);let Z=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:v.layers;for(let j=0;j<k;j++){let it=L.getCamera(j);if(U.isPointLight){let V=L.camera,P=L.matrix,H=U.distance||V.far;H!==V.far&&(V.far=H,V.updateProjectionMatrix()),ya.setFromMatrixPosition(U.matrixWorld),V.position.copy(ya),Ph.copy(V.position),Ph.add(Hy[j]),V.up.copy(Vy[j]),V.lookAt(Ph),V.updateMatrixWorld(),P.makeTranslation(-ya.x,-ya.y,-ya.z),ep.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(ep,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,j),i.clear();else{j===0&&(i.setRenderTarget(L.map),i.clear());let V=L.getViewport(j);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),S.viewport(o)}n=L.getFrustum(j),x(C,v,it,U,Z,this.type)}L.isPointLightShadow!==!0&&this.type===Xr&&I(L,v),L.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(M,B,b)};function I(E,C){let v=t.update(m);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(s.x,s.y,{format:an,type:$e}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,m,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,v,f,m,null)}function _(E,C,v,M){let B=null,b=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)B=b;else if(B=v.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let S=B.uuid,T=C.uuid,Q=A[S];Q===void 0&&(Q={},A[S]=Q);let N=Q[T];N===void 0&&(N=B.clone(),Q[T]=N,C.addEventListener("dispose",y)),B=N}if(B.visible=C.visible,B.wireframe=C.wireframe,M===Xr?B.side=C.shadowSide!==null?C.shadowSide:C.side:B.side=C.shadowSide!==null?C.shadowSide:h[C.side],B.alphaMap=C.alphaMap,B.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,B.map=C.map,B.clipShadows=C.clipShadows,B.clippingPlanes=C.clippingPlanes,B.clipIntersection=C.clipIntersection,B.displacementMap=C.displacementMap,B.displacementScale=C.displacementScale,B.displacementBias=C.displacementBias,B.wireframeLinewidth=C.wireframeLinewidth,B.linewidth=C.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let S=i.properties.get(B);S.light=v}return B}function x(E,C,v,M,B,b){if(E.visible===!1)return;if(E.layers.test(B)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Xr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let Q=t.update(E),N=E.material;if(Array.isArray(N)){let U=Q.groups;for(let L=0,z=U.length;L<z;L++){let G=U[L],k=N[G.materialIndex];if(k&&k.visible){let Z=_(E,k,M,b);E.onBeforeShadow(i,E,C,v,Q,Z,G),i.renderBufferDirect(v,null,Q,Z,E,G),E.onAfterShadow(i,E,C,v,Q,Z,G)}}}else if(N.visible){let U=_(E,N,M,b);E.onBeforeShadow(i,E,C,v,Q,U,null),i.renderBufferDirect(v,null,Q,U,E,null),E.onAfterShadow(i,E,C,v,Q,U,null)}}let T=E.children;for(let Q=0,N=T.length;Q<N;Q++)x(T[Q],C,v,M,B,b)}function y(E){E.target.removeEventListener("dispose",y);for(let v in A){let M=A[v],B=E.target.uuid;B in M&&(M[B].dispose(),delete M[B])}}}function Yy(i,t){function e(){let O=!1,ot=new Te,ut=null,gt=new Te(0,0,0,0);return{setMask:function(Et){ut!==Et&&!O&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){O=Et},setClear:function(Et,vt,Yt,ft,$t){$t===!0&&(Et*=ft,vt*=ft,Yt*=ft),ot.set(Et,vt,Yt,ft),gt.equals(ot)===!1&&(i.clearColor(Et,vt,Yt,ft),gt.copy(ot))},reset:function(){O=!1,ut=null,gt.set(-1,0,0,0)}}}function n(){let O=!1,ot=!1,ut=null,gt=null,Et=null;return{setReversed:function(vt){if(ot!==vt){let Yt=t.get("EXT_clip_control");vt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ot=vt;let ft=Et;Et=null,this.setClear(ft)}},getReversed:function(){return ot},setTest:function(vt){vt?q(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(vt){ut!==vt&&!O&&(i.depthMask(vt),ut=vt)},setFunc:function(vt){if(ot&&(vt=Td[vt]),gt!==vt){switch(vt){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=vt}},setLocked:function(vt){O=vt},setClear:function(vt){Et!==vt&&(Et=vt,ot&&(vt=1-vt),i.clearDepth(vt))},reset:function(){O=!1,ut=null,gt=null,Et=null,ot=!1}}}function s(){let O=!1,ot=null,ut=null,gt=null,Et=null,vt=null,Yt=null,ft=null,$t=null;return{setTest:function(Ot){O||(Ot?q(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Ot){ot!==Ot&&!O&&(i.stencilMask(Ot),ot=Ot)},setFunc:function(Ot,yt,re){(ut!==Ot||gt!==yt||Et!==re)&&(i.stencilFunc(Ot,yt,re),ut=Ot,gt=yt,Et=re)},setOp:function(Ot,yt,re){(vt!==Ot||Yt!==yt||ft!==re)&&(i.stencilOp(Ot,yt,re),vt=Ot,Yt=yt,ft=re)},setLocked:function(Ot){O=Ot},setClear:function(Ot){$t!==Ot&&(i.clearStencil(Ot),$t=Ot)},reset:function(){O=!1,ot=null,ut=null,gt=null,Et=null,vt=null,Yt=null,ft=null,$t=null}}}let r=new e,o=new n,a=new s,l={},A=new WeakMap,c={},h={},u={},f=new WeakMap,p=[],m=null,d=!1,g=null,I=null,_=null,x=null,y=null,E=null,C=null,v=new _t(0,0,0),M=0,B=!1,b=null,S=null,T=null,Q=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=z>=2);let k=null,Z={},j=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),V=new Te().fromArray(j),P=new Te().fromArray(it);function H(O,ot,ut,gt){let Et=new Uint8Array(4),vt=i.createTexture();i.bindTexture(O,vt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ut;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ot+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return vt}let $={};$[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Fr),ie(!1),Ge(ah),q(i.CULL_FACE),Vt(Xs);function q(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function st(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function mt(O,ot){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ot&&u[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),u[i.DRAW_FRAMEBUFFER]=ot,u[i.READ_FRAMEBUFFER]=ot,!0):u[O]===ot?!1:(i.bindFramebuffer(O,ot),u[O]=ot,!0)}function lt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Ct(O,ot){let ut=p,gt=!1;if(O){ut=f.get(ot),ut===void 0&&(ut=[],f.set(ot,ut));let Et=O.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Yt=Et.length;vt<Yt;vt++)ut[vt]=i.COLOR_ATTACHMENT0+vt;ut.length=Et.length,gt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ut)}function Rt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let Ft={[Zs]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};Ft[id]=i.MIN,Ft[rl]=i.MAX;let Dt={[sd]:i.ZERO,[pa]:i.ONE,[rd]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(O,ot,ut,gt,Et,vt,Yt,ft,$t,Ot){if(O===Xs){d===!0&&(st(i.BLEND),d=!1);return}if(d===!1&&(q(i.BLEND),d=!0),O!==jr){if(O!==g||Ot!==B){if((I!==Zs||y!==Zs)&&(i.blendEquation(i.FUNC_ADD),I=Zs,y=Zs),Ot)switch(O){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}_=null,x=null,E=null,C=null,v.set(0,0,0),M=0,g=O,B=Ot}return}Et=Et||ot,vt=vt||ut,Yt=Yt||gt,(ot!==I||Et!==y)&&(i.blendEquationSeparate(Ft[ot],Ft[Et]),I=ot,y=Et),(ut!==_||gt!==x||vt!==E||Yt!==C)&&(i.blendFuncSeparate(Dt[ut],Dt[gt],Dt[vt],Dt[Yt]),_=ut,x=gt,E=vt,C=Yt),(ft.equals(v)===!1||$t!==M)&&(i.blendColor(ft.r,ft.g,ft.b,$t),v.copy(ft),M=$t),g=O,B=!1}function Ae(O,ot){O.side===ne?st(i.CULL_FACE):q(i.CULL_FACE);let ut=O.side===je;ot&&(ut=!ut),ie(ut),O.blending===Zr&&O.transparent===!1?Vt(Xs):Vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let gt=O.stencilWrite;a.setTest(gt),gt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Ge(O){O!==jf?(q(i.CULL_FACE),O!==S&&(O===ah?i.cullFace(i.BACK):O===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),S=O}function Ut(O){O!==T&&(L&&i.lineWidth(O),T=O)}function we(O,ot,ut){O?(q(i.POLYGON_OFFSET_FILL),(Q!==ot||N!==ut)&&(Q=ot,N=ut,o.getReversed()&&(ot=-ot,ut=-ut),i.polygonOffset(ot,ut))):st(i.POLYGON_OFFSET_FILL)}function ge(O){O?q(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function xe(O){O===void 0&&(O=i.TEXTURE0+U-1),k!==O&&(i.activeTexture(O),k=O)}function K(O,ot,ut){ut===void 0&&(k===null?ut=i.TEXTURE0+U-1:ut=k);let gt=Z[ut];gt===void 0&&(gt={type:void 0,texture:void 0},Z[ut]=gt),(gt.type!==O||gt.texture!==ot)&&(k!==ut&&(i.activeTexture(ut),k=ut),i.bindTexture(O,ot||$[O]),gt.type=O,gt.texture=ot)}function me(){let O=Z[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function At(){try{i.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ae(){try{i.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function at(){try{i.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function rt(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function dt(O,ot){h[O]!==ot&&(i.pixelStorei(O,ot),h[O]=ot)}function ct(O){V.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),V.copy(O))}function tt(O){P.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),P.copy(O))}function nt(O,ot){let ut=A.get(ot);ut===void 0&&(ut=new WeakMap,A.set(ot,ut));let gt=ut.get(O);gt===void 0&&(gt=i.getUniformBlockIndex(ot,O.name),i.uniformBlockBinding(ot,gt,gt),ut.set(O,gt))}function ht(O,ot,ut){let Et=A.get(ot).get(O);l[Et]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ut),l[Et]=ut)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},k=null,Z={},u={},l={},f=new WeakMap,p=[],m=null,d=!1,g=null,I=null,_=null,x=null,y=null,E=null,C=null,v=new _t(0,0,0),M=0,B=!1,b=null,S=null,T=null,Q=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:st,bindFramebuffer:mt,getBoundFramebuffer:lt,drawBuffers:Ct,useProgram:Rt,setBlending:Vt,setMaterial:Ae,setFlipSided:ie,setCullFace:Ge,setLineWidth:Ut,setPolygonOffset:we,setScissorTest:ge,activeTexture:xe,bindTexture:K,unbindTexture:me,compressedTexImage2D:Kt,compressedTexImage3D:se,texImage2D:X,texImage3D:at,pixelStorei:dt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:ht,texStorage2D:D,texStorage3D:w,texSubImage2D:At,texSubImage3D:ae,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Lt,scissor:ct,viewport:tt,reset:wt}}function Wy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new Bt,c=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,m=new FinalizationRegistry(D=>p.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):Ur("canvas")}function I(D,w,X){let at=1,rt=Lt(D);if((rt.width>X||rt.height>X)&&(at=X/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let dt=Math.floor(at*rt.width),ct=Math.floor(at*rt.height);u===void 0&&(u=g(dt,ct));let tt=w?g(dt,ct):u;return tt.width=dt,tt.height=ct,tt.getContext("2d").drawImage(D,0,0,dt,ct),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+ct+")."),tt}else return"data"in D&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function _(D){return D.type===We&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,w,X,at,rt,dt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct;at&&(ct=t.get("EXT_texture_norm16"),ct||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8),X===i.UNSIGNED_SHORT&&ct&&(tt=ct.R16_EXT),X===i.SHORT&&ct&&(tt=ct.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),w===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8),X===i.UNSIGNED_SHORT&&ct&&(tt=ct.RG16_EXT),X===i.SHORT&&ct&&(tt=ct.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&ct&&(tt=ct.RGB16_EXT),X===i.SHORT&&ct&&(tt=ct.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let nt=dt?Lr:de.getTransfer(rt);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=nt===Ee?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ct&&(tt=ct.RGBA16_EXT),X===i.SHORT&&ct&&(tt=ct.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function C(D,w){let X;return D?w===null||w===ri||w===js?X=i.DEPTH24_STENCIL8:w===We?X=i.DEPTH32F_STENCIL8:w===ki&&(X=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ri||w===js?X=i.DEPTH_COMPONENT24:w===We?X=i.DEPTH_COMPONENT32F:w===ki&&(X=i.DEPTH_COMPONENT16),X}function v(D,w){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Se&&D.minFilter!==ce?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function M(D){let w=new WeakRef(D);n.get(D).__ref=w,p.add(w),m.register(D,w,w)}function B(D){let w=n.get(D).__ref;w!==void 0&&(p.delete(w),m.unregister(w))}function b(D){T(D.target)}function S(D){Q(D.target)}function T(D){D.removeEventListener("dispose",b),B(D),U(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&h.delete(D)}function Q(D){D.removeEventListener("dispose",S),B(D),z(D)}function N(){for(let D of p){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?Q(w):T(w))}p.clear(),h.clear()}function U(D){let w=n.get(D);if(w.__webglInit===void 0)return;let X=D.source,at=f.get(X);if(at){let rt=at[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&L(D),Object.keys(at).length===0&&f.delete(X)}n.remove(D)}function L(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let X=D.source,at=f.get(X);delete at[w.__cacheKey],o.memory.textures--}function z(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&T(X),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let dt=0;dt<w.__webglFramebuffer[rt].length;dt++)i.deleteFramebuffer(w.__webglFramebuffer[rt][dt]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let at=D.textures;for(let rt=0,dt=at.length;rt<dt;rt++){let ct=n.get(at[rt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(at[rt])}n.remove(D)}let G=0;function k(){G=0}function Z(){return G}function j(D){G=D}function it(){let D=G;return D>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function V(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function P(D,w){let X=n.get(D);if(D.isVideoTexture&&ae(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let at=D.image;if(at===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(X,D,w);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function H(D,w){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Vt(X,D,w);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function $(D,w){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Vt(X,D,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function q(D,w){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Ae(X,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let st={[Oe]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Qc]:i.MIRRORED_REPEAT},mt={[Se]:i.NEAREST,[$r]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[ce]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[Fe]:i.LINEAR_MIPMAP_LINEAR},lt={[Ed]:i.NEVER,[Mh]:i.ALWAYS,[yd]:i.LESS,[vh]:i.LEQUAL,[vd]:i.EQUAL,[Bh]:i.GEQUAL,[Bd]:i.GREATER,[Md]:i.NOTEQUAL};function Ct(D,w){let X=w.magFilter,at=w.minFilter;if(w.type===We&&w.format!==ui&&w.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((X!==Se||at!==Se&&at!==$r)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Se,at=at!==Se&&at!==ce&&w.mipmaps.length>0?$r:Se),i.texParameteri(D,i.TEXTURE_WRAP_S,st[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,mt[X]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,mt[at]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Se||w.minFilter!==Ch&&w.minFilter!==Fe||w.type===We&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(D,w){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",b),M(w));let at=w.source,rt=f.get(at);rt===void 0&&(rt={},f.set(at,rt));let dt=V(w);if(dt!==D.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[dt].usedTimes++;let ct=rt[D.__cacheKey];ct!==void 0&&(rt[D.__cacheKey].usedTimes--,ct.usedTimes===0&&L(w)),D.__cacheKey=dt,D.__webglTexture=rt[dt].texture}return X}function Ft(D,w,X){return Math.floor(Math.floor(D/X)/w)}function Dt(D,w,X,at){let dt=D.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,at,w.data);else{dt.sort((wt,O)=>wt.start-O.start);let ct=0;for(let wt=1;wt<dt.length;wt++){let O=dt[ct],ot=dt[wt],ut=O.start+O.count,gt=Ft(ot.start,w.width,4),Et=Ft(O.start,w.width,4);ot.start<=ut+1&&gt===Et&&Ft(ot.start+ot.count-1,w.width,4)===gt?O.count=Math.max(O.count,ot.start+ot.count-O.start):(++ct,dt[ct]=ot)}dt.length=ct+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let wt=0,O=dt.length;wt<O;wt++){let ot=dt[wt],ut=Math.floor(ot.start/4),gt=Math.ceil(ot.count/4),Et=ut%w.width,vt=Math.floor(ut/w.width),Yt=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,Et,vt,Yt,ft,X,at,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Vt(D,w,X){let at=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=i.TEXTURE_3D);let rt=Rt(D,w),dt=w.source;e.bindTexture(at,D.__webglTexture,i.TEXTURE0+X);let ct=n.get(dt);if(dt.version!==ct.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=de.getPrimaries(de.workingColorSpace),$t=w.colorSpace===Vn?null:de.getPrimaries(w.colorSpace),Ot=w.colorSpace===Vn||ft===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=I(w.image,!1,s.maxTextureSize);nt=Mt(w,nt);let ht=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),O=E(w.internalFormat,ht,wt,w.normalized,w.colorSpace,w.isVideoTexture);Ct(at,w);let ot,ut=w.mipmaps,gt=w.isVideoTexture!==!0,Et=ct.__version===void 0||rt===!0,vt=dt.dataReady,Yt=v(w,nt);if(w.isDepthTexture)O=C(w.format===Ci,w.type),Et&&(gt?e.texStorage2D(i.TEXTURE_2D,1,O,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,ht,wt,null));else if(w.isDataTexture)if(ut.length>0){gt&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,O,ut[0].width,ut[0].height);for(let ft=0,$t=ut.length;ft<$t;ft++)ot=ut[ft],gt?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,ht,wt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,O,ot.width,ot.height,0,ht,wt,ot.data);w.generateMipmaps=!1}else gt?(Et&&e.texStorage2D(i.TEXTURE_2D,Yt,O,nt.width,nt.height),vt&&Dt(w,nt,ht,wt)):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,ht,wt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,ut[0].width,ut[0].height,nt.depth);for(let ft=0,$t=ut.length;ft<$t;ft++)if(ot=ut[ft],w.format!==tn)if(ht!==null)if(gt){if(vt)if(w.layerUpdates.size>0){let Ot=Nh(ot.width,ot.height,w.format,w.type);for(let yt of w.layerUpdates){let re=ot.data.subarray(yt*Ot/ot.data.BYTES_PER_ELEMENT,(yt+1)*Ot/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,yt,ot.width,ot.height,1,ht,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,nt.depth,ht,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,O,ot.width,ot.height,nt.depth,0,ot.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,nt.depth,ht,wt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,O,ot.width,ot.height,nt.depth,0,ht,wt,ot.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,O,ut[0].width,ut[0].height);for(let ft=0,$t=ut.length;ft<$t;ft++)ot=ut[ft],w.format!==tn?ht!==null?gt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,ht,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,O,ot.width,ot.height,0,ot.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,ht,wt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,O,ot.width,ot.height,0,ht,wt,ot.data)}else if(w.isDataArrayTexture)if(gt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,nt.width,nt.height,nt.depth),vt)if(w.layerUpdates.size>0){let ft=Nh(nt.width,nt.height,w.format,w.type);for(let $t of w.layerUpdates){let Ot=nt.data.subarray($t*ft/nt.data.BYTES_PER_ELEMENT,($t+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,nt.width,nt.height,1,ht,wt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,wt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,nt.width,nt.height,nt.depth,0,ht,wt,nt.data);else if(w.isData3DTexture)gt?(Et&&e.texStorage3D(i.TEXTURE_3D,Yt,O,nt.width,nt.height,nt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,wt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,O,nt.width,nt.height,nt.depth,0,ht,wt,nt.data);else if(w.isFramebufferTexture){if(Et)if(gt)e.texStorage2D(i.TEXTURE_2D,Yt,O,nt.width,nt.height);else{let ft=nt.width,$t=nt.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,O,ft,$t,0,ht,wt,null),ft>>=1,$t>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ft){ft.appendChild(nt),h.add(w),ft.onpaint=re=>{let ke=re.changedElements;for(let Dn of h)ke.includes(Dn.image)&&(Dn.needsUpdate=!0)},ft.requestPaint();return}let $t;try{$t=ft.getElementImageDefaultSize(nt)}catch(re){if(re.name!=="InvalidStateError")throw re;ft.requestPaint();return}let Ot=Math.ceil($t.width),yt=Math.ceil($t.height);if(Ot===0||yt===0)return;(Et||D.__width!==Ot||D.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Ot,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&Et){let ft=Lt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Yt,O,ft.width,ft.height)}for(let ft=0,$t=ut.length;ft<$t;ft++)ot=ut[ft],gt?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ht,wt,ot):e.texImage2D(i.TEXTURE_2D,ft,O,ht,wt,ot);w.generateMipmaps=!1}else if(gt){if(Et){let ft=Lt(nt);e.texStorage2D(i.TEXTURE_2D,Yt,O,ft.width,ft.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,wt,nt)}else e.texImage2D(i.TEXTURE_2D,0,O,ht,wt,nt);_(w)&&w.mipmapsAutoUpdate===!0&&x(at),ct.__version=dt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ae(D,w,X){if(w.image.length!==6)return;let at=Rt(D,w),rt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let dt=n.get(rt);if(rt.version!==dt.__version||at===!0){e.activeTexture(i.TEXTURE0+X);let ct=de.getPrimaries(de.workingColorSpace),tt=w.colorSpace===Vn?null:de.getPrimaries(w.colorSpace),nt=w.colorSpace===Vn||ct===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,O=[];for(let yt=0;yt<6;yt++)!ht&&!wt?O[yt]=I(w.image[yt],!0,s.maxCubemapSize):O[yt]=wt?w.image[yt].image:w.image[yt],O[yt]=Mt(w,O[yt]);let ot=O[0],ut=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),Et=E(w.internalFormat,ut,gt,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Yt=dt.__version===void 0||at===!0,ft=rt.dataReady,$t=v(w,ot);Ct(i.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(Et=C(w.format===Ci,w.type),Yt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ot.width,ot.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,ot.width,ot.height,0,ut,gt,null)}else if(ht){vt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Et,ot.width,ot.height);for(let yt=0;yt<6;yt++){Ot=O[yt].mipmaps;for(let re=0;re<Ot.length;re++){let ke=Ot[re];w.format!==tn?ut!==null?vt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,ke.width,ke.height,ut,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,Et,ke.width,ke.height,0,ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,ke.width,ke.height,ut,gt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,Et,ke.width,ke.height,0,ut,gt,ke.data)}}}else{if(Ot=w.mipmaps,vt&&Yt){Ot.length>0&&$t++;let yt=Lt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Et,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){vt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,O[yt].width,O[yt].height,ut,gt,O[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,O[yt].width,O[yt].height,0,ut,gt,O[yt].data);for(let re=0;re<Ot.length;re++){let Dn=Ot[re].image[yt].image;vt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,Dn.width,Dn.height,ut,gt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,Et,Dn.width,Dn.height,0,ut,gt,Dn.data)}}else{vt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ut,gt,O[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,ut,gt,O[yt]);for(let re=0;re<Ot.length;re++){let ke=Ot[re];vt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,ut,gt,ke.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,Et,ut,gt,ke.image[yt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),dt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ie(D,w,X,at,rt,dt){let ct=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),nt=E(X.internalFormat,ct,tt,X.normalized,X.colorSpace),ht=n.get(w),wt=n.get(X);if(wt.__renderTarget=w,!ht.__hasExternalTextures){let O=Math.max(1,w.width>>dt),ot=Math.max(1,w.height>>dt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,nt,O,ot,w.depth,0,ct,tt,null):e.texImage2D(rt,dt,nt,O,ot,0,ct,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,rt,wt.__webglTexture,0,se(w)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,rt,wt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(D,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let at=w.depthTexture,rt=at&&at.isDepthTexture?at.type:null,dt=C(w.stencilBuffer,rt),ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(w),dt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(w),dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,D)}else{let at=w.textures;for(let rt=0;rt<at.length;rt++){let dt=at[rt],ct=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),nt=E(dt.internalFormat,ct,tt,dt.normalized,dt.colorSpace);At(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(w),nt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(D,w,X){let at=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(w.depthTexture);rt.__renderTarget=w;let dt=at?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||dt.width!==w.width||dt.height!==w.height)&&(dt.width=w.width,dt.height=w.height,w.depthTexture.needsUpdate=!0),at?q(w.depthTexture,0):P(w.depthTexture,0);let ct=rt.__webglTexture,tt=se(w),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ht=w.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ui)At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,nt,ct,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ht,nt,ct,0);else if(w.depthTexture.format===Ci)At(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,nt,ct,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ht,nt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(D){let w=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=at}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let at=0;at<6;at++)Ut(w.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?Ut(w.__webglFramebuffer[0],D,0):Ut(w.__webglFramebuffer,D,0);else if(X){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=i.createRenderbuffer(),Ge(w.__webglDepthbuffer[at],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ge(w.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(D,w,X){let at=n.get(D);w!==void 0&&ie(at.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&we(D)}function xe(D){let w=D.texture,X=n.get(D),at=n.get(w);D.addEventListener("dispose",S),M(D);let rt=D.textures,dt=D.isWebGLCubeRenderTarget===!0,ct=rt.length>1;if(ct||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=w.version,o.memory.textures++),dt){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let nt=0;nt<w.mipmaps.length;nt++)X.__webglFramebuffer[tt][nt]=i.createFramebuffer()}else X.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ct)for(let tt=0,nt=rt.length;tt<nt;tt++){let ht=n.get(rt[tt]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let nt=rt[tt];X.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let ht=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),O=E(nt.internalFormat,ht,wt,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),ot=se(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ie(X.__webglFramebuffer[tt][nt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else ie(X.__webglFramebuffer[tt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let tt=0,nt=rt.length;tt<nt;tt++){let ht=rt[tt],wt=n.get(ht),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,wt.__webglTexture),Ct(O,ht),ie(X.__webglFramebuffer,D,ht,i.COLOR_ATTACHMENT0+tt,O,0),_(ht)&&x(O)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),Ct(tt,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)ie(X.__webglFramebuffer[nt],D,w,i.COLOR_ATTACHMENT0,tt,nt);else ie(X.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,tt,0);_(w)?x(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&we(D)}function K(D){let w=D.textures;for(let X=0,at=w.length;X<at;X++){let rt=w[X];if(_(rt)&&rt.mipmapsAutoUpdate===!0){let dt=y(D),ct=n.get(rt).__webglTexture;e.bindTexture(dt,ct),x(dt),e.unbindTexture()}}}let me=[];function Kt(D){if(D.samples>0){if(At(D)===!1){let w=D.textures,X=D.width,at=D.height,rt=i.COLOR_BUFFER_BIT,dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(D),tt=w.length>1;if(tt)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ht]);let wt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,X,at,0,0,X,at,rt,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&me.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ht]);let wt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function se(D){return Math.min(s.maxSamples,D.samples)}function At(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(D){let w=o.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function Mt(D,w){let X=D.colorSpace,at=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Gs&&X!==Vn&&(de.getTransfer(X)===Ee?(at!==tn||rt!==Zt)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),w}function Lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(A.width=D.naturalWidth||D.width,A.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(A.width=D.displayWidth,A.height=D.displayHeight):(A.width=D.width,A.height=D.height),A}this.allocateTextureUnit=it,this.resetTextureUnits=k,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=P,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=ge,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=At,this.dispose=N}function qy(i,t){function e(n,s=Vn){let r,o=de.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===to)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===We)return i.FLOAT;if(n===$e)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===$s)return i.RGB;if(n===tn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===ze)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===an)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===ds||n===zi||n===_a||n===Hi)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===ul||n===ps||n===tr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ps)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===er||n===nr||n===so||n===ro||n===ir||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===er)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nr)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vi||n===fl||n===dl||n===pl||n===gs||n===gl||n===ml||n===Il||n===Cl||n===xl||n===_l||n===El||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vi)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gs)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ms||n===Bl||n===ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ms)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===lo||n===sr||n===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Jy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,A=null,c=null,h=null,u=null,f=null,p=null,m=typeof XRWebGLBinding<"u",d=new Yh,g={},I=e.getContextAttributes(),_=null,x=null,y=[],E=[],C=new Bt,v=null,M=null,B=new yn;B.viewport=new Te;let b=new yn;b.viewport=new Te;let S=[B,b],T=new sl,Q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let P=y[V];return P===void 0&&(P=new zr,y[V]=P),P.getTargetRaySpace()},this.getControllerGrip=function(V){let P=y[V];return P===void 0&&(P=new zr,y[V]=P),P.getGripSpace()},this.getHand=function(V){let P=y[V];return P===void 0&&(P=new zr,y[V]=P),P.getHandSpace()};function U(V){let P=E.indexOf(V.inputSource);if(P===-1)return;let H=y[P];H!==void 0&&(H.update(V.inputSource,V.frame,A||o),H.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let V=0;V<y.length;V++){let P=E[V];P!==null&&(E[V]=null,y[V].disconnect(P))}Q=null,N=null,d.reset();for(let V in g)delete g[V];if(t.setRenderTarget(_),f=null,u=null,h=null,s=null,x=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(C.width,C.height,!1),M!==null){let V=M.camera;V.fov=M.fov,V.zoom=M.zoom,V.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(V){A=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),I.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,$=null,q=null;I.depth&&(q=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=I.stencil?Ci:ui,$=I.stencil?js:ri);let st={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(st),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ln(u.textureWidth,u.textureHeight,{format:tn,type:Zt,depthTexture:new Pi(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let H={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ln(f.framebufferWidth,f.framebufferHeight,{format:tn,type:Zt,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),A=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function z(V){for(let P=0;P<V.removed.length;P++){let H=V.removed[P],$=E.indexOf(H);$>=0&&(E[$]=null,y[$].disconnect(H))}for(let P=0;P<V.added.length;P++){let H=V.added[P],$=E.indexOf(H);if($===-1){for(let st=0;st<y.length;st++)if(st>=E.length){E.push(H),$=st;break}else if(E[st]===null){E[st]=H,$=st;break}if($===-1)break}let q=y[$];q&&q.connect(H)}}function G(V,P){P===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(P.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let P=V.near,H=V.far;d.texture!==null&&(d.depthNear>0&&(P=d.depthNear),d.depthFar>0&&(H=d.depthFar)),T.near=b.near=B.near=P,T.far=b.far=B.far=H,(Q!==T.near||N!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),Q=T.near,N=T.far),T.layers.mask=V.layers.mask|6,B.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let $=V.parent,q=T.cameras;G(T,$);for(let st=0;st<q.length;st++)G(q[st],$);T.projectionMatrix.copy(B.projectionMatrix),T.projectionMatrixInverse.copy(B.projectionMatrixInverse),M===null&&V.isPerspectiveCamera&&(M={camera:V,fov:V.fov,zoom:V.zoom}),k(V,T,$)};function k(V,P,H){H===null?V.matrix.copy(P.matrixWorld):(V.matrix.copy(H.matrixWorld),V.matrix.invert(),V.matrix.multiply(P.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Or*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(T)},this.getCameraTexture=function(V){return g[V]};let Z=null;function j(V,P){if(c=P.getViewerPose(A||o),p=P,c!==null){let H=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let $=!1;H.length!==T.cameras.length&&(T.cameras.length=0,$=!0);for(let lt=0;lt<H.length;lt++){let Ct=H[lt],Rt=null;if(f!==null)Rt=f.getViewport(Ct);else{let Dt=h.getViewSubImage(u,Ct);Rt=Dt.viewport,lt===0&&(t.setRenderTargetTextures(x,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(x))}let Ft=S[lt];Ft===void 0&&(Ft=new yn,Ft.layers.enable(lt),Ft.viewport=new Te,S[lt]=Ft),Ft.matrix.fromArray(Ct.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ct.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),lt===0&&(T.matrix.copy(Ft.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),$===!0&&T.cameras.push(Ft)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let lt=h.getDepthInformation(H[0]);lt&&lt.isValid&&lt.texture&&d.init(lt,s.renderState)}if(q&&q.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let lt=0;lt<H.length;lt++){let Ct=H[lt].camera;if(Ct){let Rt=g[Ct];Rt||(Rt=new sa,g[Ct]=Rt);let Ft=h.getCameraImage(Ct);Rt.sourceTexture=Ft}}}}for(let H=0;H<y.length;H++){let $=E[H],q=y[H];$!==null&&q!==void 0&&q.update($,P,A||o)}Z&&Z(V,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),p=null}let it=new np;it.setAnimationLoop(j),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},Zy=new ee,up=new te;up.set(-1,0,0,0,1,0,0,0,1);function jy(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Qh(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,I,_,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),h(d,g)):g.isMeshPhongMaterial?(r(d,g),c(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&f(d,g,x)):g.isMeshMatcapMaterial?(r(d,g),p(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),m(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?l(d,g,I,_):g.isSpriteMaterial?A(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===je&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===je&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let I=t.get(g),_=I.envMap,x=I.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(up),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,I,_){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*I,d.scale.value=_*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function A(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function h(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,I){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=I.texture,d.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function m(d,g){let I=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(I.matrixWorld),d.nearDistance.value=I.shadow.camera.near,d.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $y(i,t,e,n){let s={},r={};function o(I,_){let x=_.program;n.uniformBlockBinding(I,x,s[I.id])}function a(I,_){let x=s[I.id];x===void 0&&(p(I),x=l(I),s[I.id]=x,I.addEventListener("dispose",d));let y=_.program;n.updateUBOMapping(I,y);let E=t.render.frame;r[I.id]!==E&&(A(I),r[I.id]=E)}function l(I){let _=i.createBuffer(),x=I.__size,y=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function A(I){let _=s[I.id],x=I.uniforms,y=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,C=x.length;E<C;E++){let v=x[E];if(Array.isArray(v))for(let M=0,B=v.length;M<B;M++)c(v[M],E,M,y);else c(v,E,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(I,_,x,y){if(u(I,_,x,y)===!0){let E=I.__offset,C=I.value;if(Array.isArray(C)){let v=0;for(let M=0;M<C.length;M++){let B=C[M],b=m(B,!0);h(B,I.__data,v),v+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(C,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,I.__data)}}function h(I,_,x){typeof I=="number"||typeof I=="boolean"?_[x]=I:I.isMatrix3?(_[x]=I.elements[0],_[x+1]=I.elements[1],_[x+2]=I.elements[2],_[x+3]=0,_[x+4]=I.elements[3],_[x+5]=I.elements[4],_[x+6]=I.elements[5],_[x+7]=0,_[x+8]=I.elements[6],_[x+9]=I.elements[7],_[x+10]=I.elements[8],_[x+11]=0):ArrayBuffer.isView(I)?_.set(I.subarray(0,_.length-x),x):I.toArray(_,x)}function u(I,_,x,y){let E=I.value,C=_+"_"+x;if(Array.isArray(E)){y[C]===void 0&&(y[C]=[]);let v=y[C],M=!1;for(let B=0;B<E.length;B++)f(E[B],v,B)===!0&&(M=!0);return M}return f(E,y,C)}function f(I,_,x){if(_[x]===void 0)return typeof I=="number"||typeof I=="boolean"?_[x]=I:ArrayBuffer.isView(I)?_[x]=I.slice():_[x]=I.clone(),!0;{let y=_[x];if(typeof I=="number"||typeof I=="boolean"){if(y!==I)return _[x]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(y.equals(I)===!1)return y.copy(I),!0}}return!1}function p(I){let _=I.uniforms,x=0,y=16;for(let C=0,v=_.length;C<v;C++){let M=Array.isArray(_[C])?_[C]:[_[C]];for(let B=0,b=M.length;B<b;B++){let S=M[B],T=Array.isArray(S.value)?S.value:[S.value],Q=Array.isArray(_[C])||Array.isArray(S.value),N=x;for(let L=0,z=T.length;L<z;L++){let G=T[L],k=m(G,Q),Z=x%y,j=Z%k.boundary,it=Z+j;x+=j,it!==0&&y-it<k.storage&&(x+=y-it),L===0&&(N=x),x+=k.storage}let U=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new U((x-N)/Float32Array.BYTES_PER_ELEMENT),S.__offset=N}}let E=x%y;return E>0&&(x+=y-E),I.__size=x,I.__cache={},this}function m(I,_){let x={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(x.boundary=4,x.storage=4):I.isVector2?(x.boundary=8,x.storage=8):I.isVector3||I.isColor?(x.boundary=16,x.storage=12):I.isVector4?(x.boundary=16,x.storage=16):I.isMatrix3?(x.boundary=16,x.storage=48):I.isMatrix4?(x.boundary=16,x.storage=64):I.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(x.boundary=16,x.storage=I.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",I),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(I){let _=I.target;_.removeEventListener("dispose",d),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:o,update:a,dispose:g}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function ev(){return xi===null&&(xi=new Re(tv,16,16,an,$e),xi.name="DFG_LUT",xi.minFilter=ce,xi.magFilter=ce,xi.wrapS=ei,xi.wrapT=ei,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Dl=class{constructor(t={}){let{canvas:e=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:A=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zt}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=f,d=new Set([hl,Al,ll]),g=new Set([Zt,ri,ki,js,al,cl]),I=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,C=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,S=null,T=null,Q=null,N=null;this._outputColorSpace=pe;let U=0,L=0,z=null,G=-1,k=null,Z=new Te,j=new Te,it=null,V=new _t(0),P=0,H=e.width,$=e.height,q=1,st=null,mt=null,lt=new Te(0,0,H,$),Ct=new Te(0,0,H,$),Rt=!1,Ft=new pi,Dt=new Uc,Vt=!1,Ae=!1,ie=new ee,Ge=new F,Ut=new Te,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function xe(){return z===null?q:1}let K=n;function me(R,Y){return e.getContext(R,Y)}let Kt,se,At,ae,Mt,Lt,D,w,X,at,rt,dt,ct,tt,nt,ht,wt,O,ot,ut,gt,Et,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:A,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",yt,!1),K===null){let Y="webgl2";if(K=me(Y,R),K===null)throw me(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Xt("WebGLRenderer: "+R.message),R}function Yt(){Kt=new uE(K),Kt.init(),gt=new qy(K,Kt),se=new eE(K,Kt,t,gt),At=new Yy(K,Kt),se.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),T=K.createFramebuffer(),Q=K.createFramebuffer(),N=K.createFramebuffer(),ae=new pE(K),Mt=new Dy,Lt=new Wy(K,Kt,At,Mt,se,gt,ae),D=new hE(B),w=new dx(K),Et=new $_(K,w),X=new fE(K,w,ae,Et),at=new mE(K,X,w,Et,ae),O=new gE(K,se,Lt),nt=new nE(Mt),rt=new Ry(B,D,Kt,se,Et,nt),dt=new jy(B,Mt),ct=new Fy,tt=new Gy(Kt),wt=new j_(B,D,At,at,p,l),ht=new Ky(B,at,se),vt=new $y(K,ae,se,At),ot=new tE(K,Kt,ae),ut=new dE(K,Kt,ae),ae.programs=rt.programs,B.capabilities=se,B.extensions=Kt,B.properties=Mt,B.renderLists=ct,B.shadowMap=ht,B.state=At,B.info=ae}m!==Zt&&(M=new CE(m,e.width,e.height,a,s,r));let ft=new Wh(B,K);this.xr=ft,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=Kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R===void 0||R===q||(q=R,this.setSize(H,$,!1))},this.getSize=function(R){return R.set(H,$)},this.setSize=function(R,Y,et=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,$=Y,e.width=Math.floor(R*q),e.height=Math.floor(Y*q),et===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(H*q,$*q).floor()},this.setDrawingBufferSize=function(R,Y,et){H=R,$=Y,q=et,e.width=Math.floor(R*et),e.height=Math.floor(Y*et),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(m===Zt){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,Y,et,W){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,Y,et,W),At.viewport(Z.copy(lt).multiplyScalar(xe()).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,Y,et,W){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,Y,et,W),At.scissor(j.copy(Ct).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){At.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,et=!0){let W=0;if(R){let J=!1;if(z!==null){let It=z.texture.format;J=d.has(It)}if(J){let It=z.texture.type,Nt=g.has(It),xt=wt.getClearColor(),St=wt.getClearAlpha(),zt=xt.r,qt=xt.g,ue=xt.b;Nt?(I[0]=zt,I[1]=qt,I[2]=ue,I[3]=St,K.clearBufferuiv(K.COLOR,0,I)):(_[0]=zt,_[1]=qt,_[2]=ue,_[3]=St,K.clearBufferiv(K.COLOR,0,_))}else W|=K.COLOR_BUFFER_BIT}Y&&(W|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(W|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&K.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),S=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),M!==null&&M.dispose(),wt.dispose(),ct.dispose(),tt.dispose(),Lt.dispose(),Mt.dispose(),D.dispose(),at.dispose(),X.dispose(),Et.dispose(),vt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",No),ft.removeEventListener("sessionend",rn),ts.stop()};function $t(R){R.preventDefault(),Jo("WebGLRenderer: Context Lost."),b=!0}function Ot(){Jo("WebGLRenderer: Context Restored."),b=!1;let R=ae.autoReset,Y=ht.enabled,et=ht.autoUpdate,W=ht.needsUpdate,J=ht.type;Yt(),ae.autoReset=R,ht.enabled=Y,ht.autoUpdate=et,ht.needsUpdate=W,ht.type=J}function yt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let Y=R.target;Y.removeEventListener("dispose",re),ke(Y)}function ke(R){Dn(R),Mt.remove(R)}function Dn(R){let Y=Mt.get(R).programs;Y!==void 0&&(Y.forEach(function(et){rt.releaseProgram(et)}),(R.isShaderMaterial||R.isNodeMaterial)&&rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,et,W,J,It){Y===null&&(Y=we);let Nt=J.isMesh&&J.matrixWorld.determinantAffine()<0,xt=Sn(R,Y,et,W,J);At.setMaterial(W,Nt);let St=et.index,zt=1;if(W.wireframe===!0){if(St=X.getWireframeAttribute(et),St===void 0)return;zt=2}let qt=et.drawRange,ue=et.attributes.position,kt=qt.start*zt,fe=(qt.start+qt.count)*zt;It!==null&&(kt=Math.max(kt,It.start*zt),fe=Math.min(fe,(It.start+It.count)*zt)),St!==null?(kt=Math.max(kt,0),fe=Math.min(fe,St.count)):ue!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,ue.count));let Ve=fe-kt;if(Ve<0||Ve===1/0)return;Et.setup(J,W,xt,et,St);let Qe,be=ot;if(St!==null&&(Qe=w.get(St),be=ut,be.setIndex(Qe)),J.isMesh)W.wireframe===!0?(At.setLineWidth(W.wireframeLinewidth*xe()),be.setMode(K.LINES)):be.setMode(K.TRIANGLES);else if(J.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),At.setLineWidth(dn*xe()),J.isLineSegments?be.setMode(K.LINES):J.isLineLoop?be.setMode(K.LINE_LOOP):be.setMode(K.LINE_STRIP)}else J.isPoints?be.setMode(K.POINTS):J.isSprite&&be.setMode(K.TRIANGLES);if(J.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let dn=J._multiDrawStarts,Pt=J._multiDrawCounts,_n=J._multiDrawCount,_e=St?w.get(St).bytesPerElement:1,Qs=Mt.get(W).currentProgram.getUniforms();for(let pn=0;pn<_n;pn++)Qs.setValue(K,"_gl_DrawID",pn),be.render(dn[pn]/_e,Pt[pn])}else if(J.isInstancedMesh)be.renderInstances(kt,Ve,J.count);else if(et.isInstancedBufferGeometry){let dn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Pt=Math.min(et.instanceCount,dn);be.renderInstances(kt,Ve,Pt)}else be.render(kt,Ve)};function Lo(R,Y,et,W){S!==null&&R.isNodeMaterial&&S.setObject(W,R),Vt===!0&&nt.setState(R,et,!1),R.transparent===!0&&R.side===ne&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,Ts(R,Y,W),R.side=bn,R.needsUpdate=!0,Ts(R,Y,W),R.side=ne):Ts(R,Y,W)}this.compile=function(R,Y,et=null){et===null&&(et=R),S!==null&&S.renderStart(R,Y,et),E=tt.get(et),E.init(Y),v.push(E),et.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),R!==et&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),S!==null&&S.updateLights(E.state.lightsArray),Ae=this.localClippingEnabled,Vt=nt.init(this.clippingPlanes,Ae),Vt===!0&&nt.setGlobalState(this.clippingPlanes,Y),S!==null&&ht.render(E.state.shadowsArray,et,Y);let W=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let It=J.material;if(It)if(Array.isArray(It))for(let Nt=0;Nt<It.length;Nt++){let xt=It[Nt];Lo(xt,et,Y,J),W.add(xt)}else Lo(It,et,Y,J),W.add(It)}),E=v.pop(),S!==null&&S.renderEnd(),W},this.compileAsync=function(R,Y,et=null){let W=this.compile(R,Y,et);return new Promise(J=>{function It(){if(W.forEach(function(Nt){let St=Mt.get(Nt).currentProgram;(St===void 0||St.isReady())&&W.delete(Nt)}),W.size===0){J(R);return}setTimeout(It,10)}Kt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let pr=null;function Ss(R){pr&&pr(R)}function No(){ts.stop()}function rn(){ts.start()}let ts=new np;ts.setAnimationLoop(Ss),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(R){pr=R,ft.setAnimationLoop(R),R===null?ts.stop():ts.start()},ft.addEventListener("sessionstart",No),ft.addEventListener("sessionend",rn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S!==null&&S.renderStart(R,Y);let et=ft.enabled===!0&&ft.isPresenting===!0,W=M!==null&&(z===null||et)&&M.begin(B,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Y),Y=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,Y,z),E=tt.get(R,v.length),E.init(Y),E.state.textureUnits=Lt.getTextureUnits(),v.push(E),ie.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Dt.setFromArrayCamera(Y):Ft.setFromProjectionMatrix(ie,On,Y.reversedDepth),Ae=this.localClippingEnabled,Vt=nt.init(this.clippingPlanes,Ae),y=ct.get(R,C.length),y.init(),C.push(y),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=B.xr.getDepthSensingMesh();Nt!==null&&es(Nt,Y,-1/0,B.sortObjects)}es(R,Y,0,B.sortObjects),y.finish(),S!==null&&S.updateLights(E.state.lightsArray),B.sortObjects===!0&&y.sort(st,mt),ge=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ge&&wt.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&nt.beginShadows();let J=E.state.shadowsArray;if(ht.render(J,R,Y),Vt===!0&&nt.endShadows(),(W&&M.hasRenderPass())===!1){let Nt=y.opaque,xt=y.transmissive;if(E.setupLights(),Y.isArrayCamera){let St=Y.cameras;if(xt.length>0)for(let zt=0,qt=St.length;zt<qt;zt++){let ue=St[zt];bs(Nt,xt,R,ue)}ge&&wt.render(R);for(let zt=0,qt=St.length;zt<qt;zt++){let ue=St[zt];ws(y,R,ue,ue.viewport)}}else xt.length>0&&bs(Nt,xt,R,Y),ge&&wt.render(R),ws(y,R,Y)}z!==null&&L===0&&(Lt.updateMultisampleRenderTarget(z),Lt.updateRenderTargetMipmap(z)),W&&M.end(B),R.isScene===!0&&R.onAfterRender(B,R,Y),Et.resetDefaultState(),G=-1,k=null,v.pop(),v.length>0?(E=v[v.length-1],Lt.setTextureUnits(E.state.textureUnits),Vt===!0&&nt.setGlobalState(B.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?y=C[C.length-1]:y=null,S!==null&&S.renderEnd()};function es(R,Y,et,W){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Nt=Y.isArrayCamera?Dt:Ft;if(!R.frustumCulled||R.intersectsFrustum(Nt)){W&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let xt=at.update(R),St=R.material;St.visible&&y.push(R,xt,St,et,Ut.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=Y.isArrayCamera?Dt:Ft;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let xt=at.update(R),St=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(St)){let zt=xt.groups;for(let qt=0,ue=zt.length;qt<ue;qt++){let kt=zt[qt],fe=St[kt.materialIndex];fe&&fe.visible&&y.push(R,xt,fe,et,Ut.z,kt,Y)}}else St.visible&&y.push(R,xt,St,et,Ut.z,null,Y)}}}let It=R.children;for(let Nt=0,xt=It.length;Nt<xt;Nt++)es(It[Nt],Y,et,W)}function ws(R,Y,et,W){let{opaque:J,transmissive:It,transparent:Nt}=R;E.setupLightsView(et),Vt===!0&&nt.setGlobalState(B.clippingPlanes,et),W&&At.viewport(Z.copy(W)),J.length>0&&ci(J,Y,et),It.length>0&&ci(It,Y,et),Nt.length>0&&ci(Nt,Y,et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function bs(R,Y,et,W){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let kt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:kt?$e:Zt,minFilter:Fe,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let It=E.state.transmissionRenderTarget[W.id],Nt=W.viewport||Z;It.setSize(Nt.z*B.transmissionResolutionScale,Nt.w*B.transmissionResolutionScale);let xt=B.getRenderTarget(),St=B.getActiveCubeFace(),zt=B.getActiveMipmapLevel();B.setRenderTarget(It),B.getClearColor(V),P=B.getClearAlpha(),P<1&&B.setClearColor(16777215,.5),B.clear(),ge&&wt.render(et);let qt=B.toneMapping;B.toneMapping=mi;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Vt===!0&&nt.setGlobalState(B.clippingPlanes,W),ci(R,et,W),Lt.updateMultisampleRenderTarget(It),Lt.updateRenderTargetMipmap(It),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Ve=Y.length;fe<Ve;fe++){let Qe=Y[fe],{object:be,geometry:dn,material:Pt,group:_n}=Qe;if(Pt.side===ne&&be.layers.test(W.layers)){let _e=Pt.side;Pt.side=je,Pt.needsUpdate=!0,Uo(be,et,W,dn,Pt,_n),Pt.side=_e,Pt.needsUpdate=!0,kt=!0}}kt===!0&&(Lt.updateMultisampleRenderTarget(It),Lt.updateRenderTargetMipmap(It))}B.setRenderTarget(xt,St,zt),B.setClearColor(V,P),ue!==void 0&&(W.viewport=ue),B.toneMapping=qt}function ci(R,Y,et){let W=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,It=R.length;J<It;J++){let Nt=R[J],{object:xt,geometry:St,group:zt}=Nt,qt=Nt.material;qt.allowOverride===!0&&W!==null&&(qt=W),xt.layers.test(et.layers)&&Uo(xt,Y,et,St,qt,zt)}}function Uo(R,Y,et,W,J,It){S!==null&&J.isNodeMaterial&&S.setObject(R,J),R.onBeforeRender(B,Y,et,W,J,It),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(B,Y,et,W,R,It),J.transparent===!0&&J.side===ne&&J.forceSinglePass===!1?(J.side=je,J.needsUpdate=!0,B.renderBufferDirect(et,Y,W,J,R,It),J.side=bn,J.needsUpdate=!0,B.renderBufferDirect(et,Y,W,J,R,It),J.side=ne):B.renderBufferDirect(et,Y,W,J,R,It),R.onAfterRender(B,Y,et,W,J,It)}function gr(R){let Y=0;for(let et of R)et.texture!==null&&Y++;return Y}function Ts(R,Y,et){Y.isScene!==!0&&(Y=we);let W=Mt.get(R),J=E.state.lights,It=E.state.shadowsArray,Nt=J.state.version,xt=rt.getParameters(R,J.state,It,Y,et,E.state.lightProbeGridArray),St=rt.getProgramCacheKey(xt),zt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,W.fog=Y.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=D.get(R.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",re),zt=new Map,W.programs=zt,W.programVariants=new Map);let ue=zt.get(St);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Nt)return Rs(R,xt),ue}else xt.uniforms=rt.getUniforms(R),S!==null&&R.isNodeMaterial&&S.build(R,et,xt),R.onBeforeCompile(xt,B),ue=rt.acquireProgram(xt,St),zt.set(St,ue),W.uniforms=xt.uniforms;let kt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Rs(R,xt),W.needsLights=wi(R),W.lightsStateVersion=Nt,W.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.sunLights.value=J.state.sun,kt.sunLightShadows.value=J.state.sunShadow,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.sunShadowMatrix.value=J.state.sunShadowMatrix,kt.sunShadowCascade.value=J.state.sunShadowCascade,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),W.numLightProbeGrids=gr(E.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function vA(R,Y,et,W,J){let It=Mt.get(R),Nt=It.currentProgram.id+","+W+","+J,xt=It.programVariants.get(Nt);return xt===void 0?(xt=Ts(R,Y,et),It.programVariants.set(Nt,xt)):(It.currentProgram=xt,It.uniformsList=null,It.outputColorSpace=W,It.toneMapping=J),xt}function Si(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=uo.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Rs(R,Y){let et=Mt.get(R);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.batchingColor=Y.batchingColor,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Sn(R,Y,et,W,J){Y.isScene!==!0&&(Y=we),Lt.resetTextureUnits();let It=Y.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?Y.environment:null,xt=z===null?B.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=D.get(W.envMap||Nt,St),qt=W.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ue=!!et.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Ve=!!et.morphAttributes.color,Qe=mi;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Qe=B.toneMapping);let be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,dn=be!==void 0?be.length:0,Pt=Mt.get(W),_n=E.state.lights;if(Vt===!0&&(Ae===!0||R!==k)){let Ue=R===k&&W.id===G;nt.setState(W,R,Ue)}let _e=!1,Qs=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==_n.state.version||J.isBatchedMesh&&Pt.batching===!1||!J.isBatchedMesh&&Pt.batching===!0||J.isBatchedMesh&&Pt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Pt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Pt.instancing===!1||!J.isInstancedMesh&&Pt.instancing===!0||J.isSkinnedMesh&&Pt.skinning===!1||!J.isSkinnedMesh&&Pt.skinning===!0||J.isInstancedMesh&&Pt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Pt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Pt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Pt.instancingMorph===!1&&J.morphTexture!==null||Pt.envMap!==zt||W.fog===!0&&Pt.fog!==It||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==nt.numPlanes||Pt.numIntersection!==nt.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==ue||Pt.morphTargets!==kt||Pt.morphNormals!==fe||Pt.morphColors!==Ve||Pt.morphTargetsCount!==dn||Pt.numLightProbeGrids!==gr(E.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==Qe)&&(Qs=!0):(_e=!0,Pt.__version=W.version);let pn=Pt.currentProgram;(_e===!0||Qs===!0)&&(pn=Qs===!0?vA(W,Y,J,xt,Qe):Ts(W,Y,J),S&&W.isNodeMaterial&&S.onUpdateProgram(W,pn,Pt));let Ja=!1,ns=!1,Fs=!1,Ce=pn.getUniforms(),on=Pt.uniforms;if(At.useProgram(pn.program)&&(Ja=!0,ns=!0,Fs=!0),W.id!==G&&(G=W.id,ns=!0),Ja||k!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(K,"projectionMatrix",R.projectionMatrix),Ce.setValue(K,"viewMatrix",R.matrixWorldInverse);let Xe=Ce.map.cameraPosition;Xe!==void 0&&Xe.setValue(K,Ge.setFromMatrixPosition(R.matrixWorld)),se.logarithmicDepthBuffer&&Ce.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ce.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,ns=!0,Fs=!0)}if(Pt.needsLights&&(_n.state.sunShadowMap.length>0&&Ce.setValue(K,"sunShadowMap",_n.state.sunShadowMap,Lt),_n.state.directionalShadowMap.length>0&&Ce.setValue(K,"directionalShadowMap",_n.state.directionalShadowMap,Lt),_n.state.spotShadowMap.length>0&&Ce.setValue(K,"spotShadowMap",_n.state.spotShadowMap,Lt),_n.state.pointShadowMap.length>0&&Ce.setValue(K,"pointShadowMap",_n.state.pointShadowMap,Lt)),J.isSkinnedMesh){Ce.setOptional(K,J,"bindMatrix"),Ce.setOptional(K,J,"bindMatrixInverse");let Ue=J.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ce.setValue(K,"boneTexture",Ue.boneTexture,Lt))}J.isBatchedMesh&&(Ce.setOptional(K,J,"batchingTexture"),Ce.setValue(K,"batchingTexture",J._matricesTexture,Lt),Ce.setOptional(K,J,"batchingIdTexture"),Ce.setValue(K,"batchingIdTexture",J._indirectTexture,Lt),Ce.setOptional(K,J,"batchingColorTexture"),J._colorsTexture!==null&&Ce.setValue(K,"batchingColorTexture",J._colorsTexture,Lt));let Jn=et.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&O.update(J,et,pn),(ns||Pt.receiveShadow!==J.receiveShadow)&&(Pt.receiveShadow=J.receiveShadow,Ce.setValue(K,"receiveShadow",J.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=ev()),ns){if(Ce.setValue(K,"toneMappingExposure",B.toneMappingExposure),Pt.needsLights&&BA(on,Fs),It&&W.fog===!0&&dt.refreshFogUniforms(on,It),dt.refreshMaterialUniforms(on,W,q,$,E.state.transmissionRenderTarget[R.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ue=x,Xe=0;for(let li of E.state.lightProbeGridArray)li.texture!==null&&(Ue.textures[Xe]=li.texture,Ue.min[Xe]=li.boundingBox.min,Ue.max[Xe]=li.boundingBox.max,Ue.resolution[Xe]=li.resolution,Ue.intensity[Xe]=li.intensity,Xe++);for(let li in Ue)Ue[li].length=Xe;on.probesSH.value=Ue.textures,on.probesMin.value=Ue.min,on.probesMax.value=Ue.max,on.probesResolution.value=Ue.resolution,on.probesIntensity.value=Ue.intensity}uo.upload(K,Si(Pt),on,Lt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(uo.upload(K,Si(Pt),on,Lt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ce.setValue(K,"center",J.center),Ce.setValue(K,"modelViewMatrix",J.modelViewMatrix),Ce.setValue(K,"normalMatrix",J.normalMatrix),Ce.setValue(K,"modelMatrix",J.matrixWorld),W.uniformsGroups!==void 0){let Ue=W.uniformsGroups;for(let Xe=0,li=Ue.length;Xe<li;Xe++){let uf=Ue[Xe];vt.update(uf,pn),vt.bind(uf,pn)}}return pn}function BA(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function wi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,Y,et){let W=Mt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Mt.get(R.texture).__webglTexture=Y,Mt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:et,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let et=Mt.get(R);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,et=0){z=R,U=Y,L=et;let W=null,J=!1,It=!1;if(R){let xt=Mt.get(R);if(xt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(K.FRAMEBUFFER,xt.__webglFramebuffer),Z.copy(R.viewport),j.copy(R.scissor),it=R.scissorTest,At.viewport(Z),At.scissor(j),At.setScissorTest(it),G=-1;return}else if(xt.__webglFramebuffer===void 0)Lt.setupRenderTarget(R);else if(xt.__hasExternalTextures)Lt.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Mt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(R)}}let St=R.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(It=!0);let zt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[Y])?W=zt[Y][et]:W=zt[Y],J=!0):R.samples>0&&Lt.useMultisampledRTT(R)===!1?W=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[et]:W=zt,Z.copy(R.viewport),j.copy(R.scissor),it=R.scissorTest}else Z.copy(lt).multiplyScalar(q).round(),j.copy(Ct).multiplyScalar(q).round(),it=Rt;if(et!==0&&(W=T),At.bindFramebuffer(K.FRAMEBUFFER,W)&&At.drawBuffers(R,W),At.viewport(Z),At.scissor(j),At.setScissorTest(it),J){let xt=Mt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xt.__webglTexture,et)}else if(It){let xt=Y;for(let St=0;St<R.textures.length;St++){let zt=Mt.get(R.textures[St]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+St,zt.__webglTexture,et,xt)}}else if(R!==null&&et!==0){let xt=Mt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,xt.__webglTexture,et)}G=-1};function Ds(R){let Y=Mt.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=se.textureFormatReadable(R.format),Y.__typeReadable=se.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,et,W,J,It,Nt,xt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(St=St[Nt]),Array.isArray(St)&&(St=St[0]),St){let zt=At.getBoundFramebuffer(K.READ_FRAMEBUFFER);At.bindFramebuffer(K.READ_FRAMEBUFFER,St);try{let qt=R.textures[xt],ue=qt.format,kt=qt.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+xt);let fe=Ds(qt);if(fe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-W&&et>=0&&et<=R.height-J&&K.readPixels(Y,et,W,J,gt.convert(ue),gt.convert(kt),It)}finally{At.bindFramebuffer(K.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,et,W,J,It,Nt,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(St=St[Nt]),Array.isArray(St)&&(St=St[0]),St)if(Y>=0&&Y<=R.width-W&&et>=0&&et<=R.height-J){let zt=At.getBoundFramebuffer(K.READ_FRAMEBUFFER);At.bindFramebuffer(K.READ_FRAMEBUFFER,St);let qt=R.textures[xt],ue=qt.format,kt=qt.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+xt);let fe=Ds(qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ve),K.bufferData(K.PIXEL_PACK_BUFFER,It.byteLength,K.STREAM_READ),K.readPixels(Y,et,W,J,gt.convert(ue),gt.convert(kt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(K.READ_FRAMEBUFFER,zt);let Qe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await bd(K,Qe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ve),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,It),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ve),K.deleteSync(Qe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,et=0){let W=Math.pow(2,-et),J=Math.floor(R.image.width*W),It=Math.floor(R.image.height*W),Nt=Y!==null?Y.x:0,xt=Y!==null?Y.y:0;Lt.setTexture2D(R,0),At.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,et,0,0,Nt,xt,J,It),At.unbindTexture()},this.copyTextureToTexture=function(R,Y,et=null,W=null,J=0,It=0){let Nt,xt,St,zt,qt,ue,kt,fe,Ve,Qe=R.isCompressedTexture?R.mipmaps[It]:R.image;if(et!==null)Nt=et.max.x-et.min.x,xt=et.max.y-et.min.y,St=et.isBox3?et.max.z-et.min.z:1,zt=et.min.x,qt=et.min.y,ue=et.isBox3?et.min.z:0;else{let Ce=Math.pow(2,-J);Nt=Math.floor(R.width*Ce),xt=Math.floor(R.height*Ce),R.isDataArrayTexture?St=Qe.depth:R.isData3DTexture?St=Math.floor(Qe.depth*Ce):St=1,zt=0,qt=0,ue=0}W!==null?(kt=W.x,fe=W.y,Ve=W.z):(kt=0,fe=0,Ve=0);let be=gt.convert(Y.format),dn=gt.convert(Y.type),Pt;Y.isData3DTexture?(Lt.setTexture3D(Y,0),Pt=K.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Lt.setTexture2DArray(Y,0),Pt=K.TEXTURE_2D_ARRAY):(Lt.setTexture2D(Y,0),Pt=K.TEXTURE_2D),At.activeTexture(K.TEXTURE0),At.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Y.flipY),At.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),At.pixelStorei(K.UNPACK_ALIGNMENT,Y.unpackAlignment);let _n=At.getParameter(K.UNPACK_ROW_LENGTH),_e=At.getParameter(K.UNPACK_IMAGE_HEIGHT),Qs=At.getParameter(K.UNPACK_SKIP_PIXELS),pn=At.getParameter(K.UNPACK_SKIP_ROWS),Ja=At.getParameter(K.UNPACK_SKIP_IMAGES);At.pixelStorei(K.UNPACK_ROW_LENGTH,Qe.width),At.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Qe.height),At.pixelStorei(K.UNPACK_SKIP_PIXELS,zt),At.pixelStorei(K.UNPACK_SKIP_ROWS,qt),At.pixelStorei(K.UNPACK_SKIP_IMAGES,ue);let ns=R.isDataArrayTexture||R.isData3DTexture,Fs=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Ce=Mt.get(R),on=Mt.get(Y),Jn=Mt.get(Ce.__renderTarget),Ue=Mt.get(on.__renderTarget);At.bindFramebuffer(K.READ_FRAMEBUFFER,Jn.__webglFramebuffer),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Xe=0;Xe<St;Xe++)ns&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,J,ue+Xe),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Mt.get(Y).__webglTexture,It,Ve+Xe)),K.blitFramebuffer(zt,qt,zt+Nt,qt+xt,kt,fe,kt+Nt,fe+xt,K.DEPTH_BUFFER_BIT,K.NEAREST);At.bindFramebuffer(K.READ_FRAMEBUFFER,null),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Mt.has(R)){let Ce=Mt.get(R),on=Mt.get(Y);At.bindFramebuffer(K.READ_FRAMEBUFFER,Q),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,N);for(let Jn=0;Jn<St;Jn++)ns?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ce.__webglTexture,J,ue+Jn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ce.__webglTexture,J),Fs?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,on.__webglTexture,It,Ve+Jn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,on.__webglTexture,It),J!==0?K.blitFramebuffer(zt,qt,zt+Nt,qt+xt,kt,fe,kt+Nt,fe+xt,K.COLOR_BUFFER_BIT,K.NEAREST):Fs?K.copyTexSubImage3D(Pt,It,kt,fe,Ve+Jn,zt,qt,Nt,xt):K.copyTexSubImage2D(Pt,It,kt,fe,zt,qt,Nt,xt);At.bindFramebuffer(K.READ_FRAMEBUFFER,null),At.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(Pt,It,kt,fe,Ve,Nt,xt,St,be,dn,Qe.data):Y.isCompressedArrayTexture?K.compressedTexSubImage3D(Pt,It,kt,fe,Ve,Qe.width,Qe.height,St,be,Qe.data):K.texSubImage3D(Pt,It,kt,fe,Ve,Nt,xt,St,be,dn,Qe):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,It,kt,fe,Nt,xt,be,dn,Qe.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,It,kt,fe,Qe.width,Qe.height,be,Qe.data):K.texSubImage2D(K.TEXTURE_2D,It,kt,fe,Nt,xt,be,dn,Qe);At.pixelStorei(K.UNPACK_ROW_LENGTH,_n),At.pixelStorei(K.UNPACK_IMAGE_HEIGHT,_e),At.pixelStorei(K.UNPACK_SKIP_PIXELS,Qs),At.pixelStorei(K.UNPACK_SKIP_ROWS,pn),At.pixelStorei(K.UNPACK_SKIP_IMAGES,Ja),It===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&K.generateMipmap(Pt),At.unbindTexture()},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&Lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Lt.setTextureCube(R,0):R.isData3DTexture?Lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Lt.setTexture2DArray(R,0):Lt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){U=0,L=0,z=null,At.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var nv={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function fp(i,t,e){for(let[r,o]of Object.entries(nv)){let a=e&&o.length>4?o.filter((A,c)=>c%2===0||c===o.length-1):o,l=e?r==="sleeve"?10:6:12;i[r]=new Hs(a.map(([A,c])=>new Bt(c,A-.5)),l)}let n=i.arm.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){let o=n.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}i.arm.setAttribute("color",new Ht(s,3)),t.arm=new Me({vertexColors:!0})}import{at as dp,road as go,length as pp}from"./race.js";var Cs=40,Ei=new Float32Array(pp/Cs*4);for(let i=0;i<Ei.length;i+=4){let t=i/4*(Cs/5)*3,e=go[t],n=e,s=go[t+1],r=s;for(let o=t+3;o<=t+Cs/5*3;o+=3)e=Math.min(e,go[o]),n=Math.max(n,go[o]),s=Math.min(s,go[o+1]),r=Math.max(r,go[o+1]);Ei[i]=e,Ei[i+1]=s,Ei[i+2]=n,Ei[i+3]=r}function gp(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,l=Math.floor((a-320)/Cs)*Cs;for(let A=l;A<=a+320;A+=Cs){let c=Math.max(0,Math.min(Ei.length-4,A/Cs*4));if(t<Ei[c]-n||e<Ei[c+1]-n||t>Ei[c+2]+n||e>Ei[c+3]+n)continue;let h=Math.min(320,A-a+Cs-s);for(let u=Math.max(-320,A-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let f=i+u;if(o&&(f<0||f>pp))continue;let p=t-dp(f,0),m=e-dp(f,1);if(p*p+m*m<n*n)return!1}}return!0}function mp(i,t,e){return gp(i,t,e,7,5,15,!1)}function Ip(i,t,e){return gp(i,t,e,11,10,20,!0)}function qh(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var Ll=128*28.06,Nl=5900;function iv(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-Nl)/Ll-.5),o=Math.floor((n+Nl)/Ll-.5),a=Math.ceil((s-Nl)/Ll-.5),l=Math.floor((s+Nl)/Ll-.5);for(let A=a;A<=l;A++)for(let c=r;c<=o;c++)t.add(A*32+c)}return(e,n)=>t.has(n/128*32+e/128)}var sv=[3363633,7569482,9078900,11842474].map(i=>new _t(i));function Cp(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=iv(e),a=new Ht(qh(s),1),l=new Ht(new Int16Array(2*r),2),A=new Float32Array(r);function c(h,u){let f=new Qt,p=new Float32Array(r*3),m=t?null:new Float32Array(r*2),d=t?null:new Float32Array(r*3),g=0;for(let _=0;_<=128;_+=n)for(let x=0;x<=128;x+=n){let y=i[(u+_)*640+(h+x)/2];if(A[g]=y,p[3*g]=(h+x)*28.06,p[3*g+1]=y,p[3*g+2]=(u+_)*28.06,!t){m[2*g]=(h+x-255.5)/2048,m[2*g+1]=1-(u+_+.5)/1024;let E=sv[y>2520?3:y>2080?2:y>1660?1:0],C=.74+.4*Math.random();d[3*g]=E.r*C,d[3*g+1]=E.g*C,d[3*g+2]=E.b*C}g++}f.setAttribute("position",new Ht(p,3)),m&&f.setAttribute("uv",new Ht(m,2)),d&&f.setAttribute("color",new Ht(d,3));let I=o(h,u);return f.setIndex(I?a.clone():a),f.computeVertexNormals(),I||f.setAttribute("ridgeDelta",l),{geometry:f,detailed:I}}return{cols:s,step:n,elevation:A,tile:c}}function Ma(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function or(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),l=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let c=e,h=0;c<A;c+=a,h+=6){let u=1/0,f=1/0,p=1/0,m=-1/0,d=-1/0,g=-1/0,I=Math.min(A,c+a);for(let _=c;_<I;_++){let x=o[_],y=x*3,E=s[y],C=s[y+1],v=s[y+2];u=Math.min(u,E),m=Math.max(m,E),p=Math.min(p,v),g=Math.max(g,v);let M=r?r[x*2]/16:0,B=r?r[x*2+1]/16:0;f=Math.min(f,C+Math.min(0,M,B)),d=Math.max(d,C+Math.max(0,M,B))}l[h]=u,l[h+1]=f,l[h+2]=p,l[h+3]=m,l[h+4]=d,l[h+5]=g}return function({planes:h}){let u=0,f=l.length;for(;u<f&&Ma(l,u,h);)u+=6;for(;f>u+6&&Ma(l,f-6,h);)f-=6;let p=Math.min(n,u/6*a);i.setIndex(t),i.setDrawRange(e+p,Math.min(n,f/6*a)-p)}}var Jh=new F(0,.344,-.51),xp=new F(0,.868,-.395).sub(Jh).normalize();function _p(){let i=new ye,t=new F,e=new ye;function n(o){i.setFromAxisAngle(xp,Math.atan2(Math.sin(o),xp.y*Math.cos(o))),t.copy(Jh).applyQuaternion(i).negate().add(Jh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function Sa(i,t,e,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+n,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}function rv(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new un(i);return n.anisotropy=2,n}function Ep(i,t,e){let n=rv();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,l){r.call(this,a,l),a.uniforms.bikeInk={value:n};let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
varying vec4 bikeLocal;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bikeLocal=vec4(position,teamPaint);
    `),a.fragmentShader=`
      varying vec4 bikeLocal;
      uniform sampler2D bikeInk;
    `+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 tube=bikeLocal.yz-vec2(.32,.03);
      vec2 axis=normalize(vec2(.392,-.472));
      float along=dot(tube,axis);
      float across=dot(tube,vec2(-axis.y,axis.x));
      vec2 printUV=vec2(along-.319,across)/vec2(.424,.057);
      printUV.x*=sign(bikeLocal.x);
      float label=texture2D(bikeInk,printUV+.5).a;
      float base=bikeLocal.w;
      float front=step(-.12,bikeLocal.z);
      float stay=step(.19,bikeLocal.z);
      float stripeY=bikeLocal.y+abs(bikeLocal.x)*.56;
      float stripe=abs(stripeY-mix(.53,.475,stay));
      float aa=max(.001,fwidth(stripe)*.55);
      float band=1.-smoothstep(.036-aa,.036+aa,stripe);
      float pin=1.-smoothstep(.008-aa,.008+aa,abs(stripe-.058));
      float blade=max(stay,(1.-front)*step(.43,-bikeLocal.z)*step(.076,abs(across)));
      float ink=max(label,blade*max(band,pin));
      vec3 printColor=mix(vec3(.94,.95,.99),vec3(.006,.01,.019),smoothstep(.08,.21,dot(diffuseColor.rgb,vec3(.21,.72,.07))));
      diffuseColor.rgb=mix(diffuseColor.rgb,printColor,base*ink);
    `)},Sa(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function mo(i,t){let e=new Ys;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Xh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),l=i.index.array,A=(n.length-1)*(e/s)*6,c=new l.constructor(l.length+a*A);c.set(l);let h=l.length;for(let u=0;u<a;u++)for(let f=1;f<n.length;f++){let p=(u*t+n[f-1])*o,m=(u*t+n[f])*o;for(let d=0;d<e;d+=s){let g=r?d+s:(d+s)%e;c.set(r?[p+d,p+g,m+d,m+d,p+g,m+g]:[p+d,m+d,m+g,m+g,p+g,p+d],h),h+=6}}i.setIndex(new Ht(c,1)),i.setDrawRange(0,l.length),i.userData.shadowStart=l.length,i.userData.shadowIndices=A}function yp(i){Xh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Xh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Ul(i,t,e,n){let s=i.geometry;Xh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,l;i.onBeforeShadow=()=>{l=s.drawRange.count,s.setDrawRange(o,Math.round(l/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,l)}import{spectatorZone as ov}from"./summit.js";function vp(i,t,e){let n=[],s=[],r=[],o=[],a=new _t(11252149),l=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(_=>_.map(x=>new _t(x))),A=new F;function c(_,x){return new F(x*(t(_)-.24),0,0).applyMatrix4(i(_))}function h(_,x,y,E,C,v,M){A.lerpVectors(_,x,y);let B=E/Math.hypot(x.z-_.z,x.x-_.x);n.push(A.x+(_.z-x.z)*B,A.y+C,A.z+(x.x-_.x)*B),s.push(v.r*M,v.g*M,v.b*M)}function u(_){let x=n.length/3-1;r.push(x-_-1,x-_,x,x-_-1,x,x-1)}let f=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function p(_,x,y){for(let E=0;E<=1;E++)for(let C=0;C<f.length;C++){let[v,M,B]=f[C];h(_,x,E,y*v,M,a,B),E&&C&&u(f.length)}}function m(_,x,y,E,C,v){let M=.65+.12*Math.sin(C);for(let B=0;B<3;B++)for(let b=0;b<=6;b++){let S=(B+b/6)/3,T=.19+S*1.62,Q=Math.sin(S*27+C)+.45*Math.cos(S*48+C),N=.047*Math.sin(C*5)*(S-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+N,.88],[-.042+.013*Q,1-M+.018*Q+N,.81],[-.044+.013*Q,.986-M+.018*Q+N,.59]];for(let L=0;L<U.length;L++){let[z,G,k]=U[L];h(T<=1?_:x,T<=1?x:y,T<=1?T:T-1,E*z,G,v[E<0?B:2-B],k*(1-.09*Q)),L&&b&&u(U.length)}}}for(let _=-16;_<e;_+=4){if(_>=0&&!ov(_))continue;let x=r.length;for(let y of[-1,1]){let E=Array.from({length:5},(M,B)=>c(_+B,y));for(let M=0;M<4;M++)p(E[M],E[M+1],y);let C=Math.sin(_*39.71+y*7.6)*43831,v=C-Math.floor(C);v<.135&&m(E[1],E[2],E[3],y,_,l[v<.085?0:v<.115?1:2])}o.push({s:_,first:x,end:r.length})}let d=new Qt;d.setAttribute("position",new pt(n,3)),d.setAttribute("color",new pt(s,3)),d.setIndex(r),d.computeVertexNormals();let g=new Wt(d,new ve({side:ne,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let I;return g.updateRange=_=>{let x=Math.floor(_/4)*4;if(x===I)return;I=x;let y=d.index.count,E=0;for(let C of o)Math.abs(C.s-x)<=48&&(y=Math.min(y,C.first),E=C.end);g.visible=E>y,d.setDrawRange(y,Math.max(0,E-y))},g}function Bp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[l,A,c,h]of e){let u=new _t(h);for(let[f,[p,m]]of o.entries()){let d=n.length/3,g=f===7?d-7:d+1;n.push(A*p,l,c*m+85e-5*Math.sin(135*l+p*3)),s.push(u.r,u.g,u.b),d>=8&&r.push(d-8,d,g-8,g-8,d,g)}}let a=i.gelPacket=new Qt;a.setAttribute("position",new pt(n,3)),a.setAttribute("color",new pt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new ve({vertexColors:!0,shininess:47,specular:5460057})}var ar=new An,Zh=new ye,jh=new ye,Mp=new ye,Io=new F,av=[.55,.854,1.157],$h=[.036,.044,.039];function Sp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)tu(n,r,0,e)}function tu(i,t,e,n){let s=av[t];Zh.setFromEuler(ar.set(i.pitch,i.twist,i.roll,"ZXY"));let r=$h[t]+e*(.108-$h[t]);return Io.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Zh),Io.x+=i.sway,Io.y+=1.063+i.lift,Io.z+=.166-i.shift,jh.copy(Zh).multiply(Mp.setFromEuler(ar.set(.08,s,-.06*(t-1),"XYZ"))),n&&eu(n,Io,0,0,r/.108),Io}function eu(i,t,e,n,s){jh.slerp(Mp.setFromEuler(ar.set(1.42,0,0,"XYZ")),e),ar.setFromQuaternion(jh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,ar.x,ar.y,ar.z)}function wp(i,t){return t+(1-t)*$h[i]/.108}function bp(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),l=t(o,a);if(l==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let c=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);n.get(A).push({s:r,x:o,z:a,y:l-u,height:h+u,width:e.getUint8(s+7)/10,turn:c*Math.PI,flip:c<.5?-1:1,kind:2+Math.floor(c*157)%2,light:.78+.28*(c*33%1)})}return n}async function Tp(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function Rp(i,t,e){let n=[],s=[];for(let[A,c]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,c.length*12]),n.push(...c));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,l=a.array.slice();return r.frustumCulled=!1,(A,c)=>{let h=0;for(let[u,f,p,m]of s)Math.abs(u-A)>2||Math.abs(f-c)>2||(a.array.set(l.subarray(p,p+m),h),h+=m);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function cv(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function Dp(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return cv(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function Qp(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,l=Object.entries(a).map(([m,d])=>{let g=new d.array.constructor((r+s.length)*d.itemSize);return g.set(d.array),i.setAttribute(m,new Ht(g,d.itemSize)),[g,d.itemSize]});for(let m=0;m<s.length;m++){let d=s[m],g=d&127,I=d>>>12&127,_=g&1,x=(I&1)*((g>>1)+(I>>1)&1?-1:1),y=(g-_+(I-x)*65)/2,E=(g+_+(I+x)*65)/2,C=r+m;o[g+129*I]=C;for(let[M,B]of l)for(let b=0;b<B;b++){let S=(M[B*y+b]+M[B*E+b])*.5;M[B*C+b]=M instanceof Int16Array?Math.round(S):S}let v=(d>>24)*.25;a.position.array[C*3+1]+=v,a.ridgeDelta.array[C*2]-=v*16}let A=i.index.array,c=new Uint16Array(A.length+6*s.length),h=0;function u(m,d,g){c[h++]=m,c[h++]=d,c[h++]=g}function f(m,d){return o[m+d+64*(Math.floor(m/65)+Math.floor(d/65))]}function p(m,d,g,I,_,x){if(!I&&!_&&!x)return u(m,d,g);if(!I||x&&!_)return p(d,g,m,_,x,I);u(m,I,x||g),x?(u(I,d,_),u(_,g,x),u(I,_,x)):_?(u(I,d,_),u(I,_,g)):u(I,d,g)}for(let m=0;m<A.length;m+=3){let d=A[m],g=A[m+1],I=A[m+2];p(d,g,I,f(d,g),f(g,I),f(I,d))}if(h!==c.length)throw Error("Inconsistent crest edges");i.setIndex(new Ht(c,1))}import{wheelRadius as xA}from"./gearing.js";function cn(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else{let o=i.instanceSpan??={start:0,count:0};o.start=n,o.count=s-n,i.updateRanges.push(o)}i.needsUpdate=!0}function nu(i,t){i.instanceMatrix.count!==t&&(Fp(i.instanceMatrix,t),Fp(i.instanceColor,t))}function Fp(i,t){let e=t*i.itemSize,n=new Float32Array(e);n.set(i.array.subarray(0,e)),i.array=n,i.count=t}import{wheelRadius as lv}from"./gearing.js";function Av(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*lv)))}function Lp(i,t=1){let n=new gi(.05,1,i?16:32).rotateY(Math.PI/2),s=new In(new Float32Array(128/t*3),3,!1,t).setUsage(qe);n.setAttribute("spokeParams",s);let r=new De({transparent:!0,depthWrite:!1,side:ne,forceSinglePass:!0,vertexShader:`
      attribute vec3 spokeParams;
      varying vec2 wheel;
      varying vec2 spacing;
      varying vec2 sunlight;
      varying float rimRadius;
      void main(){
        vec3 point = position*spokeParams.x;
        wheel = point.yz;
        rimRadius=spokeParams.x;
        spacing = spokeParams.yz;
        // Transform the fixed sun into the rotating wheel's plane.
        vec3 sun = normalize(vec3(-20.,15.,14.));
        sunlight = vec2(dot(instanceMatrix[1].xyz,sun),dot(instanceMatrix[2].xyz,sun));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec2 wheel;
      varying vec2 spacing;
      varying vec2 sunlight;
      varying float rimRadius;
      // Integral of a repeated interval centred on each integer.
      float integral(float x,float width){
        x+=.5*width;
        return floor(x)*width+min(fract(x),width);
      }
      void main(){
        float radius=max(length(wheel),.013);
        float frequency=spacing.x/6.28318530718;
        vec2 tangent=vec2(-wheel.y,wheel.x)/radius;
        vec2 dx=dFdx(wheel),dy=dFdy(wheel);
        float pixel=length(vec2(dot(tangent,dx),dot(tangent,dy)));
        float travel=spacing.y;
        // Account for the projected area of a round spoke when the
        // wheel is viewed obliquely. Limit the gain for edge-on views.
        float area=abs(dx.x*dy.y-dx.y*dy.x);
        float gain=clamp(pixel*inversesqrt(max(area,1.e-10)),1.,1.85);
        float width=min(.72,.00225*frequency*gain/radius);
        float span=max(.0001,length(vec2(pixel*frequency/radius,.65*travel)));
        float coverage=width;
        if(travel<.5 && span<1.){
          float phase=atan(wheel.y,wheel.x)*frequency;
          // Alternating leading and trailing spokes leave a 21 mm
          // hub flange on opposite tangents, meeting the regular rim holes.
          float offset=(asin(min(.98,.021/radius))-asin(.021/rimRadius))*frequency;
          vec2 pair=.5*vec2(phase+offset,phase-1.-offset);
          float h=.25*span;
          float pattern=(integral(pair.x+h,.5*width)-integral(pair.x-h,.5*width)
                         +integral(pair.y+h,.5*width)-integral(pair.y-h,.5*width))/(2.*h);
          float fade=max(smoothstep(.22,.50,travel),smoothstep(.53,1.,span));
          coverage=mix(pattern,width,fade);
        }
        float specular=pow(abs(dot(tangent,sunlight)),8.);
        vec3 alloy=mix(vec3(.006,.008,.012),vec3(.32,.36,.41),specular);
        gl_FragColor=vec4(alloy,clamp(coverage,0.,1.));
        #include <colorspace_fragment>
      }`}),o=new Ui(n,r,128);o.instanceMatrix.setUsage(qe),o.frustumCulled=!1,o.count=0;let a,l=1/60;function A(u){o.count=0,a==null||u<a?l=1/60:u>a&&(l=u-a),a=u}function c(u,f,p){if(o.count%t===0){let m=o.count/t,d=p?24:20,g=Math.fround(Av(f,l,d));(s.getY(m)!==d||s.getZ(m)!==g)&&(s.setXYZ(m,p?.289:i?.317:.282,d,g),cn(s,m,m+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&cn(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:c,finish:h}}import{at as Co,direction as Pl,shoulder as Np,clamp as wa,angle as Pp}from"./race.js";function Op(i,t,e){return i===null?t:t+wa(Pp(i-t)*Math.exp(-e*16),-.024,.024)}function Gp(i,t,e){let n=wa(i,-.48,.48)+(t||0);return wa(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var xs=i=>{let t=wa(i,0,1);return t*t*(3-2*t)};function Up(i,t){return t<-.65||t>4?0:xs((i+4.5)/2.5)*xs((3-i)/2)*xs((t+.18)/.7)*xs((4-t)/1.35)}function kp(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:l}=r,A=a.s,c=!t,h=0,u=0;for(let Q of l){if(Q===a||Q.finish)continue;let N=Q.s-A;if(N<-6||N>3)continue;let U=Q.x-a.x;t<=0&&(h=Math.max(h,Up(N,-U))),t>=0&&(u=Math.max(u,Up(N,U)))}c&&(t=h-u>=a.x*.38?1:-1);let f=Math.max(0,Np(A)-.68-t*a.x),p=Math.abs(Pp(Pl(A+5)-Pl(A-5))),m=Math.max(t===1?u:h,xs((2.6-f)/2.2),xs((p-.21)/.72)),d=c?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*d,r.rear)return 0;let g=xs((1.05-s.aspect)/.65),I=2.75+g*1.28+.82*e,_=t*Math.min(f,2.68)*(1-.89*e),x=Math.sqrt(I*I-_*_),y=Math.max(0,A-x),E=Pl(y),C=Np(y)-.61,v=wa(a.x+_,-C,C),M=x-(A-y);s.position.set(Co(y,0)+v*Math.cos(E)+M*Math.sin(E),Co(y)+1.23+1.64*e,Co(y,1)-v*Math.sin(E)+M*Math.cos(E));let B=Pl(A),b=.32*(1-g)*(1-e);i.set(Co(A,0)+a.x*Math.cos(B)-b*Math.sin(B),Co(A)+.91+.31*e,Co(A,1)-a.x*Math.sin(B)-b*Math.cos(B));let S=Math.hypot(s.position.x-i.x,s.position.z-i.z),T=xs((2.85-S)/1.9);return s.position.y+=2.65*T,i.y-=.36*T,s.lookAt(i),t}}import{at as iu,direction as hv,roadSlope as uv}from"./race.js";function ba(i,t,e,n,s=iu(e,0),r=iu(e,1)){let o=hv(e);i[t]=s+n*Math.cos(o),i[t+1]=iu(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function Ta(i,t,e,n,s=0,r=uv(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function zp(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(c){let h=(c-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function l(c){let h=a(c);if(h<0)return e(c);if(o[h+15])return t.fromArray(o,h);let u=e(c);return u.toArray(o,h),u}function A(c){let h=a(c);return h<0?n(c):o[h+16]||=n(c)}return{frame:l,edge:A}}import{at as su,direction as fv,roadSlope as dv}from"./race.js";var _s=65040,Ol=fv(65e3),Gl=24,Hp=(Math.PI+Ol)*Gl,Vp=dv(65e3);function Kp(i,t,e=0,n=0,s=0){let r=Ol-Math.min(t,Hp)/Gl,o=Math.max(0,t-Hp),a=Math.max(0,t-22),l=Vp*(t-t*t/48)-.0014*a*a,A=Vp*(1-t/24)-.0028*a;i.position.set(su(65e3,0)+Gl*(Math.cos(Ol)-Math.cos(r))+e*Math.cos(r),su(65e3)+l,su(65e3,1)+Gl*(Math.sin(r)-Math.sin(Ol))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function Yp(i,t,e){let n=Math.min(1,Math.max(0,(t-(_s-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}import{gears as ru}from"./gearing.js";function Wp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,l=-1;for(let A of t){if(A===e||!r[A.id])continue;let c=(A.s-e.s)*n;if(c>3.3+(i===A.id?.4:0))continue;let h=A.x-e.x-s*.68,u=c+(o?o.bike[A.id]:.27*h*h)-(i===A.id?.62:0);u<a&&(a=u,l=A.id)}return i=l,l}}function qp(i,t,e,n,s){let r=i.carbonFrame,o=new Qt,a=ru.map((d,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let l=r.attributes.position.count,A=l+Math.max(...a.map(d=>d.attributes.position.count)),c=["position","normal"];for(let d of[...c,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[d].array),o.setAttribute(d,new Ht(g,3))}let h=o.attributes.color,u=new Uint8Array(A);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Ht(u,1));for(let d=l;d<A;d++)h.setXYZ(d,.37,.4,.45);let f=r.index.count,p=new Uint16Array(f+Math.max(...a.map(d=>d.index.count)));p.set(r.index.array),o.setIndex(new Ht(p,1)),o.userData.shadowIndices=f;let m=-1;o.userData.setGear=d=>{let g=ru[d]?d:ru.length;if(m===g)return;m=g;let I=a[g],_=n[g]??s;for(let x=0;x<c.length;x++){let y=c[x],E=o.attributes[y];E.array.set(_[x],e*3),E.array.set(I.attributes[y].array,l*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(A-e)*3),E.needsUpdate=!0}for(let x=0;x<I.index.count;x++)p[f+x]=l+I.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(f,I.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,f+I.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Ra(t.carbonFrame)}function Ra(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var Jp=new Map;function yi(i){let t=Jp.get(i);return t||(t=new _t(i),Jp.set(i,t)),t}function Xp(i,t,e){let n=t*3;return i[n]===Math.fround(e.r)&&i[n+1]===Math.fround(e.g)&&i[n+2]===Math.fround(e.b)}function Zp(i,t,e){let n=yi(e);i.instanceColor&&Xp(i.instanceColor.array,t,n)||(i.setColorAt(t,n),cn(i.instanceColor,t,t+1))}function jp(i,t,e){let n=yi(e);Xp(i.array,t,n)||(i.setXYZ(t,n.r,n.g,n.b),cn(i,t,t+1))}function ou(i,t,e){i.array[t]!==e&&(i.setX(t,e),cn(i,t,t+1))}import{unpack as Cv}from"./packed.js";var pv=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],$p=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let l=-2;l<=2;l++)$p.set(i-n+2*l,{row:r,offset:o,width:a,j:l})});function t0(i,t,e){let n=$p.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var gv={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},xo={value:null};function e0(){if(xo.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",pv.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],l=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,c)=>{t.save(),t.translate((c-(r.length-1)/2)*l,(n()-.5)*7),t.rotate((n()-.5)*.12);let h=gv[A==="\xC9"?"E":A].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+n()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let f of h){t.beginPath();for(let p=0;p<f.length;p+=2){let m=(+f[p]-1)*l*.315+(n()-.5)*6,d=(+f[p+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,d)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new un(i);s.colorSpace=pe,s.anisotropy=2,xo.value=s}var n0=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as au,direction as mv,section as Iv,verge as i0}from"./race.js";var s0=[0,.208,.472,.697,1],_o=[-20,15,14],Es=96,ys=1024,cu=407,Ki=12;function r0(i,t,e){let n=Iv(i),s=i0[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(i0[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,l=mv(a),A=t*(6.65+o()*7.5),c=au(a,0)+A*Math.cos(l),h=au(a,1)-A*Math.sin(l);if(!mp(a,c,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),f=7.6+o()*10.5,p=f*((u<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:c,z:h,y:(e(c,h)??au(a))-.9,kind:u,height:f,width:p,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function o0(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,l=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(l),a%=1,l%=1,((1-l)*((1-a)*i[o]+a*i[o+1])+l*((1-a)*i[o+49]+a*i[o+50]))/20}}var lu=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
`,Au=`
vChalk=chalkPlace;
canopyUV=roadPlace*vec2(1./${Ki}.,1./640.)+vec2(.5,0.);
`,hu=n0+`
varying vec2 canopyUV;
uniform sampler2D forestShade;
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function a0(){try{let i=new Uint8Array(await Cv("canopy.bin")),t=Es*ys*cu/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function c0(i,t){let e=t>=4*ys?1:2,n=Es*ys/e,s=new Uint8Array(n*4),r=new Re(s,Es,ys*4/e,ze);r.wrapT=Oe,r.generateMipmaps=!0,r.magFilter=ce,r.minFilter=Fe,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(l,A){if(!i||Math.abs(A)>=Ki/2||l<1||l>=65e3)return 0;let c=Math.floor((A/Ki+.5)*Es),h=Math.floor(l*ys/160),u=0;for(let f=-4;f<=4;f+=2){let p=(h+f)*Es+c;u+=i[p>>3]>>(p&7)&1}return u*.2*Math.min(1,Ki/2-Math.abs(A))},update(l){if(!(!i||l===a)){a=l;for(let A=l-1;A<=l+2;A++){let c=A&3;if(o[c]===A)continue;o[c]=A;let h=c*n;if(A<0||A>=cu)s.fill(0,h,h+n);else for(let u=0;u<ys;u+=e){let f=(A*ys+u)*Es/8;for(let p=0;p<Es/8;p++){let m=i[f++];for(let d=0;d<8;d++)s[h++]=(m>>d&1)*255}}r.needsUpdate=!0}}}}}var uu=oe.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function l0(i,t){i.uniforms.chalkMap=xo,i.uniforms.forestShade={value:t},i.vertexShader=lu+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Au),i.fragmentShader=hu+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+uu)}import{at as Eo,direction as xv,roadSlope as _v}from"./race.js";function Ev(i,t=new ee){let e=xv(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=_o;return t.set(n,-s,r,Eo(i,0),0,_v(i),o,Eo(i),-s,-n,a,Eo(i,1),0,0,0,1).invert()}function A0(i,t){let e=new ee,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,c){if(Ev(A,e),r.leafCentre.value=A,r.leafStrength.value=c?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,f=A+u;if(f<0||f>65e3){s[h*2]=s[h*2+1]=0;continue}n.set(Eo(f,0),Eo(f),Eo(f,1)).applyMatrix4(e),s[h*2]=n.x,s[h*2+1]=n.y-u}}let a=new WeakSet;function l(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let c=A.onBeforeCompile,h=A.customProgramCacheKey();A.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(u,f){c.call(this,u,f),Object.assign(u.uniforms,r),u.vertexShader=`
        uniform mat4 leafProjection;
        uniform float leafCentre;
        varying vec3 leafCoords;
        ${t?"":"uniform vec2 leafOffsets[9];"}
      `+u.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec3 leafWorld=mvPosition.xyz*mat3(viewMatrix)+cameraPosition;
        vec2 roadXY=(leafProjection*vec4(leafWorld,1.)).xy;
        ${t?"":`
          float leafIndex=clamp(4.+roadXY.y*.25,0.,7.999);
          int li=int(leafIndex);
          roadXY-=mix(leafOffsets[li],leafOffsets[li+1],fract(leafIndex));
        `}
        leafCoords=vec3(.5+roadXY.x/${Ki}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${uu}
      `)}}return{attach:l,update:o}}import{spectatorZone as yv}from"./summit.js";var h0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],Da={value:null},yo={value:0},vo={value:1};function u0(){if(Da.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;h0.forEach(([s,r,o,a,l],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let c=0;c<256;c+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(c,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[c,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=c===0?a:l,t.font="italic 900 "+(c?83:74)+"px Arial";for(let[f,p]of[...h].entries())t.save(),t.translate(128+u*(f-(h.length-1)/2),78+c*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(p,0,0,u*.98),t.restore()}t.restore()}),Da.value=new un(i),Da.value.colorSpace=pe}function f0(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:l,indices:A}=i,c=new F;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),f=u%2?-1:1;if(h%32!==20||!yv(h)||h<14480||u%4===0)continue;let p=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(h-x)));if(p<8||[100,200,300,500].some(x=>Math.abs(x-p)<6))continue;let m=n(h),d=(u*5+Math.floor(u/5))%h0.length,g=2.31+.14*Math.sin(u*37),I=.15*Math.sin(u*11),_=f*(s(h)+.81);for(let x of[!1,!0]){let y=r.length/3;for(let E=0;E<4;E++){let C=E%2,v=Math.floor(E/2),M=(C-.5)*(x?1.08:.043),B=x?(v-.5)*.65:-1.19+v*.93,b=M*Math.cos(I)-B*Math.sin(I);c.set(_+.84*b,g+B*Math.cos(I)+M*Math.sin(I),f*.54*b+(x?.025:0)).applyMatrix4(m),r.push(...c.toArray()),l.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,h,0,0),o.push((d%2+.017+.966*C)/2,(2-Math.floor(d/2)+.018+.964*v)/3)}A.push(y,y+1,y+2,y+2,y+1,y+3)}}}import{spectatorZone as vv}from"./summit.js";var Kn={value:0},Yi={value:0},p0=new Ze({side:ne,vertexColors:!0});p0.onBeforeCompile=i=>{u0(),i.uniforms.signMap=Da,i.uniforms.passing=yo,i.uniforms.motion=vo,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Kn,i.uniforms.courseWind=Yi,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
`+i.vertexShader.replace("#include <begin_vertex>",`
 vec3 transformed=position;
 card=vec3(uv,0.);
 if(wind.x>1.5){
   card.z=step(wind.x,2.5);
   float approach=1.-smoothstep(5.,34.,abs(wind.y-passing-4.));
   transformed.y+=motion*approach*(.31+.091*sin(flagTime*5.4+wind.y));
 }else{
 float reach=uv.x;
 float phase=reach*8.5-flagTime*5.6+wind.y+uv.y*.65;
 float ripple=sin(phase)+.32*sin(phase*2.1-flagTime);
 transformed+=vec3(-.05*wind.x*cos(phase), .05*ripple,.17*ripple)*reach;
 // The pole anchor stays fixed when switching to an east or west wind.
 if(abs(courseWind)>.5){
   transformed.xz=wind.zw+vec2(1.47*courseWind,.18*ripple)*reach;
 }
 vColor.rgb*=.81+.17*cos(phase);
 }
 `)};var Bv=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],d0=[0,1,0,2,0,3,0,0,4,2,0,5,0];function Mv(i){return Bv[d0[i%d0.length]]}function g0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32);if(!vv(u)||u%32!==4*((f*7+3)%5))continue;let p=f%2?1:-1,m=n(u),d=p*(s(u)+.48),g=new F(d,0,0).applyMatrix4(m),I=3.61+.43*Math.sin(f*43),_=Mv(f),x=_[0],y=x?2:4,E=x?12:6,C=_[4]||[0,1/3,2/3,1];i.shape("bar",12764871,d,I/2,0,.021,I,.021);for(let v=0;v<3;v++){let M=new _t(_[1+v]);for(let B=0;B<=E;B++)for(let b=0;b<=y;b++){let S=x?B/E:(v+B/E)/3,T=x?C[v]+(C[v+1]-C[v])*b/y:b/y,Q=r.length/3;c.set(d+p*S*1.47,I-.04-.96*T-.25*S*S,.36*S+.09*Math.sin(9*S)*S).applyMatrix4(m),r.push(c.x,c.y,c.z),o.push(S,T),a.push(p,f%19,g.x,g.z),l.push(M.r,M.g,M.b),B&&b&&A.push(Q-y-2,Q-1,Q,Q-y-2,Q,Q-y-1)}}}if(f0({pos:r,uv:o,wind:a,colors:l,indices:A},t,e,n,s),!r.length)return;let h=new Qt;for(let[u,f,p]of[["position",r,3],["uv",o,2],["wind",a,4],["color",l,3]])h.setAttribute(u,new pt(f,p));h.setIndex(A),i.add(new Wt(h,p0))}var m0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function I0(i){Object.assign(i.uniforms,{raceStation:yo,cheersEnabled:vo,cheerTime:Kn}),i.vertexShader=`
    attribute vec4 reaction;
    attribute vec2 relief;
    uniform float raceStation, cheersEnabled, cheerTime;
  `+i.vertexShader.replace("#include <begin_vertex>",`
    vec3 transformed=position;
    float gap=reaction.x-raceStation;
    float nearRail=1.-smoothstep(16.,36.,abs(gap));
    float response=cheersEnabled*nearRail*reaction.z;
    // Limit foreshortening at grazing angles along the barriers.
    transformed.xz+=relief*min(1.,3.0/(3.+abs(gap)));
    vec2 phases=reaction.yw;
    vec2 beats=sin(phases+cheerTime*(4.4+0.7*sin(phases)));
    float beat=.5*(beats.x+beats.y);
    transformed.y+=response*(.044+.043*beat);
  `)}function x0(i){i.vertexColors=!0,i.onBeforeCompile=I0,i.map.anisotropy=4;let t=new qr({depthPacking:yh,map:i.map,alphaTest:i.alphaTest,side:ne});return t.onBeforeCompile=I0,t}var Un=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function _0(i,t,e,n,s){let r=[],o=[],a=[],l=[],A=[],c=[],h=new F;function u(p,m,d,g,I,_){let x=r.length/3,y=m0[i],E=new _t(16774893),C=y.length;for(let v=0;v<=2*C;v++){let M=v>>1,B=!(v%2),b=B?M===0?0:M===C?1:(y[M-1]+y[M])/2:y[M],S=p+8*(g?1-b:b),T=_*31+M,Q=B?T-1:T,N=(Un(T)+Un(Q))*.5,U=I?.022:.057,L=I?-.095:.28+d*.66,z=(d?.24:0)+.1*N,G=n(S),k=s(S)+L,Z=6.28*Un(T+152);for(let j of[0,.37,1]){let it=U*(B?.38:-(.52+N*.48)),V=m*it*(j===0?.45:1);A.push(G.elements[0]*V,G.elements[2]*V),h.set(m*k,0,0).applyMatrix4(G),r.push(h.x,h.y+.68+z+2.12*j,h.z),a.push(b,j);let P=(d?.63:.96)*(B?.91:1)*(j===0?.43:1)*(.88+.16*Un(T+89));o.push(E.r*P,E.g*P,E.b*P),l.push(S,Z,j===0?0:j===1?1.27:.75,6.28*Un(Q+152))}}c.push({first:x,s:p,columns:2*C})}function f(){if(!c.length)return;let p=new Qt;for(let[I,_,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",l,4],["relief",A,2]])p.setAttribute(I,new pt(_,x));let m=new Ht(new Uint16Array(c.length*2*m0[i].length*12),1).setUsage(qe);p.setIndex(m);let d=new Wt(p,t);d.customDepthMaterial=e,d.frustumCulled=!0;let g;return d.updateCrowd=I=>{let _=Math.floor(I/8);if(g===_)return;if(g!==void 0&&!c.some(({s:E})=>Math.abs(E/8-g)<=5!=Math.abs(E/8-_)<=5)){g=_;return}g=_;let x=0,y=m.array;for(let{first:E,s:C,columns:v}of c){let M=Math.abs(C/8-_)<=5,B=M?v:8;for(let b=0;b<B;b++){let S=E+3*Math.round(b*v/B),T=E+3*Math.round((b+1)*v/B),Q=M?1:2;for(let N=0;N<2;N+=Q)y[x++]=S+N,y[x++]=T+N,y[x++]=T+N+Q,y[x++]=S+N,y[x++]=T+N+Q,y[x++]=S+N+Q}}p.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},d}return{add:u,finish:f}}var C0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function E0(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=[],A=[],c=new F;function h(f,p){let m=f/8+p*113,d=l.length,g=3+Math.floor(Un(m)*3),I=C0.map((x,y)=>y);for(let x=I.length-1;x>0;x--){let y=Math.floor(Un(f*3+x)*(x+1));[I[x],I[y]]=[I[y],I[x]]}let _=.65+Un(m+159)*1.3;for(let x=0;x<g;x++){let y=I[(p<0?0:6)+x],[E,C,v,M]=C0[y],B=m*29+x,b=f+_+x*.78+(x>=2?1.32:0)+.11*Un(B),S=t(b),T=e(b),Q=.89+.17*Un(B+99),N=Q*(C-E)/(M-v),U=.42+.21*Un(B+9),L=6.28*Un(B+88),z=p<0,G=n.length/3;for(let k=0;k<3;k++){let Z=k*.5,j=(Z-.5)*N;for(let it=0;it<3;it++){let V=it*.5,P=.07+p*j*U+(k===1?-.046:.042)-.037*V;c.set(p*(T+P),0,p*j*Math.sqrt(1-U*U)).applyMatrix4(S),n.push(c.x,c.y+.84+Q*V,c.z),s.push((E+(C-E)*(z?1-Z:Z))/1254,1-(M-(M-v)*V)/1254);let H=[.35,.92,1.03][it]*(k===1?1:.85)*(.86+.14*Un(B+75));r.push(H,H*.96,H*.91),o.push(0,0);let $=[1,7,8].includes(y);if(a.push(b,L,V*($?.23:1.05),L+.4),k&&it){let q=G+3*k+it;l.push(q-4,q-1,q,q-4,q,q-3)}}}}A.push({s:f,first:d,end:l.length})}function u(){if(!A.length)return;let f=new Qt;for(let[d,g,I]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])f.setAttribute(d,new pt(g,I));f.setIndex(l);let p=new Wt(f,i);p.customDepthMaterial=i.userData.cheerDepth;let m;return p.updateCrowd=d=>{let g=Math.floor(d/8)*8;if(m===g)return;m=g;let I=f.index.count,_=0;for(let x of A)Math.abs(x.s-g)<=64&&(I=Math.min(I,x.first),_=x.end);p.visible=_>I,f.setDrawRange(I,Math.max(0,_-I))},p}return{add:h,finish:u}}import{frontGrid as MB}from"./start-grid.js";function y0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],l=[],A=[],c=(x,y,E)=>new F(x,y,E),h=(x,y,E)=>c(Math.cos(x)*y,E,Math.sin(x)*y);function u(x,y,E,C,v=1){o.push(x.x,x.y,x.z),l.push(y,1-E),a.push(C,C*v,C*(v===1?1.04:.85))}let f=n?.75:.5;function p(x,y,E,C,v){let M=y.clone().sub(x).normalize(),B=M.clone().cross(c(0,0,1)).normalize(),b=M.clone().cross(B);for(let S=0;S<=v;S++){let T=S/v*2*Math.PI,Q=B.clone().multiplyScalar(Math.cos(T)).addScaledVector(b,Math.sin(T)),N=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),U=f+.011+.228*S/v,L=o.length/3;u(x.clone().addScaledVector(Q,E),U,.99,N*.71),u(y.clone().addScaledVector(Q,C),U,.52,N),S&&A.push(L-2,L,L-1,L,L+1,L-1)}}let m=c(0,-.015,0),d=c(e?.012:.048,e?.975:.83,e?0:.014);p(m,d,n?.017:.024,.004,t?5:8);function g(x,y,E,C,v,M,B){let b=y.clone().sub(x).normalize(),S=h(C+Math.PI*.5,E,0).applyAxisAngle(b,v),T=M%2*.5+.008,Q=T+.484,N=M===2?.508:.008,U=N+.484,L=o.length/3,z=r()>.5;for(let[G,k,Z,j]of[[x,-1,U,.56],[x,1,U,.64],[y,-1,N,1],[y,1,N,1.14]])u(G.clone().addScaledVector(S,k),z===(k===1)?T:Q,Z,B*j,e?1.04:.98);A.push(L,L+1,L+2,L+2,L+1,L+3)}let I=e?t?36:55:t?30:46;for(let x=0;x<I;x++){let y=(x+r()*.77)/I,E=x*2.39996+r()*.52,C=e?(i===0?.135:.265)+y*(i===0?.82:.69):.23+y*.55,v=m.clone().lerp(d,C/d.y),M=(.8+.29*r())*(e?.5*(1-.91*y):.54*Math.sqrt(1-(y-.34)**2*1.7)),B=e?.015+.08*r()+.07*y:.055+.2*r()+.064*y,b=v.clone().add(h(E,M,Math.min(1.014-C,B))),S=v.distanceTo(b),T=1+.23*Math.sin(x*7.82+i),Q=(e?.43:.39)*S*(t?1.18:1)*T,N=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*y)*(.84+r()*.4);x%(t?5:3)===0&&p(v,v.clone().lerp(b,.67),e?.006:.011,.002,t?3:4);let L=(r()-.5)*1.45;g(v,b,Q,E,L,N,U),(!t||x%3!==0)&&g(v,b,Q*.9,E,L+1.44,N,U*.9)}let _=new Qt;for(let[x,y,E]of[["position",o,3],["uv",l,2],["color",a,3]])_.setAttribute(x,new pt(y,E));return _.setIndex(A),_.computeVertexNormals(),_.computeBoundingSphere(),_}function v0(i,t){let e=new Ze({map:i,vertexColors:!0,side:ne,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
`+n.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vec3 radial = mat3(instanceMatrix)*vec3(position.x,.06,position.z);
      float sunlight = smoothstep(-.6,.93,dot(normalize(radial),normalize(vec3(-20.,15.,14.))));
      float sky = smoothstep(.05,.95,position.y);
      float direct = sunlight * (weather > .5 ? .42 : 1.);
      vColor.rgb *= vec3(.32,.38,.48) + vec3(.23,.23,.26)*sky
                      + vec3(1.26,1.11,.85)*direct;
      if (weather < 1.5 && (uv.x < .5 || uv.y > .5))
        vColor.rgb *= vec3(1.09 + sunlight*.27,1.,.84);
    `),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 habit = fract(instanceMatrix[3].xz * vec2(.319,.237)) - .5;
      float crownHeight = smoothstep(.18,.94,position.y);
      transformed.xz *= 1. + habit*.37*crownHeight;
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Kn,n.uniforms.crosswind=Yi,n.vertexShader=`uniform float treeTime,crosswind;
`+n.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          if (uv.x < .5 || uv.y > .5) {
            float tip = smoothstep(.1,.98,fract(uv.y*2.));
            vec2 root = instanceMatrix[3].xz;
            float phase = dot(root,vec2(.17,.073));
            float gust = sin(treeTime*1.82+phase);
            float ripple = sin(treeTime*4.24+phase+position.y*12.);
            float bend = tip*(.6+position.y)*(.005*gust+.002*ripple+.006*crosswind);
            // Project world wind onto the equally scaled horizontal tree axes.
            transformed.xz += bend*normalize(vec2(instanceMatrix[0].x,instanceMatrix[2].x));
          }
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function B0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function M0(){let e=new Float32Array(131072);function n(o,a,l,A,c,h,u){let f=Math.abs(l);for(let p=0;p<=f;p++){let m=p/f,d=o+Math.sign(l)*p,g=a+A*m+c*4*m*(1-m),I=h*(1-.53*m),_=u*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-I*3));x<=Math.min(255,g+I*3);x++){let y=(x-g)/I;e[x*512+d]+=_*(1-1.65*y*y)*Math.exp(-y*y)}}}for(let o of[-1,1]){let a=256+o*111;for(let[l,A,c,h,u,f]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,l+o*3,-o*A,c+o*6,h,u,f)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),l=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,l);s[o*4]=128+a*A,s[o*4+1]=128+l*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Re(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Fe,r.magFilter=ce,r.needsUpdate=!0,r}function S0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let c=0;c<256;c+=4)e.fillRect(c,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let l=e.createLinearGradient(0,0,0,128);l.addColorStop(0,"#080d2544"),l.addColorStop(.17,"#00000000"),l.addColorStop(.48,"#ffffff14"),l.addColorStop(.8,"#11132516"),l.addColorStop(1,"#11132565"),e.fillStyle=l,e.fillRect(0,0,256,128),e.restore()}),t}var Sv=new F(0,-1,0),wv=new ye(1,0,0,0);function w0(i,t){return i.setFromUnitVectors(Sv,t).multiply(wv)}function T0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let l=0;l<256;l++)for(let A=0;A<512;A++){let c=(l*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[c+1]-128)*.88+(r[c]-128)*.25-(255-r[c+2])*.55,p=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(l>>1&1))%3===0&&l%2===0,m=u+h*10+((A+l)%3===0?5:-2)-(p?35:0);s[c]=m>0?255:10,s[c+1]=m>0?253:16,s[c+2]=m>0?242:34,s[c+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let l of[-1,1])e.beginPath(),e.moveTo(256+l*34,0),e.quadraticCurveTo(256+l*52,50,256+l*106,72),e.lineTo(256+l*106,255),a();for(let l of[151,221,291])e.beginPath(),e.moveTo(l,169),e.quadraticCurveTo(l+35,176,l+70,169),a();for(let l of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(l,185,64,46);e.shadowBlur=0;for(let l of[12,237,251])e.beginPath(),e.moveTo(0,l),e.lineTo(512,l),a();return t}var b0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function R0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(b0[t%b0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function D0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function fu(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
     bare=float(row>=${n.first} && row<=${n.last});`:"bare=1.;";e.customProgramCacheKey=()=>"rider-skin"+s,e.onBeforeCompile=r=>{r.uniforms.riderWeather=t,r.vertexShader=`varying float bare;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s),r.fragmentShader=`varying float bare; uniform float riderWeather;
`+r.fragmentShader.replace("#include <lights_phong_fragment>",`
        #include <lights_phong_fragment>
        float wetSkin=step(.5,riderWeather);
        material.specularColor=mix(material.specularColor,vec3(.043,.039,.035)+wetSkin*.048,bare);
        material.specularShininess=mix(material.specularShininess,29.+wetSkin*22.,bare);
      `).replace("#include <opaque_fragment>",`
        vec3 worldN=transformDirectionByInverseViewMatrix(normal,viewMatrix);
        float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float rim=edge*edge;
        float sky=.5+.5*worldN.y;
        float wrap=1.-abs(dot(worldN,vec3(-.69,.52,.49)));
        // Warm reflected light at the transition to shadow and cooler
        // reflected skylight over curved, upward-facing skin.
        vec3 skin=outgoingLight*(.70+.39*sky);
        skin+=diffuseColor.rgb*vec3(.15,.067,.043)*wrap*wrap*(1.-.6*wetSkin);
        skin+=vec3(.13,.15,.19)*rim*(.22+.78*sky)*(.57+.43*wetSkin);
        outgoingLight=mix(outgoingLight+vec3(.046,.054,.071)*rim*sky,skin,bare);
        #include <opaque_fragment>
      `)}}function kl(i,t,e,n){let s=new Qt,r=i*t,o=e*r,a=(i-1)*t*6,l=o>65535?Uint32Array:Uint16Array,A=new l(e*a),c=0;for(let _=0;_<e;_++)for(let x=1;x<i;x++){let y=_*r+x*t;for(let E=0;E<t;E++){let C=y+E,v=y+(E+1)%t;A[c++]=C-t,A[c++]=C,A[c++]=v,A[c++]=v,A[c++]=v-t,A[c++]=C-t}}s.setIndex(new Ht(A,1));for(let _ of["position","normal","color"]){let x=new Ht(new Float32Array(o*3),3);s.setAttribute(_,x.setUsage(qe))}let{position:h,normal:u,color:f}=s.attributes,p=Array.from({length:e},()=>({})),m=0;function d(_,x,y){if(m===e)throw new RangeError("Limb capacity exceeded");let E=p[m],C=m++*r;return(E.skin!==_||E.kit!==x||E.side!==y)&&(n(f,C,_,x,y),E.skin=_,E.kit=x,E.side=y,cn(f,C,C+r)),C}function g(){m=0}function I(){s.setDrawRange(0,m*a),m&&(cn(h,0,m*r),cn(u,0,m*r))}return{geometry:s,position:h,normal:u,next:d,reset:g,finish:I}}var Q0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function F0(i,t){let e=i?7:12,n=i?Q0.filter((B,b)=>![2,4,6,9,12].includes(b)):Q0,{geometry:s,position:r,normal:o,next:a,reset:l,finish:A}=kl(n.length,e,t,v),c=new Wt(s,new ve({vertexColors:!0,shininess:22,specular:1446673}));c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,c.renderOrder=-4,i||Ul(c,n.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(B,b)=>{let S=b*Math.PI*2/e;return[Math.sin(S),Math.cos(S)]}),u=new Float64Array(n.length*e);for(let B=0;B<n.length;B++){let b=Math.max(0,1-2*Math.abs(n[B][0]-1.5));for(let S=0;S<e;S++)u[B*e+S]=Math.max(0,h[S][1])*b}let f=new F,p=new F,m=new F,d=new F,g=new F,I=new F,_=new F,x=new F,y=new F,E=new F,C=new F;function v(B,b,S){let T=yi(S),Q=0;for(let[N,,,U]of n){let L=Math.max(0,1-Math.abs(N-1.5)*1.6);for(let[,z]of h){let G=Math.max(0,-z)*L,k=u[Q++],Z=U*(1-.38*G-.12*Math.max(0,-z));B.setXYZ(b++,T.r*Z,T.g*Z*(1-.08*k),T.b*Z*(1-.1*k))}}}function M(B,b,S,T,Q,N){let U=a(Q);U||c.position.setFromMatrixPosition(B),f.subVectors(S,b).normalize(),p.subVectors(T,S);let L=p.length();p.normalize(),m.crossVectors(f,p);let z=Math.atan2(m.length(),f.dot(p));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(f.x)>.88&&m.set(0,1,0),m.addScaledVector(f,-m.dot(f))),m.normalize(),d.crossVectors(f,m);let G=Math.tan(z*.5),k=en.clamp(.052*G,.018,.091),Z=k/Math.max(G,1e-6);_.copy(S).addScaledVector(f,-k);for(let j=0;j<n.length;j++){let[it,V,P]=n[j],H=z*Math.max(0,Math.min(it-1,1));g.copy(d).multiplyScalar(Math.cos(H)).addScaledVector(f,Math.sin(H)),it<=1?I.copy(_).addScaledVector(f,(it-1)*(.143-k)):it<2&&G<1e-6?I.copy(S).addScaledVector(f,2*(it-1.5)*k):it<2?I.copy(_).addScaledVector(g,Z).addScaledVector(d,-Z):I.copy(S).addScaledVector(p,k+(L-.013-k)*(it-2));let $=P*.001*N,q=it>=1&&it<=2?Math.min(Z*.85,$):$;for(let st=0;st<e;st++){let[mt,lt]=h[st],Ct=lt<0?q:$,Rt=u[j*e+st];x.copy(I).addScaledVector(m,mt*V*.001*N).addScaledVector(g,lt*Ct+.004*Rt*Rt).applyMatrix4(B).sub(c.position);let Ft=U+j*e+st;r.setXYZ(Ft,x.x,x.y,x.z)}}for(let j=0;j<n.length;j++)for(let it=0;it<e;it++){let V=U+j*e+it;E.fromBufferAttribute(r,j===n.length-1?V:V+e).sub(x.fromBufferAttribute(r,j===0?V:V-e)),C.fromBufferAttribute(r,it===e-1?V+1-e:V+1).sub(x.fromBufferAttribute(r,it===0?V+e-1:V-1)),y.crossVectors(E,C).normalize(),o.setXYZ(V,y.x,y.y,y.z)}}return{mesh:c,add:M,reset:l,finish:A}}var Ye={value:0},N0={value:null};function du(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=Ye,r.uniforms.environmentSky=N0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function U0(i,t,e,n,s,r=!1,o){if(N0.value=s,du(i,`
 if(weather>.5){
  vec3 V=normalize(vViewPosition);
  vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
  float ripple=texture2D(map,vMapUv*vec2(.56,.21)).g;
  float pool=waterFilm;
  vec2 st=vec2(.5+atan(R.x,-R.z)/6.283185,.5+asin(max(0.,R.y))*.3183);
  vec3 sky=texture2D(environmentSky,st+vec2(.012,.05)*(ripple-.17)*(1.-.8*pool),mix(3.5,1.2,pool)).rgb;
  sky=mix(sky,vec3(.88,.94,1.)*dot(sky,vec3(.21,.72,.07)),.49);
  float fresnel=pow(1.-clamp(dot(normal,V),0.,1.),3.);
  float film=(.21+.79*pool)*(.14+.75*fresnel);
  outgoingLight=mix(outgoingLight*.55,sky*sky*.53,film);
    if(weather<1.5){
     vec2 screen=.5+.5*reflectionClip.xy/reflectionClip.w;
     screen+=vec2(grit,ripple-.09)*vec2(.013,.046)*(1.-.72*pool);
     vec4 image=texture2D(wetRiders,screen);
     float amount=(.22+.58*pool)*(.63+.37*fresnel);
     outgoingLight=outgoingLight*(1.-image.a*amount)+image.rgb*amount;
    }
  if(weather>1.5){
   float lane=(canopyUV.x-.5)*${Ki}.;
   float tracks=smoothstep(.12,.59,abs(abs(lane)-1.41)+ripple*.61);
   float snow=clamp(.22+.58*tracks+.23*smoothstep(2.,3.,abs(lane))+.4*(grain-.12),0.,1.);
   ${o?`
   float distanceAlong=station-trackFocus;
   float wear=texture2D(tyreMarks,vec2(.5+lane/8.,station/128.)).r;
   float nearField=1.-smoothstep(32.,47.,abs(distanceAlong));
   float resolved=1.-smoothstep(.035,.14,fwidth(lane));
   snow*=1.-wear*nearField*resolved*.79;
   `:""}
   outgoingLight=mix(outgoingLight,vec3(.76,.84,.95)*(.61+ripple+grain*.47),snow);
  }
 }`,"#include <envmap_fragment>"),o){let l=i.onBeforeCompile;i.onBeforeCompile=function(A,c){l.call(this,A,c),A.uniforms.tyreMarks=o.texture,A.uniforms.trackFocus=o.focus,A.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let l of a)du(l,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let l of[n.leaf0,n.grove,n.crown0].filter(Boolean))du(l,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function P0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ze({map:new un(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function O0(i){let t=new Ht(new Float32Array(1920),3).setUsage(qe),e=new Qt;e.setAttribute("position",t);let n=new Kr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new $o(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(f,p)=>Math.abs(Math.sin(29.351*p)*2187.113)%1),o=0,a=0,l=0,A=1;function c(f){if(o=0,!f.weather)return;let p=f.weather===2;n.size=p?.038:.021,n.opacity=p?.72:.44,a=f.time*3,l=f.p.s,A=f.rear?-1:1}function h(f,p,m){if(o===t.count||f.v<1.5||f.finish)return;let d=A*(f.s-l);if(d<-.6||d>18)return;let g=p.elements,I=g[8],_=g[9],x=g[10],y=g[12]+.51*I,E=g[13]+.51*_,C=g[14]+.51*x,v=Math.cos(m),M=Math.sin(m),B=1.35+Math.min(f.v,18)*.34,b=Math.min(f.id?25:100,Math.floor(f.v*(f.id?2.6:10)),t.count-o);for(let S=0;S<b;S++){let T=(S*7+f.id*29)%1020,Q=(a+r[T])%1/3,N=.04+Q*B*r[T+1],U=Q*(r[T+2]-.5)*1.95,L=Q*(1.7+r[T+3]*1.9-4.905*Q);t.setXYZ(o++,y+v*U+I*N,E+L+_*N,C-M*U+x*N)}}function u(){s.visible=o>0,e.setDrawRange(0,o),o&&cn(t,0,o)}return{reset:c,add:h,finish:u}}function bv(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}var L0=new WeakSet;function G0(i){if(i.transparent||L0.has(i))return;L0.add(i);let t=i.onBeforeCompile,e=i.customProgramCacheKey();i.customProgramCacheKey=()=>e+"-rider-mask",i.onBeforeCompile=function(n,s){t.call(this,n,s),n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)}}function k0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new Bt},speed:{value:0},flow:{value:new F},weather:Ye},s=new De({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
 // Reject samples landing on a rider, including partially covered edges.
 vec3 scenery(vec2 uv,vec3 fallback){
  vec4 tap=texture2D(frame,uv);
  return mix(fallback,tap.rgb,smoothstep(.6,1.,tap.a));
 }
 vec3 glare(vec2 uv){vec3 v=texture2D(frame,uv).rgb;return max(v-.77,0.);}
 void main(){
 vec2 r=st-vec2(.5,.54);
 vec4 centre=texture2D(frame,st);
 vec3 c=centre.rgb;
 float outer=smoothstep(.2,.6,length(r))*smoothstep(.1,.34,abs(r.x));
 vec2 offset=outer*speed*clamp(flow.xy+r*flow.z,vec2(-.55),vec2(.55))*.016;
 if(centre.a>.99 && dot(offset,offset)>.00015*.00015){
  c=(c*2.+scenery(st+offset,c)+scenery(st-offset,c)
     +scenery(st+offset*2.,c)+scenery(st-offset*2.,c))/6.;
 }
 vec2 d=texel*3.;
 c+=.16*(glare(st+d)+glare(st-d)+glare(st+vec2(-d.x,d.y))+glare(st+vec2(d.x,-d.y)));
 c=(c-.43)*1.057+.43;
 c+=vec3(-.007,.007,.021)*(1.-c)+vec3(.024,.003,-.024)*c*float(weather<.5);
 c*=1.-.22*dot(r,r);
 gl_FragColor=vec4(c,1.);
 }`}),r=new Wt(new fn(2,2),s),o=new Gi;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(l,A,c,h,u)=>{bv(n.flow.value,A,c,h,u);let{width:f,height:p}=i.domElement;(!e||e.image.width!==f||e.image.height!==p)&&(e?.dispose(),e=n.frame.value=new ta(f,p),e.magFilter=e.minFilter=ce,n.texel.value.set(1/f,1/p)),n.speed.value=a.matches?0:l,i.copyFramebufferToTexture(e),i.render(r,o)}}var z0=i=>i?14:32,Tv=i=>i?12:20;function H0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function V0(i,t){let e=new Uint8Array(160),n=z0(t),s,r;function o(l,A){e[l-i+(A>0?1:0)]=1}function a(l,A,c,h,u){let f=l>0?1:0;for(let p=i;p<i+160;p+=2){let m=p-i+f;if(!e[m])continue;let d=(p-A)/2*c;if((d+c+3)*3>=h.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let g=1/0,I=1/0,_=1/0,x=-1/0,y=-1/0,E=-1/0,C=H0(Math.imul(p+f+43,1655298541)),v=.5+.5*Math.sin(p*.52+l*1.8);for(let B=0;B<n;B++){let b=C()<.48?0:C()<.7?1:2,S=b?C():.43+.57*C(),T=C(),Q=d+b,N=Q+(S>T?1:c),U=Q+c+1,L=1-Math.max(S,T),z=Math.abs(S-T),G=Math.min(S,T),k=(m*n+B)*8;for(let V=0;V<3;V++)s[k+V]=h[3*Q+V]*L+h[3*N+V]*z+h[3*U+V]*G;let Z=(b===0?.085+.065*S:.16+.12*v)*(.56+C()*.96),j=C()*Math.PI*2,it=1.34*Z;g=Math.min(g,s[k]-it),x=Math.max(x,s[k]+it),I=Math.min(I,s[k+1]-.095*Z),y=Math.max(y,s[k+1]+1.09*Z),_=Math.min(_,s[k+2]-1.03*Z),E=Math.max(E,s[k+2]+1.03*Z),s[k+3]=Z,s[k+4]=Math.cos(j),s[k+5]=Math.sin(j),s[k+6]=(u[Q*3+1]*L+u[N*3+1]*z+u[U*3+1]*G)*(.76+.48*C()),s[k+7]=C()*.55+.26*v}let M=6*m;r[M]=g,r[M+1]=I,r[M+2]=_,r[M+3]=x,r[M+4]=y,r[M+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function K0(i){let t=new Ws,e=H0(20975),n=[],s=[],r=[],o=i?7:13;for(let I=0;I<o;I++){let S=function(T,Q){let N=E+(.1*T+.9*T*T)*v;for(let U of[-1,1])n.push(x*N-y*U*Q,C*T,y*N+x*U*Q),s.push(T,b*(U<0?.92:1.08))},_=I*2.39996,x=Math.cos(_),y=Math.sin(_),E=.49*Math.sqrt(e()),C=.54+.64*e(),v=.14+.39*e(),M=(i?.047:.035)*(.72+.55*e()),B=n.length/3,b=.69+.48*e();S(0,M),S(.55,M*.65),n.push(x*(E+v),C,y*(E+v)),s.push(1,b),r.push(B,B+1,B+2,B+2,B+1,B+3,B+2,B+3,B+4)}t.setIndex(r),t.setAttribute("position",new pt(n,3)),t.setAttribute("leaf",new pt(s,2));let a=Tv(i),l=2*z0(i)*8,A=new qs(new Float32Array(l*(a/2+6)),8);A.setUsage(qe),t.setAttribute("root",new Ln(A,4,0)),t.setAttribute("aspect",new Ln(A,4,4));let c=new De({uniforms:{weather:Ye,clock:Kn,wind:Yi},side:ne,vertexShader:`
    attribute vec2 leaf;
    attribute vec4 root,aspect;
    uniform float weather,clock,wind;
    varying vec3 tone;
    void main(){
     vec4 anchor=modelViewMatrix*vec4(root.xyz,1.);
     float fade=1.-smoothstep(${i?"8.,13.":"13.,21."},-anchor.z);
     vec3 p=position;
     p.xz=mat2(aspect.x,aspect.y,-aspect.y,aspect.x)*p.xz;
     float gust=sin(clock*1.82+dot(root.xz,vec2(.17,.073)));
     p.x+=(.095*gust+.21*wind)*leaf.x*leaf.x;
     p.y=p.y*fade-.095;
     vec3 green=mix(vec3(.075,.115,.027),vec3(.31,.29,.09),aspect.w);
     vec3 dry=mix(green,vec3(.47,.42,.19),.34*leaf.x);
     if(weather>1.5){dry=mix(dry,vec3(.72,.81,.91),.78*leaf.x);p.y*=.69;}
     else if(weather>.5)dry*=.64;
     tone=dry*aspect.z*leaf.y*(.19+1.09*leaf.x);
     gl_Position=projectionMatrix*(anchor+modelViewMatrix*vec4(p*root.w,0.));
    }`,fragmentShader:`
     varying vec3 tone;
     void main(){
       gl_FragColor=vec4(tone,1.);
       #include <colorspace_fragment>
     }`}),h=new Wt(t,c);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),f=l/2,p=-1,m,d=0;function g(I,_,x,y){let E=Math.floor(_/2),C=E!==p||m!==x;if(C){p=E,m=x;let M=E-(x?a/2:5),B=E+(x?5:a/2),b=d;d=0;for(let S=Math.max(0,M);S<=B;S++){let T=I.get(Math.floor(S/80)),Q=T?.grassRows;if(Q)for(let N=0;N<2;N++){let U=S%80*2+N,L=U*f;if(!Q[L+3])continue;let z=u[d++];z.source=Q,z.bounds=T.grassBounds,z.offset=L,z.box=U*6}}for(let S=d;S<b;S++)u[S].source=u[S].bounds=null}for(let M=0;M<d;M++){let B=u[M],b=!y||!B.bounds||!Ma(B.bounds,B.box,y.planes);B.visible!==b&&(B.visible=b,C=!0)}if(!C)return;let v=0;for(let M=0;M<d;M++){let{visible:B,source:b,offset:S}=u[M];if(B)for(let T=S;T<S+f;T++)A.array[v++]=b[T]}h.visible=v>0,t.instanceCount=v/8,v&&(A.clearUpdateRanges(),A.addUpdateRange(0,v),A.needsUpdate=!0)}return{mesh:h,update:g}}function Y0(i,t,e,n,s,r){return e?.roadY(n,s,r)??i.get(t-1)?.roadY(n,s,r)??i.get(t+1)?.roadY(n,s,r)??e?.roadY(n-8,s,r)??e?.roadY(n+8,s,r)}function W0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=e.get(n),r=2*Math.floor(t/2),{x:o,z:a}=i.position,l=Math.sin(i.rotation.y),A=Math.cos(i.rotation.y),c=i.rotation.x;for(let h=0;h<5;h++){let u=.51*Math.cos(c),f=u*l,p=u*A,m=Y0(e,n,s,r,o-f,a-p),d=Y0(e,n,s,r,o+f,a+p);if(m==null||d==null)break;let g=Math.atan2(m-d,2*u);i.position.y=.5*(m+d);let I=Math.abs(g-c);if(c=g,I<5e-4)break}c!==i.rotation.x&&(i.rotation.x=c)}function pu(i,t,e){let n=t*3;function s(r,o,a,l,A){let c=l-i[r],h=A-i[r+2],u=i[o]-i[r],f=i[o+2]-i[r+2],p=i[a]-i[r],m=i[a+2]-i[r+2],d=u*m-f*p;if(Math.abs(d)<1e-8)return;let g=(c*m-h*p)/d,I=(u*h-f*c)/d;if(g>=-1e-6&&I>=-1e-6&&g+I<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+I*(i[a+1]-i[r+1])}return(r,o,a)=>{let l=(r-e)/2;for(let A=Math.max(0,l-2);A<=l+1&&(A+1)*n<i.length;A++)for(let c=0;c<t-1;c++){let h=A*n+3*c,u=h+n,f=s(h,u,u+3,o,a)??s(h,u+3,h+3,o,a);if(f!==void 0)return f}}}import{road as SB}from"./race.js";function q0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let l=0;l<o.length;l+=3){let A=o[l],c=o[l+1],h=o[l+2],u=A%t,f=Math.floor(A/t),p=c%t,m=Math.floor(c/t),d=h%t,g=Math.floor(h/t),I=(m-f)*(d-u)-(p-u)*(g-f);if(I===1)continue;let _=Math.min(u,p,d),x=Math.max(u,p,d),y=Math.min(f,m,g),E=Math.max(f,m,g);for(let C=y;C<=E;C++)for(let v=_;v<=x;v++){let M=(C-f)*(d-u)-(v-u)*(g-f),B=(m-f)*(v-u)-(p-u)*(C-f);if(M<0||B<0||M+B>I)continue;let b=C*t+v,S=i[A]+(M*(i[c]-i[A])+B*(i[h]-i[A]))/I;s[2*b+a]=Math.round((S-i[b])*16)}}}return e&&(r(e,0),r(n,1)),s}var gu=2310,mu=5500,Iu=3850;function Cu(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?Iu:gu}.,d);
  float farWeight=smoothstep(4640.,${mu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var J0=Cu(!1);function X0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let l=o-1;l<=o+1;l++)e.add(n(a,l))}return(s,r)=>e.has(n(s,r))}function Z0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let l=t[a],A=t[a+1],c=t[a+2],h=Math.min(l%e,A%e,c%e),u=Math.floor(Math.min(l,A,c)/e);if(Math.max(l%e,A%e,c%e)-h!==1||Math.floor(Math.max(l,A,c)/e)-u!==1||!(h+u&1)||!r(h+n,u+s))continue;let f=h+u*e,p=o[f];p===-1?o[f]=a:(t[p]=f,t[p+1]=f+e,t[p+2]=f+e+1,t[a]=f,t[a+1]=f+e+1,t[a+2]=f+1)}for(let a=0;a<e-1;a++)for(let l=0;l<e-1;l++){if(!(l+a&1)||r(n+l,s+a))continue;let A=6*(a*(e-1)+l),c=a*e+l;i[A+2]=c+1,i[A+3]=c+e}}var cr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,l=0,A=0,c=0;for(s&1?a=l=A=e:r=o=c=e;(s>>=1)>1;){let u=r+a>>1,f=o+l>>1;s&1?(a=r,l=o,r=A,o=c):(r=a,o=l,a=A,l=c),A=u,c=f}let h=n*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=l}}createTile(t){return new xu(t,this)}},xu=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let l=a*4,A=n[l+0],c=n[l+1],h=n[l+2],u=n[l+3],f=A+h>>1,p=c+u>>1,m=f+p-c,d=p+A-f,g=(r[c*s+A]+r[u*s+h])/2,I=p*s+f,_=Math.abs(g-r[I]);if(o[I]=Math.max(o[I],_),a<e){let x=(c+d>>1)*s+(A+m>>1),y=(u+d>>1)*s+(h+m>>1);o[I]=Math.max(o[I],o[x],o[y])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function l(f,p,m,d,g,I){let _=f+m>>1,x=p+d>>1;Math.abs(f-g)+Math.abs(p-I)>1&&s[x*e+_]>t?(l(g,I,f,p,_,x),l(m,d,g,I,_,x)):(n[p*e+f]=n[p*e+f]||++r,n[d*e+m]=n[d*e+m]||++r,n[I*e+g]=n[I*e+g]||++r,o++)}l(0,0,a,a,a,0),l(a,a,0,0,0,a);let A=new Uint16Array(r*2),c=new Uint32Array(o*3),h=0;function u(f,p,m,d,g,I){let _=f+m>>1,x=p+d>>1;if(Math.abs(f-g)+Math.abs(p-I)>1&&s[x*e+_]>t)u(g,I,f,p,_,x),u(m,d,g,I,_,x);else{let y=n[p*e+f]-1,E=n[d*e+m]-1,C=n[I*e+g]-1;A[2*y]=f,A[2*y+1]=p,A[2*E]=m,A[2*E+1]=d,A[2*C]=g,A[2*C+1]=I,c[h++]=y,c[h++]=E,c[h++]=C}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:A,triangles:c}}};var _u=new Map;function j0(i,t,e=t===65?55:90){_u.has(t)||_u.set(t,new cr(t));let n=_u.get(t).createTile(i);Eu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=c=>s[c*2]+t*s[c*2+1];function l(c,h){return c<t&&h<t||c>=t*(t-1)&&h>=t*(t-1)?Math.abs(c-h):c%t===h%t&&(c%t===0||c%t===t-1)?Math.abs(c-h)/t:0}function A(c,h,u){if(l(c,h)>1){let f=(c+h)/2;A(c,f,u),A(f,h,u)}else l(h,u)>1?A(h,u,c):l(u,c)>1?A(u,c,h):o.push(c,h,u)}for(let c=0;c<r.length;c+=3)A(a(r[c]),a(r[c+1]),a(r[c+2]));return new Uint16Array(o)}function Eu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let l=1;l<e.length;l++)e[l]>e[s]&&(s=l);let r=-1,o=t*.6,a=n===65?4:2;for(let l=a;l<n-a;l++)for(let A=a;A<n-a;A++){let c=l*n+A,h=e[c];if(h<1500||h<e[c+1]||h<=e[c-1]||h<e[c+n]||h<=e[c-n])continue;let u=h-Math.max(e[c-a],e[c+a],e[c-n*a],e[c+n*a]);u>o&&(o=u,r=c)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}import{unpack as Rv}from"./packed.js";var Bo={value:null};async function $0(){if(Bo.value)return;let i;try{if(i=new Uint8Array(await Rv("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Re(i,i.length===2?1:256,i.length===2?1:2048,an);t.wrapS=t.wrapT=Oe,t.magFilter=ce,t.minFilter=Fe,t.generateMipmaps=!0,t.needsUpdate=!0,Bo.value=t}var tg=`
  float reliefHeight=(.007*grit+.004*(scan.r-.08)-.002*repair);
  vec3 dxRoad=dFdx(-vViewPosition),dyRoad=dFdy(-vViewPosition);
  vec3 across=cross(dyRoad,normal),along=cross(normal,dxRoad);
  float area=dot(dxRoad,across);
  vec3 tilt=(dFdx(reliefHeight)*across+dFdy(reliefHeight)*along)*sign(area)/max(abs(area),.00001);
  normal=normalize(normal-clamp(tilt,vec3(-.13),vec3(.13))*mix(1.,.42-.33*waterFilm,step(.5,weather)));
  specularStrength*=mix(.36+.58*polish+.32*repair,1.12,waterFilm);
`;function zl(i,t,e){return`
    float station=canopyUV.y*640.;
    float x=abs(${t}.x*5.);
    float circular=1.-smoothstep(26.,34.,abs(station-16010.));
    float grain=texture2D(${i},${t}*.22).r;
    // Slowly shift the aggregate and longitudinal cracks across the lane.
    // Tap a second scale for broken stone and flecks in the old paint.
    vec2 pavement=${t}+vec2(.053*sin(.23*station)+.021*sin(.51*station),0.);
    vec3 scan=texture2D(${i},pavement,-.28).rgb;
    float stone=texture2D(${i},pavement.yx*1.73+.36,-.35).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    float track=abs(abs(x-1.76+.09*sin(.19*station))-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,vec2(.5+${t}.x*.625+.026*sin(station*.127),station/64.)).rg;
    float repair=wear.r*(1.-circular);
    float basin=wear.g+.091*polish-.16*repair+.10*grit;
    float waterFilm=step(.5,weather)*smoothstep(.56,.78,basin);
    vec3 pavementColor=scan*(.94+1.55*grain+grit*1.26-.19*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    pavementColor*=1.+.29*(wear.g-.5);
    pavementColor=roadPaint(pavementColor,grain);

    // Integrate thin stripes over the projected pixel footprint so their
    // edges and the gaps between dashes don't flash as they recede.
    float px=max(.006,fwidth(x));
    float py=max(.008,fwidth(station));
    float edge=clamp((.055-abs(x-3.46))/px+.5,0.,1.)*min(1.,.11/px);
    float centre=clamp((.052-x)/px+.5,0.,1.)*min(1.,.104/px);
    float dash=clamp((1.-abs(mod(station-1.,4.)-2.))/py+.5,0.,1.);
    dash=mix(dash,.5,smoothstep(1.,4.,py));
    float ring=clamp((.275-abs(mod(station-.725,2.)-1.))/py+.5,0.,1.);
    ring=mix(ring,.275,smoothstep(.5,2.,py));
    float line=max(centre*dash*(1.-circular),edge*mix(1.,ring,circular));
    float pigment=clamp(.55+grain+grit*.83,.22,.9);
    pavementColor=mix(pavementColor,vec3(.88,.875,.84),line*pigment);
    float shoulder=smoothstep(3.28,3.83,x+grain*.56+grit*.16)*(1.-circular);
    ${e}=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder);
  `}import{places as Dv,at as Mo,roadXZ as Qv,direction as Fv,section as Lv,verge as yu,shoulder as eg}from"./race.js";var Hl=new Map;for(let i of Object.values(Dv.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),l={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,c=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-A)/32);h<=Math.floor((t+A)/32);h++)for(let u=Math.floor((e-c)/32);u<=Math.floor((e+c)/32);u++){let f=h*65536+u;Hl.has(f)||Hl.set(f,[]),Hl.get(f).push(l)}}function ng(i,t,e){let n=Hl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),l=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+l*l<(e+.8)**2)return!1}return!0}var Qa=new Map;for(let i=0;i<=65e3;i+=4){let t=Mo(i,0),e=Mo(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);Qa.has(n)||Qa.set(n,[]),Qa.get(n).push(t,e,i)}function vu(i,t,e){if(!ng(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=Qa.get(r*65536+o);if(a)for(let l=0;l<a.length;l+=3){let A=i-a[l],c=t-a[l+1];if(A*A+c*c<(7+e)**2)return!1}}return!0}function ig(i){let t=i.elements,e=t[12],n=t[14];if(!ng(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let l=Qa.get(o*65536+a);if(l)for(let A=0;A<l.length;A+=3){let c=e-l[A],h=n-l[A+1];if(!(c*c+h*h>225))for(let u=l[A+2];u<l[A+2]+4&&u<65e3;u+=2){let f=e-Mo(u+2,0),p=n-Mo(u+2,1),m=c-f,d=h-p,g=Math.min(1,Math.max(0,(c*m+h*d)/Math.max(1e-9,m*m+d*d))),I=c-g*m,_=h-g*d,x=Math.hypot(I,_),y=Math.abs(I*t[0]+_*t[2])+Math.abs(I*t[4]+_*t[6])+Math.abs(I*t[8]+_*t[10]);if(x*x<=y+x*(Math.max(eg(u),eg(u+2))+.05))return!1;c=f,h=p}}}return!0}function sg(i,t,e,n){if(Mo(i)<1280)return;let s={};for(let r=i;r<Math.min(65e3,i+160);r+=8){let o=Lv(r);if(yu[o+5]!==1)for(let a of[-1,1]){let l=o+(a>0?2:0);if(yu[l]>=2||yu[l+1]<15)continue;let A=Math.imul(r+a,2654435761)>>>0,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;if(c()>.61+.24*Math.sin(r*.073))continue;Qv(r,s);let h=Mo(r),u=Fv(r),f=Math.cos(u),p=Math.sin(u),m=12+c()*22,d=.56+c()**2*1.7,g=u+.25+c()*.42;for(let I=0;I<(e?4:7);I++){let _=I===0?d:d*(.12+.66*c()**2),x=a*(m-(I===0?0:c()*6)),y=I===0?0:(c()-.5)*11,E=s.x+f*x+p*y,C=s.z-p*x+f*y,v=t(E,C);if(v==null||v<h-.5||!vu(E,C,2.3*_))continue;let M=_*(.47+.55*c());n(E,v-M*.24,C,_*.81,M,_*(1.06+.49*c()),(c()-.5)*.52,g+c()*.41,a*(.1+.44*c()),c()>.5?14806001:12962754)}}}}var Vl=`
vec3 alpineTurf(vec3 base,vec2 metres,float height,float up,float distanceToEye,float storm){
 float blend=smoothstep(1330.,1670.,height)*(1.-smoothstep(44.,155.,distanceToEye));
 if(blend<=0. || storm>1.5)return base;
 vec2 p=mat2(.8,.6,-.6,.8)*metres+vec2(.31,-.48)*height;
 vec2 bed=texture2D(pastureMap,p/37.,-.35).rg-.502;
 vec2 blade=texture2D(pastureMap,(mat2(.6,-.8,.8,.6)*metres+height*vec2(-.52,.31))/6.7,-.35).rg-.502;
 float bare=1.-smoothstep(.54,.91,up+.34*bed.r+.23*blade.r);
 float shade=mix(1.46*blade.r+1.12*bed.r,1.42*blade.g+1.33*bed.g,bare);
 vec3 turf=base*vec3(.88,1.09,.79);
 vec3 outcrop=mix(base,vec3(.16,.155,.145),.65);
 vec3 detail=mix(turf,outcrop,bare)*clamp(1.+shade,.29,1.87);
 return mix(base,detail,blend*(storm>.5?.7:.93));
}
`;function rg(i,t,e,n,s){let r=192/(n-1);function o(a,l){let A=t*192+a*r,c=e*192+l*r,h=s(A-r,c),u=s(A+r,c),f=s(A,c-r),p=s(A,c+r),m=h==null||u==null?0:h-u,d=f==null||p==null?0:f-p,g=1/Math.hypot(m,2*r,d);i.setXYZ(l*n+a,m*g,2*r*g,d*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Kl=`
float bankShadow(vec4 coord,float depth,float storm){
  vec2 edge=abs(coord.xy/coord.w-.5);
  float margin=1.-smoothstep(.31,.49,max(edge.x,edge.y));
  float contrast=storm>.5?.56:1.;
  return contrast*margin*(1.-smoothstep(10.,23.,depth));
}
vec3 cutFace(sampler2D stoneTexture, vec3 base, vec2 groundUV, float height, vec3 bankNormal, float depth, float storm){
  vec3 world=vec3(groundUV.x*9., height, groundUV.y*9.);
  // Project diagonally across the terrain grid. At a sharp corner the
  // averaged vertex normal alone can select a plane edge-on to the face.
  vec3 face=cross(dFdx(world),dFdy(world));
  face*=inversesqrt(max(1e-16,dot(face,face)));
  float up=abs(bankNormal.y);
  float steep=1.-smoothstep(.69,.954,mix(up,abs(face.y),.47));
  float fade=steep*(1.-smoothstep(28.,80.,depth));
  vec2 uv=mat2(.707107,.707107,-.707107,.707107)*world.xz;
  vec2 a=vec2(uv.x,world.y+.16*uv.x)/8.;
  vec2 b=vec2(uv.y,world.y-.22*uv.y)/7.;
  vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);
  if(fade<=0.)return base;
  // Project the fracture scan in the same vertical planes as the stone.
  // One projection dominates on a sheer wall. Explicit gradients keep
  // the grain stable as the camera passes between adjacent triangles.
  vec2 axis=mat2(.707107,.707107,-.707107,.707107)*bankNormal.xz;
  vec2 actual=vec2(face.x-face.z,face.x+face.z);
  vec2 weight=(axis*axis+.08)*min(vec2(1.),actual*actual*2.5);
  float side=smoothstep(.04,.96,weight.x/max(.0001,weight.x+weight.y));
  vec3 band=mix(textureGrad(stoneTexture,a,ax,ay).rgb,
                textureGrad(stoneTexture,b,bx,by).rgb,side);
  float layer=mix(textureGrad(cragMap,a*.43,ax*.43,ay*.43).r,
                  textureGrad(cragMap,b*.52,bx*.52,by*.52).r,side)-.502;
  float split=smoothstep(-.21,.17,layer+.9*(band.g-.074));
  float seam=1.-smoothstep(-.34,-.09,layer);
  vec3 stone=mix(vec3(.084,.085,.091),vec3(.24,.22,.19),split);
  stone*=clamp(.93+1.32*layer+4.2*(band.g-.074),.26,1.83);
  stone*=1.-.36*seam;
  // Snow is applied by the terrain shader after the bare stone blend.
  float exposed=smoothstep(.08,.76,steep+layer*.59);
  return mix(base,stone,fade*(.52+.44*exposed));
}`;function Bu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var So=64;function og(i,t,e,n){return i.length<So||t===e||n*(t.s-e.s)<n*(i[So-1].s-e.s)}function ag(i,t,e,n,s){let r=s?1:0,o=t===e?-1/0:n*(t.s-e.s),a=i.length;for(;a>r&&i[a-1]!==e&&n*(i[a-1].s-e.s)>o;)a<So&&(i[a]=i[a-1]),a--;a<So&&(i[a]=t)}function Mu(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new ee;return Array.from({length:t},(l,A)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,A*16)),original:s,colours:r,index:A}))}function cg(i,t,e){let n=new Ui(i,t,e);n.instanceColor=new In(new Float32Array(e*3),3),n.receiveShadow=!0,n.frustumCulled=!1;let s=[];return n.selectRocks=Su(n,s),n.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);n.visible=s.length>0,n.visible||n.selectRocks(null,null)},n}function Su(i,t){let e=t??Mu(i),n=i.instanceMatrix.array,s=i.instanceColor.array,r=t?new Array(i.instanceMatrix.count):e.slice(),o=new Int16Array(i.instanceMatrix.count);return Bu(i),i.instanceMatrix.setUsage(qe),i.instanceColor.setUsage(qe),(a,l)=>{let A=e.length,c=0,h=A;for(let m=0;m<A;m++)l&&l.intersectsSphere(e[m].sphere)?o[c++]=m:a.intersectsSphere(e[m].sphere)&&(o[--h]=m);i.sunCount=c,i.castShadow=c>0;let u=c+A-h,f=u,p=-1;for(let m=0;m<u;m++){let d=m<c?o[m]:o[A-1-(m-c)],g=e[d];if(r[m]===g)continue;r[m]=g;let{original:I,colours:_,index:x}=g;m<f&&(f=m),p=m;for(let y=0;y<16;y++)n[m*16+y]=I[x*16+y];for(let y=0;y<3;y++)s[m*3+y]=_[x*3+y]}t&&u<i.count&&r.fill(null,u,i.count),i.count=u,p>=f&&(cn(i.instanceMatrix,f,p+1),cn(i.instanceColor,f,p+1))}}function Yl(i){return new qs(new Float32Array(3510*i),i).setUsage(qe)}function Wl(i,t){let e=new Ws;e.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Ln(i,s,r));return e}function ql(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var lr=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),Ag=new F,hg=new F;function lg(i,t,e,n,s,r,o,a,l){let A=i.point(Ag.set(e,n,s)),c=i.point(hg.set(r,o,a));t(A.x,A.y,A.z,c.x,c.y,c.z,l)}function Jl(i,t,e){let n=t.point(Ag.set(0,.344+lr[0][0],-.51+lr[0][1]));for(let s=1;s<lr.length;s++){let[r,o]=lr[s],a=t.point(hg.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<lr.length;s++){let[r,o]=lr[s-1],[a,l]=lr[s];i(0,.344+r,.51+o,0,.344+a,.51+l,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),lg(t,i,0,.94,-.37,0,.95,-.51,.019),lg(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var ug=10,Nv=new F(1,-1,1),Uv=new _t(1646634);function Pv(){let i=Yl(ug),t=new ee,e=new ee,n=new ee,s,r,o=0,a=0,l=null,A=1;function c(m){o=0,t.copy(m.matrixWorldInverse)}function h(m,d,g,I,_){a=m,A=1-en.smoothstep(I,9,15),s=yi(d),r=yi(g),l=_}function u(m,d,g,I,_,x,y,E){l?.segment(m,d,g,I,_,x,y);let C=e.elements,v=i.array,M=C[2]*m+C[6]*d+C[10]*g+C[14],B=C[2]*I+C[6]*_+C[10]*x+C[14];if(M>-.25||B>-.25||o>=i.count)return;let b=o++*ug;v[b++]=C[0]*m+C[4]*d+C[8]*g+C[12],v[b++]=C[1]*m+C[5]*d+C[9]*g+C[13],v[b++]=M,v[b++]=C[0]*I+C[4]*_+C[8]*x+C[12],v[b++]=C[1]*I+C[5]*_+C[9]*x+C[13],v[b++]=B;let S=E===!0?s:E===r?r:Uv;v[b++]=y*A,v[b++]=S.r,v[b++]=S.g,v[b]=S.b}function f(m,d,g){l?.begin(m),n.makeRotationZ(-2*a).scale(Nv),e.multiplyMatrices(t,m).multiply(n),Jl(u,d,g)}function p(m,d,g,I=!1){u(m.x,m.y,m.z,d.x,d.y,d.z,g,I?r:!1)}return{reset:c,select:h,bike:f,limb:p,data:i,get count(){return o}}}function fg(i){let t=Pv(),e=new Ni,n=new ln(i?320:512,i?192:320),s=Wl(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new De({vertexShader:`
   attribute vec3 startPoint,endPoint,albedo;
   attribute float radius;
   varying vec3 tone;
   varying vec2 local;
   varying float halfLen;
   void main(){
    vec2 a=startPoint.xy/-startPoint.z,b=endPoint.xy/-endPoint.z;
    float len=length(b-a);
    vec2 t=len>.00001?(b-a)/len:vec2(1.,0.);
    float z=mix(startPoint.z,endPoint.z,position.x*.5+.5);
    float width=radius/-z;
    vec2 p=position.xy*vec2(len*.5+width,width);
    halfLen=len*.5/max(width,.000001);
    local=p/max(width,.000001);
    vec2 xy=(a+b)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
    gl_Position=projectionMatrix*vec4(xy*-z,z,1.);
    tone=albedo;
   }`,fragmentShader:`
   varying vec3 tone;
   varying vec2 local;
   varying float halfLen;
   void main(){
    vec2 d=vec2(max(abs(local.x)-halfLen,0.),local.y);
    if(dot(d,d)>1.)discard;
    gl_FragColor=vec4(tone*(.38-.13*dot(d,d)),1.);
   }`}),o=new Wt(s,r);o.frustumCulled=!1,e.add(o);function a(A,c){c.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),ql(s,t);let h=A.getRenderTarget(),u=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,c),A.setRenderTarget(h),A.setClearAlpha(u)}function l(A){let c=A.onBeforeCompile;A.onBeforeCompile=function(h,u){c.call(this,h,u),h.uniforms.wetRiders={value:n.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:l}}var wu=512,bu=16,dg=5;function Ov(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new ee().makeBasis(e,n,t).transpose(),r=Yl(dg),o=new ee,a=o.elements,l=0;function A(p,m,d){l=0;let g=bu/wu,I=_=>-g*Math.round((_.x*p+_.y*m+_.z*d)/g);s.setPosition(I(e),I(n),0)}function c(p,m,d,g,I,_,x){let y=r.array,E=l++*dg;y[E++]=a[0]*p+a[4]*m+a[8]*d+a[12],y[E++]=a[1]*p+a[5]*m+a[9]*d+a[13],y[E++]=a[0]*g+a[4]*I+a[8]*_+a[12],y[E++]=a[1]*g+a[5]*I+a[9]*_+a[13],y[E]=x}function h(p,m,d){c(p.x,p.y,p.z,m.x,m.y,m.z,d)}function u(p){o.multiplyMatrices(s,p)}function f(p,m,d){u(p),Jl(c,m,d)}return{field:s,reset:A,data:r,begin:u,segment:c,bike:f,limb:h,get count(){return l}}}function pg(i){let t=Ov(i),e=new ln(wu,wu,{format:ze,depthBuffer:!1}),n=new Ni,s=new Gi;n.background=new _t(0);let r=Wl(t.data,[["ends",4,0],["radius",1,4]]),o=new De({depthWrite:!1,depthTest:!1,blending:jr,blendEquation:rl,blendSrc:pa,blendDst:pa,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/bu},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Wt(r,o);a.frustumCulled=!1,n.add(a);function l(c){ql(r,t),c.setRenderTarget(e),c.render(n,s),c.setRenderTarget(null)}function A(c){let h=c.onBeforeCompile,u=c.customProgramCacheKey();c.customProgramCacheKey=()=>u+"-peloton",c.onBeforeCompile=function(f,p){h.call(this,f,p),f.uniforms.riderMap={value:e.texture},f.uniforms.sunField={value:t.field},f.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+f.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+bu+".+vec2(.5);"),f.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+f.fragmentShader}}return{batch:t,render:l,receive:A}}var gg="vec3(188.,203.,216.)/255.";function Fa(i,t,e=null,n=null){return new De({side:ne,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:Bo,chalkMap:xo,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:Ye},vertexShader:(t?lu:"")+`
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying float outcrop;
    #endif
    uniform float weather;
    void main(){
      vec4 eye=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*eye;
      st=uv;
      ${t?Au:""}
      #ifdef INVERT_T
        st.y=1.-st.y;
      #endif
      vec3 n=normal.y<0.?-normal:normal;
      float light=max(0.,dot(n,normalize(vec3(-.6,.86,.58))));
      vec3 diffuse=vec3(.31,.38,.46)+light*vec3(1.10,.85,.61);
      #ifdef ASPHALT
        tint=diffuse*vec3(.45,.43,.41);
      #else
        diffuse*=color;
        #ifdef GRASS
          outcrop=smoothstep(1870.,2050.,position.y+95.*(1.-n.y));
          float grade=clamp(.95+.18*dot(n,vec3(-.69,.52,.49)),.77,1.12);
          tint=grade*grade*color;
        #else
          tint=diffuse;
        #endif
      #endif
      float d=weather<.5?.00018:weather<1.5?.0016:.0032;
      haze=1.-exp(-d*d*dot(eye.xyz,eye.xyz));
    }`,fragmentShader:(t?hu:"")+`
    uniform sampler2D surface,stoneMap,pavementField;
    uniform float weather;
    varying vec2 st;
    varying vec3 tint;
    varying float haze;
    #ifdef GRASS
      varying float outcrop;
    #endif
    void main(){
      vec3 base;
      #ifdef ASPHALT
        ${t?zl("surface","st","base"):""}
        base*=mix(vec3(1.),vec3(.40,.50,.63),canopyCover());
      #else
        base=texture2D(surface,st).rgb;
        #ifdef GRASS
          base=mix(base*vec3(.72,.84,.67),texture2D(stoneMap,st).rgb,outcrop);
        #endif
        if(weather>1.5)base=vec3(.72,.79,.92)*(.77+.5*base.g);
        else if(weather>.5)base*=.66;
      #endif
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${gg}:vec3(.92,.91,.9),haze),1.);
    }`})}function mg(i){return new De({uniforms:{clouds:{value:i},weather:Ye},side:je,depthWrite:!1,vertexShader:`
     varying vec2 st;
     varying vec3 ray;
     void main(){
       ray=normalize(position);
       st=vec2(.25-uv.x,uv.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     uniform sampler2D clouds; uniform float weather;
     varying vec2 st;
     varying vec3 ray;
     void main(){
       vec3 d=normalize(ray);
       vec3 c=texture2D(clouds,st).rgb;
       float sun=max(0.,dot(d,normalize(vec3(-20.,15.,14.))));
       c=mix(vec3(.89,.89,.88),c,smoothstep(-.12,.28,d.y));
       vec3 overcast=vec3(.66,.72,.79)*(.83+.24*c.g);
       overcast=mix(${gg},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Xl={x:43313.4,z:16197.5,y:1607.4,r:9.8},Ig;function Cg(i,t,e,n,s){let{x:r,y:o,z:a,r:l}=Xl,A=s?48:80;function c(u,f){let p=[],m=[],d=[],g=[];for(let x=0;x<A;x++){let y=2*Math.PI*x/A;for(let E=0;E<u.length;E++){let[C,v,M]=u[E],B=C*Math.cos(y),b=C*Math.sin(y);if(p.push(r+B,o+v-b*.003,a+b),m.push(B/5,b/5),d.push(M,M,M),E){let S=x*u.length+E,T=(x+1)%A*u.length+E;g.push(S-1,T-1,S,T-1,T,S)}}}let I=new Qt;for(let[x,y,E]of[["position",p,3],["uv",m,2],["color",d,3]])I.setAttribute(x,new pt(y,E));I.setIndex(g),I.computeVertexNormals();let _=new Wt(I,f);_.receiveShadow=!0,i.add(_)}Ig??=Fa(e.map,!1),c([[l-.45,.14,2.9],[l,.11,3.4],[l+.04,-.072,1.48],[l+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],Ig),c([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[l-.4,.08,.69]],n),c([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let h=(...u)=>i.shape(...u);for(let u=0;u<13;u++){let f=u*2.4,p=1+Math.sqrt(u)*1.47,m=.9+.36*Math.cos(u*13.23);for(let d=0;d<2;d++)h("leaf"+(2+u%2),9998182,p*Math.cos(f),.86+m*.22,p*Math.sin(f),2.7,m,1,0,f+d*Math.PI*.5)}for(let u of[0,1.52,2.96,4.48])for(let f=0;f<2;f++)h("leaf3",9539432,2*Math.cos(u),2.98,2*Math.sin(u),3.8,5.7,1,0,u+f*Math.PI*.5);for(let[u,f,p,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(f,m,p),t.rotation.set(0,u,0),t.updateMatrix();for(let d of[-.88,.88])h("bar",7765119,d,.65,0,.045,1.28,.045);h("box",15066846,0,1.42,0,3.34,.87,.09),h("box",1133977,0,1.42,.053,3.26,.78,.036);for(let d=-2;d<=2;d++)for(let g of[-1,1])h("box",16184553,d*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function Gv(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,l=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,c=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(c)<1e-8&&Math.abs(l)>o.d)continue;let h=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,u=Math.abs(c)<1e-8?-1/0:(l-Math.sign(c)*o.d)/c,f=Math.max(0,h,u);if(f>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(c)<1e-8?1/0:(l+Math.sign(c)*o.d)/c)>f&&(r=f)}return r}function xg({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(u,f,p){let m=u;for(let d=0;d<2;d++){let g=t(m);m-=(f-i(m,0))*Math.sin(g)+(p-i(m,1))*Math.cos(g)}return m}function l(u,f,p,m,d){let g=a(u,f,p);if(!n(g))return m;let I=i(g);return d-I<2.54||Math.abs(I-m)>2.35?m:Math.hypot(f-i(g,0),p-i(g,1))-e(g)<7.3?I+.075:m}function A(u,f,p,m,d,g){let I=a(u,m,d);if(!n(I)||g-i(I)<2.2||g-i(I)>4.8)return!1;let _=i(I,0)-m,x=i(I,1)-d,y=Math.hypot(_,x),E=y-e(I);return E<.45||E>7.4?!1:_*(m-f)+x*(d-p)>.64*y*Math.hypot(m-f,d-p)}let c=new Map;function h(u,f){let p=[];for(let I=u/160-1;I<=u/160+1;I++)for(let[_,x,y,,E,C,v]of s[I]??[])_<u-44||_>u+204||p.push({x,z:y,radius:Math.hypot(E,C)*.5+17,w:E/2,d:C/2,c:Math.cos(v),t:Math.sin(v)});if(!p.length)return;let m=[3,.014,.09,.235,.262],d=[3,.198,.569,.811,.597],g=14536634;for(let I of[-1,1]){let C=function(M){f([M.pt(1.68,-.43),M.pt(2.06,-.43),M.pt(2.06,M.top+.09),M.pt(1.68,M.top+.09)],g,m,[.22,.22,.74,.74])},v=function(){x&&C(x),x=null},_,x;for(let M=u;M<=u+160;M+=2){if(!n(M)){v(),_=null;continue}let B=i(M,0),b=i(M,1),S=i(M),T=e(M),Q=I*Math.cos(t(M)),N=-I*Math.sin(t(M)),U=(P,H)=>[B+Q*(T+P),S+H,b+N*(T+P)],L=Gv(B,b,Q,N,p)-T,z=P=>r(B+Q*(T+P),b+N*(T+P))??S,G=L<7.4&&z(L)<S+1.4,k=G?Math.max(1.48,L+.52):1.76,Z=1-.46*o(M,I*(T+1.24)),j=z(12)-S,it=Math.min(1.96,.78+.34*Math.max(0,j));c.set(I*M,k);let V={pt:U,dist:L,approach:G,light:Z,top:it,bank:j};if(_){let P=_,H=V;if(!(P.approach||H.approach)&&p.some(q=>(q.x-B)*Q+(q.z-b)*N>0&&(q.x-B)**2+(q.z-b)**2<q.radius*q.radius)&&Math.min(P.dist,H.dist)>2.5&&(Math.max(P.bank,H.bank)>.12||Math.floor((M+I*4)/2)%12<9)){x||C(P),x=H;let q=(lt,Ct,Rt,Ft,Dt,Vt,Ae)=>f([P.pt(lt,Ct(P)),H.pt(lt,Ct(H)),H.pt(Rt,Ft(H)),P.pt(Rt,Ft(P))],Vt,Dt,Ae),st=lt=>lt.top,mt=lt=>lt.top+.092;q(1.68,()=>-.43,1.68,st,m,g,[.16,.16,H.light*.84,P.light*.84]),q(1.68-.042,st,1.68-.042,mt,d,11839642,[.53,.53,.8,.8]),q(1.68-.042,mt,2.06,mt,d,15655633,[P.light,H.light,H.light,P.light]),q(2.06,mt,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else v()}_=V}v()}}return{threshold:l,shopClear:A,build:h,width:(u,f)=>c.get(f*u)??(n(u)&&u>960?1.76:void 0)}}import{elbowCue as wB}from"./relay.js";import{unpack as kv}from"./packed.js";var Ru={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},Tu=8192;function zv(i,t){let e=new Uint16Array(i),n=0,s=new Uint8Array(i),r=new Uint8Array(Tu);for(let o=0;o<e.length;o+=Tu){let a=Math.min(Tu,e.length-o),l=2*o+a;r.set(s.subarray(2*o,l));for(let A=0;A<a;A++){n=n+r[A]+(s[l+A]<<8)-128&65535;let c=o+A;e[c]=n+(c<t?0:e[c-t])}}}function Hv(i,t){let{Type:e,stride:n,size:s}=Ru[i];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+i);if(e.BYTES_PER_ELEMENT===2)zv(t,n);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<n?0:r[a-n])}return t}async function Zl(i){if(typeof DecompressionStream=="function")try{return Hv(i,await kv(Ru[i].pack))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=Ru[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function _g(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,l,A,c,h=1,u){e.fill(1/0),n.fill(-1);for(let f=0;f<o.length;f++){let p=o[f];if(p===a)continue;let m=s[p.id],d=h*(p.s-a.s);if(p!==l&&d>=t+m*.65)continue;let g=p.x-a.x-A*.45,I=p===l?-1/0:d+(u?u.body[p.id]:g*g*(c<1?1.3:.56))-m*.85,_=i-1;if(!(I>=e[_])){for(;_>0&&I<e[_-1];)e[_]=e[_-1],n[_]=n[_-1],_--;e[_]=I,n[_]=p.id}}s.fill(0),s[a.id]=1;for(let f=0;f<i&&n[f]>=0;f++)s[n[f]]=1;return s}}function Eg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,l){if(o<=0)return 1/0;let A=Math.abs(s),c=Math.abs(r);if(A>=o+a||c>=o+l)return 1/0;let h=Math.max(0,(A+a-o)/(2*a)),u=Math.max(0,(c+l-o)/(2*l));return 1.35*(A/o)**2+6*(h+u)}function n(s,r,o,a){let l=o.elements,A=a.elements,c=l[0]*r.x+l[4]*r.y+l[8]*r.z+l[12],h=l[1]*r.x+l[5]*r.y+l[9]*r.z+l[13],u=l[3]*r.x+l[7]*r.y+l[11]*r.z+l[15];i[s]=e(c+.34*l[4],h+.34*l[5],u+.34*l[7],.32*A[0],.54*A[5]),t[s]=e(c-.32*l[4],h-.32*l[5],u-.32*l[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function yg(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),l=t.get(o*1e3+a);if(l===void 0)return null;let A=(s-192*o)/(4*n),c=(r-192*a)/(4*n),h=l+n*(Math.floor(A)+49*Math.floor(c)),u=A%1,f=c%1;return((1-Math.max(u,f))*i[h]+Math.min(u,f)*i[h+50*n]+Math.max(0,u-f)*i[h+n]+Math.max(0,f-u)*i[h+49*n])/20}}function vg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(l,A,c,h){let u=i.length/3,f=Math.min(l.y-.18,c-1.5);r=Math.max(r,l.y-c),i.push(l.x,l.y,l.z,l.x,f,l.z);let p=l.x/9,m=l.z/9;t.push(p,m,p,m),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),A||n.push(u-2,u-1,u,u,u-1,u+1)}function a(l,A){if(r<.03)return;let c=new Qt;for(let[u,f,p]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])c.setAttribute(u,new pt(f,p));c.setIndex(n);let h=new Wt(c,A);h.receiveShadow=!0,l.add(h)}return{add:o,finish:a}}async function jl(i,t,e,n,s){async function r(o,a={}){let l=await fetch(o,{signal:e});if(!l.ok)throw Error("Photo "+o+" returned "+l.status);let A=await l.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function La(i){i.dispose(),i.image.close()}function $l(i,t,e,n,s,r){let o={},a=Array.from({length:n},(c,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:i},rect:o[e+"Rect"+h]={value:new F}}));async function l(c,h,u,f,p){if(c.request?.abort(),c.request=null,c.map.value!==i&&La(c.map.value),c.map.value=i,c.rect.value.set(0,0,0),c.id=h,h<0)return;let m=c.request=new AbortController;try{let d=await jl(u,t,m.signal,s,r);if(c.request!==m){d.close();return}let g=new Ke(d);g.flipY=!1,g.colorSpace=pe,g.anisotropy=t?1:4,g.needsUpdate=!0,c.map.value=g,c.rect.value.set(f,p,0)}catch(d){m.signal.aborted||console.warn("Using regional imagery for "+u,d)}finally{c.request===m&&(c.request=null)}}function A(c,h){let u=c.rect.value;c.map.value!==i&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:l,fade:A}}var Bg=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var Vv=new Set(Bg),vi=768;function Mg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"valley",4,vi,vi);return{uniforms:e,update(o,a,l){let A=Math.floor(o/vi-.5),c=Math.floor(a/vi-.5);for(let h=A;h<A+2;h++)for(let u=c;u<c+2;u++){let f=n[(h&1)+2*(u&1)],p=h*1e3+u;if(r(f,l*2.5),f.id===p)continue;let m=Math.max(0,Math.abs(o-(h+.5)*vi)-vi/2),d=Math.max(0,Math.abs(a-(u+.5)*vi)-vi/2),I=m*m+d*d<=365*365&&Vv.has(p)?p:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-h)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;I!==f.id&&s(f,I,"valley/"+h+"-"+u+".jpg",h*vi,u*vi)}}}}var tA=`
uniform sampler2D valleyMap0,valleyMap1,valleyMap2,valleyMap3;
uniform vec3 valleyRect0,valleyRect1,valleyRect2,valleyRect3;
vec3 valleyPhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7169.33,-14.03);
 vec2 dx=dFdx(p)/768.,dy=dFdy(p)/768.;
 vec2 cell=floor(p/768.);
 vec2 st=p/768.-cell;
 vec2 parity=mod(cell,2.);
 float id=parity.x+parity.y*2.;
 vec3 rect=id<.5?valleyRect0:id<1.5?valleyRect1:id<2.5?valleyRect2:valleyRect3;
 float fade=rect.z*(1.-smoothstep(205.,340.,length(p-cameraPosition.xz)));
 if(fade<=0.||any(greaterThan(abs(rect.xy-cell*768.),vec2(.1))))return base;
 vec3 c;
 if(id<.5)c=textureGrad(valleyMap0,st,dx,dy).rgb;
 else if(id<1.5)c=textureGrad(valleyMap1,st,dx,dy).rgb;
 else if(id<2.5)c=textureGrad(valleyMap2,st,dx,dy).rgb;
 else c=textureGrad(valleyMap3,st,dx,dy).rgb;
 return mix(base,c,fade);
}`;function Sg(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let l=[],A=[],c=[],h=[],u=new F,f=r?6:12;for(let d=o;d<=a;d+=r?2:1){let g=e(d),I=n(d),x=1.1+en.smoothstep(d,512,578)*(1-en.smoothstep(d,757,816))*(9+1.5*Math.sin(d*.142)+.6*Math.cos(d*.61));for(let y=0;y<=f;y++){let E=y/f,C=-.76+x*E,v=d+.55*C,M=.38*Math.sin(v*1.18)+.6*Math.sin(v*.42)+.13*Math.cos(d*6.72+C*3),B=I+1.82+E*E*3.6+M*(.6+E*.3)+.21*Math.sin(d*.07);u.set(B,C,0).applyMatrix4(g);let b=l.length/3;l.push(u.x,u.y,u.z),c.push((d+.26*C)/6.7,C/6);let S=(.84+.24*Math.sin(v*1.18))*(.44+.56*en.smoothstep(C,-.45,1.1));if(h.push(S*.37,S*(.64+E*.22),S*(1.19-.34*E)),d>o&&y){let T=b-f-1;A.push(T-1,T,b,b,b-1,T-1)}}}let p=new Qt;for(let[d,g,I]of[["position",l,3],["uv",c,2],["color",h,3]])p.setAttribute(d,new pt(g,I));p.setIndex(A),p.computeVertexNormals(),s.cutting??=new Me({map:s.stone.map,side:ne,vertexColors:!0,flatShading:!0});let m=new Wt(p,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}import{balance as bB,grip as TB,topGrip as RB}from"./cycling-motion.js";import{spectatorZone as Ms}from"./summit.js";var eA=[2,.024,.512,.091,.571];function wg(i,t,e,n,s,r,o,a,l){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let c=(e+n)/2,h=Math.min(1.45,A*.22),u=s+r*1.075,f=u-h*.31,p=f-.17;for(let I of[-.5,0,.5]){let _=c+I*A;if(!l(t(_,p),t(_,p,h)))return!1}let m=2*Math.round(A/.88)+1,d=[2314059,9318443,3231344][a],g=16775390;for(let I=0;I<m;I++){let _=c+A*(I/m-.5),x=c+A*((I+1)/m-.5),y=I%2?g:d,E=t(_,f,h),C=t(x,f,h);i([E,C,t(x,u,.025),t(_,u,.025)],eA,[.92,1,.67,.61],y);let v=t(_,p+.032,h),M=t(x,p+.032,h);i([v,M,C,E],eA,[.77,.74,.62,.64],y),o||i([M,v,t((_+x)/2,p,h)],eA,[.74,.77,.82],y)}for(let I of[c-A/2,c+A/2])i([t(I,f,.02),t(I,f,h),t(I,u,.02)],eA,[.34,.58,.68],d);return!0}var wo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],Ar=2226.6;function bg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=Ar-6.3,a=Ar-13.7;for(let l=0;l<wo.length;l++){let d=function(g,I,_,x,y,E=0,C=r,v=null){i([m(I,_,E),m(g,_,E),m(g,x,E),m(I,x,E)],C,v,y)},[A,c]=wo[l],[h,u]=wo[(l+1)%wo.length],f=Math.hypot(h-A,u-c),p=Math.ceil(f/2.5),m=(g,I,_)=>[A+(h-A)*g+(u-c)*_/f,I,c+(u-c)*g-(h-A)*_/f];for(let g=0;g<p;g++){let I=g/p,_=(g+1)/p;d(I,_,e,o,11577242,0,s,[.29,.29,.75,.75]),d(I,_,o,Ar,7830913,0,r,[.82,.82,.55,.55]),d(I,_,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),d(I,I+.135/f,o,Ar,3553603,.12),n||(d(I,_,o+2.8,o+2.92,2436409,.1),d(I,_,o+4.16,o+4.34,2698806,.1),d(I,_,o+.2,o+.48,10367537,.1))}if(d(0,1,Ar-.42,Ar,2369077,.19),l===0||l===6)for(let g of[.12,.57])d(g,g+.28,a-.8,o-.46,3487283,.08),d(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[l,A,c,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([l,A,c].map(u=>[wo[u][0],Ar,wo[u][1]]),h,[0,0,4,3])}function Ng(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,l=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+l)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Re(t,256,256);return e.wrapS=e.wrapT=Oe,e.generateMipmaps=!0,e.minFilter=Fe,e.magFilter=ce,e.needsUpdate=!0,new Me({map:e,vertexColors:!0,side:ne})}var Du=[3,.012,.03,.165,.94],Qu=[3,.012,.21,.158,.42],Tg=[3,.38,.63,.62,.91],Rg=[0,1,2,4,5,6,7,8],Dg=[16182754,14273977,14738394,16179659,13818590],Qg=[4671825,3422530,5461603,4212304,6642773,9916473];function Fg(){let i=[],t=[],e=[],n=[],s=new _t,r,o,a,l;function A(u,f,p){r=u,o=f,a=Math.cos(p),l=Math.sin(p)}function c(u,f,p,m){let d=i.length/3;s.set(f);let[g,I,_,x]=p;for(let y=0;y<u.length;y++){let[E,C,v]=u[y];i.push(r+a*E+l*v,C,o+a*v-l*E);let M=m?.[y]??1;t.push(s.r*M,s.g*M,s.b*M),e.push(u.length===3&&y===2?(g+_)*.5:y===1||y===2?_:g,y<2?I:x)}n.push(d,d+1,d+2),u.length===4&&n.push(d,d+2,d+3)}function h(u,f){if(!n.length)return;let p=new Qt;for(let[d,g,I]of[["position",i,3],["uv",e,2],["color",t,3]])p.setAttribute(d,new pt(g,I));p.setIndex(n),p.computeVertexNormals();let m=new Wt(p,f);m.castShadow=m.receiveShadow=!0,u.add(m)}return{origin:A,face:c,add:h}}function Lg([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*Ug(i,t,e,n,s,r,o,a,l){if(!t?.length&&!a)return;let A=Fg(),c=Fg(),h=0;for(let[u,f,p,m,d,g,I,_]of t??[]){let j=function(it,V,P,H,$,q){for(let st=0;st<4;st++){let mt=(lt,Ct)=>[it+P*[1,1,-1,-1][lt%4],Ct,V+P*[1,-1,-1,1][lt%4]];if(k([mt(st,H),mt(st+1,H),mt(st+1,$),mt(st,$)],Du,null,q?E:11373429),q){let lt=mt(st,$),Ct=mt(st+1,$);c.face([lt,Ct,[it,$+P*2.75,V]],4212308,[0,0,1,2])}}q||c.face([[it-P,$,V+P],[it+P,$,V+P],[it+P,$,V-P],[it-P,$,V-P]],3157289,[0,0,.25,.25])};++h%3===0&&(yield i);let x=e(),y=e(),E=Dg[Math.floor(x*Dg.length)],C=Qg[Math.floor(y*Qg.length)],v=Math.cos(I),M=Math.sin(I),B=(it,V)=>n(f+it*v+V*M,p-it*M+V*v)??s(u),b=d/2,S=g/2,T=[B(-b,-S),B(b,-S),B(b,S),B(-b,S)],Q=B(0,0)-.14,N=Math.min(Q-10,...T)-2.8,U=Q+m,L=_?.86:Math.min(.53+.34*x,5.5/S),z=U+S*L,G=_?3:m<4.7?x<.6?3:7:Rg[Math.floor(y*73+x*51)%Rg.length];A.origin(f,p,I),c.origin(f,p,I);let k=(it,V,P,H=E)=>A.face(it,H,Lg(V),P);if(u===64860&&Math.abs(f-26526.97)<.1){bg(k,c,N,o);continue}for(let it=0;it<4;it++){let V=it%2?g:d,P=(st,mt,lt=0)=>{switch(it){case 0:return[st,mt,S+lt];case 1:return[b+lt,mt,-st];case 2:return[-st,mt,-S-lt];default:return[-b-lt,mt,st]}},H=(st,mt,lt,Ct,Rt,Ft,Dt,Vt)=>k([P(st,lt,Vt),P(mt,lt,Vt),P(mt,Ct,Vt),P(st,Ct,Vt)],Rt,Ft,Dt),$=Math.max(1,Math.round(V/9.5)),q=V/$;for(let st=0;st<$;st++){let mt=-V/2+st*q,lt=mt+q,[Ct,,Rt]=P((mt+lt)*.5,0),Ft=Math.min(Q,Math.max(Q-8,B(Ct,Rt)-.18)),Dt=a&&!_?a.threshold(u,f+Ct*v+Rt*M,p-Ct*M+Rt*v,Ft,U):Ft,Vt=U-Dt,Ae=Math.max(1,Math.min(7,Math.round(Vt/3.05))),ie=_?3:st===0||G===5?G:(G+st*2)%9,Ut=(it+st)%2?.987:.013,we=1-Ut,ge=At=>{let[ae,,Mt]=P(At,0);return B(ae,Mt)},xe=ge(mt),K=ge(lt),me=B(Ct,Rt),Kt=Dt-Math.min(xe,me,K),se=Kt>.38?Math.max(N,Dt-Kt-.65):Dt;if(se>N+.001&&H(mt,lt,N,se,Du,[.19,.19,.48,.48],11246477),Kt>.38){let At=Math.ceil((Dt-se)/(o?2.6:1.6)),ae=Math.ceil(q/(o?3.8:2.6)),Mt=(Lt,D)=>.38+.49*en.smoothstep(Lt-D,-.05,.84);for(let Lt=0;Lt<ae;Lt++){let D=mt+q*Lt/ae,w=mt+q*(Lt+1)/ae,X=ge(D),at=ge(w);for(let rt=0;rt<At;rt++){let dt=se+(Dt-se)*rt/At,ct=se+(Dt-se)*(rt+1)/At,tt=.05+.105*((rt+Lt)%3);H(D,w,dt,ct,[3,.012,tt,.232,tt+.16],[Mt(dt,X),Mt(dt,at),Mt(ct,at),Mt(ct,X)],14602947)}}!o&&Kt>.83&&H(mt,lt,Dt-.14,Dt,[3,.204,.57,.82,.6],null,12104358,.034)}if(_){H(mt,lt,Dt,U,Du,[.57,.57,.83,.83]);let At=(mt+lt)/2;H(At-.72,At+.72,Dt+Vt*.28,U-1.12,Tg,null,7563106,.045)}else{let At=Ae===1?U:Dt+Vt*2/Ae,ae=Vt/Ae,Mt=Math.max(xe,me,K)-Dt,Lt=Mt>.78?Math.min(Ae,Math.ceil((Mt-.65)/ae)):0;if(Lt){let D=Dt+Lt*ae,w=Math.ceil(q/(o?4.6:3.8));for(let X=0;X<w;X++){let at=mt+X*q/w,rt=mt+(X+1)*q/w,dt=ge(at),ct=ge(rt),tt=(nt,ht)=>.32+.56*en.smoothstep(nt-ht,-.08,.95);for(let nt=0;nt<Lt;nt++){let ht=Dt+nt*ae,wt=ht+ae,O=.02+.052*((X+nt)%3);H(at,rt,ht,wt,[3,.012,O,.235,O+.335],[tt(ht,dt),tt(ht,ct),tt(wt,ct),tt(wt,dt)],14602947)}}Lt<Ae&&!o&&H(mt,lt,D-.115,D,[3,.2,.57,.82,.6],null,12104358,.032)}else{let D=!1;ie===8&&Ae>=2&&a?.shopClear&&(D=wg(k,P,mt,lt,Dt,ae,o,Math.floor(x*3),([X,at,rt],[dt,,ct])=>a.shopClear(u,f+X*v+rt*M,p-X*M+rt*v,f+dt*v+ct*M,p-dt*M+ct*v,at)));let w=Ae>2?1:.76;if(D){let X=Dt+1.075*ae,at=.012+.976*1.075/2;H(mt,lt,Dt,X,[ie,Ut,.012,we,at],[.62,.62,.38,.38]),H(mt,lt,X,At,[ie,Ut,at,we,.988],[.89,.89,w,w])}else H(mt,lt,Dt,At,[ie,Ut,.012,we,Ae===1?.485:.988],[.63,.63,w,w])}for(let D=Lt||2;D<Ae;D++)H(mt,lt,Dt+Vt*D/Ae,Dt+Vt*(D+1)/Ae,[ie,Ut,.52,we,.987],[1,1,.78,.78])}}it%2&&(k([P(-S,U),P(S,U),P(0,z)],[0,.17,.51,.74,.596],[.71,.71,.52],G===4?14661797:G===1||G===3?11643553:E),z-U>1.65&&!o&&(H(-.51,.51,U+.12,U+1.24,Qu,null,4602164,.035),H(-.43,.43,U+.18,U+1.17,Tg,null,11840163,.05))),!o&&!(it%2)&&H(-b,b,U-.16,U,Qu,null,4864304,.045)}let Z=.31;for(let it of[-1,1]){let V=-it*(b+Z),P=-V,H=it*(S+Z),$=U-L*Z,q=(d+Z*2)/3.2,st=Math.hypot(S+Z,z-$)/3.2;c.face([[V,$,H],[P,$,H],[P,z,0],[V,z,0]],C,[0,0,q,st]),k([[V,$-.16,H],[P,$-.16,H],[P,$,H],[V,$,H]],Qu,null,4667698)}_&&t.some(([,it,V,,P,H,,$])=>$&&P*H>d*g&&Math.hypot(it-f,V-p)<26)||(_?j(b*.54,0,Math.min(.4*b,.65*S,2.4),Q,z+3.2,!0):m>4.3&&j(d*(x-.5)*.74,.15*S,.32,U-.15,z+.45+y,!1))}a&&(yield i,A.origin(0,0,0),a.build(l,(u,f,p,m)=>A.face(u,f,Lg(p),m))),yield i,A.add(i,r.wall),c.add(i,r.slate)}function Pg(i,t,e,n,s,r,o,a){let l=[],A=[],c=[],h=[],u=new F,f=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let d of[-1,1]){let g=!1;for(let I=t;I<=t+160;I+=2){let _=s(I);if(!g&&!_)continue;let x=e(I),y=n(I),E=1-.57*o(I,d*(y+.7)),C=a?.width(I,d)??1.35;f[6][0]=C,f[6][2]=C>1.76?.43:.52,f[7][0]=C+.01;for(let v=0;v<f.length;v++){let[M,B,b]=f[v],S=l.length/3;if(u.set(d*(y+M),B,0).applyMatrix4(x),l.push(u.x,u.y,u.z),A.push(b*.72*E,b*.69*E,b*.63*E),c.push(M,I/2),g&&v){let T=S-f.length;h.push(T-1,S-1,S,T-1,S,T)}}g=_}}if(!h.length)return;let p=new Qt;p.setAttribute("position",new pt(l,3)),p.setAttribute("color",new pt(A,3)),p.setAttribute("uv",new pt(c,2)),p.setIndex(h),p.computeVertexNormals();let m=new Wt(p,r);m.receiveShadow=!0,i.add(m)}function Og(i){let t=new Me({side:ne,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
pathUv=uv;`),e.fragmentShader=`uniform sampler2D pavingGrain; varying vec2 pathUv;
`+e.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 st=pathUv;
     float grit=texture2D(pavingGrain,st*vec2(.28,.56)).r;
     diffuseColor.rgb*=clamp(.59+grit*2.7,.58,1.2);
     float slab=st.x<.18?2.:1.;
     float edge=abs(fract(st.y*slab+.5)-.5);
     float joint=smoothstep(0.,.009+fwidth(st.y),edge);
     float shade=fract(sin(mod(floor(st.y*slab),125.)*31.73)*4291.);
     diffuseColor.rgb*=(.59+.36*joint)*(.78+.22*shade);
     if(st.x>1.34){
       vec2 cell=vec2((st.x-1.34)*2.,st.y*6.);
       cell.x+=.5*mod(floor(cell.y),2.);
       vec2 seams=abs(fract(cell+.5)-.5);
       vec2 footprint=fwidth(st)*vec2(2.,6.);
       vec2 joints=smoothstep(vec2(.012),vec2(.033)+footprint,seams);
       float patina=fract(sin(dot(mod(floor(cell),119.),vec2(4.57,32.17)))*423.7);
       float coarse=(.74+.26*joints.x*joints.y)*(.91+.26*patina);
       diffuseColor.rgb*=vec3(1.02,.99,.942)*mix(coarse,.95,smoothstep(.14,.55,max(footprint.x,footprint.y)));
     }
     if(st.x>.19 && st.x<.54 && mod(st.y,9.)<.25){
       float slots=step(.48,fract(st.y*32.));
       diffuseColor.rgb*=.08+.23*slots;
     }
   `)},t}var Fu=new Map;function Gg(i,t){Fu.has(t)||Fu.set(t,new cr(t));let e=Fu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return Eu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let l=r[a]*2;o[a]=s[l]+s[l+1]*t}return o}}var nA=`
uniform sampler2D reliefMap,cragMap,pastureMap,woodMap,cloudMap;
uniform float cloudTime;
// Shared across the road cuts, nearby terrain and the mountain mesh.
// Use survey metres so the drift pattern stays fixed through tile changes.
vec4 snowLayer(vec2 uv,float height,vec3 slope,float weatherValue){
  if(weatherValue<1.5)return vec4(0.);
  vec2 m=uv*vec2(57466.88,28733.44);
  vec2 bed=mat2(.8,.6,-.6,.8)*m;
  vec2 drift=texture2D(pastureMap,(bed+height*vec2(.19,-.14))/vec2(49.,19.)).rg-.502;
  float crust=texture2D(cragMap,(m+height*vec2(-.27,.39))/8.4).r-.502;
  vec3 n=normalize(slope);
  // Wind scours exposed slopes. The moving camera never changes coverage.
  float up=abs(n.y);
  float ledge=up+.31*drift.r+.19*drift.g+.14*crust+.055*n.x;
  float cover=smoothstep(.44,.82,ledge);
  float light=clamp(.93+.29*drift.r+.12*drift.g+.105*crust,.74,1.07);
  return vec4(vec3(.71,.79,.91)*light,cover);
}
// Intersect the sun ray with a cloud deck at 3450 m. Photo v runs north.
// Ease in beyond the roadside so nearby riders keep their own lighting.
vec3 mountainAir(vec3 colour, vec2 m, float h, float depth, float storm){
  if(storm>.5)return colour;
  vec2 q=m+(3450.-h)*vec2(-20.,-14.)/15.-vec2(5.,1.5)*cloudTime;
  float cover=texture2D(cloudMap,mat2(.8,.6,-.6,.8)*q/3760.).r;
  float shade=smoothstep(.43,.66,cover)*smoothstep(58.,265.,depth);
  colour*=mix(vec3(1.),vec3(.42,.52,.70),shade);
  float path=max(0.,depth-45.);
  // Aerosols concentrate on the valley floor. Average the elevations
  // along the sight line so the effect follows the rider uphill.
  float clearAir=smoothstep(900.,2090.,.5*(cameraPosition.y+h));
  float mist=mix(.235,.092,clearAir)*path/(path+1150.);
  return mix(colour,vec3(.32,.46,.65),mist);
}
// Forest crowns retain roughly their physical size. Mix a rotated second
// stand with the first to avoid visible rows from the plantation survey.
vec3 woodLight(vec2 m,float h,float up,float depth,float storm,vec3 aerial){
  float mask=smoothstep(125.,380.,depth)*(1.-smoothstep(2800.,4900.,depth))
    *(1.-smoothstep(1550.,1930.,h))*smoothstep(.46,.77,up);
  if(mask<=0. || storm>1.5)return vec3(1.);
  float light=dot(aerial,vec3(.213,.715,.072));
  float trees=(1.-smoothstep(.063,.179,light))*smoothstep(-.006,.013,aerial.g-aerial.r);
  vec2 p=vec2(m.x,-m.y)+h*vec2(-.35,.42);
  float tops=texture2D(woodMap,p/285.,-.62).r-.502;
  float group=texture2D(woodMap,mat2(.6,-.8,.8,.6)*p/493.,-.48).r-.502;
  float detail=clamp(tops*1.87+group*1.48,-.64,1.12);
  vec3 crowns=vec3(1.04,1.18,.84)+detail*vec3(1.1,1.31,.62);
  return mix(vec3(1.),crowns,mask*trees*(storm>.5?.52:1.));
}
vec3 pastureLight(vec2 m,float h,float up,float warp,float depth,float storm,vec3 aerial){
  float mask=smoothstep(1320.,1610.,h)*smoothstep(17.,85.,depth)*(1.-smoothstep(2050.,3550.,depth));
  if(mask<=0. || storm>1.5)return vec3(1.);
  vec2 p=m+vec2(.09,-.08)*h;
  vec2 broad=texture2D(pastureMap,p/226.,-.5).rg-.502;
  vec2 fine=texture2D(pastureMap,(mat2(.8,-.6,.6,.8)*p+vec2(14.,-18.)*warp)/61.,-.42).rg-.502;
  float green=(aerial.g-aerial.b)/max(.04,aerial.g);
  float turf=smoothstep(.04,.4,green+.14*broad.r+.13*fine.r)
            *smoothstep(.58,.91,up+.08*broad.g);
  // Exposed bedding breaks through the grass in bands. Sample the
  // existing fracture scan in a vertical plane so grazing views retain
  // detail even when the overhead survey covers only a few pixels.
  vec2 strata=mat2(.83,.56,-.56,.83)*m+vec2(.12,-.18)*h;
  float fracture=texture2D(cragMap,strata/vec2(169.,105.),-.42).r-.502;
  float exposure=smoothstep(.035,.34,1.-up+.42*broad.g-.25*broad.r+.32*fracture);
  float rock=exposure*smoothstep(-.17,.15,fracture+.43*fine.g);
  float dry=smoothstep(-.12,.21,broad.r+.42*fine.r-.31*broad.g);
  vec3 grass=mix(vec3(.65,.92,.58),vec3(1.16,1.12,.49),dry);
  float light=mix(1.32*broad.g+1.14*fine.g,.91*broad.r+1.15*fine.r,turf);
  vec3 tint=mix(vec3(.85,.86,.89),grass,turf);
  tint=mix(tint,vec3(1.22,1.05,1.31),.78*rock);
  light+=exposure*clamp(1.52*fracture+.66*fine.g,-.58,.65);
  return mix(vec3(1.),tint*clamp(1.+light,.27,2.05),mask*(storm>.5?.56:1.));
}
// Rotate both the survey normal and the texture axes into the same
// east/north frame. A projection loses weight as it turns edge-on.
float cliffLight(vec2 m,float h,vec3 normal,float warp,float storm){
  mat2 basis=mat2(.8,.6,-.6,.8);
  vec2 u=basis*m;
  vec2 n=basis*vec2(normal.x,-normal.z);
  vec3 w=vec3(n.y,n.x,normal.y);
  w*=w;
  w*=w;
  w/=max(.0001,w.x+w.y+w.z);
  // Keep the two vertical strata at different scales. A small offset
  // breaks up repeats without folding seams back across themselves.
  vec2 a=vec2(u.x,-h+.17*u.x)/vec2(214.,177.);
  vec2 b=vec2(u.y,-h-.12*u.y)/vec2(273.,199.);
  vec2 c=mat2(.6,-.8,.8,.6)*m/237.;
  vec2 d=vec2(.38,-.25)*warp;
  float wallA=texture2D(cragMap,a+d,-.32).r;
  float wallB=texture2D(cragMap,b-d,-.32).r;
  float shelf=texture2D(cragMap,c+.5*d,-.32).r;
  float cracks=dot(w,vec3(wallA,wallB,shelf))-.502;
  float rock=1.-smoothstep(.57,.95,normal.y+warp*.42);
  float exposed=smoothstep(1450.,2050.,h)*(1.-step(.5,storm));
  float strength=mix(.24,1.65,rock)*mix(1.,.48,step(.5,storm))*(1.+.38*exposed);
  return clamp(1.+strength*cracks,.38,1.68);
}

vec3 alpineLight(vec2 uv,float storm){
 float energy=texture2D(reliefMap,vec2(uv.x,1.-uv.y)).r*1.6;
 float sky=1.-smoothstep(.48,.97,energy);
 vec3 irradiance=vec3(energy)*mix(vec3(1.11,1.025,.89),vec3(.79,.94,1.22),sky);
 return mix(irradiance,vec3(.7)+.28*irradiance,step(.5,storm));
}`,Lu=new Map;function kg(i,t){let e=i*100+t;if(Lu.has(e))return Lu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,l=a+t/2*(i+1),A=[];for(let c=0;c<t;c+=o===0?1:t)A.push(a+c*i);for(let c=0;c<t;c+=r+t===i-1?1:t)A.push(a+t*i+c);for(let c=t;c>0;c-=o+t===i-1?1:t)A.push(a+c*i+t);for(let c=t;c>0;c-=r===0?1:t)A.push(a+c);for(let c=0;c<A.length;c++)n.push(l,A[c],A[(c+1)%A.length])}let s=new as(n,1);return Lu.set(e,s),s}var zg=()=>Nu("woodlight",1,ze),Hg=()=>Nu("crags",1,ze),Vg=()=>Nu("pasture",2,an);async function Nu(i,t,e){let n=[];try{let l=await fetch(i+".mip"),A=new Uint8Array(await l.arrayBuffer());if(!l.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let c=0;for(let h=512;h>=1;h/=2){let u=c+h*h*t;n.push({data:A.subarray(c,u),width:h,height:h}),c=u}}catch(l){console.warn("Using neutral lighting for "+i,l),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Re(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=Oe,a.magFilter=ce,a.minFilter=Fe,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Kg(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let l=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let c=A*o/128,h=Math.floor(c),u=n(c-h),f=h*o,p=(h+1)%o*o;for(let m=0;m<128;m++){let d=m*o/128,g=Math.floor(d),I=(g+1)%o,_=n(d-g),x=l[f+g]*(1-_)+l[f+I]*_,y=l[p+g]*(1-_)+l[p+I]*_;t[A*128+m]+=a*(x*(1-u)+y*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Re(new Uint8Array(s.buffer),128,128,ze);return r.wrapS=r.wrapT=Oe,r.minFilter=r.magFilter=ce,r.needsUpdate=!0,r}function Yg(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],l=[];for(let m of[0,1,5,8,11,13,14])for(let d=0;d<=r;d++){let g=m*s+d*(s-1)/r,I=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),d&&m&&l.push(I-r-2,I-r-1,I-1,I-1,I-r-1,I)}let A=i.bunchJersey=new Qt;A.setAttribute("position",new pt(o,3)),A.setAttribute("uv",new pt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(l),A.computeVertexNormals();let c=t.bunchJersey=new Me({map:t.jersey.map});c.onBeforeCompile=t.jersey.onBeforeCompile,c.customProgramCacheKey=t.jersey.customProgramCacheKey;let h=new Me({vertexColors:!0});h.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let u=1645353,f=15527144;function p(m,d,g=e?5:6){let I=[],_=[],x=[];for(let[E,C,v]of d){let M=new _t(v);for(let B=0;B<g;B++){let b=B*2*Math.PI/g,S=I.length/3,T=B===g-1?S-B:S+1;I.push(Math.sin(b)*C,E-.5,Math.cos(b)*C),_.push(M.r,M.g,M.b),S>=g&&x.push(S-g,T-g,S,S,T-g,T)}}let y=i[m]=new Qt;y.setAttribute("position",new pt(I,3)),y.setAttribute("color",new pt(_,3)),y.setIndex(x),y.computeVertexNormals(),t[m]=h}p("bunchThigh",[[-.14,.013,u],[-.04,.085,u],[.14,.1,u],[.64,.081,u],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),p("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,f],[.94,.033,f],[1.08,.036,f]]),p("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,u],[1.1,.044,u]],4),i.bunchSleeve=new wn(.052,.075,1,6,1,!0)}var Wg=[7300,7900,9e3,9700,9800,10500,10400,10600];function qg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let l=Math.floor((o+14.03-26400)/4e3);for(let A=l;A<=l+1;A++){let c=n[A&1],h=A>=0&&A<Wg.length?A:-1;c.id!==h&&s(c,h,"ridges/"+h+".jpg",22400+4e3*h,Wg[h]),r(c,a*2)}}}}var iA=`
uniform sampler2D ridgeMap0,ridgeMap1;
uniform vec3 ridgeRect0,ridgeRect1;
vec3 ridgePhoto(vec2 uv,vec3 base){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(57466.88,28733.44)+vec2(7183.36,0.);
 vec2 size=vec2(8000.,10000.);
 vec2 a=p-ridgeRect0.xy,b=p-ridgeRect1.xy;
 vec2 ea=min(a,size-a),eb=min(b,size-b);
 vec2 w=smoothstep(vec2(0.),vec2(400.),vec2(min(ea.x,ea.y),min(eb.x,eb.y)))*vec2(ridgeRect0.z,ridgeRect1.z);
 float fade=1.-smoothstep(2450.,3900.,length(p-cameraPosition.xz));
 vec3 detail=texture2D(ridgeMap0,a/size,-.5).rgb*w.x+texture2D(ridgeMap1,b/size,-.5).rgb*w.y;
 float sum=w.x+w.y;
 vec3 colour=mix(base,detail/max(.001,sum),fade*min(1.,sum));
 // Restore contrast lost to haze in the aerial survey before applying
 // the atmosphere from the rider's viewpoint.
 float light=dot(colour,vec3(.213,.715,.072));
 vec3 natural=mix(vec3(light),colour,1.18);
 return max(vec3(.004),natural*(.79+min(.43,light*2.1))-vec3(.002,.003,.005));
}`;function Uu(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Jg(i,t,e,n){let s=Uu(),r=Uu(),o=Uu(),a=[],l=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?l.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,c,h,u,f)=>{let p=t-A,m=p<(n?95:210)&&-p<(c?320:170),d=p<29;s.update(m,d),r.update(p<(n?88:155)&&-p<(c?320:176)),o.update(p<(n?175:320)&&!(h&&t<960&&A<960),p<52&&-p<212),i.updatePlants?.(A,c);for(let g of l)g.updateCrowd(A);for(let g of a)g.visible=m,m&&g.selectRocks(u,d?f:null)}}function Xg(i,t){let e,n,s,r=0,o=0,a=0,l=0,A=0;function c(u,f,p){let m=Math.min(p,1.45),d=i&&t?Math.sqrt(62e4/(u*f)):m;n=Math.min(m,d),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*f)));return s=Math.max(e,Math.min(n,i?g:m)),r=A=o=l=0,a=5,s}function h(u){if(!(u>0)||u>.25){l=0;return}if(l=u>=.125?l+1:0,l>=4&&s>e)return r=A=o=l=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let f=o/r;o=r=0,A=f<.0175?A+1:0;let p=f>.045?Math.sqrt(.03/f):f>.026?.91:A>=6?1.055:1,m=Math.min(n,Math.max(e,s*p));if(m!==s)return A=0,a=3,s=m,s}return{reset:c,sample:h}}var Kv=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function Zg(i,t,e=Kv,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function l(p){let m=i(p);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(p){let m=p.iterator.next();p.value=m.value,p.done=m.done}function c(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(p){if(a=!1,s<0)return;let m=p&&!p.didTimeout?p.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let d=n()+Math.min(2,m);for(r??=l(s);!r.done&&(A(r),!(n()>=d)););o=n()}c()}function u(p){p!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=p,o=n(),c())}function f(p){let m=p===s&&r?r:l(p);for(p===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:u,take:f}}async function jg(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),mo("granite",e)]);s.colorSpace=pe,s.anisotropy=e?1:4,s.wrapS=s.wrapT=Oe,t.stone=new Me({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=Ye,a.vertexShader=`varying vec4 rockPosition;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      rockPosition=vec4((instanceMatrix*vec4(position,1.)).xyz*.63,position.y);
    `),a.fragmentShader=`uniform float rockWeather; varying vec4 rockPosition;
`+a.fragmentShader.replace("#include <map_fragment>",`
      vec3 faceNormal=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec3 wt=abs(faceNormal);
      wt*=wt;
      wt*=wt;
      wt/=max(.001,wt.x+wt.y+wt.z);
      vec3 face=texture2D(map,rockPosition.zy).rgb*wt.x
        +texture2D(map,rockPosition.xz).rgb*wt.y
        +texture2D(map,rockPosition.xy).rgb*wt.z;
      float ambient=.48+.52*smoothstep(-.24,.57,rockPosition.w);
      float grain=texture2D(map,rockPosition.xz*3.+rockPosition.y*.8).g;
      vec3 stone=face*vec3(.69,.94,1.23)*(.77+2.5*grain);
      if(rockWeather>.5)stone*=.64;
      if(rockWeather>1.5)stone=mix(stone,vec3(.79,.86,.94),
        smoothstep(.29,.68,faceNormal.y+grain*.65));
      diffuseColor.rgb*=stone*ambient;
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let l=r[o++],A=r[o++];if(a>=3===e||a===4){let c=new Qt,h=new zs(new Float32Array(n,o*4,l*8),8);c.setAttribute("position",new Ln(h,3,0)),c.setAttribute("normal",new Ln(h,3,3)),c.setAttribute("uv",new Ln(h,2,6)),c.setIndex(new Ht(new Uint16Array(new Uint32Array(n,(o+l*8)*4,A)),1)),a===4&&!e?(i.scree=c,t.scree=t.stone):i["scan"+a%3]=c,t["scan"+a%3]=t.stone}o+=l*8+A}}function $g(i,t=!1){i.anisotropy=1;let e=new Ze({map:i,vertexColors:!0,side:ne,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=Ye,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Kn,n.uniforms.grassWind=Yi,n.vertexShader=`uniform float grassTime,grassWind;
`+n.vertexShader.replace("blade=fract(uv*vec2(4.,2.));",`blade=fract(uv*vec2(4.,2.));
          if (blade.y > .5) {
            float phase=dot(position.xz,vec2(.17,.073));
            float gust=sin(grassTime*1.82+phase);
            float ripple=sin(grassTime*4.24+phase+position.z*1.19);
            transformed.x += .022*gust+.011*ripple+.048*grassWind;
          }`)),n.fragmentShader=`uniform float weather; varying vec2 blade;
`+n.fragmentShader.replace("#include <map_fragment>",`
  #include <map_fragment>
  // At grazing angles the alpha mip chain averages transparent black
  // into the tuft. Recover the lit blade edges before fading the patch.
  float fringe=(1.-diffuseColor.a)*smoothstep(4.,15.,vFogDepth);
  diffuseColor.rgb=diffuseColor.rgb*(1.+0.72*fringe)+vec3(.022,.028,.015)*fringe;
  // Break up the straight, opaque lower corners of the atlas cards.
  float edge=abs(2.*blade.x-1.);
  float root=.105+.27*edge*edge+.064*sin(97.*blade.x+5.*blade.y);
  diffuseColor.rgb*=.46+.54*smoothstep(.16,.59,blade.y);
  diffuseColor.a*=smoothstep(root,root+.15,blade.y)*(1.-smoothstep(.75,1.,edge));
  diffuseColor.a*=1.-smoothstep(32.,65.,vFogDepth);
  if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.78,.89),smoothstep(.02,.15,diffuseColor.g));
  else if(weather>.5)diffuseColor.rgb*=.72;
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function tm(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],l=[],A=[],c=[],h=new F;function u(m,d,g,I,_,x,y,E){let C=t?5:10,v=.65+.25*Math.sin(.185*d+g)+.1*Math.sin(.047*d),M=y?Math.round(v*(t?5:11)):0,B=E&&x>.14?Math.round(v*(t?8:21)):0,b=9+5*(1+Math.sin(.17*d+g)),S;for(let T=0;T<C+M+B;T++){let Q=T>=C+M;T===C+M&&(S=n,n=Math.imul(d+g,7585053));let N=T>=C,U=s()*2-1,L=Q?b+s()*7:N?3.12+s()*s()*5.8:T===0?.12+.18*s():.42+s()*s()*2.3,z=L>.63&&(_>=2||N&&s()<.22),G=Q?s()<.75?0:1:T===0?0:s()<.36?1:s()<.13?s()<.6?4:5:z?[2,3,6,7][Math.floor(s()*4)]:0,k=.5+.5*Math.sin(.41*d+1.7*g+.93*L);(G===4||G===5)&&k<.57&&(G=0);let Z=(N?1:(.66+.34*k)*Math.min(1,.56+.48*L))*(G===4?.74:1)*(.41+s()*.58)*(T===0?.48:z?1.65:1)*(.52+v)*(Q?.64:1),j=Math.min(1.34*Z,.2+1.78*L),it=-.05-.055*Math.max(0,L-.36)**2-Z*.1,V=s()*1.88-.94,P=Math.cos(V)*j*.5,H=Math.sin(V)*j*.5,$,q;if(N&&(h.set(g*(I+L)-P,0,U-H).applyMatrix4(m),Q&&!E(h.x,h.z,j)||($=y(h.x,h.z),h.set(g*(I+L)+P,0,U+H).applyMatrix4(m),q=y(h.x,h.z),$==null||q==null||Math.abs($-q)>Z*.85)))continue;let st=G%4*.25,mt=G<4?.5:0,lt=(1.35+s()*.79)*(_>=2?.9:1.14)*(G===1?.53:G===4?.38:G===5?.76:1),Ct=g*(I+L),Rt=e&&!N?e(d-U+H,Ct-P):0,Ft=e&&!N?e(d-U-H,Ct+P):0,Dt=r.length/3;N||c.push(Dt*3,g,d);for(let Vt=0;Vt<4;Vt++){let Ae=Vt%2?1:-1,ie=Vt>=2?1:0;h.set(g*(I+L)+Ae*P,it+ie*Z,U+Ae*H).applyMatrix4(m),N&&(h.y=(Ae<0?$:q)+(ie-.19)*Z),r.push(h.x,h.y,h.z);let Ge=Ae<0?Rt:Ft,Ut=lt*(ie?1.24:.46)*(t?1.22:1);o.push(Ut*(x>.2?1.1:1)*(1-.58*Ge),Ut*(1-.49*Ge),Ut*.96*(1-.32*Ge)),a.push(st+(Ae>0?.247:.003),mt+(ie?.493:.007))}l.push(Dt,Dt+1,Dt+2,Dt+2,Dt+1,Dt+3)}S!==void 0&&(n=S)}function f(m,d,g){let I=g&&new Float32Array(g.pos.length/3);for(let _=0;_<c.length;_+=3){if(c[_+1]!==m)continue;let x=c[_],y=c[_+2],E=r[x+7]-r[x+1];if(g){let{pos:C,columns:v,begin:M}=g,B=(r[x]+r[x+3])*.5,b=(r[x+2]+r[x+5])*.5,S=.62+Math.min(1.18,E)*.94,T=(y-M)/2,Q=Math.min(.56,.68*E);for(let N=T-1;N<=T+1;N++)if(!(N<=0||(N+1)*v>=I.length))for(let U=N*v;U<(N+1)*v;U++){let L=C[3*U]-B,z=C[3*U+2]-b,G=1-(L*L+z*z)/(S*S);G>0&&(I[U]=Math.max(I[U],Q*G*G))}}for(let C=x;C<=x+3;C+=3){let v=d(y,r[C],r[C+2]);v!=null&&(r[C+1]=v-.18*E,r[C+7]=v+.82*E)}}if(g)for(let _=0;_<I.length;_++)g.colors[_*3]*=1-I[_],g.colors[_*3+1]*=1-.89*I[_],g.colors[_*3+2]*=1-.77*I[_]}function p(m,d){if(!l.length)return;let g=new Qt;g.setAttribute("position",new pt(r,3)),g.setAttribute("color",new pt(o,3)),g.setAttribute("uv",new pt(a,2)),g.setIndex(l);let I=new Wt(g,d);A.push(l.length),m.updatePlants=(_,x=!1)=>{let y=t?40:66,E=Math.max(0,Math.floor((_-i-(x?y:7))/2)),C=Math.min(A.length-1,Math.ceil((_-i+(x?7:y))/2));I.visible=C>E&&A[C]>A[E],I.visible&&g.setDrawRange(A[E],A[C]-A[E])},m.add(I)}return{add:u,finish:p,groundRoots:f,mark:()=>A.push(l.length)}}var em=new ve({side:ne,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});em.onBeforeCompile=i=>{i.uniforms.weather=Ye,i.vertexShader=`varying vec2 panel;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=uv;`),i.fragmentShader=`uniform float weather; varying vec2 panel;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float d=abs(mod(panel.x+2.,4.)-2.);
    float line=1.-smoothstep(.005,.018,d);
    float studs=length(vec2(d-.065,abs(panel.y-.658)-.072));
    float wear=sin(panel.y*127.+.34*sin(3.*panel.x))*sin(panel.x*19.);
    diffuseColor.rgb*=1.-.4*line+.056*wear-.41*(1.-smoothstep(.009,.019,studs));
    if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),smoothstep(.76,.81,panel.y));
    else if(weather>.5) diffuseColor.rgb*=.71;
  `)};var Pu=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function nm(){let i=[],t=[],e=[],n=[],s=new F;function r(a,l,A,c,h){for(let u=0;u<Pu.length;u++){let[f,p,m]=Pu[u],d=i.length/3;if(s.set((c+f)*a,p,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(l,p),h&&u){let g=d-Pu.length;n.push(g-1,g,d,d,d-1,g-1)}}}function o(a){if(!n.length)return;let l=new Qt;for(let[c,h,u]of[["position",i,3],["uv",e,2],["color",t,3]])l.setAttribute(c,new pt(h,u));l.setIndex(n),l.computeVertexNormals();let A=new Wt(l,em);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var Be=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function am(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*Be(o,0,.32)*(1-Be(o,.48,1))*(1-Be(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function cm(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(Be(n,0,.18),1-Be(n,.82,1)),r=Math.min(Be(n,.3,.47),1-Be(n,.53,.7)),o=Math.min(Be(n,0,.16),1-Be(n,.2,.37))+Math.min(Be(n,.63,.8),1-Be(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Na=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function lm(i,t,e,n,s,r,o=0,a=0,l,A=-.09){let c=(j,it,V,P)=>n("bidon",16777215,j,it,V,1,1,1,P);for(let j=0;j<2;j++)j<e&&c(...Na[j]);if(!t)return;let{u:h,drink:u,reach:f,sip:p,slot:m}=t,d=Math.min(Be(h,.18,.44),1-Be(h,.56,.82)),g=Be(h,.54,.72),I=Be(d,0,.32),_=!u&&l?tu(l,m,I):null,[x,y,E,C]=u?Na[m]:[.119,1.22,.17,0],v=C+(1.18-C)*d+.71*p,M=.065,B=M*(1-d),b=u?new F(x+.036,y+M*Math.cos(C),E+M*Math.sin(C)):_?new F(_.x+.012,_.y-.018,_.z):new F(x,y,E),S=A+.15*p,T=o+.075*Math.sin(a),Q=-.075*Math.cos(a),N=s+.081+Q*Math.cos(S)+.106*Math.sin(S),U=r-.122+Q*Math.sin(S)-.106*Math.cos(S),L=.012+.012*d,z=.018+.014*d,G=u?new F(T+.036,N-.105*Math.cos(v),U-.105*Math.sin(v)):new F(T+L,N-z-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),k=1-d,Z=b.multiplyScalar(k*k*k).addScaledVector(new F(u?.33:.39,u?.86:1.01,u?-.17:.08),3*k*k*d).addScaledVector(new F(.32,1.04,r-.43),3*k*d*d).addScaledVector(G,d**3);if(i.lerp(Z,f),i.x+=(u?.095:.14+(2-m)*.024)*4*f*(1-f),u||(i.y-=(2-m)*.021*4*f*(1-f)),u)h<.18||h>.82?c(x,y,E,C):c(i.x-.036,i.y-B*Math.cos(v),i.z-B*Math.sin(v),v);else if(_&&h<.82){let j=h<.18?_:new F(i.x-L,i.y+z,i.z),it=1-Be(h,.757,.82);eu(n,j,d,g,wp(m,I)*it)}}var Yv=new F(0,0,1),im=new F,sm=new ye,rm=new ye,om=new An;function Am(i,t,e,n,s,r){return im.subVectors(t,i).normalize(),sm.setFromUnitVectors(Yv,im),rm.setFromEuler(om.set(n,s,r)).slerp(sm,e),om.setFromQuaternion(rm)}var Wv=new F,qv=new F;function hm(i,t,e,n,s=0,r=0,o=0){let a=Wv.subVectors(t,i),l=a.length();a.normalize();let A=Be(o,0,.42)*(1-Be(t.y,1.13,1.36)),c=qv.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);c.addScaledVector(a,-c.dot(a)).normalize();let h=.304,u=.315,f=(l*l+h*h-u*u)/(2*Math.max(.01,l));n.copy(i).addScaledVector(a,f).addScaledVector(c,Math.sqrt(Math.max(0,h*h-f*f)))}function um(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=Be(s,-.3,.85)*(1-Be(s,2.3,4.25)),a=Be(r,0,.38)*(1-Be(r,.98,1.72));e=Math.max(e,o*a)}return e}function fm(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),l=r<2,A=s?-.046:.052,c=t.clone();c.y+=A;let h=l?Na[r]:null,u=h?new F(n*.07,h[1]+A,h[2]-.03):a,f=new F(n*.36,1.01,.012),p=Be(e,0,.19),m=Be(e,.19,.45),d=Be(e,.16,.45),g=Be(e,.55,.7),I=Be(e,.7,.87),_=Be(e,.87,1);if(s){let E=i.clone();i.lerp(a,p).lerp(c,m).lerp(E,Be(e,.55,.86))}else{let E=i.clone();i.lerp(c,d).lerp(f,g).lerp(u,I).lerp(E,_)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let y=s?0:(h?.[3]??0)*I;if(!s&&e>=.87){if(!l)return;x.set(h[0],h[1],h[2])}l?o("bidon",16777215,x.x,x.y,x.z,1,1,1,y):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function dm(i){return Be(i,.59,.78)*(1-Be(i,.87,1))}function sA(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var Jv=new F,Xv=new F,Zv=new F;function gm(i,t,e,n,s=0,r=0,o=null,a=sA()){let l=i+(t>0?Math.PI:0),A=Math.cos(l),c=Math.sin(l),h=a.pedal.set(.095*t,.32+.169*A,.03-.169*c),f=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*c+.068*A+.062*c*A,p=-.055+(o?.ankleDrive??1)*(f+.055),m=h;if(o?.support===t&&o.free>0){let{free:Q,travel:N,rock:U}=o,L=4*Q*(1-Q),z=t*(.242+.012*(1-t)),G=(.038-z*Math.sin(U))/Math.cos(U);m=(a.shoe&&a.shoe!==h?a.shoe:new F).set(z,G,-.066+Math.min(N,.21)),m.lerp(h,1-Q),m.x+=t*.052*L,m.y+=.065*L,p+=(-.39-p)*Q}let d=a.ankle.set(m.x,m.y+.063*Math.cos(p)-.065*Math.sin(p),m.z+.063*Math.sin(p)+.065*Math.cos(p)),g=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),I=Jv.subVectors(g,d),_=I.length();I.normalize();let x=Math.max(0,-t*r)*Math.max(0,A),y=Xv.set(t*(.045+.045*A+x),I.z,-I.y);y.addScaledVector(I,-y.dot(I)).normalize();let E=.449,C=.439,v=(_*_+C*C-E*E)/(2*_),M=Math.sqrt(Math.max(0,C*C-v*v)),B=a.knee.copy(d).addScaledVector(I,v);if(t*(B.x+M*y.x)<.087&&M>1e-6){let Q=Zv.set(t,0,0);Q.addScaledVector(I,-Q.dot(I)).normalize();let N=Math.min(1,(.087-t*B.x)/(M*Math.abs(Q.x)));y.addScaledVector(Q,-y.dot(Q)).normalize().multiplyScalar(Math.sqrt(1-N*N)).addScaledVector(Q,N)}B.addScaledVector(y,M);let b=o?.tension??0,S=Math.max(0,.866*c+.5*A),T=Math.max(0,.766*c-.643*A);return a.quad=b*S*S,a.calf=b*T*T,a.shoe=m,a.pitch=p,a}var pm=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function mm(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(x=>pm[x]):pm.slice(),e=t.findIndex(([x])=>x===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,{geometry:r,position:o,normal:a,next:l,reset:A,finish:c}=kl(t.length,n,s,I);r.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(x=>x[4]===2),last:t.findLastIndex(x=>x[4]===2)};let h=new ve({vertexColors:!0,shininess:15,specular:1513252}),u=new Wt(r,h);i||Ul(u,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let f=[new _t(2435128),null,null,new _t(15658737)],p=Array.from({length:n},(x,y)=>[Math.sin(2*Math.PI*y/n),Math.cos(2*Math.PI*y/n)]),m=[-1,1].map(x=>{let y=new Float32Array(t.length*n);for(let[E,[C,,,,v]]of t.entries())for(let[M,[B,b]]of p.entries()){let S=Math.max(0,-x*B),T=Math.max(0,b),Q=Math.exp(-(((C-1)/.105)**2)),N=Math.exp(-(((C-1.32)/.21)**2)),U=Math.exp(-(((C-.655)/.052)**2)),L=Math.exp(-(((C-1.56)/.048)**2)),z=v===0&&x*B>.55?1.52:1,G=v===2?.88-.3*Q*T-.24*U-.15*L+N*(.29*T-.17*S)+.14*T*T:1;y[E*n+M]=z*G*(1-.36*S)*(C<.15?.72:1)*(C>1.93?.76:1)}return y}),d=[-1,1].map(x=>{let y=B=>t.map(([b,S,T,Q])=>p.map(([N,U])=>{let L=x*N,z=Math.max(0,U),G=Math.max(0,-U),k=(Ct,Rt)=>Math.exp(-(((b-Ct)/Rt)**2)),Z=k(1.36,.166)*Math.max(0,-L),j=k(1.275,.135)*Math.max(0,L),it=Z+j,V=k(1.8,.123),P=k(.69,.184)*Math.max(0,-L),H=N*(S+.004*it+.003*P-.004*V*z+.003*k(1.94-.033*L,.05)),$=Q+U*T+z*(.018*it-.005*k(1.32,.17)+.004*V*z)-G*(.005*P+.004*k(.99,.064)*G),q=b>1.06&&b<1.55?k(1.31-.036*L,.129):0,st=b>.15&&b<.94?k(.58-.07*L,.203):0,mt=N*(q*(.0027*z-.0012*G)+st*(.0027*G-.001*z)),lt=q*z*(.002+.005*it)-st*G*(.003+.002*P);return new F(H+B*mt,-.444*b,$+B*lt)})),E=y(0),C=y(1);function v(B,b,S){let T=B[Math.min(b+1,B.length-1)][S].clone().sub(B[Math.max(0,b-1)][S]),Q=B[b][(S+1)%n].clone().sub(B[b][(S+n-1)%n]);return T.cross(Q).normalize()}let M=new Float32Array(E.length*n*12);for(let B=0;B<E.length;B++)for(let b=0;b<n;b++){let S=E[B][b],T=v(E,B,b),Q=v(C,B,b).sub(T),N=Math.max(0,.142-Math.abs(t[B][0]-1))**2/(4*.142)*(1-en.smoothstep(S.z,-.025,.047)),U=B*n+b;M.set([S.x,S.z,T.x,T.y,T.z,N,C[B][b].x-S.x,C[B][b].z-S.z,Q.x,Q.y,Q.z,m[x>0?1:0][U]],12*U)}return M}),g=t.map(([x])=>en.smoothstep(x,.56,1.44));function I(x,y,E,C,v){let M=d[v>0?1:0];f[1]=yi(C),f[2]=yi(E);let B=11;for(let b of t){let S=f[b[4]];for(let T=0;T<n;T++,B+=12){let Q=M[B];x.setXYZ(y++,Q*S.r,Q*S.g,Q*S.b)}}}function _(x,y,E,C,v){let{hip:M,knee:B,ankle:b}=y,S=Math.atan2(B.z-M.z,M.y-B.y),T=Math.atan2(b.z-B.z,B.y-b.y),Q=M.x+b.x-2*B.x,N=M.y+b.y-2*B.y,U=M.z+b.z-2*B.z,L=x.elements,z=d[E>0?1:0],G=0,k=l(C,v,E);k||u.position.set(L[12],L[13],L[14]);let Z=L[12]-u.position.x,j=L[13]-u.position.y,it=L[14]-u.position.z;for(let V=0;V<t.length;V++){let P=t[V][0],H=P<1?M:B,$=P<1?B:b,q=P<1?P:P-1,st=H.x+($.x-H.x)*q,mt=H.y+($.y-H.y)*q,lt=H.z+($.z-H.z)*q,Ct=g[V],Rt=S+(T-S)*Ct,Ft=Math.sin(Rt),Dt=Math.cos(Rt),Vt=P<1?y.quad:y.calf;for(let Ae=0;Ae<n;Ae++,G+=12){let ie=z[G]+Vt*z[G+6],Ge=z[G+1]+Vt*z[G+7],Ut=z[G+2]+Vt*z[G+8],we=z[G+3]+Vt*z[G+9],ge=z[G+4]+Vt*z[G+10],xe=z[G+5],K=st+ie+xe*Q,me=mt+Ft*Ge+xe*N,Kt=lt+Dt*Ge+xe*U,se=ge*Ft+we*Dt,At=ge*Dt-we*Ft;o.setXYZ(k,L[0]*K+L[4]*me+L[8]*Kt+Z,L[1]*K+L[5]*me+L[9]*Kt+j,L[2]*K+L[6]*me+L[10]*Kt+it),a.setXYZ(k,L[0]*Ut+L[4]*se+L[8]*At,L[1]*Ut+L[5]*se+L[9]*At,L[2]*Ut+L[6]*se+L[10]*At),k++}}}return{mesh:u,add:_,finish:c,reset:A,rivals:s/2-1}}function vs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Qt;l.morphTargetsRelative=a;let A=0;for(let c=0;c<i.length;++c){let h=i[c],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(A,p,c),A+=p}}if(e){let c=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+c);c+=i[u].attributes.position.count}l.setIndex(h)}for(let c in r){let h=rA(r[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<h;++u){let f=[];for(let m=0;m<o[c].length;++m)f.push(o[c][m][u]);let p=rA(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function rA(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let c=i[A];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=c.isInterleavedBufferAttribute?We:c.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ht(o,e,n),l=0;for(let A=0;A<i.length;++A){let c=i[A];if(c.isInterleavedBufferAttribute){let h=l/e;for(let u=0,f=c.count;u<f;u++)for(let p=0;p<e;p++){let m=c.getComponent(u,p);a.setComponent(u+h,p,m)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var jv=new Float64Array(1),gT=new Int32Array(jv.buffer);var Ou=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Ua=1514277,oA=3290435,$v=16119023,Gu=10924734;function ku(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(p=>Ou[p]):e?[0,2,4,6,8,10,12,14,16,17].map(p=>Ou[p]):Ou,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([p,m])=>[-p,m])),o=[],a=[],l=[],A=r.length;for(let[p,m,d,g]of n)for(let[I,[_,x]]of r.entries()){let y=o.length/3;o.push(_*m,d+(g-d)*x,p);let E=x<=.15?Ua:x<.2||p>32&&p<117&&x>.85?oA:p>=128?Ua:p>=117?Gu:$v;if(new _t(E).multiplyScalar(x<.25?.68:1).toArray(a,y*3),y>=A){let C=I===A-1?y-A+1:y+1;l.push(y-A,y,C,C,C-A,y-A)}}for(let p=1;p<A-1;p++){let m=o.length/3-A;l.push(0,p,p+1,m,m+p+1,m+p)}let c=new Qt;c.setIndex(l),c.setAttribute("position",new pt(o,3)),c.setAttribute("color",new pt(a,3)),c.computeVertexNormals();let h=[c];function u(p,m,d,g,I){p.translate(d,g,I),p.deleteAttribute("uv");let _=[],x=new _t(m);for(let y=0;y<p.attributes.position.count;y++)x.toArray(_,y*3);p.setAttribute("color",new pt(_,3)),h.push(p)}if(!t){u(new vn(44,7,45),oA,0,3,0),u(new vn(37,6,28),Ua,0,8,99);for(let[d,g,I]of[[-34,73,51],[1,91,48]]){let _=new Hn([-1,-.74,0,.74,1].map(x=>new F(x*I,g+2-21*x*x,d)));u(new si(_,i?4:8,3.4,5),Gu,0,0,0);for(let x of[-1,1]){let y=new wn(10,11,7,i?7:12).rotateZ(Math.PI/2);u(y,Ua,x*(I-1),g-20,d),i||u(new wn(6,6,1,10).rotateZ(Math.PI/2),Gu,x*(I+2.5),g-20,d)}}let p=new Wt(c,null),m=new fa;m.ray.direction.set(0,-1,0),p.material={side:bn};for(let d of[-1,1])if(u(new vn(6,8,41).rotateX(.41),Ua,d*40,52,77),!i)for(let g=0;g<5;g++)for(let I=0;I<2;I++){let _=-92+g*7,x=d*(18+I*9);m.ray.origin.set(x,120,_);let y=m.intersectObject(p,!1)[0],E=new ra(1.6,6);E.applyQuaternion(new ye().setFromUnitVectors(new F(0,0,1),y.face.normal)),u(E,oA,x,y.point.y+.45,_)}}let f=vs(h);for(let p of h)p.dispose();return f.scale(.001,.001,.001)}var zu=()=>new ve({vertexColors:!0,shininess:34,specular:2369072});function Hu(i,t){let e=[],n=[],s=[];function l(c,h){let u=e.length/3;for(let[p,[m,d,g,I,_,x]]of c.entries()){let y=x===null?new _t(0):new _t(x);for(let E=0;E<h;E++){let C=2*Math.PI*E/h;if(e.push(i*(m+I*Math.cos(C)),d+_*Math.sin(C),g),n.push(y.r,y.g,y.b),!p)continue;let v=u+p*h+E,M=u+p*h+(E+1)%h;s.push(v-h,M-h,v,v,M-h,M)}}let f=u+(c.length-1)*h;for(let p=1;p<h-1;p++)s.push(u,u+p+1,u+p,f,f+p,f+p+1)}l([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let c=0;c<4;c++){let h=.036-c*.017,u=-.062+.004*c;l([[h-.009,-.034,u-.004,.005,.006,null],[h-.003,-.021,u,.008,.014,null],[h,.001,u+.012,.009,.013,null],[h,.006,-.033,.009,.014,null]],t?4:5)}l([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Qt;return A.setAttribute("position",new pt(e,3)),A.setAttribute("color",new pt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function Im(){let i=new Me({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var Cm=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function xm(i,t){let e=i?t?16:24:36,n=new fn(1,1,e,Cm.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);Cm.forEach(([a,l,A,c],h)=>{for(let u=0;u<=e;u++){let f=2*u/e-1,p=Math.PI*f*(.41+.59*f*f),m=-Math.sin(p)*l,d=Math.cos(p),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),I=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),_=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(h*(e+1)+u,m,a,c-A*d-Math.max(0,d)*(g+I+_+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function _m(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Ht(e,1)),i.setAttribute("bib",new In(new Float32Array(160),1));let s=new ve({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
`;r.vertexShader=o+`attribute float region; attribute float bib;
`+r.vertexShader.replace("#include <color_vertex>",`
      facePoint=vec4(position,region);
      styleSeed=fract((bib+2.)*vec3(.617,.283,.443));
      vColor=vec4(region==1. || region==3. ? color*instanceColor.rgb : color,1.);
      if(region==2.)vColor=vec4(.006,.009,.014,color.g);
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      if(region==1.){
        float jaw=1.-smoothstep(-.109,-.042,position.y);
        transformed.x*=1.+(styleSeed.x-.5)*.36*jaw;
        transformed.y-=jaw*(styleSeed.z-.5)*.014;
      }
    `),r.fragmentShader=o+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(abs(facePoint.w-2.)<.25) diffuseColor.a=1.;
      if(abs(facePoint.w-1.)<.25){
        float x=abs(facePoint.x), y=facePoint.y;
        float front=1.-smoothstep(-.071,-.04,facePoint.z);
        float cheeks=smoothstep(.016,.047,x)*(1.-smoothstep(.0,.034,abs(y+.049)));
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.08,.76,.75),cheeks);
        // Occlusion under the lens, chin and nose.
        diffuseColor.rgb*=.73+.27*smoothstep(.001,.027,abs(y+.018));
        float beard=1.-smoothstep(-.096,-.066,y-.041*smoothstep(.014,.074,x));
        beard=max(beard,(1.-smoothstep(.0,.009,abs(y+.063)))*(1.-smoothstep(.018,.032,x))*front);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.021,.016),beard*smoothstep(.29,.96,styleSeed.y)*.89);
        float nostril=length(vec2((x-.008)*.6,y+.049));
        diffuseColor.rgb*=1.-.82*front*(1.-smoothstep(.002,.005,nostril));
        float dy=y+.072+.004*smoothstep(.008,.026,x);
        float width=1.-smoothstep(.016,.026,x);
        float lip=width*front*(1.-smoothstep(.004,.009,abs(dy)));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.84,.49,.54),lip);
        float opening=.0017+.0035*styleSeed.x;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.007,.009),width*front*(1.-smoothstep(opening*.45,opening*1.3,abs(dy))));
      }
    `)},s}var Em=`
  if(abs(facePoint.w-2.)<.25){
    vec3 eye=normalize(vViewPosition);
    vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
    vec3 cloud=reflectedSky(ray,2.5);
    float horizon=smoothstep(-.08,.12,ray.y);
    vec3 terrain=mix(vec3(.065,.063,.072),vec3(.017,.035,.026),smoothstep(-.52,-.08,ray.y));
    vec3 coat=styleSeed.z<.33 ? vec3(1.,.28,.045) :
              styleSeed.z<.66 ? vec3(.06,.48,1.) : vec3(.07,.81,.67);
    float edge=1.-clamp(dot(normal,eye),0.,1.);
    vec3 tint=mix(coat,vec3(1.),.065+.72*edge*edge);
    vec3 mirror=tint*mix(terrain,cloud,horizon)*1.55;
    float sun=max(0.,dot(ray,normalize(vec3(-20.,15.,14.))));
    mirror+=vec3(1.5,1.35,1.12)*pow(sun,110.)*(1.-min(1.,stageWeather));
    float rim=smoothstep(.071,.096,abs(facePoint.x));
    float coverage=(1.-rim)*smoothstep(.38,.89,vColor.a);
    outgoingLight=mix(outgoingLight,mirror,.95*coverage);
  }
`;var cA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],aA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function ym(i,t,e){let n=new Qt;return n.setAttribute("position",new pt(i,3)),n.setAttribute("color",new pt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function vm(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let l=0;l<cA.length;l++){let[A,c,h,u]=cA[l],f=aA[l],p=a===0?0:f,m=a===6?0:f;for(let d=-1;d<=r+1;d++){let g=d<0||d>r,I=Math.min(1,Math.max(0,d/r)),_=(a+p+I*(1-p-m))/7,x=(_-.5)*Math.PI,y=g?.013:d===0||d===r?.002:0,E=t.length/3;t.push(Math.sin(x)*(c-y),h+Math.cos(x)*(u-y),A-(g&&l>=5?.009:0));let C=g?.024:l===8?.18:d===0||d===r?.76:1;if(e.push(C,C,C),s.push(_,l/8),l&&d>=0){let v=E-r-3;n.push(v-1,E-1,E,v-1,E,v)}}}let o=ym(t,e,n);return o.setAttribute("uv",new pt(s,2)),o}function Bm(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let c of e){let[h,u,f,p]=cA[c];for(let m=0;m<=t;m++){let d=m/t,g=Math.PI*(d-.5),I=n.length/3;n.push(u*Math.sin(g),f+p*Math.cos(g),h),o.push(d,c/8);let _=m===0||m===t?.38:1;s.push(_,_,_),c&&m&&r.push(I-t-2,I-1,I,I-t-2,I,I-t-1)}}let a=n.length/3;for(let c=0;c<e.length;c++){let[h,u,f]=cA[e[c]];for(let m of[-1,1])n.push(m*u,f,h),o.push(0,0),s.push(.025,.025,.025);let p=a+2*c;c&&r.push(p-2,p-1,p,p,p-1,p+1)}let l=(e.length-1)*(t+1);for(let c=1;c<t;c++)r.push(0,c,c+1,l,l+c+1,l+c);let A=ym(n,s,r);return A.setAttribute("uv",new pt(o,2)),A}function Mm(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,l=Math.abs(a-3.5),A=o*8,c=Math.floor(A),h=aA[c]+(A-c)*(aA[c+1]-aA[c]),u=Math.abs(a-Math.round(a)),f=a>.5&&a<6.5&&u<h,p=1,m=0,d=0;(l>2.55&&o>.22+.17*(l-2.55)||l<.44&&o>.47+l*.32||l>1.6&&o>.68&&o<.76)&&(p=0,m=1),(l>2.55&&l<2.72&&o>.33&&o<.71||l<.41&&o>.73&&o<.76)&&(p=0,m=0,d=1);let g=f?.017:u<h+.048&&l<3?.54:1,I=4*(n*256+s);t[I]=Math.round(p*g*255),t[I+1]=Math.round(m*g*255),t[I+2]=Math.round(d*g*255),t[I+3]=255}let e=new Re(t,256,256);return e.generateMipmaps=!0,e.minFilter=Fe,e.magFilter=ce,e.needsUpdate=!0,e}function Vu(i,t,e,n){i.setAttribute("trim",new In(new Float32Array(480),3).setUsage(qe));let s={vertexColors:!0,map:t,side:e?ne:bn},r=e&&!n?new Vs({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new ve({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function Sm(i,t,e,n,s){i.leftGlove=Hu(-1,e),i.rightGlove=Hu(1,e),t.leftGlove=t.rightGlove=Im();let r=e?8:16,o=1579814,a=790297,l=4408404,A=12813145,c=new ve({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(I,_){let x=new _t(_),y=new Float32Array(I.attributes.position.count*3);for(let E=0;E<y.length;E+=3)x.toArray(y,E);I.setAttribute("color",new Ht(y,3)),h.push(I)}function f(I,_=c){i[I]=vs(h),t[I]=I==="head"||I==="packHead"?_m(i[I],h):_;for(let x of h)x.dispose();h.length=0}function p(I,_,x,y,E,C,v,M=0){u(new Cn(1,r,Math.max(5,r/2)).scale(E,C,v).rotateX(M).translate(_,x,y),I)}function m(I,_,x){u(new si(new Hn(_.map(y=>new F(...y))),e?4:9,x,e?3:5),I)}function d(I,_){u(xm(I,e),_);let x=I?10:22,y=[.033,.026,.014,.005,-.017,-.024],E=new fn(1,1,x,y.length-1),C=[];for(let[v,M]of y.entries())for(let B=0;B<=x;B++){let b=2.82*(B/x-.5),S=Math.abs(Math.sin(b)),T=v>2?.016*Math.pow(S,4)+.014*Math.max(0,1-S*5):0;E.attributes.position.setXYZ(v*(x+1)+B,-.096*Math.sin(b),M+T,-.007-.116*Math.cos(b)+.05*M+4.8*M*M),C.push(0,v===0||v===y.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new pt(C,3)),E.userData.region=2,h.push(E)}d(!1,A),p(4139299,0,.015,.035,.092,.091,.085);for(let I of[-1,1]){let _=I*.087;p(A,_,-.021,.018,.016,.03,.019,-.2),m(o,[[_,.07,-.039],[_,-.022,-.009],[_*.77,-.071,.016],[_*.9,.069,.068]],.005),m(a,[[_*.77,-.071,.016],[_*.61,-.095,-.012],[_*.15,-.113,-.021]],.005),m(o,[[_,.019,-.065],[_*1.09,.019,-.026],[_*1.03,.005,.038]],.005)}p(a,0,.064,.012,.105,.086,.137,.18),p(o,0,.004,.115,.035,.015,.012),p(l,0,.004,.126,.015,.012,.005),f("head");{let I=(_,x,y,E,C,v,M)=>u(new Cn(1,e?6:8,e?4:5).scale(E,C,v).translate(_,x,y),M);d(!0,16777215),I(0,.006,.043,.09,.088,.077,4730935),I(0,.065,.015,.104,.083,.135,2368821),I(0,.005,.123,.03,.014,.009,6711420);for(let _ of[-1,1]){let x=.087*_;I(x,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[y,E]of[[new F(x,.05,-.05),new F(x*.88,-.081,.005)],[new F(x*.88,-.081,.005),new F(x,.05,.075)]]){let C=new wn(.005,.005,y.distanceTo(E),4,1,!0);C.applyQuaternion(new ye().setFromUnitVectors(new F(0,1,0),E.clone().sub(y).normalize())),u(C.translate(...y.lerp(E,.5).toArray()),2434097)}}f("packHead")}i.helmet=Bm(e),i.shell=vm(e);let g=Mm();if(t.helmet=Vu(i.helmet,g,!1,e),t.shell=Vu(i.shell,g,!0,e),n){for(let I of[t.head,t.packHead])Sa(I,n,s,Em);e||Sa(t.shell,n,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}i.shoe=ku(e),t.shoe=zu()}function wm(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],l=[],A=e?14:28;for(let p=0;p<r.length;p++){let[m,d,g,I]=r[p];for(let _=0;_<=A;_++){let x=_/A,y=(x-.5)*Math.PI*2,E=Math.sin(y),C=Math.cos(y),v=.014*Math.exp(-E*E*35)*Math.max(0,C),M=o.length/3;o.push(E*d,m,I+g*C-v),a.push(x,(m+.108)/.232),p&&_&&l.push(M-A-2,M-A-1,M-1,M-1,M-A-1,M)}}let c=new Qt;c.setAttribute("position",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let f=h.getContext("2d");n.forEach(([p,m,d],g)=>{f.save(),f.translate(g%4*u,Math.floor(g/4)*u/4),f.scale(u/1024,u/1024),f.beginPath(),f.rect(0,0,1024,256),f.clip(),f.fillStyle="#242739",f.fillRect(0,0,1024,256);for(let _ of[-1,1]){f.beginPath(),f.moveTo(512+_*62,256),f.bezierCurveTo(512+_*145,164,512+_*87,70,512+_*78,0),f.lineTo(512+_*222,0),f.lineTo(512+_*230,256),f.closePath(),f.fillStyle="#32374c",f.fill(),f.strokeStyle="#151928",f.lineWidth=6,f.stroke(),f.lineWidth=1,f.strokeStyle="#53576a",f.stroke();let x=512+_*124;f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(x-21,112,42,8),f.fillStyle="#dae2e7",f.fillRect(x-13,125,26,4),f.beginPath(),f.moveTo(512+_*165,0),f.quadraticCurveTo(512+_*213,98,512+_*178,250),f.lineWidth=9,f.strokeStyle="#"+d.toString(16).padStart(6,"0"),f.stroke();let y=f.createRadialGradient(512+_*59,130,4,512+_*59,130,103);y.addColorStop(0,"#c6d5ff18"),y.addColorStop(.6,"#a2acdc07"),y.addColorStop(1,"#0b102400"),f.fillStyle=y,f.fillRect(300,0,424,256)}f.strokeStyle="#121626",f.lineWidth=3,f.beginPath(),f.moveTo(512,136),f.lineTo(512,256),f.stroke(),f.textAlign="center",f.fillStyle="#efeff4",f.font="italic 900 36px Arial",f.fillText(p,512,109,158),f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(470,115,84,4);let I=f.createLinearGradient(0,0,0,256);I.addColorStop(0,"#0a0f27bd"),I.addColorStop(.32,"#00000000"),I.addColorStop(.63,"#00000000"),I.addColorStop(.93,"#070916bc"),f.fillStyle=I,f.fillRect(0,0,1024,256),f.restore()}),t.bibPanel=s(c,new ve({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=c}function bm(i,t,e=!1){i.packShoe=ku(e,!0),t.packShoe=zu()}import{gears as tB,sprockets as eB}from"./gearing.js";var hr=Math.PI*2,bo=.0127,Pa=.057,Ku=50,Rm=23,Dm=Ku/Rm,Yu=i=>.039+eB.indexOf(i)*.00348,Wu=i=>i===50?Pa:.048;function Qm({front:i,rear:t}){let e=Wu(i),n=Yu(t),s=[{x:e,y:.32,z:.03,r:i*bo/hr},{x:n,y:.344,z:.51,r:t*bo/hr},{x:n,y:0,z:.504,r:-11*bo/hr},{x:n,y:0,z:0,r:12*bo/hr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let l=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(l),s[3].z=s[2].z+.095*Math.sin(l),Fm(!0,s).at(-1).distance<120*bo?r=l:o=l}return s}var lA=Qm({front:Ku,rear:Rm}),qu=tB.map(Qm);function Fm(i,t=lA){let e=t.map(({y:r,z:o,r:a},l)=>{let A=t[(l+1)%t.length],c=A.y-r,h=A.z-o;return Math.atan2(h,c)-Math.acos((a-A.r)/Math.hypot(c,h))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:l}=t[r],A=e[(r+3)%4],c=Math.sign(l),h=c*((c*(e[r]-A)+hr)%hr),u=t[r].x??Pa,f=Math.ceil(Math.abs(h)*(i?4:8));for(let p=0;p<=f;p++){let m=A+h*p/f,d=Math.cos(m),g=Math.sin(m),I=o+d*l,_=a+g*l;p?s+=Math.abs(h*l)/f:r&&(s+=Math.hypot(I-n.at(-1).y,_-n.at(-1).z,u-n.at(-1).x)),n.push({x:u,y:I,z:_,ny:d,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function nB(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Re(i,64,16);return t.colorSpace=pe,t.wrapS=Oe,t.magFilter=ce,t.minFilter=Fe,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Lm(i,t,e){i.driveChain=Tm(e,lA);let n=qu.map(s=>Tm(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new ve({map:nB(),shininess:42,specular:3685698})}function Tm(i,t){let e=Fm(i,t),n=e.at(-1).distance,s=Math.round(n/(bo*2)),r=[],o=[],a=[],l=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:f,ny:p,nz:m,distance:d}of e)for(let g=0;g<4;g++){let I=A[g],_=A[(g+1)%4],x=(I[0]+_[0])*.5,y=(I[1]+_[1])*.5,E=r.length/3;for(let[C,v]of[I,_])r.push(h+C*.0031,u+p*v*.0042,f+m*v*.0042),o.push(x,y*p,y*m),a.push(d*s/n,v*.5+.5);E>=8&&l.push(E-8,E-7,E,E,E-7,E+1)}let c=new Qt;return c.setAttribute("position",new pt(r,3)),c.setAttribute("normal",new pt(o,3)),c.setAttribute("uv",new pt(a,2)),c.setIndex(l),c}function Nm(i){let t=i*Ku/(2*hr);return t-Math.floor(t)}import{saddleRise as To}from"./bike-fit.js";import{sprockets as iB}from"./gearing.js";function AA(i){let t=new F(0,1,0),e=new F,n=new F,s=new ye,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(l,A){l.userData.tint=A,(r.rotating?r.frontParts:r.parts).push(l)}function a(l,A,c,h,u=c,f=i,p=!1){e.fromArray(A).sub(n.fromArray(l)),n.addScaledVector(e,.5);let m=new wn(u,c,e.length(),f,1,!p);m.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(m.translate(n.x,n.y,n.z),h)}return r}function hA(i,t){let e=vs(i),n=e.attributes.position.count,s=new Float32Array(n*3),r=t==null?null:new Uint8Array(n),o=new _t,a=0;for(let l of i){let A=a+l.attributes.position.count,c=l.userData.tint;r&&c===t&&r.fill(1,a,A),o.set(c);for(let h=a;h<A;h++)o.toArray(s,h*3);a=A,l.dispose()}return i.length=0,e.setAttribute("color",new Ht(s,3)),r&&e.setAttribute("teamPaint",new Ht(r,1)),e}function Um(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,l=1053207,A=15987695,c=9804450,h=16763909,u=e?6:12,f=e?24:48,p=AA(u),{parts:m,frontParts:d,paint:g,tube:I}=p,_=e?new ve({vertexColors:!0,shininess:50}):new Vs({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),x=new ve({vertexColors:!0,shininess:21,specular:3684410});function y(P,H=x,$=m){let q=P==="carbonFork"||P==="carbonFrame"||P==="carbonWheel";i[P]=hA($,q?h:null),t[P]=H}function E(P,H,$,q,st=f){I([P-$/2,0,0],[P+$/2,0,0],H,q,H,st,!0)}function C(P,H,$,q=10){let st=new Hn(P.map(mt=>new n(...mt)));g(new si(st,e?Math.ceil(q*.65):q,H,u),$)}function v(P,H,$,q,st,mt,lt,Ct=0){g(new Cn(1,u+2,e?5:8).scale(q,st,mt).rotateX(Ct).translate(P,H,$),lt)}let M=[0,.32,.03],B=[0,.795,.147],b=[0,.712,-.442],S=[0,.868,-.395];I(M,B,.035,h,.022),I(B,[0,.93+To,.185],.017,o,.014),I(M,b,.039,h,.031),I(b,S,.03,o,.024),I(B,S,.019,o,.025),p.rotating=!0,I(S,[0,.91,-.382],.018,a),I([0,.91,-.382],[0,.93,-.528],.021,a,.016),I([-.185,.93,-.528],[.185,.93,-.528],.015,a),p.rotating=!1,I([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let P of[-1,1]){let H=[P*.074,.344,.51],$=[P*.045,.344,-.51],q=P*.207;I(H,[P*.019,.728,.132],.009,h,.014),I(H,[P*.039,.32,.03],.01,o,.019),p.rotating=!0,I($,[P*.02,.712,-.442],.012,h,.021),p.rotating=!1,I([P*.019,.728,.132],B,.014,h,.017),I([P*.055,.344,.51],[P*.074,.344,.51],.015,c,.011,u,!0),p.rotating=!0,C([[P*.164,.93,-.528],[q,.93,-.557],[q,.914,-.607],[q,.84,-.612],[q,.789,-.535],[q,.785,-.438]],.015,l,15),I([q,.898,-.59],[q,.96,-.617],.021,a,.014),v(q,.952,-.613,.017,.016,.018,l),v(q,.917,-.602,.021,.023,.031,a,.3),I([q,.785,-.442],[q,.785,-.436],.015,a,.015,u,!0),I([q,.916,-.618],[q,.812,-.637],.009,c,.005),e||(C([[q,.923,-.56],[P*.149,.86,-.54],[P*.072,.829,-.34],[0,.755,-.415]],.002,l),p.rotating=!1,I([P*.023,.93+To,.264],[P*.022,.944+To,.106],.004,c)),p.rotating=!1}v(0,.95+To,.208,.082,.021,.112,o,-.035),v(0,.945+To,.113,.034,.017,.089,l),v(0,.949+To,.278,.06,.008,.029,h);for(let[,P,H,$]of Na){let q=Math.cos($),st=Math.sin($),mt=Math.sign($),lt=(Rt,Ft,Dt=0)=>[Dt,P+Rt*q-mt*Ft*st,H+Rt*st+mt*Ft*q],Ct=(Rt,Ft,Dt=.004,Vt=a)=>I(Rt,Ft,Dt,Vt,Dt,e?4:6);Ct(lt(-.135,.044),lt(.005,.044),.006),Ct(lt(-.136,.044),lt(-.136,-.012));for(let Rt of[-.105,-.041])Ct(lt(Rt,.04),lt(Rt,.068),.006,c);for(let Rt of[-1,1]){let Ft=lt(-.116,0,Rt*.041),Dt=lt(-.012,0,Rt*.041);Ct(lt(-.127,.044),Ft),Ct(Ft,Dt),Ct(Dt,lt(.002,.044))}}let T=[.085,.302,.535];I([.078,.344,.51],T,.009,a,.013),I([.076,.344,.51],[.087,.344,.51],.011,c,.011,u,!0);for(let[P,H,$]of[[-.51,.18,-.04],[.51,-.79,-.066]]){p.rotating=P<0;let q=.344+.072*Math.cos(H),st=P+.072*Math.sin(H),mt=($-.034)/2;g(new vn(.028+Math.abs($+.034),.026,.053).rotateX(H).translate(mt,q,st),o),e||g(new vn(.004,.012,.032).rotateX(H).translate($-.014,q,st),c)}p.rotating=!1;let Q=m.reduce((P,H)=>P+H.attributes.position.count,0);function N(P){let H=P[2].x??.057,$=[H+.016,P[2].y,P[2].z];for(let q of[-.011,.011])I([T[0],T[1],T[2]+q],[$[0],$[1],$[2]+q],.007,o);I([H+.008,P[2].y,P[2].z],$,.014,a,.017,u,!0);for(let q of[-1,1]){let st=H+q*.007;I([st,P[2].y,P[2].z],[st,P[3].y,P[3].z],.006,a,.005)}for(let{y:q,z:st,r:mt}of P.slice(2)){let lt=Math.abs(mt)-.003;I([H-.002,q,st],[H+.002,q,st],lt,l,lt,e?10:18,!0),I([H-.009,q,st],[H+.009,q,st],.007,c,.007,u,!0),I([H+.009,q,st],[H+.011,q,st],.004,l,.004,6,!0)}}N(lA),y("carbonFrame",_);let U=i.carbonFrame,L=["position","normal"],z=L.map(P=>U.attributes[P].array.slice(Q*3)),G=qu.map(P=>{N(P);let H=L.map($=>rA(m.map(q=>q.attributes[$])).array);for(let $ of m)$.dispose();return m.length=0,H}),k;U.userData.setGear=P=>{if(k===P)return;k=P;let H=G[P]??z;for(let $=0;$<L.length;$++){let q=U.attributes[L[$]];q.array.set(H[$],Q*3),q.clearUpdateRanges(),q.addUpdateRange(Q*3,H[$].length),q.needsUpdate=!0}},Lm(i,t,e),qp(i,t,Q,G,z),y("carbonFork",t.rivalFrame,d);let Z=P=>[0,P,0];I(Z(-.134),Z(.035),.037,A,.038,u,!0),I(Z(-.102),Z(-.045),.039,o),I(Z(.014),Z(.036),.039,h),I(Z(.035),Z(.067),.038,A,.029),I(Z(.067),Z(.085),.029,o,.016,u,!0),I(Z(.085),Z(.105),.009,h,.01,u,!0),y("bidon"),g(new ls(.329,.015,e?5:8,f).rotateY(s/2),l);let j=new Hs([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([P,H])=>new Bt(P,H)),f).rotateZ(s/2);g(j,a),E(0,.015,.085,c,u);for(let P of[-1,1]){let q=function(st,mt){if(P>0){let lt=st.index.array;for(let Ct=0;Ct<lt.length;Ct+=3)[lt[Ct],lt[Ct+1]]=[lt[Ct+1],lt[Ct]];st.computeVertexNormals()}g(st,mt)},H=-.034+P*9e-4,$=(st,mt,lt,Ct=0,Rt=r)=>new gi(st,mt,lt,1,Ct,Rt).rotateY(-s/2).translate(H,0,0);q($(.063,.08,e?18:36),11383477),q($(.013,.027,e?12:24),a);for(let st=0;st<6;st++){let mt=r*st/6;q($(.026,.064,3,mt,.17),5856868)}}for(let P=0;P<3;P++)for(let H of[-1,1]){let $=r*P/3;g(new gi(.296,.307,e?4:8,1,$,.39).rotateY(H*s/2).translate(H*.012,0,0),A),g(new gi(.296,.307,3,1,$+.42,.105).rotateY(H*s/2).translate(H*.012,0,0),h)}let it=m[0].index.count;y("carbonWheel",Ra(x)),i.carbonWheel.userData.shadowIndices=it;for(let[P,H]of iB.entries())E(Yu(H),H*.0127/r-.0016,.0016,P%2?c:7830918,e?10:20);E(.056,.016,.038,o,u);for(let P=0;P<5;P++){let H=r*P/5;I([.074,.013*Math.cos(H),.013*Math.sin(H)],[.076,.013*Math.cos(H),.013*Math.sin(H)],.003,c,.003,5,!0)}y("cassette");function V(P,H,$,q){for(let st of[-1,1])g(new gi(P,H,f).rotateY(st*s/2).translate($+st*.002,0,0),q);I([$-.002,0,0],[$+.002,0,0],H,q,H,f)}V(.073,.096,Pa,l),V(.096,.1,Pa,c),V(.056,.067,Wu(34),a),E(.06,.037,.022,a,u);for(let P=0;P<5;P++){let H=r*P/5,$=(q,st)=>[q,st*Math.cos(H),st*Math.sin(H)];I($(.063,.025),$(.06,.081),.014,a,.009),I($(.051,.078),$(.07,.078),.004,c,.004,6,!0)}for(let P of[-1,1])I([P*.077,0,0],[P*.078,P*.169,0],.018,o,.012),I([P*.078,P*.169,0],[P*.114,P*.169,0],.007,c);y("crankset")}import{saddleRise as Ju}from"./bike-fit.js";function Pm(i,t,e){let a=new ve({vertexColors:!0,shininess:39,specular:5133148}),l=AA(e?4:6),{parts:A,frontParts:c,paint:h,tube:u}=l;function f(E,C,v=A){i[E]=hA(v,C?16777215:null),t[E]=C?Ra(C):a}let p=[0,.32,.03],m=[0,.79,.15],d=[0,.86,-.39],g=[0,.945,-.533];for(let E of[-1,1]){let C=[E*.062,.344,.51],v=[E*.046,.344,-.51];if(u(C,m,.009,16777215,.015),u(C,p,.012,2106411,.023),l.rotating=!0,u(v,d,.011,16777215,.024),u(g,[E*.208,.945,-.533],.017,1315606),!e){let M=E*.208,B=new Hn([new F(M,.945,-.533),new F(M,.922,-.603),new F(M,.85,-.613),new F(M,.795,-.54),new F(M,.79,-.435)]);h(new si(B,7,.015,4),1315606),u([M,.911,-.599],[M,.962,-.62],.022,2106411,.014,5),u([M,.923,-.617],[M,.825,-.641],.008,8949396,.004,4)}l.rotating=!1}u(p,m,.033,16777215,.024),u(m,[0,.93+Ju,.19],.018,2106411),u(m,d,.02,2106411,.026),l.rotating=!0,u(d,g,.018,2106411),l.rotating=!1,f("raceFork",a,c),h(new Cn(1,8,4).scale(.085,.026,.14).translate(0,.947+Ju,.16),1315606),e||(u([.053,.344,.51],[.075,.344,.51],.063,8949396,.029,14),u([.063,.32,.03],[.078,.32,.03],.097,2106411,.097,20),u([.072,.416,.03],[.064,.399,.51],.004,8949396),u([.072,.224,.03],[.064,.234,.5],.004,8949396),u([.064,.234,.5],[.064,.344,.51],.014,2106411)),u(p,d,.039,16777215,.029),u([0,.666,-.176],[0,.674,-.182],.018,16777215),f("frameset",a);let I=[0,.344,.51],_=[0,.344,-.51];for(let[E,C,v,M=2106411]of[[I,m,.014,16777215],[I,p,.014],[m,d,.023],[m,p,.025,16777215],[p,d,.031,16777215],[m,[0,.95+Ju,.19],.02],[d,_,.019,16777215],[d,g,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(E,C,v,M,v,3);f("bunchFrame",new Me({vertexColors:!0}));let x=e?16:28;h(new ls(.327,.017,e?4:6,x).rotateY(Math.PI/2),1315606);let y=A[0].index.count;if(!e)for(let E of[-1,1]){u([E*.008,0,0],[E*.013,0,0],.278,3356483,.316,x);let C=A.at(-1),v=C.index.array;for(let M=0;M<v.length;M+=3){let B=v[M];v[M]=v[M+1],v[M+1]=B}C.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),f("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new ls(e?.317:.316,.028,3,e?9:12).rotateY(Math.PI/2),i.distantBall=new Cn(1,e?5:6,e?3:4)}function uA(i,t,e,n){return new De({side:bn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:Ye},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":J0)+`
  varying vec2 photo,bankNormal;
  varying vec3 tint; varying vec4 slope;
  uniform float weather;
  #ifdef NEAR_GROUND
    varying vec2 detail; varying float stone;
  #endif
  void main(){
    vec3 terrainPoint=position;
    #ifndef NEAR_GROUND
      terrainPoint.y=ridgeHeight(position);
    #endif
    vec4 viewPos=modelViewMatrix*vec4(terrainPoint,1.);
    photo=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);
    float distanceToEye=length(viewPos.xyz);
    float density=weather<.5?.000106:weather<1.5?.0016:.0032;
    float mist=1.-exp(-distanceToEye*distanceToEye*density*density);
    bankNormal=normal.xz;
    float light=dot(normal,vec3(-.69,.52,.49));
    slope=vec4(terrainPoint.y,normal.y,smoothstep(28.,430.,distanceToEye),-viewPos.z);
    float grade=clamp(.95+.18*light,.77,1.12);

    float fade=1.;
    #ifdef NEAR_GROUND
      detail=uv; stone=smoothstep(1870.,2050.,position.y+95.*(1.-normal.y));
      fade=smoothstep(4.,85.,distanceToEye);
      grade*=mix(sqrt(color.g),1.,fade);
    #endif
    tint=vec3(grade,mist,fade);
    gl_Position=projectionMatrix*viewPos;
  }`,fragmentShader:iA+(e?tA:"")+nA+(e?Vl+Kl:"")+`
  uniform sampler2D aerial,stoneMap;
  uniform float weather;
  varying vec2 photo,bankNormal;
  varying vec3 tint; varying vec4 slope;
  #ifdef NEAR_GROUND
    uniform sampler2D surfaceMap;
    varying vec2 detail; varying float stone;
  #endif
  void main(){
    vec3 c=ridgePhoto(photo,texture2D(aerial,photo).rgb);
    #ifdef NEAR_GROUND
      c=valleyPhoto(photo,c);
    #endif
    if(c.b>.82)c=vec3(.24,.26,.19);
    #ifdef NEAR_GROUND
      vec3 local=texture2D(surfaceMap,detail).rgb;
      c=mix(mix(local*vec3(.72,.84,.67),texture2D(stoneMap,detail).rgb,stone),c,tint.z);
    #endif
    // Skew the two projections in opposite directions on steep faces.
    vec2 m=photo*vec2(57466.88,28733.44);
    #ifdef NEAR_GROUND
      c=alpineTurf(c,m,slope.x,slope.y,slope.w,weather);
      c=cutFace(stoneMap,c,detail,slope.x,vec3(bankNormal.x,slope.y,bankNormal.y),slope.w,weather);
    #endif
    vec3 woodland=woodLight(m,slope.x,slope.y,slope.w,weather,c);
    float crags=texture2D(stoneMap,(mat2(.8,.6,-.6,.8)*m+slope.x*vec2(-.31,.67))/316.,-.35).g;
    vec2 strata=mat2(.917,.399,-.399,.917)*m+slope.x*vec2(.47,-.63);
    strata+=(crags-.074)*vec2(16.,-11.);
    float grit=texture2D(stoneMap,strata/31.,-.35).g;
    float pasture=smoothstep(.72,.94,slope.y)*slope.z;
    float textureLight=clamp(1.+(grit-.074)*mix(15.,5.,pasture)+(crags-.074)*14.*slope.z,.45,1.85);
    float cliff=1.-smoothstep(.56,.91,slope.y+.36*(crags-.074));
    c=mix(c,vec3(.18,.176,.165),cliff*.42*tint.z);
    c=c*mix(1.,textureLight,tint.z*.82)+tint.z*vec3(.005,.007,.01);
    c*=mix(1.,cliffLight(m,slope.x,vec3(bankNormal.x,slope.y,bankNormal.y),crags-.074,weather),slope.z);
    c*=pastureLight(m,slope.x,slope.y,crags-.074,slope.w,weather,c);
    vec3 lit=c*woodland*mix(vec3(1.),alpineLight(photo,weather),tint.z);
    vec3 ground=sqrt(mountainAir(lit*tint.r*tint.r,m,slope.x,slope.w,weather));
    if(weather>.5)ground*=.79;
    if(weather>1.5){
      vec4 snow=snowLayer(photo,slope.x,vec3(bankNormal.x,slope.y,bankNormal.y),weather);
      ground=mix(ground,sqrt(snow.rgb)*tint.r,snow.a);
    }
    gl_FragColor=vec4(mix(ground,weather>.5?vec3(.74,.8,.85):mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(.19,.74,tint.g)),tint.g),1.);
  }`})}import{firstAtOrBehind as sB}from"./field-order.js";var Wi=256,oi=512,Om=4,rB=48;function Gm(){let i={value:null},t={value:0},e,n,s,r,o,a,l,A=0,c,h,u,f,p=!1;function m(_,x,y){h.min.x=Math.min(h.min.x,x),h.max.x=Math.max(h.max.x,y),h.min.y=Math.min(h.min.y,_),h.max.y=Math.max(h.max.y,_+1)}function d(_){if(!e)return;let x=i.value;if(p)x.needsUpdate=!0,_.initTexture(x),p=!1;else if(!h.isEmpty())_.copyTextureToTexture(c,x,h,h.min);else return;h.makeEmpty()}function g(){r=new Uint8Array(Wi*oi),o=new Float64Array(176),a=new Float32Array(176),l=new Uint32Array(176),u=new Uint16Array(oi),f=new Uint16Array(oi),h=new da,c=new Re(r,Wi,oi,ze);let _=new Re(r,Wi,oi,ze);_.wrapT=Oe,_.magFilter=_.minFilter=ce,i.value=_}function I(_,x=_.group){if(_.weather!==2){e=null;return}r||g();let y=Math.floor((_.p.s-rB)*Om),E=e!==_||_.time<n||y<s||y>=s+oi;if(!E&&_.time===n&&y===s)return;if(E)p=!0,r.fill(0),u.fill(Wi),f.fill(0),l.fill(0),A=1;else for(let S=s;S<y;S++){let T=S&oi-1,Q=u[T],N=f[T];if(Q>=N)continue;let U=T*Wi;r.fill(0,U+Q,U+N),m(T,Q,N),u[T]=Wi,f[T]=0}s=y,t.value=_.p.s,e=_,n=_.time,A++;let C=t.value-50,v=t.value+84,M=!E&&_.maxAdvance!=null,B=M?sB(x,v):0,b=M?C-_.maxAdvance-.001:-1/0;for(let S=B;S<x.length;S++){let T=x[S];if(T.previous<b)break;if(T.s<C||T.s>v)continue;let Q=T.id,N=Math.max(-.26,Math.min(.26,Math.atan2(T.crossSpeed||0,Math.max(3,T.v)))),U=(T.s-.51*Math.cos(N))*Om-.5,L=(T.x-.51*Math.sin(N))*32+Wi/2-.5,z=l[Q]===A-1?o[Q]:NaN,G=a[Q];if(l[Q]=A,o[Q]=U,a[Q]=L,!(U>z)||z>=y+oi||U<y||U-z>oi)continue;let k=Math.min(Math.floor(U),y+oi-1);for(let Z=Math.max(y,Math.floor(z)+1);Z<=k;Z++){let j=G+(L-G)*((Z-z)/(U-z)),it=Z&oi-1,V=it*Wi,P=Math.max(0,Math.ceil(j-1.6)),H=Math.min(Wi,Math.floor(j+1.6)+1);if(!(P>=H)){for(let $=P;$<H;$++){let q=($-j)/1.6,st=V+$;r[st]=Math.min(255,r[st]+Math.round((1-q*q)*137))}u[it]=Math.min(u[it],P),f[it]=Math.max(f[it],H),m(it,P,H)}}}}return{texture:i,focus:t,update:I,flush:d}}import{direction as oB}from"./race.js";var Yn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],aB=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],km=Yn.map((i,t)=>oB(i)+aB[t]*Math.PI/180),Hm=Yn.at(-1);function Vm(i){return i<0||i>=Hm}function zm(i){if(Vm(i))return-1;let t=0;for(;Yn[t+1]<=i;)t++;return t}function cB(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&La(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,Yn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(Yn[s],r.controller.signal).then(o=>{t.get(s)!==r?La(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function Km(i,t,e){let n=cB(async(c,h)=>{let u=await jl("d618/"+c+".webp",t,h,1280,736),f=new Ke(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=ce,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new Bt},travel:{value:new Bt}},r=new Wt(new Cn(450,32,18),new De({side:je,uniforms:s,depthWrite:!1,depthTest:!1,blending:jr,blendSrc:ga,blendDst:ma,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
 vec4 samplePhoto(sampler2D photo,vec2 angles,float ground,float a,float advance){
 float x=angles.x+a;
 x=mod(x+3.141593,6.283185)-3.141593;
 // A distant hillside has much less optical flow than a roadside hedge.
 float depth=mix(115.,30.,smoothstep(.12,.92,abs(x))*ground);
 float scale=1.-clamp(advance/depth,-.29,.29);
 vec2 uv=vec2(.5,.60869565)+vec2(x/2.792527,-angles.y/1.605703)*scale;
 float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
 return vec4(texture2D(photo,uv).rgb,smoothstep(0.,.045,edge));
 }
 void main(){
 vec3 ray=normalize(v);
 if(ray.y<=-.115) discard;
 vec2 angles=vec2(atan(ray.x,-ray.z),asin(ray.y)+.053);
 float ground=1.-smoothstep(.02,.44,angles.y);
 vec4 col=samplePhoto(first,angles,ground,axis.x,travel.x);
 if(blend>0.) {
   col=mix(col,samplePhoto(second,angles,ground,axis.y,travel.y),blend);
 }
 gl_FragColor=vec4(col.rgb,alpha*col.a*smoothstep(-.115,-.022,ray.y));
 }`}));r.renderOrder=-5;let o=new kn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let l=zm(e);a.hidden=!0,r.visible=!1;let A=(c,h,u=!1)=>{if(l<0&&Vm(c))return!1;(l<0||c<Yn[l]||c>=Yn[l+1])&&(l=zm(c),n.move(l));let f=n.get(l),p=n.get(l+1),m=!u&&l>=0&&!!(f||p);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let d=(c-Yn[l])/(Yn[l+1]-Yn[l]),g=f&&p?en.smoothstep(d,.28,.72):0,I=!f||g===1,_=I?l+1:l;return s.first.value=I?p:f,s.second.value=p||null,s.blend.value=I?0:g,s.axis.value.set(km[_],km[l+1]),s.travel.value.set(c-Yn[_],c-Yn[l+1]),s.alpha.value=1-en.smoothstep(c,817,Hm),c<817};return A.ready=n.move(l),A}var fA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var ur=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},o3=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function Ym(i){return new TextDecoder().decode(i)}function Wm(i){let t=new Uint8Array(i.buffer,i.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new ur(i,Bn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new ur(i,Bn.length+n,h,!0);for(let Z=0,j=Math.max(e.levelCount,1);Z<j;Z++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new ur(i,r,o,!0);f._skip(4);let p=f._nextUint16(),m=f._nextUint16(),d=f._nextUint16(),g=f._nextUint16(),I={vendorId:p,descriptorType:m,versionNumber:d,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},_=(g/4-6)/4;for(let Z=0;Z<_;Z++){let j={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&j.channelType?(j.sampleLower=f._nextInt32(),j.sampleUpper=f._nextInt32()):(j.sampleLower=f._nextUint32(),j.sampleUpper=f._nextUint32()),I.samples[Z]=j}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(I);let x=new ur(i,a,l,!0);for(;x._offset<l;){let Z=x._nextUint32(),j=x._scan(Z),it=Ym(j);if(e.keyValue[it]=x._nextUint8Array(Z-j.byteLength-1),it.match(/^ktx/i)){let V=Ym(e.keyValue[it]);e.keyValue[it]=V.substring(0,V.lastIndexOf("\0"))}x._skip(Z%4?4-Z%4:0)}if(c<=0)return e;let y=new ur(i,A,c,!0),E=y._nextUint16(),C=y._nextUint16(),v=y._nextUint32(),M=y._nextUint32(),B=y._nextUint32(),b=y._nextUint32(),S=[];for(let Z=0,j=Math.max(e.levelCount,1);Z<j;Z++)S.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});let T=A+y._offset,Q=T+v,N=Q+M,U=N+B,L=new Uint8Array(i.buffer,i.byteOffset+T,v),z=new Uint8Array(i.buffer,i.byteOffset+Q,M),G=new Uint8Array(i.buffer,i.byteOffset+N,B),k=new Uint8Array(i.buffer,i.byteOffset+U,b);return e.globalData={endpointCount:E,selectorCount:C,imageDescs:S,endpointsData:L,selectorsData:z,tablesData:G,extendedData:k},e}var Oa,Le,Ro,Bi,Xu={env:{emscripten_notify_memory_growth:i=>{Ro=new Uint8Array(Le.exports.memory.buffer),Bi=new DataView(Ro.buffer)}}},Jm=class{init(){return Oa||(typeof fetch<"u"?Oa=fetch(`data:application/wasm;base64,${qm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Xu)).then(this._init):Oa=WebAssembly.instantiate(Buffer.from(qm,"base64"),Xu).then(this._init),Oa)}_init(i){Le=i.instance,Xu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Le)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Le.exports.malloc(e);if(Ro.set(i,n),t===0&&(t=Number(Le.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Le.exports.free(n);let a=[];for(let h of this.decodeStreaming([i]))a.push(h);if(a.length===1)return a[0];let l=a.reduce((h,u)=>h+u.byteLength,0),A=new Uint8Array(l),c=0;for(let h of a)A.set(h,c),c+=h.byteLength;return A}let s=Le.exports.malloc(t),r=Le.exports.ZSTD_decompress(s,t,n,e),o=Ro.slice(s,s+r);return Le.exports.free(n),Le.exports.free(s),o}*decodeStreaming(i){if(!Le)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Le.exports.ZSTD_DStreamInSize(),e=Le.exports.malloc(t),n=Le.exports.ZSTD_DStreamOutSize(),s=Le.exports.malloc(n),r=Le.exports.ZSTD_createDCtx(),o=4,a=4,l=Le.exports.malloc(12),A=Le.exports.malloc(12),c=0;for(let h of i){let u=Le.exports.malloc(h.byteLength);for(Ro.set(h,u),Bi.setInt32(l,u,!0),Bi.setInt32(l+o,h.byteLength,!0),Bi.setInt32(l+o+a,0,!0);Bi.getUint32(l+o+a,!0)<Bi.getUint32(l+o,!0);){Bi.setInt32(A,s,!0),Bi.setInt32(A+o,n,!0),Bi.setInt32(A+o+a,0,!0),c=Le.exports.ZSTD_decompressStream(r,A,l);let f=Bi.getUint32(A+o+a,!0);yield Ro.slice(s,s+f)}Le.exports.free(u)}if(Le.exports.ZSTD_freeDCtx(r),Le.exports.free(e),Le.exports.free(s),Le.exports.free(l),Le.exports.free(A),c!==0)throw new Error("Incomplete stream, more data expected.")}},qm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var Xm="display-p3",Zm="display-p3-linear";var h3={...de.spaces[pe],outputColorSpaceConfig:{drawingBufferColorSpace:pe,toneMappingMode:"extended"}};var pB=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),gB=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),Zu=new WeakMap,ju=0,$u,qi=class i extends Oi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new fA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ks(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Ks(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(gB),s=e.loadAsync(pB)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),c=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:c},[c]),A})}),ju>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ju++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ks(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Zu.has(t))return Zu.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:l,type:A,dfdFlags:c}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new Yr(r,l,A);else{let u=r[0].mipmaps;h=e.layerCount>1?new ea(u,o,a,e.layerCount,l,A):new cs(u,o,a,l,A)}return h.minFilter=r[0].mipmaps.length===1?ce:Fe,h.magFilter=ce,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=kI(e),h.premultiplyAlpha=!!(c&1),h}async _createTexture(t,e={}){let n=Wm(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return CB(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(l=>this._createTextureFrom(l.data,n));return Zu.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ju--}};qi.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};qi.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};qi.EngineFormat={RGBAFormat:tn,RGBA_ASTC_4x4_Format:Vi,RGB_BPTC_UNSIGNED_Format:ao,RGBA_BPTC_Format:ms,RGBA_ETC2_EAC_Format:nr,RGBA_PVRTC_4BPPV1_Format:ps,RGBA_S3TC_DXT5_Format:Hi,RGB_ETC1_Format:io,RGB_ETC2_Format:er,RGB_PVRTC_4BPPV1_Format:no,RGBA_S3TC_DXT1_Format:zi};qi.EngineType={UnsignedByteType:Zt,HalfFloatType:$e,FloatType:We};qi.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let m=p.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:d,buffers:g,width:I,height:_,hasAlpha:x,format:y,type:E,dfdFlags:C}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:d,width:I,height:_,hasAlpha:x,format:y,type:E,dfdFlags:C}},g)}catch(d){console.error(d),self.postMessage({type:"error",id:m.id,error:d.message})}});break}});function a(p){t=new Promise(m=>{e={wasmBinary:p,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){let m=new e.KTX2File(new Uint8Array(p));function d(){m.close(),m.delete()}if(!m.isValid())throw d(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let I=m.getWidth(),_=m.getHeight(),x=m.getLayers()||1,y=m.getLevels(),E=m.getFaces(),C=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:M,engineFormat:B,engineType:b}=h(g,I,_,C);if(!I||!_||!y)throw d(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw d(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],T=[];for(let Q=0;Q<E;Q++){let N=[];for(let U=0;U<y;U++){let L=[],z,G;for(let Z=0;Z<x;Z++){let j=m.getImageLevelInfo(U,Z,Q);Q===0&&U===0&&Z===0&&(j.origWidth%4!==0||j.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(z=j.origWidth,G=j.origHeight):(z=j.width,G=j.height);let it=new Uint8Array(m.getImageTranscodedSizeInBytes(U,Z,0,M)),V=m.transcodeImage(it,U,Z,Q,M,0,-1,-1);if(b===s.HalfFloatType&&(it=new Uint16Array(it.buffer,it.byteOffset,it.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!V)throw d(),new Error("THREE.KTX2Loader: .transcodeImage failed.");L.push(it)}let k=f(L);N.push({data:k,width:z,height:G}),T.push(k.buffer)}S.push({mipmaps:N,width:I,height:_,format:B,type:b})}return d(),{faces:S,buffers:T,width:I,height:_,hasAlpha:C,dfdFlags:v,format:B,type:b}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],c={[o.ETC1S]:A.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,m)=>p.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,m)=>p.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,m)=>p.priorityHDR-m.priorityHDR)};function h(p,m,d,g){let I=c[p];for(let _=0;_<I.length;_++){let x=I[_];if(x.if&&!i[x.if]||!x.basisFormat.includes(p)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(u(m)&&u(d)))continue;let y=x.transcoderFormat[g?1:0],E=x.engineFormat[g?1:0],C=x.engineType[0];return{transcoderFormat:y,engineFormat:E,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let m=0;for(let I=0;I<p.length;I++){let _=p[I];m+=_.byteLength}let d=new Uint8Array(m),g=0;for(let I=0;I<p.length;I++){let _=p[I];d.set(_,g),g+=_.byteLength}return d}};var mB=new Set([tn,$s,an,ze]),IB=new Set([91]),tf={109:tn,103:an,100:ze,97:tn,83:an,76:ze,91:tn,43:tn,37:tn,22:an,16:an,15:ze,9:ze,123:$s,122:$s,152:nr,148:er,153:so,154:ro,155:ir,156:oo,1000066e3:Vi,158:Vi,157:Vi,1000066004:gs,166:gs,165:gs,134:zi,133:zi,132:ds,131:ds,138:Hi,137:Hi,140:lo,139:co,142:Ao,141:sr,146:ms,145:ms,1000054005:ps,1000054001:ps,1000054004:tr,1000054e3:tr},fr={109:We,103:We,100:We,97:$e,83:$e,76:$e,91:ki,43:Zt,37:Zt,22:Zt,16:Zt,15:Zt,9:Zt,123:to,122:eo,152:Zt,148:Zt,153:Zt,154:Zt,155:Zt,156:Zt,1000066e3:$e,158:Zt,157:Zt,1000066004:$e,166:Zt,165:Zt,134:Zt,133:Zt,132:Zt,131:Zt,138:Zt,137:Zt,140:Zt,139:Zt,142:Zt,141:Zt,146:Zt,145:Zt,1000054005:Zt,1000054001:Zt,1000054004:Zt,1000054e3:Zt};async function CB(i){let{vkFormat:t}=i;if(tf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);fr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&($u||($u=new Promise((o,a)=>{let l=new Jm;l.init().then(()=>o(l),a)})),e=await $u);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),l=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,c=i.levels[o],h;if(i.supercompressionScheme===0)h=c.levelData;else if(i.supercompressionScheme===2)h=e.decode(c.levelData,c.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;fr[t]===We?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):fr[t]===$e||fr[t]===ki?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):fr[t]===to||fr[t]===eo?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:a,height:l,depth:A})}let s=i.levelCount===0||n.length>1,r;if(mB.has(tf[t]))r=i.pixelDepth===0?new Re(n[0].data,i.pixelWidth,i.pixelHeight):new Gr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?$r:Se,r.magFilter=Se,r.generateMipmaps=i.levelCount===0,r.normalized=IB.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let A of n){let c=A.data.length/6;l.push({data:A.data.subarray(a*c,(a+1)*c),width:A.width,height:A.height})}o.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new Yr(o)}else r=new cs(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Fe:ce,r.magFilter=ce}return r.type=fr[t],r.format=tf[t],r.colorSpace=kI(i),r.needsUpdate=!0,r}function kI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?pe:Gs:t.colorPrimaries===10?t.transferFunction===2?Xm:Zm:t.colorPrimaries===0?Vn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Vn)}import{bib as xB}from"./teams.js";var Ga=16,sf=11,Do=128,ka=88;function _B(){let i=document.createElement("canvas");i.width=Do,i.height=ka;let t=i.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,Do,ka),t.fillStyle="#cd301b",t.fillRect(0,0,Do,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let n of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(n,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,Do,ka),i}function EB(){let i=document.createElement("canvas");i.width=Ga*Do,i.height=sf*ka;let t=i.getContext("2d");t.fillStyle=t.createPattern(_B(),"repeat"),t.fillRect(0,0,i.width,i.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<Ga*sf;e++){let n=e%Ga*Do,s=Math.floor(e/Ga)*ka;t.fillText(String(xB(e)),n+64,s+78,114)}return i}function zI(i,t,e,n,s){let r=[-1,1].map(o=>{let a=new fn(1,1,e?5:8,e?3:6),l=a.attributes.position;for(let A=0;A<l.count;A++){let c=.101+l.getY(A)*.095+o*l.getX(A)*.008,h=o*.475+l.getX(A)*.81,u=n.findIndex(([_])=>_>=c),f=n[u-1],p=n[u],m=(c-f[0])/(p[0]-f[0]),d=f[1]+m*(p[1]-f[1]),g=f[2]+m*(p[2]-f[2]),I=.0045*Math.cos(l.getX(A)*Math.PI)*(.6+.4*Math.sin(12*l.getX(A)+5*l.getY(A)));l.setXYZ(A,(d+.006+I)*Math.sin(h),c,(g+.007+I)*Math.cos(h)+.027*Math.sin(c*6))}return a.computeVertexNormals(),a});i.number=vs(r),t.number=s(i.number,new Me,EB(),Ga,sf)}import{teams as Bs}from"./teams.js";var Gt={};function za(i,t,e,n=0,s=1){let r=new fn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Gt[t]=e}function Ha(i,t,e,n,s){return i.setAttribute("tile",new In(new Float32Array(160),1)),t.map=new un(e),t.map.colorSpace=pe,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function HI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Ha(i.sleeve,new Me,S0(Bs),4,6);t&&(s.map.anisotropy=1),Gt.sleeve=s}function yB(i,t){let e=M0(),n=T0(e),s=t?24:40,r=[],o=[],a=[],l=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];l.forEach(([u,f,p],m)=>{for(let d=0;d<=s;d++){let g=(d/s-.5)*Math.PI*2,I=r.length/3,_=Math.max(0,Math.cos(g)),x=Math.abs(g)<1.32?Math.cos(g*Math.PI/.88)**2:0,y=m===5?1:m===4?.36:0,E=x*(m===5||m===6?.006:m===4?.002:0),C=x*(.007*y+.0025*Math.max(0,1-Math.abs(u-.098)/.065)),v=.002*Math.cos(g*7.14)*Math.max(0,1-u/.18),M=-.012*Math.exp(-g*g*7)*Math.exp(-((u-.39)**2)*90),B=.004*Math.sin(53*u+Math.abs(g)*5)*Math.sin(u*6);r.push(Math.sin(g)*(f+C),u-E,(p+C)*Math.cos(g)+.027*Math.sin(u*6)+_*(v+M+B)),a.push(d/s,u/.52),m&&d&&o.push(I-s-2,I-s-1,I-1,I-1,I-s-1,I)}}),i.jersey=new Qt,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new pt(r,3)),i.jersey.setAttribute("uv",new pt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let c=A.getContext("2d"),h=u=>"#"+u.toString(16).padStart(6,"0");Bs.forEach(([u,f,p],m)=>{c.save(),c.translate(m%4*512,Math.floor(m/4)*256),c.beginPath(),c.rect(0,0,512,256),c.clip(),c.fillStyle=h(f),c.fillRect(0,0,512,256),c.fillStyle=h(p),c.fillRect(0,0,512,11),c.save();for(let _ of[-1,1])c.save(),c.translate(256,0),c.scale(_,1),c.beginPath(),c.moveTo(107,256),c.bezierCurveTo(81,173,155,95,37,0),c.lineTo(169,0),c.lineTo(214,256),c.closePath(),c.fill(),c.lineWidth=2,c.strokeStyle="rgba(250,252,255,.65)",c.stroke(),c.restore();if(m%4===1)for(let _=0;_<5;_++)c.beginPath(),c.moveTo(123+_*17,0),c.lineTo(218+_*9,74),c.lineTo(132+_*17,0),c.fill();else if(m%4===2)c.fillRect(0,24,512,26),c.fillRect(0,54,512,5);else if(m%4===3){c.globalAlpha=.17;for(let _=14;_<236;_+=17)for(let x=151;x<386;x+=15)c.beginPath(),c.arc(x+Math.sin(_)*5,_,2+_*.008,0,2*Math.PI),c.fill()}c.restore(),c.fillRect(0,236,512,20),c.save(),m%4===1&&c.transform(1,-.17,0,1,0,46),m%4===2&&c.transform(1,.12,0,1,0,-30),c.fillRect(0,148,512,9+m%3*6),c.fillRect(0,141,512,3),m%4===3&&(c.fillRect(0,8,512,51),c.fillRect(0,60,512,2)),c.restore();let d=c.createLinearGradient(161,0,351,0);d.addColorStop(0,"rgba(0,0,18,.28)"),d.addColorStop(.5,"rgba(3,3,3,0)"),d.addColorStop(1,"rgba(0,0,18,.28)"),c.fillStyle=d,c.fillRect(0,0,512,256);let g=_=>(_>>16)*.3+(_>>8&255)*.59+(_&255)*.11>143?"#111423":"#fffdf7";c.fillStyle=g(f),c.textAlign="center",c.font="italic 900 38px Arial",c.save(),c.translate(256,112),c.scale(153/c.measureText(u).width,1),c.fillText(u,0,0),c.restore(),c.font="bold 10px Arial",c.fillText("R A C I N G",256,125);for(let _ of[6,506])c.save(),c.translate(_,0),c.font="italic 900 29px Arial",c.fillText(u,0,107,124),c.font="bold 10px Arial",c.fillText("C Y C L I S M E",0,121,80),c.fillRect(-58,70,25,4),c.fillRect(33,70,25,4),c.fillStyle="rgba(9,15,30,.43)",c.fillRect(-1.5,11,3,226),c.fillStyle="rgba(255,255,255,.36)",c.fillRect(1.5,11,1.5,226),c.fillRect(-3,22,6,11),c.restore();R0(c,m,c.fillStyle,h(p),g(p));let I=c.createLinearGradient(0,163,0,241);I.addColorStop(0,"#050d2600"),I.addColorStop(.07,"#05102666"),I.addColorStop(.13,"#ffffff24"),I.addColorStop(1,"#080c292e"),c.fillStyle=I,c.fillRect(147,163,218,78),c.fillStyle="rgba(0,0,0,.16)",c.fillRect(150,168,212,3);for(let _ of[221,291])c.fillRect(_,168,2,70);c.fillStyle="rgba(255,255,255,.2)",c.fillRect(150,171,212,2),c.drawImage(n,0,0),c.restore()}),Gt.jersey=Ha(i.jersey,new Wr({roughness:.8,side:ne}),A,4,6),t||(Gt.jersey.normalMap=e,Gt.jersey.normalScale.set(.85,.85)),zI(i,Gt,t,l,Ha)}async function VI(i,t,e,n){let s=new qi().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(I){return console.warn(I),new Ys().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),$0()]);yB(t,n),vB(t),BB(t);let[a,l,A,c,h,u,f,p]=await o;s.dispose();for(let g of[a,l,A,c,h,u,f,p])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=pe,g.anisotropy=4);u.wrapS=u.wrapT=Oe,e.map=u,Gt.meadow=$g(f,n);let m=new Ze({map:a,alphaTest:.33,side:ne,vertexColors:!0});if(l){l.anisotropy=n?1:4;let g=v0(l,n);for(let I=0;I<4;I++)t["crown"+I]=y0(I,n),Gt["crown"+I]=g}let d=s0;for(let g=0;g<4;g++)za(t,"leaf"+g,m,d[g]+.009,d[g+1]-.009),t["leaf"+g].setAttribute("color",new pt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));za(t,"fans",new Ze({map:A,alphaTest:.35,side:ne})),Gt.supporters=Gt.fans.clone(),Gt.supporters.map=c,Gt.railfans=p&&Gt.fans.clone(),p&&(Gt.railfans.map=p),Gt.wall=new Me({map:h,side:ne,vertexColors:!0}),Gt.slate=Ng(),Gt.paving=Og(u)}function vB(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new un(t);n.colorSpace=pe,n.anisotropy=4,za(i,"banner",new Me({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,l,A])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=l,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let c=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])c.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=c,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let f of[-1,1]){let p=f*68,m=r.createLinearGradient(0,0,p,78);m.addColorStop(0,"#11152945"),m.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(p*.15,39,p,78),r.quadraticCurveTo(p*.32,33,0,0),r.fillStyle=m,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[f,p]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,f,0,2*Math.PI),r.fillStyle=p,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new un(s);o.colorSpace=pe,o.anisotropy=4,Gt.sponsor=new Me({map:o,side:ne,vertexColors:!0}),Gt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function BB(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,l=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,l),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,l*.66,a,l*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,l-14);let c=new un(r);c.colorSpace=pe,c.anisotropy=4,za(i,t,new Ze({map:c}))}}function KI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let l=new un(o);return l.colorSpace=pe,l.anisotropy=4,za(i,r,new Ze({map:l})),r}import{at as Va,roadXZ as YI,roundabout as dA,roadSlope as tC,rollBend as eC,direction as ji,angle as _A,clamp as qn,places as WI,verge as Wn,section as pA,shoulder as qa}from"./race.js";var Rn=F,Fo=Math.PI,Mn=1382439,Ne=16119278,DB=16764672,qI=Bs.map(i=>i[1]),le=new hn,Ji=new Rn,Qo=new Rn,Xi=new ye,rf=new ye,nC=new An,JI=new ee,mA=new ee,Ka=new _t,QB=new Rn(0,1,0),Ie=new Rn,XI=new Float64Array(4);function EA(i,t=0,e=0,n=0){if(i>65e3)return Kp(le,i-65e3,t,e,n);ba(XI,0,i,t),Ta(le,XI,0,i,n,tC(i),e),le.updateMatrix()}function lf(i){return EA(i),le.matrix}var He={box:new vn,shadow:new fn(2,2).rotateX(-Fo/2)},of=new Me,FB=P0(),LB={number:1,bar:7,ball:6,distantBall:5,shadow:5,box:3,bidon:4},yA=class extends kn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){nu(t,t.count),t.computeBoundingSphere(),(t.material===Gt.stone||t.material===Gt.crown0)&&(t.selectRocks=Su(t)),t.frustumCulled=!0;continue}cn(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),Tt||G0(t)}transform(){return JI.compose(Ji,Xi,Qo),mA.multiplyMatrices(le.matrix,JI)}addPart(t,e,n=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&nu(s,s.count*2);else{let A=this.riders?So*(LB[t]??2):16;s=this.parts[t]=new Ui(He[t],Gt[t]||(t==="shadow"?FB:of),A),this.riders&&t!=="shadow"&&(s.material===of&&(s.material=this.riderPaint??=of.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let c=s.geometry.userData.shadowIndices;!Tt&&this.riders&&s.castShadow?Bu(s):c&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,c),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,n);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&jp(r,s.count,this.helmetTrim),o&&ou(o,s.count,this.riderId),a&&ou(a,s.count,e);let l=a?Ne:e;return this.riders?Zp(s,s.count++,l):s.setColorAt(s.count++,Ka.set(l)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),n}wheels(t,e,n){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/xA);rf.set(Math.sin(r),0,0,Math.cos(r)),Qo.setScalar(1),Ji.set(0,xA,-.51),Zi.orient(Xi.copy(rf)),this.spokes.add(this.addPart(s,n),t.v,e),Ji.z=.51,Xi.copy(rf),this.spokes.add(this.addPart(s,n),t.v,e)}shape(t,e,n,s,r,o,a,l,A=0,c=0,h=0,u=0){if(Qo.set(o,a,l),t==="carbonFork"||t==="raceFork")Ji.copy(Zi.offset),Xi.copy(Zi.rotation);else{Ji.set(n,s,r);let f=t==="leftGlove"||t==="rightGlove";if(A===0&&c===0&&h===0&&!f)return Ji.applyMatrix4(le.matrix),mA.copy(le.matrix).scale(Qo).setPosition(Ji),this.addPart(t,e,mA);let p=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";Xi.setFromEuler(nC.set(A,c,h,p)),f&&Zi.orient(Xi,u)}return this.addPart(t,e)}rod(t,e,n,s,r="bar"){Ie.subVectors(n,e);let o=Ie.length();Ji.lerpVectors(e,n,.5),Qo.set(s,o,s),Ie.divideScalar(o||1),r==="sleeve"?w0(Xi,Ie):Xi.setFromUnitVectors(QB,Ie),this.addPart(r,t)}};function NB(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return EA(s,r),{point:new Rn(0,1.294,.018).applyMatrix4(le.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var Zi=_p(),UB=sA(),PB=sA(),ZI=new Rn(0,.32,.03),gA=new Rn,af=new Rn,OB=new Rn,GB=new Rn,kB=new Rn,zB=new Rn;function HB(i,t,e,n,s,r,o,a,l,A){i.riderId=t.id;let c=t.s,h=t.phase,u=qI[t.team%qI.length],f=[12813145,15838849,9721139,14259559][t.id%4],p=Bs[t.team][t.id%2?1:2],m=t===e.p?l:eC(c,t.x,t.v,t.id),d=qn(-Math.atan2(t.crossSpeed||0,Math.max(3,t.v)),-.26,.26),g=t===r?.helper,I=r&&(g||!t.id)?r.side*(g?-1:1):0,_=I?Math.sin(Math.PI*r.u):0,x=cm(t),y=x?.reach||0,E=t.id?.925+t.id*37%15*.01:1,C=t.id?.955+t.id*11%10*.01:1,v=I&&!g&&e.bottles<2?dm(r.u):0,M=(t.posture??(t.tuck?1:0))*(1-y)*(1-v)+1.32*v+(x?.lean??0),B=qn(Math.atan(m*t.v*t.v/9.81),-.48,.48),b=t.id?I||x?0:am(t,e.time,B,M):Ya*(1-y)*(1-_)*(1-.55*M),S=bB(t,M,Math.max(y,v,_),C,e.time,b,B),{sway:T,lift:Q,shift:N,pitch:U,roll:L,twist:z,torso:G,headX:k}=S,Z=S.sy+.036,j=S.sz,it=t.bank||0,V=Math.abs(c-IA)>(Tt?5:23),P=t.id*4;if(Ta(le,A,P,c,d),W0(le,c,i.roadSections),le.updateMatrix(),e.weather&&i.spray.add(t,le.matrix,A[P+3]),i.shape("shadow",Ne,.14,.03,0,.49,1,1.1),!V){i.shape("shadow",Ne,.03,.016,0,.17,1,.89);for(let Ut of[-.51,.51])i.shape("shadow",Ne,0,.005,Ut,.084,1,.235)}if(S.free>0&&!V){let Ut=.098*S.free*S.free;i.shape("shadow",Ne,.25*S.support,.036,-.14+Math.min(S.travel,.21),Ut,1,1.55*Ut)}le.rotation.z=B+S.rock+it+(t.windLean||0),le.updateMatrix();let{shape:H,rod:$,ball:q}=i;t.id||Sp(t,e.gels,H,S),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(le.rotation.z,u,f,Math.abs(t.s-e.p.s),a),a=i.mirror),(a||!V)&&Zi.turn(Math.atan((m+it*9.81/Math.max(12,t.v*t.v))*1.02)),a&&a.bike(le.matrix,Zi,S);let st=t.id===i.closeBike;if(V||H(!t.id||st?"carbonFork":"raceFork",t.id?p:16763909,0,0,0,1,1,1),V){i.addPart("bunchFrame",p,le.matrix);for(let Ut of[-.51,.51])H("distantWheel",Mn,0,xA,Ut,1,1,1)}else!t.id||st?(st?(He.rivalFrame.userData.setGear(t.gear),i.addPart("rivalFrame",p,le.matrix)):(He.carbonFrame.userData.setGear(t.gear),i.addPart("carbonFrame",Ne,le.matrix),Gt.driveChain.map.offset.x=t.links==null?Nm(h):t.links/2,i.addPart("driveChain",Ne,le.matrix),i.parts.driveChain.geometry=He.driveChain.userData.select(t.gear)),H("cassette",Ne,0,xA,.51,1,1,1,-(t.cassetteAngle??h*Dm)),H("crankset",Ne,0,.32,.03,1,1,1,Fo-h),i.wheels(t,!0,st?p:16763909)):(i.addPart("frameset",p,le.matrix),i.wheels(t,!1,Ne));V?H("distantBall",Mn,T,1.024+Q,.158-N,.176,.125,.14):H("bibPanel",t.team,T,1.034+Q,.158-N,1,1,1,S.hipPitch,S.hipYaw,S.hipRoll);let mt=H(V||Tt&&!o?"bunchJersey":"jersey",t.team,T,1.063+Q,.166-N,E,G,1,U,z,L);Math.abs(c-IA)<15&&i.addPart("number",t.id,mt);for(let Ut of[-1,1]){let we=gm(h,Ut,Q,N,T,S.kneeOpen,S,Ut<0?UB:PB),{hip:ge,knee:xe,ankle:K,pedal:me,shoe:Kt,pitch:se}=we;a&&(a.limb(ge,xe,.081),a.limb(xe,K,.053,!0),a.limb(K,Kt,.052),a.limb(ZI,me,.019)),o?n.add(le.matrix,we,Ut,f,u):($(f,ge,xe,1,"bunchThigh"),$(f,xe,K,1,"bunchCalf"),V||$(u,gA.lerpVectors(ge,xe,.59),af.lerpVectors(ge,xe,.65),1,"cuff")),V?H("distantBall",Ne,Kt.x,Kt.y+.025,Kt.z+.021,.052,.049,.137,se):H(t.id?"packShoe":"shoe",Ne,Kt.x,Kt.y,Kt.z,1,1,1,se),Kt!==me&&!V&&H("box",Mn,me.x,me.y,me.z,.067,.016,.083),t.id&&!st&&!V&&$(Mn,ZI,me,.017);let At=Ut*.175*E,ae=OB.set(S.sx+S.rightX*At,S.sy+S.rightY*At,S.sz+S.rightZ*At),Mt=GB,Lt=t.tops||0,D=TB(kB,Ut,Lt?-Lt:(t.posture??(t.tuck?1:0))*(1-y)*(1-_));if(V||Zi.point(D),Ut===1&&(!t.id||x)&&lm(D,x,t.id?0:e.bottles,H,t.id?Z-.018:Z,j,k,S.headRoll,S,t.id?-.11:-.09),Ut===1&&t.id&&!V&&!x?.drink&&H("bidon",Ne,0,.558,-.128,1,1,1,-.85),I===Ut){let at=zB.copy(r.point).applyMatrix4(mA.copy(le.matrix).invert());fm(D,at,r.u,Ut,g,e.bottles,H)}let w=wB(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Ut,e.time);if(hm(ae,D,Ut,Mt,I===Ut?_:0,w,Ut===1?y:0),a&&(a.limb(ae,Mt,.052),a.limb(Mt,D,.041,!0)),V){$(u,ae,Mt,E,"bunchSleeve"),$(f,Mt,D,1,"bunchArm");continue}let X=gA.lerpVectors(ae,Mt,.74);if($(t.team,ae,X,E,"sleeve"),o?s.add(le.matrix,ae,Mt,D,f,E):($(f,ae,Mt,.048),q(f,Mt.x,Mt.y,Mt.z,.047,.047,.047),$(f,Mt,D,1,"arm")),o){let at=I===Ut?_:Ut===1?y:0,rt=RB(Ut,Lt)*(1-at),dt=Lt?0:qn((.958-D.y)/.117,0,1)*(1-at),ct=-.32*dt-.28*rt,tt=Ut*(.2*at+.24*rt),nt=Ut*(.18*dt+1.14*at),ht=Ut===1&&y&&!x?.drink?Am(D,Mt,y,ct,tt,nt):null;H(Ut===1?"rightGlove":"leftGlove",f,D.x,D.y,D.z,1,1,1,ht?.x??ct,ht?.y??tt,ht?.z??nt,at)}else q(Mn,D.x,D.y,D.z,.05,.047,.065);t.id&&!st&&Tt&&$(Mn,Zi.point(gA.set(Ut*.208,.958,-.579)),Zi.point(af.set(Ut*.208,.82,-.51)),.019)}let lt=-.14*M+.42*S.rise+.15*(x?.sip||0),Ct=Z+.081,Rt=j-.122,Ft=t.team%5===2?Ne:t.team%5===4?p:u;if(i.helmetTrim=Ft===Bs[t.team][2]?u:Bs[t.team][2],V){H("distantBall",f,k,Ct-.05,Rt+.031,.094,.122,.121,-.53),e.rear&&H("distantBall",1717326,k,Ct-.023,Rt-.063,.098,.034,.061,-.14),H("helmet",Ft,k,Ct-.018,Rt,1,1,1,-.11+lt,0,S.headRoll);return}let Vt=(qn(_A(ji(c+8)-A[P+3])*.62,-.39,.39)*(1-Math.abs(b))+1.3*b-.52*I*_+(t.id?.027*Math.sin(h*.47+t.id):CA*1.8))*(1-y);$(f,gA.set(S.sx,Z-.064,j+.02),af.set(k,Ct-.03,Rt+.046),.067);let Ae=o?"shell":"helmet",ie=t.id?o||x||e.rear&&Math.abs(c-IA)<10?"packHead":null:"head";ie||(q(f,k,Ct-.035,Rt,.092,.103,.106,-.35),e.rear&&q(1717326,k,Ct-.023,Rt-.063,.098,.034,.061,-.14));let Ge=H(ie??Ae,ie?t.id?f:Ne:Ft,k,Ct-(t.id?.018:0),Rt,1,1,1,(t.id?-.11:-.09)+lt,Vt,S.headRoll);ie&&i.addPart(Ae,Ft,Ge)}var IA=0,Ya=0,Tt=!1,CA=0,jI=async i=>{let t=await mo(i,Tt);return t.wrapS=t.wrapT=Oe,t.colorSpace=pe,t.anisotropy=Tt?1:4,t},$i,Tn=new ve({specular:3420206,shininess:11,color:11775917,side:ne});Tn.onBeforeCompile=i=>{l0(i,$i.map),i.uniforms.pavementField=Bo,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",tg),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",zl("map","vMapUv","diffuseColor.rgb"))};var ai=new Me({vertexColors:!0,color:12241025,side:ne}),Mi=new Me({vertexColors:!0,side:ne});function hf(i,t,e,n,s){let r=new Qt;for(let[a,l,A]of[["position",i,3],["uv",e,2],["color",s,3]])l&&r.setAttribute(a,new pt(l,A));r.setIndex(t),r.computeVertexNormals();let o=new Wt(r,n);return o.receiveShadow=n===Tn||n===ai||n===Mi,o}var Wa,dr,iC,cf,Af;function $I(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let l=0;l<i.length;l+=Tt?6:3){let A=t+i[l],c=e+i[l+1],h=((A*73856093^c*19349663)>>>0)%997/997,u=dr(A,c)-2.6,f=i[l+2],p=Math.floor(h*(f===0?4:2))+(f===2?2:0),m=h*73.63%1,d=11+m*10,g=d*((p<2?.235:.31)+.1*(h*149.73%1)),I=He["leaf"+p].attributes.uv;for(let _ of[h*3,h*3+1.571]){let x=g*Math.cos(_),y=g*Math.sin(_),E=s.length/3;for(let C=0;C<4;C++){let v=C%2?1:-1;s.push(A+x*v,u+(C<2?d:0),c+y*v),o.push(I.getX(m<.5?C^1:C),I.getY(C));let M=(C<2?.84:.23)*(.73+h*.27);a.push(.85*M,M,.88*M)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let l of n){let A=He["leaf"+l.kind].attributes.uv;for(let c of[l.turn,l.turn+Math.PI/2]){let h=Math.cos(c)*l.width*.5,u=-Math.sin(c)*l.width*.5,f=s.length/3;for(let p=0;p<4;p++){let m=p%2?1:-1;s.push(l.x+h*m,l.y+(p<2?l.height:0),l.z+u*m),o.push(A.getX(l.flip<0?p^1:p),A.getY(p));let d=l.light*(p<2?1:.27);a.push(.98*d,1.06*d,.84*d)}r.push(f,f+2,f+1,f+1,f+2,f+3)}}return hf(s,r,o,Gt.grove,a)}async function VB(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(y=>y.arrayBuffer()),Zl("near"),Tp()]),o=new DataView(n),a=new Map;for(let y=0;y<o.byteLength;){let E=o.getUint16(y+4,!0);E&&a.set(o.getUint16(y,!0)*1e3+o.getUint16(y+2,!0),new Uint8Array(o.buffer,y+6,E*3)),y+=6+E*3}let l=new Uint16Array(s),A=new Map,c=new Map;dr=o0(l,A);let h=bp(r,dr);Wa=yg(l,A,Tt);let u=(await t)?.ground,f=Tt?2:1,p=48/f+1,m=kg(p,Tt?4:2),d=(p-1)**2*6,g=qh(p,m.array),I,_,x;return function(E,C){let v=Math.floor(E/192),M=Math.floor(C/192);if(!(I===v&&_===M)){I=v,_=M,x??=Rp(h,a,B=>{let b=$I([],0,0,B);return b.geometry.index.setUsage(qe),i.add(b),b}),x(v,M);for(let[B,b]of c)if(Math.abs(Math.floor(B/1e3)-v)>2||Math.abs(B%1e3-M)>2){c.delete(B),i.remove(b),b.geometry.dispose();for(let S of b.children)S.geometry.dispose()}for(let B=v-2;B<=v+2;B++)for(let b=M-2;b<=M+2;b++){let S=B*1e3+b,T=A.get(S);if(!T||c.has(S))continue;let Q=new Float32Array(p*p*3),N=new Float32Array(p*p*2),U=new Uint8Array(p*p*3),L=0;for(let j=0;j<49;j+=f)for(let it=0;it<49;it+=f){let V=B*192+it*4,P=b*192+j*4;Q[L*3]=V,Q[L*3+1]=l[T+j*49+it]/20,Q[L*3+2]=P;let H=(u?.[T+j*49+it]||0)/255;U[L*3]=255-180*H,U[L*3+1]=255-160*H,U[L*3+2]=255-121*H,N[L*2]=V/9,N[L*2+1]=P/9,L++}let z=new Qt;z.setAttribute("position",new Ht(Q,3)),z.setAttribute("uv",new Ht(N,2)),z.setAttribute("color",new Ht(U,3,!0)),z.setIndex(new Ht(g.subarray(0,d),1)),z.computeVertexNormals(),rg(z.attributes.normal,B,b,p,dr),z.setIndex(new Ht(g,1));let G=or(z,z.index,0,d),k=or(z,z.index,d,m.count),Z=new Wt(z,iC??ai);Z.receiveShadow=!Tt,Z.onBeforeRender=(j,it,V)=>{Math.max(Math.abs(V.position.x-(B+.5)*192),Math.abs(V.position.z-(b+.5)*192))>(Tt?212:272)?k(e):G(e)},Z.renderOrder=-3,a.has(S)&&Z.add($I(a.get(S),B*192,b*192,h.get(S))),i.add(Z),c.set(S,Z)}}}}async function KB(i,t,e){let[n,s,r,o,a,l,A]=await Promise.all([mo("france",Tt),Zl("relief"),Zl("terrain"),Hg(),Vg(),zg(),Tt?null:Dp(),t]),c=new Re(new Uint8Array(s),2048,1024,ze);c.magFilter=ce,c.minFilter=Fe,c.generateMipmaps=!0,c.needsUpdate=!0,n.colorSpace=pe,n.anisotropy=Tt?1:4;let h=qg(n,Tt),u=Mg(n,Tt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:Kg()},h.uniforms.cloudTime=Kn,h.uniforms.woodMap={value:l},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:c};let f=Tt?uA(n,h,null,Mi):null;Tt&&(iC=uA(n,h,ai,Mi),Gt.bank=uA(n,h,ai,Mi),Gt.bank.side=ne);let p=iA+nA+`
    uniform float mountainWeather;
    varying float incline, rockHeight; varying vec3 surveyNormal;
    uniform sampler2D outcrop;
    vec3 shadeTerrain(vec2 uv,vec3 sampleColor,vec4 snow){
      vec2 metres=uv*vec2(57466.88,28733.44);
      // Blend the XY, ZY and XZ projections using the survey normal.
      // Switch to the vertical maps as the orthophoto loses texel density.
      vec3 w=abs(surveyNormal);
      w*=w;
      w/=max(.001,w.x+w.y+w.z);
      float xWall=texture2D(outcrop,vec2(metres.y+.16*rockHeight,rockHeight)/vec2(521.,360.),-.35).g;
      float zWall=texture2D(outcrop,vec2(metres.x-.18*rockHeight,rockHeight)/vec2(443.,314.),-.35).g;
      float field=texture2D(outcrop,mat2(.8,.6,-.6,.8)*metres/625.,-.45).g;
      float fine=dot(w,vec3(xWall,field,zWall));
      float relief=clamp(1.+(fine-.074)*16.,.5,1.85);
      // Keep small-scale fractures visible on the approach to a hairpin.
      // Break up rows of repeating texels on broad grassy slopes. Use
      // the existing coarse sample to perturb the finer projection.
      vec2 strata=mat2(.917,.399,-.399,.917)*metres+rockHeight*vec2(.47,-.63);
      strata+=(field-.074)*vec2(27.,-19.);
      float grain=texture2D(outcrop,strata/31.,-.35).g;
      float pasture=smoothstep(.72,.94,incline)*smoothstep(120.,520.,vFogDepth);
      relief*=clamp(1.+(grain-.074)*mix(18.,5.,pasture),.5,1.72);
      vec3 tone=sampleColor*vec3(1.14,1.16,1.07)+vec3(.006,.008,.012);
      tone=tone/(1.+tone*.96);
      if(mountainWeather>.5)tone*=.66;
      float ridgeDetail=smoothstep(50.,700.,vFogDepth)*(1.-smoothstep(3900.,7400.,vFogDepth));
      tone*=mix(1.,relief,.49+.12*ridgeDetail);
      float cliff=1.-smoothstep(.64,.91,incline+.48*(fine-.078));
      if(mountainWeather<1.5)tone=mix(tone,vec3(.18,.176,.165)*relief,cliff*.43);
      tone*=mix(1.,cliffLight(metres,rockHeight,surveyNormal,field-.074,mountainWeather),smoothstep(28.,185.,vFogDepth));
      tone*=pastureLight(metres,rockHeight,incline,field-.074,vFogDepth,mountainWeather,sampleColor);
      tone*=woodLight(metres,rockHeight,incline,vFogDepth,mountainWeather,sampleColor);
      if(mountainWeather>1.5)tone=mix(tone,snow.rgb*(.94+.06*relief),snow.a);
      vec3 irradiance=alpineLight(uv,mountainWeather);
      tone*=mix(vec3(1.),irradiance,smoothstep(36.,145.,vFogDepth));
      return mountainAir(tone,metres,rockHeight,vFogDepth,mountainWeather);
    }
  `,m=oe.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let C of Tt?[]:[Mi,ai])C.onBeforeCompile=v=>{Object.assign(v.uniforms,h.uniforms,{mountainWeather:Ye}),v.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 incline=normal.y; rockHeight=position.y; surveyNormal=normal;`),v.uniforms.outcrop={value:Mi.map},v.uniforms.aerial={value:n},v.vertexShader=`varying vec2 photoUv; varying float altitude;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        altitude=position.y; photoUv=vec2((position.x/28.06-255.5)/2048.,1.-(position.z/28.06+.5)/1024.);`),v.fragmentShader=`uniform sampler2D aerial; varying vec2 photoUv; varying float altitude;
`+v.fragmentShader.replace("#include <lights_fragment_begin>",m).replace("void main() {",p+tA+Vl+Kl+"void main() {").replace("#include <map_fragment>",`#include <map_fragment>
      vec3 colour=valleyPhoto(photoUv,ridgePhoto(photoUv,texture2D(aerial,photoUv).rgb));
      vec4 snow=snowLayer(photoUv,altitude,surveyNormal,mountainWeather);
      float stone=smoothstep(1870.,2050.,altitude+95.*(1.-abs(incline))+90.*(colour.r-colour.g));
      diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(outcrop,vMapUv).rgb,stone);
      float mottling=texture2D(map,vMapUv*.137).g;
      float amount=(.12+.68*smoothstep(5.,92.,vFogDepth))*(1.-smoothstep(.65,.9,colour.b));
      diffuseColor.rgb=mix(diffuseColor.rgb,colour*(.68+mottling*2.1),amount);
      diffuseColor.rgb=alpineTurf(diffuseColor.rgb,photoUv*vec2(57466.88,28733.44),altitude,abs(incline),vFogDepth,mountainWeather);
      diffuseColor.rgb=cutFace(outcrop,diffuseColor.rgb,vMapUv,altitude,surveyNormal,vFogDepth,mountainWeather);
      if(mountainWeather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb*.66,snow.rgb*.83,snow.a);
      else if(mountainWeather>.5)diffuseColor.rgb*=.66;
      `).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,shadeTerrain(photoUv,colour,snow),smoothstep(15.,78.,vFogDepth));
        #include <opaque_fragment>`)};let d=new Int16Array(r),g=new Ze({vertexColors:!0,map:n,side:ne});g.onBeforeCompile=C=>{Object.assign(C.uniforms,h.uniforms,{mountainWeather:Ye}),C.vertexShader=Cu(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),C.uniforms.outcrop={value:Mi.map},C.fragmentShader=C.fragmentShader.replace("void main() {",p+"void main() {").replace("#include <fog_fragment>",`
      #ifdef USE_FOG
      float density=fogDensity*(mountainWeather<.5?.57:1.);
      float amount=1.-exp(-density*density*vFogDepth*vFogDepth);
      vec3 haze=mountainWeather<.5?mix(vec3(.61,.72,.85),vec3(.88,.89,.89),smoothstep(4500.,10800.,vFogDepth)):fogColor;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,haze,amount);
      #endif`).replace("#include <color_fragment>","").replace("#include <map_fragment>",`
 diffuseColor.rgb=vColor.rgb;
 vec3 ground=ridgePhoto(vMapUv,texture2D(map,vMapUv).rgb);
 float coverage=step(.001,vMapUv.x)*step(vMapUv.x,.999)*step(.001,vMapUv.y)*step(vMapUv.y,.999)*(1.-smoothstep(.72,.91,ground.b));
 diffuseColor.rgb=mix(diffuseColor.rgb,shadeTerrain(vMapUv,ground,snowLayer(vMapUv,rockHeight,surveyNormal,mountainWeather)),coverage);
 `)};let{cols:I,step:_,elevation:x,tile:y}=Cp(d,Tt,Va),E=X0(SB,_*28.06);for(let C=128;C<=896;C+=128)for(let v=384;v<=2176;v+=128){let{geometry:M,detailed:B}=y(v,C),b=new Wt(M,f??g),S=new Ht(j0(x,I),1);if(B){let T=new Ht(Gg(x,I)(Tt?28:12),1);Z0(M.index.array,T.array,I,v/_,C/_,E);let Q=q0(x,I,T.array,S.array);M.setAttribute("ridgeDelta",new Ht(Q,2)),A&&Qp(M,A,v,C);let N=or(M,M.index),U=or(M,T),L=or(M,S),z=(v+64)*28.06,G=(C+64)*28.06;b.onBeforeRender=(k,Z,j)=>{let it=Math.max(Math.abs(z-j.position.x),Math.abs(G-j.position.z));it<(Tt?gu:Iu)?N(e):it<mu?U(e):L(e)}}else{M.setIndex(S);let T=or(M,S);b.onBeforeRender=()=>T(e)}b.renderOrder=2,i.add(b)}return h}function*YB(i,t,e,n){let s=Math.min(t+160,_s);if(!(!Ms(t)&&!Ms(s))){g0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],l=[],A=[],c=[],h=o?8:4,u=Gt[["sponsor","fans","supporters"][r]],f=o&&_0(r-1,u,u.userData.cheerDepth,e,n);for(let m of[-1,1])for(let d=t||-16;d<s;d+=h)for(let g=0;g<=(o&&!Tt?1:0);g++){let I=d;if(I>=0&&!Ms(I))continue;let _=Math.floor(I/h)+m*17+g*213,x=.5+.5*Math.sin(_*107.14),y=(2+d/8+g+(m>0?1:0))%2;if(o&&r!==1+y)continue;let E=_A(ji(I+h)-ji(I)),C=m*_A(ji(I+h+10)-ji(I-10))<-.38;if(g&&C||o&&(E*m<-.61||g&&(x<.37||Math.abs(E)>.32)))continue;let v=o?x>.5:m>0;if(o){f.add(I,m,g,v,C,_);continue}let M=-.05,B=1.08,b=new _t(Ne).multiplyScalar(.86+.14*x),S=(Math.floor(I/12)+3)%3;for(let T=0;T<=h;T++){let Q=I+T;e(Q);let N=a.length/3;Ie.set((n(Q)-.24)*m,0,0).applyMatrix4(le.matrix);for(let U of[0,1]){a.push(Ie.x,Ie.y+M+U*B,Ie.z);let L=v?1-T/h:T/h;l.push(L,(2-S+.007+.986*U)/3),c.push(b.r,b.g,b.b)}if(T){let U=N-2,L=N,z=N+1,G=N-1;m>0?A.push(U,z,L,U,G,z):A.push(U,L,z,U,z,G)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let p=o?f.finish():hf(a,A,l,u,c);p&&(p.castShadow=!Tt,p.receiveShadow=!o,i.add(p))}}}function*WB(i){let t=new yA("section"),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=d=>Wn[pA(d+1)+5]===1&&!Ms(d)&&!dA(d)&&(d<512||d>=816),o=s<960?null:xg({at:Va,direction:ji,shoulder:qa,urban:r,homes:WI.homes,ground:dr,shade:$i.verge});yield*Ug(t,WI.homes[i],n,dr,Va,Gt,Tt,o,s),yield t;let{frame:a,edge:l}=zp(s,le.matrix,lf,qa);Pg(t,s,a,l,r,Gt.paving,$i.verge,o),Sg(t,s,a,l,Gt,Tt),yield t,yield*YB(t,s,a,l),yield t;let A=nm();for(let d of[-1,1]){let g=!1;for(let I=s;I<Math.min(s+160,65e3);I+=4){let _=pA(I);if(Ms(I)||Wn[_+5]===1&&!(I>=460&&I<904&&d===-1)||Wn[_+(d>0?3:1)]>=-17){g=!1;continue}for(let x=g?2:0;x<=4;x+=2)A.add(d,I+x,a(I+x),l(I+x),x!==0);g=!0}}A.finish(t);let c=V0(s,Tt),h=tm(s,Tt,$i.verge);for(let d=s;d<Math.min(s+160,65e3);d+=2){(d-s)%16===0&&(yield t),h.mark();let g=pA(d);if(Ms(d)||dA(d))continue;let I=a(d),_=l(d),x=Wn[g+5]===1&&(d<512||d>=816);for(let y of[-1,1]){let E=g+(y>0?2:0);if(o?.width(d,y)>1.76||x&&Wn[E]<2&&(Math.cos(d*.146+y)<-.08||(d+y*4)%26<6))continue;let C=!x&&d>910&&Wn[E]<2;C&&(Ie.set(y*(_+6),0,0).applyMatrix4(I),C=Ip(d,Ie.x,Ie.z)),!x&&d>910&&c.allow(d,y),h.add(I,d,y,_+(x?1.83:0),x?Math.max(2,Wn[E]):Wn[E],Wn[E+1]*.01,C?Wa:null,C&&I.elements[13]>1350?vu:null)}}let u=vg();for(let d of[0,-1,1]){yield t;let g=[],I=[],_=[],x=[],y=[],E=d?[]:null,C=d?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],v=s||-32;for(let B=v;B<=Math.min(s+160,_s);B+=2){a(B);let b=l(B),S=d&&.47+.53*qn((B-770)/120,0,1),T=d&&.065*Math.cos(B/41),Q=d&&dA(B);for(let N=0;N<C.length;N++){let U=d?(b+(C[N]-3.7)*S)*d:b*Math.sign(C[N]),L=g.length/3,z=Math.max(0,Math.abs(U)-b-.36),G=d?-.035+z*(T+.04*n())-z**2*.053:0;if(Ie.set(U,G,0).applyMatrix4(le.matrix),B>_s-8&&Yp(Ie,B,Wa(Ie.x,Ie.z)??Ie.y),d&&N>=3){let k=Wa(Ie.x,Ie.z)??Ie.y-1,Z=(N-2)/3,j=qn(k-.28-Ie.y,-1.25,.18);Ie.y+=j*Z*Z,N===C.length-1&&u.add(Ie,B===v,k,le.matrix.elements)}if(Q&&Math.hypot(Ie.x-Xl.x,Ie.z-Xl.z)<20&&(Ie.y-=.36),g.push(Ie.x,Ie.y,Ie.z),d?I.push(Ie.x/9,Ie.z/9):I.push(C[N]/5,B/5),!d)x.push(U,B),t0(y,B,U);else{let k=$i.verge(B,U);E.push(1-.52*k,1-.46*k,1-.33*k)}if(N&&B>v){let k=L-C.length;_.push(k-1,L-1,L,k-1,L,k)}}}yield t,d&&h.groundRoots(d,pu(g,C.length,v),{pos:g,columns:C.length,begin:v,colors:E}),d&&(yield t,c.scatter(d,v,C.length,g,E),t.grassRows=c.rows,t.grassBounds=c.bounds);let M=hf(g,_,I,d?Af??ai:Tn,E);d||M.geometry.setAttribute("roadPlace",new pt(x,2)),d||M.geometry.setAttribute("chalkPlace",new pt(y,3)),d||(t.roadY=pu(M.geometry.attributes.position.array,2,v)),t.add(M)}yield t,h.finish(t,Gt.meadow),u.finish(t,Tt?Gt.bank:ai),yield t,le.position.set(0,0,0),le.rotation.set(0,0,0),le.updateMatrix();let f=Tt?"scan1":"scree";if(sg(s,Wa,Tt,(d,g,I,_,x,y,E,C,v,M)=>t.shape(f,M,d,g,I,_,x,y,E,C,v)),t.parts.scree){let d=t.parts.scree;t.scree=Mu(d),t.remove(d),delete t.parts.scree}let p=(...d)=>t.shape(...d);function m(d,g,I,_,x,y,E,C,v,M,B=0){Ji.set(I,_,x),Qo.set(y,E,C),Xi.setFromEuler(nC.set(v,M,B,"XYZ"));let b=t.transform();ig(b)&&t.addPart(d,g,b)}for(let d=s;d<Math.min(s+160,_s);d+=4){(d-s)%32===0&&(yield t),a(d);let g=l(d),I=pA(d),_=Wn[I+5]===1&&(d<512||d>=816),x=Ms(d);for(let E of[-1,1]){let C=I+(E>0?2:0),v=Wn[C],M=Wn[C+1]*.01,B=E*(g-.24);if(x)p("box",Mn,B,.51,0,.08,1.04,.065);else if(_&&!dA(d)&&E===1&&d%36===0&&d>=960){let S=g+.78;p("box",3422784,S,2.79,0,.103,5.52,.103),p("box",2567217,S,.38,0,.196,.7,.196),p("box",3422784,S-.46,5.56,0,.071,1.11,.071,0,0,1.41),p("box",2370866,S-1.07,5.67,0,.59,.112,.27),p("box",15656124,S-1.07,5.605,0,.46,.034,.216)}else(!_||E===-1&&d>=460&&d<904)&&M<-.17?(p("box",8817032,E*(g+.265),.3,-.065,.099,.93,.128),d%12===0&&(p("box",2633010,E*(g+.113),.731,-.05,.095,.19,.035),p("box",E===1?16774621:14848322,E*(g+.113),.739,-.027,.062,.125,.015))):!_&&d%40===0&&M<.08&&(p("bar",Ne,B+E*.81,.43,0,.095,.94,.095),p("bar",12723476,B+E*.81,.75,0,.098,.15,.098));if(_&&d>=16608&&d<17040&&d%12===0&&M<-.12&&!(E===1&&d%36===0)){let S=E*(g+.29);p("bar",Ne,S,.44,0,.11,1.12,.11),p("bar",12723476,S,.79,0,.115,.19,.115)}if(E===-1&&d>=510&&d<810){let S=.5+.5*Math.sin(d*.073);for(let T=0;T<2;T++){let Q=2.9+S*1.6+.45*Math.cos(d*3+T);p("leaf"+(2+(d/4+T)%2),T?8683368:9804658,-g-1.65-.54*T,-.63+S*.75,-T*1.95,Q,2.25+S*1.25,1,0,1.34+.48*Math.sin(d+T))}}let b=r0(d,E,dr);if(b){let{x:S,y:T,z:Q,kind:N,width:U,height:L,turn:z,flip:G,light:k,warmth:Z}=b;if(le.position.set(S,T,Q),le.rotation.set(0,0,0),le.updateMatrix(),He["crown"+N])Ka.setRGB(k*(.78+.24*Z),k,k*(.95-.23*Z)),p("crown"+N,Ka.getHex(),0,0,0,U,L,U,0,z+(G<0?Math.PI:0));else for(let j of[z,z+Math.PI/2])Ka.setRGB(k*(.78+.24*Z),k,k*(.95-.23*Z)),p("leaf"+N,Ka.getHex(),0,L*.5,0,U*G,L,1,0,j);a(d)}if(!_&&d>=910){if(M>.19&&!x&&v<2&&n()>.15){let S=Math.min(3.8,.6+M*5.4),T=Math.sin(d*.097+E)+.65*Math.sin(d*.253),Q=qn(.48+.42*T+.32*(n()-.5),.1,1),N=Math.floor(n()*3),U=3.54+n()*.93,L=.83+n()*.82,z=1.31+n()*1.54,G=.52*(n()-.5),k=n()*.84-.42+(d%8?Fo:0),Z=-E*(.08+n()*.23);Q>.21&&m("scan"+N,Q>.65?14278886:12371379,E*(g+U),-.36,G*3.8,L*(.58+.42*Q),Math.min(S*(.18+.67*Q),L*1.17),z*(.46+.54*Q),G,k,Z)}if(!x&&n()<.46){let S=.18+n()*.64;m("scan"+Math.floor(n()*3),15000792,E*(g+S+.35+n()*1.2),-.14,n()*2,S,S*.78,S*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(d)){let E=d===64e3,C=E?13769778:DB,v=2*g+.4;for(let M of[-1,1]){let B=M*v/2;p("box",Mn,B,2.2,0,.56,4.5,.7),p("box",C,B,2.35,.36,.46,3,.04),p("banner",Ne,B,2.35,.395,2.86,.45,1,0,0,M*Fo/2);for(let b=0;b<3;b++)p("box",Ne,B,.24+b*.19,.37,.48,.09,.025)}if(p("box",Mn,0,4.4,0,v+.58,1.42,.73),p("gate"+d,Ne,0,4.4,.38,v+.5,1.31,1),d===65e3){for(let M=0;M<36;M++){let B=(v+.5)/36;p("box",M%2?Ne:Mn,(M-17.5)*B,3.66,.33,B,.15,.1)}for(let M of[-1,1]){let B=M*v*.5;p("box",Mn,B,5.31,0,.42,.49,.39),p("ball",16468022,B,5.34,.2,.11,.11,.06)}}if(E)for(let M=0;M<10;M++)p("box",C,0,3.65-M*.088,0,1-.096*M,.093,.08);else p("box",Ne,0,.015,0,v-.55,.021,.48),p("box",Mn,0,.029,0,v-.55,.012,.06)}if(d%1e3===0&&(d>=1e3&&d<15e3||d>=29e3&&d<37e3||d>=49e3&&d<64e3)){let E=d<15e3?15e3:d<37e3?37e3:65e3,C=Va(d),v=KI(He,d,E,C,Va(d+1e3)-C),M=g+.18;p("bar",12435385,M,1.13,0,.048,2.38,.048),p("box",Mn,M,2.31,0,.8,1.06,.085),p(v,Ne,M,2.31,.05,.765,1.02,1)}let y=(d<15e3?15e3:d<37e3?37e3:65e3)-d;if([5e3,3e3,1e3,500,300,200,100].includes(y)&&d!==64e3)for(let E of[-1,1]){if(E===1&&y>=1e3)continue;let C=E*(g-.12);p("bar",Mn,C,1.23,0,.05,2.5,.05),p("box",Mn,C,2.55,0,1.05,.79,.1),p("sign"+y,Ne,C,2.55,.062,1,.75,1)}}if(s===0){for(let[d,g]of MB.entries()){EA(g.s+.93,g.x);let I=d===0?16763426:15197142;p("box",I,0,.012,0,.83,.006,.075);for(let _ of[-1,1])p("box",I,.38*_,.012,.21,.07,.006,.42)}EA(10.8),p("box",Ne,0,.014,0,6.76,.006,.18)}return s===16e3&&Cg(t,le,Tn,Af??ai,Tt),yield t,t.road=t.children.find(d=>d.material===Tn),t.renderOrder=-2,t.finish(),t.updateVisibility=Jg(t,s,Gt,Tt),t}async function jR(i="auto",t=0,e){e0();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Tt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Tt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Tt,alpha:!Tt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let l=new Dl({canvas:n,context:a});l.setClearAlpha(1),document.body.prepend(l.domElement);let A=new Ni,c=new yn(58,1,.09,13400),h=new yA("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,A.fog=new Zo(15787735,18e-5);let u=Promise.all([jI("grass_path_2"),jI("rocky_terrain_02"),mo("sky",Tt)]).then(([D,w,X])=>(ai.map=D,Mi.map=w,X)),f=Km(A,Tt,t),p=new kn,m=new pi;p.renderOrder=0,A.add(p),A.add(new Aa(13361151,16767930,1.49),h);let d=new ua(16769981,3.52);d.position.set(..._o),A.add(d),He.ball=new Cn(1,Tt?6:10,Tt?3:7),He.bar=new wn(1,1,1,Tt?5:7,1,Tt),Tt||(l.shadowMap.enabled=!0,l.shadowMap.type=Js,d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),d.shadow.camera.updateProjectionMatrix(),d.shadow.normalBias=.028,d.shadow.bias=-28e-5,A.add(d.target));let g=a0(),I=[VB(p,g,m),jg(He,Gt,Tt),KB(p,u,m),VI(l,He,Tn,Tt),f.ready,g],_=0;e?.(_,I.length);let[x,,y,,,E]=await Promise.all(I.map(async D=>{let w=await D;return e?.(++_,I.length),w})),C=await u;C.wrapS=Oe;let v=new Wt(new Cn(11300,Tt?32:64,Tt?16:32),mg(C));if(v.renderOrder=5,p.add(v),$i=c0(E?.bits,l.capabilities.maxTextureSize),Tt){for(let D of[Gt.leaf0,Gt.wall,Gt.jersey,Gt.number])D.map.anisotropy=1;Tn.map.anisotropy=o?1:2,cf=Fa(Tn.map,!0,!1,$i.map),Af=Fa(ai.map,!1,Mi.map)}fp(He,Gt,Tt),HI(He,Tt),Sm(He,Gt,Tt,C,Ye),Bp(He,Gt),wm(He,Gt,Tt,Bs,Ha),bm(He,Gt,Tt);let M=mm(Tt),B=[],b=new Uint8Array(176),S={},T=new Float64Array(4*b.length),Q=new ni(new Rn,1.9),N=Wp(),U=Tt?4.35:9,L=_g(M.rivals,U),z=Eg(),G=new ee,k=F0(Tt,2*(M.rivals+1));fu(M.mesh,Ye),fu(k.mesh,Ye),A.add(M.mesh,k.mesh),h.spokes=Lp(Tt,2),A.add(h.spokes.mesh),Um(He,Gt,Tt),Ep(Gt,C,Ye),Pm(He,Gt,Tt),Yg(He,Gt,Tt),Tt||yp(He);for(let D of[Gt.jersey,Gt.sleeve,Gt.bibPanel])D0(D,Ye);for(let D of[Gt.fans,Gt.supporters,Gt.railfans])D&&(D.userData.cheerDepth=x0(D));Gt.grove=Gt.leaf0.clone(),Gt.grove.vertexColors=!0,B0(Gt.grove);let Z=Gm();U0(Tn,ai,Mi,Gt,C,!0,Z),E?.bits&&(h.lighting=A0($i.map,Tt)),h.prepareRiderMaterial(M.mesh.material),h.prepareRiderMaterial(k.mesh.material);let j=Tt?pg(_o):null;j&&(j.receive(cf),j.receive(Tn));let it=fg(Tt);it.receive(Tn);let V=k0(l,Tt),P=-1,H=new Map,$=Xg(Tt,o);function q(D){for(let w of D.children)w.isInstancedMesh?w.dispose():w.geometry.dispose()}h.roadSections=H,h.spray=O0(A);let st=Zg(WB,q),mt=K0(Tt);A.add(mt.mesh);let lt=vp(lf,qa,_s);A.add(lt);let Ct;if(Gt.railfans){let D=E0(Gt.railfans,lf,qa);for(let w=-16;w<_s;w+=8){if(w>=0&&!Ms(w))continue;let X=_A(ji(w+18)-ji(w-10));for(let at of[-1,1])at*X>=-.38&&D.add(w,at)}Ct=D.finish(),Ct&&(Ct.castShadow=!Tt,A.add(Ct))}let Rt=Tt?null:cg(He.scree,Gt.scree,640);Rt&&A.add(Rt),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let Ft=-1,Dt=new Rn,Vt,Ae,ie;function Ge(){Vt===innerWidth&&Ae===innerHeight&&ie===devicePixelRatio||(Vt=innerWidth,Ae=innerHeight,ie=devicePixelRatio,c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix(),l.setDrawingBufferSize(innerWidth,innerHeight,$.reset(innerWidth,innerHeight,devicePixelRatio)))}let Ut=c.fov,we,ge,xe,K,me,Kt,se,At;function ae(){we=kp(),ge=null,xe=K=me=Kt=Ya=CA=0,se=1,At=Ut,c.fov!==At&&(c.fov=At,c.updateProjectionMatrix())}ae(),Lt.resetRide=ae;let Mt=matchMedia("(prefers-reduced-motion: reduce)");return Lt.sampleSnow=Z.update,Lt;function Lt(D,w,X=!0,at=D.bridgeId,rt=D.support(),dt=D.group){Ge(),Z.update(D,dt),D.weather===2&&Z.flush(l),yo.value=D.p.s,vo.value=Mt.matches?0:1,Yi.value=D.wind??0,Mt.matches||(Kn.value+=Math.min(.1,w));let ct=D.p,tt=IA=ct.s,nt=Math.floor(tt/160),ht=!!D.rear,wt=ht?-1:1;Math.abs(Ya)<.01&&(se=ct.x<0?-1:1),Ya+=((ht?se:0)-Ya)*(1-Math.exp(-w*11)),$i.update(nt),h.lighting?.update(tt,D.weather);let{x:O,z:ot}=YI(tt,S),ut=tC(tt);x(O,ot),D.countdown>2.4&&tt<20&&!D.weather&&!ht||(y.update(O,w),y.valley.update(O,ot,w));let gt=Ft!==nt;if(gt){Ft=nt;for(let[W,J]of H)(W<nt-1||W>nt+2)&&(A.remove(J),H.delete(W),q(J));for(let W=Math.max(nt-1,0);W<=Math.min(nt+2,406);W++)if(!H.has(W)){let J=st.take(W);A.add(J),H.set(W,J)}st.prepare(nt+3<=406?nt+3:-1)}Rt&&gt&&Rt.setSections(H.values()),Ct?.updateCrowd(tt),lt.updateRange(tt);let Et=qn(-(ct.crossSpeed||0)*.062,-.1,.1);CA+=(Et-CA)*(1-Math.exp(-w*8)),h.reset(),h.spokes.reset(D.time),h.spray.reset(D),M.reset(),k.reset();let vt=Math.tan(c.fov*Fo/360)*c.aspect,Yt=ji(tt+1.4),ft=Math.sin(Yt),$t=Math.cos(Yt),Ot=O+ct.x*$t,yt=ot-ct.x*ft,re=ct.id*4;ba(T,re,tt,ct.x,O,ot);let ke=D.direct&&D.followId===null&&D.bridgeId===null&&D.lineTarget===null,Dn=T[re+3]+(ke?qn(-Math.atan2(ct.crossSpeed,Math.max(3,ct.v)),-.16,.16):0),Lo=ke?0:eC(tt,ct.x,ct.v,ct.id),pr=Math.atan(Lo*ct.v*ct.v/9.81),Ss=qn(ct.v/(10+ct.v)*1.4,0,1);xe+=(qn(pr*.04,-.02,.02)-xe)*(1-Math.exp(-w*6));let No=ge===null?1:1-Math.exp(-w*5);K+=((D.camera==="shoulder"?1:0)-K)*No,Kt+=((D.camera==="pack"?1:0)-Kt)*No;let rn=c.aspect<1,es=(D.camera==="track"||ht||Mt.matches?0:1-K-Kt)*qn(ct.v/7,0,1);At+=((rn?70:54)+Ss*(rn?7:12)+Kt*4+es*(rn?6:10)-At)*(1-Math.exp(-w*4)),Math.abs(c.fov-At)>.04&&(c.fov=At,c.updateProjectionMatrix()),ge=Op(ge,Dn,w);let ws=Math.sin(ge),bs=Math.cos(ge);Ta(le,T,re,tt,0,ut);let ci=(rn?3.86:3.27)-K*(rn?.89:.82)+Kt*1.25-Ss*(1-K-Kt)*(rn?.3:.52)-es*(rn?.38:.49),Uo=K>.01?um(ct,dt):0;me+=(Uo-me)*(1-Math.exp(-w*(Uo>me?9:3)));let gr=K*(1-.78*me)*Math.min(rn?.61:1.28,Math.max(0,qa(tt)-ct.x-.55)),Ts=Math.atan2(gr,ci)*(rn?.8:.55),vA=1.93-K*(.49-.24*me)+Kt*.86;c.position.copy(le.position).add(Ie.set(ws*ci+bs*gr,vA-es*(rn?.29:.42)-ut*ci-(.32-.09*K+.22*(1-K-Kt))*Ss+.004*(ct.drive??1)*Math.sin(ct.phase*2),bs*ci-ws*gr)),c.rotation.set(Math.atan(ut)-(c.aspect<1?.284:.156)+.069*Ss+es*(rn?.024:.045)-Kt*.089-K*(rn?-.023:.031)-K*me*.065,ge+Ts+Gp(pr,ct.bank+(ct.windLean||0),ci),xe,"YXZ");let Si=we(c,D,w);if(ht){let W=rn?4.25:3.18,J=-se*(rn?.81:1.43);c.position.copy(le.position).add(Ie.set(-ws*W+bs*J,1.69+ut*W,-bs*W-ws*J)),c.rotation.set(-Math.atan(ut)-(rn?.187:.132),ge+Fo-Math.atan2(J,W)*.62,-xe,"YXZ")}Tt||(d.target.position.copy(le.position),d.position.copy(le.position).add(Ie.set(..._o))),c.updateMatrixWorld(),m.setFromProjectionMatrix(G.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),mt.update(H,tt,ht,m);let Rs=null;Tt||(d.updateMatrixWorld(),d.target.updateMatrixWorld(),d.shadow.updateMatrices(d),Rs=d.shadow.getFrustum());let Sn=D.weather||0,BA=f(Sn?901:tt,c,ht||!!Si);for(let W of H.values())W.updateVisibility(tt,ht,BA,m,Rs),Tt&&(gt||Sn!==P)&&(W.road.material=Sn?Tn:cf);Rt?.visible&&Rt.selectRocks(m,Rs);let wi=NB(D,rt),Ds=null;if(B.length=0,wi){let W=wi.helper;ba(T,W.id*4,W.s,W.x),B.push(W),z.bike[W.id]=0,b[W.id]=1}for(let W=dt.length-1;W>=0;W--){let J=dt[ht?dt.length-1-W:W],It=wt*(J.s-tt);if(J!==wi?.helper&&It>=(ht?-.25:Si?-10:-1.35)&&It<(ht?155:170)&&J.s>=(ht?-29:0)&&(!J.finish||J===ct)&&og(B,J,ct,wt)){let Nt=J.id*4;if(J!==ct){let{x:xt,z:St}=YI(J.s,S);if(!Si||It>12){let zt=xt+J.x*$t-Ot,qt=St-J.x*ft-yt,ue=4-wt*(zt*ft+qt*$t);if(ue<-1||Math.abs(zt*$t-qt*ft)>2+ue*(vt+.16))continue}ba(T,Nt,J.s,J.x,xt,St)}if(Q.center.fromArray(T,Nt),Q.center.y+=.8,b[J.id]=Rs?.intersectsSphere(Q)?1:0,(It>16||Si&&It<-1.35)&&!b[J.id]&&!m.intersectsSphere(Q))continue;J!==ct&&It<U+.65&&z.project(J.id,Q.center,G,c.projectionMatrix),ag(B,J,ct,wt,wi?.helper)}}let R=ht?-se:Si||(D.camera==="shoulder"?1:0),Y=L(B,ct,wi?.helper,R,c.aspect,wt,z);h.closeBike=N(B,ct,wt,R,Y,z),h.mirror=D.weather===1?it.batch:null,h.mirror?.reset(c),j&&j.batch.reset(Ot,T[re+1],yt);for(let W of B){W.id===at&&W!==wi?.helper&&(Ds=W),h.inSun=b[W.id];let J=j&&Math.abs(W.s-tt)<16?j.batch:null;HB(h,W,D,M,k,wi,Y[W.id],J,Lo,T)}j&&j.render(l),h.mirror&&it.render(l,c),h.finish(),h.spokes.finish(),M.finish(),k.finish(),Sn!==P&&(P=Ye.value=Sn,d.color.set(Sn?15267327:16769981),d.intensity=[3.52,1.48,1.96][Sn],A.fog.density=[18e-5,.0016,.0032][Sn],A.fog.color.set(Sn?12372952:15787735),Tn.specular.set(Sn?10001824:3420206),Tn.shininess=Sn?52:11),h.spray.finish(),p.renderOrder=!ht&&!Sn&&tt<900?-7:0,v.position.copy(c.position),v.updateMatrixWorld(),M.mesh.updateMatrixWorld(),k.mesh.updateMatrixWorld();let et=X&&$.sample(w);if(et&&l.setDrawingBufferSize(innerWidth,innerHeight,et),l.render(A,c),V(Ss,Si?c:null,ft,$t,ut),Ds&&(Ta(le,T,Ds.id*4,Ds.s),Dt.copy(le.position),Dt.y+=1.86,Dt.project(c),Math.abs(Dt.z)<1&&Math.abs(Dt.x)<.93&&Math.abs(Dt.y)<.85))return Dt}}export{jR as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
