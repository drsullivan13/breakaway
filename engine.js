var $f=0,ah=1,td=2;var Ys=1,ed=2,Wr=3,Tn=0,$e=1,ie=2,Ws=0,qr=1,ch=2,lh=3,Ah=4,Jr=5;var qs=100,nd=101,id=102,sd=103,rl=104,rd=200,ua=201,od=202,ad=203,fa=204,da=205,cd=206,ld=207,Ad=208,hd=209,ud=210,fd=211,dd=212,pd=213,gd=214,Mc=0,Sc=1,wc=2,Rr=3,bc=4,Tc=5,Rc=6,Dc=7,pa=0,md=1,Id=2,mi=0,hh=1,uh=2,fh=3,dh=4,ph=5,gh=6,mh=7;var Ih=300,Ii=301,ds=302,ga=303,ma=304,Oe=1e3,ei=1001,Qc=1002,we=1003,Xr=1004;var Ch=1005;var ce=1006,Cd=1007;var Fe=1008;var Zt=1009,xh=1010,_h=1011,zi=1012,ol=1013,ri=1014,qe=1015,tn=1016,al=1017,cl=1018,Js=1020,Zr=35902,jr=35899,Eh=1021,Xs=1022,en=1023,ui=1026,Ci=1027,He=1028,ll=1029,an=1030,Al=1031;var hl=1033,ps=33776,Hi=33777,Ia=33778,Vi=33779,$r=35840,ul=35841,gs=35842,Zs=35843,to=36196,js=37492,$s=37496,eo=37488,no=37489,tr=37490,io=37491,Ki=37808,fl=37809,dl=37810,pl=37811,ms=37812,gl=37813,ml=37814,Il=37815,Cl=37816,xl=37817,_l=37818,El=37819,yl=37820,vl=37821,Is=36492,Bl=36494,so=36495,ro=36283,oo=36284,er=36285,ao=36286;var Ko=2300,Fc=2301,vc=2302,ZA=2303,jA=2400,$A=2401,th=2402;var xd=3200,yh=3201;var co=0,_d=1,Vn="",pe="srgb",Us="srgb-linear",Dr="linear",Ee="srgb";var Bc=7680;var Ed=519,yd=512,vd=513,Bd=514,vh=515,Md=516,Sd=517,Bh=518,Mh=519,Sh=35044,Je=35048;var wh="300 es",On=2e3,Qr=2001;function oC(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var aC={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(aC.Float16Array=Float16Array);function cC(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=Fr("canvas");return i.style.display="block",i}var df={},Lr=null;function Yo(...i){let t="THREE."+i.shift();Lr?Lr("log",t,...i):console.log(t,...i)}function bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=bd(i);let t="THREE."+i.shift();if(Lr)Lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=bd(i);let t="THREE."+i.shift();if(Lr)Lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in df||(df[t]=!0,Jt(...i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rd={[Mc]:Mc,[wc]:Rc,[bc]:bc,[Rr]:Tc,[Sc]:Sc,[Rc]:wc,[Dc]:Dc,[Tc]:Rr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,ko=Math.PI/180,Nr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function bh(i,t){return(i%t+t)%t}function lC(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function AC(i,t,e){return i!==t?(e-i)/(t-i):0}function zo(i,t,e){return(1-e)*i+e*t}function hC(i,t,e,n){return zo(i,t,1-Math.exp(-e*n))}function uC(i,t=1){return t-Math.abs(bh(i,t*2)-t)}function fC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dC(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pC(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gC(i,t){return i+Math.random()*(t-i)}function mC(i){return i*(.5-Math.random())}function IC(i){i!==void 0&&(pf=i);let t=pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function CC(i){return i*ko}function xC(i){return i*Nr}function _C(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function EC(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ca(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yC(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),A=r((t+n)/2),l=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*h,c*u,a*A);break;case"YZY":i.set(c*u,a*l,c*h,a*A);break;case"ZXZ":i.set(c*h,c*u,a*l,a*A);break;case"XZX":i.set(a*l,c*p,c*f,a*A);break;case"YXY":i.set(c*f,a*l,c*p,a*A);break;case"ZYZ":i.set(c*p,c*f,a*l,a*A);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nn={DEG2RAD:ko,RAD2DEG:Nr,generateUUID:Cs,clamp:he,euclideanModulo:bh,mapLinear:lC,inverseLerp:AC,lerp:zo,damp:hC,pingpong:uC,smoothstep:fC,smootherstep:dC,randInt:pC,randFloat:gC,randFloatSpread:mC,seededRandom:IC,degToRad:CC,radToDeg:xC,isPowerOfTwo:_C,ceilPowerOfTwo:EC,floorPowerOfTwo:Ca,setQuaternionFromProperEuler:yC,normalize:Rh,denormalize:Th},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],A=n[s+1],l=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||c!==u||A!==f||l!==p){let d=c*u+A*f+l*p+h*m;d<0&&(u=-u,f=-f,p=-p,m=-m,d=-d);let g=1-a;if(d<.9995){let C=Math.acos(d),_=Math.sin(C);g=Math.sin(g*C)/_,a=Math.sin(a*C)/_,c=c*g+u*a,A=A*g+f*a,l=l*g+p*a,h=h*g+m*a}else{c=c*g+u*a,A=A*g+f*a,l=l*g+p*a,h=h*g+m*a;let C=1/Math.sqrt(c*c+A*A+l*l+h*h);c*=C,A*=C,l*=C,h*=C}}t[e]=c,t[e+1]=A,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],A=n[s+2],l=n[s+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+l*h+c*f-A*u,t[e+1]=c*p+l*u+A*h-a*f,t[e+2]=A*p+l*f+a*u-c*h,t[e+3]=l*p-a*h-c*u-A*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,A=a(n/2),l=a(s/2),h=a(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*l*h+A*f*p,this._y=A*f*h-u*l*p,this._z=A*l*p+u*f*h,this._w=A*l*h-u*f*p;break;case"YXZ":this._x=u*l*h+A*f*p,this._y=A*f*h-u*l*p,this._z=A*l*p-u*f*h,this._w=A*l*h+u*f*p;break;case"ZXY":this._x=u*l*h-A*f*p,this._y=A*f*h+u*l*p,this._z=A*l*p+u*f*h,this._w=A*l*h-u*f*p;break;case"ZYX":this._x=u*l*h-A*f*p,this._y=A*f*h+u*l*p,this._z=A*l*p-u*f*h,this._w=A*l*h+u*f*p;break;case"YZX":this._x=u*l*h+A*f*p,this._y=A*f*h+u*l*p,this._z=A*l*p-u*f*h,this._w=A*l*h-u*f*p;break;case"XZY":this._x=u*l*h-A*f*p,this._y=A*f*h-u*l*p,this._z=A*l*p+u*f*h,this._w=A*l*h+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],A=e[2],l=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-A)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+A)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-A)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+A)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,A=e._z,l=e._w;return this._x=n*l+o*a+s*A-r*c,this._y=s*l+o*c+r*a-n*A,this._z=r*l+o*A+n*c-s*a,this._w=o*l-n*a-s*c-r*A,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let A=Math.acos(a),l=Math.sin(A);c=Math.sin(c*A)/l,e=Math.sin(e*A)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,A=2*(o*s-a*n),l=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*A+o*h-a*l,this.y=n+c*l+a*A-r*h,this.z=s+c*h+r*l-o*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return MA.copy(this).projectOnVector(t),this.sub(MA)}reflect(t){return this.sub(MA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},MA=new F,gf=new ye,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,A){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A)}set(t,e,n,s,r,o,a,c,A){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],A=n[1],l=n[4],h=n[7],u=n[2],f=n[5],p=n[8],m=s[0],d=s[3],g=s[6],C=s[1],_=s[4],x=s[7],y=s[2],E=s[5],I=s[8];return r[0]=o*m+a*C+c*y,r[3]=o*d+a*_+c*E,r[6]=o*g+a*x+c*I,r[1]=A*m+l*C+h*y,r[4]=A*d+l*_+h*E,r[7]=A*g+l*x+h*I,r[2]=u*m+f*C+p*y,r[5]=u*d+f*_+p*E,r[8]=u*g+f*x+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8];return e*o*l-e*a*A-n*r*l+n*a*c+s*r*A-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=l*o-a*A,u=a*c-l*r,f=A*r-o*c,p=e*h+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*A-l*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(l*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(n*c-A*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*o+A*a)+o+t,-s*A,s*c,-s*(-A*o+c*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(SA.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(SA.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(SA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},SA=new te,mf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vC(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:mf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:mf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var de=vC();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Fr("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},BC=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BC++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wA(s[o].image)):r.push(wA(s[o]))}else r=wA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var MC=0,bA=new F,Ye=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=ce,o=Fe,a=en,c=Zt,A=i.DEFAULT_ANISOTROPY,l=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MC++}),this.uuid=Cs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=A,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bA).x}get height(){return this.source.getSize(bA).y}get depth(){return this.source.getSize(bA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oe:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oe:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Ih;Ye.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,A=c[0],l=c[4],h=c[8],u=c[1],f=c[5],p=c[9],m=c[2],d=c[6],g=c[10];if(Math.abs(l-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-d)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+d)<.1&&Math.abs(A+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(A+1)/2,x=(f+1)/2,y=(g+1)/2,E=(l+u)/4,I=(h+m)/4,v=(p+d)/4;return _>x&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=I/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=v/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=I/r,s=v/r),this.set(n,s,r,e),this}let C=Math.sqrt((d-p)*(d-p)+(h-m)*(h-m)+(u-l)*(u-l));return Math.abs(C)<.001&&(C=1),this.x=(d-p)/C,this.y=(h-m)/C,this.z=(u-l)/C,this.w=Math.acos((A+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,A,l,h,u,f,p,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,A,l,h,u,f,p,m,d)}set(t,e,n,s,r,o,a,c,A,l,h,u,f,p,m,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=A,g[6]=l,g[10]=h,g[14]=u,g[3]=f,g[7]=p,g[11]=m,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),A=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*l,f=o*h,p=a*l,m=a*h;e[0]=c*l,e[4]=-c*h,e[8]=A,e[1]=f+p*A,e[5]=u-m*A,e[9]=-a*c,e[2]=m-u*A,e[6]=p+f*A,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,f=c*h,p=A*l,m=A*h;e[0]=u+m*a,e[4]=p*a-f,e[8]=o*A,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=f*a-p,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,f=c*h,p=A*l,m=A*h;e[0]=u-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*l,e[9]=m-u*a,e[2]=-o*A,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,f=o*h,p=a*l,m=a*h;e[0]=c*l,e[4]=p*A-f,e[8]=u*A+m,e[1]=c*h,e[5]=m*A+u,e[9]=f*A-p,e[2]=-A,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*A,p=a*c,m=a*A;e[0]=c*l,e[4]=m-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-A*l,e[6]=f*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*c,f=o*A,p=a*c,m=a*A;e[0]=c*l,e[4]=-h,e[8]=A*l,e[1]=u*h+m,e[5]=o*l,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*l,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(SC,t,wC)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ss.crossVectors(n,Qn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ss.crossVectors(n,Qn)),ss.normalize(),Xa.crossVectors(Qn,ss),s[0]=ss.x,s[4]=Xa.x,s[8]=Qn.x,s[1]=ss.y,s[5]=Xa.y,s[9]=Qn.y,s[2]=ss.z,s[6]=Xa.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],A=n[12],l=n[1],h=n[5],u=n[9],f=n[13],p=n[2],m=n[6],d=n[10],g=n[14],C=n[3],_=n[7],x=n[11],y=n[15],E=s[0],I=s[4],v=s[8],M=s[12],B=s[1],b=s[5],T=s[9],w=s[13],Q=s[2],N=s[6],U=s[10],L=s[14],k=s[3],G=s[7],H=s[11],q=s[15];return r[0]=o*E+a*B+c*Q+A*k,r[4]=o*I+a*b+c*N+A*G,r[8]=o*v+a*T+c*U+A*H,r[12]=o*M+a*w+c*L+A*q,r[1]=l*E+h*B+u*Q+f*k,r[5]=l*I+h*b+u*N+f*G,r[9]=l*v+h*T+u*U+f*H,r[13]=l*M+h*w+u*L+f*q,r[2]=p*E+m*B+d*Q+g*k,r[6]=p*I+m*b+d*N+g*G,r[10]=p*v+m*T+d*U+g*H,r[14]=p*M+m*w+d*L+g*q,r[3]=C*E+_*B+x*Q+y*k,r[7]=C*I+_*b+x*N+y*G,r[11]=C*v+_*T+x*U+y*H,r[15]=C*M+_*w+x*L+y*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],A=t[13],l=t[2],h=t[6],u=t[10],f=t[14],p=t[3],m=t[7],d=t[11],g=t[15],C=c*f-A*u,_=a*f-A*h,x=a*u-c*h,y=o*f-A*l,E=o*u-c*l,I=o*h-a*l;return e*(m*C-d*_+g*x)-n*(p*C-d*y+g*E)+s*(p*_-m*y+g*I)-r*(p*x-m*E+d*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],A=t[6],l=t[10];return e*(o*l-a*A)-n*(r*l-a*c)+s*(r*A-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],A=t[7],l=t[8],h=t[9],u=t[10],f=t[11],p=t[12],m=t[13],d=t[14],g=t[15],C=e*a-n*o,_=e*c-s*o,x=e*A-r*o,y=n*c-s*a,E=n*A-r*a,I=s*A-r*c,v=l*m-h*p,M=l*d-u*p,B=l*g-f*p,b=h*d-u*m,T=h*g-f*m,w=u*g-f*d,Q=C*w-_*T+x*b+y*B-E*M+I*v;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Q;return t[0]=(a*w-c*T+A*b)*N,t[1]=(s*T-n*w-r*b)*N,t[2]=(m*I-d*E+g*y)*N,t[3]=(u*E-h*I-f*y)*N,t[4]=(c*B-o*w-A*M)*N,t[5]=(e*w-s*B+r*M)*N,t[6]=(d*x-p*I-g*_)*N,t[7]=(l*I-u*x+f*_)*N,t[8]=(o*T-a*B+A*v)*N,t[9]=(n*B-e*T-r*v)*N,t[10]=(p*E-m*x+g*C)*N,t[11]=(h*x-l*E-f*C)*N,t[12]=(a*M-o*b-c*v)*N,t[13]=(e*b-n*M+s*v)*N,t[14]=(m*_-p*y-d*C)*N,t[15]=(l*y-h*_+u*C)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,A=r*o,l=r*a;return this.set(A*o+n,A*a-s*c,A*c+s*a,0,A*a+s*c,l*a+n,l*c-s*o,0,A*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,A=r+r,l=o+o,h=a+a,u=r*A,f=r*l,p=r*h,m=o*l,d=o*h,g=a*h,C=c*A,_=c*l,x=c*h,y=n.x,E=n.y,I=n.z;return s[0]=(1-(m+g))*y,s[1]=(f+x)*y,s[2]=(p-_)*y,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+g))*E,s[6]=(d+C)*E,s[7]=0,s[8]=(p+_)*I,s[9]=(d-C)*I,s[10]=(1-(u+m))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),c=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let A=1/o,l=1/a,h=1/c;return Xn.elements[0]*=A,Xn.elements[1]*=A,Xn.elements[2]*=A,Xn.elements[4]*=l,Xn.elements[5]*=l,Xn.elements[6]*=l,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=On,c=!1){let A=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=u,A[12]=0,A[1]=0,A[5]=h,A[9]=f,A[13]=0,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,c=!1){let A=this.elements,l=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===On)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=l,A[4]=0,A[8]=0,A[12]=u,A[1]=0,A[5]=h,A[9]=0,A[13]=f,A[2]=0,A[6]=0,A[10]=p,A[14]=m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new F,Xn=new ne,SC=new F(0,0,0),wC=new F(1,1,1),ss=new F,Xa=new F,Qn=new F,Cf=new ne,xf=new ye,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],A=s[5],l=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,A),this._z=0);break;case"YXZ":this._x=Math.asin(-he(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,A));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,A),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bC=0,_f=new F,gr=new ye,Ti=new ne,Za=new F,Lo=new F,TC=new F,RC=new ye,Ef=new F(1,0,0),yf=new F(0,1,0),vf=new F(0,0,1),Bf={type:"added"},DC={type:"removed"},mr={type:"childadded",child:null},TA={type:"childremoved",child:null},RA=!0,DA=!0,hn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bC++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new ye,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new te}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=RA,this.matrixWorldAutoUpdate=DA,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Lo,Za,this.up):Ti.lookAt(Za,Lo,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ti),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),mr.child=t,this.dispatchEvent(mr),mr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(DC),TA.child=t,this.dispatchEvent(TA),TA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,TC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,RC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let h=c[A];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,A=this.material.length;c<A;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),A=o(t.textures),l=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let A in a){let l=a[A];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA=t}};hn.DEFAULT_UP=new F(0,1,0);var kn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},QC={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,A=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(A&&t.hand){o=!0;for(let m of t.hand.values()){let d=e.getJointPose(m,n),g=this._getHandJoint(A,m);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let l=A.joints["index-finger-tip"],h=A.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,p=.005;A.inputState.pinching&&u>f+p?(A.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!A.inputState.pinching&&u<=f-p&&(A.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(QC)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),A!==null&&(A.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function QA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=bh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=QA(o,r,t+1/3),this.g=QA(o,r,t),this.b=QA(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return de.workingToColorSpace(mn.copy(this),t),Math.round(he(mn.r*255,0,255))*65536+Math.round(he(mn.g*255,0,255))*256+Math.round(he(mn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,A,l=(a+o)/2;if(a===o)c=0,A=0;else{let h=o-a;switch(A=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=A,t.l=l,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=pe){de.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(Ds),Zn.s===0&&(Zn.h=Ds.h),Ds.s===0&&(Ds.h=Zn.h);let n=zo(Zn.h,Ds.h,e),s=zo(Zn.s,Ds.s,e),r=zo(Zn.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new _t;_t.NAMES=Dd;var qo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ui=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new F,Ri=new F,FA=new F,Di=new F,Ir=new F,Cr=new F,Mf=new F,LA=new F,NA=new F,UA=new F,PA=new Te,OA=new Te,GA=new Te,Jo=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ri.subVectors(n,e),FA.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ri),c=jn.dot(FA),A=Ri.dot(Ri),l=Ri.dot(FA),h=o*A-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(A*c-a*l)*u,p=(o*l-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return PA.setScalar(0),OA.setScalar(0),GA.setScalar(0),PA.fromBufferAttribute(t,e),OA.fromBufferAttribute(t,n),GA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(PA,r.x),o.addScaledVector(OA,r.y),o.addScaledVector(GA,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ri.subVectors(t,e),jn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Cr.subVectors(r,n),LA.subVectors(t,n);let c=Ir.dot(LA),A=Cr.dot(LA);if(c<=0&&A<=0)return e.copy(n);NA.subVectors(t,s);let l=Ir.dot(NA),h=Cr.dot(NA);if(l>=0&&h<=l)return e.copy(s);let u=c*h-l*A;if(u<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),e.copy(n).addScaledVector(Ir,o);UA.subVectors(t,r);let f=Ir.dot(UA),p=Cr.dot(UA);if(p>=0&&f<=p)return e.copy(r);let m=f*A-c*p;if(m<=0&&A>=0&&p<=0)return a=A/(A-p),e.copy(n).addScaledVector(Cr,a);let d=l*p-f*h;if(d<=0&&h-l>=0&&f-p>=0)return Mf.subVectors(r,s),a=(h-l)/(h-l+(f-p)),e.copy(s).addScaledVector(Mf,a);let g=1/(d+m+u);return o=m*g,a=u*g,e.copy(n).addScaledVector(Ir,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(No),$a.subVectors(this.max,No),xr.subVectors(t.a,No),_r.subVectors(t.b,No),Er.subVectors(t.c,No),!kA(FC,xr,_r,Er,$a)))return!1;rs.subVectors(_r,xr),os.subVectors(Er,_r),Qs.subVectors(xr,Er);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Qs.z,Qs.y,rs.z,0,-rs.x,os.z,0,-os.x,Qs.z,0,-Qs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Qs.y,Qs.x,0];return kA(e,xr,_r,Er,$a)?(tc.crossVectors(rs,os),e=[tc.x,tc.y,tc.z],kA(e,xr,_r,Er,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,ja=new di,xr=new F,_r=new F,Er=new F,rs=new F,os=new F,Qs=new F,No=new F,$a=new F,tc=new F,Fs=new F,FC=[1,0,0,0,1,0,0,0,1];function kA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=t.dot(Fs),A=e.dot(Fs),l=n.dot(Fs);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>a)return!1}return!0}var Xe=new F,ec=new St,LC=0,Ht=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.array)}};var cs=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var gt=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},NC=new di,Uo=new F,zA=new F,ni=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):NC.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(zA)),this.expandByPoint(Uo.copy(t.center).sub(zA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},UC=0,Pn=new ne,HA=new hn,yr=new F,Fn=new di,Po=new di,Ai=new F,nc=new F,ic=new F,Dt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:UC++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oC(t)?Gr:cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return HA.lookAt(t),HA.updateMatrix(),this.applyMatrix4(HA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,Fn.min),ic.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(nc.addVectors(Fn.min,Po.min),ic.addVectors(Fn.max,Po.max),Fn.expandByPoint(nc),Fn.expandByPoint(ic)):(Fn.expandByPoint(Po.min),Fn.expandByPoint(Po.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let A=0,l=a.count;A<l;A++)Ai.fromBufferAttribute(a,A),c&&(yr.fromBufferAttribute(t,A),Ai.add(yr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],A=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new F,c[M]=new F;let l=new F,h=new F,u=new F,f=new St,p=new St,m=new St,d=new F,g=new F;function C(M,B,b){A[M]=A[B]=A[b]=1,l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),p.sub(f),m.sub(f);let T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(T),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(T),a[M].add(d),a[B].add(d),a[b].add(d),c[M].add(g),c[B].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,B=_.length;M<B;++M){let b=_[M],T=b.start,w=b.count;for(let Q=T,N=Math.min(t.count,T+w);Q<N;Q+=3)C(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let x=new F,y=new F,E=new F,I=new F;function v(M){E.fromBufferAttribute(s,M),I.copy(E);let B=a[M];x.copy(B),x.sub(E.multiplyScalar(E.dot(B))).normalize(),x.lengthSq()===0&&(Math.abs(I.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(I,x).normalize()),y.crossVectors(I,B);let T=y.dot(c[M])<0?-1:1;o.setXYZW(M,x.x,x.y,x.z,T)}for(let M=0,B=n.count;M<B;++M)A[M]&&v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,A=new F,l=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),m=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,d),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),A.fromBufferAttribute(n,d),a.add(l),c.add(l),A.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(d,A.x,A.y,A.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(a,c){let A=a.array,l=a.itemSize,h=a.normalized,u=new A.constructor(c.length*l),f=0,p=0;for(let m=0,d=c.length;m<d;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*l;for(let g=0;g<l;g++)u[p++]=A[f++]}return new Ht(u,l,h)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],A=t(c,n);e.setAttribute(a,A)}let r=this.morphAttributes;for(let a in r){let c=[],A=r[a];for(let l=0,h=A.length;l<h;l++){let u=A[l],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let A=o[a];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(t[A]=c[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let A=n[c];t.data.attributes[c]=A.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let h=0,u=A.length;h<u;h++){let f=A[h];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let A in s){let l=s[A];this.setAttribute(A,l.clone(e))}let r=t.morphAttributes;for(let A in r){let l=[],h=r[A];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(e));this.morphAttributes[A]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let A=0,l=o.length;A<l;A++){let h=o[A];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new F,Ln=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rh(t,this.data.array)}},VA=new F,PC=new F,OC=new te,ti=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=VA.subVectors(n,e).cross(PC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(VA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||OC.getNormalMatrix(t),s=this.coplanarPoint(VA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},GC=0,ii=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GC++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=qr,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=da,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new F,KA=new F,sc=new F,rc=new F,kr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){KA.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),rc.copy(this.origin).sub(KA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sc),a=rc.dot(this.direction),c=-rc.dot(sc),A=rc.lengthSq(),l=Math.abs(1-o*o),h,u,f,p;if(l>0)if(h=o*c-a,u=o*a-c,p=r*l,h>=0)if(u>=-p)if(u<=p){let m=1/l;h*=m,u*=m,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+A}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+A;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+A;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+A):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+A):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+A);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(KA).addScaledVector(sc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,A=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return A>=0?(n=(t.min.x-u.x)*A,s=(t.max.x-u.x)*A):(n=(t.max.x-u.x)*A,s=(t.min.x-u.x)*A),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,A=a.y,l=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,m=e.y-o.y,d=e.z-o.z,g=n.x-o.x,C=n.y-o.y,_=n.z-o.z,x=Math.abs(c),y=Math.abs(A),E=Math.abs(l),I,v,M,B,b,T,w,Q,N,U,L,k;if(x>=y&&x>=E?(M=c,T=h,N=p,k=g,c>=0?(I=A,v=l,B=u,b=f,w=m,Q=d,U=C,L=_):(I=l,v=A,B=f,b=u,w=d,Q=m,U=_,L=C)):y>=E?(M=A,T=u,N=m,k=C,A>=0?(I=l,v=c,B=f,b=h,w=d,Q=p,U=_,L=g):(I=c,v=l,B=h,b=f,w=p,Q=d,U=g,L=_)):(M=l,T=f,N=d,k=_,l>=0?(I=c,v=A,B=h,b=u,w=p,Q=m,U=g,L=C):(I=A,v=c,B=u,b=h,w=m,Q=p,U=C,L=g)),M===0)return null;let G=I/M,H=v/M,q=1/M,Z=B-G*T,it=b-H*T,K=w-G*N,P=Q-H*N,z=U-G*k,tt=L-H*k,X=z*P-tt*K,et=Z*tt-it*z,mt=K*it-P*Z;if(s){if(X<0||et<0||mt<0)return null}else if((X<0||et<0||mt<0)&&(X>0||et>0||mt>0))return null;let lt=X+et+mt;if(lt===0)return null;let Ct=q*(X*T+et*N+mt*k);return(lt>0?Ct<0:Ct>0)?null:this.at(Ct/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new ne,Ls=new kr,oc=new ni,bf=new F,ac=new F,cc=new F,lc=new F,Tf=new F,Rf=new F,Df=new F,Ac=new St,hc=new St,uc=new St,YA=new Te,fc=new Te,Qf=new F,dc=new F,Yt=class extends hn{constructor(t=new Dt,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){fc.setScalar(0);for(let A=0,l=o.length;A<l;A++){let h=c[A];h!==0&&(YA.fromBufferAttribute(o[A],e),a?fc.addScaledVector(YA,h):fc.addScaledVector(YA.sub(n),h))}n.add(fc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(oc.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(oc,bf)===null||Ls.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let d=u[p],g=o[d.materialIndex],C=Math.max(d.start,f.start),_=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let x=C,y=_;x<y;x+=3){let E=a.getX(x),I=a.getX(x+1),v=a.getX(x+2);s=pc(this,g,t,n,A,l,h,E,I,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let d=p,g=m;d<g;d+=3){let C=a.getX(d),_=a.getX(d+1),x=a.getX(d+2);s=pc(this,o,t,n,A,l,h,C,_,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let d=u[p],g=o[d.materialIndex],C=Math.max(d.start,f.start),_=Math.min(c.count,Math.min(d.start+d.count,f.start+f.count));for(let x=C,y=_;x<y;x+=3){let E=x,I=x+1,v=x+2;s=pc(this,g,t,n,A,l,h,E,I,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let d=p,g=m;d<g;d+=3){let C=d,_=d+1,x=d+2;s=pc(this,o,t,n,A,l,h,C,_,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function kC(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Tn,a),c===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let A=e.ray.origin.distanceTo(dc);return A<e.near||A>e.far?null:{distance:A,point:dc.clone(),object:i}}function pc(i,t,e,n,s,r,o,a,c,A){i.getVertexAttribute("position",a,ac),i.getVertexAttribute("position",c,cc),i.getVertexAttribute("position",A,lc);let l=kC(i,t,e,n,ac,cc,lc,Qf);if(l){let h=new F;Jo.getBarycoord(Qf,ac,cc,lc,h),s&&(i.getVertexAttribute("uv",a,Ac),i.getVertexAttribute("uv",c,hc),i.getVertexAttribute("uv",A,uc),l.uv=new St().addScaledVector(Ac,h.x).addScaledVector(hc,h.y).addScaledVector(uc,h.z)),r&&(i.getVertexAttribute("uv1",a,Ac),i.getVertexAttribute("uv1",c,hc),i.getVertexAttribute("uv1",A,uc),l.uv1=new St().addScaledVector(Ac,h.x).addScaledVector(hc,h.y).addScaledVector(uc,h.z)),o&&(i.getVertexAttribute("normal",a,Tf),i.getVertexAttribute("normal",c,Rf),i.getVertexAttribute("normal",A,Df),l.normal=new F().addScaledVector(Tf,h.x).addScaledVector(Rf,h.y).addScaledVector(Df,h.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:A,normal:new F,materialIndex:0};Jo.getNormal(ac,cc,lc,u.normal),l.face=u,l.barycoord=h}return l}var Re=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,A=we,l=we,h,u){super(null,o,a,c,A,l,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ne,Ff=new ne,gc=[],Lf=new di,zC=new ne,Oo=new Yt,Go=new ni,Pi=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zC)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),Lf.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),Go.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Ff.multiplyMatrices(n,vr),Oo.matrixWorld=Ff,Oo.raycast(t,gc);for(let o=0,a=gc.length;o<a;o++){let c=gc[o];c.instanceId=r,c.object=this,e.push(c)}gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Re(new Float32Array(s*this.count),s,this.count,He,qe));let r=this.morphTexture.source.data.data,o=0;for(let A=0;A<n.length;A++)o+=n[A];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new ni,HC=new St(.5,.5),mc=new F,pi=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],A=r[3],l=r[4],h=r[5],u=r[6],f=r[7],p=r[8],m=r[9],d=r[10],g=r[11],C=r[12],_=r[13],x=r[14],y=r[15];if(s[0].setComponents(A-o,f-l,g-p,y-C).normalize(),s[1].setComponents(A+o,f+l,g+p,y+C).normalize(),s[2].setComponents(A+a,f+h,g+m,y+_).normalize(),s[3].setComponents(A-a,f-h,g-m,y-_).normalize(),n)s[4].setComponents(c,u,d,x).normalize(),s[5].setComponents(A-c,f-u,g-d,y-x).normalize();else if(s[4].setComponents(A-c,f-u,g-d,y-x).normalize(),e===On)s[5].setComponents(A+c,f+u,g+d,y+x).normalize();else if(e===Qr)s[5].setComponents(c,u,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=HC.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new ne,Uc=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pi),n[s].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uf=new ne,eh=new kr,Ic=new ni,Cc=new F,Xo=class extends hn{constructor(t=new Dt,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;Uf.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Uf);let a=r/s.getMaxScaleOnAxis(),c=a*a,A=n.index,h=n.attributes.position;if(A!==null){let u=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let p=u,m=f;p<m;p++){let d=A.getX(p);Cc.fromBufferAttribute(h,d),Pf(Cc,d,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,m=f;p<m;p++)Cc.fromBufferAttribute(h,p),Pf(Cc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(i,t,e,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<e){let c=new F;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let A=s.ray.origin.distanceTo(c);if(A<s.near||A>s.far)return;r.push({distance:A,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=we,this.minFilter=we,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this}},ls=class extends Ye{constructor(t=[],e,n,s,r,o,a,c,A,l,h,u){super(null,o,a,c,A,l,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},jo=class extends ls{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ei,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Hr=class extends ls{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},$o=class extends Ye{constructor(t=[],e=Ii,n,s,r,o,a,c,A,l){super(t,e,n,s,r,o,a,c,A,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},un=class extends Ye{constructor(t,e,n,s,r,o,a,c,A){super(t,e,n,s,r,o,a,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Ye{constructor(t,e,n=ri,s,r,o,a=we,c=we,A,l=ui,h=1){if(l!==ui&&l!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,l,n,A),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Oi{constructor(t,e=ri,n=Ii,s,r,o=we,a=we,c,A=ui){let l={width:t,height:t,depth:1},h=[l,l,l,l,l,l];super(t,t,e,n,s,r,o,a,c,A),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Dt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],A=[],l=[],h=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2));function p(m,d,g,C,_,x,y,E,I,v,M){let B=x/I,b=y/v,T=x/2,w=y/2,Q=E/2,N=I+1,U=v+1,L=0,k=0,G=new F;for(let H=0;H<U;H++){let q=H*b-w;for(let Z=0;Z<N;Z++){let it=Z*B-T;G[m]=it*C,G[d]=q*_,G[g]=Q,A.push(G.x,G.y,G.z),G[m]=0,G[d]=0,G[g]=E>0?1:-1,l.push(G.x,G.y,G.z),h.push(Z/I),h.push(1-H/v),L+=1}}for(let H=0;H<v;H++)for(let q=0;q<I;q++){let Z=u+q+N*H,it=u+q+N*(H+1),K=u+(q+1)+N*(H+1),P=u+(q+1)+N*H;c.push(Z,it,P),c.push(it,K,P),k+=6}a.addGroup(f,k,M),f+=k,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var na=class i extends Dt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],A=new F,l=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=n+h/e*s;A.x=t*Math.cos(f),A.y=t*Math.sin(f),o.push(A.x,A.y,A.z),a.push(0,0,1),l.x=(o[u]/t+1)/2,l.y=(o[u+1]/t+1)/2,c.push(l.x,l.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends Dt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let A=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],u=[],f=[],p=0,m=[],d=n/2,g=0;C(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function C(){let x=new F,y=new F,E=0,I=(e-t)/n;for(let v=0;v<=r;v++){let M=[],B=v/r,b=B*(e-t)+t;for(let T=0;T<=s;T++){let w=T/s,Q=w*c+a,N=Math.sin(Q),U=Math.cos(Q);y.x=b*N,y.y=-B*n+d,y.z=b*U,h.push(y.x,y.y,y.z),x.set(N,I,U).normalize(),u.push(x.x,x.y,x.z),f.push(w,1-B),M.push(p++)}m.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let B=m[M][v],b=m[M+1][v],T=m[M+1][v+1],w=m[M][v+1];(t>0||M!==0)&&(l.push(B,b,w),E+=3),(e>0||M!==r-1)&&(l.push(b,T,w),E+=3)}A.addGroup(g,E,0),g+=E}function _(x){let y=p,E=new St,I=new F,v=0,M=x===!0?t:e,B=x===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,d*B,0),u.push(0,B,0),f.push(.5,.5),p++;let b=p;for(let T=0;T<=s;T++){let Q=T/s*c+a,N=Math.cos(Q),U=Math.sin(Q);I.x=M*U,I.y=d*B,I.z=M*N,h.push(I.x,I.y,I.z),u.push(0,B,0),E.x=N*.5+.5,E.y=U*.5*B+.5,f.push(E.x,E.y),p++}for(let T=0;T<s;T++){let w=y+T,Q=b+T;x===!0?l.push(Q,Q+1,w):l.push(Q+1,Q,w),v+=3}A.addGroup(g,v,x===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,A;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),A=n[s]-o,A<0)a=s+1;else if(A>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],u=n[s+1]-l,f=(o-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new ne;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let A=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=A&&(A=l,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),u<=A&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ia=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),A=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=A-this.aY;c=u*l-f*h+this.aX,A=u*h+f*l+this.aY}return n.set(c,A)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends ia{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,A){s(o,a,A*(a-r),A*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,A,l,h){let u=(o-r)/A-(a-r)/(A+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+h)+(c-a)/h;u*=l,f*=l,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Of=new F,Gf=new F,WA=new Dh,qA=new Dh,JA=new Dh,Hn=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let A,l;this.closed||a>0?A=s[(a-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),A=Gf);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Of.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Of),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(A.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f),d=Math.pow(u.distanceToSquared(l),f);m<1e-4&&(m=1),p<1e-4&&(p=m),d<1e-4&&(d=m),WA.initNonuniformCatmullRom(A.x,h.x,u.x,l.x,p,m,d),qA.initNonuniformCatmullRom(A.y,h.y,u.y,l.y,p,m,d),JA.initNonuniformCatmullRom(A.z,h.z,u.z,l.z,p,m,d)}else this.curveType==="catmullrom"&&(WA.initCatmullRom(A.x,h.x,u.x,l.x,this.tension),qA.initCatmullRom(A.y,h.y,u.y,l.y,this.tension),JA.initCatmullRom(A.z,h.z,u.z,l.z,this.tension));return n.set(WA.calc(c),qA.calc(c),JA.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function VC(i,t){let e=1-i;return e*e*t}function KC(i,t){return 2*(1-i)*i*t}function YC(i,t){return i*i*t}function Ho(i,t,e,n){return VC(i,t)+KC(i,e)+YC(i,n)}function WC(i,t){let e=1-i;return e*e*e*t}function qC(i,t){let e=1-i;return 3*e*e*i*t}function JC(i,t){return 3*(1-i)*i*i*t}function XC(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return WC(i,t)+qC(i,e)+JC(i,n)+XC(i,s)}var Oc=class extends zn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends zn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends zn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y),Ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],A=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(kf(a,c.x,A.x,l.x,h.x),kf(a,c.y,A.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},ZC=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Hn,CubicBezierCurve:Oc,CubicBezierCurve3:Gc,EllipseCurve:ia,LineCurve:kc,LineCurve3:zc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:sa,SplineCurve:Vc});var Gs=class i extends Dt{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],A=[],l=1/e,h=new F,u=new St,f=new F,p=new F,m=new F,d=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:d=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,f.x=g*1,f.y=-d,f.z=g*0,m.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:d=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,f.x=g*1,f.y=-d,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),c.push(f.x,f.y,f.z),m.copy(p)}for(let C=0;C<=e;C++){let _=n+C*l*s,x=Math.sin(_),y=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*x,h.y=t[E].y,h.z=t[E].x*y,o.push(h.x,h.y,h.z),u.x=C/e,u.y=E/(t.length-1),a.push(u.x,u.y);let I=c[3*E+0]*x,v=c[3*E+1],M=c[3*E+0]*y;A.push(I,v,M)}}for(let C=0;C<e;C++)for(let _=0;_<t.length-1;_++){let x=_+C*t.length,y=x,E=x+t.length,I=x+t.length+1,v=x+1;r.push(y,E,v),r.push(I,v,E)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(A,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends Dt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),A=a+1,l=c+1,h=t/a,u=e/c,f=[],p=[],m=[],d=[];for(let g=0;g<l;g++){let C=g*u-o;for(let _=0;_<A;_++){let x=_*h-r;p.push(x,-C,0),m.push(0,0,1),d.push(_/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<a;C++){let _=C+A*g,x=C+A*(g+1),y=C+1+A*(g+1),E=C+1+A*g;f.push(_,x,E),f.push(x,y,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gi=class i extends Dt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],A=[],l=[],h=t,u=(e-t)/s,f=new F,p=new St;for(let m=0;m<=s;m++){for(let d=0;d<=n;d++){let g=r+d/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),A.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,l.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){let d=m*(n+1);for(let g=0;g<n;g++){let C=g+d,_=C,x=C+n+1,y=C+n+2,E=C+1;a.push(_,x,E),a.push(x,y,E)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cn=class i extends Dt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),A=0,l=[],h=new F,u=new F,f=[],p=[],m=[],d=[];for(let g=0;g<=n;g++){let C=[],_=g/n,x=o+_*a,y=t*Math.cos(x),E=Math.sqrt(t*t-y*y),I=0;g===0&&o===0?I=.5/e:g===n&&c===Math.PI&&(I=-.5/e);for(let v=0;v<=e;v++){let M=v/e,B=s+M*r;h.x=-E*Math.cos(B),h.y=y,h.z=E*Math.sin(B),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),d.push(M+I,1-_),C.push(A++)}l.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let _=l[g][C+1],x=l[g][C],y=l[g+1][C],E=l[g+1][C+1];(g!==0||o>0)&&f.push(_,x,E),(g!==n-1||c<Math.PI)&&f.push(x,y,E)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(m,3)),this.setAttribute("uv",new gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var As=class i extends Dt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],A=[],l=[],h=[],u=new F,f=new F,p=new F;for(let m=0;m<=n;m++){let d=o+m/n*a;for(let g=0;g<=s;g++){let C=g/s*r;f.x=(t+e*Math.cos(d))*Math.cos(C),f.y=(t+e*Math.cos(d))*Math.sin(C),f.z=e*Math.sin(d),A.push(f.x,f.y,f.z),u.x=t*Math.cos(C),u.y=t*Math.sin(C),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),h.push(g/s),h.push(m/n)}}for(let m=1;m<=n;m++)for(let d=1;d<=s;d++){let g=(s+1)*m+d-1,C=(s+1)*(m-1)+d-1,_=(s+1)*(m-1)+d,x=(s+1)*m+d;c.push(g,C,x),c.push(C,_,x)}this.setIndex(c),this.setAttribute("position",new gt(A,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var si=class i extends Dt{constructor(t=new sa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,A=new St,l=new F,h=[],u=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function m(){for(let _=0;_<e;_++)d(_);d(r===!1?e:0),C(),g()}function d(_){l=t.getPointAt(_/e,l);let x=o.normals[_],y=o.binormals[_];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,v=Math.sin(I),M=-Math.cos(I);c.x=M*x.x+v*y.x,c.y=M*x.y+v*y.y,c.z=M*x.z+v*y.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let y=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),I=(s+1)*_+x,v=(s+1)*(_-1)+x;p.push(y,E,v),p.push(E,I,v)}}function C(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)A.x=_/e,A.y=x/s,f.push(A.x,A.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ZC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jC(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Qd={clone:nr,merge:xn},$C=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$C,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=jC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vr=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ks=class extends Vr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ve=class extends ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _t(16777215),this.specular=new _t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Me=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kr=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jA,endingEnd:jA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $A:r=t,a=2*e-n;break;case th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $A:o=t,c=2*n-e;break;case th:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let A=(n-e)*.5,l=this.valueSize;this._weightPrev=A/(e-a),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),m=p*p,d=m*p,g=-u*d+2*u*m-u*p,C=(1+u)*d+(-1.5-2*u)*m+(-.5+u)*p+1,_=(-1-f)*d+(1.5+f)*m+.5*p,x=f*d-f*m;for(let y=0;y!==a;++y)r[y]=g*o[l+y]+C*o[A+y]+_*o[c+y]+x*o[h+y];return r}},qc=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=(n-e)/(s-e),h=1-l;for(let u=0;u!==a;++u)r[u]=o[A+u]*h+o[c+u]*l;return r}},Jc=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,A=c-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(n-e)/(s-e),m=1-p;for(let d=0;d!==a;++d)r[d]=o[A+d]*m+o[c+d]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let m=o[A+p],d=o[c+p],g=f*u+p*2,C=h[g],_=h[g+1],x=t*u+p*2,y=l[x],E=l[x+1],I=nx(n,e,C,y,s);r[p]=Fd(I,m,_,E,d)}return r}};function Fd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ex(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Fd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ex(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xc(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break;case ZA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return ZA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xc(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xc(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&cC(s))for(let a=0,c=s.length;a!==c;++a){let A=s[a];if(isNaN(A)){Xt("KeyframeTrack: Value is not a valid number.",this,a,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,A=t[a],l=t[a+1];if(A!==l&&(a!==1||A!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,A=0;A!==n;++A)e[c+A]=e[a+A];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Fc;var us=class extends Nn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ko;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="color";var jc=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="number";var $c=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),A=t*a;for(let l=A+a;A!==l;A+=4)ye.slerpFlat(r,0,o,A-a,o,A,c);return r}},ra=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Nn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ko;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var Tr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Kf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Kf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return A.push(l,h),this},this.removeHandler=function(l){let h=A.indexOf(l);return h!==-1&&A.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=A.length;h<u;h+=2){let f=A[h],p=A[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new el,Gi=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},nh=class extends Error{constructor(t,e){super(t),this.response=e}},zs=class extends Gi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Tr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Li[t]!==void 0){Li[t].push({onLoad:e,onProgress:n,onError:s});return}Li[t]=[],Li[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(A=>{if(A.status===200||A.status===0){if(A.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||A.body===void 0||A.body.getReader===void 0)return A;let l=Li[t],h=A.body.getReader(),u=A.headers.get("X-File-Size")||A.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,m=0,d=new ReadableStream({start(g){C();function C(){h.read().then(({done:_,value:x})=>{if(_)g.close();else{m+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let E=0,I=l.length;E<I;E++){let v=l[E];v.onProgress&&v.onProgress(y)}g.enqueue(x),C()}},_=>{g.error(_)})}}});return new Response(d)}else throw new nh(`fetch for "${A.url}" responded with ${A.status}: ${A.statusText}`,A)}).then(A=>{switch(c){case"arraybuffer":return A.arrayBuffer();case"blob":return A.blob();case"document":return A.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return A.json();default:if(a==="")return A.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return A.arrayBuffer().then(p=>f.decode(p))}}}).then(A=>{Tr.add(`file:${t}`,A);let l=Li[t];delete Li[t];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onLoad&&f.onLoad(A)}}).catch(A=>{let l=Li[t];if(l===void 0)throw this.manager.itemError(t),A;delete Li[t];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onError&&f.onError(A)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,nl=class extends Gi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Tr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Mr.get(o);h===void 0&&(h=[],Mr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Fr("img");function c(){l(),e&&e(this);let h=Mr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(t)}function A(h){l(),s&&s(h),Tr.remove(`image:${t}`);let u=Mr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(h)}Mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",A,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",A,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Tr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Hs=class extends Gi{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},oa=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},XA=new ne,Yf=new F,Wf=new F,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){XA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(XA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,A=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+A,0,0,.5,.5,0,0,0,1),e.multiply(XA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new F,Ec=new ye,hi=new F,ki=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,Ec,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_c,Ec,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,Ec,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new F,qf=new St,Jf=new St,yn=class extends ki{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Jf),e.subVectors(Jf,qf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,A=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/A,s*=o.width/c,n*=o.height/A}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ca=class extends ki{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let A=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=A*this.view.offsetX,o=r+A*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends il{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ks=class extends Os{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Sr=-90,wr=1,Yr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Sr,wr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Sr,wr,t,e);r.layers=this.layers,this.add(r);let o=new yn(Sr,wr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Sr,wr,t,e);a.layers=this.layers,this.add(a);let c=new yn(Sr,wr,t,e);c.layers=this.layers,this.add(c);let A=new yn(Sr,wr,t,e);A.layers=this.layers,this.add(A)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let A of e)this.remove(A);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let A of e)this.add(A),A.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,A,l]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(h,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",ix=new RegExp("["+Fh+"]","g"),Lh="[^"+Fh+"]",sx="[^"+Fh.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Lh),ox=/(WCOD+)?/.source.replace("WCOD",sx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),lx=new RegExp("^"+rx+ox+ax+cx+"$"),Ax=["material","materials","bones","map"],yc=["__proto__","constructor","prototype"],sh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yc.includes(n)||yc.includes(e.objectIndex)||yc.includes(s)||yc.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===A){A=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let o=t[s];if(o===void 0){let A=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+A+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=sh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jB=new Float32Array(1);var Xf=new ne,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(Zf),n}};function Zf(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}var oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},jf=new St,ha=class{constructor(t=new St(1/0,1/0),e=new St(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};function Nh(i,t,e,n){let s=hx(n);switch(e){case Eh:return i*t;case He:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case an:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Xs:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case ps:case Hi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Vi:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case Zs:return Math.max(i,16)*Math.max(t,8)/4;case $r:case gs:return Math.max(i,8)*Math.max(t,8)/2;case to:case js:case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case tr:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ki:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ms:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Is:case Bl:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ro:case oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(i){switch(i){case Zt:case xh:return{byteLength:1,components:1};case zi:case _h:case tn:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case ri:case ol:case qe:return{byteLength:4,components:1};case Zr:case jr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ip(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gx(i){let t=new WeakMap;function e(c,A){let l=c.array,h=c.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(A,f),i.bufferData(A,l,h),c.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,A,l){let h=A.array,u=A.updateRanges;if(i.bindBuffer(l,c),u.length===0)i.bufferSubData(l,0,h);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let m=u[f],d=u[p];d.start<=m.start+m.count+1?m.count=Math.max(m.count,d.start+d.count-m.start):(++f,u[f]=d)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let d=u[p];i.bufferSubData(l,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(c,A){return c.start-A.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let A=t.get(c);A&&(i.deleteBuffer(A.buffer),t.delete(c))}function a(c,A){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,A));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,A),l.version=c.version}}return{get:r,remove:o,update:a}}var mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ANISOTROPY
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,d1=`uniform sampler2D dfgLUT;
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
}`,p1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,O_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,H_=`#define TOON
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
}`,V_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:mx,alphahash_pars_fragment:Ix,alphamap_fragment:Cx,alphamap_pars_fragment:xx,alphatest_fragment:_x,alphatest_pars_fragment:Ex,aomap_fragment:yx,aomap_pars_fragment:vx,batching_pars_vertex:Bx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:bx,iridescence_fragment:Tx,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Lx,color_fragment:Nx,color_pars_fragment:Ux,color_pars_vertex:Px,color_vertex:Ox,common:Gx,defaultnormal_vertex:kx,displacementmap_pars_vertex:zx,displacementmap_vertex:Hx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Kx,colorspace_fragment:Yx,colorspace_pars_fragment:Wx,envmap_fragment:qx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:Xx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:c1,envmap_vertex:jx,fog_vertex:$x,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:l1,lights_toon_pars_fragment:A1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:p1,lights_fragment_maps:g1,lights_fragment_end:m1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:E1,map_fragment:y1,map_pars_fragment:v1,map_particle_fragment:B1,map_particle_pars_fragment:M1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:w1,morphinstance_vertex:b1,morphcolor_vertex:T1,morphnormal_vertex:R1,morphtarget_pars_vertex:D1,morphtarget_vertex:Q1,normal_fragment_begin:F1,normal_fragment_maps:L1,normal_pars_fragment:N1,normal_pars_vertex:U1,normal_vertex:P1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:H1,opaque_fragment:V1,packing:K1,premultiplied_alpha_fragment:Y1,project_vertex:W1,dithering_fragment:q1,dithering_pars_fragment:J1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:$1,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:c_,tonemapping_pars_fragment:l_,transmission_fragment:A_,transmission_pars_fragment:h_,uv_pars_fragment:u_,uv_pars_vertex:f_,uv_vertex:d_,worldpos_vertex:p_,background_vert:g_,background_frag:m_,backgroundCube_vert:I_,backgroundCube_frag:C_,cube_vert:x_,cube_frag:__,depth_vert:E_,depth_frag:y_,distance_vert:v_,distance_frag:B_,equirect_vert:M_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:b_,meshbasic_vert:T_,meshbasic_frag:R_,meshlambert_vert:D_,meshlambert_frag:Q_,meshmatcap_vert:F_,meshmatcap_frag:L_,meshnormal_vert:N_,meshnormal_frag:U_,meshphong_vert:P_,meshphong_frag:O_,meshphysical_vert:G_,meshphysical_frag:k_,meshtoon_vert:z_,meshtoon_frag:H_,points_vert:V_,points_frag:K_,shadow_vert:Y_,shadow_frag:W_,sprite_vert:q_,sprite_frag:J_},Ea=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ws});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Fe&&(e.minFilter=ce),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Yt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,t,e){return new Ea(i,{minFilter:Fe,generateMipmaps:t,type:tn,colorSpace:Us,depthBuffer:e})}function Ao(i,t,e){return new De({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:$e,blending:Ws,depthTest:!1,depthWrite:!1})}function Nd(i){return Ao(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(i){return Ao(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X_=256,Pd=256,Z_=512,Oh=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ca(6/r),16),X_),a=Math.min(2*o,Pd),c=2/a,A=2/o,l=Math.max(Math.sqrt(Math.max(r*r-A*A/3-c*c/6,0)),.25*A);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tl(o,!1,!1),n.texture.minFilter=ce);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(l*l),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(s),Pd),Z_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j_(){return Ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},_i={basic:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:xn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:xn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:xn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new _t(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:xn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:xn([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:xn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:xn([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:xn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:xn([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:xn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:xn([bt.lights,bt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};_i.physical={uniforms:xn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Sl={r:0,b:0,g:0},$_=new ne,sp=new te;sp.set(-1,0,0,0,1,0,0,0,1);function tE(i,t,e,n,s,r){let o=new _t(0),a=s===!0?0:1,c,A,l=null,h=0,u=null,f=new WeakMap,p=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let I=E.mapping;(I===Ii||I===ds||I===ga||I===ma)&&y.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(y):E=t.get(E)}return E}function d(y){let E=y.background,I=f.get(y);I===void 0&&(I={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){I.texture.removeEventListener("dispose",I.onTextureDispose),I.texture=null,I.renderTarget.dispose(),I.renderTarget=null}},f.set(y,I));let v=y.backgroundBlurriness;if(I.texture!==E||I.version!==E.pmremVersion||I.blurriness!==v){let M=E.image;if(!(M&&(E.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new Oh(i)),I.renderTarget=p.fromTexture(E,v,I.renderTarget),I.texture!==E&&(I.texture!==null&&I.texture.removeEventListener("dispose",I.onTextureDispose),E.addEventListener("dispose",I.onTextureDispose),I.texture=E),I.version=E.pmremVersion,I.blurriness=v}return I.renderTarget.texture}function g(y){let E=!1,I=m(y);I===null?_(o,a):I&&I.isColor&&(_(I,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(y,E){let I=m(E);I&&I.isCubeTexture?(A===void 0&&(A=new Yt(new vn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:nr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(v,M,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(A)),A.material.uniforms.envMap.value=I,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(E.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(sp),A.material.toneMapped=de.getTransfer(I.colorSpace)!==Ee,(l!==I||h!==I.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,l=I,h=I.version,u=i.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Yt(new fn(2,2),new De({name:"BackgroundMaterial",uniforms:nr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=de.getTransfer(I.colorSpace)!==Ee,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(l!==I||h!==I.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=I,h=I.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function _(y,E){y.getRGB(Sl,Qh(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,E,r)}function x(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,_(o,a)},render:g,addToRenderList:C,dispose:x}}function eE(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,T,w,Q,N){let U=!1,L=h(b,Q,w,T);r!==L&&(r=L,A(r.object)),U=f(b,Q,w,N),U&&p(b,Q,w,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(b,T,w,Q),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function A(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function h(b,T,w,Q){let N=Q.wireframe===!0,U=n[T.id];U===void 0&&(U={},n[T.id]=U);let L=b.isInstancedMesh===!0?b.id:0,k=U[L];k===void 0&&(k={},U[L]=k);let G=k[w.id];G===void 0&&(G={},k[w.id]=G);let H=G[N];return H===void 0&&(H=u(c()),G[N]=H),H}function u(b){let T=[],w=[],Q=[];for(let N=0;N<e;N++)T[N]=0,w[N]=0,Q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:w,attributeDivisors:Q,object:b,attributes:{},index:null}}function f(b,T,w,Q){let N=r.attributes,U=T.attributes,L=0,k=w.getAttributes();for(let G in k)if(k[G].location>=0){let q=N[G],Z=U[G];if(Z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;L++}return r.attributesNum!==L||r.index!==Q}function p(b,T,w,Q){let N={},U=T.attributes,L=0,k=w.getAttributes();for(let G in k)if(k[G].location>=0){let q=U[G];q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(q=b.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),N[G]=Z,L++}r.attributes=N,r.attributesNum=L,r.index=Q}function m(){let b=r.newAttributes;for(let T=0,w=b.length;T<w;T++)b[T]=0}function d(b){g(b,0)}function g(b,T){let w=r.newAttributes,Q=r.enabledAttributes,N=r.attributeDivisors;w[b]=1,Q[b]===0&&(i.enableVertexAttribArray(b),Q[b]=1),N[b]!==T&&(i.vertexAttribDivisor(b,T),N[b]=T)}function C(){let b=r.newAttributes,T=r.enabledAttributes;for(let w=0,Q=T.length;w<Q;w++)T[w]!==b[w]&&(i.disableVertexAttribArray(w),T[w]=0)}function _(b,T,w,Q,N,U,L){L===!0?i.vertexAttribIPointer(b,T,w,N,U):i.vertexAttribPointer(b,T,w,Q,N,U)}function x(b,T,w,Q){m();let N=Q.attributes,U=w.getAttributes(),L=T.defaultAttributeValues;for(let k in U){let G=U[k];if(G.location>=0){let H=N[k];if(H===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let q=H.normalized,Z=H.itemSize,it=t.get(H);if(it===void 0)continue;let K=it.buffer,P=it.type,z=it.bytesPerElement,tt=P===i.INT||P===i.UNSIGNED_INT||H.gpuType===ol;if(H.isInterleavedBufferAttribute){let X=H.data,et=X.isInterleavedBuffer===!0?X.stride:X.itemSize,mt=H.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt,X.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let lt=0;lt<G.locationSize;lt++)d(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let lt=0;lt<G.locationSize;lt++)_(G.location+lt,Z/G.locationSize,P,q,et*z,(mt+Z/G.locationSize*lt)*z,tt)}else{if(H.isInstancedBufferAttribute){for(let X=0;X<G.locationSize;X++)g(G.location+X,H.meshPerAttribute);b.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let X=0;X<G.locationSize;X++)d(G.location+X);i.bindBuffer(i.ARRAY_BUFFER,K);for(let X=0;X<G.locationSize;X++)_(G.location+X,Z/G.locationSize,P,q,Z*z,Z/G.locationSize*X*z,tt)}}else if(L!==void 0){let q=L[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}C()}function y(){M();for(let b in n){let T=n[b];for(let w in T){let Q=T[w];for(let N in Q){let U=Q[N];for(let L in U)l(U[L].object),delete U[L];delete Q[N]}}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let w in T){let Q=T[w];for(let N in Q){let U=Q[N];for(let L in U)l(U[L].object),delete U[L];delete Q[N]}}delete n[b.id]}function I(b){for(let T in n){let w=n[T];for(let Q in w){let N=w[Q];if(N[b.id]===void 0)continue;let U=N[b.id];for(let L in U)l(U[L].object),delete U[L];delete N[b.id]}}}function v(b){for(let T in n){let w=n[T],Q=b.isInstancedMesh===!0?b.id:0,N=w[Q];if(N!==void 0){for(let U in N){let L=N[U];for(let k in L)l(L[k].object),delete L[k];delete N[U]}delete w[Q],Object.keys(w).length===0&&delete n[T]}}}function M(){B(),o=!0,r!==s&&(r=s,A(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:B,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:d,disableUnusedAttributes:C}}function nE(i,t,e){let n;function s(c){n=c}function r(c,A){i.drawArrays(n,c,A),e.update(A,n,1)}function o(c,A,l){l!==0&&(i.drawArraysInstanced(n,c,A,l),e.update(A,n,l))}function a(c,A,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,A,0,l);let u=0;for(let f=0;f<l;f++)u+=A[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iE(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==en&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let v=I===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Zt&&I!==qe&&!v&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=e.precision!==void 0?e.precision:"highp",l=c(A);l!==A&&(Jt("WebGLRenderer:",A,"not supported, using",l,"instead."),A=l);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:A,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:C,maxVaryings:_,maxFragmentUniforms:x,maxSamples:y,samples:E}}function sE(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,m=h.clipIntersection,d=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!d)r?l(null):A();else{let C=r?0:n,_=C*4,x=g.clippingState||null;c.value=x,x=l(p,u,_,f);for(let y=0;y!==_;++y)x[y]=e[y];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function A(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(h,u,f,p){let m=h!==null?h.length:0,d=null;if(m!==0){if(d=c.value,p!==!0||d===null){let g=f+m*4,C=u.matrixWorldInverse;a.getNormalMatrix(C),(d===null||d.length<g)&&(d=new Float32Array(g));for(let _=0,x=f;_!==m;++_,x+=4)o.copy(h[_]).applyMatrix4(C,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,d}}var Od=256,rE=3,oE=20,rp=256,op=16,aE=3,cE=new F,lE=new _t,Rl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cE}=r,c=this._renderer;this._setSize(o);let A=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(lE));let d=new Yr(n,s,l);return d.position.copy(a),d.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=m,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(A,e)),this._applyPMREM(A),A}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Od,Ca(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===ds?this._setSize(t.image.length===0?Od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tl(t,!1,!1),n=Math.log2(t)-rE;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=AE(),this._integrationMaterial=hE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/op);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-aE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(rp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=uE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function AE(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function hE(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function uE(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oE}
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
	`)}function fE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ga||f===ma)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let m=new Ea(p.height);return m.fromEquirectangularTexture(i,u),t.set(u,m),u.addEventListener("dispose",A),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ga||f===ma,m=f===Ii||f===ds;if(p||m){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Rl(i)),d=p?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let C=u.image;return p&&C&&C.height>0||m&&C&&c(C)?(n===null&&(n=new Rl(i)),d=p?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",l),d.texture):null}}}return u}function a(u,f){return f===ga?u.mapping=Ii:f===ma&&(u.mapping=ds),u}function c(u){let f=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&f++;return f===p}function A(u){let f=u.target;f.removeEventListener("dispose",A);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function dE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function pE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function A(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function l(p){let m=p.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function h(p){let m=p.index,d=p.attributes.position,g=0;if(d===void 0)return;let C=m!==null?m.count:d.count-1,_=d.count>=65535?Gr:cs,x=new _(Math.ceil(C/3)*6,1),y=x.array;if(m!==null){let I=m.array;g=m.version;for(let v=0,M=0;v<C;v+=3){let B=I[v+0],b=I[v+1],T=I[v+2];y[M++]=B,y[M++]=b,y[M++]=b,y[M++]=T,y[M++]=T,y[M++]=B}}else{g=d.version;for(let I=0,v=0;I<C;I+=3){let M=I+0,B=I+1,b=I+2;y[v++]=M,y[v++]=B,y[v++]=B,y[v++]=b,y[v++]=b,y[v++]=M}}x.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,x)}function u(p){let m=r.get(p);if(m){let d=p.index;d!==null&&m.version<d.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&c(m)}}return{get:A,update:l,getWireframeAttribute:u,dispose:f}}function gE(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function A(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=A,this.renderMultiDraw=l}function mE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function IE(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let A=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*y*4*h),I=new Wo(E,x,y,h);I.type=qe,I.needsUpdate=!0;let v=_*4;for(let B=0;B<h;B++){let b=d[B],T=g[B],w=C[B],Q=x*y*4*B;for(let N=0;N<b.count;N++){let U=N*v;f===!0&&(s.fromBufferAttribute(b,N),E[Q+U+0]=s.x,E[Q+U+1]=s.y,E[Q+U+2]=s.z,E[Q+U+3]=0),p===!0&&(s.fromBufferAttribute(T,N),E[Q+U+4]=s.x,E[Q+U+5]=s.y,E[Q+U+6]=s.z,E[Q+U+7]=0),m===!0&&(s.fromBufferAttribute(w,N),E[Q+U+8]=s.x,E[Q+U+9]=s.y,E[Q+U+10]=s.z,E[Q+U+11]=w.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new St(x,y)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<A.length;m++)f+=A[m];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",A)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function CE(i,t,e,n,s){let r=new WeakMap;function o(A){let l=s.render.frame,h=A.geometry,u=t.get(A,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),A.isInstancedMesh&&(A.hasEventListener("dispose",c)===!1&&A.addEventListener("dispose",c),r.get(A)!==l&&(e.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,i.ARRAY_BUFFER),r.set(A,l))),A.isSkinnedMesh){let f=A.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function c(A){let l=A.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}var xE={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function _E(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,A=null,l=new Dt;l.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Yt(l,h),f=new ca(-1,1,1,-1,0,1),p=null,m=null,d=!1,g,C=null,_=[],x=!1,y=performance.now();this.setSize=function(E,I){o.setSize(E,I),a!==null&&a.setSize(E,I),c!==null&&c.setSize(E,I);for(let v=0;v<_.length;v++){let M=_[v];M.setSize&&M.setSize(E,I)}},this.setEffects=function(E){_=E,x=_.length>0&&_[0].isRenderPass===!0;let I=o.width,v=o.height;_.length>0&&a===null&&(a=new ln(I,v,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(I,v,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(B=>B.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&A===null&&(A=new Oi(I,v),r===!0&&(A.format=Ci,A.type=Js)),o.dispose(),o.depthTexture=M?A:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let B=0;B<_.length;B++){let b=_[B];b.setSize&&b.setSize(I,v),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(A)}},this.begin=function(E,I){if(d||E.toneMapping===mi&&_.length===0)return!1;if(C=I,I!==null){let v=I.width,M=I.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=g,d=!0;let I=performance.now(),v=(I-y)/1e3;y=I;let M=o,B=a;for(let b=0;b<_.length;b++){let T=_[b];T.enabled!==!1&&(T.render(E,B,M,v),T.needsSwap!==!1&&(M=B,B=B===a?c:a))}if(p!==E.outputColorSpace||m!==E.toneMapping){p=E.outputColorSpace,m=E.toneMapping,h.defines={},de.getTransfer(p)===Ee&&(h.defines.SRGB_TRANSFER="");let b=xE[m];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(C),E.render(u,f),C=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A!==null&&A.dispose(),l.dispose(),h.dispose()}}var ap=new Ye,cp=new Oi(1,1),lp=new ta(1),Ap=new Wo,hp=new Ur,up=new $o,Gd=[],kd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function EE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function vE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function BE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function ME(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),rn(e,n)}}function SE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),rn(e,n)}}function wE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),rn(e,n)}}function bE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function TE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function RE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function DE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function QE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function FE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function LE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function NE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function UE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(cp):r=ap,e.setTexture2D(t||r,s)}function PE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hp,s)}function OE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(lp):r=up,e.setTextureCube(t||r,s)}function GE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ap,s)}function kE(i){switch(i){case 5126:return EE;case 35664:return yE;case 35665:return vE;case 35666:return BE;case 35674:return ME;case 35675:return SE;case 35676:return wE;case 5124:case 35670:return bE;case 35667:case 35671:return TE;case 35668:case 35672:return RE;case 35669:case 35673:return DE;case 5125:return QE;case 36294:return FE;case 36295:return LE;case 36296:return NE;case 35678:case 36198:case 36298:case 36306:case 35682:return UE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return OE;case 36289:case 36303:case 36311:case 36292:return GE}}function zE(i,t){i.uniform1fv(this.addr,t)}function HE(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function VE(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function KE(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function YE(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function WE(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qE(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function JE(i,t){i.uniform1iv(this.addr,t)}function XE(i,t){i.uniform2iv(this.addr,t)}function ZE(i,t){i.uniform3iv(this.addr,t)}function jE(i,t){i.uniform4iv(this.addr,t)}function $E(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(cp):o=ap;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hp,r[o])}function ry(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(lp):o=up;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oy(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ap,r[o])}function ay(i){switch(i){case 5126:return zE;case 35664:return HE;case 35665:return VE;case 35666:return KE;case 35674:return YE;case 35675:return WE;case 35676:return qE;case 5124:case 35670:return JE;case 35667:case 35671:return XE;case 35668:case 35672:return ZE;case 35669:case 35673:return jE;case 5125:return $E;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kE(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Kd(i,t){i.seq.push(t),i.map[t.id]=t}function cy(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],c=r[2]==="]",A=r[3];if(c&&(a=a|0),A===void 0||A==="["&&o+2===s){Kd(e,A===void 0?new Gh(a,i,t):new kh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new zh(a),Kd(e,h)),e=h}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);cy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ly=37297,Ay=0;function hy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wd=new te;function uy(i){de._getMatrix(Wd,de.workingColorSpace,i);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hy(i.getShaderSource(t),a)}else return r}function fy(i,t){let e=uy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[hh]:"Linear",[uh]:"Reinhard",[fh]:"Cineon",[dh]:"ACESFilmic",[gh]:"AgX",[mh]:"Neutral",[ph]:"Custom"};function py(i,t){let e=dy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new F;function gy(){de.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function Jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(xy,_y)}function _y(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(Ey,yy)}function yy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vy={[Ys]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function By(i){return vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[ds]:"ENVMAP_MODE_REFRACTION"};function Sy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":My[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[pa]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function by(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ty(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=By(e),A=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Sy(e),h=by(e),u=my(e),f=Iy(r),p=s.createProgram(),m,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),d.length>0&&(d+=`
`)):(m=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),d=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?oe.tonemapping_pars_fragment:"",e.toneMapping!==mi?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=Hh(o),o=Jd(o,e),o=Xd(o,e),a=Hh(a),a=Jd(a,e),a=Xd(a,e),o=Zd(o),a=Zd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let C=g+m+o,_=g+d+a,x=Yd(s,s.VERTEX_SHADER,C),y=Yd(s,s.FRAGMENT_SHADER,_);s.attachShader(p,x),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(B){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(p)||"",T=s.getShaderInfoLog(x)||"",w=s.getShaderInfoLog(y)||"",Q=b.trim(),N=T.trim(),U=w.trim(),L=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,y);else{let G=qd(s,x,"vertex"),H=qd(s,y,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+G+`
`+H)}else Q!==""?Jt("WebGLProgram: Program Info Log:",Q):(N===""||U==="")&&(k=!1);k&&(B.diagnostics={runnable:L,programLog:Q,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:d}})}s.deleteShader(x),s.deleteShader(y),I=new lo(s,p),v=Cy(s,p)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,ly)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}var Ry=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Dy(i){return i===an||i===tr||i===er}function Qy(i,t,e,n,s,r){let o=new Pr,a=new Vh,c=new Set,A=[],l=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(I){return c.add(I),I===0?"uv":`uv${I}`}function p(I,v,M,B,b,T){let w=B.fog,Q=b.geometry,N=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,U=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,L=t.get(I.envMap||N,U),k=u[I.type],G=n.precision;I.precision!==null&&(G=n.getMaxPrecision(I.precision),G!==I.precision&&Jt("WebGLProgram.getParameters:",I.precision,"not supported, using",G,"instead."));let H=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,q=H!==void 0?H.length:0,Z=0;Q.morphAttributes.position!==void 0&&(Z=1),Q.morphAttributes.normal!==void 0&&(Z=2),Q.morphAttributes.color!==void 0&&(Z=3);let it,K,P,z;if(k){let vt=_i[k];it=vt.vertexShader,K=vt.fragmentShader}else{it=I.vertexShader,K=I.fragmentShader;let vt=a.getVertexShaderStage(I),se=a.getFragmentShaderStage(I);a.update(I,vt,se),P=vt.id,z=se.id}let tt=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),et=b.isInstancedMesh===!0,mt=b.isBatchedMesh===!0,lt=!!I.map,Ct=!!I.matcap,Ft=!!L,Lt=Ft&&L.isPMREMTexture===!0,yt=!!I.aoMap,kt=!!I.lightMap,ae=!!I.bumpMap&&I.wireframe===!1,Ae=!!I.normalMap,Ge=!!I.displacementMap,ge=!!I.emissiveMap,Se=!!I.metalnessMap,Ie=!!I.roughnessMap,Vt=I.anisotropy>0,V=I.clearcoat>0,xe=I.diffuseRoughness>0,Wt=I.dispersion>0,ee=I.retroreflectivity>0,At=I.iridescence>0,re=I.sheen>0,Nt=I.transmission>0,Qt=Vt&&!!I.anisotropyMap,D=V&&!!I.clearcoatMap,S=V&&!!I.clearcoatNormalMap,J=V&&!!I.clearcoatRoughnessMap,ot=xe&&!!I.diffuseRoughnessMap,at=At&&!!I.iridescenceMap,pt=At&&!!I.iridescenceThicknessMap,ct=re&&!!I.sheenColorMap,$=re&&!!I.sheenRoughnessMap,st=!!I.specularMap,ft=!!I.specularColorMap,Bt=!!I.specularIntensityMap,O=Nt&&!!I.transmissionMap,rt=Nt&&!!I.thicknessMap,ut=!!I.gradientMap,It=!!I.alphaMap,Et=I.alphaTest>0,Mt=!!I.alphaHash,Kt=!!I.extensions,dt=mi;I.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let $t=Lt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ot={shaderID:k,shaderType:I.type,shaderName:I.name,vertexShader:it,fragmentShader:K,defines:I.defines,customVertexShaderID:P,customFragmentShaderID:z,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:G,batching:mt,batchingColor:mt&&b._colorsTexture!==null,instancing:et,instancingColor:et&&b.instanceColor!==null,instancingMorph:et&&b.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!I.alphaToCoverage,map:lt,matcap:Ct,envMap:Ft,envMapMode:Ft&&L.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?$t.length-1:null,envMapSize:Lt?$t[0].width:null,aoMap:yt,lightMap:kt,bumpMap:ae,normalMap:Ae,displacementMap:Ge,emissiveMap:ge,normalMapObjectSpace:Ae&&I.normalMapType===_d,normalMapTangentSpace:Ae&&I.normalMapType===co,packedNormalMap:Ae&&I.normalMapType===co&&Dy(I.normalMap.format),metalnessMap:Se,roughnessMap:Ie,anisotropy:Vt,anisotropyMap:Qt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:xe,diffuseRoughnessMap:ot,dispersion:Wt,retroreflection:ee,iridescence:At,iridescenceMap:at,iridescenceThicknessMap:pt,sheen:re,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:st,specularColorMap:ft,specularIntensityMap:Bt,transmission:Nt,transmissionMap:O,thicknessMap:rt,gradientMap:ut,opaque:I.transparent===!1&&I.blending===qr&&I.alphaToCoverage===!1,alphaMap:It,alphaTest:Et,alphaHash:Mt,combine:I.combine,mapUv:lt&&f(I.map.channel),aoMapUv:yt&&f(I.aoMap.channel),lightMapUv:kt&&f(I.lightMap.channel),bumpMapUv:ae&&f(I.bumpMap.channel),normalMapUv:Ae&&f(I.normalMap.channel),displacementMapUv:Ge&&f(I.displacementMap.channel),emissiveMapUv:ge&&f(I.emissiveMap.channel),metalnessMapUv:Se&&f(I.metalnessMap.channel),roughnessMapUv:Ie&&f(I.roughnessMap.channel),anisotropyMapUv:Qt&&f(I.anisotropyMap.channel),clearcoatMapUv:D&&f(I.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(I.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(I.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(I.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(I.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(I.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(I.sheenRoughnessMap.channel),specularMapUv:st&&f(I.specularMap.channel),specularColorMapUv:ft&&f(I.specularColorMap.channel),specularIntensityMapUv:Bt&&f(I.specularIntensityMap.channel),transmissionMapUv:O&&f(I.transmissionMap.channel),thicknessMapUv:rt&&f(I.thicknessMap.channel),alphaMapUv:It&&f(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ae||Vt),vertexNormals:!!Q.attributes.normal,vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!Q.attributes.uv&&(lt||It),fog:!!w,useFog:I.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:I.wireframe===!1&&(I.flatShading===!0||Q.attributes.normal===void 0&&Ae===!1&&(I.isMeshLambertMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isMeshPhysicalMaterial)),sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:lt&&I.map.isVideoTexture===!0&&de.getTransfer(I.map.colorSpace)===Ee,decodeVideoTextureEmissive:ge&&I.emissiveMap.isVideoTexture===!0&&de.getTransfer(I.emissiveMap.colorSpace)===Ee,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===ie,flipSided:I.side===$e,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Kt&&I.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&I.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function m(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let M in I.defines)v.push(M),v.push(I.defines[M]);return I.isRawShaderMaterial===!1&&(d(v,I),g(v,I)),v.push(I.customProgramCacheKey),v.join()}function d(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapPMREM),I.push(v.envMapMaxLod),I.push(v.envMapSize),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.diffuseRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.numSunLights),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numSunLightShadows),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbeGrids),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function g(I,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),I.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),I.push(o.mask)}function C(I){let v=u[I.type],M;if(v){let B=_i[v];M=Qd.clone(B.uniforms)}else M=I.uniforms;return M}function _(I,v){let M=l.get(v);return M!==void 0?++M.usedTimes:(M=new Ty(i,v,I,s),A.push(M),l.set(v,M)),M}function x(I){if(--I.usedTimes===0){let v=A.indexOf(I);A[v]=A[A.length-1],A.pop(),l.delete(I.cacheKey),I.destroy()}}function y(I){a.remove(I)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:C,acquireProgram:_,releaseProgram:x,releaseShaderCache:y,programs:A,dispose:E}}function Fy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,m,d,g){let C=i[t];return C===void 0?(C={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:d,group:g},i[t]=C):(C.id=u.id,C.object=u,C.geometry=f,C.material=p,C.materialVariant=o(u),C.groupOrder=m,C.renderOrder=u.renderOrder,C.z=d,C.group=g),t++,C}function c(u,f,p,m,d,g,C){C.reversedDepth===!0&&(d=-d);let _=a(u,f,p,m,d,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function A(u,f,p,m,d,g){let C=a(u,f,p,m,d,g);p.transmission>0?n.unshift(C):p.transparent===!0?s.unshift(C):e.unshift(C)}function l(u,f){e.length>1&&e.sort(u||Ly),n.length>1&&n.sort(f||$d),s.length>1&&s.sort(f||$d)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:A,finish:h,sort:l}}function Ny(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tp,i.set(n,[o])):s>=r.length?(o=new tp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new _t};break;case"SpotLight":e={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Oy=0;function Gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ky(i){let t=new Uy,e=Py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ne,o=new ne;function a(A){let l=0,h=0,u=0,f=0,p=0,m=0,d=0,g=0,C=0,_=0,x=0,y=0,E=0,I=0,v=0,M=0;A.sort(Gy);for(let b=0,T=A.length;b<T;b++){let w=A[b],Q=w.color,N=w.intensity,U=w.distance,L=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===an?L=w.shadow.map.texture:L=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)l+=Q.r*N,h+=Q.g*N,u+=Q.b*N;else if(w.isSunLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,H=e.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=L;let q=G.getViewportCount();for(let Z=0;Z<q;Z++)n.sunShadowMatrix[m+Z]=G.getMatrix(Z),n.sunShadowCascade[m+Z]=G._cascadeData[Z];m+=q,p++}n.sun[f]=k,f++}else if(w.isDirectionalLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,H=e.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=k,d++}else if(w.isSpotLight){let k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(Q).multiplyScalar(N),k.distance=U,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[C]=k;let G=w.shadow;if(w.map&&(n.spotLightMap[v]=w.map,v++,G.updateMatrices(w),w.castShadow&&M++),n.spotLightMatrix[C]=G.matrix,w.castShadow){let H=e.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[C]=H,n.spotShadowMap[C]=L,I++}C++}else if(w.isRectAreaLight){let k=t.get(w);k.color.copy(Q).multiplyScalar(N),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[_]=k,_++}else if(w.isPointLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let G=w.shadow,H=e.get(w);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(N),k.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[x]=k,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=u;let B=n.hash;(B.sunLength!==f||B.directionalLength!==d||B.pointLength!==g||B.spotLength!==C||B.rectAreaLength!==_||B.hemiLength!==x||B.numSunShadows!==p||B.numDirectionalShadows!==y||B.numPointShadows!==E||B.numSpotShadows!==I||B.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=d,n.spot.length=C,n.rectArea.length=_,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,B.sunLength=f,B.directionalLength=d,B.pointLength=g,B.spotLength=C,B.rectAreaLength=_,B.hemiLength=x,B.numSunShadows=p,B.numDirectionalShadows=y,B.numPointShadows=E,B.numSpotShadows=I,B.numSpotMaps=v,n.version=Oy++)}function c(A,l){let h=0,u=0,f=0,p=0,m=0,d=0,g=l.matrixWorldInverse;for(let C=0,_=A.length;C<_;C++){let x=A[C];if(x.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),d++}}}return{setup:a,setupView:c,state:n}}function ep(i){let t=new ky(i),e=[],n=[],s=[];function r(h){l.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function A(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:A,pushLight:o,pushShadow:a}}function zy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ep(i),t.set(s,[a])):r>=o.length?(a=new ep(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`,Ky=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Yy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],np=new ne,xa=new F,Ph=new F;function Wy(i,t,e){let n=new pi,s=new St,r=new St,o=new Te,a=new Kr,c=new Yc,A={},l=e.maxTextureSize,h={[Tn]:$e,[$e]:Tn,[ie]:ie},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Hy,fragmentShader:Vy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Yt(p,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(E,I,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===ed&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let M=i.getRenderTarget(),B=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Ws),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let w=g!==this.type;w&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(N=>N.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,N=E.length;Q<N;Q++){let U=E[Q],L=U.shadow;if(L===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();s.multiply(k),r.copy(L.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/k.y),s.y=r.y*k.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||w===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Wr){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ln(s.x,s.y,{format:an,type:tn,minFilter:ce,magFilter:ce,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new Oi(s.x,s.y,qe),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=ui,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=we,L.map.depthTexture.magFilter=we}else U.isPointLight?(L.map=new Ea(s.x),L.map.depthTexture=new ta(s.x,ri)):(L.map=new ln(s.x,s.y),L.map.depthTexture=new Oi(s.x,s.y,ri)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=ui,this.type===Ys?(L.map.depthTexture.compareFunction=G?Bh:vh,L.map.depthTexture.minFilter=ce,L.map.depthTexture.magFilter=ce):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=we,L.map.depthTexture.magFilter=we);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let H=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,v);let q=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:v.layers;for(let Z=0;Z<H;Z++){let it=L.getCamera(Z);if(U.isPointLight){let K=L.camera,P=L.matrix,z=U.distance||K.far;z!==K.far&&(K.far=z,K.updateProjectionMatrix()),xa.setFromMatrixPosition(U.matrixWorld),K.position.copy(xa),Ph.copy(K.position),Ph.add(Ky[Z]),K.up.copy(Yy[Z]),K.lookAt(Ph),K.updateMatrixWorld(),P.makeTranslation(-xa.x,-xa.y,-xa.z),np.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L._frustum.setFromProjectionMatrix(np,K.coordinateSystem,K.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(L.map),i.clear());let K=L.getViewport(Z);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),T.viewport(o)}n=L.getFrustum(Z),x(I,v,it,U,q,this.type)}L.isPointLightShadow!==!0&&this.type===Wr&&C(L,v),L.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(M,B,b)};function C(E,I){let v=t.update(m);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(s.x,s.y,{format:an,type:tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,v,u,m,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,v,f,m,null)}function _(E,I,v,M){let B=null,b=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)B=b;else if(B=v.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let T=B.uuid,w=I.uuid,Q=A[T];Q===void 0&&(Q={},A[T]=Q);let N=Q[w];N===void 0&&(N=B.clone(),Q[w]=N,I.addEventListener("dispose",y)),B=N}if(B.visible=I.visible,B.wireframe=I.wireframe,M===Wr?B.side=I.shadowSide!==null?I.shadowSide:I.side:B.side=I.shadowSide!==null?I.shadowSide:h[I.side],B.alphaMap=I.alphaMap,B.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,B.map=I.map,B.clipShadows=I.clipShadows,B.clippingPlanes=I.clippingPlanes,B.clipIntersection=I.clipIntersection,B.displacementMap=I.displacementMap,B.displacementScale=I.displacementScale,B.displacementBias=I.displacementBias,B.wireframeLinewidth=I.wireframeLinewidth,B.linewidth=I.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let T=i.properties.get(B);T.light=v}return B}function x(E,I,v,M,B,b){if(E.visible===!1)return;if(E.layers.test(B)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Wr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let Q=t.update(E),N=E.material;if(Array.isArray(N)){let U=Q.groups;for(let L=0,k=U.length;L<k;L++){let G=U[L],H=N[G.materialIndex];if(H&&H.visible){let q=_(E,H,M,b);E.onBeforeShadow(i,E,I,v,Q,q,G),i.renderBufferDirect(v,null,Q,q,E,G),E.onAfterShadow(i,E,I,v,Q,q,G)}}}else if(N.visible){let U=_(E,N,M,b);E.onBeforeShadow(i,E,I,v,Q,U,null),i.renderBufferDirect(v,null,Q,U,E,null),E.onAfterShadow(i,E,I,v,Q,U,null)}}let w=E.children;for(let Q=0,N=w.length;Q<N;Q++)x(w[Q],I,v,M,B,b)}function y(E){E.target.removeEventListener("dispose",y);for(let v in A){let M=A[v],B=E.target.uuid;B in M&&(M[B].dispose(),delete M[B])}}}function qy(i,t){function e(){let O=!1,rt=new Te,ut=null,It=new Te(0,0,0,0);return{setMask:function(Et){ut!==Et&&!O&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){O=Et},setClear:function(Et,Mt,Kt,dt,$t){$t===!0&&(Et*=dt,Mt*=dt,Kt*=dt),rt.set(Et,Mt,Kt,dt),It.equals(rt)===!1&&(i.clearColor(Et,Mt,Kt,dt),It.copy(rt))},reset:function(){O=!1,ut=null,It.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,ut=null,It=null,Et=null;return{setReversed:function(Mt){if(rt!==Mt){let Kt=t.get("EXT_clip_control");Mt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),rt=Mt;let dt=Et;Et=null,this.setClear(dt)}},getReversed:function(){return rt},setTest:function(Mt){Mt?X(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Mt){ut!==Mt&&!O&&(i.depthMask(Mt),ut=Mt)},setFunc:function(Mt){if(rt&&(Mt=Rd[Mt]),It!==Mt){switch(Mt){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){Et!==Mt&&(Et=Mt,rt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){O=!1,ut=null,It=null,Et=null,rt=!1}}}function s(){let O=!1,rt=null,ut=null,It=null,Et=null,Mt=null,Kt=null,dt=null,$t=null;return{setTest:function(Ot){O||(Ot?X(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(Ot){rt!==Ot&&!O&&(i.stencilMask(Ot),rt=Ot)},setFunc:function(Ot,vt,se){(ut!==Ot||It!==vt||Et!==se)&&(i.stencilFunc(Ot,vt,se),ut=Ot,It=vt,Et=se)},setOp:function(Ot,vt,se){(Mt!==Ot||Kt!==vt||dt!==se)&&(i.stencilOp(Ot,vt,se),Mt=Ot,Kt=vt,dt=se)},setLocked:function(Ot){O=Ot},setClear:function(Ot){$t!==Ot&&(i.clearStencil(Ot),$t=Ot)},reset:function(){O=!1,rt=null,ut=null,It=null,Et=null,Mt=null,Kt=null,dt=null,$t=null}}}let r=new e,o=new n,a=new s,c={},A=new WeakMap,l={},h={},u={},f=new WeakMap,p=[],m=null,d=!1,g=null,C=null,_=null,x=null,y=null,E=null,I=null,v=new _t(0,0,0),M=0,B=!1,b=null,T=null,w=null,Q=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=k>=2);let H=null,q={},Z=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),K=new Te().fromArray(Z),P=new Te().fromArray(it);function z(O,rt,ut,It){let Et=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(O,Mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ut;Kt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(rt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Mt}let tt={};tt[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Rr),Ae(!1),Ge(ah),X(i.CULL_FACE),kt(Ws);function X(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function et(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}function mt(O,rt){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===rt&&u[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),u[i.DRAW_FRAMEBUFFER]=rt,u[i.READ_FRAMEBUFFER]=rt,!0):u[O]===rt?!1:(i.bindFramebuffer(O,rt),u[O]=rt,!0)}function lt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Ct(O,rt){let ut=p,It=!1;if(O){ut=f.get(rt),ut===void 0&&(ut=[],f.set(rt,ut));let Et=O.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Kt=Et.length;Mt<Kt;Mt++)ut[Mt]=i.COLOR_ATTACHMENT0+Mt;ut.length=Et.length,It=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,It=!0);It&&i.drawBuffers(ut)}function Ft(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let Lt={[qs]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};Lt[sd]=i.MIN,Lt[rl]=i.MAX;let yt={[rd]:i.ZERO,[ua]:i.ONE,[od]:i.SRC_COLOR,[fa]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(O,rt,ut,It,Et,Mt,Kt,dt,$t,Ot){if(O===Ws){d===!0&&(et(i.BLEND),d=!1);return}if(d===!1&&(X(i.BLEND),d=!0),O!==Jr){if(O!==g||Ot!==B){if((C!==qs||y!==qs)&&(i.blendEquation(i.FUNC_ADD),C=qs,y=qs),Ot)switch(O){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}_=null,x=null,E=null,I=null,v.set(0,0,0),M=0,g=O,B=Ot}return}Et=Et||rt,Mt=Mt||ut,Kt=Kt||It,(rt!==C||Et!==y)&&(i.blendEquationSeparate(Lt[rt],Lt[Et]),C=rt,y=Et),(ut!==_||It!==x||Mt!==E||Kt!==I)&&(i.blendFuncSeparate(yt[ut],yt[It],yt[Mt],yt[Kt]),_=ut,x=It,E=Mt,I=Kt),(dt.equals(v)===!1||$t!==M)&&(i.blendColor(dt.r,dt.g,dt.b,$t),v.copy(dt),M=$t),g=O,B=!1}function ae(O,rt){O.side===ie?et(i.CULL_FACE):X(i.CULL_FACE);let ut=O.side===$e;rt&&(ut=!ut),Ae(ut),O.blending===qr&&O.transparent===!1?kt(Ws):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;a.setTest(It),It&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Ge(O){O!==$f?(X(i.CULL_FACE),O!==T&&(O===ah?i.cullFace(i.BACK):O===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),T=O}function ge(O){O!==w&&(L&&i.lineWidth(O),w=O)}function Se(O,rt,ut){O?(X(i.POLYGON_OFFSET_FILL),(Q!==rt||N!==ut)&&(Q=rt,N=ut,o.getReversed()&&(rt=-rt,ut=-ut),i.polygonOffset(rt,ut))):et(i.POLYGON_OFFSET_FILL)}function Ie(O){O?X(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Vt(O){O===void 0&&(O=i.TEXTURE0+U-1),H!==O&&(i.activeTexture(O),H=O)}function V(O,rt,ut){ut===void 0&&(H===null?ut=i.TEXTURE0+U-1:ut=H);let It=q[ut];It===void 0&&(It={type:void 0,texture:void 0},q[ut]=It),(It.type!==O||It.texture!==rt)&&(H!==ut&&(i.activeTexture(ut),H=ut),i.bindTexture(O,rt||tt[O]),It.type=O,It.texture=rt)}function xe(){let O=q[H];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function At(){try{i.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function re(){try{i.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function J(){try{i.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function ot(){try{i.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function at(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function pt(O,rt){h[O]!==rt&&(i.pixelStorei(O,rt),h[O]=rt)}function ct(O){K.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function $(O){P.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),P.copy(O))}function st(O,rt){let ut=A.get(rt);ut===void 0&&(ut=new WeakMap,A.set(rt,ut));let It=ut.get(O);It===void 0&&(It=i.getUniformBlockIndex(rt,O.name),i.uniformBlockBinding(rt,It,It),ut.set(O,It))}function ft(O,rt,ut){let Et=A.get(rt).get(O);c[Et]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ut),c[Et]=ut)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},h={},H=null,q={},u={},c={},f=new WeakMap,p=[],m=null,d=!1,g=null,C=null,_=null,x=null,y=null,E=null,I=null,v=new _t(0,0,0),M=0,B=!1,b=null,T=null,w=null,Q=null,N=null,K.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:et,bindFramebuffer:mt,getBoundFramebuffer:lt,drawBuffers:Ct,useProgram:Ft,setBlending:kt,setMaterial:ae,setFlipSided:Ae,setCullFace:Ge,setLineWidth:ge,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:Vt,bindTexture:V,unbindTexture:xe,compressedTexImage2D:Wt,compressedTexImage3D:ee,texImage2D:J,texImage3D:ot,pixelStorei:pt,getParameter:at,updateUBOMapping:st,uniformBlockBinding:ft,texStorage2D:D,texStorage3D:S,texSubImage2D:At,texSubImage3D:re,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Qt,scissor:ct,viewport:$,reset:Bt}}function Jy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new St,l=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,m=new FinalizationRegistry(D=>p.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return d?new OffscreenCanvas(D,S):Fr("canvas")}function C(D,S,J){let ot=1,at=Qt(D);if((at.width>J||at.height>J)&&(ot=J/Math.max(at.width,at.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pt=Math.floor(ot*at.width),ct=Math.floor(ot*at.height);u===void 0&&(u=g(pt,ct));let $=S?g(pt,ct):u;return $.width=pt,$.height=ct,$.getContext("2d").drawImage(D,0,0,pt,ct),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+pt+"x"+ct+")."),$}else return"data"in D&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function _(D){return D.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,S,J,ot,at,pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct;ot&&(ct=t.get("EXT_texture_norm16"),ct||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(J===i.FLOAT&&($=i.R32F),J===i.HALF_FLOAT&&($=i.R16F),J===i.UNSIGNED_BYTE&&($=i.R8),J===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),J===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&($=i.R8UI),J===i.UNSIGNED_SHORT&&($=i.R16UI),J===i.UNSIGNED_INT&&($=i.R32UI),J===i.BYTE&&($=i.R8I),J===i.SHORT&&($=i.R16I),J===i.INT&&($=i.R32I)),S===i.RG&&(J===i.FLOAT&&($=i.RG32F),J===i.HALF_FLOAT&&($=i.RG16F),J===i.UNSIGNED_BYTE&&($=i.RG8),J===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),J===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&($=i.RG8UI),J===i.UNSIGNED_SHORT&&($=i.RG16UI),J===i.UNSIGNED_INT&&($=i.RG32UI),J===i.BYTE&&($=i.RG8I),J===i.SHORT&&($=i.RG16I),J===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&($=i.RGB8UI),J===i.UNSIGNED_SHORT&&($=i.RGB16UI),J===i.UNSIGNED_INT&&($=i.RGB32UI),J===i.BYTE&&($=i.RGB8I),J===i.SHORT&&($=i.RGB16I),J===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&($=i.RGBA8UI),J===i.UNSIGNED_SHORT&&($=i.RGBA16UI),J===i.UNSIGNED_INT&&($=i.RGBA32UI),J===i.BYTE&&($=i.RGBA8I),J===i.SHORT&&($=i.RGBA16I),J===i.INT&&($=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),J===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let st=pt?Dr:de.getTransfer(at);J===i.FLOAT&&($=i.RGBA32F),J===i.HALF_FLOAT&&($=i.RGBA16F),J===i.UNSIGNED_BYTE&&($=st===Ee?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),J===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function I(D,S){let J;return D?S===null||S===ri||S===Js?J=i.DEPTH24_STENCIL8:S===qe?J=i.DEPTH32F_STENCIL8:S===zi&&(J=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===Js?J=i.DEPTH_COMPONENT24:S===qe?J=i.DEPTH_COMPONENT32F:S===zi&&(J=i.DEPTH_COMPONENT16),J}function v(D,S){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==we&&D.minFilter!==ce?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function M(D){let S=new WeakRef(D);n.get(D).__ref=S,p.add(S),m.register(D,S,S)}function B(D){let S=n.get(D).__ref;S!==void 0&&(p.delete(S),m.unregister(S))}function b(D){w(D.target)}function T(D){Q(D.target)}function w(D){D.removeEventListener("dispose",b),B(D),U(D),D.isVideoTexture&&l.delete(D),D.isHTMLTexture&&h.delete(D)}function Q(D){D.removeEventListener("dispose",T),B(D),k(D)}function N(){for(let D of p){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?Q(S):w(S))}p.clear(),h.clear()}function U(D){let S=n.get(D);if(S.__webglInit===void 0)return;let J=D.source,ot=f.get(J);if(ot){let at=ot[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&L(D),Object.keys(ot).length===0&&f.delete(J)}n.remove(D)}function L(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let J=D.source,ot=f.get(J);delete ot[S.__cacheKey],o.memory.textures--}function k(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&w(J),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let pt=0;pt<S.__webglFramebuffer[at].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[at][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ot=D.textures;for(let at=0,pt=ot.length;at<pt;at++){let ct=n.get(ot[at]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(ot[at])}n.remove(D)}let G=0;function H(){G=0}function q(){return G}function Z(D){G=D}function it(){let D=G;return D>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function K(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function P(D,S){let J=n.get(D);if(D.isVideoTexture&&re(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let ot=D.image;if(ot===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(J,D,S);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function z(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){kt(J,D,S);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function tt(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){kt(J,D,S);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function X(D,S){let J=n.get(D);if(D.version>0&&J.__version!==D.version){ae(J,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let et={[Oe]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Qc]:i.MIRRORED_REPEAT},mt={[we]:i.NEAREST,[Xr]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[ce]:i.LINEAR,[Cd]:i.LINEAR_MIPMAP_NEAREST,[Fe]:i.LINEAR_MIPMAP_LINEAR},lt={[yd]:i.NEVER,[Mh]:i.ALWAYS,[vd]:i.LESS,[vh]:i.LEQUAL,[Bd]:i.EQUAL,[Bh]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function Ct(D,S){let J=S.magFilter,ot=S.minFilter;if(S.type===qe&&S.format!==ui&&S.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((J!==we||ot!==we&&ot!==Xr)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=we,ot=ot!==we&&ot!==ce&&S.mipmaps.length>0?Xr:we),i.texParameteri(D,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,et[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,mt[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,mt[ot]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===we||S.minFilter!==Ch&&S.minFilter!==Fe||S.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(D,S){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",b),M(S));let ot=S.source,at=f.get(ot);at===void 0&&(at={},f.set(ot,at));let pt=K(S);if(pt!==D.__cacheKey){at[pt]===void 0&&(at[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),at[pt].usedTimes++;let ct=at[D.__cacheKey];ct!==void 0&&(at[D.__cacheKey].usedTimes--,ct.usedTimes===0&&L(S)),D.__cacheKey=pt,D.__webglTexture=at[pt].texture}return J}function Lt(D,S,J){return Math.floor(Math.floor(D/J)/S)}function yt(D,S,J,ot){let pt=D.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,ot,S.data);else{pt.sort((Bt,O)=>Bt.start-O.start);let ct=0;for(let Bt=1;Bt<pt.length;Bt++){let O=pt[ct],rt=pt[Bt],ut=O.start+O.count,It=Lt(rt.start,S.width,4),Et=Lt(O.start,S.width,4);rt.start<=ut+1&&It===Et&&Lt(rt.start+rt.count-1,S.width,4)===It?O.count=Math.max(O.count,rt.start+rt.count-O.start):(++ct,pt[ct]=rt)}pt.length=ct+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,O=pt.length;Bt<O;Bt++){let rt=pt[Bt],ut=Math.floor(rt.start/4),It=Math.ceil(rt.count/4),Et=ut%S.width,Mt=Math.floor(ut/S.width),Kt=It,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Mt,Kt,dt,J,ot,S.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function kt(D,S,J){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);let at=Ft(D,S),pt=S.source;e.bindTexture(ot,D.__webglTexture,i.TEXTURE0+J);let ct=n.get(pt);if(pt.version!==ct.__version||at===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=de.getPrimaries(de.workingColorSpace),$t=S.colorSpace===Vn?null:de.getPrimaries(S.colorSpace),Ot=S.colorSpace===Vn||dt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=C(S.image,!1,s.maxTextureSize);st=Nt(S,st);let ft=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),O=E(S.internalFormat,ft,Bt,S.normalized,S.colorSpace,S.isVideoTexture);Ct(ot,S);let rt,ut=S.mipmaps,It=S.isVideoTexture!==!0,Et=ct.__version===void 0||at===!0,Mt=pt.dataReady,Kt=v(S,st);if(S.isDepthTexture)O=I(S.format===Ci,S.type),Et&&(It?e.texStorage2D(i.TEXTURE_2D,1,O,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,ft,Bt,null));else if(S.isDataTexture)if(ut.length>0){It&&Et&&e.texStorage2D(i.TEXTURE_2D,Kt,O,ut[0].width,ut[0].height);for(let dt=0,$t=ut.length;dt<$t;dt++)rt=ut[dt],It?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,ft,Bt,rt.data):e.texImage2D(i.TEXTURE_2D,dt,O,rt.width,rt.height,0,ft,Bt,rt.data);S.generateMipmaps=!1}else It?(Et&&e.texStorage2D(i.TEXTURE_2D,Kt,O,st.width,st.height),Mt&&yt(S,st,ft,Bt)):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,ft,Bt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){It&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,O,ut[0].width,ut[0].height,st.depth);for(let dt=0,$t=ut.length;dt<$t;dt++)if(rt=ut[dt],S.format!==en)if(ft!==null)if(It){if(Mt)if(S.layerUpdates.size>0){let Ot=Nh(rt.width,rt.height,S.format,S.type);for(let vt of S.layerUpdates){let se=rt.data.subarray(vt*Ot/rt.data.BYTES_PER_ELEMENT,(vt+1)*Ot/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,vt,rt.width,rt.height,1,ft,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,rt.width,rt.height,st.depth,ft,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,O,rt.width,rt.height,st.depth,0,rt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,rt.width,rt.height,st.depth,ft,Bt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,O,rt.width,rt.height,st.depth,0,ft,Bt,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{It&&Et&&e.texStorage2D(i.TEXTURE_2D,Kt,O,ut[0].width,ut[0].height);for(let dt=0,$t=ut.length;dt<$t;dt++)rt=ut[dt],S.format!==en?ft!==null?It?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,ft,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,O,rt.width,rt.height,0,rt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,rt.width,rt.height,ft,Bt,rt.data):e.texImage2D(i.TEXTURE_2D,dt,O,rt.width,rt.height,0,ft,Bt,rt.data)}else if(S.isDataArrayTexture)if(It){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,O,st.width,st.height,st.depth),Mt)if(S.layerUpdates.size>0){let dt=Nh(st.width,st.height,S.format,S.type);for(let $t of S.layerUpdates){let Ot=st.data.subarray($t*dt/st.data.BYTES_PER_ELEMENT,($t+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,st.width,st.height,1,ft,Bt,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Bt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,st.width,st.height,st.depth,0,ft,Bt,st.data);else if(S.isData3DTexture)It?(Et&&e.texStorage3D(i.TEXTURE_3D,Kt,O,st.width,st.height,st.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Bt,st.data)):e.texImage3D(i.TEXTURE_3D,0,O,st.width,st.height,st.depth,0,ft,Bt,st.data);else if(S.isFramebufferTexture){if(Et)if(It)e.texStorage2D(i.TEXTURE_2D,Kt,O,st.width,st.height);else{let dt=st.width,$t=st.height;for(let Ot=0;Ot<Kt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,O,dt,$t,0,ft,Bt,null),dt>>=1,$t>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==dt){dt.appendChild(st),h.add(S),dt.onpaint=se=>{let ke=se.changedElements;for(let Sn of h)ke.includes(Sn.image)&&(Sn.needsUpdate=!0)},dt.requestPaint();return}let $t;try{$t=dt.getElementImageDefaultSize(st)}catch(se){if(se.name!=="InvalidStateError")throw se;dt.requestPaint();return}let Ot=Math.ceil($t.width),vt=Math.ceil($t.height);if(Ot===0||vt===0)return;(Et||D.__width!==Ot||D.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Ot,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(It&&Et){let dt=Qt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Kt,O,dt.width,dt.height)}for(let dt=0,$t=ut.length;dt<$t;dt++)rt=ut[dt],It?Mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ft,Bt,rt):e.texImage2D(i.TEXTURE_2D,dt,O,ft,Bt,rt);S.generateMipmaps=!1}else if(It){if(Et){let dt=Qt(st);e.texStorage2D(i.TEXTURE_2D,Kt,O,dt.width,dt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Bt,st)}else e.texImage2D(i.TEXTURE_2D,0,O,ft,Bt,st);_(S)&&S.mipmapsAutoUpdate===!0&&x(ot),ct.__version=pt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function ae(D,S,J){if(S.image.length!==6)return;let ot=Ft(D,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let pt=n.get(at);if(at.version!==pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+J);let ct=de.getPrimaries(de.workingColorSpace),$=S.colorSpace===Vn?null:de.getPrimaries(S.colorSpace),st=S.colorSpace===Vn||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,O=[];for(let vt=0;vt<6;vt++)!ft&&!Bt?O[vt]=C(S.image[vt],!0,s.maxCubemapSize):O[vt]=Bt?S.image[vt].image:S.image[vt],O[vt]=Nt(S,O[vt]);let rt=O[0],ut=r.convert(S.format,S.colorSpace),It=r.convert(S.type),Et=E(S.internalFormat,ut,It,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,Kt=pt.__version===void 0||ot===!0,dt=at.dataReady,$t=v(S,rt);Ct(i.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(Et=I(S.format===Ci,S.type),Kt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,rt.width,rt.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Et,rt.width,rt.height,0,ut,It,null)}else if(ft){Mt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Et,rt.width,rt.height);for(let vt=0;vt<6;vt++){Ot=O[vt].mipmaps;for(let se=0;se<Ot.length;se++){let ke=Ot[se];S.format!==en?ut!==null?Mt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,ke.width,ke.height,ut,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,Et,ke.width,ke.height,0,ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,ke.width,ke.height,ut,It,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,Et,ke.width,ke.height,0,ut,It,ke.data)}}}else{if(Ot=S.mipmaps,Mt&&Kt){Ot.length>0&&$t++;let vt=Qt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Et,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Bt){Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,O[vt].width,O[vt].height,ut,It,O[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Et,O[vt].width,O[vt].height,0,ut,It,O[vt].data);for(let se=0;se<Ot.length;se++){let Sn=Ot[se].image[vt].image;Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,Sn.width,Sn.height,ut,It,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,Et,Sn.width,Sn.height,0,ut,It,Sn.data)}}else{Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut,It,O[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Et,ut,It,O[vt]);for(let se=0;se<Ot.length;se++){let ke=Ot[se];Mt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,ut,It,ke.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,Et,ut,It,ke.image[vt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),pt.__version=at.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Ae(D,S,J,ot,at,pt){let ct=r.convert(J.format,J.colorSpace),$=r.convert(J.type),st=E(J.internalFormat,ct,$,J.normalized,J.colorSpace),ft=n.get(S),Bt=n.get(J);if(Bt.__renderTarget=S,!ft.__hasExternalTextures){let O=Math.max(1,S.width>>pt),rt=Math.max(1,S.height>>pt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,pt,st,O,rt,S.depth,0,ct,$,null):e.texImage2D(at,pt,st,O,rt,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,at,Bt.__webglTexture,0,ee(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,at,Bt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(D,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let ot=S.depthTexture,at=ot&&ot.isDepthTexture?ot.type:null,pt=I(S.stencilBuffer,at),ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(S),pt,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(S),pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,D)}else{let ot=S.textures;for(let at=0;at<ot.length;at++){let pt=ot[at],ct=r.convert(pt.format,pt.colorSpace),$=r.convert(pt.type),st=E(pt.internalFormat,ct,$,pt.normalized,pt.colorSpace);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(S),st,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(D,S,J){let ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(S.depthTexture);at.__renderTarget=S;let pt=ot?S.depthTexture.image[0]:S.depthTexture.image;(!at.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ot?X(S.depthTexture,0):P(S.depthTexture,0);let ct=at.__webglTexture,$=ee(S),st=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ft=S.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,st,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,st,ct,0);else if(S.depthTexture.format===Ci)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,st,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,st,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(D){let S=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",at)};ot.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=ot}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let ot=0;ot<6;ot++)ge(S.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?ge(S.__webglFramebuffer[0],D,0):ge(S.__webglFramebuffer,D,0);else if(J){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ge(S.__webglDepthbuffer[ot],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ge(S.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,S,J){let ot=n.get(D);S!==void 0&&Ae(ot.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Se(D)}function Vt(D){let S=D.texture,J=n.get(D),ot=n.get(S);D.addEventListener("dispose",T),M(D);let at=D.textures,pt=D.isWebGLCubeRenderTarget===!0,ct=at.length>1;if(ct||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,o.memory.textures++),pt){J.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){J.__webglFramebuffer[$]=[];for(let st=0;st<S.mipmaps.length;st++)J.__webglFramebuffer[$][st]=i.createFramebuffer()}else J.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)J.__webglFramebuffer[$]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,st=at.length;$<st;$++){let ft=n.get(at[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let $=0;$<at.length;$++){let st=at[$];J.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[$]);let ft=r.convert(st.format,st.colorSpace),Bt=r.convert(st.type),O=E(st.internalFormat,ft,Bt,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),rt=ee(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,J.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Ae(J.__webglFramebuffer[$][st],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,st);else Ae(J.__webglFramebuffer[$],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,st=at.length;$<st;$++){let ft=at[$],Bt=n.get(ft),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Bt.__webglTexture),Ct(O,ft),Ae(J.__webglFramebuffer,D,ft,i.COLOR_ATTACHMENT0+$,O,0),_(ft)&&x(O)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,ot.__webglTexture),Ct($,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Ae(J.__webglFramebuffer[st],D,S,i.COLOR_ATTACHMENT0,$,st);else Ae(J.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,$,0);_(S)?x($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Se(D)}function V(D){let S=D.textures;for(let J=0,ot=S.length;J<ot;J++){let at=S[J];if(_(at)&&at.mipmapsAutoUpdate===!0){let pt=y(D),ct=n.get(at).__webglTexture;e.bindTexture(pt,ct),x(pt),e.unbindTexture()}}}let xe=[];function Wt(D){if(D.samples>0){if(At(D)===!1){let S=D.textures,J=D.width,ot=D.height,at=i.COLOR_BUFFER_BIT,pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(D),$=S.length>1;if($)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let Bt=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,J,ot,0,0,J,ot,at,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ft),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&xe.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let Bt=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ee(D){return Math.min(s.maxSamples,D.samples)}function At(D){let S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function re(D){let S=o.render.frame;l.get(D)!==S&&(l.set(D,S),D.update())}function Nt(D,S){let J=D.colorSpace,ot=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Us&&J!==Vn&&(de.getTransfer(J)===Ee?(ot!==en||at!==Zt)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",J)),S}function Qt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(A.width=D.naturalWidth||D.width,A.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(A.width=D.displayWidth,A.height=D.displayHeight):(A.width=D.width,A.height=D.height),A}this.allocateTextureUnit=it,this.resetTextureUnits=H,this.getTextureUnits=q,this.setTextureUnits=Z,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Ie,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=At,this.dispose=N}function Xy(i,t){function e(n,s=Vn){let r,o=de.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jr)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Xs)return i.RGB;if(n===en)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===He)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===an)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===ps||n===Hi||n===Ia||n===Vi)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===ul||n===gs||n===Zs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===to||n===js||n===$s||n===eo||n===no||n===tr||n===io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===to||n===js)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$s)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eo)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ki||n===fl||n===dl||n===pl||n===ms||n===gl||n===ml||n===Il||n===Cl||n===xl||n===_l||n===El||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ki)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ms)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Is||n===Bl||n===so)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Is)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===oo||n===er||n===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Zy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,A=null,l=null,h=null,u=null,f=null,p=null,m=typeof XRWebGLBinding<"u",d=new Yh,g={},C=e.getContextAttributes(),_=null,x=null,y=[],E=[],I=new St,v=null,M=null,B=new yn;B.viewport=new Te;let b=new yn;b.viewport=new Te;let T=[B,b],w=new sl,Q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let P=y[K];return P===void 0&&(P=new Or,y[K]=P),P.getTargetRaySpace()},this.getControllerGrip=function(K){let P=y[K];return P===void 0&&(P=new Or,y[K]=P),P.getGripSpace()},this.getHand=function(K){let P=y[K];return P===void 0&&(P=new Or,y[K]=P),P.getHandSpace()};function U(K){let P=E.indexOf(K.inputSource);if(P===-1)return;let z=y[P];z!==void 0&&(z.update(K.inputSource,K.frame,A||o),z.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let K=0;K<y.length;K++){let P=E[K];P!==null&&(E[K]=null,y[K].disconnect(P))}Q=null,N=null,d.reset();for(let K in g)delete g[K];if(t.setRenderTarget(_),f=null,u=null,h=null,s=null,x=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(I.width,I.height,!1),M!==null){let K=M.camera;K.fov=M.fov,K.zoom=M.zoom,K.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||o},this.setReferenceSpace=function(K){A=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),C.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,tt=null,X=null;C.depth&&(X=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=C.stencil?Ci:ui,tt=C.stencil?Js:ri);let et={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ln(u.textureWidth,u.textureHeight,{format:en,type:Zt,depthTexture:new Oi(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ln(f.framebufferWidth,f.framebufferHeight,{format:en,type:Zt,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),A=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(K){for(let P=0;P<K.removed.length;P++){let z=K.removed[P],tt=E.indexOf(z);tt>=0&&(E[tt]=null,y[tt].disconnect(z))}for(let P=0;P<K.added.length;P++){let z=K.added[P],tt=E.indexOf(z);if(tt===-1){for(let et=0;et<y.length;et++)if(et>=E.length){E.push(z),tt=et;break}else if(E[et]===null){E[et]=z,tt=et;break}if(tt===-1)break}let X=y[tt];X&&X.connect(z)}}function G(K,P){P===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(P.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let P=K.near,z=K.far;d.texture!==null&&(d.depthNear>0&&(P=d.depthNear),d.depthFar>0&&(z=d.depthFar)),w.near=b.near=B.near=P,w.far=b.far=B.far=z,(Q!==w.near||N!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),Q=w.near,N=w.far),w.layers.mask=K.layers.mask|6,B.layers.mask=w.layers.mask&-5,b.layers.mask=w.layers.mask&-3;let tt=K.parent,X=w.cameras;G(w,tt);for(let et=0;et<X.length;et++)G(X[et],tt);w.projectionMatrix.copy(B.projectionMatrix),w.projectionMatrixInverse.copy(B.projectionMatrixInverse),M===null&&K.isPerspectiveCamera&&(M={camera:K,fov:K.fov,zoom:K.zoom}),H(K,w,tt)};function H(K,P,z){z===null?K.matrix.copy(P.matrixWorld):(K.matrix.copy(z.matrixWorld),K.matrix.invert(),K.matrix.multiply(P.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(P.projectionMatrix),K.projectionMatrixInverse.copy(P.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(w)},this.getCameraTexture=function(K){return g[K]};let q=null;function Z(K,P){if(l=P.getViewerPose(A||o),p=P,l!==null){let z=l.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let tt=!1;z.length!==w.cameras.length&&(w.cameras.length=0,tt=!0);for(let lt=0;lt<z.length;lt++){let Ct=z[lt],Ft=null;if(f!==null)Ft=f.getViewport(Ct);else{let yt=h.getViewSubImage(u,Ct);Ft=yt.viewport,lt===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let Lt=T[lt];Lt===void 0&&(Lt=new yn,Lt.layers.enable(lt),Lt.viewport=new Te,T[lt]=Lt),Lt.matrix.fromArray(Ct.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Ct.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),lt===0&&(w.matrix.copy(Lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),tt===!0&&w.cameras.push(Lt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let lt=h.getDepthInformation(z[0]);lt&&lt.isValid&&lt.texture&&d.init(lt,s.renderState)}if(X&&X.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let lt=0;lt<z.length;lt++){let Ct=z[lt].camera;if(Ct){let Ft=g[Ct];Ft||(Ft=new ea,g[Ct]=Ft);let Lt=h.getCameraImage(Ct);Ft.sourceTexture=Lt}}}}for(let z=0;z<y.length;z++){let tt=E[z],X=y[z];tt!==null&&X!==void 0&&X.update(tt,P,A||o)}q&&q(K,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),p=null}let it=new ip;it.setAnimationLoop(Z),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},$y=new ne,fp=new te;fp.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Qh(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,C,_,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),h(d,g)):g.isMeshPhongMaterial?(r(d,g),l(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&f(d,g,x)):g.isMeshMatcapMaterial?(r(d,g),p(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),m(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,C,_):g.isSpriteMaterial?A(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===$e&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===$e&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let C=t.get(g),_=C.envMap,x=C.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(fp),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,C,_){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*C,d.scale.value=_*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function A(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function h(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,C){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=C.texture,d.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function m(d,g){let C=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(C.matrixWorld),d.nearDistance.value=C.shadow.camera.near,d.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={};function o(C,_){let x=_.program;n.uniformBlockBinding(C,x,s[C.id])}function a(C,_){let x=s[C.id];x===void 0&&(p(C),x=c(C),s[C.id]=x,C.addEventListener("dispose",d));let y=_.program;n.updateUBOMapping(C,y);let E=t.render.frame;r[C.id]!==E&&(A(C),r[C.id]=E)}function c(C){let _=i.createBuffer(),x=C.__size,y=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function A(C){let _=s[C.id],x=C.uniforms,y=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,I=x.length;E<I;E++){let v=x[E];if(Array.isArray(v))for(let M=0,B=v.length;M<B;M++)l(v[M],E,M,y);else l(v,E,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(C,_,x,y){if(u(C,_,x,y)===!0){let E=C.__offset,I=C.value;if(Array.isArray(I)){let v=0;for(let M=0;M<I.length;M++){let B=I[M],b=m(B,!0);h(B,C.__data,v),v+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(I,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}function h(C,_,x){typeof C=="number"||typeof C=="boolean"?_[x]=C:C.isMatrix3?(_[x]=C.elements[0],_[x+1]=C.elements[1],_[x+2]=C.elements[2],_[x+3]=0,_[x+4]=C.elements[3],_[x+5]=C.elements[4],_[x+6]=C.elements[5],_[x+7]=0,_[x+8]=C.elements[6],_[x+9]=C.elements[7],_[x+10]=C.elements[8],_[x+11]=0):ArrayBuffer.isView(C)?_.set(C.subarray(0,_.length-x),x):C.toArray(_,x)}function u(C,_,x,y){let E=C.value,I=_+"_"+x;if(Array.isArray(E)){y[I]===void 0&&(y[I]=[]);let v=y[I],M=!1;for(let B=0;B<E.length;B++)f(E[B],v,B)===!0&&(M=!0);return M}return f(E,y,I)}function f(C,_,x){if(_[x]===void 0)return typeof C=="number"||typeof C=="boolean"?_[x]=C:ArrayBuffer.isView(C)?_[x]=C.slice():_[x]=C.clone(),!0;{let y=_[x];if(typeof C=="number"||typeof C=="boolean"){if(y!==C)return _[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(y.equals(C)===!1)return y.copy(C),!0}}return!1}function p(C){let _=C.uniforms,x=0,y=16;for(let I=0,v=_.length;I<v;I++){let M=Array.isArray(_[I])?_[I]:[_[I]];for(let B=0,b=M.length;B<b;B++){let T=M[B],w=Array.isArray(T.value)?T.value:[T.value],Q=Array.isArray(_[I])||Array.isArray(T.value),N=x;for(let L=0,k=w.length;L<k;L++){let G=w[L],H=m(G,Q),q=x%y,Z=q%H.boundary,it=q+Z;x+=Z,it!==0&&y-it<H.storage&&(x+=y-it),L===0&&(N=x),x+=H.storage}let U=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new U((x-N)/Float32Array.BYTES_PER_ELEMENT),T.__offset=N}}let E=x%y;return E>0&&(x+=y-E),C.__size=x,C.__cache={},this}function m(C,_){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",C),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(C){let _=C.target;_.removeEventListener("dispose",d),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function iv(){return xi===null&&(xi=new Re(nv,16,16,an,tn),xi.name="DFG_LUT",xi.minFilter=ce,xi.magFilter=ce,xi.wrapS=ei,xi.wrapT=ei,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Dl=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:A=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zt}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=f,d=new Set([hl,Al,ll]),g=new Set([Zt,ri,zi,Js,al,cl]),C=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,I=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,b=!1,T=null,w=null,Q=null,N=null;this._outputColorSpace=pe;let U=0,L=0,k=null,G=-1,H=null,q=new Te,Z=new Te,it=null,K=new _t(0),P=0,z=e.width,tt=e.height,X=1,et=null,mt=null,lt=new Te(0,0,z,tt),Ct=new Te(0,0,z,tt),Ft=!1,Lt=new pi,yt=new Uc,kt=!1,ae=!1,Ae=new ne,Ge=new F,ge=new Te,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Vt(){return k===null?X:1}let V=n;function xe(R,Y){return e.getContext(R,Y)}let Wt,ee,At,re,Nt,Qt,D,S,J,ot,at,pt,ct,$,st,ft,Bt,O,rt,ut,It,Et,Mt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:A,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let Y="webgl2";if(V=xe(Y,R),V===null)throw xe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Xt("WebGLRenderer: "+R.message),R}function Kt(){Wt=new dE(V),Wt.init(),It=new Xy(V,Wt),ee=new iE(V,Wt,t,It),At=new qy(V,Wt),ee.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),w=V.createFramebuffer(),Q=V.createFramebuffer(),N=V.createFramebuffer(),re=new mE(V),Nt=new Fy,Qt=new Jy(V,Wt,At,Nt,ee,It,re),D=new fE(B),S=new gx(V),Et=new eE(V,S),J=new pE(V,S,re,Et),ot=new CE(V,J,S,Et,re),O=new IE(V,ee,Qt),st=new sE(Nt),at=new Qy(B,D,Wt,ee,Et,st),pt=new tv(B,Nt),ct=new Ny,$=new zy(Wt),Bt=new tE(B,D,At,ot,p,c),ft=new Wy(B,ot,ee),Mt=new ev(V,re,ee,At),rt=new nE(V,Wt,re),ut=new gE(V,Wt,re),re.programs=at.programs,B.capabilities=ee,B.extensions=Wt,B.properties=Nt,B.renderLists=ct,B.shadowMap=ft,B.state=At,B.info=re}m!==Zt&&(M=new _E(m,e.width,e.height,a,s,r));let dt=new Wh(B,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=Wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R===void 0||R===X||(X=R,this.setSize(z,tt,!1))},this.getSize=function(R){return R.set(z,tt)},this.setSize=function(R,Y,nt=!0){if(dt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,tt=Y,e.width=Math.floor(R*X),e.height=Math.floor(Y*X),nt===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(z*X,tt*X).floor()},this.setDrawingBufferSize=function(R,Y,nt){z=R,tt=Y,X=nt,e.width=Math.floor(R*nt),e.height=Math.floor(Y*nt),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(m===Zt){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,Y,nt,j){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,Y,nt,j),At.viewport(q.copy(lt).multiplyScalar(Vt()).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,Y,nt,j){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,Y,nt,j),At.scissor(Z.copy(Ct).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){At.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,nt=!0){let j=0;if(R){let W=!1;if(k!==null){let ht=k.texture.format;W=d.has(ht)}if(W){let ht=k.texture.type,Rt=g.has(ht),xt=Bt.getClearColor(),wt=Bt.getClearAlpha(),zt=xt.r,qt=xt.g,ue=xt.b;Rt?(C[0]=zt,C[1]=qt,C[2]=ue,C[3]=wt,V.clearBufferuiv(V.COLOR,0,C)):(_[0]=zt,_[1]=qt,_[2]=ue,_[3]=wt,V.clearBufferiv(V.COLOR,0,_))}else j|=V.COLOR_BUFFER_BIT}Y&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),T=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),M!==null&&M.dispose(),Bt.dispose(),ct.dispose(),$.dispose(),Qt.dispose(),Nt.dispose(),D.dispose(),ot.dispose(),J.dispose(),Et.dispose(),Mt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",es),dt.removeEventListener("sessionend",Qo),ze.stop()};function $t(R){R.preventDefault(),Yo("WebGLRenderer: Context Lost."),b=!0}function Ot(){Yo("WebGLRenderer: Context Restored."),b=!1;let R=re.autoReset,Y=ft.enabled,nt=ft.autoUpdate,j=ft.needsUpdate,W=ft.type;Kt(),re.autoReset=R,ft.enabled=Y,ft.autoUpdate=nt,ft.needsUpdate=j,ft.type=W}function vt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let Y=R.target;Y.removeEventListener("dispose",se),ke(Y)}function ke(R){Sn(R),Nt.remove(R)}function Sn(R){let Y=Nt.get(R).programs;Y!==void 0&&(Y.forEach(function(nt){at.releaseProgram(nt)}),(R.isShaderMaterial||R.isNodeMaterial)&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,nt,j,W,ht){Y===null&&(Y=Se);let Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=fr(R,Y,nt,j,W);At.setMaterial(j,Rt);let wt=nt.index,zt=1;if(j.wireframe===!0){if(wt=J.getWireframeAttribute(nt),wt===void 0)return;zt=2}let qt=nt.drawRange,ue=nt.attributes.position,Ut=qt.start*zt,fe=(qt.start+qt.count)*zt;ht!==null&&(Ut=Math.max(Ut,ht.start*zt),fe=Math.min(fe,(ht.start+ht.count)*zt)),wt!==null?(Ut=Math.max(Ut,0),fe=Math.min(fe,wt.count)):ue!=null&&(Ut=Math.max(Ut,0),fe=Math.min(fe,ue.count));let Ke=fe-Ut;if(Ke<0||Ke===1/0)return;Et.setup(W,j,xt,nt,wt);let Qe,be=rt;if(wt!==null&&(Qe=S.get(wt),be=ut,be.setIndex(Qe)),W.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*Vt()),be.setMode(V.LINES)):be.setMode(V.TRIANGLES);else if(W.isLine){let dn=j.linewidth;dn===void 0&&(dn=1),At.setLineWidth(dn*Vt()),W.isLineSegments?be.setMode(V.LINES):W.isLineLoop?be.setMode(V.LINE_LOOP):be.setMode(V.LINE_STRIP)}else W.isPoints?be.setMode(V.POINTS):W.isSprite&&be.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let dn=W._multiDrawStarts,Pt=W._multiDrawCounts,_n=W._multiDrawCount,_e=wt?S.get(wt).bytesPerElement:1,Ts=Nt.get(j).currentProgram.getUniforms();for(let pn=0;pn<_n;pn++)Ts.setValue(V,"_gl_DrawID",pn),be.render(dn[pn]/_e,Pt[pn])}else if(W.isInstancedMesh)be.renderInstances(Ut,Ke,W.count);else if(nt.isInstancedBufferGeometry){let dn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Pt=Math.min(nt.instanceCount,dn);be.renderInstances(Ut,Ke,Pt)}else be.render(Ut,Ke)};function Ka(R,Y,nt,j){T!==null&&R.isNodeMaterial&&T.setObject(j,R),kt===!0&&st.setState(R,nt,!1),R.transparent===!0&&R.side===ie&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,wi(R,Y,j),R.side=Tn,R.needsUpdate=!0,wi(R,Y,j),R.side=ie):wi(R,Y,j)}this.compile=function(R,Y,nt=null){nt===null&&(nt=R),T!==null&&T.renderStart(R,Y,nt),E=$.get(nt),E.init(Y),v.push(E),nt.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),R!==nt&&R.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),T!==null&&T.updateLights(E.state.lightsArray),ae=this.localClippingEnabled,kt=st.init(this.clippingPlanes,ae),kt===!0&&st.setGlobalState(this.clippingPlanes,Y),T!==null&&ft.render(E.state.shadowsArray,nt,Y);let j=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let Rt=0;Rt<ht.length;Rt++){let xt=ht[Rt];Ka(xt,nt,Y,W),j.add(xt)}else Ka(ht,nt,Y,W),j.add(ht)}),E=v.pop(),T!==null&&T.renderEnd(),j},this.compileAsync=function(R,Y,nt=null){let j=this.compile(R,Y,nt);return new Promise(W=>{function ht(){if(j.forEach(function(Rt){let wt=Nt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&j.delete(Rt)}),j.size===0){W(R);return}setTimeout(ht,10)}Wt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ur=null;function Ya(R){ur&&ur(R)}function es(){ze.stop()}function Qo(){ze.start()}let ze=new ip;ze.setAnimationLoop(Ya),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(R){ur=R,dt.setAnimationLoop(R),R===null?ze.stop():ze.start()},dt.addEventListener("sessionstart",es),dt.addEventListener("sessionend",Qo),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T!==null&&T.renderStart(R,Y);let nt=dt.enabled===!0&&dt.isPresenting===!0,j=M!==null&&(k===null||nt)&&M.begin(B,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Y),Y=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,Y,k),E=$.get(R,v.length),E.init(Y),E.state.textureUnits=Qt.getTextureUnits(),v.push(E),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?yt.setFromArrayCamera(Y):Lt.setFromProjectionMatrix(Ae,On,Y.reversedDepth),ae=this.localClippingEnabled,kt=st.init(this.clippingPlanes,ae),y=ct.get(R,I.length),y.init(),I.push(y),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Rt=B.xr.getDepthSensingMesh();Rt!==null&&Wa(Rt,Y,-1/0,B.sortObjects)}Wa(R,Y,0,B.sortObjects),y.finish(),T!==null&&T.updateLights(E.state.lightsArray),B.sortObjects===!0&&y.sort(et,mt),Ie=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ie&&Bt.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),kt===!0&&st.beginShadows();let W=E.state.shadowsArray;if(ft.render(W,R,Y),kt===!0&&st.endShadows(),(j&&M.hasRenderPass())===!1){let Rt=y.opaque,xt=y.transmissive;if(E.setupLights(),Y.isArrayCamera){let wt=Y.cameras;if(xt.length>0)for(let zt=0,qt=wt.length;zt<qt;zt++){let ue=wt[zt];bs(Rt,xt,R,ue)}Ie&&Bt.render(R);for(let zt=0,qt=wt.length;zt<qt;zt++){let ue=wt[zt];ws(y,R,ue,ue.viewport)}}else xt.length>0&&bs(Rt,xt,R,Y),Ie&&Bt.render(R),ws(y,R,Y)}k!==null&&L===0&&(Qt.updateMultisampleRenderTarget(k),Qt.updateRenderTargetMipmap(k)),j&&M.end(B),R.isScene===!0&&R.onAfterRender(B,R,Y),Et.resetDefaultState(),G=-1,H=null,v.pop(),v.length>0?(E=v[v.length-1],Qt.setTextureUnits(E.state.textureUnits),kt===!0&&st.setGlobalState(B.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?y=I[I.length-1]:y=null,T!==null&&T.renderEnd()};function Wa(R,Y,nt,j){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Rt=Y.isArrayCamera?yt:Lt;if(!R.frustumCulled||R.intersectsFrustum(Rt)){j&&ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let xt=ot.update(R),wt=R.material;wt.visible&&y.push(R,xt,wt,nt,ge.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Rt=Y.isArrayCamera?yt:Lt;if(!R.frustumCulled||R.intersectsFrustum(Rt)){let xt=ot.update(R),wt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ge.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),ge.copy(xt.boundingSphere.center)),ge.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(wt)){let zt=xt.groups;for(let qt=0,ue=zt.length;qt<ue;qt++){let Ut=zt[qt],fe=wt[Ut.materialIndex];fe&&fe.visible&&y.push(R,xt,fe,nt,ge.z,Ut,Y)}}else wt.visible&&y.push(R,xt,wt,nt,ge.z,null,Y)}}}let ht=R.children;for(let Rt=0,xt=ht.length;Rt<xt;Rt++)Wa(ht[Rt],Y,nt,j)}function ws(R,Y,nt,j){let{opaque:W,transmissive:ht,transparent:Rt}=R;E.setupLightsView(nt),kt===!0&&st.setGlobalState(B.clippingPlanes,nt),j&&At.viewport(q.copy(j)),W.length>0&&Si(W,Y,nt),ht.length>0&&Si(ht,Y,nt),Rt.length>0&&Si(Rt,Y,nt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function bs(R,Y,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Ut=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new ln(1,1,{generateMipmaps:!0,type:Ut?tn:Zt,minFilter:Fe,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let ht=E.state.transmissionRenderTarget[j.id],Rt=j.viewport||q;ht.setSize(Rt.z*B.transmissionResolutionScale,Rt.w*B.transmissionResolutionScale);let xt=B.getRenderTarget(),wt=B.getActiveCubeFace(),zt=B.getActiveMipmapLevel();B.setRenderTarget(ht),B.getClearColor(K),P=B.getClearAlpha(),P<1&&B.setClearColor(16777215,.5),B.clear(),Ie&&Bt.render(nt);let qt=B.toneMapping;B.toneMapping=mi;let ue=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),kt===!0&&st.setGlobalState(B.clippingPlanes,j),Si(R,nt,j),Qt.updateMultisampleRenderTarget(ht),Qt.updateRenderTargetMipmap(ht),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let fe=0,Ke=Y.length;fe<Ke;fe++){let Qe=Y[fe],{object:be,geometry:dn,material:Pt,group:_n}=Qe;if(Pt.side===ie&&be.layers.test(j.layers)){let _e=Pt.side;Pt.side=$e,Pt.needsUpdate=!0,ns(be,nt,j,dn,Pt,_n),Pt.side=_e,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Qt.updateMultisampleRenderTarget(ht),Qt.updateRenderTargetMipmap(ht))}B.setRenderTarget(xt,wt,zt),B.setClearColor(K,P),ue!==void 0&&(j.viewport=ue),B.toneMapping=qt}function Si(R,Y,nt){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let W=0,ht=R.length;W<ht;W++){let Rt=R[W],{object:xt,geometry:wt,group:zt}=Rt,qt=Rt.material;qt.allowOverride===!0&&j!==null&&(qt=j),xt.layers.test(nt.layers)&&ns(xt,Y,nt,wt,qt,zt)}}function ns(R,Y,nt,j,W,ht){T!==null&&W.isNodeMaterial&&T.setObject(R,W),R.onBeforeRender(B,Y,nt,j,W,ht),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(B,Y,nt,j,R,ht),W.transparent===!0&&W.side===ie&&W.forceSinglePass===!1?(W.side=$e,W.needsUpdate=!0,B.renderBufferDirect(nt,Y,j,W,R,ht),W.side=Tn,W.needsUpdate=!0,B.renderBufferDirect(nt,Y,j,W,R,ht),W.side=ie):B.renderBufferDirect(nt,Y,j,W,R,ht),R.onAfterRender(B,Y,nt,j,W,ht)}function Fo(R){let Y=0;for(let nt of R)nt.texture!==null&&Y++;return Y}function wi(R,Y,nt){Y.isScene!==!0&&(Y=Se);let j=Nt.get(R),W=E.state.lights,ht=E.state.shadowsArray,Rt=W.state.version,xt=at.getParameters(R,W.state,ht,Y,nt,E.state.lightProbeGridArray),wt=at.getProgramCacheKey(xt),zt=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=D.get(R.envMap||j.environment,qt),j.envMapRotation=j.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",se),zt=new Map,j.programs=zt,j.programVariants=new Map);let ue=zt.get(wt);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Rt)return bi(R,xt),ue}else xt.uniforms=at.getUniforms(R),T!==null&&R.isNodeMaterial&&T.build(R,nt,xt),R.onBeforeCompile(xt,B),ue=at.acquireProgram(xt,wt),zt.set(wt,ue),j.uniforms=xt.uniforms;let Ut=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=st.uniform),bi(R,xt),j.needsLights=BA(R),j.lightsStateVersion=Rt,j.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.sunLights.value=W.state.sun,Ut.sunLightShadows.value=W.state.sunShadow,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.sunShadowMatrix.value=W.state.sunShadowMatrix,Ut.sunShadowCascade.value=W.state.sunShadowCascade,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),j.numLightProbeGrids=Fo(E.state.lightProbeGridArray),j.currentProgram=ue,j.uniformsList=null,ue}function vA(R,Y,nt,j,W){let ht=Nt.get(R),Rt=ht.currentProgram.id+","+j+","+W,xt=ht.programVariants.get(Rt);return xt===void 0?(xt=wi(R,Y,nt),ht.programVariants.set(Rt,xt)):(ht.currentProgram=xt,ht.uniformsList=null,ht.outputColorSpace=j,ht.toneMapping=W),xt}function qa(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=lo.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function bi(R,Y){let nt=Nt.get(R);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function fr(R,Y,nt,j,W){Y.isScene!==!0&&(Y=Se),Qt.resetTextureUnits();let ht=Y.fog,Rt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,xt=k===null?B.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:de.workingColorSpace,wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,zt=D.get(j.envMap||Rt,wt),qt=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ue=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ut=!!nt.morphAttributes.position,fe=!!nt.morphAttributes.normal,Ke=!!nt.morphAttributes.color,Qe=mi;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Qe=B.toneMapping);let be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,dn=be!==void 0?be.length:0,Pt=Nt.get(j),_n=E.state.lights;if(kt===!0&&(ae===!0||R!==H)){let Ue=R===H&&j.id===G;st.setState(j,R,Ue)}let _e=!1,Ts=!1;j.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==_n.state.version||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==zt||j.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==ue||Pt.morphTargets!==Ut||Pt.morphNormals!==fe||Pt.morphColors!==Ke||Pt.morphTargetsCount!==dn||Pt.numLightProbeGrids!==Fo(E.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==Qe)&&(Ts=!0):(_e=!0,Pt.__version=j.version);let pn=Pt.currentProgram;(_e===!0||Ts===!0)&&(pn=Ts===!0?vA(j,Y,W,xt,Qe):wi(j,Y,W),T&&j.isNodeMaterial&&T.onUpdateProgram(j,pn,Pt));let Ja=!1,is=!1,Rs=!1,Ce=pn.getUniforms(),on=Pt.uniforms;if(At.useProgram(pn.program)&&(Ja=!0,is=!0,Rs=!0),j.id!==G&&(G=j.id,is=!0),Ja||H!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(V,"projectionMatrix",R.projectionMatrix),Ce.setValue(V,"viewMatrix",R.matrixWorldInverse);let Ze=Ce.map.cameraPosition;Ze!==void 0&&Ze.setValue(V,Ge.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Ce.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ce.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,is=!0,Rs=!0)}if(Pt.needsLights&&(_n.state.sunShadowMap.length>0&&Ce.setValue(V,"sunShadowMap",_n.state.sunShadowMap,Qt),_n.state.directionalShadowMap.length>0&&Ce.setValue(V,"directionalShadowMap",_n.state.directionalShadowMap,Qt),_n.state.spotShadowMap.length>0&&Ce.setValue(V,"spotShadowMap",_n.state.spotShadowMap,Qt),_n.state.pointShadowMap.length>0&&Ce.setValue(V,"pointShadowMap",_n.state.pointShadowMap,Qt)),W.isSkinnedMesh){Ce.setOptional(V,W,"bindMatrix"),Ce.setOptional(V,W,"bindMatrixInverse");let Ue=W.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ce.setValue(V,"boneTexture",Ue.boneTexture,Qt))}W.isBatchedMesh&&(Ce.setOptional(V,W,"batchingTexture"),Ce.setValue(V,"batchingTexture",W._matricesTexture,Qt),Ce.setOptional(V,W,"batchingIdTexture"),Ce.setValue(V,"batchingIdTexture",W._indirectTexture,Qt),Ce.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&Ce.setValue(V,"batchingColorTexture",W._colorsTexture,Qt));let Jn=nt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&O.update(W,nt,pn),(is||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,Ce.setValue(V,"receiveShadow",W.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=iv()),is){if(Ce.setValue(V,"toneMappingExposure",B.toneMappingExposure),Pt.needsLights&&wn(on,Rs),ht&&j.fog===!0&&pt.refreshFogUniforms(on,ht),pt.refreshMaterialUniforms(on,j,X,tt,E.state.transmissionRenderTarget[R.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ue=x,Ze=0;for(let li of E.state.lightProbeGridArray)li.texture!==null&&(Ue.textures[Ze]=li.texture,Ue.min[Ze]=li.boundingBox.min,Ue.max[Ze]=li.boundingBox.max,Ue.resolution[Ze]=li.resolution,Ue.intensity[Ze]=li.intensity,Ze++);for(let li in Ue)Ue[li].length=Ze;on.probesSH.value=Ue.textures,on.probesMin.value=Ue.min,on.probesMax.value=Ue.max,on.probesResolution.value=Ue.resolution,on.probesIntensity.value=Ue.intensity}lo.upload(V,qa(Pt),on,Qt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(lo.upload(V,qa(Pt),on,Qt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ce.setValue(V,"center",W.center),Ce.setValue(V,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(V,"normalMatrix",W.normalMatrix),Ce.setValue(V,"modelMatrix",W.matrixWorld),j.uniformsGroups!==void 0){let Ue=j.uniformsGroups;for(let Ze=0,li=Ue.length;Ze<li;Ze++){let ff=Ue[Ze];Mt.update(ff,pn),Mt.bind(ff,pn)}}return pn}function wn(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function BA(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,Y,nt){let j=Nt.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=Y,Nt.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let nt=Nt.get(R);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,nt=0){k=R,U=Y,L=nt;let j=null,W=!1,ht=!1;if(R){let xt=Nt.get(R);if(xt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),q.copy(R.viewport),Z.copy(R.scissor),it=R.scissorTest,At.viewport(q),At.scissor(Z),At.setScissorTest(it),G=-1;return}else if(xt.__webglFramebuffer===void 0)Qt.setupRenderTarget(R);else if(xt.__hasExternalTextures)Qt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Nt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(R)}}let wt=R.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ht=!0);let zt=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[Y])?j=zt[Y][nt]:j=zt[Y],W=!0):R.samples>0&&Qt.useMultisampledRTT(R)===!1?j=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?j=zt[nt]:j=zt,q.copy(R.viewport),Z.copy(R.scissor),it=R.scissorTest}else q.copy(lt).multiplyScalar(X).round(),Z.copy(Ct).multiplyScalar(X).round(),it=Ft;if(nt!==0&&(j=w),At.bindFramebuffer(V.FRAMEBUFFER,j)&&At.drawBuffers(R,j),At.viewport(q),At.scissor(Z),At.setScissorTest(it),W){let xt=Nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xt.__webglTexture,nt)}else if(ht){let xt=Y;for(let wt=0;wt<R.textures.length;wt++){let zt=Nt.get(R.textures[wt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+wt,zt.__webglTexture,nt,xt)}}else if(R!==null&&nt!==0){let xt=Nt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,nt)}G=-1};function ci(R){let Y=Nt.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=ee.textureFormatReadable(R.format),Y.__typeReadable=ee.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,nt,j,W,ht,Rt,xt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt){let zt=At.getBoundFramebuffer(V.READ_FRAMEBUFFER);At.bindFramebuffer(V.READ_FRAMEBUFFER,wt);try{let qt=R.textures[xt],ue=qt.format,Ut=qt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let fe=ci(qt);if(fe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-j&&nt>=0&&nt<=R.height-W&&V.readPixels(Y,nt,j,W,It.convert(ue),It.convert(Ut),ht)}finally{At.bindFramebuffer(V.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,nt,j,W,ht,Rt,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(Y>=0&&Y<=R.width-j&&nt>=0&&nt<=R.height-W){let zt=At.getBoundFramebuffer(V.READ_FRAMEBUFFER);At.bindFramebuffer(V.READ_FRAMEBUFFER,wt);let qt=R.textures[xt],ue=qt.format,Ut=qt.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let fe=ci(qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,ht.byteLength,V.STREAM_READ),V.readPixels(Y,nt,j,W,It.convert(ue),It.convert(Ut),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(V.READ_FRAMEBUFFER,zt);let Qe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Td(V,Qe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ht),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ke),V.deleteSync(Qe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,nt=0){let j=Math.pow(2,-nt),W=Math.floor(R.image.width*j),ht=Math.floor(R.image.height*j),Rt=Y!==null?Y.x:0,xt=Y!==null?Y.y:0;Qt.setTexture2D(R,0),At.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,Rt,xt,W,ht),At.unbindTexture()},this.copyTextureToTexture=function(R,Y,nt=null,j=null,W=0,ht=0){let Rt,xt,wt,zt,qt,ue,Ut,fe,Ke,Qe=R.isCompressedTexture?R.mipmaps[ht]:R.image;if(nt!==null)Rt=nt.max.x-nt.min.x,xt=nt.max.y-nt.min.y,wt=nt.isBox3?nt.max.z-nt.min.z:1,zt=nt.min.x,qt=nt.min.y,ue=nt.isBox3?nt.min.z:0;else{let Ce=Math.pow(2,-W);Rt=Math.floor(R.width*Ce),xt=Math.floor(R.height*Ce),R.isDataArrayTexture?wt=Qe.depth:R.isData3DTexture?wt=Math.floor(Qe.depth*Ce):wt=1,zt=0,qt=0,ue=0}j!==null?(Ut=j.x,fe=j.y,Ke=j.z):(Ut=0,fe=0,Ke=0);let be=It.convert(Y.format),dn=It.convert(Y.type),Pt;Y.isData3DTexture?(Qt.setTexture3D(Y,0),Pt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Qt.setTexture2DArray(Y,0),Pt=V.TEXTURE_2D_ARRAY):(Qt.setTexture2D(Y,0),Pt=V.TEXTURE_2D),At.activeTexture(V.TEXTURE0),At.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),At.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),At.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let _n=At.getParameter(V.UNPACK_ROW_LENGTH),_e=At.getParameter(V.UNPACK_IMAGE_HEIGHT),Ts=At.getParameter(V.UNPACK_SKIP_PIXELS),pn=At.getParameter(V.UNPACK_SKIP_ROWS),Ja=At.getParameter(V.UNPACK_SKIP_IMAGES);At.pixelStorei(V.UNPACK_ROW_LENGTH,Qe.width),At.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Qe.height),At.pixelStorei(V.UNPACK_SKIP_PIXELS,zt),At.pixelStorei(V.UNPACK_SKIP_ROWS,qt),At.pixelStorei(V.UNPACK_SKIP_IMAGES,ue);let is=R.isDataArrayTexture||R.isData3DTexture,Rs=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Ce=Nt.get(R),on=Nt.get(Y),Jn=Nt.get(Ce.__renderTarget),Ue=Nt.get(on.__renderTarget);At.bindFramebuffer(V.READ_FRAMEBUFFER,Jn.__webglFramebuffer),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ze=0;Ze<wt;Ze++)is&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,W,ue+Ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(Y).__webglTexture,ht,Ke+Ze)),V.blitFramebuffer(zt,qt,zt+Rt,qt+xt,Ut,fe,Ut+Rt,fe+xt,V.DEPTH_BUFFER_BIT,V.NEAREST);At.bindFramebuffer(V.READ_FRAMEBUFFER,null),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Nt.has(R)){let Ce=Nt.get(R),on=Nt.get(Y);At.bindFramebuffer(V.READ_FRAMEBUFFER,Q),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Jn=0;Jn<wt;Jn++)is?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ce.__webglTexture,W,ue+Jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,W),Rs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,ht,Ke+Jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,ht),W!==0?V.blitFramebuffer(zt,qt,zt+Rt,qt+xt,Ut,fe,Ut+Rt,fe+xt,V.COLOR_BUFFER_BIT,V.NEAREST):Rs?V.copyTexSubImage3D(Pt,ht,Ut,fe,Ke+Jn,zt,qt,Rt,xt):V.copyTexSubImage2D(Pt,ht,Ut,fe,zt,qt,Rt,xt);At.bindFramebuffer(V.READ_FRAMEBUFFER,null),At.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Rs?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Pt,ht,Ut,fe,Ke,Rt,xt,wt,be,dn,Qe.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Pt,ht,Ut,fe,Ke,Qe.width,Qe.height,wt,be,Qe.data):V.texSubImage3D(Pt,ht,Ut,fe,Ke,Rt,xt,wt,be,dn,Qe):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ht,Ut,fe,Rt,xt,be,dn,Qe.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ht,Ut,fe,Qe.width,Qe.height,be,Qe.data):V.texSubImage2D(V.TEXTURE_2D,ht,Ut,fe,Rt,xt,be,dn,Qe);At.pixelStorei(V.UNPACK_ROW_LENGTH,_n),At.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),At.pixelStorei(V.UNPACK_SKIP_PIXELS,Ts),At.pixelStorei(V.UNPACK_SKIP_ROWS,pn),At.pixelStorei(V.UNPACK_SKIP_IMAGES,Ja),ht===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&V.generateMipmap(Pt),At.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&Qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qt.setTextureCube(R,0):R.isData3DTexture?Qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qt.setTexture2DArray(R,0):Qt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){U=0,L=0,k=null,At.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var sv={sleeve:[[-.26,.011],[-.2,.045],[-.12,.059],[0,.068],[.19,.071],[.32,.067],[.55,.062],[.82,.059],[.93,.056],[.97,.057],[1,.056],[1,.036]],cuff:[[0,.087],[1,.0825]],arm:[[0,.044],[.2,.048],[.58,.04],[.92,.029],[1,.026]]};function dp(i,t,e){for(let[r,o]of Object.entries(sv)){let a=e&&o.length>4?o.filter((A,l)=>l%2===0||l===o.length-1):o,c=e?r==="sleeve"?10:6:12;i[r]=new Gs(a.map(([A,l])=>new St(l,A-.5)),c)}let n=i.arm.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){let o=n.getY(r)+.5,a=.66+.4*Math.sin(Math.PI*(.12+.88*o));s.fill(a,r*3,r*3+3)}i.arm.setAttribute("color",new Ht(s,3)),t.arm=new Me({vertexColors:!0})}import{at as pp,road as uo,length as gp}from"./race.js";var xs=40,Ei=new Float32Array(gp/xs*4);for(let i=0;i<Ei.length;i+=4){let t=i/4*(xs/5)*3,e=uo[t],n=e,s=uo[t+1],r=s;for(let o=t+3;o<=t+xs/5*3;o+=3)e=Math.min(e,uo[o]),n=Math.max(n,uo[o]),s=Math.min(s,uo[o+1]),r=Math.max(r,uo[o+1]);Ei[i]=e,Ei[i+1]=s,Ei[i+2]=n,Ei[i+3]=r}function mp(i,t,e,n,s,r,o){let a=Math.floor(i/s)*s,c=Math.floor((a-320)/xs)*xs;for(let A=c;A<=a+320;A+=xs){let l=Math.max(0,Math.min(Ei.length-4,A/xs*4));if(t<Ei[l]-n||e<Ei[l+1]-n||t>Ei[l+2]+n||e>Ei[l+3]+n)continue;let h=Math.min(320,A-a+xs-s);for(let u=Math.max(-320,A-a);u<=h;u+=s){if(Math.abs(u)<r)continue;let f=i+u;if(o&&(f<0||f>gp))continue;let p=t-pp(f,0),m=e-pp(f,1);if(p*p+m*m<n*n)return!1}}return!0}function Ip(i,t,e){return mp(i,t,e,7,5,15,!1)}function Cp(i,t,e){return mp(i,t,e,11,10,20,!0)}function qh(i,t){let e=(i-1)**2*6,n=new Uint16Array(e+(t?.length??0)),s=0;for(let r=1;r<i;r++)for(let o=1;o<i;o++){let a=r*i+o;n[s++]=a-i-1,n[s++]=a-1,n[s++]=a,n[s++]=a-i-1,n[s++]=a,n[s++]=a-i}return t&&n.set(t,e),n}var Ll=128*28.06,Nl=5900;function rv(i){let t=new Set;for(let e=0;e<=65e3;e+=500){let n=i(e,0),s=i(e,1),r=Math.ceil((n-Nl)/Ll-.5),o=Math.floor((n+Nl)/Ll-.5),a=Math.ceil((s-Nl)/Ll-.5),c=Math.floor((s+Nl)/Ll-.5);for(let A=a;A<=c;A++)for(let l=r;l<=o;l++)t.add(A*32+l)}return(e,n)=>t.has(n/128*32+e/128)}var ov=[3363633,7569482,9078900,11842474].map(i=>new _t(i));function xp(i,t,e){let n=t?4:2,s=128/n+1,r=s*s,o=rv(e),a=new Ht(qh(s),1),c=new Ht(new Int16Array(2*r),2),A=new Float32Array(r);function l(h,u){let f=new Dt,p=new Float32Array(r*3),m=t?null:new Float32Array(r*2),d=t?null:new Float32Array(r*3),g=0;for(let _=0;_<=128;_+=n)for(let x=0;x<=128;x+=n){let y=i[(u+_)*640+(h+x)/2];if(A[g]=y,p[3*g]=(h+x)*28.06,p[3*g+1]=y,p[3*g+2]=(u+_)*28.06,!t){m[2*g]=(h+x-255.5)/2048,m[2*g+1]=1-(u+_+.5)/1024;let E=ov[y>2520?3:y>2080?2:y>1660?1:0],I=.74+.4*Math.random();d[3*g]=E.r*I,d[3*g+1]=E.g*I,d[3*g+2]=E.b*I}g++}f.setAttribute("position",new Ht(p,3)),m&&f.setAttribute("uv",new Ht(m,2)),d&&f.setAttribute("color",new Ht(d,3));let C=o(h,u);return f.setIndex(C?a.clone():a),f.computeVertexNormals(),C||f.setAttribute("ridgeDelta",c),{geometry:f,detailed:C}}return{cols:s,step:n,elevation:A,tile:l}}function ya(i,t,e){for(let n=0;n<e.length;n++){let{normal:s,constant:r}=e[n];if(s.x*i[s.x<0?t:t+3]+s.y*i[s.y<0?t+1:t+4]+s.z*i[s.z<0?t+2:t+5]+r<-.25)return!0}return!1}function ir(i,t,e=0,n=t.count){let s=i.attributes.position.array,r=i.attributes.ridgeDelta?.array,o=t.array,a=3*(n>3e3?128:48),c=new Float32Array(6*Math.ceil(n/a)),A=e+n;for(let l=e,h=0;l<A;l+=a,h+=6){let u=1/0,f=1/0,p=1/0,m=-1/0,d=-1/0,g=-1/0,C=Math.min(A,l+a);for(let _=l;_<C;_++){let x=o[_],y=x*3,E=s[y],I=s[y+1],v=s[y+2];u=Math.min(u,E),m=Math.max(m,E),p=Math.min(p,v),g=Math.max(g,v);let M=r?r[x*2]/16:0,B=r?r[x*2+1]/16:0;f=Math.min(f,I+Math.min(0,M,B)),d=Math.max(d,I+Math.max(0,M,B))}c[h]=u,c[h+1]=f,c[h+2]=p,c[h+3]=m,c[h+4]=d,c[h+5]=g}return function({planes:h}){let u=0,f=c.length;for(;u<f&&ya(c,u,h);)u+=6;for(;f>u+6&&ya(c,f-6,h);)f-=6;let p=Math.min(n,u/6*a);i.setIndex(t),i.setDrawRange(e+p,Math.min(n,f/6*a)-p)}}function Ep(i,t){let e=i.steerLoad??i.bank*9.81,n=(i.steerLoad==null?t:0)+e/Math.max(12,i.v*i.v);return Math.max(-.36,Math.min(.36,Math.atan(n*1.02)))}var Jh=new F(0,.344,-.51),_p=new F(0,.868,-.395).sub(Jh).normalize();function yp(){let i=new ye,t=new F,e=new ye;function n(o){i.setFromAxisAngle(_p,Math.atan2(Math.sin(o),_p.y*Math.cos(o))),t.copy(Jh).applyQuaternion(i).negate().add(Jh)}function s(o){return o.applyQuaternion(i).add(t)}function r(o,a=0){return a>=1?o:o.premultiply(a>0?e.identity().slerp(i,1-a):i)}return{rotation:i,offset:t,turn:n,point:s,orient:r}}function va(i,t,e,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+n,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.stageSky={value:t},o.uniforms.stageWeather=e,o.fragmentShader=`
      uniform sampler2D stageSky;
      uniform float stageWeather;
      vec3 reflectedSky(vec3 ray, float mip){
        vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.283185,
                     .5+asin(clamp(ray.y,0.,1.))*.31831);
        vec3 cloud=textureLod(stageSky,uv,mip).rgb;
        return mix(cloud,vec3(.61,.68,.76),min(1.,stageWeather)*.78);
      }
    `+o.fragmentShader.replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}function av(){let i=document.createElement("canvas");i.width=512,i.height=64;let t=i.getContext("2d");t.fillStyle="white",t.font="italic 900 56px sans-serif",t.textBaseline="middle",t.textAlign="center";let e="V E L O C E";t.translate(256,34),t.scale(480/t.measureText(e).width,1),t.fillText(e,0,0);let n=new un(i);return n.anisotropy=2,n}function vp(i,t,e){let n=av();for(let s of[i.carbonFrame,i.rivalFrame]){let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+"-enamel",s.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.bikeInk={value:n};let A=a.vertexShader.includes("attribute float teamPaint;")?"":"attribute float teamPaint;";a.vertexShader=A+`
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
    `)},va(s,t,e,`
      vec3 eye=normalize(vViewPosition);
      vec3 rayBike=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 cloud=reflectedSky(rayBike,3.5);
      vec3 environment=mix(vec3(.045,.05,.055),cloud,smoothstep(.05,.24,rayBike.y));
      float rim=pow(1.-clamp(dot(normal,eye),0.,1.),4.);
      float gloss=.065+.48*rim;
      outgoingLight=mix(outgoingLight,environment*1.65,gloss*base);
    `)}}async function fo(i,t){let e=new Hs;if(t)try{return await e.loadAsync("compact/"+i+".webp")}catch{console.warn("Loading original texture",i)}return e.loadAsync(i+".jpg")}function Xh(i,t,e,n,s,r){let o=e+Number(r),a=i.attributes.position.count/(t*o),c=i.index.array,A=(n.length-1)*(e/s)*6,l=new c.constructor(c.length+a*A);l.set(c);let h=c.length;for(let u=0;u<a;u++)for(let f=1;f<n.length;f++){let p=(u*t+n[f-1])*o,m=(u*t+n[f])*o;for(let d=0;d<e;d+=s){let g=r?d+s:(d+s)%e;l.set(r?[p+d,p+g,m+d,m+d,p+g,m+g]:[p+d,m+d,m+g,m+g,p+g,p+d],h),h+=6}}i.setIndex(new Ht(l,1)),i.setDrawRange(0,c.length),i.userData.shadowStart=c.length,i.userData.shadowIndices=A}function Bp(i){Xh(i.jersey,15,40,[0,1,3,5,7,8,9,10,11,12,13,14],2,!0),Xh(i.bibPanel,9,28,[0,1,2,4,6,7,8],2,!0)}function Ul(i,t,e,n){let s=i.geometry;Xh(s,t,e,n,2,!1);let r=(t-1)*e*6,{shadowStart:o,shadowIndices:a}=s.userData,c;i.onBeforeShadow=()=>{c=s.drawRange.count,s.setDrawRange(o,Math.round(c/r)*a)},i.onAfterShadow=()=>s.setDrawRange(0,c)}import{spectatorZone as cv}from"./summit.js";function Mp(i,t,e){let n=[],s=[],r=[],o=[],a=new _t(11252149),c=[[1063556,16776432,15475772],[1448223,16764705,12522279],[623944,16776432,14427954]].map(_=>_.map(x=>new _t(x))),A=new F;function l(_,x){return new F(x*(t(_)-.24),0,0).applyMatrix4(i(_))}function h(_,x,y,E,I,v,M){A.lerpVectors(_,x,y);let B=E/Math.hypot(x.z-_.z,x.x-_.x);n.push(A.x+(_.z-x.z)*B,A.y+I,A.z+(x.x-_.x)*B),s.push(v.r*M,v.g*M,v.b*M)}function u(_){let x=n.length/3-1;r.push(x-_-1,x-_,x,x-_-1,x,x-1)}let f=[[-.004,1.018,.28],[-.014,1.037,.57],[-.007,1.056,.86],[.011,1.063,1],[.032,1.052,.7]];function p(_,x,y){for(let E=0;E<=1;E++)for(let I=0;I<f.length;I++){let[v,M,B]=f[I];h(_,x,E,y*v,M,a,B),E&&I&&u(f.length)}}function m(_,x,y,E,I,v){let M=.65+.12*Math.sin(I);for(let B=0;B<3;B++)for(let b=0;b<=6;b++){let T=(B+b/6)/3,w=.19+T*1.62,Q=Math.sin(T*27+I)+.45*Math.cos(T*48+I),N=.047*Math.sin(I*5)*(T-.5),U=[[.035,1.063,.82],[.009,1.075,1],[-.023,1.051,.94],[-.032+.008*Q,.86+N,.88],[-.042+.013*Q,1-M+.018*Q+N,.81],[-.044+.013*Q,.986-M+.018*Q+N,.59]];for(let L=0;L<U.length;L++){let[k,G,H]=U[L];h(w<=1?_:x,w<=1?x:y,w<=1?w:w-1,E*k,G,v[E<0?B:2-B],H*(1-.09*Q)),L&&b&&u(U.length)}}}for(let _=-16;_<e;_+=4){if(_>=0&&!cv(_))continue;let x=r.length;for(let y of[-1,1]){let E=Array.from({length:5},(M,B)=>l(_+B,y));for(let M=0;M<4;M++)p(E[M],E[M+1],y);let I=Math.sin(_*39.71+y*7.6)*43831,v=I-Math.floor(I);v<.135&&m(E[1],E[2],E[3],y,_,c[v<.085?0:v<.115?1:2])}o.push({s:_,first:x,end:r.length})}let d=new Dt;d.setAttribute("position",new gt(n,3)),d.setAttribute("color",new gt(s,3)),d.setIndex(r),d.computeVertexNormals();let g=new Yt(d,new ve({side:ie,vertexColors:!0,shininess:36,specular:3422267}));g.receiveShadow=!0,g.frustumCulled=!1;let C;return g.updateRange=_=>{let x=Math.floor(_/4)*4;if(x===C)return;C=x;let y=d.index.count,E=0;for(let I of o)Math.abs(I.s-x)<=48&&(y=Math.min(y,I.first),E=I.end);g.visible=E>y,d.setDrawRange(y,Math.max(0,E-y))},g}function Sp(i,t){let e=[[-.054,.021,6e-4,3420733],[-.05,.021,.001,16777215],[-.045,.021,.004,15745814],[-.023,.021,.006,14759689],[-.019,.021,.006,16773063],[-.012,.021,.006,16774889],[-.01,.021,.006,2237746],[.013,.021,.0055,1383207],[.015,.021,.005,16711134],[.02,.021,.0048,16763926],[.034,.021,.0035,16731922],[.039,.021,.0012,16728598],[.042,.012,.001,16777215],[.045,.012,.001,3290177],[.047,.014,8e-4,16336141],[.054,.014,6e-4,16738090]],n=[],s=[],r=[],o=[[-1,0],[-.85,-.65],[0,-1],[.85,-.65],[1,0],[.85,.65],[0,1],[-.85,.65]];for(let[c,A,l,h]of e){let u=new _t(h);for(let[f,[p,m]]of o.entries()){let d=n.length/3,g=f===7?d-7:d+1;n.push(A*p,c,l*m+85e-5*Math.sin(135*c+p*3)),s.push(u.r,u.g,u.b),d>=8&&r.push(d-8,d,g-8,g-8,d,g)}}let a=i.gelPacket=new Dt;a.setAttribute("position",new gt(n,3)),a.setAttribute("color",new gt(s,3)),a.setIndex(r),a.computeVertexNormals(),t.gelPacket=new ve({vertexColors:!0,shininess:47,specular:5460057})}var sr=new An,Zh=new ye,jh=new ye,wp=new ye,po=new F,lv=[.55,.854,1.157],$h=[.036,.044,.039];function bp(i,t,e,n){let s=t+ +(i.nextFeed?.drink===!1);for(let r=0;r<s;r++)tu(n,r,0,e)}function tu(i,t,e,n){let s=lv[t];Zh.setFromEuler(sr.set(i.pitch,i.twist,i.roll,"ZXY"));let r=$h[t]+e*(.108-$h[t]);return po.set(.161*Math.sin(s),.17*i.torso+r*.5-.004,.131*Math.cos(s)+.023).applyQuaternion(Zh),po.x+=i.sway,po.y+=1.063+i.lift,po.z+=.166-i.shift,jh.copy(Zh).multiply(wp.setFromEuler(sr.set(.08,s,-.06*(t-1),"XYZ"))),n&&eu(n,po,0,0,r/.108),po}function eu(i,t,e,n,s){jh.slerp(wp.setFromEuler(sr.set(1.42,0,0,"XYZ")),e),sr.setFromQuaternion(jh,"XYZ"),i("gelPacket",16777215,t.x,t.y,t.z,1,s*(1-.36*n),1-.77*n,sr.x,sr.y,sr.z)}function Tp(i,t){return t+(1-t)*$h[i]/.108}function Rp(i,t){let e=new DataView(i),n=new Map;if(e.byteLength%8)throw Error("Incomplete tree survey");for(let s=0;s<e.byteLength;s+=8){let r=e.getUint16(s,!0),o=e.getUint16(s+2,!0),a=e.getUint16(s+4,!0),c=t(o,a);if(c==null)continue;let A=Math.floor(o/192)*1e3+Math.floor(a/192);n.has(A)||n.set(A,[]);let l=((Math.imul(o,73856093)^Math.imul(a,19349663))>>>0)/4294967296,h=e.getUint8(s+6)/10,u=Math.min(.92,.13*h);n.get(A).push({s:r,x:o,z:a,y:c-u,height:h+u,width:e.getUint8(s+7)/10,turn:l*Math.PI,flip:l<.5?-1:1,kind:2+Math.floor(l*157)%2,light:.78+.28*(l*33%1)})}return n}async function Dp(){try{let i=await fetch("gardens.bin");if(!i.ok)throw Error(i.status);let t=await i.arrayBuffer();if(t.byteLength%8)throw Error("Truncated survey");return t}catch(i){return console.warn("Village trees unavailable",i),new ArrayBuffer(0)}}function Qp(i,t,e){let n=[],s=[];for(let[A,l]of i)t.has(A)||(s.push([Math.floor(A/1e3),A%1e3,n.length*12,l.length*12]),n.push(...l));if(!n.length)return()=>{};let r=e(n),o=r.geometry,a=o.index,c=a.array.slice();return r.frustumCulled=!1,(A,l)=>{let h=0;for(let[u,f,p,m]of s)Math.abs(u-A)>2||Math.abs(f-l)>2||(a.array.set(c.subarray(p,p+m),h),h+=m);r.visible=h>0,o.setDrawRange(0,h),h&&(a.clearUpdateRanges(),a.addUpdateRange(0,h),a.needsUpdate=!0)}}function Av(i){let t=new Map;for(let e of new Uint32Array(i)){let n=e&4095,s=e>>>12&4095,r=(n>>7)+32*(s>>7);t.has(r)||t.set(r,[]),t.get(r).push(e)}return t}async function Fp(){try{let i=await fetch("crests.bin");if(!i.ok)throw Error(i.status);return Av(await i.arrayBuffer())}catch(i){return console.warn("Using regional grid for crests",i),new Map}}function Lp(i,t,e,n){let s=t.get((e>>7)+32*(n>>7));if(!s)return;let r=4225,o=new Uint16Array(16641),a=i.attributes,c=Object.entries(a).map(([m,d])=>{let g=new d.array.constructor((r+s.length)*d.itemSize);return g.set(d.array),i.setAttribute(m,new Ht(g,d.itemSize)),[g,d.itemSize]});for(let m=0;m<s.length;m++){let d=s[m],g=d&127,C=d>>>12&127,_=g&1,x=(C&1)*((g>>1)+(C>>1)&1?-1:1),y=(g-_+(C-x)*65)/2,E=(g+_+(C+x)*65)/2,I=r+m;o[g+129*C]=I;for(let[M,B]of c)for(let b=0;b<B;b++){let T=(M[B*y+b]+M[B*E+b])*.5;M[B*I+b]=M instanceof Int16Array?Math.round(T):T}let v=(d>>24)*.25;a.position.array[I*3+1]+=v,a.ridgeDelta.array[I*2]-=v*16}let A=i.index.array,l=new Uint16Array(A.length+6*s.length),h=0;function u(m,d,g){l[h++]=m,l[h++]=d,l[h++]=g}function f(m,d){return o[m+d+64*(Math.floor(m/65)+Math.floor(d/65))]}function p(m,d,g,C,_,x){if(!C&&!_&&!x)return u(m,d,g);if(!C||x&&!_)return p(d,g,m,_,x,C);u(m,C,x||g),x?(u(C,d,_),u(_,g,x),u(C,_,x)):_?(u(C,d,_),u(C,_,g)):u(C,d,g)}for(let m=0;m<A.length;m+=3){let d=A[m],g=A[m+1],C=A[m+2];p(d,g,C,f(d,g),f(g,C),f(C,d))}if(h!==l.length)throw Error("Inconsistent crest edges");i.setIndex(new Ht(l,1))}import{wheelRadius as xA}from"./gearing.js";function cn(i,t,e){let n=t*i.itemSize,s=e*i.itemSize,r=i.updateRanges[0];if(r){let o=Math.max(s,r.start+r.count);r.start=Math.min(n,r.start),r.count=o-r.start}else{let o=i.instanceSpan??={start:0,count:0};o.start=n,o.count=s-n,i.updateRanges.push(o)}i.needsUpdate=!0}function nu(i,t){i.instanceMatrix.count!==t&&(Np(i.instanceMatrix,t),Np(i.instanceColor,t))}function Np(i,t){let e=t*i.itemSize,n=new Float32Array(e);n.set(i.array.subarray(0,e)),i.array=n,i.count=t}import{wheelRadius as hv}from"./gearing.js";function uv(i,t,e){return Math.min(.5,Math.max(0,i*t*e/(2*Math.PI*hv)))}function Up(i,t=1){let n=new gi(.05,1,i?16:32).rotateY(Math.PI/2),s=new In(new Float32Array(128/t*3),3,!1,t).setUsage(Je);n.setAttribute("spokeParams",s);let r=new De({transparent:!0,depthWrite:!1,side:ie,forceSinglePass:!0,vertexShader:`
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
      }`}),o=new Pi(n,r,128);o.instanceMatrix.setUsage(Je),o.frustumCulled=!1,o.count=0;let a,c=1/60;function A(u){o.count=0,a==null||u<a?c=1/60:u>a&&(c=u-a),a=u}function l(u,f,p){if(o.count%t===0){let m=o.count/t,d=p?24:20,g=Math.fround(uv(f,c,d));(s.getY(m)!==d||s.getZ(m)!==g)&&(s.setXYZ(m,p?.289:i?.317:.282,d,g),cn(s,m,m+1))}o.setMatrixAt(o.count++,u)}function h(){o.visible=o.count>0,o.visible&&cn(o.instanceMatrix,0,o.count)}return{mesh:o,reset:A,add:l,finish:h}}import{at as go,direction as Pl,shoulder as Pp,clamp as mo,angle as Gp}from"./race.js";function iu(i){return-Math.asin(mo((i.crossSpeed||0)/Math.max(3,i.v),-.38,.38))}function kp(i,t,e){return i===null?t:t+mo(Gp(i-t)*Math.exp(-e*16),-.024,.024)}function zp(i,t,e){let n=mo(i,-.48,.48)+(t||0);return mo(Math.atan2(.54*Math.sin(n),e),-.085,.085)}var _s=i=>{let t=mo(i,0,1);return t*t*(3-2*t)};function Op(i,t){return t<-.65||t>4?0:_s((i+4.5)/2.5)*_s((3-i)/2)*_s((t+.18)/.7)*_s((4-t)/1.35)}function Hp(){let i=new F,t=0,e=0;return function(s,r,o){if(r.camera!=="track")return t=0,0;let{p:a,group:c}=r,A=a.s,l=!t,h=0,u=0;for(let Q of c){if(Q===a||Q.finish)continue;let N=Q.s-A;if(N<-6||N>3)continue;let U=Q.x-a.x;t<=0&&(h=Math.max(h,Op(N,-U))),t>=0&&(u=Math.max(u,Op(N,U)))}l&&(t=h-u>=a.x*.38?1:-1);let f=Math.max(0,Pp(A)-.68-t*a.x),p=Math.abs(Gp(Pl(A+5)-Pl(A-5))),m=Math.max(t===1?u:h,_s((2.6-f)/2.2),_s((p-.21)/.72)),d=l?1:1-Math.exp(-o*(m>e?10:2.4));if(e+=(m-e)*d,r.rear)return 0;let g=_s((1.05-s.aspect)/.65),C=2.75+g*1.28+.82*e,_=t*Math.min(f,2.68)*(1-.89*e),x=Math.sqrt(C*C-_*_),y=Math.max(0,A-x),E=Pl(y),I=Pp(y)-.61,v=mo(a.x+_,-I,I),M=x-(A-y);s.position.set(go(y,0)+v*Math.cos(E)+M*Math.sin(E),go(y)+1.23+1.64*e,go(y,1)-v*Math.sin(E)+M*Math.cos(E));let B=Pl(A),b=.32*(1-g)*(1-e);i.set(go(A,0)+a.x*Math.cos(B)-b*Math.sin(B),go(A)+.91+.31*e,go(A,1)-a.x*Math.sin(B)-b*Math.cos(B));let T=Math.hypot(s.position.x-i.x,s.position.z-i.z),w=_s((2.85-T)/1.9);return s.position.y+=2.65*w,i.y-=.36*w,s.lookAt(i),t}}import{at as su,direction as fv,roadSlope as dv}from"./race.js";function Ba(i,t,e,n,s=su(e,0),r=su(e,1)){let o=fv(e);i[t]=s+n*Math.cos(o),i[t+1]=su(e),i[t+2]=r-n*Math.sin(o),i[t+3]=o}function Ma(i,t,e,n,s=0,r=dv(n),o=0){i.position.fromArray(t,e),i.rotation.set(Math.atan(r),t[e+3]+s,o,"YXZ"),n<0&&i.translateZ(-n)}function Vp(i,t,e,n){let s=i||-32,r=(i+160-s)/2+1,o=new Float64Array(r*17);function a(l){let h=(l-s)/2;return Number.isInteger(h)&&h>=0&&h<r?h*17:-1}function c(l){let h=a(l);if(h<0)return e(l);if(o[h+15])return t.fromArray(o,h);let u=e(l);return u.toArray(o,h),u}function A(l){let h=a(l);return h<0?n(l):o[h+16]||=n(l)}return{frame:c,edge:A}}import{at as ru,direction as pv,roadSlope as gv}from"./race.js";var Es=65040,Ol=pv(65e3),Gl=24,Kp=(Math.PI+Ol)*Gl,Yp=gv(65e3);function Wp(i,t,e=0,n=0,s=0){let r=Ol-Math.min(t,Kp)/Gl,o=Math.max(0,t-Kp),a=Math.max(0,t-22),c=Yp*(t-t*t/48)-.0014*a*a,A=Yp*(1-t/24)-.0028*a;i.position.set(ru(65e3,0)+Gl*(Math.cos(Ol)-Math.cos(r))+e*Math.cos(r),ru(65e3)+c,ru(65e3,1)+Gl*(Math.sin(r)-Math.sin(Ol))+o-e*Math.sin(r)),i.rotation.set(Math.atan(A),r+s,n,"YXZ"),i.updateMatrix()}function qp(i,t,e){let n=Math.min(1,Math.max(0,(t-(Es-8))/8));i.y+=(e-i.y-.18)*n*n*(3-2*n)}import{gears as ou}from"./gearing.js";function Jp(){let i=-1;return(t,e,n,s,r,o)=>{let a=1/0,c=-1;for(let A of t){if(A===e||!r[A.id])continue;let l=(A.s-e.s)*n;if(l>3.3+(i===A.id?.4:0))continue;let h=A.x-e.x-s*.68,u=l+(o?o.bike[A.id]:.27*h*h)-(i===A.id?.62:0);u<a&&(a=u,c=A.id)}return i=c,c}}function Xp(i,t,e,n,s){let r=i.carbonFrame,o=new Dt,a=ou.map((d,g)=>i.driveChain.userData.select(g));a.push(i.driveChain);let c=r.attributes.position.count,A=c+Math.max(...a.map(d=>d.attributes.position.count)),l=["position","normal"];for(let d of[...l,"color"]){let g=new Float32Array(A*3);g.set(r.attributes[d].array),o.setAttribute(d,new Ht(g,3))}let h=o.attributes.color,u=new Uint8Array(A);u.set(r.attributes.teamPaint.array),o.setAttribute("teamPaint",new Ht(u,1));for(let d=c;d<A;d++)h.setXYZ(d,.37,.4,.45);let f=r.index.count,p=new Uint16Array(f+Math.max(...a.map(d=>d.index.count)));p.set(r.index.array),o.setIndex(new Ht(p,1)),o.userData.shadowIndices=f;let m=-1;o.userData.setGear=d=>{let g=ou[d]?d:ou.length;if(m===g)return;m=g;let C=a[g],_=n[g]??s;for(let x=0;x<l.length;x++){let y=l[x],E=o.attributes[y];E.array.set(_[x],e*3),E.array.set(C.attributes[y].array,c*3),E.clearUpdateRanges(),E.addUpdateRange(e*3,(A-e)*3),E.needsUpdate=!0}for(let x=0;x<C.index.count;x++)p[f+x]=c+C.index.array[x];o.index.clearUpdateRanges(),o.index.addUpdateRange(f,C.index.count),o.index.needsUpdate=!0,o.setDrawRange(0,f+C.index.count)},o.userData.setGear(),i.rivalFrame=o,t.rivalFrame=Sa(t.carbonFrame)}function Sa(i){let t=i.clone();return t.onBeforeCompile=e=>{e.vertexShader=`attribute float teamPaint;
`+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = mix(color.rgb, instanceColor.rgb, teamPaint);
    `)},t}var Zp=new Map;function yi(i){let t=Zp.get(i);return t||(t=new _t(i),Zp.set(i,t)),t}function jp(i,t,e){let n=t*3;return i[n]===Math.fround(e.r)&&i[n+1]===Math.fround(e.g)&&i[n+2]===Math.fround(e.b)}function $p(i,t,e){let n=yi(e);i.instanceColor&&jp(i.instanceColor.array,t,n)||(i.setColorAt(t,n),cn(i.instanceColor,t,t+1))}function t0(i,t,e){let n=yi(e);jp(i.array,t,n)||(i.setXYZ(t,n.r,n.g,n.b),cn(i,t,t+1))}function au(i,t,e){i.array[t]!==e&&(i.setX(t,e),cn(i,t,t+1))}import{unpack as _v}from"./packed.js";var mv=["ALLEZ","17","AUPA","V\xC9LOCE","VAMOS","BRAVO","COURAGE","\u2665"],e0=new Map;for(let[i,t]of[[15e3,0],[37e3,3],[65e3,5]])[12,28,46,74,112,130,162,206,238,294,348,388,458,508,594,694,812,924].forEach((n,s)=>{let r=s===0?0:s===1?1:(s*5+t)%8,o=r===1||r===7?s%2===1?1.34:-1.1:.32*Math.sin(n),a=r===1||r===7?3.3:5.6;for(let c=-2;c<=2;c++)e0.set(i-n+2*c,{row:r,offset:o,width:a,j:c})});function n0(i,t,e){let n=e0.get(t);n?i.push(.5+(e-n.offset)/n.width,1-(n.row+.5-n.j*.25)/8,Math.abs(n.j)===2?0:1):i.push(0,0,0)}var Iv={A:"031023 0222",B:"0300102111221303 0111",C:"20000323",E:"20000323 0111",G:"200003232212",L:"000323",O:"100003232010",P:"0300202101",R:"0300202101 1123",S:"200001212303",U:"00032320",V:"001320",M:"0300112023",Z:"00200323",1:"011013 0323",7:"002003","\u2665":"13010011202113"},Io={value:null};function i0(){if(Io.value)return;let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d"),e=1729,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;t.lineCap="round",t.lineJoin="round",mv.forEach((r,o)=>{let a=["#fffcde","#fbd322","#f7f7e7","#ffe04d","#fff2c4","#ffffff","#fffcea","#fb4051"][o],c=Math.min(104,446/r.length);t.save(),t.translate(256,64+128*o),t.transform(1,.035*(o%3-1),-.12,1,0,0),[...r].forEach((A,l)=>{t.save(),t.translate((l-(r.length-1)/2)*c,(n()-.5)*7),t.rotate((n()-.5)*.12);let h=Iv[A==="\xC9"?"E":A].split(" ");for(let u=0;u<5;u++){t.lineWidth=u===0?12:3+n()*6,t.globalAlpha=u===0?.68:.39,t.strokeStyle=a;for(let f of h){t.beginPath();for(let p=0;p<f.length;p+=2){let m=(+f[p]-1)*c*.315+(n()-.5)*6,d=(+f[p+1]-1.5)*22+(n()-.5)*5;t.lineTo(m,d)}t.stroke()}A==="\xC9"&&(t.beginPath(),t.moveTo(-5,-42),t.lineTo(6,-53),t.stroke())}t.restore()}),t.restore()}),t.globalAlpha=1,t.globalCompositeOperation="destination-out";for(let r=0;r<16e3;r++)t.globalAlpha=.24+n()*.65,t.fillRect(n()*512,n()*1024,n()*3+.4,n()*1.7+.5);let s=new un(i);s.colorSpace=pe,s.anisotropy=2,Io.value=s}var s0=`
uniform sampler2D chalkMap;
varying vec3 vChalk;
vec3 roadPaint(vec3 base,float grain){
  if(vChalk.z<=.001 || vChalk.x<0. || vChalk.x>1.) return base;
  vec4 pigment=texture2D(chalkMap,vChalk.xy);
  float opacity=pigment.a*min(1.,vChalk.z*1.8)*clamp(.42+2.1*grain,.40,.91);
  return mix(base,pigment.rgb,opacity);
}
`;import{at as cu,direction as Cv,section as xv,verge as r0}from"./race.js";var o0=[0,.208,.472,.697,1],Co=[-20,15,14],ys=96,vs=1024,lu=407,Yi=12;function a0(i,t,e){let n=xv(i),s=r0[n+(t>0?2:0)];if(i<460||i>=65e3||s<2)return;let r=(Math.imul(i+t,2654435761)^2870858611)>>>0,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(r0[n+5]===1&&o()>.3)return;let a=i+(o()-.5)*3.1,c=Cv(a),A=t*(6.65+o()*7.5),l=cu(a,0)+A*Math.cos(c),h=cu(a,1)-A*Math.sin(c);if(!Ip(a,l,h))return;let u=s===4?Math.floor(o()*2):s===3?2+Math.floor(o()*2):Math.floor(o()*4),f=7.6+o()*10.5,p=f*((u<2?.41:.54)+.24*o()),m=o()*Math.PI;return{s:a,x:l,z:h,y:(e(l,h)??cu(a))-.9,kind:u,height:f,width:p,turn:m,flip:o()<.5?-1:1,light:.69+o()*.31,warmth:o()}}function c0(i,t=new Map){for(let e=0;e<i.length;e+=2403)t.set(i[e]*1e3+i[e+1],e+2);return(e,n)=>{let s=Math.floor(e/192),r=Math.floor(n/192),o=t.get(1e3*s+r);if(o===void 0)return null;let a=(e-s*192)/4,c=(n-r*192)/4;return o+=Math.floor(a)+49*Math.floor(c),a%=1,c%=1,((1-c)*((1-a)*i[o]+a*i[o+1])+c*((1-a)*i[o+49]+a*i[o+50]))/20}}var Au=`
attribute vec2 roadPlace; attribute vec3 chalkPlace; varying vec3 vChalk;
varying vec2 canopyUV;
varying float pavementMetres;
`,hu=`
vChalk=chalkPlace;
pavementMetres=uv.y*5.;
canopyUV=roadPlace*vec2(1./${Yi}.,1./640.)+vec2(.5,0.);
`,uu=s0+`
varying vec2 canopyUV;
varying float pavementMetres;
uniform sampler2D forestShade;
float canopyCover(){
  float trees=texture2D(forestShade,canopyUV,.32).r;
  #ifdef RIDER_MASK
    return max(trees,riderCover());
  #else
    return trees;
  #endif
}
`;async function l0(){try{let i=new Uint8Array(await _v("canopy.bin")),t=ys*vs*lu/8;if(i.length<=t||(i.length-t)%2403!==0)throw Error("Incomplete shade data");return{bits:i.subarray(0,t),ground:i.subarray(t)}}catch(i){return console.warn("Roadside shade unavailable",i),null}}function A0(i,t){let e=t>=4*vs?1:2,n=ys*vs/e,s=new Uint8Array(n*4),r=new Re(s,ys,vs*4/e,He);r.wrapT=Oe,r.generateMipmaps=!0,r.magFilter=ce,r.minFilter=Fe,r.needsUpdate=!0;let o=[-2,-2,-2,-2],a;return{map:r,verge(c,A){if(!i||Math.abs(A)>=Yi/2||c<1||c>=65e3)return 0;let l=Math.floor((A/Yi+.5)*ys),h=Math.floor(c*vs/160),u=0;for(let f=-4;f<=4;f+=2){let p=(h+f)*ys+l;u+=i[p>>3]>>(p&7)&1}return u*.2*Math.min(1,Yi/2-Math.abs(A))},update(c){if(!(!i||c===a)){a=c;for(let A=c-1;A<=c+2;A++){let l=A&3;if(o[l]===A)continue;o[l]=A;let h=l*n;if(A<0||A>=lu)s.fill(0,h,h+n);else for(let u=0;u<vs;u+=e){let f=(A*vs+u)*ys/8;for(let p=0;p<ys/8;p++){let m=i[f++];for(let d=0;d<8;d++)s[h++]=(m>>d&1)*255}}r.needsUpdate=!0}}}}}var fu=oe.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"directLight.color *= min(treeLight, ($1));").replace("getDirectionalLightInfo( directionalLight, directLight );",`
 getDirectionalLightInfo( directionalLight, directLight );
 #if !defined(USE_SHADOWMAP) || NUM_DIR_LIGHT_SHADOWS == 0
   directLight.color *= treeLight;
 #endif`);function h0(i,t){i.uniforms.chalkMap=Io,i.uniforms.forestShade={value:t},i.vertexShader=Au+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+hu),i.fragmentShader=uu+i.fragmentShader.replace("#include <lights_fragment_begin>",`float treeLight=1.-canopyCover()*(weather>.5 ? .32 : .89);
`+fu)}import{at as xo,direction as Ev,roadSlope as yv}from"./race.js";function vv(i,t=new ne){let e=Ev(i),n=Math.cos(e),s=Math.sin(e),[r,o,a]=Co;return t.set(n,-s,r,xo(i,0),0,yv(i),o,xo(i),-s,-n,a,xo(i,1),0,0,0,1).invert()}function u0(i,t){let e=new ne,n=new F,s=new Float32Array(18),r={leafProjection:{value:e},leafMap:{value:i},leafCentre:{value:0},leafStrength:{value:0},leafOffsets:{value:s}};function o(A,l){if(vv(A,e),r.leafCentre.value=A,r.leafStrength.value=l?.31:.89,!t)for(let h=0;h<9;h++){let u=(h-4)*4,f=A+u;if(f<0||f>65e3){s[h*2]=s[h*2+1]=0;continue}n.set(xo(f,0),xo(f),xo(f,1)).applyMatrix4(e),s[h*2]=n.x,s[h*2+1]=n.y-u}}let a=new WeakSet;function c(A){if(a.has(A)||!A||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial))return;a.add(A);let l=A.onBeforeCompile,h=A.customProgramCacheKey();A.customProgramCacheKey=()=>h+(t?"-leaf-fast":"-leaf"),A.onBeforeCompile=function(u,f){l.call(this,u,f),Object.assign(u.uniforms,r),u.vertexShader=`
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
        leafCoords=vec3(.5+roadXY.x/${Yi}.,(mod(leafCentre,640.)+roadXY.y)/640.,
          1.-smoothstep(${t?"5.,10.":"9.,15."},abs(roadXY.y)));
      `),u.fragmentShader=`
        varying vec3 leafCoords;
        uniform sampler2D leafMap;
        uniform float leafStrength;
      `+u.fragmentShader.replace("#include <lights_fragment_begin>",`
        float treeLight=1.;
        if(leafCoords.z>0.)treeLight-=leafStrength*leafCoords.z*textureLod(leafMap,leafCoords.xy,${t?"1.35":"0.95"}).r;
        ${fu}
      `)}}return{attach:c,update:o}}import{spectatorZone as Bv}from"./summit.js";var f0=[["ALLEZ","17 !","#f7e4be","#212932","#c52525"],["AUPA","!","#f7f1e4","#067751","#db2829"],["VIVE LE","V\xC9LO","#fad440","#152645","#152645"],["VAMOS","\u2665","#ddc392","#a22b23","#b7201c"],["ALLEZ","V\xC9LOCE","#fffbeb","#17479b","#d62826"],["L\xC2CHE","RIEN !","#d7b682","#202021","#202021"]],wa={value:null},_o={value:0},Eo={value:1};function d0(){if(wa.value)return;let i=document.createElement("canvas");i.width=512,i.height=576;let t=i.getContext("2d"),e=93,n=()=>(e=Math.imul(e,16807)>>>0)/4294967296;f0.forEach(([s,r,o,a,c],A)=>{t.save(),t.translate(256*(A%2),192*Math.floor(A/2)),t.beginPath(),t.rect(0,0,256,192),t.clip(),t.fillStyle=o,t.fillRect(0,0,256,192);for(let l=0;l<256;l+=3)t.fillStyle="rgba(69,45,17,"+n()*.085+")",t.fillRect(l,0,1,192);t.lineWidth=4,t.strokeStyle=a,t.strokeRect(10,10,236,172);for(let[l,h]of[s,r].entries()){let u=Math.min(63,210/h.length);t.textAlign="center",t.fillStyle=l===0?a:c,t.font="italic 900 "+(l?83:74)+"px Arial";for(let[f,p]of[...h].entries())t.save(),t.translate(128+u*(f-(h.length-1)/2),78+l*78+n()*7),t.rotate((n()-.5)*.16),t.fillText(p,0,0,u*.98),t.restore()}t.restore()}),wa.value=new un(i),wa.value.colorSpace=pe}function p0(i,t,e,n,s){let{pos:r,uv:o,wind:a,colors:c,indices:A}=i,l=new F;for(let h=t;h<e;h+=4){let u=Math.floor(h/32),f=u%2?-1:1;if(h%32!==20||!Bv(h)||h<14480||u%4===0)continue;let p=Math.min(...[15e3,37e3,65e3].map(x=>Math.abs(h-x)));if(p<8||[100,200,300,500].some(x=>Math.abs(x-p)<6))continue;let m=n(h),d=(u*5+Math.floor(u/5))%f0.length,g=2.31+.14*Math.sin(u*37),C=.15*Math.sin(u*11),_=f*(s(h)+.81);for(let x of[!1,!0]){let y=r.length/3;for(let E=0;E<4;E++){let I=E%2,v=Math.floor(E/2),M=(I-.5)*(x?1.08:.043),B=x?(v-.5)*.65:-1.19+v*.93,b=M*Math.cos(C)-B*Math.sin(C);l.set(_+.84*b,g+B*Math.cos(C)+M*Math.sin(C),f*.54*b+(x?.025:0)).applyMatrix4(m),r.push(...l.toArray()),c.push(...x?[.93,.91,.86]:[.26,.15,.07]),a.push(x?2:3,h,0,0),o.push((d%2+.017+.966*I)/2,(2-Math.floor(d/2)+.018+.964*v)/3)}A.push(y,y+1,y+2,y+2,y+1,y+3)}}}import{spectatorZone as Mv}from"./summit.js";var Kn={value:0},Wi={value:0},m0=new je({side:ie,vertexColors:!0});m0.onBeforeCompile=i=>{d0(),i.uniforms.signMap=wa,i.uniforms.passing=_o,i.uniforms.motion=Eo,i.fragmentShader=`varying vec3 card; uniform sampler2D signMap;
`+i.fragmentShader.replace("#include <map_fragment>",`
    if(card.z>.5){
      diffuseColor.rgb*=gl_FrontFacing?texture2D(signMap,card.xy).rgb:vec3(.42,.29,.17);
    }
  `),i.uniforms.flagTime=Kn,i.uniforms.courseWind=Wi,i.vertexShader=`uniform float flagTime,courseWind,passing,motion; varying vec3 card; attribute vec4 wind;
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
 `)};var Sv=[[!1,1195690,16777215,15086656],[!1,1053466,16765740,15740468],[!0,12065578,16762903,12065578,[0,.25,.75,1]],[!1,35928,16777215,14558260],[!0,12984886,16777215,1653648],[!0,1053466,13639976,16762916]],g0=[0,1,0,2,0,3,0,0,4,2,0,5,0];function wv(i){return Sv[g0[i%g0.length]]}function I0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=new F;for(let u=t;u<e;u+=4){let f=Math.floor(u/32);if(!Mv(u)||u%32!==4*((f*7+3)%5))continue;let p=f%2?1:-1,m=n(u),d=p*(s(u)+.48),g=new F(d,0,0).applyMatrix4(m),C=3.61+.43*Math.sin(f*43),_=wv(f),x=_[0],y=x?2:4,E=x?12:6,I=_[4]||[0,1/3,2/3,1];i.shape("bar",12764871,d,C/2,0,.021,C,.021);for(let v=0;v<3;v++){let M=new _t(_[1+v]);for(let B=0;B<=E;B++)for(let b=0;b<=y;b++){let T=x?B/E:(v+B/E)/3,w=x?I[v]+(I[v+1]-I[v])*b/y:b/y,Q=r.length/3;l.set(d+p*T*1.47,C-.04-.96*w-.25*T*T,.36*T+.09*Math.sin(9*T)*T).applyMatrix4(m),r.push(l.x,l.y,l.z),o.push(T,w),a.push(p,f%19,g.x,g.z),c.push(M.r,M.g,M.b),B&&b&&A.push(Q-y-2,Q-1,Q,Q-y-2,Q,Q-y-1)}}}if(p0({pos:r,uv:o,wind:a,colors:c,indices:A},t,e,n,s),!r.length)return;let h=new Dt;for(let[u,f,p]of[["position",r,3],["uv",o,2],["wind",a,4],["color",c,3]])h.setAttribute(u,new gt(f,p));h.setIndex(A),i.add(new Yt(h,m0))}var C0=[[34,78,127,172,214,268,317,366,413,458,506,554,612,639,685,730,769,822,862],[68,123,177,221,273,340,385,432,475,530,586,628,680,726,773,822,877]].map(i=>i.map(t=>t/900));function x0(i){Object.assign(i.uniforms,{raceStation:_o,cheersEnabled:Eo,cheerTime:Kn}),i.vertexShader=`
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
  `)}function E0(i){i.vertexColors=!0,i.onBeforeCompile=x0,i.map.anisotropy=4;let t=new Kr({depthPacking:yh,map:i.map,alphaTest:i.alphaTest,side:ie});return t.onBeforeCompile=x0,t}var Un=i=>{let t=Math.sin(i*128.51+2.3)*39471.35;return t-Math.floor(t)};function y0(i,t,e,n,s){let r=[],o=[],a=[],c=[],A=[],l=[],h=new F;function u(p,m,d,g,C,_){let x=r.length/3,y=C0[i],E=new _t(16774893),I=y.length;for(let v=0;v<=2*I;v++){let M=v>>1,B=!(v%2),b=B?M===0?0:M===I?1:(y[M-1]+y[M])/2:y[M],T=p+8*(g?1-b:b),w=_*31+M,Q=B?w-1:w,N=(Un(w)+Un(Q))*.5,U=C?.022:.057,L=C?-.095:.28+d*.66,k=(d?.24:0)+.1*N,G=n(T),H=s(T)+L,q=6.28*Un(w+152);for(let Z of[0,.37,1]){let it=U*(B?.38:-(.52+N*.48)),K=m*it*(Z===0?.45:1);A.push(G.elements[0]*K,G.elements[2]*K),h.set(m*H,0,0).applyMatrix4(G),r.push(h.x,h.y+.68+k+2.12*Z,h.z),a.push(b,Z);let P=(d?.63:.96)*(B?.91:1)*(Z===0?.43:1)*(.88+.16*Un(w+89));o.push(E.r*P,E.g*P,E.b*P),c.push(T,q,Z===0?0:Z===1?1.27:.75,6.28*Un(Q+152))}}l.push({first:x,s:p,columns:2*I})}function f(){if(!l.length)return;let p=new Dt;for(let[C,_,x]of[["position",r,3],["uv",a,2],["color",o,3],["reaction",c,4],["relief",A,2]])p.setAttribute(C,new gt(_,x));let m=new Ht(new Uint16Array(l.length*2*C0[i].length*12),1).setUsage(Je);p.setIndex(m);let d=new Yt(p,t);d.customDepthMaterial=e,d.frustumCulled=!0;let g;return d.updateCrowd=C=>{let _=Math.floor(C/8);if(g===_)return;if(g!==void 0&&!l.some(({s:E})=>Math.abs(E/8-g)<=5!=Math.abs(E/8-_)<=5)){g=_;return}g=_;let x=0,y=m.array;for(let{first:E,s:I,columns:v}of l){let M=Math.abs(I/8-_)<=5,B=M?v:8;for(let b=0;b<B;b++){let T=E+3*Math.round(b*v/B),w=E+3*Math.round((b+1)*v/B),Q=M?1:2;for(let N=0;N<2;N+=Q)y[x++]=T+N,y[x++]=w+N,y[x++]=w+N+Q,y[x++]=T+N,y[x++]=w+N+Q,y[x++]=T+N+Q}}p.setDrawRange(0,x),m.clearUpdateRanges(),m.addUpdateRange(0,x),m.needsUpdate=!0},d}return{add:u,finish:f}}var _0=[[9,316,5,411],[324,631,5,411],[639,949,6,411],[954,1252,6,411],[2,311,424,832],[320,629,421,832],[639,943,423,832],[953,1251,425,832],[6,318,844,1248],[337,621,844,1248],[637,946,842,1248],[958,1250,844,1248]];function v0(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=[],A=[],l=new F;function h(f,p){let m=f/8+p*113,d=c.length,g=3+Math.floor(Un(m)*3),C=_0.map((x,y)=>y);for(let x=C.length-1;x>0;x--){let y=Math.floor(Un(f*3+x)*(x+1));[C[x],C[y]]=[C[y],C[x]]}let _=.65+Un(m+159)*1.3;for(let x=0;x<g;x++){let y=C[(p<0?0:6)+x],[E,I,v,M]=_0[y],B=m*29+x,b=f+_+x*.78+(x>=2?1.32:0)+.11*Un(B),T=t(b),w=e(b),Q=.89+.17*Un(B+99),N=Q*(I-E)/(M-v),U=.42+.21*Un(B+9),L=6.28*Un(B+88),k=p<0,G=n.length/3;for(let H=0;H<3;H++){let q=H*.5,Z=(q-.5)*N;for(let it=0;it<3;it++){let K=it*.5,P=.07+p*Z*U+(H===1?-.046:.042)-.037*K;l.set(p*(w+P),0,p*Z*Math.sqrt(1-U*U)).applyMatrix4(T),n.push(l.x,l.y+.84+Q*K,l.z),s.push((E+(I-E)*(k?1-q:q))/1254,1-(M-(M-v)*K)/1254);let z=[.35,.92,1.03][it]*(H===1?1:.85)*(.86+.14*Un(B+75));r.push(z,z*.96,z*.91),o.push(0,0);let tt=[1,7,8].includes(y);if(a.push(b,L,K*(tt?.23:1.05),L+.4),H&&it){let X=G+3*H+it;c.push(X-4,X-1,X,X-4,X,X-3)}}}}A.push({s:f,first:d,end:c.length})}function u(){if(!A.length)return;let f=new Dt;for(let[d,g,C]of[["position",n,3],["uv",s,2],["color",r,3],["relief",o,2],["reaction",a,4]])f.setAttribute(d,new gt(g,C));f.setIndex(c);let p=new Yt(f,i);p.customDepthMaterial=i.userData.cheerDepth;let m;return p.updateCrowd=d=>{let g=Math.floor(d/8)*8;if(m===g)return;m=g;let C=f.index.count,_=0;for(let x of A)Math.abs(x.s-g)<=64&&(C=Math.min(C,x.first),_=x.end);p.visible=_>C,f.setDrawRange(C,Math.max(0,_-C))},p}return{add:h,finish:u}}import{frontGrid as wB}from"./start-grid.js";function B0(i,t){let e=i<2,n=i===2,s=1359+733*i,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=[],a=[],c=[],A=[],l=(x,y,E)=>new F(x,y,E),h=(x,y,E)=>l(Math.cos(x)*y,E,Math.sin(x)*y);function u(x,y,E,I,v=1){o.push(x.x,x.y,x.z),c.push(y,1-E),a.push(I,I*v,I*(v===1?1.04:.85))}let f=n?.75:.5;function p(x,y,E,I,v){let M=y.clone().sub(x).normalize(),B=M.clone().cross(l(0,0,1)).normalize(),b=M.clone().cross(B);for(let T=0;T<=v;T++){let w=T/v*2*Math.PI,Q=B.clone().multiplyScalar(Math.cos(w)).addScaledVector(b,Math.sin(w)),N=(n?.66:1.22)*(.56+.73*Math.max(0,Q.x*.62-Q.z*.78)),U=f+.011+.228*T/v,L=o.length/3;u(x.clone().addScaledVector(Q,E),U,.99,N*.71),u(y.clone().addScaledVector(Q,I),U,.52,N),T&&A.push(L-2,L,L-1,L,L+1,L-1)}}let m=l(0,-.015,0),d=l(e?.012:.048,e?.975:.83,e?0:.014);p(m,d,n?.017:.024,.004,t?5:8);function g(x,y,E,I,v,M,B){let b=y.clone().sub(x).normalize(),T=h(I+Math.PI*.5,E,0).applyAxisAngle(b,v),w=M%2*.5+.008,Q=w+.484,N=M===2?.508:.008,U=N+.484,L=o.length/3,k=r()>.5;for(let[G,H,q,Z]of[[x,-1,U,.56],[x,1,U,.64],[y,-1,N,1],[y,1,N,1.14]])u(G.clone().addScaledVector(T,H),k===(H===1)?w:Q,q,B*Z,e?1.04:.98);A.push(L,L+1,L+2,L+2,L+1,L+3)}let C=e?t?36:55:t?30:46;for(let x=0;x<C;x++){let y=(x+r()*.77)/C,E=x*2.39996+r()*.52,I=e?(i===0?.135:.265)+y*(i===0?.82:.69):.23+y*.55,v=m.clone().lerp(d,I/d.y),M=(.8+.29*r())*(e?.5*(1-.91*y):.54*Math.sqrt(1-(y-.34)**2*1.7)),B=e?.015+.08*r()+.07*y:.055+.2*r()+.064*y,b=v.clone().add(h(E,M,Math.min(1.014-I,B))),T=v.distanceTo(b),w=1+.23*Math.sin(x*7.82+i),Q=(e?.43:.39)*T*(t?1.18:1)*w,N=e?0:n?1:2,U=(e?1.52:1.12)*(.58+.6*y)*(.84+r()*.4);x%(t?5:3)===0&&p(v,v.clone().lerp(b,.67),e?.006:.011,.002,t?3:4);let L=(r()-.5)*1.45;g(v,b,Q,E,L,N,U),(!t||x%3!==0)&&g(v,b,Q*.9,E,L+1.44,N,U*.9)}let _=new Dt;for(let[x,y,E]of[["position",o,3],["uv",c,2],["color",a,3]])_.setAttribute(x,new gt(y,E));return _.setIndex(A),_.computeVertexNormals(),_.computeBoundingSphere(),_}function M0(i,t){let e=new je({map:i,vertexColors:!0,side:ie,alphaTest:.245});return e.onBeforeCompile=n=>{n.vertexShader=`uniform float weather;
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
      transformed.xz += habit*.145*crownHeight*crownHeight;`),t||(n.uniforms.treeTime=Kn,n.uniforms.crosswind=Wi,n.vertexShader=`uniform float treeTime,crosswind;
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
        `))},e.customProgramCacheKey=()=>t?"staticCrown":"windCrown",e}function S0(i){i.onBeforeCompile=t=>{t.vertexShader=`varying float groveSide;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      groveSide = float(gl_VertexID & 1)*2.-1.;`),t.fragmentShader=`varying float groveSide;
`+t.fragmentShader.replace("#include <alphatest_fragment>",`float edge = min(1.-abs(groveSide), 1.8*(1.-vMapUv.y));
      float leafLight = clamp(diffuseColor.g*4.,0.,1.);
      diffuseColor.a *= smoothstep(.0,.18-.13*leafLight,edge);
      #include <alphatest_fragment>`)}}function w0(){let e=new Float32Array(131072);function n(o,a,c,A,l,h,u){let f=Math.abs(c);for(let p=0;p<=f;p++){let m=p/f,d=o+Math.sign(c)*p,g=a+A*m+l*4*m*(1-m),C=h*(1-.53*m),_=u*Math.sin(Math.PI*m)**.7;for(let x=Math.max(0,Math.floor(g-C*3));x<=Math.min(255,g+C*3);x++){let y=(x-g)/C;e[x*512+d]+=_*(1-1.65*y*y)*Math.exp(-y*y)}}}for(let o of[-1,1]){let a=256+o*111;for(let[c,A,l,h,u,f]of[[14,77,29,9,4,.95],[32,47,21,6,2,.95],[60,66,9,6,5,.85],[85,48,6,5,2.5,.78],[99,88,15,7,3.7,1.04],[117,72,14,5,2,1.3],[137,83,2,6,3,1.35],[143,75,-1,7,1.6,.86],[159,93,-3,4,2,1.15],[205,67,14,6,3,1.4],[236,88,-2,-6,2,1.2]])n(a,c+o*3,-o*A,l+o*6,h,u,f)}for(let o of[151,221,291])n(o,169,70,0,3,1.4,1.65),n(o,176,70,0,6,4,.84);let s=new Uint8Array(512*256*4);for(let o=0;o<e.length;o++){let a=(e[o-1]||0)-(e[o+1]||0),c=(e[o+512]||0)-(e[o-512]||0),A=127/Math.hypot(2,a,c);s[o*4]=128+a*A,s[o*4+1]=128+c*A,s[o*4+2]=128+2*A,s[o*4+3]=255}let r=new Re(s,512,256);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Fe,r.magFilter=ce,r.needsUpdate=!0,r}function b0(i){let t=document.createElement("canvas");t.width=1024,t.height=768;let e=t.getContext("2d"),n=s=>"#"+s.toString(16).padStart(6,"0");return i.forEach(([s,r,o],a)=>{e.save(),e.translate(a%4*256,Math.floor(a/4)*128),e.beginPath(),e.rect(0,0,256,128),e.clip(),e.fillStyle=n(r),e.fillRect(0,0,256,128),e.fillStyle=n(o),e.fillRect(0,0,256,a%3===1?40:12),e.fillRect(0,16,256,3),a%3===2&&e.fillRect(0,53,256,27);for(let A of[64,192])e.save(),e.translate(A,67),e.rotate(Math.PI),e.fillStyle=n(a%3===2?r:o),e.font="italic 900 19px Arial",e.textAlign="center",e.fillText(s,0,6,84),e.fillRect(-20,11,40,2),e.restore();for(let A of[12,18,94]){e.strokeStyle="#0b122949",e.lineWidth=2,e.beginPath(),e.moveTo(0,A),e.lineTo(256,A),e.stroke(),e.fillStyle="#ffffff69";for(let l=0;l<256;l+=4)e.fillRect(l,A+1,2,1)}for(let A=0;A<256;A+=5)e.fillStyle="#ffffff0d",e.fillRect(A,0,1,128);let c=e.createLinearGradient(0,0,0,128);c.addColorStop(0,"#080d2544"),c.addColorStop(.17,"#00000000"),c.addColorStop(.48,"#ffffff14"),c.addColorStop(.8,"#11132516"),c.addColorStop(1,"#11132565"),e.fillStyle=c,e.fillRect(0,0,256,128),e.restore()}),t}var bv=new F(0,-1,0),Tv=new ye(1,0,0,0);function T0(i,t){return i.setFromUnitVectors(bv,t).multiply(Tv)}function D0(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createImageData(512,256),s=n.data,r=i.image.data,o=493;for(let c=0;c<256;c++)for(let A=0;A<512;A++){let l=(c*512+A)*4;o=Math.imul(o,1664525)+1013904223|0;let h=((o>>>24)-128)/128,u=(r[l+1]-128)*.88+(r[l]-128)*.25-(255-r[l+2])*.55,p=Math.abs(A-256)>94&&Math.abs(A-256)<157&&(A+(c>>1&1))%3===0&&c%2===0,m=u+h*10+((A+c)%3===0?5:-2)-(p?35:0);s[l]=m>0?255:10,s[l+1]=m>0?253:16,s[l+2]=m>0?242:34,s[l+3]=Math.min(88,Math.abs(m))}e.putImageData(n,0,0);for(let c of[-1,1])for(let[A,l,h]of[[63,.42,45],[132,-.29,39],[153,-.19,56]]){e.save(),e.translate(256+c*99,A),e.rotate(c*l),e.scale(h,6);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,"#08132969"),u.addColorStop(.52,"#08132926"),u.addColorStop(1,"#08132900"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function a(){e.lineWidth=3,e.strokeStyle="#08132946",e.stroke(),e.save(),e.translate(0,-1.3),e.strokeStyle="#ffffffe0",e.lineWidth=.75,e.setLineDash([1.6,1.2]),e.stroke(),e.restore()}for(let c of[-1,1])e.beginPath(),e.moveTo(256+c*34,0),e.quadraticCurveTo(256+c*52,50,256+c*106,72),e.lineTo(256+c*106,255),a();for(let c of[151,221,291])e.beginPath(),e.moveTo(c,169),e.quadraticCurveTo(c+35,176,c+70,169),a();for(let c of[186,262])e.fillStyle="#0c0d2045",e.shadowBlur=5,e.shadowColor="#040a1ed9",e.fillRect(c,185,64,46);e.shadowBlur=0;for(let c of[12,237,251])e.beginPath(),e.moveTo(0,c),e.lineTo(512,c),a();return t}var R0=["MONTCIEL","ALTIVEL","PYRAL","\xC9TOILE","M\xC9RIDIEN","ORIAL","COTE 9","ALPORA","VELOIX","SUD 64","PENTES"];function Q0(i,t,e,n,s){i.save(),i.fillStyle=e,i.textAlign="center",i.font="italic 900 17px Arial",i.fillText(R0[t%R0.length],256,t%4===3?76:72,99);let r=t%4>=2?s:e;if(i.fillStyle=r,i.translate(256,35),i.transform(1,0,-.32,1,0,0),t%3===0)for(let o=-1;o<=1;o++){let a=20-Math.abs(o)*7;i.fillRect(o*13-5,-a/2,10,a)}else if(t%3===1){i.lineWidth=5,i.strokeStyle=r;for(let o of[-7,7])i.beginPath(),i.arc(o,0,8,0,2*Math.PI),i.stroke()}else i.beginPath(),i.moveTo(-21,8),i.lineTo(-6,-10),i.lineTo(1,-1),i.lineTo(9,-12),i.lineTo(21,8),i.lineTo(11,8),i.lineTo(7,0),i.lineTo(1,8),i.lineTo(-6,0),i.lineTo(-12,8),i.fill();i.restore(),i.save(),i.fillStyle=e,i.font="900 10px Arial",i.textAlign="center";for(let o of[-1,1]){let a=256+o*77;i.fillStyle=e,i.fillRect(a-13,64,26,2),t%4===3&&(i.fillStyle=s),i.fillText(o>0?"FR":String(t+1).padStart(2,"0"),a,t%4===3?55:60)}for(let o of[210,302])i.fillStyle=n,i.fillRect(o-19,240,38,8),i.fillStyle="#ecf1f3",i.fillRect(o-16,242,32,3);i.restore()}function F0(i,t){let e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"-yarn",i.onBeforeCompile=(s,r)=>{e.call(i,s,r),s.uniforms.fabricWeather=t,s.fragmentShader=`uniform float fabricWeather;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      vec3 fuzz = mix(vec3(.92,.96,1.),diffuseColor.rgb,.47);
      outgoingLight *= (1.07-.17*rain);
      outgoingLight += fuzz*nap*(.10+.055*rain);
      #include <opaque_fragment>
      `)}}function du(i,t){let e=i.material,n=i.geometry.userData.bareBand,s=n?`int row=(gl_VertexID / ${n.sides}) % ${n.rows};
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
      `)}}function kl(i,t,e,n){let s=new Dt,r=i*t,o=e*r,a=(i-1)*t*6,c=o>65535?Uint32Array:Uint16Array,A=new c(e*a),l=0;for(let _=0;_<e;_++)for(let x=1;x<i;x++){let y=_*r+x*t;for(let E=0;E<t;E++){let I=y+E,v=y+(E+1)%t;A[l++]=I-t,A[l++]=I,A[l++]=v,A[l++]=v,A[l++]=v-t,A[l++]=I-t}}s.setIndex(new Ht(A,1));for(let _ of["position","normal","color"]){let x=new Ht(new Float32Array(o*3),3);s.setAttribute(_,x.setUsage(Je))}let{position:h,normal:u,color:f}=s.attributes,p=Array.from({length:e},()=>({})),m=0;function d(_,x,y){if(m===e)throw new RangeError("Limb capacity exceeded");let E=p[m],I=m++*r;return(E.skin!==_||E.kit!==x||E.side!==y)&&(n(f,I,_,x,y),E.skin=_,E.kit=x,E.side=y,cn(f,I,I+r)),I}function g(){m=0}function C(){s.setDrawRange(0,m*a),m&&(cn(h,0,m*r),cn(u,0,m*r))}return{geometry:s,position:h,normal:u,next:d,reset:g,finish:C}}var L0=[[0,48,49,.62],[.44,51,51,.59],[.71,47,48,.92],[1,43,44,.96],[1.25,43,45,.95],[1.5,44,46,.9],[1.75,43,43,.95],[2,43,42,1],[2.14,45,43,1],[2.3,44,42,.97],[2.5,39,37,.98],[2.73,31,29,.98],[2.86,30,26,.93],[2.94,31,26,.76],[3,17,16,.55]];function N0(i,t){let e=i?7:12,n=i?L0.filter((B,b)=>![2,4,6,9,12].includes(b)):L0,{geometry:s,position:r,normal:o,next:a,reset:c,finish:A}=kl(n.length,e,t,v),l=new Yt(s,new ve({vertexColors:!0,shininess:22,specular:1446673}));l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.renderOrder=-4,i||Ul(l,n.length,e,[0,1,3,5,7,8,11,13,14]);let h=Array.from({length:e},(B,b)=>{let T=b*Math.PI*2/e;return[Math.sin(T),Math.cos(T)]}),u=new Float64Array(n.length*e);for(let B=0;B<n.length;B++){let b=Math.max(0,1-2*Math.abs(n[B][0]-1.5));for(let T=0;T<e;T++)u[B*e+T]=Math.max(0,h[T][1])*b}let f=new F,p=new F,m=new F,d=new F,g=new F,C=new F,_=new F,x=new F,y=new F,E=new F,I=new F;function v(B,b,T){let w=yi(T),Q=0;for(let[N,,,U]of n){let L=Math.max(0,1-Math.abs(N-1.5)*1.6);for(let[,k]of h){let G=Math.max(0,-k)*L,H=u[Q++],q=U*(1-.38*G-.12*Math.max(0,-k));B.setXYZ(b++,w.r*q,w.g*q*(1-.08*H),w.b*q*(1-.1*H))}}}function M(B,b,T,w,Q,N){let U=a(Q);U||l.position.setFromMatrixPosition(B),f.subVectors(T,b).normalize(),p.subVectors(w,T);let L=p.length();p.normalize(),m.crossVectors(f,p);let k=Math.atan2(m.length(),f.dot(p));m.lengthSq()<1e-10&&(m.set(1,0,0),Math.abs(f.x)>.88&&m.set(0,1,0),m.addScaledVector(f,-m.dot(f))),m.normalize(),d.crossVectors(f,m);let G=Math.tan(k*.5),H=nn.clamp(.052*G,.018,.091),q=H/Math.max(G,1e-6);_.copy(T).addScaledVector(f,-H);for(let Z=0;Z<n.length;Z++){let[it,K,P]=n[Z],z=k*Math.max(0,Math.min(it-1,1));g.copy(d).multiplyScalar(Math.cos(z)).addScaledVector(f,Math.sin(z)),it<=1?C.copy(_).addScaledVector(f,(it-1)*(.143-H)):it<2&&G<1e-6?C.copy(T).addScaledVector(f,2*(it-1.5)*H):it<2?C.copy(_).addScaledVector(g,q).addScaledVector(d,-q):C.copy(T).addScaledVector(p,H+(L-.013-H)*(it-2));let tt=P*.001*N,X=it>=1&&it<=2?Math.min(q*.85,tt):tt;for(let et=0;et<e;et++){let[mt,lt]=h[et],Ct=lt<0?X:tt,Ft=u[Z*e+et];x.copy(C).addScaledVector(m,mt*K*.001*N).addScaledVector(g,lt*Ct+.004*Ft*Ft).applyMatrix4(B).sub(l.position);let Lt=U+Z*e+et;r.setXYZ(Lt,x.x,x.y,x.z)}}for(let Z=0;Z<n.length;Z++)for(let it=0;it<e;it++){let K=U+Z*e+it;E.fromBufferAttribute(r,Z===n.length-1?K:K+e).sub(x.fromBufferAttribute(r,Z===0?K:K-e)),I.fromBufferAttribute(r,it===e-1?K+1-e:K+1).sub(x.fromBufferAttribute(r,it===0?K+e-1:K-1)),y.crossVectors(E,I).normalize(),o.setXYZ(K,y.x,y.y,y.z)}}return{mesh:l,add:M,reset:c,finish:A}}var We={value:0},P0={value:null};function pu(i,t,e="#include <map_fragment>"){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.weather=We,r.uniforms.environmentSky=P0,r.fragmentShader=`uniform float weather; uniform sampler2D environmentSky;
`+r.fragmentShader.replace(e,e+`
`+t)},i.customProgramCacheKey=()=>s+t}function O0(i,t,e,n,s,r=!1,o){if(P0.value=s,pu(i,`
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
   float lane=(canopyUV.x-.5)*${Yi}.;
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
 }`,"#include <envmap_fragment>"),o){let c=i.onBeforeCompile;i.onBeforeCompile=function(A,l){c.call(this,A,l),A.uniforms.tyreMarks=o.texture,A.uniforms.trackFocus=o.focus,A.fragmentShader=`uniform sampler2D tyreMarks; uniform float trackFocus;
`+A.fragmentShader}}let a=[n.slate,n.paving];r||a.push(t,e);for(let c of a)pu(c,`
  if(weather>1.5){
   float cover=abs(inverseTransformDirection(normal,viewMatrix).y);
   vec3 powder=vec3(.72,.79,.92)*(.78+.45*diffuseColor.g);
   diffuseColor.rgb=mix(diffuseColor.rgb,powder,smoothstep(.12,.74,cover+.21*diffuseColor.r));
  }else if(weather>.5)diffuseColor.rgb*=.66;
  `,"#include <normal_fragment_begin>");for(let c of[n.leaf0,n.grove,n.crown0].filter(Boolean))pu(c,"if(weather>1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.85),smoothstep(.04,.39,diffuseColor.g));")}function G0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.38,"#ffffffb0"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),new je({map:new un(i),transparent:!0,depthWrite:!1,color:725273,opacity:.65})}function k0(i){let t=new Ht(new Float32Array(1920),3).setUsage(Je),e=new Dt;e.setAttribute("position",t);let n=new zr({size:.025,transparent:!0,opacity:.46,depthWrite:!1});n.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
 diffuseColor.a*=1.-smoothstep(.05,.25,dot(gl_PointCoord-.5,gl_PointCoord-.5));
 #include <opaque_fragment>`)};let s=new Xo(e,n);s.frustumCulled=!1,i.add(s);let r=Float32Array.from({length:1024},(f,p)=>Math.abs(Math.sin(29.351*p)*2187.113)%1),o=0,a=0,c=0,A=1;function l(f){if(o=0,!f.weather)return;let p=f.weather===2;n.size=p?.038:.021,n.opacity=p?.72:.44,a=f.time*3,c=f.p.s,A=f.rear?-1:1}function h(f,p,m){if(o===t.count||f.v<1.5||f.finish)return;let d=A*(f.s-c);if(d<-.6||d>18)return;let g=p.elements,C=g[8],_=g[9],x=g[10],y=g[12]+.51*C,E=g[13]+.51*_,I=g[14]+.51*x,v=Math.cos(m),M=Math.sin(m),B=1.35+Math.min(f.v,18)*.34,b=Math.min(f.id?25:100,Math.floor(f.v*(f.id?2.6:10)),t.count-o);for(let T=0;T<b;T++){let w=(T*7+f.id*29)%1020,Q=(a+r[w])%1/3,N=.04+Q*B*r[w+1],U=Q*(r[w+2]-.5)*1.95,L=Q*(1.7+r[w+3]*1.9-4.905*Q);t.setXYZ(o++,y+v*U+C*N,E+L+_*N,I-M*U+x*N)}}function u(){s.visible=o>0,e.setDrawRange(0,o),o&&cn(t,0,o)}return{reset:l,add:h,finish:u}}function Rv(i,t,e,n,s){if(!t)return i.set(0,0,1);i.set(-e,s,-n).transformDirection(t.matrixWorldInverse);let r=t.projectionMatrix.elements;return i.set(-.5*r[0]*i.x,-.5*r[5]*i.y,-i.z)}var U0=new WeakSet;function z0(i){if(i.transparent||U0.has(i))return;U0.add(i);let t=i.onBeforeCompile,e=i.customProgramCacheKey();i.customProgramCacheKey=()=>e+"-rider-mask",i.onBeforeCompile=function(n,s){t.call(this,n,s),n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)}}function H0(i,t){if(t)return i.domElement.style.filter="contrast(1.04) saturate(1.06)",()=>{};let e,n={frame:{value:null},texel:{value:new St},speed:{value:0},flow:{value:new F},weather:We},s=new De({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D frame;uniform vec2 texel;uniform float speed,weather;uniform vec3 flow;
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
 }`}),r=new Yt(new fn(2,2),s),o=new ki;r.frustumCulled=!1;let a=matchMedia("(prefers-reduced-motion: reduce)");return(c,A,l,h,u)=>{Rv(n.flow.value,A,l,h,u);let{width:f,height:p}=i.domElement;(!e||e.image.width!==f||e.image.height!==p)&&(e?.dispose(),e=n.frame.value=new Zo(f,p),e.magFilter=e.minFilter=ce,n.texel.value.set(1/f,1/p)),n.speed.value=a.matches?0:c,i.copyFramebufferToTexture(e),i.render(r,o)}}var V0=i=>i?14:32,Dv=i=>i?12:20;function K0(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Y0(i,t){let e=new Uint8Array(160),n=V0(t),s,r;function o(c,A){e[c-i+(A>0?1:0)]=1}function a(c,A,l,h,u){let f=c>0?1:0;for(let p=i;p<i+160;p+=2){let m=p-i+f;if(!e[m])continue;let d=(p-A)/2*l;if((d+l+3)*3>=h.length)continue;s??=new Float32Array(160*n*8),r??=new Float32Array(960);let g=1/0,C=1/0,_=1/0,x=-1/0,y=-1/0,E=-1/0,I=K0(Math.imul(p+f+43,1655298541)),v=.5+.5*Math.sin(p*.52+c*1.8);for(let B=0;B<n;B++){let b=I()<.48?0:I()<.7?1:2,T=b?I():.43+.57*I(),w=I(),Q=d+b,N=Q+(T>w?1:l),U=Q+l+1,L=1-Math.max(T,w),k=Math.abs(T-w),G=Math.min(T,w),H=(m*n+B)*8;for(let K=0;K<3;K++)s[H+K]=h[3*Q+K]*L+h[3*N+K]*k+h[3*U+K]*G;let q=(b===0?.085+.065*T:.16+.12*v)*(.56+I()*.96),Z=I()*Math.PI*2,it=1.34*q;g=Math.min(g,s[H]-it),x=Math.max(x,s[H]+it),C=Math.min(C,s[H+1]-.095*q),y=Math.max(y,s[H+1]+1.09*q),_=Math.min(_,s[H+2]-1.03*q),E=Math.max(E,s[H+2]+1.03*q),s[H+3]=q,s[H+4]=Math.cos(Z),s[H+5]=Math.sin(Z),s[H+6]=(u[Q*3+1]*L+u[N*3+1]*k+u[U*3+1]*G)*(.76+.48*I()),s[H+7]=I()*.55+.26*v}let M=6*m;r[M]=g,r[M+1]=C,r[M+2]=_,r[M+3]=x,r[M+4]=y,r[M+5]=E}}return{allow:o,scatter:a,get bounds(){return r},get rows(){return s}}}function W0(i){let t=new Vs,e=K0(20975),n=[],s=[],r=[],o=i?7:13;for(let C=0;C<o;C++){let T=function(w,Q){let N=E+(.1*w+.9*w*w)*v;for(let U of[-1,1])n.push(x*N-y*U*Q,I*w,y*N+x*U*Q),s.push(w,b*(U<0?.92:1.08))},_=C*2.39996,x=Math.cos(_),y=Math.sin(_),E=.49*Math.sqrt(e()),I=.54+.64*e(),v=.14+.39*e(),M=(i?.047:.035)*(.72+.55*e()),B=n.length/3,b=.69+.48*e();T(0,M),T(.55,M*.65),n.push(x*(E+v),I,y*(E+v)),s.push(1,b),r.push(B,B+1,B+2,B+2,B+1,B+3,B+2,B+3,B+4)}t.setIndex(r),t.setAttribute("position",new gt(n,3)),t.setAttribute("leaf",new gt(s,2));let a=Dv(i),c=2*V0(i)*8,A=new Ks(new Float32Array(c*(a/2+6)),8);A.setUsage(Je),t.setAttribute("root",new Ln(A,4,0)),t.setAttribute("aspect",new Ln(A,4,4));let l=new De({uniforms:{weather:We,clock:Kn,wind:Wi},side:ie,vertexShader:`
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
     }`}),h=new Yt(t,l);h.frustumCulled=!1;let u=Array.from({length:a+12},()=>({source:null,bounds:null,offset:0,box:0,visible:!1})),f=c/2,p=-1,m,d=0;function g(C,_,x,y){let E=Math.floor(_/2),I=E!==p||m!==x;if(I){p=E,m=x;let M=E-(x?a/2:5),B=E+(x?5:a/2),b=d;d=0;for(let T=Math.max(0,M);T<=B;T++){let w=C.get(Math.floor(T/80)),Q=w?.grassRows;if(Q)for(let N=0;N<2;N++){let U=T%80*2+N,L=U*f;if(!Q[L+3])continue;let k=u[d++];k.source=Q,k.bounds=w.grassBounds,k.offset=L,k.box=U*6}}for(let T=d;T<b;T++)u[T].source=u[T].bounds=null}for(let M=0;M<d;M++){let B=u[M],b=!y||!B.bounds||!ya(B.bounds,B.box,y.planes);B.visible!==b&&(B.visible=b,I=!0)}if(!I)return;let v=0;for(let M=0;M<d;M++){let{visible:B,source:b,offset:T}=u[M];if(B)for(let w=T;w<T+f;w++)A.array[v++]=b[w]}h.visible=v>0,t.instanceCount=v/8,v&&(A.clearUpdateRanges(),A.addUpdateRange(0,v),A.needsUpdate=!0)}return{mesh:h,update:g}}function q0(i,t,e,n,s,r){return e?.roadY(n,s,r)??i.get(t-1)?.roadY(n,s,r)??i.get(t+1)?.roadY(n,s,r)??e?.roadY(n-8,s,r)??e?.roadY(n+8,s,r)}function J0(i,t,e){let n=Math.max(0,Math.floor(t/160)),s=e.get(n),r=2*Math.floor(t/2),{x:o,z:a}=i.position,c=Math.sin(i.rotation.y),A=Math.cos(i.rotation.y),l=i.rotation.x;for(let h=0;h<5;h++){let u=.51*Math.cos(l),f=u*c,p=u*A,m=q0(e,n,s,r,o-f,a-p),d=q0(e,n,s,r,o+f,a+p);if(m==null||d==null)break;let g=Math.atan2(m-d,2*u);i.position.y=.5*(m+d);let C=Math.abs(g-l);if(l=g,C<5e-4)break}l!==i.rotation.x&&(i.rotation.x=l)}function gu(i,t,e){let n=t*3;function s(r,o,a,c,A){let l=c-i[r],h=A-i[r+2],u=i[o]-i[r],f=i[o+2]-i[r+2],p=i[a]-i[r],m=i[a+2]-i[r+2],d=u*m-f*p;if(Math.abs(d)<1e-8)return;let g=(l*m-h*p)/d,C=(u*h-f*l)/d;if(g>=-1e-6&&C>=-1e-6&&g+C<=1.000001)return i[r+1]+g*(i[o+1]-i[r+1])+C*(i[a+1]-i[r+1])}return(r,o,a)=>{let c=(r-e)/2;for(let A=Math.max(0,c-2);A<=c+1&&(A+1)*n<i.length;A++)for(let l=0;l<t-1;l++){let h=A*n+3*l,u=h+n,f=s(h,u,u+3,o,a)??s(h,u+3,h+3,o,a);if(f!==void 0)return f}}}import{road as bB}from"./race.js";function X0(i,t,e,n){let s=new Int16Array(2*i.length);function r(o,a){for(let c=0;c<o.length;c+=3){let A=o[c],l=o[c+1],h=o[c+2],u=A%t,f=Math.floor(A/t),p=l%t,m=Math.floor(l/t),d=h%t,g=Math.floor(h/t),C=(m-f)*(d-u)-(p-u)*(g-f);if(C===1)continue;let _=Math.min(u,p,d),x=Math.max(u,p,d),y=Math.min(f,m,g),E=Math.max(f,m,g);for(let I=y;I<=E;I++)for(let v=_;v<=x;v++){let M=(I-f)*(d-u)-(v-u)*(g-f),B=(m-f)*(v-u)-(p-u)*(I-f);if(M<0||B<0||M+B>C)continue;let b=I*t+v,T=i[A]+(M*(i[l]-i[A])+B*(i[h]-i[A]))/C;s[2*b+a]=Math.round((T-i[b])*16)}}}return e&&(r(e,0),r(n,1)),s}var mu=2310,Iu=5500,Cu=3850;function xu(i){return`
attribute vec2 ridgeDelta;
float ridgeHeight(vec3 p) {
  vec2 centre=(floor(p.xz/3591.68)+.5)*3591.68;
  vec2 delta=abs(cameraPosition.xz-centre);
  float d=max(delta.x,delta.y);
  float middle=smoothstep(${i?3300:2080}.,${i?Cu:mu}.,d);
  float farWeight=smoothstep(4640.,${Iu}.,d);
  return p.y+mix(ridgeDelta.x*middle,ridgeDelta.y,farWeight)*.0625;
}
`}var Z0=xu(!1);function j0(i,t){let e=new Set,n=(s,r)=>2048*r+s;for(let s=0;s<i.length;s+=3){let r=Math.floor(i[s]/t),o=Math.floor(i[s+1]/t);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)e.add(n(a,c))}return(s,r)=>e.has(n(s,r))}function $0(i,t,e,n,s,r){if(!t)return;let o=new Int32Array(e*e).fill(-1);for(let a=0;a<t.length;a+=3){let c=t[a],A=t[a+1],l=t[a+2],h=Math.min(c%e,A%e,l%e),u=Math.floor(Math.min(c,A,l)/e);if(Math.max(c%e,A%e,l%e)-h!==1||Math.floor(Math.max(c,A,l)/e)-u!==1||!(h+u&1)||!r(h+n,u+s))continue;let f=h+u*e,p=o[f];p===-1?o[f]=a:(t[p]=f,t[p+1]=f+e,t[p+2]=f+e+1,t[a]=f,t[a+1]=f+e+1,t[a+2]=f+1)}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){if(!(c+a&1)||r(n+c,s+a))continue;let A=6*(a*(e-1)+c),l=a*e+c;i[A+2]=l+1,i[A+3]=l+e}}var rr=class{constructor(t=257){this.gridSize=t;let e=t-1;if(e&e-1)throw new Error(`Expected grid size to be 2^n+1, got ${t}.`);this.numTriangles=e*e*2-2,this.numParentTriangles=this.numTriangles-e*e,this.indices=new Uint32Array(this.gridSize*this.gridSize),this.coords=new Uint16Array(this.numTriangles*4);for(let n=0;n<this.numTriangles;n++){let s=n+2,r=0,o=0,a=0,c=0,A=0,l=0;for(s&1?a=c=A=e:r=o=l=e;(s>>=1)>1;){let u=r+a>>1,f=o+c>>1;s&1?(a=r,c=o,r=A,o=l):(r=a,o=c,a=A,c=l),A=u,l=f}let h=n*4;this.coords[h+0]=r,this.coords[h+1]=o,this.coords[h+2]=a,this.coords[h+3]=c}}createTile(t){return new _u(t,this)}},_u=class{constructor(t,e){let n=e.gridSize;if(t.length!==n*n)throw new Error(`Expected terrain data of length ${n*n} (${n} x ${n}), got ${t.length}.`);this.terrain=t,this.martini=e,this.errors=new Float32Array(t.length),this.update()}update(){let{numTriangles:t,numParentTriangles:e,coords:n,gridSize:s}=this.martini,{terrain:r,errors:o}=this;for(let a=t-1;a>=0;a--){let c=a*4,A=n[c+0],l=n[c+1],h=n[c+2],u=n[c+3],f=A+h>>1,p=l+u>>1,m=f+p-l,d=p+A-f,g=(r[l*s+A]+r[u*s+h])/2,C=p*s+f,_=Math.abs(g-r[C]);if(o[C]=Math.max(o[C],_),a<e){let x=(l+d>>1)*s+(A+m>>1),y=(u+d>>1)*s+(h+m>>1);o[C]=Math.max(o[C],o[x],o[y])}}}getMesh(t=0){let{gridSize:e,indices:n}=this.martini,{errors:s}=this,r=0,o=0,a=e-1;n.fill(0);function c(f,p,m,d,g,C){let _=f+m>>1,x=p+d>>1;Math.abs(f-g)+Math.abs(p-C)>1&&s[x*e+_]>t?(c(g,C,f,p,_,x),c(m,d,g,C,_,x)):(n[p*e+f]=n[p*e+f]||++r,n[d*e+m]=n[d*e+m]||++r,n[C*e+g]=n[C*e+g]||++r,o++)}c(0,0,a,a,a,0),c(a,a,0,0,0,a);let A=new Uint16Array(r*2),l=new Uint32Array(o*3),h=0;function u(f,p,m,d,g,C){let _=f+m>>1,x=p+d>>1;if(Math.abs(f-g)+Math.abs(p-C)>1&&s[x*e+_]>t)u(g,C,f,p,_,x),u(m,d,g,C,_,x);else{let y=n[p*e+f]-1,E=n[d*e+m]-1,I=n[C*e+g]-1;A[2*y]=f,A[2*y+1]=p,A[2*E]=m,A[2*E+1]=d,A[2*I]=g,A[2*I+1]=C,l[h++]=y,l[h++]=E,l[h++]=I}}return u(0,0,a,a,a,0),u(a,a,0,0,0,a),{vertices:A,triangles:l}}};var Eu=new Map;function tg(i,t,e=t===65?55:90){Eu.has(t)||Eu.set(t,new rr(t));let n=Eu.get(t).createTile(i);yu(n,e)&&n.update();let{vertices:s,triangles:r}=n.getMesh(e),o=[],a=l=>s[l*2]+t*s[l*2+1];function c(l,h){return l<t&&h<t||l>=t*(t-1)&&h>=t*(t-1)?Math.abs(l-h):l%t===h%t&&(l%t===0||l%t===t-1)?Math.abs(l-h)/t:0}function A(l,h,u){if(c(l,h)>1){let f=(l+h)/2;A(l,f,u),A(f,h,u)}else c(h,u)>1?A(h,u,l):c(u,l)>1?A(u,l,h):o.push(l,h,u)}for(let l=0;l<r.length;l+=3)A(a(r[l]),a(r[l+1]),a(r[l+2]));return new Uint16Array(o)}function yu(i,t=i.martini.gridSize===65?55:90){let{terrain:e,martini:{gridSize:n}}=i,s=0;for(let c=1;c<e.length;c++)e[c]>e[s]&&(s=c);let r=-1,o=t*.6,a=n===65?4:2;for(let c=a;c<n-a;c++)for(let A=a;A<n-a;A++){let l=c*n+A,h=e[l];if(h<1500||h<e[l+1]||h<=e[l-1]||h<e[l+n]||h<=e[l-n])continue;let u=h-Math.max(e[l-a],e[l+a],e[l-n*a],e[l+n*a]);u>o&&(o=u,r=l)}return s>=n&&s<n*(n-1)&&s%n&&s%n!==n-1&&(i.errors[s]=1/0),r>=0&&(i.errors[r]=1/0),r>=0||i.errors[s]===1/0}import{unpack as Qv}from"./packed.js";var yo={value:null};async function eg(){if(yo.value)return;let i;try{if(i=new Uint8Array(await Qv("pavement.pack")),i.length!==256*2048*2)throw Error("Incomplete road data")}catch{i=new Uint8Array([0,128])}let t=new Re(i,i.length===2?1:256,i.length===2?1:2048,an);t.wrapS=t.wrapT=Oe,t.magFilter=ce,t.minFilter=Fe,t.generateMipmaps=!0,t.needsUpdate=!0,yo.value=t}var ng=`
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
    vec2 pavement=${t}+vec2(.053*sin(.23*pavementMetres)+.021*sin(.51*pavementMetres),0.);
    vec3 scan=texture2D(${i},pavement,-.28).rgb;
    float stone=texture2D(${i},pavement.yx*1.73+.36,-.35).g;
    float grit=clamp((stone-.082)*3.3,-.17,.31);
    float track=abs(abs(x-1.76+.09*sin(.19*pavementMetres))-.77);
    float polish=1.-smoothstep(.04,.46,track+grit*.3);
    // Keep the repair pattern independent of compressed texture orientation.
    vec2 wear=texture2D(pavementField,vec2(.5+${t}.x*.625+.026*sin(pavementMetres*.127),pavementMetres/64.)).rg;
    float repair=wear.r*(1.-circular);
    float basin=wear.g+.091*polish-.16*repair+.10*grit;
    float waterFilm=step(.5,weather)*smoothstep(.56,.78,basin);
    vec3 pavementColor=scan*(.94+1.55*grain+grit*1.26-.19*polish);
    pavementColor*=mix(vec3(1.),vec3(.42,.47,.53),repair);
    // Exposed aggregate in the wheel tracks and loose fines at the verge.
    float fines=smoothstep(2.92,3.76,x+.42*(wear.g-.5)+.32*grit)*(1.-circular);
    pavementColor*=vec3(.97,.99,1.03)*(1.+.48*(wear.g-.5));
    pavementColor+=vec3(.011,.013,.016)*polish*(1.-repair);
    pavementColor=mix(pavementColor,vec3(.19,.166,.135)*(1.+grit),.48*fines);
    pavementColor=roadPaint(pavementColor,grain);

    // Integrate thin stripes over the projected pixel footprint so their
    // edges and the gaps between dashes don't flash as they recede.
    float px=max(.006,fwidth(x));
    float py=max(.008,fwidth(pavementMetres));
    float edge=clamp((.055-abs(x-3.46))/px+.5,0.,1.)*min(1.,.11/px);
    float centre=clamp((.052-x)/px+.5,0.,1.)*min(1.,.104/px);
    float dash=clamp((1.-abs(mod(pavementMetres-1.,4.)-2.))/py+.5,0.,1.);
    dash=mix(dash,.5,smoothstep(1.,4.,py));
    float ring=clamp((.275-abs(mod(station-.725,2.)-1.))/py+.5,0.,1.);
    ring=mix(ring,.275,smoothstep(.5,2.,py));
    float line=max(centre*dash*(1.-circular),edge*mix(1.,ring,circular));
    float chips=smoothstep(.52,.76,wear.g-grit*.72+repair*.24);
    float pigment=clamp(.54+grain+grit*.92-.28*chips,.16,.9);
    pavementColor=mix(pavementColor,vec3(.88,.875,.84),line*pigment);
    float shoulder=smoothstep(3.28,3.83,x+grain*.56+grit*.16)*(1.-circular);
    ${e}=mix(pavementColor,vec3(.30,.24,.165)*(1.+grit),shoulder);
  `}import{places as Fv,at as vo,roadXZ as Lv,direction as Nv,section as Uv,verge as vu,shoulder as ig}from"./race.js";var Hl=new Map;for(let i of Object.values(Fv.homes))for(let[,t,e,,n,s,r]of i){let o=Math.cos(r),a=Math.sin(r),c={x:t,z:e,w:n/2,d:s/2,c:o,s:a},A=Math.abs(o)*n/2+Math.abs(a)*s/2+7,l=Math.abs(a)*n/2+Math.abs(o)*s/2+7;for(let h=Math.floor((t-A)/32);h<=Math.floor((t+A)/32);h++)for(let u=Math.floor((e-l)/32);u<=Math.floor((e+l)/32);u++){let f=h*65536+u;Hl.has(f)||Hl.set(f,[]),Hl.get(f).push(c)}}function sg(i,t,e){let n=Hl.get(Math.floor(i/32)*65536+Math.floor(t/32));if(!n)return!0;for(let s of n){let r=i-s.x,o=t-s.z,a=Math.max(0,Math.abs(r*s.c-o*s.s)-s.w),c=Math.max(0,Math.abs(r*s.s+o*s.c)-s.d);if(a*a+c*c<(e+.8)**2)return!1}return!0}var ba=new Map;for(let i=0;i<=65e3;i+=4){let t=vo(i,0),e=vo(i,1),n=Math.floor(t/16)*65536+Math.floor(e/16);ba.has(n)||ba.set(n,[]),ba.get(n).push(t,e,i)}function Bu(i,t,e){if(!sg(i,t,e))return!1;let n=Math.floor(i/16),s=Math.floor(t/16);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++){let a=ba.get(r*65536+o);if(a)for(let c=0;c<a.length;c+=3){let A=i-a[c],l=t-a[c+1];if(A*A+l*l<(7+e)**2)return!1}}return!0}function rg(i){let t=i.elements,e=t[12],n=t[14];if(!sg(e,n,Math.hypot(t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10])))return!1;let s=Math.floor(e/16),r=Math.floor(n/16);for(let o=s-1;o<=s+1;o++)for(let a=r-1;a<=r+1;a++){let c=ba.get(o*65536+a);if(c)for(let A=0;A<c.length;A+=3){let l=e-c[A],h=n-c[A+1];if(!(l*l+h*h>225))for(let u=c[A+2];u<c[A+2]+4&&u<65e3;u+=2){let f=e-vo(u+2,0),p=n-vo(u+2,1),m=l-f,d=h-p,g=Math.min(1,Math.max(0,(l*m+h*d)/Math.max(1e-9,m*m+d*d))),C=l-g*m,_=h-g*d,x=Math.hypot(C,_),y=Math.abs(C*t[0]+_*t[2])+Math.abs(C*t[4]+_*t[6])+Math.abs(C*t[8]+_*t[10]);if(x*x<=y+x*(Math.max(ig(u),ig(u+2))+.05))return!1;l=f,h=p}}}return!0}function og(i,t,e,n){if(vo(i)<1280)return;let s={};for(let r=i;r<Math.min(65e3,i+160);r+=8){let o=Uv(r);if(vu[o+5]!==1)for(let a of[-1,1]){let c=o+(a>0?2:0);if(vu[c]>=2||vu[c+1]<15)continue;let A=Math.imul(r+a,2654435761)>>>0,l=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;if(l()>.61+.24*Math.sin(r*.073))continue;Lv(r,s);let h=vo(r),u=Nv(r),f=Math.cos(u),p=Math.sin(u),m=12+l()*22,d=.56+l()**2*1.7,g=u+.25+l()*.42;for(let C=0;C<(e?4:7);C++){let _=C===0?d:d*(.12+.66*l()**2),x=a*(m-(C===0?0:l()*6)),y=C===0?0:(l()-.5)*11,E=s.x+f*x+p*y,I=s.z-p*x+f*y,v=t(E,I);if(v==null||v<h-.5||!Bu(E,I,2.3*_))continue;let M=_*(.47+.55*l());n(E,v-M*.24,I,_*.81,M,_*(1.06+.49*l()),(l()-.5)*.52,g+l()*.41,a*(.1+.44*l()),l()>.5?14806001:12962754)}}}}var Vl=`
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
`;function ag(i,t,e,n,s){let r=192/(n-1);function o(a,c){let A=t*192+a*r,l=e*192+c*r,h=s(A-r,l),u=s(A+r,l),f=s(A,l-r),p=s(A,l+r),m=h==null||u==null?0:h-u,d=f==null||p==null?0:f-p,g=1/Math.hypot(m,2*r,d);i.setXYZ(c*n+a,m*g,2*r*g,d*g)}for(let a=0;a<n;a++)o(a,0),o(a,n-1),a>0&&a<n-1&&(o(0,a),o(n-1,a))}var Kl=`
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
}`;function Mu(i){let t,e,n,s=i.geometry.userData.shadowIndices;i.sunCount=0,i.onBeforeShadow=()=>{t=i.count,i.count=i.sunCount,s&&(e=i.geometry.drawRange.start,n=i.geometry.drawRange.count,i.geometry.setDrawRange(i.geometry.userData.shadowStart??0,s))},i.onAfterShadow=()=>{i.count=t,s&&i.geometry.setDrawRange(e,n)}}var Bo=64;function cg(i,t,e,n){return i.length<Bo||t===e||n*(t.s-e.s)<n*(i[Bo-1].s-e.s)}function lg(i,t,e,n,s){let r=s?1:0,o=t===e?-1/0:n*(t.s-e.s),a=i.length;for(;a>r&&i[a-1]!==e&&n*(i[a-1].s-e.s)>o;)a<Bo&&(i[a]=i[a-1]),a--;a<Bo&&(i[a]=t)}function Su(i){let t=i.count,e=i.instanceMatrix.array,n=i.instanceColor.array,s=e.slice(0,t*16),r=n.slice(0,t*3),o=i.geometry;o.boundingSphere||o.computeBoundingSphere();let a=new ne;return Array.from({length:t},(c,A)=>({sphere:o.boundingSphere.clone().applyMatrix4(a.fromArray(s,A*16)),original:s,colours:r,index:A}))}function Ag(i,t,e){let n=new Pi(i,t,e);n.instanceColor=new In(new Float32Array(e*3),3),n.receiveShadow=!0,n.frustumCulled=!1;let s=[];return n.selectRocks=wu(n,s),n.setSections=r=>{s.length=0;for(let{scree:o}of r)o&&s.push(...o);n.visible=s.length>0,n.visible||n.selectRocks(null,null)},n}function wu(i,t){let e=t??Su(i),n=i.instanceMatrix.array,s=i.instanceColor.array,r=t?new Array(i.instanceMatrix.count):e.slice(),o=new Int16Array(i.instanceMatrix.count);return Mu(i),i.instanceMatrix.setUsage(Je),i.instanceColor.setUsage(Je),(a,c)=>{let A=e.length,l=0,h=A;for(let m=0;m<A;m++)c&&c.intersectsSphere(e[m].sphere)?o[l++]=m:a.intersectsSphere(e[m].sphere)&&(o[--h]=m);i.sunCount=l,i.castShadow=l>0;let u=l+A-h,f=u,p=-1;for(let m=0;m<u;m++){let d=m<l?o[m]:o[A-1-(m-l)],g=e[d];if(r[m]===g)continue;r[m]=g;let{original:C,colours:_,index:x}=g;m<f&&(f=m),p=m;for(let y=0;y<16;y++)n[m*16+y]=C[x*16+y];for(let y=0;y<3;y++)s[m*3+y]=_[x*3+y]}t&&u<i.count&&r.fill(null,u,i.count),i.count=u,p>=f&&(cn(i.instanceMatrix,f,p+1),cn(i.instanceColor,f,p+1))}}function Yl(i){return new Ks(new Float32Array(3510*i),i).setUsage(Je)}function Wl(i,t){let e=new Vs;e.setAttribute("position",new gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s,r]of t)e.setAttribute(n,new Ln(i,s,r));return e}function ql(i,t){let{data:e,count:n}=t;i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,n*e.stride),e.needsUpdate=!0)}var or=Array.from({length:17},(i,t)=>[Math.sin(t*Math.PI/8)*.331,Math.cos(t*Math.PI/8)*.331]),ug=new F,fg=new F;function hg(i,t,e,n,s,r,o,a,c){let A=i.point(ug.set(e,n,s)),l=i.point(fg.set(r,o,a));t(A.x,A.y,A.z,l.x,l.y,l.z,c)}function Jl(i,t,e){let n=t.point(ug.set(0,.344+or[0][0],-.51+or[0][1]));for(let s=1;s<or.length;s++){let[r,o]=or[s],a=t.point(fg.set(0,.344+r,-.51+o));i(n.x,n.y,n.z,a.x,a.y,a.z,.024),n.copy(a)}for(let s=1;s<or.length;s++){let[r,o]=or[s-1],[a,c]=or[s];i(0,.344+r,.51+o,0,.344+a,.51+c,.024)}i(0,.344,.51,0,.32,.03,.021),i(0,.344,.51,0,.79,.13,.018),i(0,.32,.03,0,.98,.17,.026),i(0,.32,.03,0,.78,-.4,.034),i(0,.79,.13,0,.79,-.4,.024),i(0,.344,-.51,0,.94,-.37,.026),hg(t,i,0,.94,-.37,0,.95,-.51,.019),hg(t,i,-.21,.95,-.51,.21,.95,-.51,.022),i(e.sway,e.y-.04,e.z,e.sx,e.sy,e.sz,.163,!0),i(e.headX,e.sy+.11,e.sz-.06,e.headX,e.sy+.11,e.sz-.19,.114,!0)}var dg=10,Pv=new F(1,-1,1),Ov=new _t(1646634);function Gv(){let i=Yl(dg),t=new ne,e=new ne,n=new ne,s,r,o=0,a=0,c=null,A=1;function l(m){o=0,t.copy(m.matrixWorldInverse)}function h(m,d,g,C,_){a=m,A=1-nn.smoothstep(C,9,15),s=yi(d),r=yi(g),c=_}function u(m,d,g,C,_,x,y,E){c?.segment(m,d,g,C,_,x,y);let I=e.elements,v=i.array,M=I[2]*m+I[6]*d+I[10]*g+I[14],B=I[2]*C+I[6]*_+I[10]*x+I[14];if(M>-.25||B>-.25||o>=i.count)return;let b=o++*dg;v[b++]=I[0]*m+I[4]*d+I[8]*g+I[12],v[b++]=I[1]*m+I[5]*d+I[9]*g+I[13],v[b++]=M,v[b++]=I[0]*C+I[4]*_+I[8]*x+I[12],v[b++]=I[1]*C+I[5]*_+I[9]*x+I[13],v[b++]=B;let T=E===!0?s:E===r?r:Ov;v[b++]=y*A,v[b++]=T.r,v[b++]=T.g,v[b]=T.b}function f(m,d,g){c?.begin(m),n.makeRotationZ(-2*a).scale(Pv),e.multiplyMatrices(t,m).multiply(n),Jl(u,d,g)}function p(m,d,g,C=!1){u(m.x,m.y,m.z,d.x,d.y,d.z,g,C?r:!1)}return{reset:l,select:h,bike:f,limb:p,data:i,get count(){return o}}}function pg(i){let t=Gv(),e=new Ui,n=new ln(i?320:512,i?192:320),s=Wl(t.data,[["startPoint",3,0],["endPoint",3,3],["radius",1,6],["albedo",3,7]]),r=new De({vertexShader:`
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
   }`}),o=new Yt(s,r);o.frustumCulled=!1,e.add(o);function a(A,l){l.aspect<1!=n.width<n.height&&n.setSize(n.height,n.width),ql(s,t);let h=A.getRenderTarget(),u=A.getClearAlpha();A.setRenderTarget(n),A.setClearAlpha(0),A.render(e,l),A.setRenderTarget(h),A.setClearAlpha(u)}function c(A){let l=A.onBeforeCompile;A.onBeforeCompile=function(h,u){l.call(this,h,u),h.uniforms.wetRiders={value:n.texture},h.vertexShader=`varying vec4 reflectionClip;
`+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
reflectionClip=gl_Position;`),h.fragmentShader=`uniform sampler2D wetRiders; varying vec4 reflectionClip;
`+h.fragmentShader}}return{batch:t,render:a,receive:c}}var bu=512,Tu=16,gg=5;function kv(i){let t=new F(...i).normalize(),e=new F(t.z,0,-t.x).normalize(),n=t.clone().cross(e),s=new ne().makeBasis(e,n,t).transpose(),r=Yl(gg),o=new ne,a=o.elements,c=0;function A(p,m,d){c=0;let g=Tu/bu,C=_=>-g*Math.round((_.x*p+_.y*m+_.z*d)/g);s.setPosition(C(e),C(n),0)}function l(p,m,d,g,C,_,x){let y=r.array,E=c++*gg;y[E++]=a[0]*p+a[4]*m+a[8]*d+a[12],y[E++]=a[1]*p+a[5]*m+a[9]*d+a[13],y[E++]=a[0]*g+a[4]*C+a[8]*_+a[12],y[E++]=a[1]*g+a[5]*C+a[9]*_+a[13],y[E]=x}function h(p,m,d){l(p.x,p.y,p.z,m.x,m.y,m.z,d)}function u(p){o.multiplyMatrices(s,p)}function f(p,m,d){u(p),Jl(l,m,d)}return{field:s,reset:A,data:r,begin:u,segment:l,bike:f,limb:h,get count(){return c}}}function mg(i){let t=kv(i),e=new ln(bu,bu,{format:He,depthBuffer:!1}),n=new Ui,s=new ki;n.background=new _t(0);let r=Wl(t.data,[["ends",4,0],["radius",1,4]]),o=new De({depthWrite:!1,depthTest:!1,blending:Jr,blendEquation:rl,blendSrc:ua,blendDst:ua,vertexShader:`
      attribute vec4 ends; attribute float radius;
      varying vec3 dist; varying float halfLen;
      void main(){
        vec2 d=ends.zw-ends.xy;
        float len=length(d);
        vec2 t=len>.0001?d/len:vec2(1.,0.);
        vec2 p=position.xy*(vec2(len*.5,0.)+radius+.022);
        halfLen=len*.5; dist=vec3(p,radius);
        vec2 xy=(ends.xy+ends.zw)*.5+t*p.x+vec2(-t.y,t.x)*p.y;
        gl_Position=vec4(xy*${2/Tu},0.,1.);
      }`,fragmentShader:`
      varying vec3 dist; varying float halfLen;
      void main(){
        float d=length(vec2(max(0.,abs(dist.x)-halfLen),dist.y));
        gl_FragColor=vec4(1.-smoothstep(dist.z-.021,dist.z+.021,d));
      }`}),a=new Yt(r,o);a.frustumCulled=!1,n.add(a);function c(l){ql(r,t),l.setRenderTarget(e),l.render(n,s),l.setRenderTarget(null)}function A(l){let h=l.onBeforeCompile,u=l.customProgramCacheKey();l.customProgramCacheKey=()=>u+"-peloton",l.onBeforeCompile=function(f,p){h.call(this,f,p),f.uniforms.riderMap={value:e.texture},f.uniforms.sunField={value:t.field},f.vertexShader=`uniform mat4 sunField; varying vec2 sunUV;
`+f.vertexShader.replace(/void main\(\)\s*\{/,"void main() { sunUV=(sunField*vec4(position,1.)).xy/"+Tu+".+vec2(.5);"),f.fragmentShader=`
        #define RIDER_MASK
        uniform sampler2D riderMap; varying vec2 sunUV;
        float riderCover(){
          vec2 p=abs(sunUV-.5);
          float fade=1.-smoothstep(.365,.493,max(p.x,p.y));
          return texture2D(riderMap,sunUV).r*fade;
        }
      `+f.fragmentShader}}return{batch:t,render:c,receive:A}}var Ig="vec3(188.,203.,216.)/255.";function Ta(i,t,e=null,n=null){return new De({side:ie,vertexColors:!t,defines:{...t?{ASPHALT:1}:{},...e?{GRASS:1}:{},...i.isCompressedTexture?{INVERT_T:1}:{}},uniforms:{pavementField:yo,chalkMap:Io,forestShade:{value:n},surface:{value:i},stoneMap:{value:e},weather:We},vertexShader:(t?Au:"")+`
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
      ${t?hu:""}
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
    }`,fragmentShader:(t?uu:"")+`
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
      gl_FragColor=vec4(mix(sqrt(base*tint),weather>.5?${Ig}:vec3(.92,.91,.9),haze),1.);
    }`})}function Cg(i){return new De({uniforms:{clouds:{value:i},weather:We},side:$e,depthWrite:!1,vertexShader:`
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
       overcast=mix(${Ig},overcast,smoothstep(.08,.52,d.y));
       gl_FragColor=vec4(mix(c+vec3(.49,.34,.18)*pow(sun,16.)+pow(sun,450.),overcast,min(1.,weather)),1.);
     }`})}var Xl={x:43313.4,z:16197.5,y:1607.4,r:9.8},xg;function _g(i,t,e,n,s){let{x:r,y:o,z:a,r:c}=Xl,A=s?48:80;function l(u,f){let p=[],m=[],d=[],g=[];for(let x=0;x<A;x++){let y=2*Math.PI*x/A;for(let E=0;E<u.length;E++){let[I,v,M]=u[E],B=I*Math.cos(y),b=I*Math.sin(y);if(p.push(r+B,o+v-b*.003,a+b),m.push(B/5,b/5),d.push(M,M,M),E){let T=x*u.length+E,w=(x+1)%A*u.length+E;g.push(T-1,w-1,T,w-1,w,T)}}}let C=new Dt;for(let[x,y,E]of[["position",p,3],["uv",m,2],["color",d,3]])C.setAttribute(x,new gt(y,E));C.setIndex(g),C.computeVertexNormals();let _=new Yt(C,f);_.receiveShadow=!0,i.add(_)}xg??=Ta(e.map,!1),l([[c-.45,.14,2.9],[c,.11,3.4],[c+.04,-.072,1.48],[c+.42,-.075,.29],[12,-.085,.46],[18,-.105,.44],[20,-.15,.38],[20.12,-.151,1.96],[20.33,-.155,1.96],[20.5,-.16,.4],[20.65,-1.95,.14]],xg),l([[0,1.08,.43],[3.4,1.04,.65],[6.8,.62,.95],[c-.4,.08,.69]],n),l([[20.43,-.176,.61],[20.85,-.15,.83],[24.3,-1.49,.69],[26,-2.65,.55]],n),t.position.set(r,o,a),t.rotation.set(0,0,0),t.updateMatrix();let h=(...u)=>i.shape(...u);for(let u=0;u<13;u++){let f=u*2.4,p=1+Math.sqrt(u)*1.47,m=.9+.36*Math.cos(u*13.23);for(let d=0;d<2;d++)h("leaf"+(2+u%2),9998182,p*Math.cos(f),.86+m*.22,p*Math.sin(f),2.7,m,1,0,f+d*Math.PI*.5)}for(let u of[0,1.52,2.96,4.48])for(let f=0;f<2;f++)h("leaf3",9539432,2*Math.cos(u),2.98,2*Math.sin(u),3.8,5.7,1,0,u+f*Math.PI*.5);for(let[u,f,p,m]of[[2.24,r+8.42*Math.sin(2.24),a+8.42*Math.cos(2.24),o],[Math.PI,43297.8,16208.4,o-.3]]){t.position.set(f,m,p),t.rotation.set(0,u,0),t.updateMatrix();for(let d of[-.88,.88])h("bar",7765119,d,.65,0,.045,1.28,.045);h("box",15066846,0,1.42,0,3.34,.87,.09),h("box",1133977,0,1.42,.053,3.26,.78,.036);for(let d=-2;d<=2;d++)for(let g of[-1,1])h("box",16184553,d*.63,1.42+g*.151,.083,.434,.137,.026,0,0,-g*.84)}}function zv(i,t,e,n,s){let r=1/0;for(let o of s){let a=(o.x-i)*o.c-(o.z-t)*o.t,c=(o.x-i)*o.t+(o.z-t)*o.c,A=e*o.c-n*o.t,l=e*o.t+n*o.c;if(Math.abs(A)<1e-8&&Math.abs(a)>o.w||Math.abs(l)<1e-8&&Math.abs(c)>o.d)continue;let h=Math.abs(A)<1e-8?-1/0:(a-Math.sign(A)*o.w)/A,u=Math.abs(l)<1e-8?-1/0:(c-Math.sign(l)*o.d)/l,f=Math.max(0,h,u);if(f>=r)continue;Math.min(Math.abs(A)<1e-8?1/0:(a+Math.sign(A)*o.w)/A,Math.abs(l)<1e-8?1/0:(c+Math.sign(l)*o.d)/l)>f&&(r=f)}return r}function Eg({at:i,direction:t,shoulder:e,urban:n,homes:s,ground:r,shade:o}){function a(u,f,p){let m=u;for(let d=0;d<2;d++){let g=t(m);m-=(f-i(m,0))*Math.sin(g)+(p-i(m,1))*Math.cos(g)}return m}function c(u,f,p,m,d){let g=a(u,f,p);if(!n(g))return m;let C=i(g);return d-C<2.54||Math.abs(C-m)>2.35?m:Math.hypot(f-i(g,0),p-i(g,1))-e(g)<7.3?C+.075:m}function A(u,f,p,m,d,g){let C=a(u,m,d);if(!n(C)||g-i(C)<2.2||g-i(C)>4.8)return!1;let _=i(C,0)-m,x=i(C,1)-d,y=Math.hypot(_,x),E=y-e(C);return E<.45||E>7.4?!1:_*(m-f)+x*(d-p)>.64*y*Math.hypot(m-f,d-p)}let l=new Map;function h(u,f){let p=[];for(let C=u/160-1;C<=u/160+1;C++)for(let[_,x,y,,E,I,v]of s[C]??[])_<u-44||_>u+204||p.push({x,z:y,radius:Math.hypot(E,I)*.5+17,w:E/2,d:I/2,c:Math.cos(v),t:Math.sin(v)});if(!p.length)return;let m=[3,.014,.09,.235,.262],d=[3,.198,.569,.811,.597],g=14536634;for(let C of[-1,1]){let I=function(M){f([M.pt(1.68,-.43),M.pt(2.06,-.43),M.pt(2.06,M.top+.09),M.pt(1.68,M.top+.09)],g,m,[.22,.22,.74,.74])},v=function(){x&&I(x),x=null},_,x;for(let M=u;M<=u+160;M+=2){if(!n(M)){v(),_=null;continue}let B=i(M,0),b=i(M,1),T=i(M),w=e(M),Q=C*Math.cos(t(M)),N=-C*Math.sin(t(M)),U=(P,z)=>[B+Q*(w+P),T+z,b+N*(w+P)],L=zv(B,b,Q,N,p)-w,k=P=>r(B+Q*(w+P),b+N*(w+P))??T,G=L<7.4&&k(L)<T+1.4,H=G?Math.max(1.48,L+.52):1.76,q=1-.46*o(M,C*(w+1.24)),Z=k(12)-T,it=Math.min(1.96,.78+.34*Math.max(0,Z));l.set(C*M,H);let K={pt:U,dist:L,approach:G,light:q,top:it,bank:Z};if(_){let P=_,z=K;if(!(P.approach||z.approach)&&p.some(X=>(X.x-B)*Q+(X.z-b)*N>0&&(X.x-B)**2+(X.z-b)**2<X.radius*X.radius)&&Math.min(P.dist,z.dist)>2.5&&(Math.max(P.bank,z.bank)>.12||Math.floor((M+C*4)/2)%12<9)){x||I(P),x=z;let X=(lt,Ct,Ft,Lt,yt,kt,ae)=>f([P.pt(lt,Ct(P)),z.pt(lt,Ct(z)),z.pt(Ft,Lt(z)),P.pt(Ft,Lt(P))],kt,yt,ae),et=lt=>lt.top,mt=lt=>lt.top+.092;X(1.68,()=>-.43,1.68,et,m,g,[.16,.16,z.light*.84,P.light*.84]),X(1.68-.042,et,1.68-.042,mt,d,11839642,[.53,.53,.8,.8]),X(1.68-.042,mt,2.06,mt,d,15655633,[P.light,z.light,z.light,P.light]),X(2.06,mt,2.06,()=>-1.4,m,9076334,[.85,.85,.28,.28])}else v()}_=K}v()}}return{threshold:c,shopClear:A,build:h,width:(u,f)=>l.get(f*u)??(n(u)&&u>960?1.76:void 0)}}import{elbowCue as TB}from"./relay.js";import{unpack as Hv}from"./packed.js";var Du={near:{pack:"near16.pack",Type:Uint16Array,stride:49,size:651*2403},terrain:{pack:"terrain16.pack",Type:Int16Array,stride:1280,size:1280*640},relief:{pack:"relief.pack",Type:Uint8Array,stride:2048,size:2048*1024}},Ru=8192;function Vv(i,t){let e=new Uint16Array(i),n=0,s=new Uint8Array(i),r=new Uint8Array(Ru);for(let o=0;o<e.length;o+=Ru){let a=Math.min(Ru,e.length-o),c=2*o+a;r.set(s.subarray(2*o,c));for(let A=0;A<a;A++){n=n+r[A]+(s[c+A]<<8)-128&65535;let l=o+A;e[l]=n+(l<t?0:e[l-t])}}}function Kv(i,t){let{Type:e,stride:n,size:s}=Du[i];if(t.byteLength!==s*e.BYTES_PER_ELEMENT)throw Error("Incomplete survey "+i);if(e.BYTES_PER_ELEMENT===2)Vv(t,n);else{let r=new Uint8Array(t),o=0;for(let a=0;a<s;a++)o+=r[a],r[a]=o+(a<n?0:r[a-n])}return t}async function Zl(i){if(typeof DecompressionStream=="function")try{return Kv(i,await Hv(Du[i].pack))}catch(r){console.warn("Using raw terrain for "+i,r)}let t=await fetch(i+".bin"),e=await t.arrayBuffer(),{Type:n,size:s}=Du[i];if(!t.ok||e.byteLength!==s*n.BYTES_PER_ELEMENT)throw Error("Missing survey "+i);return e}function yg(i,t){let e=new Float32Array(i),n=new Int16Array(i),s=new Uint8Array(176);return function(o,a,c,A,l,h=1,u){e.fill(1/0),n.fill(-1);for(let f=0;f<o.length;f++){let p=o[f];if(p===a)continue;let m=s[p.id],d=h*(p.s-a.s);if(p!==c&&d>=t+m*.65)continue;let g=p.x-a.x-A*.45,C=p===c?-1/0:d+(u?u.body[p.id]:g*g*(l<1?1.3:.56))-m*.85,_=i-1;if(!(C>=e[_])){for(;_>0&&C<e[_-1];)e[_]=e[_-1],n[_]=n[_-1],_--;e[_]=C,n[_]=p.id}}s.fill(0),s[a.id]=1;for(let f=0;f<i&&n[f]>=0;f++)s[n[f]]=1;return s}}function vg(){let i=new Float32Array(176),t=new Float32Array(176);function e(s,r,o,a,c){if(o<=0)return 1/0;let A=Math.abs(s),l=Math.abs(r);if(A>=o+a||l>=o+c)return 1/0;let h=Math.max(0,(A+a-o)/(2*a)),u=Math.max(0,(l+c-o)/(2*c));return 1.35*(A/o)**2+6*(h+u)}function n(s,r,o,a){let c=o.elements,A=a.elements,l=c[0]*r.x+c[4]*r.y+c[8]*r.z+c[12],h=c[1]*r.x+c[5]*r.y+c[9]*r.z+c[13],u=c[3]*r.x+c[7]*r.y+c[11]*r.z+c[15];i[s]=e(l+.34*c[4],h+.34*c[5],u+.34*c[7],.32*A[0],.54*A[5]),t[s]=e(l-.32*c[4],h-.32*c[5],u-.32*c[7],.21*A[0],.49*A[5])}return{body:i,bike:t,project:n}}function Bg(i,t,e){let n=e?2:1;return(s,r)=>{let o=Math.floor(s/192),a=Math.floor(r/192),c=t.get(o*1e3+a);if(c===void 0)return null;let A=(s-192*o)/(4*n),l=(r-192*a)/(4*n),h=c+n*(Math.floor(A)+49*Math.floor(l)),u=A%1,f=l%1;return((1-Math.max(u,f))*i[h]+Math.min(u,f)*i[h+50*n]+Math.max(0,u-f)*i[h+n]+Math.max(0,f-u)*i[h+49*n])/20}}function Mg(){let i=[],t=[],e=[],n=[],s=[],r=0;function o(c,A,l,h){let u=i.length/3,f=Math.min(c.y-.18,l-1.5);r=Math.max(r,c.y-l),i.push(c.x,c.y,c.z,c.x,f,c.z);let p=c.x/9,m=c.z/9;t.push(p,m,p,m),e.push(h[0],0,h[2],h[0],0,h[2]),s.push(1,1,1,.57,.57,.57),A||n.push(u-2,u-1,u,u,u-1,u+1)}function a(c,A){if(r<.03)return;let l=new Dt;for(let[u,f,p]of[["position",i,3],["normal",e,3],["uv",t,2],["color",s,3]])l.setAttribute(u,new gt(f,p));l.setIndex(n);let h=new Yt(l,A);h.receiveShadow=!0,c.add(h)}return{add:o,finish:a}}async function jl(i,t,e,n,s){async function r(o,a={}){let c=await fetch(o,{signal:e});if(!c.ok)throw Error("Photo "+o+" returned "+c.status);let A=await c.blob();if(e.aborted)throw e.reason;return createImageBitmap(A,a)}if(!t)return r(i);try{return await r("compact/"+i)}catch(o){if(e.aborted)throw o;return r(i,{resizeWidth:n,resizeHeight:s,resizeQuality:"high"})}}function Ra(i){i.dispose(),i.image.close()}function $l(i,t,e,n,s,r){let o={},a=Array.from({length:n},(l,h)=>({id:-1,request:null,map:o[e+"Map"+h]={value:i},rect:o[e+"Rect"+h]={value:new F}}));async function c(l,h,u,f,p){if(l.request?.abort(),l.request=null,l.map.value!==i&&Ra(l.map.value),l.map.value=i,l.rect.value.set(0,0,0),l.id=h,h<0)return;let m=l.request=new AbortController;try{let d=await jl(u,t,m.signal,s,r);if(l.request!==m){d.close();return}let g=new Ye(d);g.flipY=!1,g.colorSpace=pe,g.anisotropy=t?1:4,g.needsUpdate=!0,l.map.value=g,l.rect.value.set(f,p,0)}catch(d){m.signal.aborted||console.warn("Using regional imagery for "+u,d)}finally{l.request===m&&(l.request=null)}}function A(l,h){let u=l.rect.value;l.map.value!==i&&u.z<1&&(u.z=Math.min(1,u.z+h))}return{uniforms:o,slots:a,replace:c,fade:A}}var Sg=[34015,34016,35015,35016,36015,37015,37016,38015,38016,39016,40015,40016,41015,41016,42015,42016,42018,43014,43015,43016,43017,43018,44014,44015,44017,44018,45017,45018,46017,46018,46019,47017,47018,47019,48018,48019,48020,49019,49020,49021,50019,50020,50021,51018,51019,51020,52018,52019,52020,53016,53017,53018,54017,54018,54019,54020,54021,55018,55019,55020,55021,56020,56021,57020,57021,58019,58020,59019,59020,60019,60020,61019,62019,63019,64018,64019,65019,66019,67019,68019,69019,69020,69021,70020,70021,71020,71021,72021];var Yv=new Set(Sg),vi=768;function wg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"valley",4,vi,vi);return{uniforms:e,update(o,a,c){let A=Math.floor(o/vi-.5),l=Math.floor(a/vi-.5);for(let h=A;h<A+2;h++)for(let u=l;u<l+2;u++){let f=n[(h&1)+2*(u&1)],p=h*1e3+u;if(r(f,c*2.5),f.id===p)continue;let m=Math.max(0,Math.abs(o-(h+.5)*vi)-vi/2),d=Math.max(0,Math.abs(a-(u+.5)*vi)-vi/2),C=m*m+d*d<=365*365&&Yv.has(p)?p:f.id>=0&&Math.abs(Math.floor(f.id/1e3)-h)<=2&&Math.abs(f.id%1e3-u)<=2?f.id:-1;C!==f.id&&s(f,C,"valley/"+h+"-"+u+".jpg",h*vi,u*vi)}}}}var tA=`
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
}`;function bg(i,t,e,n,s,r){let o=Math.max(t,512),a=Math.min(t+160,816);if(o>=a)return;let c=[],A=[],l=[],h=[],u=new F,f=r?6:12;for(let d=o;d<=a;d+=r?2:1){let g=e(d),C=n(d),x=1.1+nn.smoothstep(d,512,578)*(1-nn.smoothstep(d,757,816))*(9+1.5*Math.sin(d*.142)+.6*Math.cos(d*.61));for(let y=0;y<=f;y++){let E=y/f,I=-.76+x*E,v=d+.55*I,M=.38*Math.sin(v*1.18)+.6*Math.sin(v*.42)+.13*Math.cos(d*6.72+I*3),B=C+1.82+E*E*3.6+M*(.6+E*.3)+.21*Math.sin(d*.07);u.set(B,I,0).applyMatrix4(g);let b=c.length/3;c.push(u.x,u.y,u.z),l.push((d+.26*I)/6.7,I/6);let T=(.84+.24*Math.sin(v*1.18))*(.44+.56*nn.smoothstep(I,-.45,1.1));if(h.push(T*.37,T*(.64+E*.22),T*(1.19-.34*E)),d>o&&y){let w=b-f-1;A.push(w-1,w,b,b,b-1,w-1)}}}let p=new Dt;for(let[d,g,C]of[["position",c,3],["uv",l,2],["color",h,3]])p.setAttribute(d,new gt(g,C));p.setIndex(A),p.computeVertexNormals(),s.cutting??=new Me({map:s.stone.map,side:ie,vertexColors:!0,flatShading:!0});let m=new Yt(p,s.cutting);m.receiveShadow=!0,m.castShadow=!r,i.add(m)}import{balance as RB,grip as DB,topGrip as QB}from"./cycling-motion.js";import{spectatorZone as Ss}from"./summit.js";var eA=[2,.024,.512,.091,.571];function Tg(i,t,e,n,s,r,o,a,c){let A=(n-e)*.864;if(A<3||r<2.75||r>4.5)return!1;let l=(e+n)/2,h=Math.min(1.45,A*.22),u=s+r*1.075,f=u-h*.31,p=f-.17;for(let C of[-.5,0,.5]){let _=l+C*A;if(!c(t(_,p),t(_,p,h)))return!1}let m=2*Math.round(A/.88)+1,d=[2314059,9318443,3231344][a],g=16775390;for(let C=0;C<m;C++){let _=l+A*(C/m-.5),x=l+A*((C+1)/m-.5),y=C%2?g:d,E=t(_,f,h),I=t(x,f,h);i([E,I,t(x,u,.025),t(_,u,.025)],eA,[.92,1,.67,.61],y);let v=t(_,p+.032,h),M=t(x,p+.032,h);i([v,M,I,E],eA,[.77,.74,.62,.64],y),o||i([M,v,t((_+x)/2,p,h)],eA,[.74,.77,.82],y)}for(let C of[l-A/2,l+A/2])i([t(C,f,.02),t(C,f,h),t(C,u,.02)],eA,[.34,.58,.68],d);return!0}var Mo=[[-14.9,9.2],[-14.9,-9.2],[-6.9,-8.9],[-1.4,-9],[-1.3,-4.8],[13.9,-5.6],[14.9,4.3],[-6.2,6.1],[-6.3,9.1]],ar=2226.6;function Rg(i,t,e,n){let s=[3,.012,.03,.165,.94],r=[3,.012,.21,.158,.42],o=ar-6.3,a=ar-13.7;for(let c=0;c<Mo.length;c++){let d=function(g,C,_,x,y,E=0,I=r,v=null){i([m(C,_,E),m(g,_,E),m(g,x,E),m(C,x,E)],I,v,y)},[A,l]=Mo[c],[h,u]=Mo[(c+1)%Mo.length],f=Math.hypot(h-A,u-l),p=Math.ceil(f/2.5),m=(g,C,_)=>[A+(h-A)*g+(u-l)*_/f,C,l+(u-l)*g-(h-A)*_/f];for(let g=0;g<p;g++){let C=g/p,_=(g+1)/p;d(C,_,e,o,11577242,0,s,[.29,.29,.75,.75]),d(C,_,o,ar,7830913,0,r,[.82,.82,.55,.55]),d(C,_,o+1.4,o+4.2,3691368,.075,r,[.36,.36,1.6,1.6]),d(C,C+.135/f,o,ar,3553603,.12),n||(d(C,_,o+2.8,o+2.92,2436409,.1),d(C,_,o+4.16,o+4.34,2698806,.1),d(C,_,o+.2,o+.48,10367537,.1))}if(d(0,1,ar-.42,ar,2369077,.19),c===0||c===6)for(let g of[.12,.57])d(g,g+.28,a-.8,o-.46,3487283,.08),d(g+.015,g+.265,a-.8,o-.78,5984583,.12,[3,.29,.08,.72,.48])}for(let[c,A,l,h]of[[0,8,1,6713724],[1,8,2,6713724],[2,8,7,6713724],[2,7,4,9016215],[2,4,3,9016215],[4,7,6,10923440],[4,6,5,10923440]])t.face([c,A,l].map(u=>[Mo[u][0],ar,Mo[u][1]]),h,[0,0,4,3])}function Pg(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=n>>4,o=(s+16*(r%2))%256,a=(o>>5)+8*r,c=16*Math.sin(a*92.1)+8*Math.cos(s*13+n*31),A=Math.round((217+c)*(o%32===0?.68:n%16<2?.49:.8+.2*(n%16)/15));t.set([A,A,A,255],4*(256*n+s))}let e=new Re(t,256,256);return e.wrapS=e.wrapT=Oe,e.generateMipmaps=!0,e.minFilter=Fe,e.magFilter=ce,e.needsUpdate=!0,new Me({map:e,vertexColors:!0,side:ie})}var Qu=[3,.012,.03,.165,.94],Fu=[3,.012,.21,.158,.42],Dg=[3,.38,.63,.62,.91],Qg=[0,1,2,4,5,6,7,8],Fg=[16182754,14273977,14738394,16179659,13818590],Lg=[4671825,3422530,5461603,4212304,6642773,9916473];function Ng(){let i=[],t=[],e=[],n=[],s=new _t,r,o,a,c;function A(u,f,p){r=u,o=f,a=Math.cos(p),c=Math.sin(p)}function l(u,f,p,m){let d=i.length/3;s.set(f);let[g,C,_,x]=p;for(let y=0;y<u.length;y++){let[E,I,v]=u[y];i.push(r+a*E+c*v,I,o+a*v-c*E);let M=m?.[y]??1;t.push(s.r*M,s.g*M,s.b*M),e.push(u.length===3&&y===2?(g+_)*.5:y===1||y===2?_:g,y<2?C:x)}n.push(d,d+1,d+2),u.length===4&&n.push(d,d+2,d+3)}function h(u,f){if(!n.length)return;let p=new Dt;for(let[d,g,C]of[["position",i,3],["uv",e,2],["color",t,3]])p.setAttribute(d,new gt(g,C));p.setIndex(n),p.computeVertexNormals();let m=new Yt(p,f);m.castShadow=m.receiveShadow=!0,u.add(m)}return{origin:A,face:l,add:h}}function Ug([i,t,e,n,s]){let r=i%3,o=2-Math.floor(i/3);return[(r+t)/3,(o+e)/3,(r+n)/3,(o+s)/3]}function*Og(i,t,e,n,s,r,o,a,c){if(!t?.length&&!a)return;let A=Ng(),l=Ng(),h=0;for(let[u,f,p,m,d,g,C,_]of t??[]){let Z=function(it,K,P,z,tt,X){for(let et=0;et<4;et++){let mt=(lt,Ct)=>[it+P*[1,1,-1,-1][lt%4],Ct,K+P*[1,-1,-1,1][lt%4]];if(H([mt(et,z),mt(et+1,z),mt(et+1,tt),mt(et,tt)],Qu,null,X?E:11373429),X){let lt=mt(et,tt),Ct=mt(et+1,tt);l.face([lt,Ct,[it,tt+P*2.75,K]],4212308,[0,0,1,2])}}X||l.face([[it-P,tt,K+P],[it+P,tt,K+P],[it+P,tt,K-P],[it-P,tt,K-P]],3157289,[0,0,.25,.25])};++h%3===0&&(yield i);let x=e(),y=e(),E=Fg[Math.floor(x*Fg.length)],I=Lg[Math.floor(y*Lg.length)],v=Math.cos(C),M=Math.sin(C),B=(it,K)=>n(f+it*v+K*M,p-it*M+K*v)??s(u),b=d/2,T=g/2,w=[B(-b,-T),B(b,-T),B(b,T),B(-b,T)],Q=B(0,0)-.14,N=Math.min(Q-10,...w)-2.8,U=Q+m,L=_?.86:Math.min(.53+.34*x,5.5/T),k=U+T*L,G=_?3:m<4.7?x<.6?3:7:Qg[Math.floor(y*73+x*51)%Qg.length];A.origin(f,p,C),l.origin(f,p,C);let H=(it,K,P,z=E)=>A.face(it,z,Ug(K),P);if(u===64860&&Math.abs(f-26526.97)<.1){Rg(H,l,N,o);continue}for(let it=0;it<4;it++){let K=it%2?g:d,P=(et,mt,lt=0)=>{switch(it){case 0:return[et,mt,T+lt];case 1:return[b+lt,mt,-et];case 2:return[-et,mt,-T-lt];default:return[-b-lt,mt,et]}},z=(et,mt,lt,Ct,Ft,Lt,yt,kt)=>H([P(et,lt,kt),P(mt,lt,kt),P(mt,Ct,kt),P(et,Ct,kt)],Ft,Lt,yt),tt=Math.max(1,Math.round(K/9.5)),X=K/tt;for(let et=0;et<tt;et++){let mt=-K/2+et*X,lt=mt+X,[Ct,,Ft]=P((mt+lt)*.5,0),Lt=Math.min(Q,Math.max(Q-8,B(Ct,Ft)-.18)),yt=a&&!_?a.threshold(u,f+Ct*v+Ft*M,p-Ct*M+Ft*v,Lt,U):Lt,kt=U-yt,ae=Math.max(1,Math.min(7,Math.round(kt/3.05))),Ae=_?3:et===0||G===5?G:(G+et*2)%9,ge=(it+et)%2?.987:.013,Se=1-ge,Ie=At=>{let[re,,Nt]=P(At,0);return B(re,Nt)},Vt=Ie(mt),V=Ie(lt),xe=B(Ct,Ft),Wt=yt-Math.min(Vt,xe,V),ee=Wt>.38?Math.max(N,yt-Wt-.65):yt;if(ee>N+.001&&z(mt,lt,N,ee,Qu,[.19,.19,.48,.48],11246477),Wt>.38){let At=Math.ceil((yt-ee)/(o?2.6:1.6)),re=Math.ceil(X/(o?3.8:2.6)),Nt=(Qt,D)=>.38+.49*nn.smoothstep(Qt-D,-.05,.84);for(let Qt=0;Qt<re;Qt++){let D=mt+X*Qt/re,S=mt+X*(Qt+1)/re,J=Ie(D),ot=Ie(S);for(let at=0;at<At;at++){let pt=ee+(yt-ee)*at/At,ct=ee+(yt-ee)*(at+1)/At,$=.05+.105*((at+Qt)%3);z(D,S,pt,ct,[3,.012,$,.232,$+.16],[Nt(pt,J),Nt(pt,ot),Nt(ct,ot),Nt(ct,J)],14602947)}}!o&&Wt>.83&&z(mt,lt,yt-.14,yt,[3,.204,.57,.82,.6],null,12104358,.034)}if(_){z(mt,lt,yt,U,Qu,[.57,.57,.83,.83]);let At=(mt+lt)/2;z(At-.72,At+.72,yt+kt*.28,U-1.12,Dg,null,7563106,.045)}else{let At=ae===1?U:yt+kt*2/ae,re=kt/ae,Nt=Math.max(Vt,xe,V)-yt,Qt=Nt>.78?Math.min(ae,Math.ceil((Nt-.65)/re)):0;if(Qt){let D=yt+Qt*re,S=Math.ceil(X/(o?4.6:3.8));for(let J=0;J<S;J++){let ot=mt+J*X/S,at=mt+(J+1)*X/S,pt=Ie(ot),ct=Ie(at),$=(st,ft)=>.32+.56*nn.smoothstep(st-ft,-.08,.95);for(let st=0;st<Qt;st++){let ft=yt+st*re,Bt=ft+re,O=.02+.052*((J+st)%3);z(ot,at,ft,Bt,[3,.012,O,.235,O+.335],[$(ft,pt),$(ft,ct),$(Bt,ct),$(Bt,pt)],14602947)}}Qt<ae&&!o&&z(mt,lt,D-.115,D,[3,.2,.57,.82,.6],null,12104358,.032)}else{let D=!1;Ae===8&&ae>=2&&a?.shopClear&&(D=Tg(H,P,mt,lt,yt,re,o,Math.floor(x*3),([J,ot,at],[pt,,ct])=>a.shopClear(u,f+J*v+at*M,p-J*M+at*v,f+pt*v+ct*M,p-pt*M+ct*v,ot)));let S=ae>2?1:.76;if(D){let J=yt+1.075*re,ot=.012+.976*1.075/2;z(mt,lt,yt,J,[Ae,ge,.012,Se,ot],[.62,.62,.38,.38]),z(mt,lt,J,At,[Ae,ge,ot,Se,.988],[.89,.89,S,S])}else z(mt,lt,yt,At,[Ae,ge,.012,Se,ae===1?.485:.988],[.63,.63,S,S])}for(let D=Qt||2;D<ae;D++)z(mt,lt,yt+kt*D/ae,yt+kt*(D+1)/ae,[Ae,ge,.52,Se,.987],[1,1,.78,.78])}}it%2&&(H([P(-T,U),P(T,U),P(0,k)],[0,.17,.51,.74,.596],[.71,.71,.52],G===4?14661797:G===1||G===3?11643553:E),k-U>1.65&&!o&&(z(-.51,.51,U+.12,U+1.24,Fu,null,4602164,.035),z(-.43,.43,U+.18,U+1.17,Dg,null,11840163,.05))),!o&&!(it%2)&&z(-b,b,U-.16,U,Fu,null,4864304,.045)}let q=.31;for(let it of[-1,1]){let K=-it*(b+q),P=-K,z=it*(T+q),tt=U-L*q,X=(d+q*2)/3.2,et=Math.hypot(T+q,k-tt)/3.2;l.face([[K,tt,z],[P,tt,z],[P,k,0],[K,k,0]],I,[0,0,X,et]),H([[K,tt-.16,z],[P,tt-.16,z],[P,tt,z],[K,tt,z]],Fu,null,4667698)}_&&t.some(([,it,K,,P,z,,tt])=>tt&&P*z>d*g&&Math.hypot(it-f,K-p)<26)||(_?Z(b*.54,0,Math.min(.4*b,.65*T,2.4),Q,k+3.2,!0):m>4.3&&Z(d*(x-.5)*.74,.15*T,.32,U-.15,k+.45+y,!1))}a&&(yield i,A.origin(0,0,0),a.build(c,(u,f,p,m)=>A.face(u,f,Ug(p),m))),yield i,A.add(i,r.wall),l.add(i,r.slate)}function Gg(i,t,e,n,s,r,o,a){let c=[],A=[],l=[],h=[],u=new F,f=[[.006,-.12,.32],[.006,.102,.64],[.158,.115,1],[.175,.108,.48],[1.32,.145,.7],[1.34,.133,.46],[1.35,.135,.69],[1.36,-1.5,.21]];for(let d of[-1,1]){let g=!1;for(let C=t;C<=t+160;C+=2){let _=s(C);if(!g&&!_)continue;let x=e(C),y=n(C),E=1-.57*o(C,d*(y+.7)),I=a?.width(C,d)??1.35;f[6][0]=I,f[6][2]=I>1.76?.43:.52,f[7][0]=I+.01;for(let v=0;v<f.length;v++){let[M,B,b]=f[v],T=c.length/3;if(u.set(d*(y+M),B,0).applyMatrix4(x),c.push(u.x,u.y,u.z),A.push(b*.72*E,b*.69*E,b*.63*E),l.push(M,C/2),g&&v){let w=T-f.length;h.push(w-1,T-1,T,w-1,T,w)}}g=_}}if(!h.length)return;let p=new Dt;p.setAttribute("position",new gt(c,3)),p.setAttribute("color",new gt(A,3)),p.setAttribute("uv",new gt(l,2)),p.setIndex(h),p.computeVertexNormals();let m=new Yt(p,r);m.receiveShadow=!0,i.add(m)}function kg(i){let t=new Me({side:ie,vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.pavingGrain={value:i},e.vertexShader=`varying vec2 pathUv;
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
   `)},t}var Lu=new Map;function zg(i,t){Lu.has(t)||Lu.set(t,new rr(t));let e=Lu.get(t).createTile(i);for(let n=0;n<t;n++)e.errors[n]=e.errors[t*(t-1)+n]=e.errors[t*n]=e.errors[t*n+t-1]=1/0;return yu(e),e.update(),n=>{let{vertices:s,triangles:r}=e.getMesh(n),o=new Uint16Array(r.length);for(let a=0;a<o.length;a++){let c=r[a]*2;o[a]=s[c]+s[c+1]*t}return o}}var nA=`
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
}`,Nu=new Map;function Hg(i,t){let e=i*100+t;if(Nu.has(e))return Nu.get(e);let n=[];for(let r=0;r<i-1;r+=t)for(let o=0;o<i-1;o+=t){let a=r*i+o,c=a+t/2*(i+1),A=[];for(let l=0;l<t;l+=o===0?1:t)A.push(a+l*i);for(let l=0;l<t;l+=r+t===i-1?1:t)A.push(a+t*i+l);for(let l=t;l>0;l-=o+t===i-1?1:t)A.push(a+l*i+t);for(let l=t;l>0;l-=r===0?1:t)A.push(a+l);for(let l=0;l<A.length;l++)n.push(c,A[l],A[(l+1)%A.length])}let s=new cs(n,1);return Nu.set(e,s),s}var Vg=()=>Uu("woodlight",1,He),Kg=()=>Uu("crags",1,He),Yg=()=>Uu("pasture",2,an);async function Uu(i,t,e){let n=[];try{let c=await fetch(i+".mip"),A=new Uint8Array(await c.arrayBuffer());if(!c.ok||A.length!==t*(1024*1024-1)/3)throw Error("Invalid "+i+" map");let l=0;for(let h=512;h>=1;h/=2){let u=l+h*h*t;n.push({data:A.subarray(l,u),width:h,height:h}),l=u}}catch(c){console.warn("Using neutral lighting for "+i,c),n.push({data:new Uint8Array(t).fill(128),width:1,height:1})}let{data:s,width:r,height:o}=n[0],a=new Re(s,r,o,e);return a.unpackAlignment=1,a.wrapS=a.wrapT=Oe,a.magFilter=ce,a.minFilter=Fe,a.mipmaps=n,a.generateMipmaps=!1,a.needsUpdate=!0,a}function Wg(){let t=new Float32Array(16384),e=45173,n=o=>o*o*(3-2*o);for(let o=8,a=.63;o<=64;o*=2,a*=.56){let c=Float32Array.from({length:o*o},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5));for(let A=0;A<128;A++){let l=A*o/128,h=Math.floor(l),u=n(l-h),f=h*o,p=(h+1)%o*o;for(let m=0;m<128;m++){let d=m*o/128,g=Math.floor(d),C=(g+1)%o,_=n(d-g),x=c[f+g]*(1-_)+c[f+C]*_,y=c[p+g]*(1-_)+c[p+C]*_;t[A*128+m]+=a*(x*(1-u)+y*u)}}}let s=Uint8ClampedArray.from(t,o=>(o+.5)*255),r=new Re(new Uint8Array(s.buffer),128,128,He);return r.wrapS=r.wrapT=Oe,r.minFilter=r.magFilter=ce,r.needsUpdate=!0,r}function qg(i,t,e){let n=i.jersey,s=n.userData.segments+1,r=8,o=[],a=[],c=[];for(let m of[0,1,5,8,11,13,14])for(let d=0;d<=r;d++){let g=m*s+d*(s-1)/r,C=o.length/3;o.push(...n.attributes.position.array.subarray(3*g,3*g+3)),a.push(...n.attributes.uv.array.subarray(2*g,2*g+2)),d&&m&&c.push(C-r-2,C-r-1,C-1,C-1,C-r-1,C)}let A=i.bunchJersey=new Dt;A.setAttribute("position",new gt(o,3)),A.setAttribute("uv",new gt(a,2)),A.setAttribute("tile",n.attributes.tile.clone()),A.setIndex(c),A.computeVertexNormals();let l=t.bunchJersey=new Me({map:t.jersey.map});l.onBeforeCompile=t.jersey.onBeforeCompile,l.customProgramCacheKey=t.jersey.customProgramCacheKey;let h=new Me({vertexColors:!0});h.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <color_vertex>","vColor = vec4(dot(color,color) == 0.0 ? instanceColor.rgb : color, 1.0);")};let u=1645353,f=15527144;function p(m,d,g=e?5:6){let C=[],_=[],x=[];for(let[E,I,v]of d){let M=new _t(v);for(let B=0;B<g;B++){let b=B*2*Math.PI/g,T=C.length/3,w=B===g-1?T-B:T+1;C.push(Math.sin(b)*I,E-.5,Math.cos(b)*I),_.push(M.r,M.g,M.b),T>=g&&x.push(T-g,w-g,T,T,w-g,w)}}let y=i[m]=new Dt;y.setAttribute("position",new gt(C,3)),y.setAttribute("color",new gt(_,3)),y.setIndex(x),y.computeVertexNormals(),t[m]=h}p("bunchThigh",[[-.14,.013,u],[-.04,.085,u],[.14,.1,u],[.64,.081,u],[.66,.076,0],[1,.062,0],[1.12,.004,0]]),p("bunchCalf",[[-.08,.027,0],[.05,.057,0],[.31,.064,0],[.56,.047,0],[.575,.048,f],[.94,.033,f],[1.08,.036,f]]),p("bunchArm",[[-.12,.031,0],[.08,.05,0],[.82,.032,0],[.87,.038,u],[1.1,.044,u]],4),i.bunchSleeve=new bn(.052,.075,1,6,1,!0)}var Jg=[7300,7900,9e3,9700,9800,10500,10400,10600];function Xg(i,t){let{uniforms:e,slots:n,replace:s,fade:r}=$l(i,t,"ridge",2,1024,1280);return{uniforms:e,update(o,a){let c=Math.floor((o+14.03-26400)/4e3);for(let A=c;A<=c+1;A++){let l=n[A&1],h=A>=0&&A<Jg.length?A:-1;l.id!==h&&s(l,h,"ridges/"+h+".jpg",22400+4e3*h,Jg[h]),r(l,a*2)}}}}var iA=`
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
}`;function Pu(){let i=[],t,e;function n(s,r){if(!(t===s&&e===r)){t=s,e=r;for(let o of i)o.visible=s,r!==void 0&&(o.castShadow=r)}}return{meshes:i,update:n}}function Zg(i,t,e,n){let s=Pu(),r=Pu(),o=Pu(),a=[],c=[];for(let A of i.children)A.selectRocks?a.push(A):A.isInstancedMesh?s.meshes.push(A):A.updateCrowd?c.push(A):A.material===e.paving?r.meshes.push(A):(A.material===e.wall||A.material===e.slate)&&o.meshes.push(A);return(A,l,h,u,f)=>{let p=t-A,m=p<(n?95:210)&&-p<(l?320:170),d=p<29;s.update(m,d),r.update(p<(n?88:155)&&-p<(l?320:176)),o.update(p<(n?175:320)&&!(h&&t<960&&A<960),p<52&&-p<212),i.updatePlants?.(A,l);for(let g of c)g.updateCrowd(A);for(let g of a)g.visible=m,m&&g.selectRocks(u,d?f:null)}}function jg(i,t){let e,n,s,r=0,o=0,a=0,c=0,A=0;function l(u,f,p){let m=Math.min(p,1.45),d=i&&t?Math.sqrt(62e4/(u*f)):m;n=Math.min(m,d),e=Math.min(i?.55:.7,n);let g=Math.max(.68,Math.sqrt(1280*800*.68**2/(u*f)));return s=Math.max(e,Math.min(n,i?g:m)),r=A=o=c=0,a=5,s}function h(u){if(!(u>0)||u>.25){c=0;return}if(c=u>=.125?c+1:0,c>=4&&s>e)return r=A=o=c=0,a=3,s=e,s;if(a>0){a--;return}if(o+=Math.min(.1,u),++r<15)return;let f=o/r;o=r=0,A=f<.0175?A+1:0;let p=f>.045?Math.sqrt(.03/f):f>.026?.91:A>=6?1.055:1,m=Math.min(n,Math.max(e,s*p));if(m!==s)return A=0,a=3,s=m,s}return{reset:l,sample:h}}var Wv=globalThis.requestIdleCallback?.bind(globalThis)??(i=>setTimeout(i,8));function $g(i,t,e=Wv,n=()=>performance.now()){let s=-1,r=null,o=0,a=!1;function c(p){let m=i(p);return m?.next?{iterator:m,done:!1}:{value:m,done:!0}}function A(p){let m=p.iterator.next();p.value=m.value,p.done=m.done}function l(){a||s<0||!e||r?.done||(a=!0,e(h,{timeout:65}))}function h(p){if(a=!1,s<0)return;let m=p&&!p.didTimeout?p.timeRemaining()-.5:2;if(m>=.25||n()-o>=65){let d=n()+Math.min(2,m);for(r??=c(s);!r.done&&(A(r),!(n()>=d)););o=n()}l()}function u(p){p!==s&&(r&&(r.done||r.iterator.return?.(),r.value!=null&&t(r.value),r=null),s=p,o=n(),l())}function f(p){let m=p===s&&r?r:c(p);for(p===s&&(s=-1,r=null);!m.done;)A(m);return m.value}return{prepare:u,take:f}}async function tm(i,t,e){let[n,s]=await Promise.all([fetch("granite.bin").then(a=>a.arrayBuffer()),fo("granite",e)]);s.colorSpace=pe,s.anisotropy=e?1:4,s.wrapS=s.wrapT=Oe,t.stone=new Me({map:s}),t.stone.onBeforeCompile=a=>{a.uniforms.rockWeather=We,a.vertexShader=`varying vec4 rockPosition;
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
    `)};let r=new Uint32Array(n),o=0;for(let a=0;a<6;a++){let c=r[o++],A=r[o++];if(a>=3===e||a===4){let l=new Dt,h=new Os(new Float32Array(n,o*4,c*8),8);l.setAttribute("position",new Ln(h,3,0)),l.setAttribute("normal",new Ln(h,3,3)),l.setAttribute("uv",new Ln(h,2,6)),l.setIndex(new Ht(new Uint16Array(new Uint32Array(n,(o+c*8)*4,A)),1)),a===4&&!e?(i.scree=l,t.scree=t.stone):i["scan"+a%3]=l,t["scan"+a%3]=t.stone}o+=c*8+A}}function em(i,t=!1){i.anisotropy=1;let e=new je({map:i,vertexColors:!0,side:ie,alphaTest:.26});return e.onBeforeCompile=n=>{n.uniforms.weather=We,n.vertexShader=`varying vec2 blade;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blade=fract(uv*vec2(4.,2.));`),t||(n.uniforms.grassTime=Kn,n.uniforms.grassWind=Wi,n.vertexShader=`uniform float grassTime,grassWind;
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
  `)},e.customProgramCacheKey=()=>t?"staticMeadow":"windMeadow",e}function nm(i,t,e){let n=i+47381,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[],a=[],c=[],A=[],l=[],h=new F;function u(m,d,g,C,_,x,y,E){let I=t?5:10,v=.65+.25*Math.sin(.185*d+g)+.1*Math.sin(.047*d),M=y?Math.round(v*(t?5:11)):0,B=E&&x>.14?Math.round(v*(t?8:21)):0,b=9+5*(1+Math.sin(.17*d+g)),T;for(let w=0;w<I+M+B;w++){let Q=w>=I+M;w===I+M&&(T=n,n=Math.imul(d+g,7585053));let N=w>=I,U=s()*2-1,L=Q?b+s()*7:N?3.12+s()*s()*5.8:w===0?.12+.18*s():.42+s()*s()*2.3,k=L>.63&&(_>=2||N&&s()<.22),G=Q?s()<.75?0:1:w===0?0:s()<.36?1:s()<.13?s()<.6?4:5:k?[2,3,6,7][Math.floor(s()*4)]:0,H=.5+.5*Math.sin(.41*d+1.7*g+.93*L);(G===4||G===5)&&H<.57&&(G=0);let q=(N?1:(.66+.34*H)*Math.min(1,.56+.48*L))*(G===4?.74:1)*(.41+s()*.58)*(w===0?.48:k?1.65:1)*(.52+v)*(Q?.64:1),Z=Math.min(1.34*q,.2+1.78*L),it=-.05-.055*Math.max(0,L-.36)**2-q*.1,K=s()*1.88-.94,P=Math.cos(K)*Z*.5,z=Math.sin(K)*Z*.5,tt,X;if(N&&(h.set(g*(C+L)-P,0,U-z).applyMatrix4(m),Q&&!E(h.x,h.z,Z)||(tt=y(h.x,h.z),h.set(g*(C+L)+P,0,U+z).applyMatrix4(m),X=y(h.x,h.z),tt==null||X==null||Math.abs(tt-X)>q*.85)))continue;let et=G%4*.25,mt=G<4?.5:0,lt=(1.35+s()*.79)*(_>=2?.9:1.14)*(G===1?.53:G===4?.38:G===5?.76:1),Ct=g*(C+L),Ft=e&&!N?e(d-U+z,Ct-P):0,Lt=e&&!N?e(d-U-z,Ct+P):0,yt=r.length/3;N||l.push(yt*3,g,d);for(let kt=0;kt<4;kt++){let ae=kt%2?1:-1,Ae=kt>=2?1:0;h.set(g*(C+L)+ae*P,it+Ae*q,U+ae*z).applyMatrix4(m),N&&(h.y=(ae<0?tt:X)+(Ae-.19)*q),r.push(h.x,h.y,h.z);let Ge=ae<0?Ft:Lt,ge=lt*(Ae?1.24:.46)*(t?1.22:1);o.push(ge*(x>.2?1.1:1)*(1-.58*Ge),ge*(1-.49*Ge),ge*.96*(1-.32*Ge)),a.push(et+(ae>0?.247:.003),mt+(Ae?.493:.007))}c.push(yt,yt+1,yt+2,yt+2,yt+1,yt+3)}T!==void 0&&(n=T)}function f(m,d,g){let C=g&&new Float32Array(g.pos.length/3);for(let _=0;_<l.length;_+=3){if(l[_+1]!==m)continue;let x=l[_],y=l[_+2],E=r[x+7]-r[x+1];if(g){let{pos:I,columns:v,begin:M}=g,B=(r[x]+r[x+3])*.5,b=(r[x+2]+r[x+5])*.5,T=.62+Math.min(1.18,E)*.94,w=(y-M)/2,Q=Math.min(.56,.68*E);for(let N=w-1;N<=w+1;N++)if(!(N<=0||(N+1)*v>=C.length))for(let U=N*v;U<(N+1)*v;U++){let L=I[3*U]-B,k=I[3*U+2]-b,G=1-(L*L+k*k)/(T*T);G>0&&(C[U]=Math.max(C[U],Q*G*G))}}for(let I=x;I<=x+3;I+=3){let v=d(y,r[I],r[I+2]);v!=null&&(r[I+1]=v-.18*E,r[I+7]=v+.82*E)}}if(g)for(let _=0;_<C.length;_++)g.colors[_*3]*=1-C[_],g.colors[_*3+1]*=1-.89*C[_],g.colors[_*3+2]*=1-.77*C[_]}function p(m,d){if(!c.length)return;let g=new Dt;g.setAttribute("position",new gt(r,3)),g.setAttribute("color",new gt(o,3)),g.setAttribute("uv",new gt(a,2)),g.setIndex(c);let C=new Yt(g,d);A.push(c.length),m.updatePlants=(_,x=!1)=>{let y=t?40:66,E=Math.max(0,Math.floor((_-i-(x?y:7))/2)),I=Math.min(A.length-1,Math.ceil((_-i+(x?7:y))/2));C.visible=I>E&&A[I]>A[E],C.visible&&g.setDrawRange(A[E],A[I]-A[E])},m.add(C)}return{add:u,finish:p,groundRoots:f,mark:()=>A.push(c.length)}}var im=new ve({side:ie,color:10660011,specular:5396841,shininess:27,vertexColors:!0,flatShading:!0});im.onBeforeCompile=i=>{i.uniforms.weather=We,i.vertexShader=`varying vec2 panel;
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
  `)};var Ou=[[.21,.49,.52],[.115,.56,.92],[.115,.595,1],[.19,.655,.54],[.115,.72,.88],[.115,.757,1],[.205,.82,1.24],[.22,.82,1.32]];function sm(){let i=[],t=[],e=[],n=[],s=new F;function r(a,c,A,l,h){for(let u=0;u<Ou.length;u++){let[f,p,m]=Ou[u],d=i.length/3;if(s.set((l+f)*a,p,0).applyMatrix4(A),i.push(s.x,s.y,s.z),t.push(m,m,m),e.push(c,p),h&&u){let g=d-Ou.length;n.push(g-1,g,d,d,d-1,g-1)}}}function o(a){if(!n.length)return;let c=new Dt;for(let[l,h,u]of[["position",i,3],["uv",e,2],["color",t,3]])c.setAttribute(l,new gt(h,u));c.setIndex(n),c.computeVertexNormals();let A=new Yt(c,im);A.receiveShadow=!0,A.castShadow=!0,a.add(A)}return{add:r,finish:o}}var Be=(i,t,e)=>{let n=Math.max(0,Math.min(1,(i-t)/(e-t)));return n*n*(3-2*n)};function lm(i,t,e,n){let s=t-i.glanceAt;if(!i.glanceYaw||s<0||s>1)return 0;let r=.69+i.id*7%9*.026,o=s/r;return i.glanceYaw*Be(o,0,.32)*(1-Be(o,.48,1))*(1-Be(Math.abs(e),.08,.29))*(1-.58*n)*(1-.35*(i.stand||0))}function Am(i){let t=i.feed;if(!t)return null;let e=t.delay||0,n=Math.max(0,t.elapsed-e)/(t.duration-e),s=Math.min(Be(n,0,.18),1-Be(n,.82,1)),r=Math.min(Be(n,.3,.47),1-Be(n,.53,.7)),o=Math.min(Be(n,0,.16),1-Be(n,.2,.37))+Math.min(Be(n,.63,.8),1-Be(n,.84,1)),a=t.drink?o*(t.slot?1.47:1.69):0;return{u:n,reach:s,sip:r,down:o,lean:a,drink:t.drink,slot:t.slot}}var Da=[[0,.61,.042,.229],[0,.558,-.128,-.85]];function hm(i,t,e,n,s,r,o=0,a=0,c,A=-.09){let l=(Z,it,K,P)=>n("bidon",16777215,Z,it,K,1,1,1,P);for(let Z=0;Z<2;Z++)Z<e&&l(...Da[Z]);if(!t)return;let{u:h,drink:u,reach:f,sip:p,slot:m}=t,d=Math.min(Be(h,.18,.44),1-Be(h,.56,.82)),g=Be(h,.54,.72),C=Be(d,0,.32),_=!u&&c?tu(c,m,C):null,[x,y,E,I]=u?Da[m]:[.119,1.22,.17,0],v=I+(1.18-I)*d+.71*p,M=.065,B=M*(1-d),b=u?new F(x+.036,y+M*Math.cos(I),E+M*Math.sin(I)):_?new F(_.x+.012,_.y-.018,_.z):new F(x,y,E),T=A+.15*p,w=o+.075*Math.sin(a),Q=-.075*Math.cos(a),N=s+.081+Q*Math.cos(T)+.106*Math.sin(T),U=r-.122+Q*Math.sin(T)-.106*Math.cos(T),L=.012+.012*d,k=.018+.014*d,G=u?new F(w+.036,N-.105*Math.cos(v),U-.105*Math.sin(v)):new F(w+L,N-k-.054*Math.cos(1.42),U-.054*Math.sin(1.42)),H=1-d,q=b.multiplyScalar(H*H*H).addScaledVector(new F(u?.33:.39,u?.86:1.01,u?-.17:.08),3*H*H*d).addScaledVector(new F(.32,1.04,r-.43),3*H*d*d).addScaledVector(G,d**3);if(i.lerp(q,f),i.x+=(u?.095:.14+(2-m)*.024)*4*f*(1-f),u||(i.y-=(2-m)*.021*4*f*(1-f)),u)h<.18||h>.82?l(x,y,E,I):l(i.x-.036,i.y-B*Math.cos(v),i.z-B*Math.sin(v),v);else if(_&&h<.82){let Z=h<.18?_:new F(i.x-L,i.y+k,i.z),it=1-Be(h,.757,.82);eu(n,Z,d,g,Tp(m,C)*it)}}var qv=new F(0,0,1),rm=new F,om=new ye,am=new ye,cm=new An;function um(i,t,e,n,s,r){return rm.subVectors(t,i).normalize(),om.setFromUnitVectors(qv,rm),am.setFromEuler(cm.set(n,s,r)).slerp(om,e),cm.setFromQuaternion(am)}var Jv=new F,Xv=new F;function fm(i,t,e,n,s=0,r=0,o=0){let a=Jv.subVectors(t,i),c=a.length();a.normalize();let A=Be(o,0,.42)*(1-Be(t.y,1.13,1.36)),l=Xv.set(e*(.52-.42*s+1.25*r+.58*o),-1+.86*A,.86-1.35*s-.8*A);l.addScaledVector(a,-l.dot(a)).normalize();let h=.304,u=.315,f=(c*c+h*h-u*u)/(2*Math.max(.01,c));n.copy(i).addScaledVector(a,f).addScaledVector(l,Math.sqrt(Math.max(0,h*h-f*f)))}function dm(i,t){let e=0;for(let n of t){if(n===i||n.finish)continue;let s=i.s-n.s,r=n.x-i.x;if(s<-.3||s>4.25||r<0||r>1.72)continue;let o=Be(s,-.3,.85)*(1-Be(s,2.3,4.25)),a=Be(r,0,.38)*(1-Be(r,.98,1.72));e=Math.max(e,o*a)}return e}function pm(i,t,e,n,s,r,o){let a=new F(n*.135,1.19,.185),c=r<2,A=s?-.046:.052,l=t.clone();l.y+=A;let h=c?Da[r]:null,u=h?new F(n*.07,h[1]+A,h[2]-.03):a,f=new F(n*.36,1.01,.012),p=Be(e,0,.19),m=Be(e,.19,.45),d=Be(e,.16,.45),g=Be(e,.55,.7),C=Be(e,.7,.87),_=Be(e,.87,1);if(s){let E=i.clone();i.lerp(a,p).lerp(l,m).lerp(E,Be(e,.55,.86))}else{let E=i.clone();i.lerp(l,d).lerp(f,g).lerp(u,C).lerp(E,_)}if(s?e<.19||e>=.5:e<.5)return;let x=i.clone();x.y-=A;let y=s?0:(h?.[3]??0)*C;if(!s&&e>=.87){if(!c)return;x.set(h[0],h[1],h[2])}c?o("bidon",16777215,x.x,x.y,x.z,1,1,1,y):o("box",16734525,x.x,x.y,x.z,.072,.158,.032)}function gm(i){return Be(i,.59,.78)*(1-Be(i,.87,1))}function sA(){return{pedal:new F,ankle:new F,knee:new F,hip:new F,shoe:null,quad:0,calf:0,pitch:0}}var Zv=new F,jv=new F,$v=new F;function Im(i,t,e,n,s=0,r=0,o=null,a=sA()){let c=i+(t>0?Math.PI:0),A=Math.cos(c),l=Math.sin(c),h=a.pedal.set(.095*t,.32+.169*A,.03-.169*l),f=-(o?.heelRise??.125+.16*Math.max(0,Math.min(1,e/.065)))+.142*l+.068*A+.062*l*A,p=-.055+(o?.ankleDrive??1)*(f+.055),m=t*(o?.footLoad||0);p+=.16*m*Math.max(0,m>0?-A:A);let d=h;if(o?.support===t&&o.free>0){let{free:N,travel:U,rock:L}=o,k=4*N*(1-N),G=t*(.242+.012*(1-t)),H=(.038-G*Math.sin(L))/Math.cos(L);d=(a.shoe&&a.shoe!==h?a.shoe:new F).set(G,H,-.066+Math.min(U,.21)),d.lerp(h,1-N),d.x+=t*.052*k,d.y+=.065*k,p+=(-.39-p)*N}let g=a.ankle.set(d.x,d.y+.063*Math.cos(p)-.065*Math.sin(p),d.z+.063*Math.sin(p)+.065*Math.cos(p)),C=a.hip.set((o?.hipX??.088)*t+s,1.017+e+t*(o?.hipY??0),.165-n+t*(o?.hipZ??0)),_=Zv.subVectors(C,g),x=_.length();_.normalize();let y=Math.max(0,-t*r)*Math.max(0,A),E=jv.set(t*(.045+.045*A+y),_.z,-_.y);E.addScaledVector(_,-E.dot(_)).normalize();let I=.449,v=.439,M=(x*x+v*v-I*I)/(2*x),B=Math.sqrt(Math.max(0,v*v-M*M)),b=a.knee.copy(g).addScaledVector(_,M);if(t*(b.x+B*E.x)<.087&&B>1e-6){let N=$v.set(t,0,0);N.addScaledVector(_,-N.dot(_)).normalize();let U=Math.min(1,(.087-t*b.x)/(B*Math.abs(N.x)));E.addScaledVector(N,-E.dot(N)).normalize().multiplyScalar(Math.sqrt(1-U*U)).addScaledVector(N,U)}b.addScaledVector(E,B);let T=o?.tension??0,w=Math.max(0,.866*l+.5*A),Q=Math.max(0,.766*l-.643*A);return a.quad=T*w*w,a.calf=T*Q*Q,a.shoe=d,a.pitch=p,a}var mm=[[-.16,.018,.026,.008,0],[-.1,.066,.08,.008,0],[0,.086,.099,.004,0],[.15,.09,.101,.001,0],[.3,.088,.1,-.004,0],[.47,.084,.096,-.004,0],[.59,.079,.088,-.002,0],[.605,.08,.089,-.002,1],[.64,.078,.087,-.002,1],[.65,.076,.084,-.002,0],[.655,.074,.083,-.002,2],[.74,.072,.078,-.005,2],[.86,.062,.065,-.005,2],[.94,.059,.061,-.004,2],[1,.058,.061,-.004,2],[1.06,.054,.054,0,2],[1.17,.056,.057,.007,2],[1.29,.059,.064,.012,2],[1.39,.057,.062,.012,2],[1.5,.049,.054,.009,2],[1.55,.045,.05,.006,2],[1.555,.047,.052,.006,0],[1.574,.046,.051,.006,0],[1.58,.046,.051,.006,3],[1.602,.045,.05,.005,3],[1.608,.045,.05,.005,1],[1.624,.044,.049,.004,1],[1.63,.044,.049,.004,3],[1.76,.037,.041,.001,3],[1.9,.032,.036,.002,3],[1.99,.034,.038,.002,3],[2.05,.031,.031,.002,3]];function Cm(i){let t=i?[0,1,2,3,5,6,7,8,10,12,13,14,15,16,17,19,20,21,23,28,29,31].map(x=>mm[x]):mm.slice(),e=t.findIndex(([x])=>x===1);t.splice(e,1,[.97,.0585,.061,-.004,2],t[e],[1.03,.056,.058,-.002,2]);let n=i?8:14,s=i?8:22,{geometry:r,position:o,normal:a,next:c,reset:A,finish:l}=kl(t.length,n,s,C);r.userData.bareBand={sides:n,rows:t.length,first:t.findIndex(x=>x[4]===2),last:t.findLastIndex(x=>x[4]===2)};let h=new ve({vertexColors:!0,shininess:15,specular:1513252}),u=new Yt(r,h);i||Ul(u,t.length,n,[0,1,2,3,5,7,11,12,13,14,15,16,17,19,21,23,30,31,32,33]),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.renderOrder=-4;let f=[new _t(2435128),null,null,new _t(15658737)],p=Array.from({length:n},(x,y)=>[Math.sin(2*Math.PI*y/n),Math.cos(2*Math.PI*y/n)]),m=[-1,1].map(x=>{let y=new Float32Array(t.length*n);for(let[E,[I,,,,v]]of t.entries())for(let[M,[B,b]]of p.entries()){let T=Math.max(0,-x*B),w=Math.max(0,b),Q=Math.exp(-(((I-1)/.105)**2)),N=Math.exp(-(((I-1.32)/.21)**2)),U=Math.exp(-(((I-.655)/.052)**2)),L=Math.exp(-(((I-1.56)/.048)**2)),k=v===0&&x*B>.55?1.52:1,G=v===2?.88-.3*Q*w-.24*U-.15*L+N*(.29*w-.17*T)+.14*w*w:1;y[E*n+M]=k*G*(1-.36*T)*(I<.15?.72:1)*(I>1.93?.76:1)}return y}),d=[-1,1].map(x=>{let y=B=>t.map(([b,T,w,Q])=>p.map(([N,U])=>{let L=x*N,k=Math.max(0,U),G=Math.max(0,-U),H=(Ct,Ft)=>Math.exp(-(((b-Ct)/Ft)**2)),q=H(1.36,.166)*Math.max(0,-L),Z=H(1.275,.135)*Math.max(0,L),it=q+Z,K=H(1.8,.123),P=H(.69,.184)*Math.max(0,-L),z=N*(T+.004*it+.003*P-.004*K*k+.003*H(1.94-.033*L,.05)),tt=Q+U*w+k*(.018*it-.005*H(1.32,.17)+.004*K*k)-G*(.005*P+.004*H(.99,.064)*G),X=b>1.06&&b<1.55?H(1.31-.036*L,.129):0,et=b>.15&&b<.94?H(.58-.07*L,.203):0,mt=N*(X*(.0027*k-.0012*G)+et*(.0027*G-.001*k)),lt=X*k*(.002+.005*it)-et*G*(.003+.002*P);return new F(z+B*mt,-.444*b,tt+B*lt)})),E=y(0),I=y(1);function v(B,b,T){let w=B[Math.min(b+1,B.length-1)][T].clone().sub(B[Math.max(0,b-1)][T]),Q=B[b][(T+1)%n].clone().sub(B[b][(T+n-1)%n]);return w.cross(Q).normalize()}let M=new Float32Array(E.length*n*12);for(let B=0;B<E.length;B++)for(let b=0;b<n;b++){let T=E[B][b],w=v(E,B,b),Q=v(I,B,b).sub(w),N=Math.max(0,.142-Math.abs(t[B][0]-1))**2/(4*.142)*(1-nn.smoothstep(T.z,-.025,.047)),U=B*n+b;M.set([T.x,T.z,w.x,w.y,w.z,N,I[B][b].x-T.x,I[B][b].z-T.z,Q.x,Q.y,Q.z,m[x>0?1:0][U]],12*U)}return M}),g=t.map(([x])=>nn.smoothstep(x,.56,1.44));function C(x,y,E,I,v){let M=d[v>0?1:0];f[1]=yi(I),f[2]=yi(E);let B=11;for(let b of t){let T=f[b[4]];for(let w=0;w<n;w++,B+=12){let Q=M[B];x.setXYZ(y++,Q*T.r,Q*T.g,Q*T.b)}}}function _(x,y,E,I,v){let{hip:M,knee:B,ankle:b}=y,T=Math.atan2(B.z-M.z,M.y-B.y),w=Math.atan2(b.z-B.z,B.y-b.y),Q=M.x+b.x-2*B.x,N=M.y+b.y-2*B.y,U=M.z+b.z-2*B.z,L=x.elements,k=d[E>0?1:0],G=0,H=c(I,v,E);H||u.position.set(L[12],L[13],L[14]);let q=L[12]-u.position.x,Z=L[13]-u.position.y,it=L[14]-u.position.z;for(let K=0;K<t.length;K++){let P=t[K][0],z=P<1?M:B,tt=P<1?B:b,X=P<1?P:P-1,et=z.x+(tt.x-z.x)*X,mt=z.y+(tt.y-z.y)*X,lt=z.z+(tt.z-z.z)*X,Ct=g[K],Ft=T+(w-T)*Ct,Lt=Math.sin(Ft),yt=Math.cos(Ft),kt=P<1?y.quad:y.calf;for(let ae=0;ae<n;ae++,G+=12){let Ae=k[G]+kt*k[G+6],Ge=k[G+1]+kt*k[G+7],ge=k[G+2]+kt*k[G+8],Se=k[G+3]+kt*k[G+9],Ie=k[G+4]+kt*k[G+10],Vt=k[G+5],V=et+Ae+Vt*Q,xe=mt+Lt*Ge+Vt*N,Wt=lt+yt*Ge+Vt*U,ee=Ie*Lt+Se*yt,At=Ie*yt-Se*Lt;o.setXYZ(H,L[0]*V+L[4]*xe+L[8]*Wt+q,L[1]*V+L[5]*xe+L[9]*Wt+Z,L[2]*V+L[6]*xe+L[10]*Wt+it),a.setXYZ(H,L[0]*ge+L[4]*ee+L[8]*At,L[1]*ge+L[5]*ee+L[9]*At,L[2]*ge+L[6]*ee+L[10]*At),H++}}}return{mesh:u,add:_,finish:l,reset:A,rivals:s/2-1}}function Bs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Dt;c.morphTargetsRelative=a;let A=0;for(let l=0;l<i.length;++l){let h=i[l],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,p,l),A+=p}}if(e){let l=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+l);l+=i[u].attributes.position.count}c.setIndex(h)}for(let l in r){let h=rA(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in o){let h=o[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let u=0;u<h;++u){let f=[];for(let m=0;m<o[l].length;++m)f.push(o[l][m][u]);let p=rA(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}}return c}function rA(i){let t,e,n,s=-1,r=0;for(let A=0;A<i.length;++A){let l=i[A];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=l.isInterleavedBufferAttribute?qe:l.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Ht(o,e,n),c=0;for(let A=0;A<i.length;++A){let l=i[A];if(l.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=l.count;u<f;u++)for(let p=0;p<e;p++){let m=l.getComponent(u,p);a.setComponent(u+h,p,m)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var tB=new Float64Array(1),xT=new Int32Array(tB.buffer);var Gu=[[-148,4,26,32],[-143,21,21,41],[-132,37,15,49],[-115,46,10,54],[-89,51,6,59],[-60,52,5,64],[-33,51,5,73],[-9,49,5,86],[13,46,6,96],[32,43,10,97],[53,41,13,91],[74,42,12,93],[91,41,10,101],[106,37,9,105],[117,30,10,101],[124,21,12,92],[128,12,17,83],[130,3,28,69]],Qa=1514277,oA=3290435,eB=16119023,ku=10924734;function zu(i,t=!1){let e=t||i,n=i&&t?[0,3,5,8,10,12,14,17].map(p=>Gu[p]):e?[0,2,4,6,8,10,12,14,16,17].map(p=>Gu[p]):Gu,s=t&&i?[[0,1],[.88,.69],[1,.23],[.9,.1],[0,0]]:e?[[0,1],[.68,.87],[.98,.53],[1,.22],[.97,.15],[0,0]]:[[0,1],[.38,.97],[.72,.86],[.93,.67],[1,.4],[1,.235],[.995,.19],[.97,.15],[.82,.043],[0,0]],r=s.concat(s.slice(1,-1).reverse().map(([p,m])=>[-p,m])),o=[],a=[],c=[],A=r.length;for(let[p,m,d,g]of n)for(let[C,[_,x]]of r.entries()){let y=o.length/3;o.push(_*m,d+(g-d)*x,p);let E=x<=.15?Qa:x<.2||p>32&&p<117&&x>.85?oA:p>=128?Qa:p>=117?ku:eB;if(new _t(E).multiplyScalar(x<.25?.68:1).toArray(a,y*3),y>=A){let I=C===A-1?y-A+1:y+1;c.push(y-A,y,I,I,I-A,y-A)}}for(let p=1;p<A-1;p++){let m=o.length/3-A;c.push(0,p,p+1,m,m+p+1,m+p)}let l=new Dt;l.setIndex(c),l.setAttribute("position",new gt(o,3)),l.setAttribute("color",new gt(a,3)),l.computeVertexNormals();let h=[l];function u(p,m,d,g,C){p.translate(d,g,C),p.deleteAttribute("uv");let _=[],x=new _t(m);for(let y=0;y<p.attributes.position.count;y++)x.toArray(_,y*3);p.setAttribute("color",new gt(_,3)),h.push(p)}if(!t){u(new vn(44,7,45),oA,0,3,0),u(new vn(37,6,28),Qa,0,8,99);for(let[d,g,C]of[[-34,73,51],[1,91,48]]){let _=new Hn([-1,-.74,0,.74,1].map(x=>new F(x*C,g+2-21*x*x,d)));u(new si(_,i?4:8,3.4,5),ku,0,0,0);for(let x of[-1,1]){let y=new bn(10,11,7,i?7:12).rotateZ(Math.PI/2);u(y,Qa,x*(C-1),g-20,d),i||u(new bn(6,6,1,10).rotateZ(Math.PI/2),ku,x*(C+2.5),g-20,d)}}let p=new Yt(l,null),m=new Aa;m.ray.direction.set(0,-1,0),p.material={side:Tn};for(let d of[-1,1])if(u(new vn(6,8,41).rotateX(.41),Qa,d*40,52,77),!i)for(let g=0;g<5;g++)for(let C=0;C<2;C++){let _=-92+g*7,x=d*(18+C*9);m.ray.origin.set(x,120,_);let y=m.intersectObject(p,!1)[0],E=new na(1.6,6);E.applyQuaternion(new ye().setFromUnitVectors(new F(0,0,1),y.face.normal)),u(E,oA,x,y.point.y+.45,_)}}let f=Bs(h);for(let p of h)p.dispose();return f.scale(.001,.001,.001)}var Hu=()=>new ve({vertexColors:!0,shininess:34,specular:2369072});function Vu(i,t){let e=[],n=[],s=[];function c(l,h){let u=e.length/3;for(let[p,[m,d,g,C,_,x]]of l.entries()){let y=x===null?new _t(0):new _t(x);for(let E=0;E<h;E++){let I=2*Math.PI*E/h;if(e.push(i*(m+C*Math.cos(I)),d+_*Math.sin(I),g),n.push(y.r,y.g,y.b),!p)continue;let v=u+p*h+E,M=u+p*h+(E+1)%h;s.push(v-h,M-h,v,v,M-h,M)}}let f=u+(l.length-1)*h;for(let p=1;p<h-1;p++)s.push(u,u+p+1,u+p,f,f+p,f+p+1)}c([[.012,-.004,-.052,.029,.013,1053985],[.009,.004,-.038,.041,.028,2369846],[.005,.011,-.006,.042,.033,2369846],[.002,.016,.016,.035,.029,1053985],[.002,.018,.022,.034,.029,11581890],[.002,.019,.026,.033,.03,1053985],[.001,.022,.041,.029,.028,1053985]],t?6:8);for(let l=0;l<4;l++){let h=.036-l*.017,u=-.062+.004*l;c([[h-.009,-.034,u-.004,.005,.006,null],[h-.003,-.021,u,.008,.014,null],[h,.001,u+.012,.009,.013,null],[h,.006,-.033,.009,.014,null]],t?4:5)}c([[-.026,-.024,-.038,.007,.008,null],[-.036,-.013,-.022,.011,.015,null],[-.032,.005,.004,.014,.017,2369846]],t?4:6),i<0&&s.reverse();let A=new Dt;return A.setAttribute("position",new gt(e,3)),A.setAttribute("color",new gt(n,3)),A.setIndex(s),A.computeVertexNormals(),A}function xm(){let i=new Me({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>","vColor=vec4(dot(color,color)==0. ? instanceColor.rgb : color,1.);")},i}var _m=[[-.115,.012,.014,-.067],[-.109,.032,.029,-.062],[-.098,.048,.046,-.052],[-.087,.057,.055,-.04],[-.079,.063,.066,-.035],[-.071,.067,.071,-.032],[-.064,.069,.074,-.029],[-.054,.072,.082,-.018],[-.048,.075,.084,-.016],[-.04,.078,.086,-.014],[-.028,.081,.089,-.011],[-.005,.086,.095,-.004],[.035,.089,.097,.003],[.089,.064,.072,.012],[.113,.024,.024,.01]];function Em(i,t){let e=i?t?16:24:36,n=new fn(1,1,e,_m.length-1),s=n.attributes.position,r=a=>Math.exp(-a*a);_m.forEach(([a,c,A,l],h)=>{for(let u=0;u<=e;u++){let f=2*u/e-1,p=Math.PI*f*(.41+.59*f*f),m=-Math.sin(p)*c,d=Math.cos(p),g=(.024*r((a+.04)/.013)+.016*r((a+.014)/.023))*r(m/.012),C=.01*r((a+.048)/.006)*r((Math.abs(m)-.011)/.007),_=.009*r((a+.037)/.022)*r((Math.abs(m)-.043)/.022),x=.003*r((a+.075)/.012)*r(m/.022);s.setXYZ(h*(e+1)+u,m,a,l-A*d-Math.max(0,d)*(g+C+_+x))}});let o=n.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return n.computeVertexNormals(),n.userData.region=1,n}function ym(i,t){let e=new Uint8Array(i.attributes.position.count),n=0;for(let r of t){let o=n+r.attributes.position.count;e.fill(r.userData.region||0,n,o),n=o}i.setAttribute("region",new Ht(e,1)),i.setAttribute("bib",new In(new Float32Array(160),1));let s=new ve({vertexColors:!0,shininess:20,specular:1381400});return s.onBeforeCompile=r=>{let o=`varying vec4 facePoint; varying vec3 styleSeed;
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
    `)},s}var vm=`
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
`;var cA=[[-.135,.038,.055,.02],[-.114,.097,.046,.073],[-.06,.116,.045,.114],[.002,.119,.038,.136],[.069,.115,.024,.138],[.119,.105,.011,.116],[.157,.081,.009,.082],[.172,.056,.014,.046],[.161,.046,.006,.028]],aA=[0,.008,.077,.113,.124,.143,.158,.106,.035];function Bm(i,t,e){let n=new Dt;return n.setAttribute("position",new gt(i,3)),n.setAttribute("color",new gt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function Mm(i){let t=[],e=[],n=[],s=[],r=i?2:4;for(let a=0;a<7;a++)for(let c=0;c<cA.length;c++){let[A,l,h,u]=cA[c],f=aA[c],p=a===0?0:f,m=a===6?0:f;for(let d=-1;d<=r+1;d++){let g=d<0||d>r,C=Math.min(1,Math.max(0,d/r)),_=(a+p+C*(1-p-m))/7,x=(_-.5)*Math.PI,y=g?.013:d===0||d===r?.002:0,E=t.length/3;t.push(Math.sin(x)*(l-y),h+Math.cos(x)*(u-y),A-(g&&c>=5?.009:0));let I=g?.024:c===8?.18:d===0||d===r?.76:1;if(e.push(I,I,I),s.push(_,c/8),c&&d>=0){let v=E-r-3;n.push(v-1,E-1,E,v-1,E,v)}}}let o=Bm(t,e,n);return o.setAttribute("uv",new gt(s,2)),o}function Sm(i){let t=i?6:8,e=i?[0,1,3,4,6,7]:[0,1,2,3,4,5,6,7],n=[],s=[],r=[],o=[];for(let l of e){let[h,u,f,p]=cA[l];for(let m=0;m<=t;m++){let d=m/t,g=Math.PI*(d-.5),C=n.length/3;n.push(u*Math.sin(g),f+p*Math.cos(g),h),o.push(d,l/8);let _=m===0||m===t?.38:1;s.push(_,_,_),l&&m&&r.push(C-t-2,C-1,C,C-t-2,C,C-t-1)}}let a=n.length/3;for(let l=0;l<e.length;l++){let[h,u,f]=cA[e[l]];for(let m of[-1,1])n.push(m*u,f,h),o.push(0,0),s.push(.025,.025,.025);let p=a+2*l;l&&r.push(p-2,p-1,p,p,p-1,p+1)}let c=(e.length-1)*(t+1);for(let l=1;l<t;l++)r.push(0,l,l+1,c,c+l+1,c+l);let A=Bm(n,s,r);return A.setAttribute("uv",new gt(o,2)),A}function wm(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=(s+.5)/256,o=(n+.5)/256,a=r*7,c=Math.abs(a-3.5),A=o*8,l=Math.floor(A),h=aA[l]+(A-l)*(aA[l+1]-aA[l]),u=Math.abs(a-Math.round(a)),f=a>.5&&a<6.5&&u<h,p=1,m=0,d=0;(c>2.55&&o>.22+.17*(c-2.55)||c<.44&&o>.47+c*.32||c>1.6&&o>.68&&o<.76)&&(p=0,m=1),(c>2.55&&c<2.72&&o>.33&&o<.71||c<.41&&o>.73&&o<.76)&&(p=0,m=0,d=1);let g=f?.017:u<h+.048&&c<3?.54:1,C=4*(n*256+s);t[C]=Math.round(p*g*255),t[C+1]=Math.round(m*g*255),t[C+2]=Math.round(d*g*255),t[C+3]=255}let e=new Re(t,256,256);return e.generateMipmaps=!0,e.minFilter=Fe,e.magFilter=ce,e.needsUpdate=!0,e}function Ku(i,t,e,n){i.setAttribute("trim",new In(new Float32Array(480),3).setUsage(Je));let s={vertexColors:!0,map:t,side:e?ie:Tn},r=e&&!n?new ks({...s,roughness:.28,clearcoat:1,clearcoatRoughness:.15}):new ve({...s,shininess:40,specular:3619138});return r.onBeforeCompile=o=>{let a=`varying vec3 shellTrim; varying vec3 shellLight;
`;o.vertexShader=a+`attribute vec3 trim;
`+o.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      shellTrim=trim;
      shellLight=color;
    `),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
      vec3 ink=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=ink.r*vColor.rgb+shellLight*(ink.g*shellTrim+vec3(ink.b));
    `).replace("#include <color_fragment>","")},r}function bm(i,t,e,n,s){i.leftGlove=Vu(-1,e),i.rightGlove=Vu(1,e),t.leftGlove=t.rightGlove=xm();let r=e?8:16,o=1579814,a=790297,c=4408404,A=12813145,l=new ve({vertexColors:!0,shininess:20,specular:2236970}),h=[];function u(C,_){let x=new _t(_),y=new Float32Array(C.attributes.position.count*3);for(let E=0;E<y.length;E+=3)x.toArray(y,E);C.setAttribute("color",new Ht(y,3)),h.push(C)}function f(C,_=l){i[C]=Bs(h),t[C]=C==="head"||C==="packHead"?ym(i[C],h):_;for(let x of h)x.dispose();h.length=0}function p(C,_,x,y,E,I,v,M=0){u(new Cn(1,r,Math.max(5,r/2)).scale(E,I,v).rotateX(M).translate(_,x,y),C)}function m(C,_,x){u(new si(new Hn(_.map(y=>new F(...y))),e?4:9,x,e?3:5),C)}function d(C,_){u(Em(C,e),_);let x=C?10:22,y=[.033,.026,.014,.005,-.017,-.024],E=new fn(1,1,x,y.length-1),I=[];for(let[v,M]of y.entries())for(let B=0;B<=x;B++){let b=2.82*(B/x-.5),T=Math.abs(Math.sin(b)),w=v>2?.016*Math.pow(T,4)+.014*Math.max(0,1-T*5):0;E.attributes.position.setXYZ(v*(x+1)+B,-.096*Math.sin(b),M+w,-.007-.116*Math.cos(b)+.05*M+4.8*M*M),I.push(0,v===0||v===y.length-1?0:1,0)}E.computeVertexNormals(),E.setAttribute("color",new gt(I,3)),E.userData.region=2,h.push(E)}d(!1,A),p(4139299,0,.015,.035,.092,.091,.085);for(let C of[-1,1]){let _=C*.087;p(A,_,-.021,.018,.016,.03,.019,-.2),m(o,[[_,.07,-.039],[_,-.022,-.009],[_*.77,-.071,.016],[_*.9,.069,.068]],.005),m(a,[[_*.77,-.071,.016],[_*.61,-.095,-.012],[_*.15,-.113,-.021]],.005),m(o,[[_,.019,-.065],[_*1.09,.019,-.026],[_*1.03,.005,.038]],.005)}p(a,0,.064,.012,.105,.086,.137,.18),p(o,0,.004,.115,.035,.015,.012),p(c,0,.004,.126,.015,.012,.005),f("head");{let C=(_,x,y,E,I,v,M)=>u(new Cn(1,e?6:8,e?4:5).scale(E,I,v).translate(_,x,y),M);d(!0,16777215),C(0,.006,.043,.09,.088,.077,4730935),C(0,.065,.015,.104,.083,.135,2368821),C(0,.005,.123,.03,.014,.009,6711420);for(let _ of[-1,1]){let x=.087*_;C(x,-.024,.013,.013,.027,.018,15128008),h.at(-1).userData.region=3;for(let[y,E]of[[new F(x,.05,-.05),new F(x*.88,-.081,.005)],[new F(x*.88,-.081,.005),new F(x,.05,.075)]]){let I=new bn(.005,.005,y.distanceTo(E),4,1,!0);I.applyQuaternion(new ye().setFromUnitVectors(new F(0,1,0),E.clone().sub(y).normalize())),u(I.translate(...y.lerp(E,.5).toArray()),2434097)}}f("packHead")}i.helmet=Sm(e),i.shell=Mm(e);let g=wm();if(t.helmet=Ku(i.helmet,g,!1,e),t.shell=Ku(i.shell,g,!0,e),n){for(let C of[t.head,t.packHead])va(C,n,s,vm);e||va(t.shell,n,s,`
      vec3 eye=normalize(vViewPosition);
      vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
      vec3 reflected=reflectedSky(ray,3.5)*smoothstep(-.04,.15,ray.y);
      float rim=1.-clamp(dot(normal,eye),0.,1.);
      float varnish=(.045+.41*rim*rim*rim)*shellLight.r;
      outgoingLight=mix(outgoingLight,reflected*1.6,varnish);
    `)}i.shoe=zu(e),t.shoe=Hu()}function Tm(i,t,e,n,s){let r=[[-.108,.052,.055,-.01],[-.091,.113,.095,-.005],[-.068,.143,.108,-.006],[-.033,.162,.124,-.001],[.008,.17,.127,.002],[.046,.163,.119,-.003],[.083,.156,.105,-.012],[.113,.145,.089,-.028],[.124,.127,.063,-.034]],o=[],a=[],c=[],A=e?14:28;for(let p=0;p<r.length;p++){let[m,d,g,C]=r[p];for(let _=0;_<=A;_++){let x=_/A,y=(x-.5)*Math.PI*2,E=Math.sin(y),I=Math.cos(y),v=.014*Math.exp(-E*E*35)*Math.max(0,I),M=o.length/3;o.push(E*d,m,C+g*I-v),a.push(x,(m+.108)/.232),p&&_&&c.push(M-A-2,M-A-1,M-1,M-1,M-A-1,M)}}let l=new Dt;l.setAttribute("position",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setIndex(c),l.computeVertexNormals();let h=document.createElement("canvas"),u=e?256:512;h.width=4*u,h.height=6*u/4;let f=h.getContext("2d");n.forEach(([p,m,d],g)=>{f.save(),f.translate(g%4*u,Math.floor(g/4)*u/4),f.scale(u/1024,u/1024),f.beginPath(),f.rect(0,0,1024,256),f.clip(),f.fillStyle="#242739",f.fillRect(0,0,1024,256);for(let _ of[-1,1]){f.beginPath(),f.moveTo(512+_*62,256),f.bezierCurveTo(512+_*145,164,512+_*87,70,512+_*78,0),f.lineTo(512+_*222,0),f.lineTo(512+_*230,256),f.closePath(),f.fillStyle="#32374c",f.fill(),f.strokeStyle="#151928",f.lineWidth=6,f.stroke(),f.lineWidth=1,f.strokeStyle="#53576a",f.stroke();let x=512+_*124;f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(x-21,112,42,8),f.fillStyle="#dae2e7",f.fillRect(x-13,125,26,4),f.beginPath(),f.moveTo(512+_*165,0),f.quadraticCurveTo(512+_*213,98,512+_*178,250),f.lineWidth=9,f.strokeStyle="#"+d.toString(16).padStart(6,"0"),f.stroke();let y=f.createRadialGradient(512+_*59,130,4,512+_*59,130,103);y.addColorStop(0,"#c6d5ff18"),y.addColorStop(.6,"#a2acdc07"),y.addColorStop(1,"#0b102400"),f.fillStyle=y,f.fillRect(300,0,424,256)}f.strokeStyle="#121626",f.lineWidth=3,f.beginPath(),f.moveTo(512,136),f.lineTo(512,256),f.stroke(),f.textAlign="center",f.fillStyle="#efeff4",f.font="italic 900 36px Arial",f.fillText(p,512,109,158),f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(470,115,84,4);let C=f.createLinearGradient(0,0,0,256);C.addColorStop(0,"#0a0f27bd"),C.addColorStop(.32,"#00000000"),C.addColorStop(.63,"#00000000"),C.addColorStop(.93,"#070916bc"),f.fillStyle=C,f.fillRect(0,0,1024,256),f.restore()}),t.bibPanel=s(l,new ve({shininess:13,specular:1513504}),h,4,6),e&&(t.bibPanel.map.anisotropy=1),i.bibPanel=l}function Rm(i,t,e=!1){i.packShoe=zu(e,!0),t.packShoe=Hu()}import{gears as nB,sprockets as iB}from"./gearing.js";var cr=Math.PI*2,So=.0127,Fa=.057,Yu=50,Qm=23,Fm=Yu/Qm,Wu=i=>.039+iB.indexOf(i)*.00348,qu=i=>i===50?Fa:.048;function Lm({front:i,rear:t}){let e=qu(i),n=Wu(t),s=[{x:e,y:.32,z:.03,r:i*So/cr},{x:n,y:.344,z:.51,r:t*So/cr},{x:n,y:0,z:.504,r:-11*So/cr},{x:n,y:0,z:0,r:12*So/cr}];s[2].y=s[1].y-s[1].r-.034;let r=-1.1,o=1.1;for(let a=0;a<22;a++){let c=(r+o)/2;s[3].y=s[2].y-.095*Math.cos(c),s[3].z=s[2].z+.095*Math.sin(c),Nm(!0,s).at(-1).distance<120*So?r=c:o=c}return s}var lA=Lm({front:Yu,rear:Qm}),Ju=nB.map(Lm);function Nm(i,t=lA){let e=t.map(({y:r,z:o,r:a},c)=>{let A=t[(c+1)%t.length],l=A.y-r,h=A.z-o;return Math.atan2(h,l)-Math.acos((a-A.r)/Math.hypot(l,h))}),n=[],s=0;for(let r=0;r<t.length;r++){let{y:o,z:a,r:c}=t[r],A=e[(r+3)%4],l=Math.sign(c),h=l*((l*(e[r]-A)+cr)%cr),u=t[r].x??Fa,f=Math.ceil(Math.abs(h)*(i?4:8));for(let p=0;p<=f;p++){let m=A+h*p/f,d=Math.cos(m),g=Math.sin(m),C=o+d*c,_=a+g*c;p?s+=Math.abs(h*c)/f:r&&(s+=Math.hypot(C-n.at(-1).y,_-n.at(-1).z,u-n.at(-1).x)),n.push({x:u,y:C,z:_,ny:d,nz:g,distance:s,wheel:r})}}return s+=Math.hypot(n[0].y-n.at(-1).y,n[0].z-n.at(-1).z,n[0].x-n.at(-1).x),n.push({...n[0],distance:s}),n}function sB(){let i=new Uint8Array(4096);for(let e=0;e<16;e++)for(let n=0;n<64;n++){let s=((n+.5)%32-16)/16,r=(e-7.5)/8,o=Math.hypot(s*1.55,r),a=o<.31?85:o<.51?235:Math.abs(r)>.94-.38*Math.abs(s)?43:n<32?182:145;i.set([a,a+2,a+5,255],(e*64+n)*4)}let t=new Re(i,64,16);return t.colorSpace=pe,t.wrapS=Oe,t.magFilter=ce,t.minFilter=Fe,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Um(i,t,e){i.driveChain=Dm(e,lA);let n=Ju.map(s=>Dm(e,s));i.driveChain.userData.select=s=>n[s]??i.driveChain,t.driveChain=new ve({map:sB(),shininess:42,specular:3685698})}function Dm(i,t){let e=Nm(i,t),n=e.at(-1).distance,s=Math.round(n/(So*2)),r=[],o=[],a=[],c=[],A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let{x:h,y:u,z:f,ny:p,nz:m,distance:d}of e)for(let g=0;g<4;g++){let C=A[g],_=A[(g+1)%4],x=(C[0]+_[0])*.5,y=(C[1]+_[1])*.5,E=r.length/3;for(let[I,v]of[C,_])r.push(h+I*.0031,u+p*v*.0042,f+m*v*.0042),o.push(x,y*p,y*m),a.push(d*s/n,v*.5+.5);E>=8&&c.push(E-8,E-7,E,E,E-7,E+1)}let l=new Dt;return l.setAttribute("position",new gt(r,3)),l.setAttribute("normal",new gt(o,3)),l.setAttribute("uv",new gt(a,2)),l.setIndex(c),l}function Pm(i){let t=i*Yu/(2*cr);return t-Math.floor(t)}import{saddleRise as wo}from"./bike-fit.js";import{sprockets as rB}from"./gearing.js";function AA(i){let t=new F(0,1,0),e=new F,n=new F,s=new ye,r={parts:[],frontParts:[],rotating:!1,paint:o,tube:a};function o(c,A){c.userData.tint=A,(r.rotating?r.frontParts:r.parts).push(c)}function a(c,A,l,h,u=l,f=i,p=!1){e.fromArray(A).sub(n.fromArray(c)),n.addScaledVector(e,.5);let m=new bn(u,l,e.length(),f,1,!p);m.applyQuaternion(s.setFromUnitVectors(t,e.normalize())),o(m.translate(n.x,n.y,n.z),h)}return r}function hA(i,t){let e=Bs(i),n=e.attributes.position.count,s=new Float32Array(n*3),r=t==null?null:new Uint8Array(n),o=new _t,a=0;for(let c of i){let A=a+c.attributes.position.count,l=c.userData.tint;r&&l===t&&r.fill(1,a,A),o.set(l);for(let h=a;h<A;h++)o.toArray(s,h*3);a=A,c.dispose()}return i.length=0,e.setAttribute("color",new Ht(s,3)),r&&e.setAttribute("teamPaint",new Ht(r,1)),e}function Om(i,t,e){let n=F,s=Math.PI,r=2*s,o=1382691,a=3290691,c=1053207,A=15987695,l=9804450,h=16763909,u=e?6:12,f=e?24:48,p=AA(u),{parts:m,frontParts:d,paint:g,tube:C}=p,_=e?new ve({vertexColors:!0,shininess:50}):new ks({vertexColors:!0,clearcoat:.85,clearcoatRoughness:.16,metalness:.16,roughness:.33}),x=new ve({vertexColors:!0,shininess:21,specular:3684410});function y(P,z=x,tt=m){let X=P==="carbonFork"||P==="carbonFrame"||P==="carbonWheel";i[P]=hA(tt,X?h:null),t[P]=z}function E(P,z,tt,X,et=f){C([P-tt/2,0,0],[P+tt/2,0,0],z,X,z,et,!0)}function I(P,z,tt,X=10){let et=new Hn(P.map(mt=>new n(...mt)));g(new si(et,e?Math.ceil(X*.65):X,z,u),tt)}function v(P,z,tt,X,et,mt,lt,Ct=0){g(new Cn(1,u+2,e?5:8).scale(X,et,mt).rotateX(Ct).translate(P,z,tt),lt)}let M=[0,.32,.03],B=[0,.795,.147],b=[0,.712,-.442],T=[0,.868,-.395];C(M,B,.035,h,.022),C(B,[0,.93+wo,.185],.017,o,.014),C(M,b,.039,h,.031),C(b,T,.03,o,.024),C(B,T,.019,o,.025),p.rotating=!0,C(T,[0,.91,-.382],.018,a),C([0,.91,-.382],[0,.93,-.528],.021,a,.016),C([-.185,.93,-.528],[.185,.93,-.528],.015,a),p.rotating=!1,C([-.065,.32,.03],[.065,.32,.03],.036,o,.036,u,!0);for(let P of[-1,1]){let z=[P*.074,.344,.51],tt=[P*.045,.344,-.51],X=P*.207;C(z,[P*.019,.728,.132],.009,h,.014),C(z,[P*.039,.32,.03],.01,o,.019),p.rotating=!0,C(tt,[P*.02,.712,-.442],.012,h,.021),p.rotating=!1,C([P*.019,.728,.132],B,.014,h,.017),C([P*.055,.344,.51],[P*.074,.344,.51],.015,l,.011,u,!0),p.rotating=!0,I([[P*.164,.93,-.528],[X,.93,-.557],[X,.914,-.607],[X,.84,-.612],[X,.789,-.535],[X,.785,-.438]],.015,c,15),C([X,.898,-.59],[X,.96,-.617],.021,a,.014),v(X,.952,-.613,.017,.016,.018,c),v(X,.917,-.602,.021,.023,.031,a,.3),C([X,.785,-.442],[X,.785,-.436],.015,a,.015,u,!0),C([X,.916,-.618],[X,.812,-.637],.009,l,.005),e||(I([[X,.923,-.56],[P*.149,.86,-.54],[P*.072,.829,-.34],[0,.755,-.415]],.002,c),p.rotating=!1,C([P*.023,.93+wo,.264],[P*.022,.944+wo,.106],.004,l)),p.rotating=!1}v(0,.95+wo,.208,.082,.021,.112,o,-.035),v(0,.945+wo,.113,.034,.017,.089,c),v(0,.949+wo,.278,.06,.008,.029,h);for(let[,P,z,tt]of Da){let X=Math.cos(tt),et=Math.sin(tt),mt=Math.sign(tt),lt=(Ft,Lt,yt=0)=>[yt,P+Ft*X-mt*Lt*et,z+Ft*et+mt*Lt*X],Ct=(Ft,Lt,yt=.004,kt=a)=>C(Ft,Lt,yt,kt,yt,e?4:6);Ct(lt(-.135,.044),lt(.005,.044),.006),Ct(lt(-.136,.044),lt(-.136,-.012));for(let Ft of[-.105,-.041])Ct(lt(Ft,.04),lt(Ft,.068),.006,l);for(let Ft of[-1,1]){let Lt=lt(-.116,0,Ft*.041),yt=lt(-.012,0,Ft*.041);Ct(lt(-.127,.044),Lt),Ct(Lt,yt),Ct(yt,lt(.002,.044))}}let w=[.085,.302,.535];C([.078,.344,.51],w,.009,a,.013),C([.076,.344,.51],[.087,.344,.51],.011,l,.011,u,!0);for(let[P,z,tt]of[[-.51,.18,-.04],[.51,-.79,-.066]]){p.rotating=P<0;let X=.344+.072*Math.cos(z),et=P+.072*Math.sin(z),mt=(tt-.034)/2;g(new vn(.028+Math.abs(tt+.034),.026,.053).rotateX(z).translate(mt,X,et),o),e||g(new vn(.004,.012,.032).rotateX(z).translate(tt-.014,X,et),l)}p.rotating=!1;let Q=m.reduce((P,z)=>P+z.attributes.position.count,0);function N(P){let z=P[2].x??.057,tt=[z+.016,P[2].y,P[2].z];for(let X of[-.011,.011])C([w[0],w[1],w[2]+X],[tt[0],tt[1],tt[2]+X],.007,o);C([z+.008,P[2].y,P[2].z],tt,.014,a,.017,u,!0);for(let X of[-1,1]){let et=z+X*.007;C([et,P[2].y,P[2].z],[et,P[3].y,P[3].z],.006,a,.005)}for(let{y:X,z:et,r:mt}of P.slice(2)){let lt=Math.abs(mt)-.003;C([z-.002,X,et],[z+.002,X,et],lt,c,lt,e?10:18,!0),C([z-.009,X,et],[z+.009,X,et],.007,l,.007,u,!0),C([z+.009,X,et],[z+.011,X,et],.004,c,.004,6,!0)}}N(lA),y("carbonFrame",_);let U=i.carbonFrame,L=["position","normal"],k=L.map(P=>U.attributes[P].array.slice(Q*3)),G=Ju.map(P=>{N(P);let z=L.map(tt=>rA(m.map(X=>X.attributes[tt])).array);for(let tt of m)tt.dispose();return m.length=0,z}),H;U.userData.setGear=P=>{if(H===P)return;H=P;let z=G[P]??k;for(let tt=0;tt<L.length;tt++){let X=U.attributes[L[tt]];X.array.set(z[tt],Q*3),X.clearUpdateRanges(),X.addUpdateRange(Q*3,z[tt].length),X.needsUpdate=!0}},Um(i,t,e),Xp(i,t,Q,G,k),y("carbonFork",t.rivalFrame,d);let q=P=>[0,P,0];C(q(-.134),q(.035),.037,A,.038,u,!0),C(q(-.102),q(-.045),.039,o),C(q(.014),q(.036),.039,h),C(q(.035),q(.067),.038,A,.029),C(q(.067),q(.085),.029,o,.016,u,!0),C(q(.085),q(.105),.009,h,.01,u,!0),y("bidon"),g(new As(.329,.015,e?5:8,f).rotateY(s/2),c);let Z=new Gs([[.316,-.012],[.293,-.01],[.283,0],[.293,.01],[.316,.012]].map(([P,z])=>new St(P,z)),f).rotateZ(s/2);g(Z,a),E(0,.015,.085,l,u);for(let P of[-1,1]){let X=function(et,mt){if(P>0){let lt=et.index.array;for(let Ct=0;Ct<lt.length;Ct+=3)[lt[Ct],lt[Ct+1]]=[lt[Ct+1],lt[Ct]];et.computeVertexNormals()}g(et,mt)},z=-.034+P*9e-4,tt=(et,mt,lt,Ct=0,Ft=r)=>new gi(et,mt,lt,1,Ct,Ft).rotateY(-s/2).translate(z,0,0);X(tt(.063,.08,e?18:36),11383477),X(tt(.013,.027,e?12:24),a);for(let et=0;et<6;et++){let mt=r*et/6;X(tt(.026,.064,3,mt,.17),5856868)}}for(let P=0;P<3;P++)for(let z of[-1,1]){let tt=r*P/3;g(new gi(.296,.307,e?4:8,1,tt,.39).rotateY(z*s/2).translate(z*.012,0,0),A),g(new gi(.296,.307,3,1,tt+.42,.105).rotateY(z*s/2).translate(z*.012,0,0),h)}let it=m[0].index.count;y("carbonWheel",Sa(x)),i.carbonWheel.userData.shadowIndices=it;for(let[P,z]of rB.entries())E(Wu(z),z*.0127/r-.0016,.0016,P%2?l:7830918,e?10:20);E(.056,.016,.038,o,u);for(let P=0;P<5;P++){let z=r*P/5;C([.074,.013*Math.cos(z),.013*Math.sin(z)],[.076,.013*Math.cos(z),.013*Math.sin(z)],.003,l,.003,5,!0)}y("cassette");function K(P,z,tt,X){for(let et of[-1,1])g(new gi(P,z,f).rotateY(et*s/2).translate(tt+et*.002,0,0),X);C([tt-.002,0,0],[tt+.002,0,0],z,X,z,f)}K(.073,.096,Fa,c),K(.096,.1,Fa,l),K(.056,.067,qu(34),a),E(.06,.037,.022,a,u);for(let P=0;P<5;P++){let z=r*P/5,tt=(X,et)=>[X,et*Math.cos(z),et*Math.sin(z)];C(tt(.063,.025),tt(.06,.081),.014,a,.009),C(tt(.051,.078),tt(.07,.078),.004,l,.004,6,!0)}for(let P of[-1,1])C([P*.077,0,0],[P*.078,P*.169,0],.018,o,.012),C([P*.078,P*.169,0],[P*.114,P*.169,0],.007,l);y("crankset")}import{saddleRise as Xu}from"./bike-fit.js";function Gm(i,t,e){let a=new ve({vertexColors:!0,shininess:39,specular:5133148}),c=AA(e?4:6),{parts:A,frontParts:l,paint:h,tube:u}=c;function f(E,I,v=A){i[E]=hA(v,I?16777215:null),t[E]=I?Sa(I):a}let p=[0,.32,.03],m=[0,.79,.15],d=[0,.86,-.39],g=[0,.945,-.533];for(let E of[-1,1]){let I=[E*.062,.344,.51],v=[E*.046,.344,-.51];if(u(I,m,.009,16777215,.015),u(I,p,.012,2106411,.023),c.rotating=!0,u(v,d,.011,16777215,.024),u(g,[E*.208,.945,-.533],.017,1315606),!e){let M=E*.208,B=new Hn([new F(M,.945,-.533),new F(M,.922,-.603),new F(M,.85,-.613),new F(M,.795,-.54),new F(M,.79,-.435)]);h(new si(B,7,.015,4),1315606),u([M,.911,-.599],[M,.962,-.62],.022,2106411,.014,5),u([M,.923,-.617],[M,.825,-.641],.008,8949396,.004,4)}c.rotating=!1}u(p,m,.033,16777215,.024),u(m,[0,.93+Xu,.19],.018,2106411),u(m,d,.02,2106411,.026),c.rotating=!0,u(d,g,.018,2106411),c.rotating=!1,f("raceFork",a,l),h(new Cn(1,8,4).scale(.085,.026,.14).translate(0,.947+Xu,.16),1315606),e||(u([.053,.344,.51],[.075,.344,.51],.063,8949396,.029,14),u([.063,.32,.03],[.078,.32,.03],.097,2106411,.097,20),u([.072,.416,.03],[.064,.399,.51],.004,8949396),u([.072,.224,.03],[.064,.234,.5],.004,8949396),u([.064,.234,.5],[.064,.344,.51],.014,2106411)),u(p,d,.039,16777215,.029),u([0,.666,-.176],[0,.674,-.182],.018,16777215),f("frameset",a);let C=[0,.344,.51],_=[0,.344,-.51];for(let[E,I,v,M=2106411]of[[C,m,.014,16777215],[C,p,.014],[m,d,.023],[m,p,.025,16777215],[p,d,.031,16777215],[m,[0,.95+Xu,.19],.02],[d,_,.019,16777215],[d,g,.02],[[-.22,.95,-.55],[.22,.95,-.55],.018]])u(E,I,v,M,v,3);f("bunchFrame",new Me({vertexColors:!0}));let x=e?16:28;h(new As(.327,.017,e?4:6,x).rotateY(Math.PI/2),1315606);let y=A[0].index.count;if(!e)for(let E of[-1,1]){u([E*.008,0,0],[E*.013,0,0],.278,3356483,.316,x);let I=A.at(-1),v=I.index.array;for(let M=0;M<v.length;M+=3){let B=v[M];v[M]=v[M+1],v[M+1]=B}I.computeVertexNormals()}u([-.05,0,0],[.05,0,0],.017,8949396),f("raceWheel"),i.raceWheel.userData.shadowIndices=y,i.distantWheel=new As(e?.317:.316,.028,3,e?9:12).rotateY(Math.PI/2),i.distantBall=new Cn(1,e?5:6,e?3:4)}function uA(i,t,e,n){return new De({side:Tn,vertexColors:!!e,uniforms:{...t.uniforms,aerial:{value:i},stoneMap:{value:n?.map},surfaceMap:{value:e?.map},weather:We},defines:e?{NEAR_GROUND:1}:{},vertexShader:(e?"":Z0)+`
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
  }`})}import{firstAtOrBehind as oB}from"./field-order.js";var qi=256,oi=512,km=4,aB=48;function zm(){let i={value:null},t={value:0},e,n,s,r,o,a,c,A=0,l,h,u,f,p=!1;function m(_,x,y){h.min.x=Math.min(h.min.x,x),h.max.x=Math.max(h.max.x,y),h.min.y=Math.min(h.min.y,_),h.max.y=Math.max(h.max.y,_+1)}function d(_){if(!e)return;let x=i.value;if(p)x.needsUpdate=!0,_.initTexture(x),p=!1;else if(!h.isEmpty())_.copyTextureToTexture(l,x,h,h.min);else return;h.makeEmpty()}function g(){r=new Uint8Array(qi*oi),o=new Float64Array(176),a=new Float32Array(176),c=new Uint32Array(176),u=new Uint16Array(oi),f=new Uint16Array(oi),h=new ha,l=new Re(r,qi,oi,He);let _=new Re(r,qi,oi,He);_.wrapT=Oe,_.magFilter=_.minFilter=ce,i.value=_}function C(_,x=_.group){if(_.weather!==2){e=null;return}r||g();let y=Math.floor((_.p.s-aB)*km),E=e!==_||_.time<n||y<s||y>=s+oi;if(!E&&_.time===n&&y===s)return;if(E)p=!0,r.fill(0),u.fill(qi),f.fill(0),c.fill(0),A=1;else for(let T=s;T<y;T++){let w=T&oi-1,Q=u[w],N=f[w];if(Q>=N)continue;let U=w*qi;r.fill(0,U+Q,U+N),m(w,Q,N),u[w]=qi,f[w]=0}s=y,t.value=_.p.s,e=_,n=_.time,A++;let I=t.value-50,v=t.value+84,M=!E&&_.maxAdvance!=null,B=M?oB(x,v):0,b=M?I-_.maxAdvance-.001:-1/0;for(let T=B;T<x.length;T++){let w=x[T];if(w.previous<b)break;if(w.s<I||w.s>v)continue;let Q=w.id,N=Math.max(-.26,Math.min(.26,Math.atan2(w.crossSpeed||0,Math.max(3,w.v)))),U=(w.s-.51*Math.cos(N))*km-.5,L=(w.x-.51*Math.sin(N))*32+qi/2-.5,k=c[Q]===A-1?o[Q]:NaN,G=a[Q];if(c[Q]=A,o[Q]=U,a[Q]=L,!(U>k)||k>=y+oi||U<y||U-k>oi)continue;let H=Math.min(Math.floor(U),y+oi-1);for(let q=Math.max(y,Math.floor(k)+1);q<=H;q++){let Z=G+(L-G)*((q-k)/(U-k)),it=q&oi-1,K=it*qi,P=Math.max(0,Math.ceil(Z-1.6)),z=Math.min(qi,Math.floor(Z+1.6)+1);if(!(P>=z)){for(let tt=P;tt<z;tt++){let X=(tt-Z)/1.6,et=K+tt;r[et]=Math.min(255,r[et]+Math.round((1-X*X)*137))}u[it]=Math.min(u[it],P),f[it]=Math.max(f[it],z),m(it,P,z)}}}}return{texture:i,focus:t,update:C,flush:d}}import{direction as cB}from"./race.js";var Yn=[0,20,50,85,115,155,190,225,250,265,275,285,315,340,365,395,420,445,475,510,545,580,615,650,715,745,775,805,835,860,880,900],lB=[8,4,-5,-8,-6,-7,-3,-3,-8,-6,5,-5,-6,0,0,5,-7,-7,-9,-5,-5,3,1,-3,-2,2,4,0,-1,1,1,6],Hm=Yn.map((i,t)=>cB(i)+lB[t]*Math.PI/180),Km=Yn.at(-1);function Ym(i){return i<0||i>=Km}function Vm(i){if(Ym(i))return-1;let t=0;for(;Yn[t+1]<=i;)t++;return t}function AB(i){let t=new Map;function e(n){for(let[s,r]of t)n>=0&&s>=n&&s<n+3||(r.controller.abort(),r.texture&&Ra(r.texture),t.delete(s));if(!(n<0)){for(let s=n;s<Math.min(n+3,Yn.length);s++){if(t.has(s))continue;let r={controller:new AbortController};t.set(s,r),r.ready=i(Yn[s],r.controller.signal).then(o=>{t.get(s)!==r?Ra(o):r.texture=o}).catch(()=>{})}return t.get(n)?.ready}}return{move:e,get:n=>t.get(n)?.texture,count:()=>t.size}}function Wm(i,t,e){let n=AB(async(l,h)=>{let u=await jl("d618/"+l+".webp",t,h,1280,736),f=new Ye(u);return f.flipY=!1,f.generateMipmaps=!1,f.minFilter=ce,f.needsUpdate=!0,f}),s={first:{value:null},second:{value:null},blend:{value:0},alpha:{value:1},axis:{value:new St},travel:{value:new St}},r=new Yt(new Cn(450,32,18),new De({side:$e,uniforms:s,depthWrite:!1,depthTest:!1,blending:Jr,blendSrc:fa,blendDst:da,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D first,second;uniform float blend,alpha;uniform vec2 axis,travel;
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
 }`}));r.renderOrder=-5;let o=new kn;o.renderOrder=-5,o.add(r),i.add(o);let a=document.createElement("a");a.href="d618/credits.txt",a.target="_blank",a.textContent="Panoramax \xB7 overflorian \xB7 CC BY-SA 4.0",a.style.cssText="position:fixed;top:79px;right:18px;font:10px Inter;color:white;text-shadow:0 1px 3px #000",a.id="attribution",document.querySelector("#hud").append(a);let c=Vm(e);a.hidden=!0,r.visible=!1;let A=(l,h,u=!1)=>{if(c<0&&Ym(l))return!1;(c<0||l<Yn[c]||l>=Yn[c+1])&&(c=Vm(l),n.move(c));let f=n.get(c),p=n.get(c+1),m=!u&&c>=0&&!!(f||p);if(m!==r.visible&&(r.visible=m,a.hidden=!m),!r.visible)return s.first.value=s.second.value=null,!1;r.position.copy(h.position),r.updateMatrixWorld();let d=(l-Yn[c])/(Yn[c+1]-Yn[c]),g=f&&p?nn.smoothstep(d,.28,.72):0,C=!f||g===1,_=C?c+1:c;return s.first.value=C?p:f,s.second.value=p||null,s.blend.value=C?0:g,s.axis.value.set(Hm[_],Hm[c+1]),s.travel.value.set(l-Yn[_],l-Yn[c+1]),s.alpha.value=1-nn.smoothstep(l,817,Km),l<817};return A.ready=n.move(c),A}var fA=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var lr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},A3=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function qm(i){return new TextDecoder().decode(i)}function Jm(i){let t=new Uint8Array(i.buffer,i.byteOffset,Bn.length);if(t[0]!==Bn[0]||t[1]!==Bn[1]||t[2]!==Bn[2]||t[3]!==Bn[3]||t[4]!==Bn[4]||t[5]!==Bn[5]||t[6]!==Bn[6]||t[7]!==Bn[7]||t[8]!==Bn[8]||t[9]!==Bn[9]||t[10]!==Bn[10]||t[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new lr(i,Bn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),A=s._nextUint64(),l=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new lr(i,Bn.length+n,h,!0);for(let q=0,Z=Math.max(e.levelCount,1);q<Z;q++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new lr(i,r,o,!0);f._skip(4);let p=f._nextUint16(),m=f._nextUint16(),d=f._nextUint16(),g=f._nextUint16(),C={vendorId:p,descriptorType:m,versionNumber:d,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},_=(g/4-6)/4;for(let q=0;q<_;q++){let Z={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&Z.channelType?(Z.sampleLower=f._nextInt32(),Z.sampleUpper=f._nextInt32()):(Z.sampleLower=f._nextUint32(),Z.sampleUpper=f._nextUint32()),C.samples[q]=Z}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new lr(i,a,c,!0);for(;x._offset<c;){let q=x._nextUint32(),Z=x._scan(q),it=qm(Z);if(e.keyValue[it]=x._nextUint8Array(q-Z.byteLength-1),it.match(/^ktx/i)){let K=qm(e.keyValue[it]);e.keyValue[it]=K.substring(0,K.lastIndexOf("\0"))}x._skip(q%4?4-q%4:0)}if(l<=0)return e;let y=new lr(i,A,l,!0),E=y._nextUint16(),I=y._nextUint16(),v=y._nextUint32(),M=y._nextUint32(),B=y._nextUint32(),b=y._nextUint32(),T=[];for(let q=0,Z=Math.max(e.levelCount,1);q<Z;q++)T.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});let w=A+y._offset,Q=w+v,N=Q+M,U=N+B,L=new Uint8Array(i.buffer,i.byteOffset+w,v),k=new Uint8Array(i.buffer,i.byteOffset+Q,M),G=new Uint8Array(i.buffer,i.byteOffset+N,B),H=new Uint8Array(i.buffer,i.byteOffset+U,b);return e.globalData={endpointCount:E,selectorCount:I,imageDescs:T,endpointsData:L,selectorsData:k,tablesData:G,extendedData:H},e}var La,Le,bo,Bi,Zu={env:{emscripten_notify_memory_growth:i=>{bo=new Uint8Array(Le.exports.memory.buffer),Bi=new DataView(bo.buffer)}}},Zm=class{init(){return La||(typeof fetch<"u"?La=fetch(`data:application/wasm;base64,${Xm}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,Zu)).then(this._init):La=WebAssembly.instantiate(Buffer.from(Xm,"base64"),Zu).then(this._init),La)}_init(i){Le=i.instance,Zu.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Le)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Le.exports.malloc(e);if(bo.set(i,n),t===0&&(t=Number(Le.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Le.exports.free(n);let a=[];for(let h of this.decodeStreaming([i]))a.push(h);if(a.length===1)return a[0];let c=a.reduce((h,u)=>h+u.byteLength,0),A=new Uint8Array(c),l=0;for(let h of a)A.set(h,l),l+=h.byteLength;return A}let s=Le.exports.malloc(t),r=Le.exports.ZSTD_decompress(s,t,n,e),o=bo.slice(s,s+r);return Le.exports.free(n),Le.exports.free(s),o}*decodeStreaming(i){if(!Le)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Le.exports.ZSTD_DStreamInSize(),e=Le.exports.malloc(t),n=Le.exports.ZSTD_DStreamOutSize(),s=Le.exports.malloc(n),r=Le.exports.ZSTD_createDCtx(),o=4,a=4,c=Le.exports.malloc(12),A=Le.exports.malloc(12),l=0;for(let h of i){let u=Le.exports.malloc(h.byteLength);for(bo.set(h,u),Bi.setInt32(c,u,!0),Bi.setInt32(c+o,h.byteLength,!0),Bi.setInt32(c+o+a,0,!0);Bi.getUint32(c+o+a,!0)<Bi.getUint32(c+o,!0);){Bi.setInt32(A,s,!0),Bi.setInt32(A+o,n,!0),Bi.setInt32(A+o+a,0,!0),l=Le.exports.ZSTD_decompressStream(r,A,c);let f=Bi.getUint32(A+o+a,!0);yield bo.slice(s,s+f)}Le.exports.free(u)}if(Le.exports.ZSTD_freeDCtx(r),Le.exports.free(e),Le.exports.free(s),Le.exports.free(c),Le.exports.free(A),l!==0)throw new Error("Incomplete stream, more data expected.")}},Xm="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var jm="display-p3",$m="display-p3-linear";var p3={...de.spaces[pe],outputColorSpaceConfig:{drawingBufferColorSpace:pe,toneMappingMode:"extended"}};var mB=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),IB=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),ju=new WeakMap,$u=0,tf,Ji=class i extends Gi{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new fA,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new zs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new zs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(IB),s=e.loadAsync(mB)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let A=new Worker(this.workerSourceURL),l=this.transcoderBinary.slice(0);return A.postMessage({type:"init",config:this.workerConfig,transcoderBinary:l},[l]),A})}),$u>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),$u++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new zs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(ju.has(t))return ju.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:o,height:a,format:c,type:A,dfdFlags:l}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new Hr(r,c,A);else{let u=r[0].mipmaps;h=e.layerCount>1?new jo(u,o,a,e.layerCount,c,A):new ls(u,o,a,c,A)}return h.minFilter=r[0].mipmaps.length===1?ce:Fe,h.magFilter=ce,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=HI(e),h.premultiplyAlpha=!!(l&1),h}async _createTexture(t,e={}){let n=Jm(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return _B(n);let o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return ju.set(t,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),$u--}};Ji.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Ji.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Ji.EngineFormat={RGBAFormat:en,RGBA_ASTC_4x4_Format:Ki,RGB_BPTC_UNSIGNED_Format:so,RGBA_BPTC_Format:Is,RGBA_ETC2_EAC_Format:$s,RGBA_PVRTC_4BPPV1_Format:gs,RGBA_S3TC_DXT5_Format:Vi,RGB_ETC1_Format:to,RGB_ETC2_Format:js,RGB_PVRTC_4BPPV1_Format:$r,RGBA_S3TC_DXT1_Format:Hi};Ji.EngineType={UnsignedByteType:Zt,HalfFloatType:tn,FloatType:qe};Ji.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let m=p.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:d,buffers:g,width:C,height:_,hasAlpha:x,format:y,type:E,dfdFlags:I}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:d,width:C,height:_,hasAlpha:x,format:y,type:E,dfdFlags:I}},g)}catch(d){console.error(d),self.postMessage({type:"error",id:m.id,error:d.message})}});break}});function a(p){t=new Promise(m=>{e={wasmBinary:p,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(p){let m=new e.KTX2File(new Uint8Array(p));function d(){m.close(),m.delete()}if(!m.isValid())throw d(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=m.getWidth(),_=m.getHeight(),x=m.getLayers()||1,y=m.getLevels(),E=m.getFaces(),I=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:M,engineFormat:B,engineType:b}=h(g,C,_,I);if(!C||!_||!y)throw d(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw d(),new Error("THREE.KTX2Loader: .startTranscoding failed");let T=[],w=[];for(let Q=0;Q<E;Q++){let N=[];for(let U=0;U<y;U++){let L=[],k,G;for(let q=0;q<x;q++){let Z=m.getImageLevelInfo(U,q,Q);Q===0&&U===0&&q===0&&(Z.origWidth%4!==0||Z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(k=Z.origWidth,G=Z.origHeight):(k=Z.width,G=Z.height);let it=new Uint8Array(m.getImageTranscodedSizeInBytes(U,q,0,M)),K=m.transcodeImage(it,U,q,Q,M,0,-1,-1);if(b===s.HalfFloatType&&(it=new Uint16Array(it.buffer,it.byteOffset,it.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!K)throw d(),new Error("THREE.KTX2Loader: .transcodeImage failed.");L.push(it)}let H=f(L);N.push({data:H,width:k,height:G}),w.push(H.buffer)}T.push({mipmaps:N,width:C,height:_,format:B,type:b})}return d(),{faces:T,buffers:w,width:C,height:_,hasAlpha:I,dfdFlags:v,format:B,type:b}}let A=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],l={[o.ETC1S]:A.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,m)=>p.priorityETC1S-m.priorityETC1S),[o.UASTC]:A.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,m)=>p.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:A.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,m)=>p.priorityHDR-m.priorityHDR)};function h(p,m,d,g){let C=l[p];for(let _=0;_<C.length;_++){let x=C[_];if(x.if&&!i[x.if]||!x.basisFormat.includes(p)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(u(m)&&u(d)))continue;let y=x.transcoderFormat[g?1:0],E=x.engineFormat[g?1:0],I=x.engineType[0];return{transcoderFormat:y,engineFormat:E,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let m=0;for(let C=0;C<p.length;C++){let _=p[C];m+=_.byteLength}let d=new Uint8Array(m),g=0;for(let C=0;C<p.length;C++){let _=p[C];d.set(_,g),g+=_.byteLength}return d}};var CB=new Set([en,Xs,an,He]),xB=new Set([91]),ef={109:en,103:an,100:He,97:en,83:an,76:He,91:en,43:en,37:en,22:an,16:an,15:He,9:He,123:Xs,122:Xs,152:$s,148:js,153:eo,154:no,155:tr,156:io,1000066e3:Ki,158:Ki,157:Ki,1000066004:ms,166:ms,165:ms,134:Hi,133:Hi,132:ps,131:ps,138:Vi,137:Vi,140:oo,139:ro,142:ao,141:er,146:Is,145:Is,1000054005:gs,1000054001:gs,1000054004:Zs,1000054e3:Zs},Ar={109:qe,103:qe,100:qe,97:tn,83:tn,76:tn,91:zi,43:Zt,37:Zt,22:Zt,16:Zt,15:Zt,9:Zt,123:Zr,122:jr,152:Zt,148:Zt,153:Zt,154:Zt,155:Zt,156:Zt,1000066e3:tn,158:Zt,157:Zt,1000066004:tn,166:Zt,165:Zt,134:Zt,133:Zt,132:Zt,131:Zt,138:Zt,137:Zt,140:Zt,139:Zt,142:Zt,141:Zt,146:Zt,145:Zt,1000054005:Zt,1000054001:Zt,1000054004:Zt,1000054e3:Zt};async function _B(i){let{vkFormat:t}=i;if(ef[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Ar[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(tf||(tf=new Promise((o,a)=>{let c=new Zm;c.init().then(()=>o(c),a)})),e=await tf);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),c=Math.max(1,i.pixelHeight>>o),A=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,l=i.levels[o],h;if(i.supercompressionScheme===0)h=l.levelData;else if(i.supercompressionScheme===2)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;Ar[t]===qe?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ar[t]===tn||Ar[t]===zi?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ar[t]===Zr||Ar[t]===jr?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:a,height:c,depth:A})}let s=i.levelCount===0||n.length>1,r;if(CB.has(ef[t]))r=i.pixelDepth===0?new Re(n[0].data,i.pixelWidth,i.pixelHeight):new Ur(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?Xr:we,r.magFilter=we,r.generateMipmaps=i.levelCount===0,r.normalized=xB.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let c=[];for(let A of n){let l=A.data.length/6;c.push({data:A.data.subarray(a*l,(a+1)*l),width:A.width,height:A.height})}o.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new Hr(o)}else r=new ls(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Fe:ce,r.magFilter=ce}return r.type=Ar[t],r.format=ef[t],r.colorSpace=HI(i),r.needsUpdate=!0,r}function HI(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?pe:Us:t.colorPrimaries===10?t.transferFunction===2?jm:$m:t.colorPrimaries===0?Vn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Vn)}import{bib as EB}from"./teams.js";var Na=16,rf=11,To=128,Ua=88;function yB(){let i=document.createElement("canvas");i.width=To,i.height=Ua;let t=i.getContext("2d");t.fillStyle="#faf8ee",t.fillRect(0,0,To,Ua),t.fillStyle="#cd301b",t.fillRect(0,0,To,13),t.textAlign="center",t.fillStyle="white",t.font="900 10px Arial",t.fillText("PYR\xC9N\xC9ES",64,11);for(let n of[7,121])for(let s of[6,81])t.fillStyle="#333746",t.beginPath(),t.arc(n,s,3,0,2*Math.PI),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-1.5,s-1.5,3,1.5);let e=t.createLinearGradient(0,0,65,32);return e.addColorStop(0,"#20202938"),e.addColorStop(.39,"#00000000"),e.addColorStop(.47,"#21243a22"),e.addColorStop(.6,"#00000000"),t.fillStyle=e,t.fillRect(0,0,To,Ua),i}function vB(){let i=document.createElement("canvas");i.width=Na*To,i.height=rf*Ua;let t=i.getContext("2d");t.fillStyle=t.createPattern(yB(),"repeat"),t.fillRect(0,0,i.width,i.height),t.fillStyle="#101421",t.textAlign="center",t.font="900 72px Arial";for(let e=0;e<Na*rf;e++){let n=e%Na*To,s=Math.floor(e/Na)*Ua;t.fillText(String(EB(e)),n+64,s+78,114)}return i}function VI(i,t,e,n,s){let r=[-1,1].map(o=>{let a=new fn(1,1,e?5:8,e?3:6),c=a.attributes.position;for(let A=0;A<c.count;A++){let l=.101+c.getY(A)*.095+o*c.getX(A)*.008,h=o*.475+c.getX(A)*.81,u=n.findIndex(([_])=>_>=l),f=n[u-1],p=n[u],m=(l-f[0])/(p[0]-f[0]),d=f[1]+m*(p[1]-f[1]),g=f[2]+m*(p[2]-f[2]),C=.0045*Math.cos(c.getX(A)*Math.PI)*(.6+.4*Math.sin(12*c.getX(A)+5*c.getY(A)));c.setXYZ(A,(d+.006+C)*Math.sin(h),l,(g+.007+C)*Math.cos(h)+.027*Math.sin(l*6))}return a.computeVertexNormals(),a});i.number=Bs(r),t.number=s(i.number,new Me,vB(),Na,rf)}import{teams as Ms}from"./teams.js";var Gt={};function Pa(i,t,e,n=0,s=1){let r=new fn,o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setX(a,n+(s-n)*o.getX(a));i[t]=r,Gt[t]=e}function Oa(i,t,e,n,s){return i.setAttribute("tile",new In(new Float32Array(160),1)),t.map=new un(e),t.map.colorSpace=pe,t.map.anisotropy=4,t.customProgramCacheKey=()=>"atlas"+n+"x"+s,t.onBeforeCompile=r=>{r.vertexShader=`attribute float tile;
`+r.vertexShader.replace("#include <uv_vertex>",`
 #include <uv_vertex>
 vec2 cells=vec2(${n}.,${s}.);
 vec2 grid=vec2(mod(tile,cells.x),cells.y-1.-floor(tile/cells.x));
 vMapUv=(grid+.012+vMapUv*.976)/cells;`)},t}function KI(i,t){let{uv:e,position:n}=i.sleeve.attributes;for(let r=0;r<e.count;r++)e.setY(r,(n.getY(r)+.76)/1.26);let s=Oa(i.sleeve,new Me,b0(Ms),4,6);t&&(s.map.anisotropy=1),Gt.sleeve=s}function BB(i,t){let e=w0(),n=D0(e),s=t?24:40,r=[],o=[],a=[],c=[[0,.142,.098],[.045,.163,.125],[.088,.165,.122],[.125,.166,.124],[.154,.163,.124],[.17,.16,.128],[.176,.156,.12],[.18,.154,.121],[.23,.151,.125],[.315,.169,.13],[.38,.2,.134],[.43,.211,.129],[.473,.198,.107],[.503,.147,.08],[.52,.073,.064]];c.forEach(([u,f,p],m)=>{for(let d=0;d<=s;d++){let g=(d/s-.5)*Math.PI*2,C=r.length/3,_=Math.max(0,Math.cos(g)),x=Math.abs(g)<1.32?Math.cos(g*Math.PI/.88)**2:0,y=m===5?1:m===4?.36:0,E=x*(m===5||m===6?.006:m===4?.002:0),I=x*(.007*y+.0025*Math.max(0,1-Math.abs(u-.098)/.065)),v=.002*Math.cos(g*7.14)*Math.max(0,1-u/.18),M=-.012*Math.exp(-g*g*7)*Math.exp(-((u-.39)**2)*90),B=.004*Math.sin(53*u+Math.abs(g)*5)*Math.sin(u*6);r.push(Math.sin(g)*(f+I),u-E,(p+I)*Math.cos(g)+.027*Math.sin(u*6)+_*(v+M+B)),a.push(d/s,u/.52),m&&d&&o.push(C-s-2,C-s-1,C-1,C-1,C-s-1,C)}}),i.jersey=new Dt,i.jersey.userData.segments=s,i.jersey.setAttribute("position",new gt(r,3)),i.jersey.setAttribute("uv",new gt(a,2)),i.jersey.setIndex(o),i.jersey.computeVertexNormals();let A=document.createElement("canvas");A.width=2048,A.height=1536;let l=A.getContext("2d"),h=u=>"#"+u.toString(16).padStart(6,"0");Ms.forEach(([u,f,p],m)=>{l.save(),l.translate(m%4*512,Math.floor(m/4)*256),l.beginPath(),l.rect(0,0,512,256),l.clip(),l.fillStyle=h(f),l.fillRect(0,0,512,256),l.fillStyle=h(p),l.fillRect(0,0,512,11),l.save();for(let _ of[-1,1])l.save(),l.translate(256,0),l.scale(_,1),l.beginPath(),l.moveTo(107,256),l.bezierCurveTo(81,173,155,95,37,0),l.lineTo(169,0),l.lineTo(214,256),l.closePath(),l.fill(),l.lineWidth=2,l.strokeStyle="rgba(250,252,255,.65)",l.stroke(),l.restore();if(m%4===1)for(let _=0;_<5;_++)l.beginPath(),l.moveTo(123+_*17,0),l.lineTo(218+_*9,74),l.lineTo(132+_*17,0),l.fill();else if(m%4===2)l.fillRect(0,24,512,26),l.fillRect(0,54,512,5);else if(m%4===3){l.globalAlpha=.17;for(let _=14;_<236;_+=17)for(let x=151;x<386;x+=15)l.beginPath(),l.arc(x+Math.sin(_)*5,_,2+_*.008,0,2*Math.PI),l.fill()}l.restore(),l.fillRect(0,236,512,20),l.save(),m%4===1&&l.transform(1,-.17,0,1,0,46),m%4===2&&l.transform(1,.12,0,1,0,-30),l.fillRect(0,148,512,9+m%3*6),l.fillRect(0,141,512,3),m%4===3&&(l.fillRect(0,8,512,51),l.fillRect(0,60,512,2)),l.restore();let d=l.createLinearGradient(161,0,351,0);d.addColorStop(0,"rgba(0,0,18,.28)"),d.addColorStop(.5,"rgba(3,3,3,0)"),d.addColorStop(1,"rgba(0,0,18,.28)"),l.fillStyle=d,l.fillRect(0,0,512,256);let g=_=>(_>>16)*.3+(_>>8&255)*.59+(_&255)*.11>143?"#111423":"#fffdf7";l.fillStyle=g(f),l.textAlign="center",l.font="italic 900 38px Arial",l.save(),l.translate(256,112),l.scale(153/l.measureText(u).width,1),l.fillText(u,0,0),l.restore(),l.font="bold 10px Arial",l.fillText("R A C I N G",256,125);for(let _ of[6,506])l.save(),l.translate(_,0),l.font="italic 900 29px Arial",l.fillText(u,0,107,124),l.font="bold 10px Arial",l.fillText("C Y C L I S M E",0,121,80),l.fillRect(-58,70,25,4),l.fillRect(33,70,25,4),l.fillStyle="rgba(9,15,30,.43)",l.fillRect(-1.5,11,3,226),l.fillStyle="rgba(255,255,255,.36)",l.fillRect(1.5,11,1.5,226),l.fillRect(-3,22,6,11),l.restore();Q0(l,m,l.fillStyle,h(p),g(p));let C=l.createLinearGradient(0,163,0,241);C.addColorStop(0,"#050d2600"),C.addColorStop(.07,"#05102666"),C.addColorStop(.13,"#ffffff24"),C.addColorStop(1,"#080c292e"),l.fillStyle=C,l.fillRect(147,163,218,78),l.fillStyle="rgba(0,0,0,.16)",l.fillRect(150,168,212,3);for(let _ of[221,291])l.fillRect(_,168,2,70);l.fillStyle="rgba(255,255,255,.2)",l.fillRect(150,171,212,2),l.drawImage(n,0,0),l.restore()}),Gt.jersey=Oa(i.jersey,new Vr({roughness:.8,side:ie}),A,4,6),t||(Gt.jersey.normalMap=e,Gt.jersey.normalScale.set(.85,.85)),VI(i,Gt,t,c,Oa)}async function YI(i,t,e,n){let s=new Ji().setTranscoderPath("basis/").setWorkerLimit(2).detectSupport(i);s.init().catch(()=>{});let r=async g=>{try{return await s.loadAsync(g+".ktx2")}catch(C){return console.warn(C),new Hs().loadAsync(g+(g==="asphalt_02"?".jpg":".png"))}},o=Promise.all([r("forest"),r("branches").catch(()=>null),r("crowd"),r("supporters"),r("hamlet"),r("asphalt_02"),r("meadow"),r("railfans").catch(()=>null),eg()]);BB(t,n),MB(t),SB(t);let[a,c,A,l,h,u,f,p]=await o;s.dispose();for(let g of[a,c,A,l,h,u,f,p])g&&(g.isCompressedTexture&&(g.repeat.y=-1,g.offset.y=1),g.colorSpace=pe,g.anisotropy=4);u.wrapS=u.wrapT=Oe,e.map=u,Gt.meadow=em(f,n);let m=new je({map:a,alphaTest:.33,side:ie,vertexColors:!0});if(c){c.anisotropy=n?1:4;let g=M0(c,n);for(let C=0;C<4;C++)t["crown"+C]=B0(C,n),Gt["crown"+C]=g}let d=o0;for(let g=0;g<4;g++)Pa(t,"leaf"+g,m,d[g]+.009,d[g+1]-.009),t["leaf"+g].setAttribute("color",new gt([.98,1,.98,1,1,.98,.32,.39,.45,.34,.4,.46],3));Pa(t,"fans",new je({map:A,alphaTest:.35,side:ie})),Gt.supporters=Gt.fans.clone(),Gt.supporters.map=l,Gt.railfans=p&&Gt.fans.clone(),p&&(Gt.railfans.map=p),Gt.wall=new Me({map:h,side:ie,vertexColors:!0}),Gt.slate=Pg(),Gt.paving=kg(u)}function MB(i){let t=document.createElement("canvas");t.width=1024,t.height=256;let e=t.getContext("2d");e.fillStyle="white",e.fillRect(0,0,1024,256),e.fillStyle="#15192b",e.font="italic 900 117px Arial",e.textAlign="center",e.fillText("BREAKAWAY",512,172),e.fillRect(0,0,1024,12),e.fillRect(0,244,1024,12);let n=new un(t);n.colorSpace=pe,n.anisotropy=4,Pa(i,"banner",new Me({map:n}));let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d");[["#ffd108","#15192b","BREAKAWAY"],["#00616b","#ffffff","PYR\xC9N\xC9ES"],["#fffaf1","#da1a34","V\xC9LOCE"]].forEach(([a,c,A])=>{r.fillStyle=a,r.fillRect(0,0,1024,256),r.fillStyle=c,r.textAlign="center",r.font="italic 900 132px Arial",r.fillText(A,512,177,890),r.fillStyle="#232633",r.fillRect(0,0,1024,9),r.fillRect(0,247,1024,9),r.fillRect(0,0,6,256);let l=r.createLinearGradient(0,0,0,256);for(let[h,u]of[[0,.3],[.06,.12],[.22,0],[.68,.04],[1,.42]])l.addColorStop(h,"rgba(10,13,27,"+u+")");r.fillStyle=l,r.fillRect(0,0,1024,256);for(let h of[17,256,512,768,1007])for(let u of[18,238]){r.save(),r.translate(h,u),r.scale(1,u===18?1:-1);for(let f of[-1,1]){let p=f*68,m=r.createLinearGradient(0,0,p,78);m.addColorStop(0,"#11152945"),m.addColorStop(1,"#11152900"),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(p*.15,39,p,78),r.quadraticCurveTo(p*.32,33,0,0),r.fillStyle=m,r.fill(),r.strokeStyle="#ffffff24",r.lineWidth=1.5,r.stroke()}for(let[f,p]of[[6,"#4b4b50"],[5,"#c5c9cc"],[3.5,"#1c1c27"]])r.beginPath(),r.arc(0,0,f,0,2*Math.PI),r.fillStyle=p,r.fill();r.fillStyle="#242433",r.fillRect(-1.8,-18,3.6,19),r.restore()}r.translate(0,256)});let o=new un(s);o.colorSpace=pe,o.anisotropy=4,Gt.sponsor=new Me({map:o,side:ie,vertexColors:!0}),Gt.sponsor.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if(!gl_FrontFacing) diffuseColor.rgb=vec3(.075,.082,.095);`)}}function SB(i){for(let[t,e,n]of[["gate15000","PEYRAGUDES","1 645 M   /   PYR\xC9N\xC9ES"],["gate37000","VAL LOURON-AZET","1 580 M   /   PYR\xC9N\xC9ES"],["gate65000","COL DU PORTET","ARRIV\xC9E    /    2 215 M"],["gate64000","DERNIER KILOM\xC8TRE","COL DU PORTET    /    1 KM"],...[5e3,3e3,1e3,500,300,200,100].map(s=>["sign"+s,s>=1e3?s/1e3+" KM":s+" M","SOMMET"])]){let s=t.startsWith("gate"),r=document.createElement("canvas"),o=r.getContext("2d");r.width=s?1024:256,r.height=s?160:192;let a=r.width,c=r.height,A=t==="gate64000";o.fillStyle=A?"#bd122b":"#ffcf00",o.fillRect(0,0,a,c),o.fillStyle=A?"white":"#101829",o.font=s?"italic 900 80px Arial":"900 82px Arial",o.textAlign="center",o.fillText(e,a/2,s?85:104,a*.84),o.fillStyle="#111727",o.fillRect(0,c*.66,a,c*.34),o.fillStyle="#ffffff",o.font=s?"bold 35px Arial":"bold 31px Arial",o.fillText(n,a/2,c-14);let l=new un(r);l.colorSpace=pe,l.anisotropy=4,Pa(i,t,new je({map:l}))}}function WI(i,t,e,n,s){let r="borne"+t;if(i[r])return r;let o=document.createElement("canvas");o.width=192,o.height=256;let a=o.getContext("2d");a.fillStyle="#fffdf3",a.fillRect(0,0,192,256),a.fillStyle="#ffcb12",a.fillRect(0,0,192,51),a.fillStyle="#162131",a.textAlign="center",a.font="bold 25px Arial",a.fillText(e===15e3?"PEYRAGUDES":e===37e3?"LOURON-AZET":"COL DU PORTET",96,35,177),a.font="bold 44px Arial",a.fillText((e-t)/1e3+" km",96,98),a.font="bold 20px Arial",a.fillText("PROCHAIN KM",96,135),a.font="bold 51px Arial",a.fillText((s/10).toFixed(1).replace(".",",")+" %",96,190,175),a.fillRect(0,210,192,46),a.fillStyle="#fff",a.font="bold 26px Arial",a.fillText("Alt. "+Math.round(n)+" m",96,242);let c=new un(o);return c.colorSpace=pe,c.anisotropy=4,Pa(i,r,new je({map:c})),r}import{at as Ga,roadXZ as qI,roadDistance as FB,length as LB,roundabout as dA,roadSlope as nC,rollBend as iC,direction as $i,angle as _A,clamp as qn,places as JI,verge as Wn,section as pA,shoulder as Va}from"./race.js";var Dn=F,Do=Math.PI,Mn=1382439,Ne=16119278,NB=16764672,XI=Ms.map(i=>i[1]),le=new hn,Xi=new Dn,Ro=new Dn,Zi=new ye,of=new ye,sC=new An,ZI=new ne,mA=new ne,ka=new _t,UB=new Dn(0,1,0),me=new Dn,jI=new Float64Array(4);function EA(i,t=0,e=0,n=0){if(i>65e3)return Wp(le,i-65e3,t,e,n);Ba(jI,0,i,t),Ma(le,jI,0,i,n,nC(i),e),le.updateMatrix()}function Af(i){return EA(i),le.matrix}var Ve={box:new vn,shadow:new fn(2,2).rotateX(-Do/2)},af=new Me,PB=G0(),OB={number:1,bar:7,ball:6,distantBall:5,shadow:5,box:3,bidon:4},yA=class extends kn{constructor(t){super(),this.riders=t==="riders",this.parts={}}reset(){for(let t of this.children)t.count=0,t.sunCount!==void 0&&(t.sunCount=0)}finish(){for(let t of this.children)if(t.isInstancedMesh&&(t.sunCount!==void 0&&(t.castShadow=t.sunCount>0),!!t.count)){if(!this.riders){nu(t,t.count),t.computeBoundingSphere(),(t.material===Gt.stone||t.material===Gt.crown0)&&(t.selectRocks=wu(t)),t.frustumCulled=!0;continue}cn(t.instanceMatrix,0,t.count)}}prepareRiderMaterial(t){this.lighting?.attach(t),Tt||z0(t)}transform(){return ZI.compose(Xi,Zi,Ro),mA.multiplyMatrices(le.matrix,ZI)}addPart(t,e,n=this.transform()){let s=this.parts[t];if(s)!this.riders&&s.count===s.instanceMatrix.count&&nu(s,s.count*2);else{let A=this.riders?Bo*(OB[t]??2):16;s=this.parts[t]=new Pi(Ve[t],Gt[t]||(t==="shadow"?PB:af),A),this.riders&&t!=="shadow"&&(s.material===af&&(s.material=this.riderPaint??=af.clone()),this.prepareRiderMaterial(s.material)),s.count=0,s.castShadow=t!=="gelPacket"&&t!=="driveChain"&&t!=="cassette"&&t!=="leftGlove"&&t!=="rightGlove"&&t!=="shadow"&&t!=="number";let l=s.geometry.userData.shadowIndices;!Tt&&this.riders&&s.castShadow?Mu(s):l&&(s.onBeforeShadow=()=>s.geometry.setDrawRange(0,l),s.onAfterShadow=()=>s.geometry.setDrawRange(0,1/0)),s.receiveShadow=t!=="shadow",s.frustumCulled=!1,this.add(s)}s.setMatrixAt(s.count,n);let{trim:r,bib:o,tile:a}=s.geometry.attributes;r&&t0(r,s.count,this.helmetTrim),o&&au(o,s.count,this.riderId),a&&au(a,s.count,e);let c=a?Ne:e;return this.riders?$p(s,s.count++,c):s.setColorAt(s.count++,ka.set(c)),this.inSun&&s.sunCount!==void 0&&(s.sunCount=s.count),n}wheels(t,e,n){let s=e?"carbonWheel":"raceWheel",r=-.5*(t.wheelAngle??t.s/xA);of.set(Math.sin(r),0,0,Math.cos(r)),Ro.setScalar(1),Xi.set(0,xA,-.51),ji.orient(Zi.copy(of)),this.spokes.add(this.addPart(s,n),t.v,e),Xi.z=.51,Zi.copy(of),this.spokes.add(this.addPart(s,n),t.v,e)}shape(t,e,n,s,r,o,a,c,A=0,l=0,h=0,u=0){if(Ro.set(o,a,c),t==="carbonFork"||t==="raceFork")Xi.copy(ji.offset),Zi.copy(ji.rotation);else{Xi.set(n,s,r);let f=t==="leftGlove"||t==="rightGlove";if(A===0&&l===0&&h===0&&!f)return Xi.applyMatrix4(le.matrix),mA.copy(le.matrix).scale(Ro).setPosition(Xi),this.addPart(t,e,mA);let p=t==="jersey"||t==="bunchJersey"?"ZXY":"XYZ";Zi.setFromEuler(sC.set(A,l,h,p)),f&&ji.orient(Zi,u)}return this.addPart(t,e)}rod(t,e,n,s,r="bar"){me.subVectors(n,e);let o=me.length();Xi.lerpVectors(e,n,.5),Ro.set(s,o,s),me.divideScalar(o||1),r==="sleeve"?T0(Zi,me):Zi.setFromUnitVectors(UB,me),this.addPart(r,t)}};function GB(i,{mission:t,helper:e}){if(!t?.elapsed||!e||i.p.feed)return null;let{p:n}=i,s=(e.s+n.s)*.5,r=(e.x+n.x)*.5;return EA(s,r),{point:new Dn(0,1.294,.018).applyMatrix4(le.matrix),helper:e,side:t.side,u:t.elapsed/t.duration}}var ji=yp(),kB=sA(),zB=sA(),$I=new Dn(0,.32,.03),gA=new Dn,cf=new Dn,HB=new Dn,VB=new Dn,KB=new Dn,YB=new Dn;function WB(i,t,e,n,s,r,o,a,c,A,l){i.riderId=t.id;let h=t.s,u=t.phase,f=XI[t.team%XI.length],p=[12813145,15838849,9721139,14259559][t.id%4],m=Ms[t.team][t.id%2?1:2],d=t===e.p?c:iC(h,t.x,t.v,t.id),g=t===e.p?A:qn(iu(t),-.26,.26),C=t===r?.helper,_=r&&(C||!t.id)?r.side*(C?-1:1):0,x=_?Math.sin(Math.PI*r.u):0,y=Am(t),E=y?.reach||0,I=t.id?.925+t.id*37%15*.01:1,v=t.id?.955+t.id*11%10*.01:1,M=_&&!C&&e.bottles<2?gm(r.u):0,B=(t.posture??(t.tuck?1:0))*(1-E)*(1-M)+1.32*M+(y?.lean??0),b=qn(Math.atan(d*t.v*t.v/9.81),-.48,.48),T=t.id?_||y?0:lm(t,e.time,b,B):za*(1-E)*(1-x)*(1-.55*B),w=RB(t,B,Math.max(E,M,x),v,e.time,T,b),{sway:Q,lift:N,shift:U,pitch:L,roll:k,twist:G,torso:H,headX:q}=w,Z=w.sy+.036,it=w.sz,K=b+w.rock+(t.bank||0)+(t.windLean||0),P=Math.sin(K),z=Math.abs(h-IA)>(Tt?5:23),tt=t.id*4;Ma(le,l,tt,h,g),J0(le,h,i.roadSections),le.updateMatrix(),e.weather&&i.spray.add(t,le.matrix,l[tt+3]);let X=(w.sx+Q)*.5-1.08*P;if(i.shape("shadow",Ne,X,.03,(it+w.z)*.5,.49,1,1.1),!z){i.shape("shadow",Ne,-.34*P,.016,0,.17,1,.89);for(let Vt of[-.51,.51])i.shape("shadow",Ne,0,.005,Vt,.084,1,.235)}if(w.free>0&&!z){let Vt=.098*w.free*w.free;i.shape("shadow",Ne,.25*w.support,.036,-.14+Math.min(w.travel,.21),Vt,1,1.55*Vt)}le.rotation.z=K,le.updateMatrix();let{shape:et,rod:mt,ball:lt}=i;t.id||bp(t,e.gels,et,w),i.mirror&&Math.abs(t.s-e.p.s)<15&&(i.mirror.select(le.rotation.z,f,p,Math.abs(t.s-e.p.s),a),a=i.mirror),(a||!z)&&ji.turn(Ep(t,d)),a&&a.bike(le.matrix,ji,w);let Ct=t.id===i.closeBike;if(z||et(!t.id||Ct?"carbonFork":"raceFork",t.id?m:16763909,0,0,0,1,1,1),z){i.addPart("bunchFrame",m,le.matrix);for(let Vt of[-.51,.51])et("distantWheel",Mn,0,xA,Vt,1,1,1)}else!t.id||Ct?(Ct?(Ve.rivalFrame.userData.setGear(t.gear),i.addPart("rivalFrame",m,le.matrix)):(Ve.carbonFrame.userData.setGear(t.gear),i.addPart("carbonFrame",Ne,le.matrix),Gt.driveChain.map.offset.x=t.links==null?Pm(u):t.links/2,i.addPart("driveChain",Ne,le.matrix),i.parts.driveChain.geometry=Ve.driveChain.userData.select(t.gear)),et("cassette",Ne,0,xA,.51,1,1,1,-(t.cassetteAngle??u*Fm)),et("crankset",Ne,0,.32,.03,1,1,1,Do-u),i.wheels(t,!0,Ct?m:16763909)):(i.addPart("frameset",m,le.matrix),i.wheels(t,!1,Ne));z?et("distantBall",Mn,Q,1.024+N,.158-U,.176,.125,.14):et("bibPanel",t.team,Q,1.034+N,.158-U,1,1,1,w.hipPitch,w.hipYaw,w.hipRoll);let Ft=et(z||Tt&&!o?"bunchJersey":"jersey",t.team,Q,1.063+N,.166-U,I,H,1,L,G,k);Math.abs(h-IA)<15&&i.addPart("number",t.id,Ft);for(let Vt of[-1,1]){let V=Im(u,Vt,N,U,Q,w.kneeOpen,w,Vt<0?kB:zB),{hip:xe,knee:Wt,ankle:ee,pedal:At,shoe:re,pitch:Nt}=V;a&&(a.limb(xe,Wt,.081),a.limb(Wt,ee,.053,!0),a.limb(ee,re,.052),a.limb($I,At,.019)),o?n.add(le.matrix,V,Vt,p,f):(mt(p,xe,Wt,1,"bunchThigh"),mt(p,Wt,ee,1,"bunchCalf"),z||mt(f,gA.lerpVectors(xe,Wt,.59),cf.lerpVectors(xe,Wt,.65),1,"cuff")),z?et("distantBall",Ne,re.x,re.y+.025,re.z+.021,.052,.049,.137,Nt):et(t.id?"packShoe":"shoe",Ne,re.x,re.y,re.z,1,1,1,Nt),re!==At&&!z&&et("box",Mn,At.x,At.y,At.z,.067,.016,.083),t.id&&!Ct&&!z&&mt(Mn,$I,At,.017);let Qt=Vt*.175*I,D=HB.set(w.sx+w.rightX*Qt,w.sy+w.rightY*Qt,w.sz+w.rightZ*Qt),S=VB,J=t.tops||0,ot=DB(KB,Vt,J?-J:(t.posture??(t.tuck?1:0))*(1-E)*(1-x));if(z||ji.point(ot),Vt===1&&(!t.id||y)&&hm(ot,y,t.id?0:e.bottles,et,t.id?Z-.018:Z,it,q,w.headRoll,w,t.id?-.11:-.09),Vt===1&&t.id&&!z&&!y?.drink&&et("bidon",Ne,0,.558,-.128,1,1,1,-.85),_===Vt){let ct=YB.copy(r.point).applyMatrix4(mA.copy(le.matrix).invert());pm(ot,ct,r.u,Vt,C,e.bottles,et)}let at=TB(e.pacerExit?.id===t.id?e.pacerExit:e.relay,t.id,Vt,e.time);if(fm(D,ot,Vt,S,_===Vt?x:0,at,Vt===1?E:0),a&&(a.limb(D,S,.052),a.limb(S,ot,.041,!0)),z){mt(f,D,S,I,"bunchSleeve"),mt(p,S,ot,1,"bunchArm");continue}let pt=gA.lerpVectors(D,S,.74);if(mt(t.team,D,pt,I,"sleeve"),o?s.add(le.matrix,D,S,ot,p,I):(mt(p,D,S,.048),lt(p,S.x,S.y,S.z,.047,.047,.047),mt(p,S,ot,1,"arm")),o){let ct=_===Vt?x:Vt===1?E:0,$=QB(Vt,J)*(1-ct),st=J?0:qn((.958-ot.y)/.117,0,1)*(1-ct),ft=-.32*st-.28*$,Bt=Vt*(.2*ct+.24*$),O=Vt*(.18*st+1.14*ct),rt=Vt===1&&E&&!y?.drink?um(ot,S,E,ft,Bt,O):null;et(Vt===1?"rightGlove":"leftGlove",p,ot.x,ot.y,ot.z,1,1,1,rt?.x??ft,rt?.y??Bt,rt?.z??O,ct)}else lt(Mn,ot.x,ot.y,ot.z,.05,.047,.065);t.id&&!Ct&&Tt&&mt(Mn,ji.point(gA.set(Vt*.208,.958,-.579)),ji.point(cf.set(Vt*.208,.82,-.51)),.019)}let Lt=-.14*B+.42*w.rise+.15*(y?.sip||0),yt=Z+.081,kt=it-.122,ae=t.team%5===2?Ne:t.team%5===4?m:f;if(i.helmetTrim=ae===Ms[t.team][2]?f:Ms[t.team][2],z){et("distantBall",p,q,yt-.05,kt+.031,.094,.122,.121,-.53),e.rear&&et("distantBall",1717326,q,yt-.023,kt-.063,.098,.034,.061,-.14),et("helmet",ae,q,yt-.018,kt,1,1,1,-.11+Lt,0,w.headRoll);return}let Ge=(qn(_A($i(h+8)-l[tt+3])*.62,-.39,.39)*(1-Math.abs(T))+1.3*T-.52*_*x+(t.id?.027*Math.sin(u*.47+t.id):CA*1.8))*(1-E);mt(p,gA.set(w.sx,Z-.064,it+.02),cf.set(q,yt-.03,kt+.046),.067);let ge=o?"shell":"helmet",Se=t.id?o||y||e.rear&&Math.abs(h-IA)<10?"packHead":null:"head";Se||(lt(p,q,yt-.035,kt,.092,.103,.106,-.35),e.rear&&lt(1717326,q,yt-.023,kt-.063,.098,.034,.061,-.14));let Ie=et(Se??ge,Se?t.id?p:Ne:ae,q,yt-(t.id?.018:0),kt,1,1,1,(t.id?-.11:-.09)+Lt,Ge,w.headRoll);Se&&i.addPart(ge,ae,Ie)}var IA=0,za=0,Tt=!1,CA=0,tC=async i=>{let t=await fo(i,Tt);return t.wrapS=t.wrapT=Oe,t.colorSpace=pe,t.anisotropy=Tt?1:4,t},ts,Rn=new ve({specular:3420206,shininess:11,color:11775917,side:ie});Rn.onBeforeCompile=i=>{h0(i,ts.map),i.uniforms.pavementField=yo,i.fragmentShader=`uniform sampler2D pavementField;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",ng),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",zl("map","vMapUv","diffuseColor.rgb"))};var ai=new Me({vertexColors:!0,color:12241025,side:ie}),Mi=new Me({vertexColors:!0,side:ie});function uf(i,t,e,n,s){let r=new Dt;for(let[a,c,A]of[["position",i,3],["uv",e,2],["color",s,3]])c&&r.setAttribute(a,new gt(c,A));r.setIndex(t),r.computeVertexNormals();let o=new Yt(r,n);return o.receiveShadow=n===Rn||n===ai||n===Mi,o}var Ha,hr,rC,lf,hf;function eC(i=[],t,e,n=[]){let s=[],r=[],o=[],a=[];for(let c=0;c<i.length;c+=Tt?6:3){let A=t+i[c],l=e+i[c+1],h=((A*73856093^l*19349663)>>>0)%997/997,u=hr(A,l)-2.6,f=i[c+2],p=Math.floor(h*(f===0?4:2))+(f===2?2:0),m=h*73.63%1,d=11+m*10,g=d*((p<2?.235:.31)+.1*(h*149.73%1)),C=Ve["leaf"+p].attributes.uv;for(let _ of[h*3,h*3+1.571]){let x=g*Math.cos(_),y=g*Math.sin(_),E=s.length/3;for(let I=0;I<4;I++){let v=I%2?1:-1;s.push(A+x*v,u+(I<2?d:0),l+y*v),o.push(C.getX(m<.5?I^1:I),C.getY(I));let M=(I<2?.84:.23)*(.73+h*.27);a.push(.85*M,M,.88*M)}r.push(E,E+2,E+1,E+1,E+2,E+3)}}for(let c of n){let A=Ve["leaf"+c.kind].attributes.uv;for(let l of[c.turn,c.turn+Math.PI/2]){let h=Math.cos(l)*c.width*.5,u=-Math.sin(l)*c.width*.5,f=s.length/3;for(let p=0;p<4;p++){let m=p%2?1:-1;s.push(c.x+h*m,c.y+(p<2?c.height:0),c.z+u*m),o.push(A.getX(c.flip<0?p^1:p),A.getY(p));let d=c.light*(p<2?1:.27);a.push(.98*d,1.06*d,.84*d)}r.push(f,f+2,f+1,f+1,f+2,f+3)}}return uf(s,r,o,Gt.grove,a)}async function qB(i,t,e){let[n,s,r]=await Promise.all([fetch("groves.bin").then(y=>y.arrayBuffer()),Zl("near"),Dp()]),o=new DataView(n),a=new Map;for(let y=0;y<o.byteLength;){let E=o.getUint16(y+4,!0);E&&a.set(o.getUint16(y,!0)*1e3+o.getUint16(y+2,!0),new Uint8Array(o.buffer,y+6,E*3)),y+=6+E*3}let c=new Uint16Array(s),A=new Map,l=new Map;hr=c0(c,A);let h=Rp(r,hr);Ha=Bg(c,A,Tt);let u=(await t)?.ground,f=Tt?2:1,p=48/f+1,m=Hg(p,Tt?4:2),d=(p-1)**2*6,g=qh(p,m.array),C,_,x;return function(E,I){let v=Math.floor(E/192),M=Math.floor(I/192);if(!(C===v&&_===M)){C=v,_=M,x??=Qp(h,a,B=>{let b=eC([],0,0,B);return b.geometry.index.setUsage(Je),i.add(b),b}),x(v,M);for(let[B,b]of l)if(Math.abs(Math.floor(B/1e3)-v)>2||Math.abs(B%1e3-M)>2){l.delete(B),i.remove(b),b.geometry.dispose();for(let T of b.children)T.geometry.dispose()}for(let B=v-2;B<=v+2;B++)for(let b=M-2;b<=M+2;b++){let T=B*1e3+b,w=A.get(T);if(!w||l.has(T))continue;let Q=new Float32Array(p*p*3),N=new Float32Array(p*p*2),U=new Uint8Array(p*p*3),L=0;for(let Z=0;Z<49;Z+=f)for(let it=0;it<49;it+=f){let K=B*192+it*4,P=b*192+Z*4;Q[L*3]=K,Q[L*3+1]=c[w+Z*49+it]/20,Q[L*3+2]=P;let z=(u?.[w+Z*49+it]||0)/255;U[L*3]=255-180*z,U[L*3+1]=255-160*z,U[L*3+2]=255-121*z,N[L*2]=K/9,N[L*2+1]=P/9,L++}let k=new Dt;k.setAttribute("position",new Ht(Q,3)),k.setAttribute("uv",new Ht(N,2)),k.setAttribute("color",new Ht(U,3,!0)),k.setIndex(new Ht(g.subarray(0,d),1)),k.computeVertexNormals(),ag(k.attributes.normal,B,b,p,hr),k.setIndex(new Ht(g,1));let G=ir(k,k.index,0,d),H=ir(k,k.index,d,m.count),q=new Yt(k,rC??ai);q.receiveShadow=!Tt,q.onBeforeRender=(Z,it,K)=>{Math.max(Math.abs(K.position.x-(B+.5)*192),Math.abs(K.position.z-(b+.5)*192))>(Tt?212:272)?H(e):G(e)},q.renderOrder=-3,a.has(T)&&q.add(eC(a.get(T),B*192,b*192,h.get(T))),i.add(q),l.set(T,q)}}}}async function JB(i,t,e){let[n,s,r,o,a,c,A]=await Promise.all([fo("france",Tt),Zl("relief"),Zl("terrain"),Kg(),Yg(),Vg(),Tt?null:Fp(),t]),l=new Re(new Uint8Array(s),2048,1024,He);l.magFilter=ce,l.minFilter=Fe,l.generateMipmaps=!0,l.needsUpdate=!0,n.colorSpace=pe,n.anisotropy=Tt?1:4;let h=Xg(n,Tt),u=wg(n,Tt);Object.assign(h.uniforms,u.uniforms),h.valley=u,h.uniforms.cloudMap={value:Wg()},h.uniforms.cloudTime=Kn,h.uniforms.woodMap={value:c},h.uniforms.pastureMap={value:a},h.uniforms.cragMap={value:o},h.uniforms.reliefMap={value:l};let f=Tt?uA(n,h,null,Mi):null;Tt&&(rC=uA(n,h,ai,Mi),Gt.bank=uA(n,h,ai,Mi),Gt.bank.side=ie);let p=iA+nA+`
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
  `,m=oe.lights_fragment_begin.replace("directionalLightShadow.shadowIntensity,","directionalLightShadow.shadowIntensity * bankShadow(vDirectionalShadowCoord[ i ],vFogDepth,mountainWeather),");for(let I of Tt?[]:[Mi,ai])I.onBeforeCompile=v=>{Object.assign(v.uniforms,h.uniforms,{mountainWeather:We}),v.vertexShader=`varying float incline, rockHeight; varying vec3 surveyNormal;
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
        #include <opaque_fragment>`)};let d=new Int16Array(r),g=new je({vertexColors:!0,map:n,side:ie});g.onBeforeCompile=I=>{Object.assign(I.uniforms,h.uniforms,{mountainWeather:We}),I.vertexShader=xu(!0)+`varying float incline, rockHeight; varying vec3 surveyNormal;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y=ridgeHeight(position); incline=normal.y; rockHeight=transformed.y; surveyNormal=normal;`),I.uniforms.outcrop={value:Mi.map},I.fragmentShader=I.fragmentShader.replace("void main() {",p+"void main() {").replace("#include <fog_fragment>",`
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
 `)};let{cols:C,step:_,elevation:x,tile:y}=xp(d,Tt,Ga),E=j0(bB,_*28.06);for(let I=128;I<=896;I+=128)for(let v=384;v<=2176;v+=128){let{geometry:M,detailed:B}=y(v,I),b=new Yt(M,f??g),T=new Ht(tg(x,C),1);if(B){let w=new Ht(zg(x,C)(Tt?28:12),1);$0(M.index.array,w.array,C,v/_,I/_,E);let Q=X0(x,C,w.array,T.array);M.setAttribute("ridgeDelta",new Ht(Q,2)),A&&Lp(M,A,v,I);let N=ir(M,M.index),U=ir(M,w),L=ir(M,T),k=(v+64)*28.06,G=(I+64)*28.06;b.onBeforeRender=(H,q,Z)=>{let it=Math.max(Math.abs(k-Z.position.x),Math.abs(G-Z.position.z));it<(Tt?mu:Cu)?N(e):it<Iu?U(e):L(e)}}else{M.setIndex(T);let w=ir(M,T);b.onBeforeRender=()=>w(e)}b.renderOrder=2,i.add(b)}return h}function*XB(i,t,e,n){let s=Math.min(t+160,Es);if(!(!Ss(t)&&!Ss(s))){I0(i,t,s,e,n);for(let r of[0,1,2]){yield i;let o=r!==0,a=[],c=[],A=[],l=[],h=o?8:4,u=Gt[["sponsor","fans","supporters"][r]],f=o&&y0(r-1,u,u.userData.cheerDepth,e,n);for(let m of[-1,1])for(let d=t||-16;d<s;d+=h)for(let g=0;g<=(o&&!Tt?1:0);g++){let C=d;if(C>=0&&!Ss(C))continue;let _=Math.floor(C/h)+m*17+g*213,x=.5+.5*Math.sin(_*107.14),y=(2+d/8+g+(m>0?1:0))%2;if(o&&r!==1+y)continue;let E=_A($i(C+h)-$i(C)),I=m*_A($i(C+h+10)-$i(C-10))<-.38;if(g&&I||o&&(E*m<-.61||g&&(x<.37||Math.abs(E)>.32)))continue;let v=o?x>.5:m>0;if(o){f.add(C,m,g,v,I,_);continue}let M=-.05,B=1.08,b=new _t(Ne).multiplyScalar(.86+.14*x),T=(Math.floor(C/12)+3)%3;for(let w=0;w<=h;w++){let Q=C+w;e(Q);let N=a.length/3;me.set((n(Q)-.24)*m,0,0).applyMatrix4(le.matrix);for(let U of[0,1]){a.push(me.x,me.y+M+U*B,me.z);let L=v?1-w/h:w/h;c.push(L,(2-T+.007+.986*U)/3),l.push(b.r,b.g,b.b)}if(w){let U=N-2,L=N,k=N+1,G=N-1;m>0?A.push(U,k,L,U,G,k):A.push(U,L,k,U,k,G)}}}if(!o&&!a.length)continue;u.vertexColors=!0;let p=o?f.finish():uf(a,A,c,u,l);p&&(p.castShadow=!Tt,p.receiveShadow=!o,i.add(p))}}}function*ZB(i){let t=new yA("section"),e=i+814,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i*160,r=d=>Wn[pA(d+1)+5]===1&&!Ss(d)&&!dA(d)&&(d<512||d>=816),o=s<960?null:Eg({at:Ga,direction:$i,shoulder:Va,urban:r,homes:JI.homes,ground:hr,shade:ts.verge});yield*Og(t,JI.homes[i],n,hr,Ga,Gt,Tt,o,s),yield t;let{frame:a,edge:c}=Vp(s,le.matrix,Af,Va);Gg(t,s,a,c,r,Gt.paving,ts.verge,o),bg(t,s,a,c,Gt,Tt),yield t,yield*XB(t,s,a,c),yield t;let A=sm();for(let d of[-1,1]){let g=!1;for(let C=s;C<Math.min(s+160,65e3);C+=4){let _=pA(C);if(Ss(C)||Wn[_+5]===1&&!(C>=460&&C<904&&d===-1)||Wn[_+(d>0?3:1)]>=-17){g=!1;continue}for(let x=g?2:0;x<=4;x+=2)A.add(d,C+x,a(C+x),c(C+x),x!==0);g=!0}}A.finish(t);let l=Y0(s,Tt),h=nm(s,Tt,ts.verge);for(let d=s;d<Math.min(s+160,65e3);d+=2){(d-s)%16===0&&(yield t),h.mark();let g=pA(d);if(Ss(d)||dA(d))continue;let C=a(d),_=c(d),x=Wn[g+5]===1&&(d<512||d>=816);for(let y of[-1,1]){let E=g+(y>0?2:0);if(o?.width(d,y)>1.76||x&&Wn[E]<2&&(Math.cos(d*.146+y)<-.08||(d+y*4)%26<6))continue;let I=!x&&d>910&&Wn[E]<2;I&&(me.set(y*(_+6),0,0).applyMatrix4(C),I=Cp(d,me.x,me.z)),!x&&d>910&&l.allow(d,y),h.add(C,d,y,_+(x?1.83:0),x?Math.max(2,Wn[E]):Wn[E],Wn[E+1]*.01,I?Ha:null,I&&C.elements[13]>1350?Bu:null)}}let u=Mg();for(let d of[0,-1,1]){yield t;let g=[],C=[],_=[],x=[],y=[],E=d?[]:null,I=d?[3.65,4.15,4.82,5.48,6.05,6.57]:[-3.7,3.7],v=s||-32;for(let B=v;B<=Math.min(s+160,Es);B+=2){a(B);let b=c(B),T=d?0:(B<0?B:FB(B)+Math.max(0,B-LB))/5,w=d&&.47+.53*qn((B-770)/120,0,1),Q=d&&.065*Math.cos(B/41),N=d&&dA(B);for(let U=0;U<I.length;U++){let L=d?(b+(I[U]-3.7)*w)*d:b*Math.sign(I[U]),k=g.length/3,G=Math.max(0,Math.abs(L)-b-.36),H=d?-.035+G*(Q+.04*n())-G**2*.053:0;if(me.set(L,H,0).applyMatrix4(le.matrix),B>Es-8&&qp(me,B,Ha(me.x,me.z)??me.y),d&&U>=3){let q=Ha(me.x,me.z)??me.y-1,Z=(U-2)/3,it=qn(q-.28-me.y,-1.25,.18);me.y+=it*Z*Z,U===I.length-1&&u.add(me,B===v,q,le.matrix.elements)}if(N&&Math.hypot(me.x-Xl.x,me.z-Xl.z)<20&&(me.y-=.36),g.push(me.x,me.y,me.z),d?C.push(me.x/9,me.z/9):C.push(I[U]/5,T),!d)x.push(L,B),n0(y,B,L);else{let q=ts.verge(B,L);E.push(1-.52*q,1-.46*q,1-.33*q)}if(U&&B>v){let q=k-I.length;_.push(q-1,k-1,k,q-1,k,q)}}}yield t,d&&h.groundRoots(d,gu(g,I.length,v),{pos:g,columns:I.length,begin:v,colors:E}),d&&(yield t,l.scatter(d,v,I.length,g,E),t.grassRows=l.rows,t.grassBounds=l.bounds);let M=uf(g,_,C,d?hf??ai:Rn,E);d||M.geometry.setAttribute("roadPlace",new gt(x,2)),d||M.geometry.setAttribute("chalkPlace",new gt(y,3)),d||(t.roadY=gu(M.geometry.attributes.position.array,2,v)),t.add(M)}yield t,h.finish(t,Gt.meadow),u.finish(t,Tt?Gt.bank:ai),yield t,le.position.set(0,0,0),le.rotation.set(0,0,0),le.updateMatrix();let f=Tt?"scan1":"scree";if(og(s,Ha,Tt,(d,g,C,_,x,y,E,I,v,M)=>t.shape(f,M,d,g,C,_,x,y,E,I,v)),t.parts.scree){let d=t.parts.scree;t.scree=Su(d),t.remove(d),delete t.parts.scree}let p=(...d)=>t.shape(...d);function m(d,g,C,_,x,y,E,I,v,M,B=0){Xi.set(C,_,x),Ro.set(y,E,I),Zi.setFromEuler(sC.set(v,M,B,"XYZ"));let b=t.transform();rg(b)&&t.addPart(d,g,b)}for(let d=s;d<Math.min(s+160,Es);d+=4){(d-s)%32===0&&(yield t),a(d);let g=c(d),C=pA(d),_=Wn[C+5]===1&&(d<512||d>=816),x=Ss(d);for(let E of[-1,1]){let I=C+(E>0?2:0),v=Wn[I],M=Wn[I+1]*.01,B=E*(g-.24);if(x)p("box",Mn,B,.51,0,.08,1.04,.065);else if(_&&!dA(d)&&E===1&&d%36===0&&d>=960){let T=g+.78;p("box",3422784,T,2.79,0,.103,5.52,.103),p("box",2567217,T,.38,0,.196,.7,.196),p("box",3422784,T-.46,5.56,0,.071,1.11,.071,0,0,1.41),p("box",2370866,T-1.07,5.67,0,.59,.112,.27),p("box",15656124,T-1.07,5.605,0,.46,.034,.216)}else(!_||E===-1&&d>=460&&d<904)&&M<-.17?(p("box",8817032,E*(g+.265),.3,-.065,.099,.93,.128),d%12===0&&(p("box",2633010,E*(g+.113),.731,-.05,.095,.19,.035),p("box",E===1?16774621:14848322,E*(g+.113),.739,-.027,.062,.125,.015))):!_&&d%40===0&&M<.08&&(p("bar",Ne,B+E*.81,.43,0,.095,.94,.095),p("bar",12723476,B+E*.81,.75,0,.098,.15,.098));if(_&&d>=16608&&d<17040&&d%12===0&&M<-.12&&!(E===1&&d%36===0)){let T=E*(g+.29);p("bar",Ne,T,.44,0,.11,1.12,.11),p("bar",12723476,T,.79,0,.115,.19,.115)}if(E===-1&&d>=510&&d<810){let T=.5+.5*Math.sin(d*.073);for(let w=0;w<2;w++){let Q=2.9+T*1.6+.45*Math.cos(d*3+w);p("leaf"+(2+(d/4+w)%2),w?8683368:9804658,-g-1.65-.54*w,-.63+T*.75,-w*1.95,Q,2.25+T*1.25,1,0,1.34+.48*Math.sin(d+w))}}let b=a0(d,E,hr);if(b){let{x:T,y:w,z:Q,kind:N,width:U,height:L,turn:k,flip:G,light:H,warmth:q}=b;if(le.position.set(T,w,Q),le.rotation.set(0,0,0),le.updateMatrix(),Ve["crown"+N])ka.setRGB(H*(.78+.24*q),H,H*(.95-.23*q)),p("crown"+N,ka.getHex(),0,0,0,U,L,U,0,k+(G<0?Math.PI:0));else for(let Z of[k,k+Math.PI/2])ka.setRGB(H*(.78+.24*q),H,H*(.95-.23*q)),p("leaf"+N,ka.getHex(),0,L*.5,0,U*G,L,1,0,Z);a(d)}if(!_&&d>=910){if(M>.19&&!x&&v<2&&n()>.15){let T=Math.min(3.8,.6+M*5.4),w=Math.sin(d*.097+E)+.65*Math.sin(d*.253),Q=qn(.48+.42*w+.32*(n()-.5),.1,1),N=Math.floor(n()*3),U=3.54+n()*.93,L=.83+n()*.82,k=1.31+n()*1.54,G=.52*(n()-.5),H=n()*.84-.42+(d%8?Do:0),q=-E*(.08+n()*.23);Q>.21&&m("scan"+N,Q>.65?14278886:12371379,E*(g+U),-.36,G*3.8,L*(.58+.42*Q),Math.min(T*(.18+.67*Q),L*1.17),k*(.46+.54*Q),G,H,q)}if(!x&&n()<.46){let T=.18+n()*.64;m("scan"+Math.floor(n()*3),15000792,E*(g+T+.35+n()*1.2),-.14,n()*2,T,T*.78,T*1.24,n()*.24,n()*3)}}}if([15e3,37e3,64e3,65e3].includes(d)){let E=d===64e3,I=E?13769778:NB,v=2*g+.4;for(let M of[-1,1]){let B=M*v/2;p("box",Mn,B,2.2,0,.56,4.5,.7),p("box",I,B,2.35,.36,.46,3,.04),p("banner",Ne,B,2.35,.395,2.86,.45,1,0,0,M*Do/2);for(let b=0;b<3;b++)p("box",Ne,B,.24+b*.19,.37,.48,.09,.025)}if(p("box",Mn,0,4.4,0,v+.58,1.42,.73),p("gate"+d,Ne,0,4.4,.38,v+.5,1.31,1),d===65e3){for(let M=0;M<36;M++){let B=(v+.5)/36;p("box",M%2?Ne:Mn,(M-17.5)*B,3.66,.33,B,.15,.1)}for(let M of[-1,1]){let B=M*v*.5;p("box",Mn,B,5.31,0,.42,.49,.39),p("ball",16468022,B,5.34,.2,.11,.11,.06)}}if(E)for(let M=0;M<10;M++)p("box",I,0,3.65-M*.088,0,1-.096*M,.093,.08);else p("box",Ne,0,.015,0,v-.55,.021,.48),p("box",Mn,0,.029,0,v-.55,.012,.06)}if(d%1e3===0&&(d>=1e3&&d<15e3||d>=29e3&&d<37e3||d>=49e3&&d<64e3)){let E=d<15e3?15e3:d<37e3?37e3:65e3,I=Ga(d),v=WI(Ve,d,E,I,Ga(d+1e3)-I),M=g+.18;p("bar",12435385,M,1.13,0,.048,2.38,.048),p("box",Mn,M,2.31,0,.8,1.06,.085),p(v,Ne,M,2.31,.05,.765,1.02,1)}let y=(d<15e3?15e3:d<37e3?37e3:65e3)-d;if([5e3,3e3,1e3,500,300,200,100].includes(y)&&d!==64e3)for(let E of[-1,1]){if(E===1&&y>=1e3)continue;let I=E*(g-.12);p("bar",Mn,I,1.23,0,.05,2.5,.05),p("box",Mn,I,2.55,0,1.05,.79,.1),p("sign"+y,Ne,I,2.55,.062,1,.75,1)}}if(s===0){for(let[d,g]of wB.entries()){EA(g.s+.93,g.x);let C=d===0?16763426:15197142;p("box",C,0,.012,0,.83,.006,.075);for(let _ of[-1,1])p("box",C,.38*_,.012,.21,.07,.006,.42)}EA(10.8),p("box",Ne,0,.014,0,6.76,.006,.18)}return s===16e3&&_g(t,le,Rn,hf??ai,Tt),yield t,t.road=t.children.find(d=>d.material===Rn),t.renderOrder=-2,t.finish(),t.updateVisibility=Zg(t,s,Gt,Tt),t}async function nD(i="auto",t=0,e){i0();let n=document.createElement("canvas"),s=document.createElement("canvas").getContext("webgl2"),r=s?.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));Tt=i==="performance"||i!=="high"&&(o||(navigator.deviceMemory||8)<=4),s?.getExtension("WEBGL_lose_context")?.loseContext(),n.dataset.quality=Tt?"Performance":"High detail";let a=n.getContext("webgl2",{antialias:!Tt,alpha:!Tt,powerPreference:"high-performance"});if(!a)throw new Error("WebGL 2 required");let c=new Dl({canvas:n,context:a});c.setClearAlpha(1),document.body.prepend(c.domElement);let A=new Ui,l=new yn(58,1,.09,13400),h=new yA("riders");h.shape=h.shape.bind(h),h.rod=h.rod.bind(h),h.ball=h.shape.bind(null,"ball"),h.renderOrder=-4,A.fog=new qo(15787735,18e-5);let u=Promise.all([tC("grass_path_2"),tC("rocky_terrain_02"),fo("sky",Tt)]).then(([D,S,J])=>(ai.map=D,Mi.map=S,J)),f=Wm(A,Tt,t),p=new kn,m=new pi;p.renderOrder=0,A.add(p),A.add(new aa(13361151,16767930,1.49),h);let d=new la(16769981,3.52);d.position.set(...Co),A.add(d),Ve.ball=new Cn(1,Tt?6:10,Tt?3:7),Ve.bar=new bn(1,1,1,Tt?5:7,1,Tt),Tt||(c.shadowMap.enabled=!0,c.shadowMap.type=Ys,d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.5,far:75}),d.shadow.camera.updateProjectionMatrix(),d.shadow.normalBias=.028,d.shadow.bias=-28e-5,A.add(d.target));let g=l0(),C=[qB(p,g,m),tm(Ve,Gt,Tt),JB(p,u,m),YI(c,Ve,Rn,Tt),f.ready,g],_=0;e?.(_,C.length);let[x,,y,,,E]=await Promise.all(C.map(async D=>{let S=await D;return e?.(++_,C.length),S})),I=await u;I.wrapS=Oe;let v=new Yt(new Cn(11300,Tt?32:64,Tt?16:32),Cg(I));if(v.renderOrder=5,p.add(v),ts=A0(E?.bits,c.capabilities.maxTextureSize),Tt){for(let D of[Gt.leaf0,Gt.wall,Gt.jersey,Gt.number])D.map.anisotropy=1;Rn.map.anisotropy=o?1:2,lf=Ta(Rn.map,!0,!1,ts.map),hf=Ta(ai.map,!1,Mi.map)}dp(Ve,Gt,Tt),KI(Ve,Tt),bm(Ve,Gt,Tt,I,We),Sp(Ve,Gt),Tm(Ve,Gt,Tt,Ms,Oa),Rm(Ve,Gt,Tt);let M=Cm(Tt),B=[],b=new Uint8Array(176),T={},w=new Float64Array(4*b.length),Q=new ni(new Dn,1.9),N=Jp(),U=Tt?4.35:9,L=yg(M.rivals,U),k=vg(),G=new ne,H=N0(Tt,2*(M.rivals+1));du(M.mesh,We),du(H.mesh,We),A.add(M.mesh,H.mesh),h.spokes=Up(Tt,2),A.add(h.spokes.mesh),Om(Ve,Gt,Tt),vp(Gt,I,We),Gm(Ve,Gt,Tt),qg(Ve,Gt,Tt),Tt||Bp(Ve);for(let D of[Gt.jersey,Gt.sleeve,Gt.bibPanel])F0(D,We);for(let D of[Gt.fans,Gt.supporters,Gt.railfans])D&&(D.userData.cheerDepth=E0(D));Gt.grove=Gt.leaf0.clone(),Gt.grove.vertexColors=!0,S0(Gt.grove);let q=zm();O0(Rn,ai,Mi,Gt,I,!0,q),E?.bits&&(h.lighting=u0(ts.map,Tt)),h.prepareRiderMaterial(M.mesh.material),h.prepareRiderMaterial(H.mesh.material);let Z=Tt?mg(Co):null;Z&&(Z.receive(lf),Z.receive(Rn));let it=pg(Tt);it.receive(Rn);let K=H0(c,Tt),P=-1,z=new Map,tt=jg(Tt,o);function X(D){for(let S of D.children)S.isInstancedMesh?S.dispose():S.geometry.dispose()}h.roadSections=z,h.spray=k0(A);let et=$g(ZB,X),mt=W0(Tt);A.add(mt.mesh);let lt=Mp(Af,Va,Es);A.add(lt);let Ct;if(Gt.railfans){let D=v0(Gt.railfans,Af,Va);for(let S=-16;S<Es;S+=8){if(S>=0&&!Ss(S))continue;let J=_A($i(S+18)-$i(S-10));for(let ot of[-1,1])ot*J>=-.38&&D.add(S,ot)}Ct=D.finish(),Ct&&(Ct.castShadow=!Tt,A.add(Ct))}let Ft=Tt?null:Ag(Ve.scree,Gt.scree,640);Ft&&A.add(Ft),A.updateMatrixWorld(!0),A.matrixWorldAutoUpdate=!1;let Lt=-1,yt=new Dn,kt,ae,Ae;function Ge(){kt===innerWidth&&ae===innerHeight&&Ae===devicePixelRatio||(kt=innerWidth,ae=innerHeight,Ae=devicePixelRatio,l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),c.setDrawingBufferSize(innerWidth,innerHeight,tt.reset(innerWidth,innerHeight,devicePixelRatio)))}let ge=l.fov,Se,Ie,Vt,V,xe,Wt,ee,At;function re(){Se=Hp(),Ie=null,Vt=V=xe=Wt=za=CA=0,ee=1,At=ge,l.fov!==At&&(l.fov=At,l.updateProjectionMatrix())}re(),Qt.resetRide=re;let Nt=matchMedia("(prefers-reduced-motion: reduce)");return Qt.sampleSnow=q.update,Qt;function Qt(D,S,J=!0,ot=D.bridgeId,at=D.support(),pt=D.group){Ge(),q.update(D,pt),D.weather===2&&q.flush(c),_o.value=D.p.s,Eo.value=Nt.matches?0:1,Wi.value=D.wind??0,Nt.matches||(Kn.value+=Math.min(.1,S));let ct=D.p,$=IA=ct.s,st=Math.floor($/160),ft=!!D.rear,Bt=ft?-1:1;Math.abs(za)<.01&&(ee=ct.x<0?-1:1),za+=((ft?ee:0)-za)*(1-Math.exp(-S*11)),ts.update(st),h.lighting?.update($,D.weather);let{x:O,z:rt}=qI($,T),ut=nC($);x(O,rt),D.countdown>2.4&&$<20&&!D.weather&&!ft||(y.update(O,S),y.valley.update(O,rt,S));let It=Lt!==st;if(It){Lt=st;for(let[W,ht]of z)(W<st-1||W>st+2)&&(A.remove(ht),z.delete(W),X(ht));for(let W=Math.max(st-1,0);W<=Math.min(st+2,406);W++)if(!z.has(W)){let ht=et.take(W);A.add(ht),z.set(W,ht)}et.prepare(st+3<=406?st+3:-1)}Ft&&It&&Ft.setSections(z.values()),Ct?.updateCrowd($),lt.updateRange($);let Et=qn(-(ct.crossSpeed||0)*.062,-.1,.1);CA+=(Et-CA)*(1-Math.exp(-S*8)),h.reset(),h.spokes.reset(D.time),h.spray.reset(D),M.reset(),H.reset();let Mt=Math.tan(l.fov*Do/360)*l.aspect,Kt=$i($+1.4),dt=Math.sin(Kt),$t=Math.cos(Kt),Ot=O+ct.x*$t,vt=rt-ct.x*dt,se=ct.id*4;Ba(w,se,$,ct.x,O,rt);let ke=D.direct&&D.followId===null&&D.bridgeId===null&&D.lineTarget===null,Sn=iu(ct),Ka=w[se+3]+(ke?qn(Sn,-.16,.16):0),ur=ke?0:iC($,ct.x,ct.v,ct.id),Ya=Math.atan(ur*ct.v*ct.v/9.81),es=qn(ct.v/(10+ct.v)*1.4,0,1);Vt+=(qn(Ya*.04,-.02,.02)-Vt)*(1-Math.exp(-S*6));let Qo=Ie===null?1:1-Math.exp(-S*5);V+=((D.camera==="shoulder"?1:0)-V)*Qo,Wt+=((D.camera==="pack"?1:0)-Wt)*Qo;let ze=l.aspect<1,ws=(D.camera==="track"||ft||Nt.matches?0:1-V-Wt)*qn(ct.v/7,0,1);At+=((ze?70:54)+es*(ze?7:12)+Wt*4+ws*(ze?6:10)-At)*(1-Math.exp(-S*4)),Math.abs(l.fov-At)>.04&&(l.fov=At,l.updateProjectionMatrix()),Ie=kp(Ie,Ka,S);let bs=Math.sin(Ie),Si=Math.cos(Ie);Ma(le,w,se,$,0,ut);let ns=(ze?3.86:3.27)-V*(ze?.89:.82)+Wt*1.25-es*(1-V-Wt)*(ze?.3:.52)-ws*(ze?.38:.49),Fo=V>.01?dm(ct,pt):0;xe+=(Fo-xe)*(1-Math.exp(-S*(Fo>xe?9:3)));let wi=V*(1-.78*xe)*Math.min(ze?.61:1.28,Math.max(0,Va($)-ct.x-.55)),vA=Math.atan2(wi,ns)*(ze?.8:.55),qa=1.93-V*(.49-.24*xe)+Wt*.86;l.position.copy(le.position).add(me.set(bs*ns+Si*wi,qa-ws*(ze?.29:.42)-ut*ns-(.32-.09*V+.22*(1-V-Wt))*es+.004*(ct.drive??1)*Math.sin(ct.phase*2),Si*ns-bs*wi)),l.rotation.set(Math.atan(ut)-(l.aspect<1?.284:.156)+.069*es+ws*(ze?.024:.045)-Wt*.089-V*(ze?-.023:.031)-V*xe*.065,Ie+vA+zp(Ya,ct.bank+(ct.windLean||0),ns),Vt,"YXZ");let bi=Se(l,D,S);if(ft){let W=ze?4.25:3.18,ht=-ee*(ze?.81:1.43);l.position.copy(le.position).add(me.set(-bs*W+Si*ht,1.69+ut*W,-Si*W-bs*ht)),l.rotation.set(-Math.atan(ut)-(ze?.187:.132),Ie+Do-Math.atan2(ht,W)*.62,-Vt,"YXZ")}Tt||(d.target.position.copy(le.position),d.position.copy(le.position).add(me.set(...Co))),l.updateMatrixWorld(),m.setFromProjectionMatrix(G.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),mt.update(z,$,ft,m);let fr=null;Tt||(d.updateMatrixWorld(),d.target.updateMatrixWorld(),d.shadow.updateMatrices(d),fr=d.shadow.getFrustum());let wn=D.weather||0,BA=f(wn?901:$,l,ft||!!bi);for(let W of z.values())W.updateVisibility($,ft,BA,m,fr),Tt&&(It||wn!==P)&&(W.road.material=wn?Rn:lf);Ft?.visible&&Ft.selectRocks(m,fr);let ci=GB(D,at),R=null;if(B.length=0,ci){let W=ci.helper;Ba(w,W.id*4,W.s,W.x),B.push(W),k.bike[W.id]=0,b[W.id]=1}for(let W=pt.length-1;W>=0;W--){let ht=pt[ft?pt.length-1-W:W],Rt=Bt*(ht.s-$);if(ht!==ci?.helper&&Rt>=(ft?-.25:bi?-10:-1.35)&&Rt<(ft?155:170)&&ht.s>=(ft?-29:0)&&(!ht.finish||ht===ct)&&cg(B,ht,ct,Bt)){let xt=ht.id*4;if(ht!==ct){let{x:wt,z:zt}=qI(ht.s,T);if(!bi||Rt>12){let qt=wt+ht.x*$t-Ot,ue=zt-ht.x*dt-vt,Ut=4-Bt*(qt*dt+ue*$t);if(Ut<-1||Math.abs(qt*$t-ue*dt)>2+Ut*(Mt+.16))continue}Ba(w,xt,ht.s,ht.x,wt,zt)}if(Q.center.fromArray(w,xt),Q.center.y+=.8,b[ht.id]=fr?.intersectsSphere(Q)?1:0,(Rt>16||bi&&Rt<-1.35)&&!b[ht.id]&&!m.intersectsSphere(Q))continue;ht!==ct&&Rt<U+.65&&k.project(ht.id,Q.center,G,l.projectionMatrix),lg(B,ht,ct,Bt,ci?.helper)}}let Y=ft?-ee:bi||(D.camera==="shoulder"?1:0),nt=L(B,ct,ci?.helper,Y,l.aspect,Bt,k);h.closeBike=N(B,ct,Bt,Y,nt,k),h.mirror=D.weather===1?it.batch:null,h.mirror?.reset(l),Z&&Z.batch.reset(Ot,w[se+1],vt);for(let W of B){W.id===ot&&W!==ci?.helper&&(R=W),h.inSun=b[W.id];let ht=Z&&Math.abs(W.s-$)<16?Z.batch:null;WB(h,W,D,M,H,ci,nt[W.id],ht,ur,Sn,w)}Z&&Z.render(c),h.mirror&&it.render(c,l),h.finish(),h.spokes.finish(),M.finish(),H.finish(),wn!==P&&(P=We.value=wn,d.color.set(wn?15267327:16769981),d.intensity=[3.52,1.48,1.96][wn],A.fog.density=[18e-5,.0016,.0032][wn],A.fog.color.set(wn?12372952:15787735),Rn.specular.set(wn?10001824:3420206),Rn.shininess=wn?52:11),h.spray.finish(),p.renderOrder=!ft&&!wn&&$<900?-7:0,v.position.copy(l.position),v.updateMatrixWorld(),M.mesh.updateMatrixWorld(),H.mesh.updateMatrixWorld();let j=J&&tt.sample(S);if(j&&c.setDrawingBufferSize(innerWidth,innerHeight,j),c.render(A,l),K(es,bi?l:null,dt,$t,ut),R&&(Ma(le,w,R.id*4,R.s),yt.copy(le.position),yt.y+=1.86,yt.project(l),Math.abs(yt.z)<1&&Math.abs(yt.x)<.93&&Math.abs(yt.y)<.85))return yt}}export{nD as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
